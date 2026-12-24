/* =========================================================
   TRGOVINA I RECENZIJE: zajednički dio za Početnu, Webshop,
   Košaricu i Recenzije. Podaci dolaze iz Google skripte
   (CLUB.shop.api), a dok ona nije spojena iz js/primjer-premium.js.
   ========================================================= */
(function(){
"use strict";
var el=NK.el,KEY="nk-trgovina:"+CLUB.shop.api,req=null;

function load(){if(!CLUB.shop.api)return Promise.resolve(window.PRIMJER_PREMIUM);
 return req||(req=fetch(CLUB.shop.api).then(function(r){return r.json()}).then(function(j){if(!j.success)throw new Error(j.message||"Greška");
  try{localStorage.setItem(KEY,JSON.stringify(j))}catch(e){}return j}))}
/* crtaj(podaci): odmah sa zadnjim poznatim podacima, pa opet ako je stiglo nešto novo */
function live(box,crtaj){var old=null;
 if(CLUB.shop.api)try{old=localStorage.getItem(KEY);if(old)crtaj(JSON.parse(old))}catch(e){old=null}
 if(CLUB.shop.api&&!old){box.textContent="";box.appendChild(el("p","note","Učitavanje…"))}
 load().then(function(j){if(JSON.stringify(j)!==old)crtaj(j)}).catch(function(x){console.error("Trgovina:",x);
  if(!old){box.textContent="";box.appendChild(el("p","note empty","Podaci se trenutno ne mogu učitati. Osvježite stranicu ili pokušajte kasnije."))}})}

/* fotografija ili crtež u bojama kluba */
function slika(p,o){var s=el("span","pz-i");
 if(p.img&&/^(https:\/\/|slike\/)/.test(p.img)){var i=el("img");i.src=p.img;i.alt="";i.loading="lazy";s.appendChild(i);s.className+=" foto"}
 else s.innerHTML=NK.oprema.crtez(p.art,o);return s}

/* artikl na šipki u svlačionici */
function artikl(p,link){var a=el(link?"a":"button","pz");if(link)a.href="webshop.html?p="+encodeURIComponent(p.id);else a.type="button";
 a.appendChild(slika(p));var t=el("span","pz-t");t.appendChild(el("b",null,p.name));t.appendChild(el("span","pz-c",NK.money(p.price)));a.appendChild(t);return a}

/* tisak na dresu */
function cistoIme(s){return String(s||"").toUpperCase().replace(/[^A-ZČĆŽŠĐÄÖÜ .'\-]/g,"").replace(/\s+/g," ").slice(0,12)}
function cistBroj(s){return String(s||"").replace(/\D/g,"").replace(/^0+/,"").slice(0,2)}

/* stavke košarice spojene s artiklima; artikl kojeg više nema u ponudi se preskače */
function stavke(d){var by={};d.products.forEach(function(p){by[p.id]=p});
 return NK.cart.get().map(function(s,i){var p=by[s.id];if(!p)return null;
  var kom=p.price+((s.ime||s.broj)?d.tisak:0);return{i:i,s:s,p:p,kom:kom,iznos:kom*s.kol}}).filter(Boolean)}
function opis(s){return [s.vel?"Veličina "+s.vel:"",(s.ime||s.broj)?"Tisak: "+[s.ime,s.broj].filter(Boolean).join(" "):""].filter(Boolean).join(", ")}

/* barkod za mobilno bankarstvo (HUB3, isti zapis kao na Članarini) */
function barkod(platno,iznos,op,model,poziv){var P=CLUB.pay;if(!window.bwipjs||!NK.ibanOk(P.iban))return false;
 var t=["HRVHUB30","EUR",String(Math.round(iznos*100)).padStart(15,"0"),"","","",NK.clean(P.name,25),NK.clean(P.addr,25),NK.clean(P.city,27),P.iban.replace(/\s+/g,""),model,NK.clean(poziv,22),"OTHR",NK.clean(op,35)].join("\n")+"\n";
 try{bwipjs.toCanvas(platno,{bcid:"pdf417",text:t,eclevel:4,columns:9,rowmult:3,scale:3,padding:4,backgroundcolor:"FFFFFF"});return true}catch(e){console.error(e);return false}}

/* recenzija */
function recenzija(r){var f=el("figure","rc");f.appendChild(el("blockquote",null,r.text));var c=el("figcaption");c.appendChild(el("b",null,r.name));c.appendChild(el("span",null,r.role));f.appendChild(c);return f}

NK.trgovina={load:load,live:live,slika:slika,artikl:artikl,cistoIme:cistoIme,cistBroj:cistBroj,stavke:stavke,opis:opis,barkod:barkod,recenzija:recenzija};
})();
