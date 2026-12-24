/* =========================================================
   PODACI KLUBA: ovdje se mijenja sadržaj za drugi klub
   (naziv, godina, grb, kontakt, sponzori, podaci za uplatu i članarine).
   Vrijedi za sve stranice. Svi podaci su primjeri.
   Nakon promjene naziva, godine, grba, boja ili adrese pokrenite
   python alati/pripremi.py (ikona, slika za dijeljenje, obrasci).
   ========================================================= */
var CLUB={
 name:"NK Premium",
 year:1950 /* godina osnutka; iz nje se računaju i "76 godina", "više od 70 godina"... */,
 crest:"" /* slika grba, npr. "slike/grb.png" (najbolje PNG ili SVG s prozirnom pozadinom); dok je prazno, crta se grb s imenom i godinom */,
 site:"https://desinec.github.io/nk-premium-web" /* adresa stranice kad je objavljena, npr. "https://www.nk-klub.hr"; potrebna za sliku pri dijeljenju linka */,
 team:"Premium" /* dio imena po kojem se prepoznaje naš klub u utakmicama i tablicama */,
 ages:["Seniori","Juniori (U-19)","Kadeti (U-17)","Stariji pioniri (U-15)","Mlađi pioniri (U-13)","Limači (U-11)","Početnici (U-9)","Prstići (U-7)"],
 /* link Google skripte za sadržaj (apps-script/sadrzaj.gs), završava na /exec.
    Odatle dolaze obavijesti, utakmice, treninzi, tablice i galerija. Dok je prazno, prikazuju se primjeri iz js/primjer.js. */
 api:"",
 /* WEBSHOP, RECENZIJE I NEWSLETTER: link Google skripte apps-script/premium.gs, završava na /exec.
    Dok je prazno, prikazuju se primjeri iz js/primjer-premium.js, a narudžbe i prijave se ne šalju. */
 shop:{api:""},
 demo:true /* samo za pokaznu stranicu: cjeline u koje klub još ništa nije poslao prikazuju primjere. Za pravi klub obavezno false. */,
 contact:{addr:"Ulica sportaša 1, 10000 Zagreb",email:"info@nkpremium.hr",phone:"+385 1 234 5678",facebook:"#",
  map:"Zagreb, Hrvatska" /* pojam za kartu: adresa ili naziv igrališta */,
  formKey:"a8193372-2185-4764-a18d-85cfd5898d7d" /* Access Key s web3forms.com: određuje na koji e-mail stižu poruke s kontakt obrasca (smije biti javan); dok je prazno, obrazac ne šalje */,
  formUrl:"https://script.google.com/macros/s/AKfycbzlzfGwlTCdyJt3DgXaX8Ra4qAs-hVORkcjcbkO-HS4ll3W32IDgoolQxXLO2SYi7jpOA/exec" /* link Google skripte za obrasce Kontakt i Upis (apps-script/obrasci.gs), završava na /exec; dok je prazno, koristi se Web3Forms (formKey) */},
 /* Sponzori: {name, logo (poveznica na sliku, nije obavezno), url}. Primjeri, zamijenite pravim sponzorima. */
 sponsors:[{name:"Sponzor 1",logo:"",url:"#"},{name:"Sponzor 2",logo:"",url:"#"},{name:"Sponzor 3",logo:"",url:"#"},
  {name:"Sponzor 4",logo:"",url:"#"},{name:"Sponzor 5",logo:"",url:"#"},{name:"Sponzor 6",logo:"",url:"#"}],
 /* Uplata članarine. IBAN je primjer. Uzrasti: "naziv; iznos" po retku */
 pay:{name:"NK Premium",addr:"Ulica sportasa 1",city:"10000 Zagreb",iban:"HR1210010051863000160",model:"HR99",ref:"",
  fees:"Početnici (U-7 do U-11); 25\nPioniri i kadeti (U-13 do U-17); 30\nJuniori i seniori; 35"},
 /* Stručni stožer. img = fotografija (npr. "slike/treneri/ime.jpg"); dok je prazno, prikazuju se inicijali. */
 coaches:[
  {name:"Ivan Primjer",role:"Glavni trener",team:"Seniori",license:"UEFA A",img:""},
  {name:"Marko Primjer",role:"Pomoćni trener",team:"Seniori",license:"UEFA B",img:""},
  {name:"Petar Primjer",role:"Trener vratara",team:"Sve kategorije",license:"UEFA GK B",img:""},
  {name:"Luka Primjer",role:"Trener",team:"Juniori i kadeti",license:"UEFA B",img:""},
  {name:"Ana Primjer",role:"Trenerica",team:"Pioniri",license:"UEFA C",img:""},
  {name:"Josip Primjer",role:"Voditelj škole nogometa",team:"Prstići, početnici i limači",license:"UEFA C",img:""}],
 /* Seniorska momčad. n = broj na dresu, img = fotografija (npr. "slike/igraci/ime.jpg"); dok je prazno, prikazuje se silueta.
    stats: do 4 podatka na kartici igrača, nazive slobodno mijenjajte. Izostavite stats ako ih ne želite prikazati. */
 squad:[
  {n:1,name:"Ante Primjer",pos:"Vratar",year:1998,img:"",stats:{"Nastupi":12,"Bez primljenog gola":5,"Primljeni golovi":12,"Žuti kartoni":1}},
  {n:12,name:"Filip Primjer",pos:"Vratar",year:2005,img:"",stats:{"Nastupi":1,"Bez primljenog gola":0,"Primljeni golovi":2,"Žuti kartoni":0}},
  {n:2,name:"Matej Primjer",pos:"Branič",year:1999,img:"",stats:{"Nastupi":13,"Golovi":1,"Asistencije":3,"Žuti kartoni":2}},
  {n:3,name:"Karlo Primjer",pos:"Branič",year:2001,img:"",stats:{"Nastupi":12,"Golovi":0,"Asistencije":4,"Žuti kartoni":1}},
  {n:4,name:"Dino Primjer",pos:"Branič",year:1995,img:"",stats:{"Nastupi":13,"Golovi":2,"Asistencije":0,"Žuti kartoni":4}},
  {n:5,name:"Tin Primjer",pos:"Branič",year:2003,img:"",stats:{"Nastupi":11,"Golovi":1,"Asistencije":0,"Žuti kartoni":2}},
  {n:15,name:"Leon Primjer",pos:"Branič",year:2006,img:"",stats:{"Nastupi":5,"Golovi":0,"Asistencije":0,"Žuti kartoni":1}},
  {n:16,name:"Mihael Primjer",pos:"Branič",year:2004,img:"",stats:{"Nastupi":4,"Golovi":0,"Asistencije":0,"Žuti kartoni":0}},
  {n:6,name:"Bruno Primjer",pos:"Vezni igrač",year:1997,img:"",stats:{"Nastupi":13,"Golovi":1,"Asistencije":2,"Žuti kartoni":5}},
  {n:8,name:"Nikola Primjer",pos:"Vezni igrač",year:2000,img:"",stats:{"Nastupi":12,"Golovi":3,"Asistencije":5,"Žuti kartoni":1}},
  {n:10,name:"Domagoj Primjer",pos:"Vezni igrač",year:1996,img:"",stats:{"Nastupi":13,"Golovi":5,"Asistencije":7,"Žuti kartoni":2}},
  {n:14,name:"Jakov Primjer",pos:"Vezni igrač",year:2004,img:"",stats:{"Nastupi":8,"Golovi":1,"Asistencije":1,"Žuti kartoni":0}},
  {n:18,name:"Roko Primjer",pos:"Vezni igrač",year:2005,img:"",stats:{"Nastupi":6,"Golovi":0,"Asistencije":1,"Žuti kartoni":1}},
  {n:17,name:"Patrik Primjer",pos:"Vezni igrač",year:2006,img:"",stats:{"Nastupi":3,"Golovi":0,"Asistencije":0,"Žuti kartoni":0}},
  {n:7,name:"Stjepan Primjer",pos:"Napadač",year:2002,img:"",stats:{"Nastupi":13,"Golovi":4,"Asistencije":4,"Žuti kartoni":1}},
  {n:9,name:"Tomislav Primjer",pos:"Napadač",year:1994,img:"",stats:{"Nastupi":13,"Golovi":9,"Asistencije":2,"Žuti kartoni":3}},
  {n:11,name:"Borna Primjer",pos:"Napadač",year:2003,img:"",stats:{"Nastupi":12,"Golovi":4,"Asistencije":3,"Žuti kartoni":0}},
  {n:19,name:"Fran Primjer",pos:"Napadač",year:2005,img:"",stats:{"Nastupi":5,"Golovi":0,"Asistencije":1,"Žuti kartoni":0}}],
 captain:10 /* broj kapetana */,
 /* Postava na terenu. formation: broj igrača po linijama, od obrane prema napadu (npr. "4-4-2", "4-2-3-1", "3-5-2").
    lineup: brojevi dresova. Prvo vratar, zatim svaka linija slijeva nadesno. Svi ostali iz popisa sjede na klupi. */
 formation:"4-3-3",
 lineup:[1, 3,5,4,2, 8,6,10, 11,9,7],
 /* Dokumenti za preuzimanje: datoteke su u mapi dokumenti/ */
 docs:[
  {group:"Obrasci",name:"Pristupnica klubu",note:"Za nove članove svih uzrasta.",file:"dokumenti/pristupnica.pdf"},
  {group:"Suglasnosti",name:"Suglasnost roditelja za treniranje",note:"Obavezna za sve maloljetne igrače.",file:"dokumenti/suglasnost-roditelja.pdf"},
  {group:"Suglasnosti",name:"Privola za fotografiranje",note:"Za objavu fotografija djeteta na stranici kluba.",file:"dokumenti/privola-fotografije.pdf"},
  {group:"Pravilnici",name:"Pravila ponašanja",note:"Za igrače, roditelje i navijače.",file:"dokumenti/pravila-ponasanja.pdf"}],
 faq:[
  {group:"Upis i prvi trening",items:[
   ["S koliko godina dijete može početi trenirati?","U školu nogometa primamo djecu od 5 godina. Najmlađi treniraju kroz igru, bez pritiska rezultata."],
   ["Može li dijete prvo doći isprobati?","Naravno. Prvi trening je besplatan i ne obvezuje vas ni na što. Ispunite kratku prijavu na stranici Upis i trener će vam javiti termin."],
   ["Može li se dijete upisati usred sezone?","Da, upisi traju cijele godine."],
   ["Treniraju li kod vas i djevojčice?","Da. U mlađim uzrastima djevojčice i dječaci treniraju zajedno."]]},
  {group:"Oprema i dokumenti",items:[
   ["Što dijete treba za prvi trening?","Sportsku odjeću, tenisice ili kopačke i bocu vode. Štitnike za potkoljenice možete posuditi u klubu."],
   ["Koji su dokumenti potrebni za upis?","Liječnička potvrda, kopija osobne iskaznice ili rodnog lista, suglasnost roditelja i jedna fotografija. Obrasce možete preuzeti na stranici Dokumenti."],
   ["Tko nabavlja dresove?","Dres za utakmice osigurava klub. Opremu za trening nabavljaju roditelji."]]},
  {group:"Članarina",items:[
   ["Kako se plaća članarina?","Na stranici Članarina odaberite uzrast i skenirajte barkod mobilnim bankarstvom. Članarina se plaća do 15. u mjesecu."],
   ["Postoji li popust za braću i sestre?","Da, za drugo dijete iz iste obitelji članarina je umanjena 50 %."]]},
  {group:"Treninzi i utakmice",items:[
   ["Gdje mogu vidjeti raspored?","Termini su na stranicama Treninzi i Utakmice. Promjene objavljujemo i u Obavijestima."],
   ["Što ako dijete ne može doći na trening?","Javite se treneru porukom ili pozivom, najbolje dan prije."],
   ["Trenira li se po kiši?","Uglavnom da. Ako se trening otkaže zbog vremena, objavit ćemo to na stranici."]]}]
};
