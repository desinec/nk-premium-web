/* =========================================================
   SADRŽAJ – Google Apps Script
   Klub šalje sadržaj preko stranice posalji.html, a skripta ga
   sprema u Google tablicu i slike u Google Drive. Nakon odgode
   (POSTAVKE.ODGODA_MIN) stranica ga sama prikaže.
   Vama odmah stigne e-mail s poveznicom na kojoj sadržaj možete
   zaustaviti ili objaviti odmah.

   Postavljanje je opisano u README.md. Ova datoteka je kopija:
   skripta radi na script.google.com. Nakon promjene ondje:
   Implementiraj > Upravljanje implementacijama > olovka > Nova verzija.
   ========================================================= */
var POSTAVKE = {
  KLUB: "NK Premium",
  ODGODA_MIN: 30,        /* koliko minuta sadržaj čeka prije objave */
  MJESECNI_LIMIT: 30,    /* Prvotimac 30, Zlatna lopta 100; 0 = bez ograničenja. Sve iznad čeka vaše odobrenje. */
  EMAIL: ""              /* kome stižu obavijesti; prazno = Google račun na kojem je skripta */
};

/* ---------- 1. POSTAVLJANJE (pokreće se jednom, iz uređivača) ---------- */
function postavi() {
  var P = PropertiesService.getScriptProperties();
  if (!P.getProperty("TABLICA")) {
    var ss = SpreadsheetApp.create(POSTAVKE.KLUB + " – sadržaj stranice"), l = ss.getSheets()[0];
    l.setName("Objave");
    l.getRange(1, 1, l.getMaxRows(), STUPCI.length).setNumberFormat("@"); /* sve je tekst, da Sheets ne mijenja datume i rezultate */
    l.getRange(1, 1, 1, STUPCI.length).setValues([STUPCI]).setFontWeight("bold");
    l.setFrozenRows(1);
    P.setProperty("TABLICA", ss.getId());
  }
  if (!P.getProperty("MAPA")) P.setProperty("MAPA", DriveApp.createFolder(POSTAVKE.KLUB + " – slike sa stranice").getId());
  if (!P.getProperty("TAJNA")) P.setProperty("TAJNA", Utilities.getUuid() + Utilities.getUuid());
  if (!P.getProperty("KOD")) P.setProperty("KOD", noviKod_());
  console.log("Tablica: https://docs.google.com/spreadsheets/d/" + P.getProperty("TABLICA"));
  console.log("Kod za klub: " + P.getProperty("KOD"));
}
/* ako kod dođe u krive ruke: pokrenite ovo i klubu pošaljite novi */
function promijeniKod() {
  PropertiesService.getScriptProperties().setProperty("KOD", noviKod_());
  console.log("Novi kod za klub: " + PropertiesService.getScriptProperties().getProperty("KOD"));
}
function noviKod_() {
  var z = "abcdefghjkmnpqrstuvwxyz23456789", b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, Utilities.getUuid() + Utilities.getUuid());
  return b.slice(0, 10).map(function (x) { return z.charAt((x + 256) % 256 % z.length); }).join("");
}

/* ---------- 2. TABLICA ---------- */
/* Redak se nikad ne prepisuje: izmjena je novi redak sa "Zamjenjuje" = šifra izvorne objave,
   pa i izmjene čekaju svoju odgodu, a dotad se vidi stara verzija. */
var STUPCI = ["Šifra", "Vrsta", "Zaprimljeno", "Objavi od", "Status", "Poslao", "Zamjenjuje", "Naslov", "Tekst", "Uzrast",
  "Natjecanje", "Kolo", "Datum", "Vrijeme", "Dan", "Mjesto", "Domaćin", "Gost", "Rezultat", "Tablica", "Slike"];
var ZAKAZANO = "Zakazano", ZAUSTAVLJENO = "Zaustavljeno", CEKA = "Čeka odobrenje";
var ZONA = "Europe/Zagreb", OBLIK = "yyyy-MM-dd HH:mm";

/* što se smije poslati za koju vrstu i što je obavezno */
var VRSTE = {
  "Obavijest": { polja: ["Naslov", "Tekst"], obavezna: ["Naslov", "Tekst"], slike: true },
  "Utakmica": { polja: ["Uzrast", "Natjecanje", "Kolo", "Datum", "Vrijeme", "Mjesto", "Domaćin", "Gost", "Rezultat"], obavezna: ["Uzrast", "Datum", "Domaćin", "Gost"] },
  "Trening": { polja: ["Uzrast", "Dan", "Vrijeme", "Mjesto", "Tekst"], obavezna: ["Uzrast", "Dan", "Vrijeme"] },
  "Galerija": { polja: ["Naslov", "Datum"], obavezna: ["Naslov", "Datum"], slike: true, slikeObavezne: true },
  "Tablica": { polja: ["Uzrast", "Natjecanje", "Tablica"], obavezna: ["Uzrast", "Tablica"] },
  "Brisanje": { polja: [], obavezna: [] }
};
var DANI = ["Ponedjeljak", "Utorak", "Srijeda", "Četvrtak", "Petak", "Subota", "Nedjelja"];

function list_() { return SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty("TABLICA")).getSheetByName("Objave"); }
function redci_(l) {
  return l.getDataRange().getDisplayValues().slice(1).map(function (r, i) {
    var o = { _red: i + 2 };
    STUPCI.forEach(function (s, k) { o[s] = String(r[k] == null ? "" : r[k]).trim(); });
    return o;
  }).filter(function (o) { return o["Šifra"]; });
}
function vrijeme_(min) { return Utilities.formatDate(new Date(Date.now() + (min || 0) * 60000), ZONA, OBLIK); }
/* sigurno za tablicu: tekst koji počinje s = + - @ ne smije postati formula */
function celija_(s) { s = String(s == null ? "" : s); return /^[=+\-@]/.test(s) ? " " + s : s; }
/* izmjene i izvornik dijele isti ključ; tablica lige se uvijek zamjenjuje cijela */
function kljuc_(o) { return o["Vrsta"] === "Tablica" ? "T|" + o["Uzrast"] : (o["Zamjenjuje"] || o["Šifra"]); }
/* objavljeno upravo sada: kasnija verzija istog ključa zamjenjuje raniju */
function vazece_(redci) {
  var sad = vrijeme_(), m = {};
  redci.filter(function (o) { return o["Status"] === ZAKAZANO && /^\d{4}-\d\d-\d\d \d\d:\d\d$/.test(o["Objavi od"]) && o["Objavi od"] <= sad; })
    .sort(function (a, b) { return a["Objavi od"] < b["Objavi od"] ? -1 : a["Objavi od"] > b["Objavi od"] ? 1 : a._red - b._red; })
    .forEach(function (o) { if (o["Vrsta"] === "Brisanje") delete m[o["Zamjenjuje"]]; else m[kljuc_(o)] = o; });
  return m;
}

/* ---------- 3. STRANICA ČITA OBJAVLJENI SADRŽAJ ---------- */
function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.objava) return stranicaObjave_(String(p.objava), String(p.k || ""));
  if (p.kalendar) return kalendar_(String(p.kalendar));
  var C = CacheService.getScriptCache(), t = C.get("javno");
  if (!t) {
    t = JSON.stringify(javno_());
    try { C.put("javno", t, 60); } catch (x) { /* prevelik za predmemoriju, čita se svaki put */ }
  }
  return ContentService.createTextOutput(t).setMimeType(ContentService.MimeType.JSON);
}
/* samo ono što je već objavljeno; tko je poslao i što čeka ne izlazi van */
function javno_() {
  var m = vazece_(redci_(list_())), d = { success: true, news: [], matches: [], trainings: [], tables: [], gallery: [] };
  Object.keys(m).forEach(function (k) {
    var o = m[k], sl = o["Slike"] ? o["Slike"].split(/[\s,]+/) : [];
    if (o["Vrsta"] === "Obavijest") d.news.push({ id: k, title: o["Naslov"], text: o["Tekst"], date: o["Datum"], images: sl });
    else if (o["Vrsta"] === "Galerija") d.gallery.push({ id: k, title: o["Naslov"], date: o["Datum"], images: sl });
    else if (o["Vrsta"] === "Utakmica") d.matches.push({ id: k, age: o["Uzrast"], comp: o["Natjecanje"], round: o["Kolo"], date: o["Datum"], time: o["Vrijeme"], place: o["Mjesto"], home: o["Domaćin"], away: o["Gost"], result: o["Rezultat"] });
    else if (o["Vrsta"] === "Trening") d.trainings.push({ id: k, age: o["Uzrast"], day: o["Dan"], time: o["Vrijeme"], place: o["Mjesto"], note: o["Tekst"] });
    else if (o["Vrsta"] === "Tablica") { try { d.tables.push({ age: o["Uzrast"], comp: o["Natjecanje"], date: o["Objavi od"].slice(0, 10), rows: JSON.parse(o["Tablica"]) }); } catch (x) { console.error("Neispravna tablica u retku " + o._red); } }
  });
  var novo = function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; };
  d.news = d.news.sort(novo).slice(0, 100);
  d.gallery = d.gallery.sort(novo).slice(0, 60);
  return d;
}

/* pretplata na raspored: kalendar na mobitelu povremeno otvori ovaj link i sam povuče promjene.
   uzrast = naziv iz CLUB.ages ili "svi". Isti oblik zapisa kao u js/kalendar.js. */
function kalendar_(uzrast) {
  var e = function (s) { return String(s || "").replace(/\\/g, "\\\\").replace(/([;,])/g, "\\$1").replace(/\r?\n/g, "\\n"); };
  var prelomi = function (s) { var o = "", n = 0; Array.from(s).forEach(function (c) { var b = Utilities.newBlob(c).getBytes().length; if (n + b > 73) { o += "\r\n "; n = 1; } o += c; n += b; }); return o; };
  var sad = Utilities.formatDate(new Date(), "UTC", "yyyyMMdd'T'HHmmss'Z'"), L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//" + POSTAVKE.KLUB + "//Utakmice//HR", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    "X-WR-CALNAME:" + e(POSTAVKE.KLUB + (uzrast === "svi" ? "" : " " + uzrast)), "REFRESH-INTERVAL;VALUE=DURATION:PT6H", "X-PUBLISHED-TTL:PT6H",
    "BEGIN:VTIMEZONE", "TZID:Europe/Zagreb", "BEGIN:DAYLIGHT", "TZOFFSETFROM:+0100", "TZOFFSETTO:+0200", "TZNAME:CEST", "DTSTART:19700329T020000", "RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU", "END:DAYLIGHT",
    "BEGIN:STANDARD", "TZOFFSETFROM:+0200", "TZOFFSETTO:+0100", "TZNAME:CET", "DTSTART:19701025T030000", "RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU", "END:STANDARD", "END:VTIMEZONE"];
  javno_().matches.filter(function (m) { return (uzrast === "svi" || m.age === uzrast) && /^\d{4}-\d\d-\d\d$/.test(m.date); }).forEach(function (m) {
    var d = m.date.split("-").map(Number), v = /^(\d\d?):(\d\d)$/.exec(m.time || ""), a = Date.UTC(d[0], d[1] - 1, d[2], v ? +v[1] : 0, v ? +v[2] : 0);
    var z = function (t) { return Utilities.formatDate(new Date(t), "UTC", v ? "yyyyMMdd'T'HHmmss" : "yyyyMMdd"); }, p = v ? ";TZID=Europe/Zagreb:" : ";VALUE=DATE:";
    L.push("BEGIN:VEVENT", "UID:" + m.id + "@kalendar", "DTSTAMP:" + sad, "DTSTART" + p + z(a), "DTEND" + p + z(a + (v ? 72e5 : 864e5)),
      "SUMMARY:" + e(m.home + " – " + m.away + (m.result ? " " + m.result : "")), "DESCRIPTION:" + e([m.age, m.comp, /^\d+$/.test(m.round) ? m.round + ". kolo" : m.round].filter(Boolean).join(", ")));
    if (m.place) L.push("LOCATION:" + e(m.place));
    L.push("END:VEVENT");
  });
  L.push("END:VCALENDAR");
  return ContentService.createTextOutput(L.map(prelomi).join("\r\n") + "\r\n").setMimeType(ContentService.MimeType.ICAL);
}

/* ---------- 4. KLUB ŠALJE SADRŽAJ ---------- */
function doPost(e) {
  var C = CacheService.getScriptCache(), zahtjev = "", ids = [];
  try {
    var u = JSON.parse(e.postData.contents), P = PropertiesService.getScriptProperties();
    if (!P.getProperty("KOD") || String(u.kod || "").trim().toLowerCase() !== P.getProperty("KOD")) return json_({ success: false, code: "kod", message: "Kod nije ispravan." });
    if (u.akcija === "prijava") return json_({ success: true });

    /* isto slanje dvaput (npr. veza je pukla pa je klub ponovio) sprema se samo jednom */
    if (!/^[\w-]{10,60}$/.test(String(u.zahtjev))) return greska_("Neispravan zahtjev.");
    if (C.get("z" + u.zahtjev)) return json_(JSON.parse(C.get("z" + u.zahtjev)));

    var o = provjeri_(u);
    if (typeof o === "string") return greska_(o);

    var slike = u.slike || [];
    if (slike.length) {
      var mapa = DriveApp.getFolderById(P.getProperty("MAPA")), ime = (o["Naslov"] || o["Vrsta"]).slice(0, 60);
      slike.map(function (s) { return Utilities.base64Decode(s); }).forEach(function (b, i) {
        if (b.length > 5e6 || (b[0] & 255) !== 0xFF || (b[1] & 255) !== 0xD8) throw new Error("Slika nije ispravna");
        var f = mapa.createFile(Utilities.newBlob(b, "image/jpeg", vrijeme_().slice(0, 10) + " " + ime + " " + (i + 1) + ".jpg"));
        ids.push(f.getId());
        f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      });
    }

    var brava = LockService.getScriptLock(); brava.waitLock(30000);
    try {
      /* isti zahtjev koji je stigao dok su se slike spremale */
      if (C.get("z" + u.zahtjev)) { baci_(ids); return json_(JSON.parse(C.get("z" + u.zahtjev))); }
      var l = list_(), svi = redci_(l);
      if (o["Zamjenjuje"]) {
        var stari = vazece_(svi)[o["Zamjenjuje"]];
        if (!stari || (o["Vrsta"] !== "Brisanje" && stari["Vrsta"] !== o["Vrsta"])) { baci_(ids); return greska_("Ta objava više ne postoji. Osvježite stranicu."); }
        if (!ids.length && o["Vrsta"] !== "Brisanje") o["Slike"] = stari["Slike"]; /* bez novih slika ostaju stare */
        if (o["Vrsta"] === "Obavijest") o["Datum"] = stari["Datum"];
        if (o["Vrsta"] === "Brisanje") o["Naslov"] = "Ukloni: " + opis_(stari);
      }
      if (ids.length) o["Slike"] = ids.join(" ");
      var mj = vrijeme_().slice(0, 7), broj = 1 + svi.filter(function (r) { return r["Zaprimljeno"].slice(0, 7) === mj && r["Status"] !== ZAUSTAVLJENO && r["Vrsta"] !== "Brisanje"; }).length;
      var preko = POSTAVKE.MJESECNI_LIMIT > 0 && broj > POSTAVKE.MJESECNI_LIMIT && o["Vrsta"] !== "Brisanje";
      o["Šifra"] = Utilities.getUuid().slice(0, 13);
      o["Zaprimljeno"] = vrijeme_(); o["Objavi od"] = vrijeme_(POSTAVKE.ODGODA_MIN); o["Status"] = preko ? CEKA : ZAKAZANO;
      if (o["Vrsta"] === "Obavijest" && !o["Datum"]) o["Datum"] = o["Objavi od"].slice(0, 10);
      var red = l.getLastRow() + 1; if (red > l.getMaxRows()) l.insertRowsAfter(l.getMaxRows(), 200);
      l.getRange(red, 1, 1, STUPCI.length).setNumberFormat("@").setValues([STUPCI.map(function (s) { return celija_(o[s]); })]);
      SpreadsheetApp.flush();
      zahtjev = JSON.stringify({ success: true, ceka: preko });
      C.put("z" + u.zahtjev, zahtjev, 21600);
    } finally { brava.releaseLock(); }
  } catch (x) {
    console.error(x);
    if (!zahtjev) { baci_(ids); return greska_("Slanje nije uspjelo. Pokušajte ponovno."); }
  }
  /* sadržaj je spremljen; ako e-mail ne prođe, objava svejedno vrijedi */
  try { javi_(o, broj, preko); } catch (x) { console.error(x); }
  return json_(JSON.parse(zahtjev));
}

/* vraća objekt spreman za tablicu ili tekst greške */
function provjeri_(u) {
  var vrsta = String(u.vrsta), V = Object.prototype.hasOwnProperty.call(VRSTE, vrsta) ? VRSTE[vrsta] : null, ulaz = u.polja || {}, o = { "Vrsta": vrsta };
  if (!V) return "Nepoznata vrsta sadržaja.";
  V.polja.forEach(function (k) { o[k] = String(ulaz[k] == null ? "" : ulaz[k]).trim().slice(0, k === "Tekst" || k === "Tablica" ? 8000 : 150); });
  o["Poslao"] = String(u.poslao || "").trim().slice(0, 80);
  o["Zamjenjuje"] = vrsta === "Tablica" ? "" : String(u.zamjenjuje || "").trim().slice(0, 40);
  var fali = V.obavezna.filter(function (k) { return !o[k]; });
  if (fali.length) return "Nedostaje: " + fali.join(", ") + ".";
  if (vrsta === "Brisanje" && !o["Zamjenjuje"]) return "Odaberite što treba ukloniti.";
  if (o["Datum"] && !/^\d{4}-\d\d-\d\d$/.test(o["Datum"])) return "Datum nije ispravan.";
  if (o["Dan"] && DANI.indexOf(o["Dan"]) < 0) return "Dan nije ispravan.";
  if (o["Rezultat"]) { o["Rezultat"] = o["Rezultat"].replace(/\s+/g, ""); if (!/^\d{1,2}:\d{1,2}$/.test(o["Rezultat"])) return "Rezultat upišite kao 2:1."; }
  if (vrsta === "Tablica") {
    try {
      var r = JSON.parse(o["Tablica"]);
      if (!r.length || r.length > 30 || !r.every(function (x) { return x.length === 8; })) throw 0;
      o["Tablica"] = JSON.stringify(r.map(function (x) { return x.map(function (y) { return String(y).slice(0, 60); }); }));
    } catch (x) { return "Tablica nije ispravna."; }
  }
  var n = (u.slike || []).length;
  if (n && !V.slike) return "Uz ovu vrstu sadržaja ne idu slike.";
  if (n > 10) return "Najviše 10 slika odjednom.";
  if (n && u.privola !== true) return "Potvrdite da klub smije objaviti slike.";
  if (V.slikeObavezne && !n && !o["Zamjenjuje"]) return "Dodajte barem jednu sliku.";
  return o;
}
function baci_(ids) { ids.forEach(function (id) { try { DriveApp.getFileById(id).setTrashed(true); } catch (x) { console.error(x); } }); }

/* ---------- 5. E-MAIL VAMA I STRANICA ZA ZAUSTAVLJANJE ---------- */
function opis_(o) {
  if (o["Vrsta"] === "Utakmica") return o["Uzrast"] + ": " + o["Domaćin"] + " – " + o["Gost"] + (o["Rezultat"] ? " " + o["Rezultat"] : "");
  if (o["Vrsta"] === "Trening") return o["Uzrast"] + ", " + o["Dan"] + " " + o["Vrijeme"];
  if (o["Vrsta"] === "Tablica") return o["Uzrast"];
  return o["Naslov"];
}
function javi_(o, broj, preko) {
  var polja = ["Naslov", "Tekst", "Uzrast", "Natjecanje", "Kolo", "Datum", "Dan", "Vrijeme", "Mjesto", "Domaćin", "Gost", "Rezultat", "Poslao"];
  var slika = o["Slike"] ? o["Slike"].split(" ").length : 0, limit = POSTAVKE.MJESECNI_LIMIT;
  MailApp.sendEmail({
    to: POSTAVKE.EMAIL || Session.getEffectiveUser().getEmail(),
    name: POSTAVKE.KLUB + " – sadržaj",
    subject: ((preko ? "ČEKA ODOBRENJE: " : "") + o["Vrsta"] + " – " + opis_(o)).replace(/\s+/g, " ").slice(0, 150),
    body: (preko ? "Mjesečni limit je potrošen, pa se ovo NEĆE objaviti dok ne odobrite.\n" : "Objavljuje se samo: " + o["Objavi od"] + "\n") +
      "Pregled, zaustavljanje ili objava odmah:\n" + ScriptApp.getService().getUrl() + "?objava=" + o["Šifra"] + "&k=" + potpis_(o["Šifra"]) + "\n\n" +
      (o["Zamjenjuje"] && o["Vrsta"] !== "Brisanje" ? "Izmjena postojeće objave\n" : "") +
      polja.filter(function (k) { return o[k]; }).map(function (k) { return k + ": " + o[k]; }).join("\n") +
      (slika ? "\nBroj slika: " + slika : "") + "\n\nObjava ovaj mjesec: " + (o["Vrsta"] === "Brisanje" ? broj - 1 : broj) + (limit ? " / " + limit : "")
  });
}
function potpis_(id) {
  return Utilities.computeHmacSha256Signature(id, PropertiesService.getScriptProperties().getProperty("TAJNA"))
    .map(function (b) { return ("0" + (b & 255).toString(16)).slice(-2); }).join("");
}
/* otvaranje poveznice ništa ne mijenja (pretinci ponekad sami otvaraju poveznice), mijenja tek klik na gumb */
function stranicaObjave_(id, k) {
  if (k !== potpis_(id)) return ContentService.createTextOutput("Poveznica nije ispravna.");
  var o = redci_(list_()).filter(function (r) { return r["Šifra"] === id; })[0];
  if (!o) return ContentService.createTextOutput("Objava ne postoji.");
  var h = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); };
  var arg = JSON.stringify(id) + "," + JSON.stringify(k);
  var slike = (o["Slike"] ? o["Slike"].split(/[\s,]+/) : []).map(function (s) { return '<img src="https://drive.google.com/thumbnail?id=' + h(s) + '&amp;sz=w400" alt="">'; }).join("");
  return HtmlService.createHtmlOutput('<!doctype html><style>body{font:16px/1.5 system-ui,sans-serif;max-width:640px;margin:24px auto;padding:0 16px;color:#0f172a}button{font:600 16px system-ui;padding:13px 20px;border:0;border-radius:10px;margin:0 8px 8px 0;cursor:pointer;color:#fff;background:#275f99}button.s{background:#d42e40}img{width:140px;height:105px;object-fit:cover;border-radius:8px;margin:0 8px 8px 0}#p{white-space:pre-wrap}</style>' +
    "<h2>" + h(o["Vrsta"]) + ": " + h(opis_(o)) + '</h2><p>Status: <b id="s">' + h(o["Status"]) + "</b>, objava od " + h(o["Objavi od"]) + '</p><p id="p">' + h(o["Tekst"]) + "</p><div>" + slike + "</div>" +
    "<p><button onclick='radi(\"objavi\")'>Objavi odmah</button><button class=s onclick='radi(\"zaustavi\")'>Zaustavi / makni sa stranice</button></p>" +
    "<script>function radi(r){var s=document.getElementById('s');s.textContent='…';google.script.run.withSuccessHandler(function(t){s.textContent=t}).withFailureHandler(function(){s.textContent='Greška, pokušajte ponovno'}).promijeniStatus(" + arg + ",r)}</script>")
    .setTitle(POSTAVKE.KLUB + " – objava").addMetaTag("viewport", "width=device-width,initial-scale=1");
}
function promijeniStatus(id, k, radnja) {
  id = String(id);
  if (k !== potpis_(id)) throw new Error("Neispravan ključ");
  var brava = LockService.getScriptLock(); brava.waitLock(30000);
  try {
    var l = list_(), svi = redci_(l), o = svi.filter(function (r) { return r["Šifra"] === id; })[0];
    if (!o) throw new Error("Objava ne postoji");
    var stop = radnja === "zaustavi";
    if (!stop) l.getRange(o._red, STUPCI.indexOf("Objavi od") + 1).setValue(vrijeme_());
    l.getRange(o._red, STUPCI.indexOf("Status") + 1).setValue(stop ? ZAUSTAVLJENO : ZAKAZANO);
    /* slike zaustavljene objave više nisu dostupne ni preko poveznice, osim ako ih koristi druga verzija iste objave */
    var drugdje = svi.filter(function (r) { return r["Šifra"] !== id && r["Status"] !== ZAUSTAVLJENO; }).map(function (r) { return r["Slike"]; }).join(" ");
    (o["Slike"] ? o["Slike"].split(/[\s,]+/) : []).forEach(function (s) {
      if (stop && drugdje.indexOf(s) >= 0) return;
      if (stop) DriveApp.getFileById(s).setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.VIEW);
      else DriveApp.getFileById(s).setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    });
    SpreadsheetApp.flush();
    CacheService.getScriptCache().remove("javno");
    return stop ? "Zaustavljeno (na stranici nestaje unutar minute)" : "Objavljeno";
  } finally { brava.releaseLock(); }
}

function greska_(t) { return json_({ success: false, message: t }); }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
