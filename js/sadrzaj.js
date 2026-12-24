/* =========================================================
   SADRŽAJ KOJI SE MIJENJA: obavijesti, utakmice, treninzi,
   tablice i galerija. Dolazi iz Google skripte (CLUB.api), a dok
   ona nije spojena iz primjera (js/primjer.js).
   Ovdje su i zajednički dijelovi za prikaz (kartica obavijesti,
   redak utakmice, filtri, uvećana fotografija).
   ========================================================= */
(function(){
"use strict";
var el=NK.el,KEY="nk-sadrzaj:"+CLUB.api;
var MJ=["sij","velj","ožu","tra","svi","lip","srp","kol","ruj","lis","stu","pro"],DAN=["ned","pon","uto","sri","čet","pet","sub"];

/* datumi: "2026-12-24" */
function iso(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function dt(s){var d=new Date(s+"T12:00:00");return isNaN(d)?null:d}
function fmtLong(s){var d=dt(s);return d?d.getDate()+". "+(d.getMonth()+1)+". "+d.getFullYear()+".":s||""}

/* render(podaci) se pozove odmah sa zadnjim poznatim sadržajem, pa opet ako je u međuvremenu stiglo nešto novo */
var req=null;
function load(){return req||(req=fetch(CLUB.api).then(function(r){return r.json()}).then(function(j){if(!j.success)throw new Error(j.message||"Greška");return j}))}
function live(box,crtaj){
 var render=function(j){if(CLUB.demo&&window.PRIMJER){var o={};Object.keys(j).forEach(function(k){o[k]=Array.isArray(j[k])&&!j[k].length&&window.PRIMJER[k]||j[k]});j=o}crtaj(j)};
 if(!CLUB.api){render(window.PRIMJER);return}
 var old=null;try{old=localStorage.getItem(KEY)}catch(e){}
 if(old)try{render(JSON.parse(old))}catch(e){old=null}
 if(!old){box.textContent="";box.appendChild(el("p","note","Učitavanje…"))}
 load().then(function(j){var s=JSON.stringify(j);if(s===old)return;render(j);try{localStorage.setItem(KEY,s)}catch(e){}})
  .catch(function(x){console.error("Sadržaj:",x);if(!old){box.textContent="";box.appendChild(el("p","note","Sadržaj se trenutno ne može učitati. Pokušajte malo kasnije."))}})}

/* slika: šifra datoteke na Google Driveu ili obična poveznica */
function slika(x,w){x=String(x||"");if(/^https:\/\//.test(x))return x;return /^[\w-]{20,}$/.test(x)?"https://drive.google.com/thumbnail?id="+x+"&sz=w"+w:""}
function img(x,w,alt){var i=el("img");i.src=slika(x,w);i.alt=alt||"";i.loading="lazy";return i}

function empty(box,txt){box.textContent="";box.appendChild(el("p","note empty",txt))}
/* gumbi za odabir uzrasta; all = tekst za "sve" (nije obavezno) */
function chips(box,list,cur,pick){box.textContent="";box.hidden=list.length<2;
 list.forEach(function(a){var b=el("button","chip",a);b.type="button";b.setAttribute("aria-pressed",String(a===cur));b.onclick=function(){NK.swap(function(){pick(a);
  var n=box.querySelector('[aria-pressed="true"]');if(n)n.focus({preventScroll:true})})};box.appendChild(b)})}
/* uzrasti koji se pojavljuju u podacima, redom iz CLUB.ages */
function ages(list){var h=[];list.forEach(function(x){if(x.age&&h.indexOf(x.age)<0)h.push(x.age)});
 var pos=function(a){var i=CLUB.ages.indexOf(a);return i<0?99:i};return h.sort(function(a,b){return pos(a)-pos(b)})}

/* ---------- obavijesti ---------- */
function newsSorted(d){return d.news.slice().sort(function(a,b){return b.date.localeCompare(a.date)})}
/* naslovnica kartice: prva fotografija, a bez nje grb na terenu */
function cover(n,w){var p=el("span","nc-img");
 if(n.images&&n.images.length)p.appendChild(img(n.images[0],w,""));
 else{p.className+=" bez";p.innerHTML='<svg class="lines" aria-hidden="true"><use href="#lines"/></svg><svg class="gr" viewBox="0 0 100 120" aria-hidden="true"><use href="#crest"/></svg>'}
 return p}
function newsDate(s){var d=dt(s),t=el("time","nc-d");t.dateTime=s;if(!d)return t;t.appendChild(el("b",null,d.getDate()));t.appendChild(el("span",null,MJ[d.getMonth()]));t.setAttribute("aria-label",fmtLong(s));return t}
/* big = velika prva obavijest na stranici Obavijesti */
function newsCard(n,big){var a=el("a","nc"+(big?" big":"")),max=big?260:120;a.href="obavijesti.html#n-"+n.id;
 var c=cover(n,big?1200:700);c.appendChild(newsDate(n.date));a.appendChild(c);
 var b=el("span","nc-b");b.appendChild(el("strong","nc-t",n.title));
 b.appendChild(el("span","nc-p",n.text.length>max?n.text.slice(0,max-3).replace(/\s+\S*$/,"")+"…":n.text));
 b.appendChild(el("span","nc-m",n.images&&n.images.length>1?"Pročitaj i pogledaj "+n.images.length+(n.images.length<5?" slike":" slika"):"Pročitaj"));a.appendChild(b);return a}

/* ---------- utakmice ---------- */
function ours(n){return String(n).toLowerCase().indexOf(CLUB.team.toLowerCase())>=0}
function initials(n){return String(n).replace(/^(NK|HNK|GNK|ŠNK|SNK|NŠ)\s+/i,"").split(/\s+/).slice(0,2).map(function(w){return w.charAt(0).toUpperCase()}).join("")}
function crest(n,cls){var s=el("span","tm-c"+(cls?" "+cls:""));s.setAttribute("aria-hidden","true");
 if(ours(n))s.innerHTML='<svg viewBox="0 0 100 120"><use href="#crest"/></svg>';else{s.className+=" ini";s.textContent=initials(n)}return s}
function team(n){var t=el("span","tm"+(ours(n)?" us":""));t.appendChild(crest(n));t.appendChild(el("span",null,n));return t}
function split(d){var t=iso(new Date()),k=function(m){return m.date+(m.time||"")};
 return {up:d.matches.filter(function(m){return !m.result&&m.date>=t}).sort(function(a,b){return k(a).localeCompare(k(b))}),
  past:d.matches.filter(function(m){return m.result||m.date<t}).sort(function(a,b){return k(b).localeCompare(k(a))})}}
function outcome(m){var r=/^(\d+):(\d+)$/.exec(m.result||"");if(!r||ours(m.home)===ours(m.away))return "";var a=+r[1],b=+r[2];if(a===b)return "d";return (a>b)===ours(m.home)?"w":"l"}
/* redak utakmice: domaćin | rezultat ili vrijeme | gost */
function matchRow(m){var r=el("article","mr"),d=dt(m.date),x=el("div","mr-d"),o=outcome(m);if(o)r.className+=" "+o;
 x.appendChild(el("b",null,d?d.getDate():m.date));x.appendChild(el("span",null,d?MJ[d.getMonth()]+", "+DAN[d.getDay()]:""));r.appendChild(x);
 [m.home,m.away].forEach(function(n,i){var t=el("div","mr-t"+(i?" g":"")+(ours(n)?" us":""));t.appendChild(crest(n));t.appendChild(el("span",null,n));r.appendChild(t);
  if(!i){var s=el("div","mr-s");if(m.result){var q=m.result.split(":");s.appendChild(el("b",null,q[0]));s.appendChild(el("i",null,":"));s.appendChild(el("b",null,q[1]))}else s.appendChild(el("b","v",m.time||"–"));r.appendChild(s)}});
 var f=el("div","mr-f");f.appendChild(el("b",null,m.age));f.appendChild(el("span",null,[m.comp,m.round?(/^\d+$/.test(m.round)?m.round+". kolo":m.round):""].filter(Boolean).join(", ")));
 if(m.place)f.appendChild(el("span",null,m.place));if(o)f.appendChild(el("em",null,{w:"Pobjeda",d:"Neriješeno",l:"Poraz"}[o]));if(!m.result&&NK.kalendar&&m.date>=iso(new Date()))f.appendChild(NK.kalendar.gumb(m));r.appendChild(f);return r}
/* forma: zadnjih pet utakmica, od starije prema novijoj */
function form(list){var b=el("div","form");b.setAttribute("role","img");var t=[];list.filter(outcome).slice(0,5).reverse().forEach(function(m){var o=outcome(m);t.push({w:"pobjeda",d:"neriješeno",l:"poraz"}[o]+" "+m.result);b.appendChild(el("i",o,{w:"P",d:"N",l:"I"}[o]))});
 b.setAttribute("aria-label","Forma: "+t.join(", "));return t.length>1?b:null}
/* odbrojavanje do početka */
function countdown(m){var to=new Date(m.date+"T"+(/^\d\d:\d\d$/.test(m.time)?m.time:"12:00")+":00").getTime(),c=el("div","cd"),v=[],t=0;c.setAttribute("aria-hidden","true");
 ["dana","sati","min","sek"].forEach(function(n){var b=el("div"),x=el("b",null,"0");b.appendChild(x);b.appendChild(el("span",null,n));c.appendChild(b);v.push(x)});
 function tick(){if(t&&!c.isConnected){clearInterval(t);return}
  var s=Math.floor((to-Date.now())/1000);if(!(s>0)){c.hidden=true;clearInterval(t);return}
  [Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].forEach(function(n,i){var y=i?String(n).padStart(2,"0"):String(n);if(v[i].textContent!==y){v[i].textContent=y;if(i<3&&t&&!NK.mirno){v[i].classList.remove("tk1");void v[i].offsetWidth;v[i].classList.add("tk1")}}})}
 tick();if(!c.hidden)t=setInterval(tick,1000);return c}
/* velika kartica sljedeće utakmice */
function nextMatch(m){var c=el("div","nx pitch");c.innerHTML='<svg class="lines" aria-hidden="true"><use href="#lines"/></svg><span class="nx-l" aria-hidden="true"></span><span class="nx-l r" aria-hidden="true"></span>';
 c.appendChild(el("p","nx-h","Sljedeća utakmica"));
 var t=el("div","nx-t"),d=dt(m.date),dani=["Nedjelja","Ponedjeljak","Utorak","Srijeda","Četvrtak","Petak","Subota"];
 [m.home,m.away].forEach(function(n,i){
  if(i){var v=el("div","nx-c");v.appendChild(el("b",null,m.time||"vs"));v.appendChild(el("span",null,(d?dani[d.getDay()]+", ":"")+fmtLong(m.date)));t.appendChild(v)}
  var b=el("div","nx-k");b.appendChild(crest(n));b.appendChild(el("b",null,n));t.appendChild(b)});c.appendChild(t);
 c.appendChild(countdown(m));c.appendChild(el("p","nx-p",[m.age,m.comp,m.place].filter(Boolean).join(", ")));if(NK.kalendar)c.appendChild(NK.kalendar.gumb(m));return c}

/* ---------- uvećana fotografija ---------- */
var lb=null,lbL=[],lbI=0,lbFrom=null;
function lbShow(){var i=lb.querySelector("img");i.src=slika(lbL[lbI],1600);lb.querySelector(".lb-c").textContent=lb._t+(lbL.length>1?" · "+(lbI+1)+" / "+lbL.length:"");i.alt=lb._t}
function lbGo(n){lbI=(lbI+n+lbL.length)%lbL.length;lbShow()}
function lightbox(list,i,title,from){lbL=list;lbI=i;lbFrom=from;
 if(!lb){lb=el("dialog","lb");lb.setAttribute("aria-label","Fotografija");
  lb.innerHTML='<img alt=""><p class="lb-c"></p><button type="button" class="lb-x" aria-label="Zatvori">✕</button><button type="button" class="lb-p" aria-label="Prethodna">‹</button><button type="button" class="lb-n" aria-label="Sljedeća">›</button>';
  document.body.appendChild(lb);
  lb.onclick=function(e){if(e.target===lb)lb.close()};lb.querySelector(".lb-x").onclick=function(){lb.close()};
  lb.querySelector(".lb-p").onclick=function(){lbGo(-1)};lb.querySelector(".lb-n").onclick=function(){lbGo(1)};
  lb.addEventListener("keydown",function(e){if(e.key==="ArrowLeft")lbGo(-1);if(e.key==="ArrowRight")lbGo(1)});
  lb.addEventListener("close",function(){document.body.style.overflow="";if(lbFrom)lbFrom.focus()})}
 lb._t=title||"";lb.querySelector(".lb-p").hidden=lb.querySelector(".lb-n").hidden=list.length<2;
 lbShow();lb.showModal();document.body.style.overflow="hidden"}
/* mreža malih slika; klik otvara veliku */
function thumbs(list,title){var g=el("div","g-grid g"+Math.min(list.length,5));list.forEach(function(x,i){var b=el("button","g-i");b.type="button";b.setAttribute("aria-label","Otvori fotografiju "+(i+1)+": "+title);
 b.appendChild(img(x,500,""));b.onclick=function(){lightbox(list,i,title,b)};g.appendChild(b)});return g}

NK.sadrzaj={live:live,load:load,iso:iso,fmtLong:fmtLong,slika:slika,img:img,empty:empty,chips:chips,ages:ages,newsSorted:newsSorted,newsCard:newsCard,cover:cover,form:form,outcome:outcome,crest:crest,ours:ours,split:split,matchRow:matchRow,nextMatch:nextMatch,thumbs:thumbs};
})();
