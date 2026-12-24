/* =========================================================
   WEBSHOP, RECENZIJE I NEWSLETTER – Google Apps Script
   Artikle, narudžbe i recenzije drži u Google tablici:
     Artikli    ovdje uređujete ponudu i cijene
     Narudžbe   svaka narudžba je jedan redak, stupac Status mijenjate vi
     Recenzije  nova čeka; na stranici je tek kad u Status upišete "Objavljeno"
   Prijave na newsletter šalje u Brevo, koji traži potvrdu e-mailom.

   Postavljanje je opisano u README.md. Ova datoteka je kopija:
   skripta radi na script.google.com. Nakon promjene ondje:
   Implementiraj > Upravljanje implementacijama > olovka > Nova verzija.
   ========================================================= */
var POSTAVKE = {
  KLUB: "NK Premium",
  STRANICA: "https://desinec.github.io/nk-premium-web", /* adresa stranice, bez / na kraju */
  EMAIL: "",             /* kome stižu narudžbe; prazno = Google račun na kojem je skripta */
  PRIMATELJ: "NK Premium",
  IBAN: "HR1210010051863000160", /* isti kao u js/club.js */
  TISAK: 8,              /* ime i broj na dresu, € */
  DOSTAVA: 5,            /* slanje poštom, € */
  BREVO_POPIS: 0,        /* broj popisa u Brevu; 0 = newsletter je isključen */
  BREVO_PREDLOZAK: 0     /* broj predloška za potvrdu prijave (double opt-in) */
};
var ZONA = "Europe/Zagreb";
var LISTOVI = {
  "Artikli": ["Šifra", "Naziv", "Opis", "Kategorija", "Cijena", "Veličine", "Tisak", "Crtež", "Slika", "U ponudi"],
  "Narudžbe": ["Broj", "Zaprimljeno", "Status", "Ime i prezime", "E-mail", "Telefon", "Stavke", "Artikli €", "Dostava €", "Ukupno €", "Plaćanje", "Preuzimanje", "Adresa", "Napomena"],
  "Recenzije": ["Zaprimljeno", "Status", "Ime", "Uloga", "Tekst"]
};
var OBJAVLJENO = "Objavljeno";

/* ---------- 1. POSTAVLJANJE (pokreće se jednom, iz uređivača) ---------- */
function postavi() {
  var P = PropertiesService.getScriptProperties();
  if (!P.getProperty("TABLICA")) {
    var ss = SpreadsheetApp.create(POSTAVKE.KLUB + " – webshop i recenzije"), prvi = ss.getSheets()[0];
    Object.keys(LISTOVI).forEach(function (n) {
      var l = ss.insertSheet(n), S = LISTOVI[n];
      l.getRange(1, 1, l.getMaxRows(), S.length).setNumberFormat("@");
      l.getRange(1, 1, 1, S.length).setValues([S]).setFontWeight("bold");
      l.setFrozenRows(1);
    });
    ss.deleteSheet(prvi);
    var V = "116, 128, 140, 152, 164, S, M, L, XL, XXL";
    var A = [
      ["dres-domaci", "Domaći dres", "Isti kao na utakmicama.", "Dresovi", "35,00", V, "da", "dres", "", "da"],
      ["dres-gostujuci", "Gostujući dres", "Za utakmice u gostima.", "Dresovi", "35,00", V, "da", "gost", "", "da"],
      ["majica-trening", "Majica za trening", "Lagana majica za trening i slobodno vrijeme.", "Odjeća", "22,00", V, "da", "trening", "", "da"],
      ["jakna", "Gornji dio trenirke", "Jakna s visokim ovratnikom i patentnim zatvaračem.", "Odjeća", "42,00", V, "ne", "jakna", "", "da"],
      ["sal", "Navijački šal", "Pleteni šal s nazivom i grbom kluba.", "Za navijače", "15,00", "", "ne", "sal", "", "da"],
      ["kapa", "Zimska kapa", "Topla kapa s cofom. Jedna veličina.", "Za navijače", "14,00", "", "ne", "kapa", "", "da"],
      ["vreca", "Vrećica za kopačke", "Vrećica na vezanje za kopačke i mokru opremu.", "Oprema", "10,00", "", "ne", "vreca", "", "da"],
      ["lopta", "Lopta u mreži", "Lopta veličine 5 s mrežom za nošenje.", "Oprema", "25,00", "", "ne", "lopta", "", "da"]];
    ss.getSheetByName("Artikli").getRange(2, 1, A.length, A[0].length).setValues(A);
    P.setProperty("TABLICA", ss.getId());
  }
  console.log("Tablica: https://docs.google.com/spreadsheets/d/" + P.getProperty("TABLICA"));
  if (POSTAVKE.BREVO_POPIS && !P.getProperty("BREVO")) console.log("Upišite Brevo API ključ: Postavke projekta > Svojstva skripte > BREVO");
}

/* ---------- 2. TABLICA ---------- */
function list_(n) { return SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty("TABLICA")).getSheetByName(n); }
function redci_(n) {
  return list_(n).getDataRange().getDisplayValues().slice(1).map(function (r) {
    var o = {}; LISTOVI[n].forEach(function (s, k) { o[s] = String(r[k] == null ? "" : r[k]).trim(); }); return o;
  });
}
function dodaj_(n, o) {
  var l = list_(n), red = l.getLastRow() + 1, S = LISTOVI[n];
  if (red > l.getMaxRows()) l.insertRowsAfter(l.getMaxRows(), 200);
  l.getRange(red, 1, 1, S.length).setNumberFormat("@").setValues([S.map(function (s) { return celija_(o[s]); })]);
  SpreadsheetApp.flush();
}
/* tekst koji počinje s = + - @ ne smije postati formula */
function celija_(s) { s = String(s == null ? "" : s); return /^[=+\-@]/.test(s) ? " " + s : s; }
function sada_() { return Utilities.formatDate(new Date(), ZONA, "yyyy-MM-dd HH:mm"); }
function da_(s) { return String(s).toLowerCase() === "da"; }
/* "1.250,50 €" ili "35.5" -> broj */
function broj_(s) { s = String(s).replace(/[^\d.,]/g, ""); if (s.indexOf(",") >= 0) s = s.replace(/\./g, "").replace(",", "."); return Number(s); }
function eur_(n) { return n.toFixed(2).replace(".", ","); }

function artikli_() {
  return redci_("Artikli").filter(function (a) { return a["Šifra"] && a["Naziv"] && da_(a["U ponudi"]) && broj_(a["Cijena"]) > 0; }).map(function (a) {
    return {
      id: a["Šifra"], name: a["Naziv"], text: a["Opis"], cat: a["Kategorija"], price: broj_(a["Cijena"]),
      sizes: a["Veličine"].split(",").map(function (x) { return x.trim(); }).filter(Boolean), print: da_(a["Tisak"]), art: a["Crtež"] || "dres", img: a["Slika"]
    };
  });
}

/* ---------- 3. STRANICA ČITA PONUDU I OBJAVLJENE RECENZIJE ---------- */
function doGet() {
  var C = CacheService.getScriptCache(), t = C.get("javno");
  if (!t) {
    t = JSON.stringify({
      success: true, tisak: POSTAVKE.TISAK, dostava: POSTAVKE.DOSTAVA, products: artikli_(),
      reviews: redci_("Recenzije").filter(function (r) { return r["Status"] === OBJAVLJENO; }).reverse().slice(0, 60)
        .map(function (r) { return { name: r["Ime"], role: r["Uloga"], text: r["Tekst"] }; })
    });
    try { C.put("javno", t, 60); } catch (x) { /* prevelik za predmemoriju, čita se svaki put */ }
  }
  return ContentService.createTextOutput(t).setMimeType(ContentService.MimeType.JSON);
}

/* ---------- 4. NARUDŽBE, RECENZIJE I PRIJAVE ---------- */
function doPost(e) {
  try {
    var u = JSON.parse(e.postData.contents);
    if (u.akcija === "narudzba") return json_(narudzba_(u));
    if (u.akcija === "recenzija") return json_(recenzija_(u));
    if (u.akcija === "newsletter") return json_(newsletter_(u));
    return json_(ne_("Nepoznat zahtjev."));
  } catch (x) {
    console.error(x);
    return json_(ne_("Slanje nije uspjelo. Pokušajte ponovno."));
  }
}
function ne_(t) { return { success: false, message: t }; }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function tekst_(s, n) { return String(s == null ? "" : s).replace(/[\r\n]+/g, " ").trim().slice(0, n); }
function email_(s) { s = tekst_(s, 120); return /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(s) ? s : ""; }

function narudzba_(u) {
  if (!/^[\w-]{10,60}$/.test(String(u.zahtjev))) return ne_("Neispravan zahtjev.");
  var o = {
    "Status": "Nova", "Ime i prezime": tekst_(u.ime, 80), "E-mail": email_(u.email), "Telefon": tekst_(u.telefon, 40),
    "Adresa": tekst_(u.adresa, 200), "Napomena": tekst_(u.napomena, 500)
  };
  if (!o["Ime i prezime"] || !o["Telefon"]) return ne_("Upišite ime i telefon.");
  if (!o["E-mail"]) return ne_("E-mail adresa nije ispravna.");
  var posta = u.preuzimanje === "posta", uplata = posta || u.placanje !== "preuzimanje";
  if (posta && !o["Adresa"]) return ne_("Upišite adresu za dostavu.");
  if (!posta) o["Adresa"] = "";

  /* cijene se uvijek računaju ovdje, iz tablice; ono što pošalje preglednik služi samo za usporedbu */
  var ponuda = {}, roba = 0, redovi = [], S = Array.isArray(u.stavke) ? u.stavke : [];
  artikli_().forEach(function (a) { ponuda[a.id] = a; });
  if (!S.length || S.length > 30) return ne_("Košarica je prazna ili prevelika.");
  for (var i = 0; i < S.length; i++) {
    var s = S[i] || {}, a = Object.prototype.hasOwnProperty.call(ponuda, String(s.id)) ? ponuda[String(s.id)] : null, kol = Number(s.kol), vel = tekst_(s.vel, 10);
    if (!a) return ne_("Jedan artikl više nije u ponudi. Osvježite stranicu.");
    if (!(kol >= 1 && kol <= 20 && kol === Math.floor(kol))) return ne_("Količina nije ispravna.");
    if (a.sizes.length && a.sizes.indexOf(vel) < 0) return ne_(a.name + ": odabrana veličina više nije dostupna.");
    var ime = a.print ? tekst_(s.ime, 12) : "", br = a.print ? String(s.broj || "").replace(/\D/g, "").slice(0, 2) : "";
    var kom = a.price + (ime || br ? POSTAVKE.TISAK : 0);
    roba += kom * kol;
    redovi.push(kol + " x " + a.name + (a.sizes.length ? ", veličina " + vel : "") + (ime || br ? ", tisak: " + (ime + " " + br).trim() : "") + " = " + eur_(kom * kol) + " €");
  }
  roba = Math.round(roba * 100) / 100;
  var dostava = posta ? POSTAVKE.DOSTAVA : 0, ukupno = Math.round((roba + dostava) * 100) / 100;
  if (Math.abs(ukupno - Number(u.ukupno)) > .005) return ne_("Cijene su se promijenile. Osvježite stranicu i provjerite košaricu.");
  o["Stavke"] = redovi.join("\n"); o["Artikli €"] = eur_(roba); o["Dostava €"] = eur_(dostava); o["Ukupno €"] = eur_(ukupno);
  o["Plaćanje"] = uplata ? "Uplata na račun" : "Pri preuzimanju"; o["Preuzimanje"] = posta ? "Pošta" : "U klubu";

  var C = CacheService.getScriptCache(), kljuc = "n" + u.zahtjev, brava = LockService.getScriptLock();
  brava.waitLock(30000);
  try {
    /* ista narudžba poslana dvaput (pukla veza) sprema se samo jednom */
    var stari = C.get(kljuc); if (stari) return { success: true, broj: stari };
    var god = sada_().slice(0, 4), zadnji = redci_("Narudžbe").reduce(function (m, r) { var q = /^(\d{4})-(\d+)$/.exec(r["Broj"]); return q && q[1] === god ? Math.max(m, Number(q[2])) : m; }, 0);
    o["Broj"] = god + "-" + ("00" + (zadnji + 1)).slice(-Math.max(3, String(zadnji + 1).length));
    o["Zaprimljeno"] = sada_();
    dodaj_("Narudžbe", o);
    C.put(kljuc, o["Broj"], 21600);
  } finally { brava.releaseLock(); }
  /* narudžba je spremljena; ako e-mail ne prođe, svejedno vrijedi */
  try { javi_(o, uplata, posta); } catch (x) { console.error(x); }
  return { success: true, broj: o["Broj"] };
}

function javi_(o, uplata, posta) {
  var nama = POSTAVKE.EMAIL || Session.getEffectiveUser().getEmail(), n = o["Broj"];
  var popis = o["Stavke"] + "\n" + (posta ? "Dostava = " + o["Dostava €"] + " €\n" : "") + "Ukupno: " + o["Ukupno €"] + " €";
  MailApp.sendEmail({
    to: nama, replyTo: o["E-mail"], name: POSTAVKE.KLUB + " – webshop", subject: "Narudžba " + n + " – " + o["Ime i prezime"],
    body: popis + "\n\n" + ["Ime i prezime", "E-mail", "Telefon", "Plaćanje", "Preuzimanje", "Adresa", "Napomena"].filter(function (k) { return o[k]; }).map(function (k) { return k + ": " + o[k]; }).join("\n")
  });
  MailApp.sendEmail({
    to: o["E-mail"], replyTo: nama, name: POSTAVKE.KLUB, subject: "Potvrda narudžbe " + n,
    body: "Pozdrav, " + o["Ime i prezime"] + ",\n\nzaprimili smo vašu narudžbu " + n + ".\n\n" + popis + "\n\n" +
      (uplata ? "Podaci za uplatu\nPrimatelj: " + POSTAVKE.PRIMATELJ + "\nIBAN: " + POSTAVKE.IBAN + "\nModel i poziv na broj: HR00 " + n + "\nIznos: " + o["Ukupno €"] + " €\n\n" : "Platit ćete u klubu, pri preuzimanju.\n\n") +
      (posta ? "Narudžbu šaljemo nakon uplate na adresu: " + o["Adresa"] : "Javit ćemo vam kad je narudžba spremna za preuzimanje u klubu.") +
      "\n\nUvjeti kupnje: " + POSTAVKE.STRANICA + "/uvjeti-kupnje.html\n\n" + POSTAVKE.KLUB
  });
}

function recenzija_(u) {
  var r = { "Zaprimljeno": sada_(), "Status": "Čeka", "Ime": tekst_(u.ime, 40), "Uloga": tekst_(u.uloga, 40), "Tekst": tekst_(u.tekst, 400) };
  if (!r["Ime"] || !r["Uloga"] || r["Tekst"].length < 20) return ne_("Ispunite sva polja. Dojam mora imati barem 20 znakova.");
  if (u.privola !== true) return ne_("Potvrdite da klub smije objaviti recenziju.");
  var brava = LockService.getScriptLock(); brava.waitLock(30000);
  try { dodaj_("Recenzije", r); } finally { brava.releaseLock(); }
  try {
    MailApp.sendEmail({
      to: POSTAVKE.EMAIL || Session.getEffectiveUser().getEmail(), name: POSTAVKE.KLUB + " – recenzije", subject: "Nova recenzija – " + r["Ime"],
      body: r["Tekst"] + "\n\n" + r["Ime"] + ", " + r["Uloga"] + "\n\nZa objavu u tablici promijenite Status u \"" + OBJAVLJENO + "\":\nhttps://docs.google.com/spreadsheets/d/" + PropertiesService.getScriptProperties().getProperty("TABLICA")
    });
  } catch (x) { console.error(x); }
  return { success: true };
}

/* Brevo pošalje e-mail za potvrdu; adresa je na popisu tek kad je osoba potvrdi */
function newsletter_(u) {
  var m = email_(u.email), kljuc = PropertiesService.getScriptProperties().getProperty("BREVO");
  if (!m) return ne_("E-mail adresa nije ispravna.");
  if (!kljuc || !POSTAVKE.BREVO_POPIS || !POSTAVKE.BREVO_PREDLOZAK) return ne_("Prijava na newsletter još nije otvorena.");
  var r = UrlFetchApp.fetch("https://api.brevo.com/v3/contacts/doubleOptinConfirmation", {
    method: "post", contentType: "application/json", headers: { "api-key": kljuc }, muteHttpExceptions: true,
    payload: JSON.stringify({ email: m, includeListIds: [POSTAVKE.BREVO_POPIS], templateId: POSTAVKE.BREVO_PREDLOZAK, redirectionUrl: POSTAVKE.STRANICA + "/" })
  });
  if (r.getResponseCode() < 300) return { success: true };
  console.error("Brevo " + r.getResponseCode() + ": " + r.getContentText());
  return ne_("Prijava nije uspjela. Pokušajte kasnije.");
}
