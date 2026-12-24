/* Stranica za klub (posalji.html): šalje sadržaj Google skripti (apps-script/sadrzaj.gs) */
(function(){
"use strict";
var $=NK.$,el=NK.el,opt=NK.opt,S=NK.sadrzaj,data=null,type="",pics=[],reqId="";
var MAX=10,DANI=["Ponedjeljak","Utorak","Srijeda","Četvrtak","Petak","Subota","Nedjelja"];
function store(k,v){try{if(v===undefined)return localStorage.getItem(k)||"";localStorage.setItem(k,v)}catch(e){}return ""}
function show(id){["ps-login","ps-pick","ps-box","ps-done"].forEach(function(x){$(x).hidden=x!==id});window.scrollTo(0,0)}
function post(o){o.kod=store("nk-kod");return fetch(CLUB.api,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(o)}).then(function(r){return r.json()})}
function err(id,t){$(id).textContent=t||"";$(id).hidden=!t}

/* ---------- prijava kodom (pamti se na uređaju) ---------- */
$("ps-login").onsubmit=function(e){e.preventDefault();var b=this.querySelector("button");err("ps-login-err");
 if(!CLUB.api){err("ps-login-err","Slanje još nije uključeno: u js/club.js nije upisan link skripte (api).");return}
 store("nk-kod",$("ps-kod").value.trim().toLowerCase());store("nk-ime",$("ps-ime").value.trim());b.disabled=true;
 post({akcija:"prijava"}).then(function(j){if(j.success)show("ps-pick");else{store("nk-kod","");err("ps-login-err",j.message)}},function(){err("ps-login-err","Nema veze. Provjerite internet i pokušajte ponovno.")})
  .then(function(){b.disabled=false})};

/* ---------- polja za pojedinu vrstu ----------
   [naziv u skripti, tekst, vrsta polja, obavezno, dodatno] */
var AGE=["Uzrast","Uzrast","age",1];
var TYPES={
 "Obavijest":{icon:"i-mail",list:"news",f:[["Naslov","Naslov","text",1],["Tekst","Tekst","area",1]],pics:1},
 "Utakmica":{icon:"i-ball",label:"Utakmica ili rezultat",list:"matches",f:[AGE,["Datum","Datum","date",1],["Vrijeme","Vrijeme","time",0],["Domaćin","Domaćin","text",1],["Gost","Gost","text",1],["Mjesto","Mjesto","text",0],["Natjecanje","Natjecanje","text",0],["Kolo","Kolo","text",0],["Rezultat","Rezultat (upišite nakon utakmice)","text",0,"npr. 2:1"]]},
 "Trening":{icon:"i-cal",label:"Termin treninga",list:"trainings",f:[AGE,["Dan","Dan","day",1],["Vrijeme","Vrijeme","text",1,"npr. 18:00 – 19:30"],["Mjesto","Mjesto","text",0],["Tekst","Napomena","text",0]]},
 "Galerija":{icon:"i-users",label:"Fotografije",list:"gallery",f:[["Naslov","Naziv događaja","text",1,"npr. Turnir u Lugu"],["Datum","Datum događaja","date",1]],pics:2},
 "Tablica":{icon:"i-cup",label:"Tablica lige",f:[AGE,["Natjecanje","Natjecanje","text",0],["Tablica","Zalijepite tablicu","table",1]]}};
/* nazivi polja u već objavljenom sadržaju */
var MAP={Naslov:"title",Tekst:"text",Uzrast:"age",Datum:"date",Vrijeme:"time",Dan:"day",Mjesto:"place","Domaćin":"home",Gost:"away",Natjecanje:"comp",Kolo:"round",Rezultat:"result"};
function val(x,k){return k==="Tekst"&&type==="Trening"?x.note:x[MAP[k]]}
function name(x){return type==="Utakmica"?S.fmtLong(x.date)+" "+x.home+" – "+x.away+" ("+x.age+")":type==="Trening"?x.age+", "+x.day+" "+x.time:S.fmtLong(x.date)+" "+x.title}

Object.keys(TYPES).forEach(function(k){var b=el("button");b.type="button";b.innerHTML='<svg aria-hidden="true"><use href="#'+TYPES[k].icon+'"/></svg>';b.appendChild(el("span",null,TYPES[k].label||k));b.onclick=function(){open(k)};$("ps-types").appendChild(b)});

function field(f){var l=el("label",null,f[1]+(f[3]?" *":"")),i;
 if(f[2]==="area"||f[2]==="table"){i=el("textarea",f[2]==="table"?"mono":"");i.rows=f[2]==="table"?9:7;if(f[2]==="table")i.placeholder="1  NK Sloga  13  10  2  1  34:11  32"}
 else if(f[2]==="age"||f[2]==="day"){i=el("select");opt(i,"","Odaberite");(f[2]==="age"?CLUB.ages:DANI).forEach(function(a){opt(i,a,a)})}
 else{i=el("input");i.type=f[2];if(f[2]==="text")i.maxLength=150;if(f[4])i.placeholder=f[4]}
 i.dataset.k=f[0];i.required=!!f[3];l.appendChild(i);return l}

function open(k){type=k;pics=[];reqId="";var T=TYPES[k],B=$("ps-fields"),X=null;B.textContent="";err("ps-err");$("ps-wait").textContent="";$("ps-title").textContent=T.label||k;
 /* izmjena ili uklanjanje onoga što je već na stranici */
 if(T.list){X=el("select");X.id="ps-old";opt(X,"","Novo");var l=el("label",null,"Novo ili izmjena postojećeg");l.appendChild(X);B.appendChild(l);
  if(data)fillOld(X);
  var rm=el("label","check"),c=el("input");c.type="checkbox";c.id="ps-rm";rm.appendChild(c);rm.appendChild(el("span",null,"Ukloni ovo sa stranice"));rm.hidden=true;B.appendChild(rm);
  var toggle=function(){NK.each("#ps-fields [data-part]",function(n){n.hidden=c.checked;Array.prototype.forEach.call(n.querySelectorAll("[data-k],#ps-priv"),function(i){i.disabled=c.checked})})};
  c.onchange=toggle;
  X.onchange=function(){var o=(data[T.list]||[]).filter(function(x){return x.id===X.value})[0];rm.hidden=!o;c.checked=false;toggle();
   NK.each("#ps-fields [data-k]",function(i){i.value=o?val(o,i.dataset.k)||"":"";if(o&&i.tagName==="SELECT"&&i.selectedIndex<0){opt(i,val(o,i.dataset.k),val(o,i.dataset.k));i.value=val(o,i.dataset.k)}})}}
 var P=el("div");P.dataset.part=1;P.style.cssText="display:grid;gap:16px";T.f.forEach(function(f){P.appendChild(field(f))});B.appendChild(P);
 if(k==="Tablica"){P.appendChild(el("p","note","Označite tablicu na stranici natjecanja, kopirajte je i zalijepite ovdje. Redoslijed u retku: mjesto, klub, odigrano, pobjede, neriješeno, porazi, golovi, bodovi."));
  var pv=el("div","tb");pv.hidden=true;P.appendChild(pv);P.querySelector("textarea").addEventListener("input",function(){preview(pv,parseTable(this.value))})}
 if(T.pics)picsPart(P);
 show("ps-box")}
function fillOld(X){(data[TYPES[type].list]||[]).slice().sort(function(a,b){return String(b.date||"").localeCompare(String(a.date||""))}).forEach(function(x){opt(X,x.id,name(x))})}

/* ---------- tablica lige iz zalijepljenog teksta ---------- */
function parseTable(t){var rows=[],bad=[];t.split(/\r?\n/).forEach(function(line){
  var p=line.replace(/(\d)\s*:\s*(\d)/g,"$1:$2").trim().split(/\s+/);if(!/^\d+\.?$/.test(p[0])||p.length<8){if(/\d/.test(line))bad.push(line.trim());return}
  /* naziv kluba smije završiti brojem: granica je ondje gdje je odigrano = pobjede + neriješeno + porazi */
  for(var i=2;i<=p.length-6;i++){var n=p.slice(i);if(!n.every(function(x){return /^[+\-–]?\d+$|^\d+:\d+$/.test(x)}))continue;
   if(+n[0]!==+n[1]+ +n[2]+ +n[3])continue;
   var g=n.filter(function(x){return x.indexOf(":")>0})[0]||(n.length>=7?n[4]+":"+n[5]:"");if(!g)continue;
   rows.push([p[0].replace(".",""),p.slice(1,i).join(" "),n[0],n[1],n[2],n[3],g,n[n.length-1]]);return}
  bad.push(line.trim())});return {rows:rows,bad:bad}}
function preview(b,r){b.hidden=!r.rows.length;b.textContent="";var t=el("table");r.rows.forEach(function(x){var y=el("tr");x.forEach(function(v,i){y.appendChild(el("td",i===1?"":"n",v))});t.appendChild(y)});b.appendChild(t);
 err("ps-err",r.bad.length?"Ovaj redak nije prepoznat: "+r.bad[0].slice(0,80):"")}

/* ---------- slike: smanje se na uređaju prije slanja (ujedno se briše i lokacija snimanja) ---------- */
function picsPart(P){var l=el("label",null,"Slike"+(TYPES[type].pics===2?" *":" (nije obavezno)")+", najviše "+MAX),i=el("input");i.type="file";i.accept="image/*";i.multiple=true;i.id="ps-file";l.appendChild(i);P.appendChild(l);
 var g=el("div","ps-pics");g.id="ps-pics";P.appendChild(g);
 var c=el("label","check"),x=el("input");x.type="checkbox";x.id="ps-priv";c.appendChild(x);c.appendChild(el("span",null,"Klub smije objaviti ove slike i ima privolu roditelja za djecu koja se na njima prepoznaju."));c.hidden=true;P.appendChild(c);
 i.onchange=function(){var f=Array.prototype.slice.call(i.files);i.value="";err("ps-err");
  if(pics.length+f.length>MAX){err("ps-err","Odjednom možete poslati najviše "+MAX+" slika.");f=f.slice(0,MAX-pics.length)}
  $("ps-send").disabled=true;
  f.reduce(function(p,x){return p.then(function(){return shrink(x)}).then(function(u){pics.push(u)},function(){err("ps-err","Slika "+x.name+" ne može se učitati. Pošaljite je kao JPG ili PNG.")})},Promise.resolve())
   .then(function(){$("ps-send").disabled=false;drawPics()})}}
function drawPics(){reqId="";var g=$("ps-pics");if(!g)return;g.textContent="";pics.forEach(function(u,i){var d=el("div"),m=el("img");m.src=u;m.alt="Slika "+(i+1);d.appendChild(m);var b=el("button",null,"✕");b.type="button";b.setAttribute("aria-label","Makni sliku "+(i+1));b.onclick=function(){pics.splice(i,1);drawPics()};d.appendChild(b);g.appendChild(d)});
 var x=$("ps-priv");x.required=pics.length>0;x.closest("label").hidden=!pics.length}
function shrink(file){return new Promise(function(ok,no){var u=URL.createObjectURL(file),i=new Image();
 i.onload=function(){var k=Math.min(1,1600/Math.max(i.naturalWidth,i.naturalHeight)),c=el("canvas");c.width=Math.round(i.naturalWidth*k);c.height=Math.round(i.naturalHeight*k);
  var x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL("image/jpeg",.82))};
 i.onerror=function(){URL.revokeObjectURL(u);no()};i.src=u})}

/* ---------- slanje ---------- */
$("ps-form").addEventListener("input",function(){reqId=""}); /* promijenjen sadržaj je novo slanje */
$("ps-form").onsubmit=function(e){e.preventDefault();err("ps-err");
 var old=$("ps-old")?$("ps-old").value:"",rm=!!($("ps-rm")&&$("ps-rm").checked),o={akcija:"objava",vrsta:rm?"Brisanje":type,poslao:store("nk-ime"),zamjenjuje:old,polja:{}};
 if(!rm){NK.each("#ps-fields [data-k]",function(i){o.polja[i.dataset.k]=i.value.trim()});
  if(type==="Tablica"){var t=parseTable(o.polja.Tablica);if(!t.rows.length||t.bad.length){err("ps-err",t.bad.length?"Ovaj redak nije prepoznat: "+t.bad[0].slice(0,80):"Tablica nije prepoznata.");return}o.polja.Tablica=JSON.stringify(t.rows)}
  if(type==="Utakmica"&&!S.ours(o.polja["Domaćin"])&&!S.ours(o.polja.Gost)){err("ps-err","Jedan od klubova mora biti "+CLUB.name+".");return}
  if(TYPES[type].pics===2&&!pics.length&&!old){err("ps-err","Dodajte barem jednu sliku.");return}
  o.slike=pics.map(function(u){return u.split(",")[1]});o.privola=!!($("ps-priv")&&$("ps-priv").checked)}
 /* ponovljeno slanje istog sadržaja nosi isti broj, pa se ne objavi dvaput */
 reqId=reqId||"z"+Date.now()+"-"+Math.random().toString(36).slice(2,12);o.zahtjev=reqId;
 var b=$("ps-send");b.disabled=true;b.textContent="Šaljem…";$("ps-wait").textContent=pics.length?"Slanje slika može potrajati. Ne zatvarajte stranicu.":"";
 post(o).then(function(j){
   if(j.code==="kod"){store("nk-kod","");show("ps-login");err("ps-login-err","Kod više ne vrijedi. Upišite novi.");return}
   if(!j.success){err("ps-err",j.message);return}
   $("ps-done-t").textContent=j.ceka?"Mjesečni broj objava je iskorišten, pa ćemo vam se javiti prije objave.":rm?"Sadržaj će uskoro biti uklonjen sa stranice.":"Sadržaj će uskoro biti na stranici.";
   show("ps-done");$("ps-done").focus()},
  function(){err("ps-err","Nismo dobili potvrdu. Provjerite internet i ponovno kliknite Pošalji, isti sadržaj neće se objaviti dvaput.")})
  .then(function(){b.disabled=false;b.textContent="Pošalji";$("ps-wait").textContent=""})};
$("ps-back").onclick=$("ps-again").onclick=function(){show("ps-pick")};

$("ps-ime").value=store("nk-ime");
if(CLUB.api)S.load().then(function(j){data=j;var X=$("ps-old");if(X&&X.options.length<2)fillOld(X)},function(x){console.error(x)});
show(CLUB.api&&store("nk-kod")?"ps-pick":"ps-login");
})();
