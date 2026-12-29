/* =========================================================
   PREGLED DIZAJNA (samo na grani "dizajn")
   Odabrani dizajn dolazi iz adrese (?dizajn=3) ili iz zadnjeg odabira.
   0 = sadašnji izgled. Popis dizajna je u dizajni/popis.js, a svaki
   dizajn ima svoju mapu: dizajni/03/stil.css i dizajni/03/pocetna.js.
   Funkcije stranice (obrasci, uplata, raspored...) ostaju u mapi js/ i ne mijenjaju se.
   ========================================================= */
(function(){
"use strict";
var DZ=window.DZ,q=new URLSearchParams(location.search),K="nk-dizajn-"+DZ.klub,pregled=q.has("pregled"),n=0,H=document.documentElement;
try{if(q.has("dizajn")){n=Number(q.get("dizajn"))||0;if(!pregled)localStorage.setItem(K,n)}else n=Number(localStorage.getItem(K))||0}catch(e){n=Number(q.get("dizajn"))||0}
var d=DZ.lista.filter(function(x){return x.n===n})[0];if(!d)n=0;
DZ.n=n;DZ.d=d;DZ.mirno=pregled||(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);
var nn=("0"+n).slice(-2),poc=document.querySelector('link[href*="css/pocetna.css"]');
if(d){
 H.className+=" dz dz"+n+(poc?" dz-poc":"")+(pregled?" dz-pregled":"")+" "+(d.k||"");
 if(poc)poc.remove();
 var tc=document.querySelector('meta[name="theme-color"]');if(tc)tc.content=d.boja;
 document.write('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?'+d.font+'&display=swap"><link rel="stylesheet" href="dizajni/osnova.css"><link rel="stylesheet" href="dizajni/'+nn+'/stil.css">'+(poc?'<script src="dizajni/'+nn+'/pocetna.js"><\/script>':""));
}
document.write('<link rel="stylesheet" href="dizajni/birac.css">');

/* ---------- Početna: isti sadržaj, drugi raspored ---------- */
var S="https://images.unsplash.com/photo-",F={stadion:"1522778119026-d647f0596c20",trener:"1526232761682-d26e03ac148e",dvojica:"1526495959496-614af90aec86",lopta:"1574629810360-7efbbe195018",trk:"1598880513655-d1c6d4b2dfbf",liga:"1604651684573-05470013b3b9",gol:"1614982515550-9bfde7c1c677",duel:"1622659097509-4d56de14539e",udarac:"1622659097972-68f1d8c1829f",narancasti:"1680024439029-d7d4b7f4cba1",seniori:"1752681304917-453df272eed7",zagrljaj:"1752681304960-bd4e018a04bb"};
var OPIS={stadion:"Nogometni stadion pod reflektorima",trener:"Trener s djecom na terenu",dvojica:"Dvojica dječaka s loptom",lopta:"Lopta i kopačke na travi",trk:"Djevojčice i dječaci u trku za loptom",liga:"Utakmica mlađih kategorija",gol:"Mladi vratar s loptom",duel:"Duel za loptu",udarac:"Dječak udara loptu",narancasti:"Trening najmlađih",seniori:"Seniori u duelu",zagrljaj:"Momčad u zagrljaju prije utakmice"};
function src(k,w){return S+F[k]+"?w="+(w||1200)+"&q=70&auto=format&fit=crop"}
function foto(k,w,at){return '<img src="'+src(k,w)+'" alt="'+OPIS[k]+'" '+(at||"")+'>'}
function sv(id,vb,cls){return '<svg'+(cls?' class="'+cls+'"':"")+' viewBox="'+vb+'" aria-hidden="true"><use href="#'+id+'"/></svg>'}
DZ.slozi=function(){
 if(!n||!DZ.pocetna)return;
 var m=document.querySelector("main"),$=function(s,r){return (r||m).querySelector(s)},h=function(s,r){var e=$(s,r);return e?e.innerHTML.trim():""};
 var sp=m.querySelectorAll(".split"),hero=$(".hero"),b1=$(".btn-cta",hero),b2=$(".btn.ghost",hero),cta=$(".cta"),sec=$(".cards").parentNode;
 function split(x){var a=x.querySelector(".split-body>div:last-child a");return {eye:h(".eyebrow",x),h2:h("h2",x),h2r:h("h2",x).replace(/<br>/g," "),p:h("p",x),link:{href:a.getAttribute("href"),t:a.textContent.trim()},
  st:Array.prototype.map.call(x.querySelectorAll(".mini-stats>div"),function(y){return {b:y.querySelector("b").outerHTML,t:h("span",y)}})}}
 var t=$(".hero-title").cloneNode(true),em=t.querySelector("em"),rijeci=Array.prototype.map.call(t.querySelectorAll(".w>span"),function(w){w.removeAttribute("style");return w.outerHTML});
 var C={eye:h(".eyebrow",hero),prvi:rijeci[0],ostalo:rijeci[1],ime:rijeci.join(" "),trad:em.innerHTML,uvod:$(".hero-copy>p").innerHTML,
  cta:{href:b1.getAttribute("href"),t:$(".btn-cta-txt",b1).textContent},cta2:{href:b2.getAttribute("href"),t:b2.textContent},prica:h(".story h2"),
  klub:split(sp[0]),skola:split(sp[1]),sve:{h2:h(".sec-head h2",sec),p:h(".sec-head p",sec)},
  karte:Array.prototype.map.call(m.querySelectorAll(".cards>.card"),function(c){return {href:c.getAttribute("href"),ic:c.querySelector("use").getAttribute("href"),tag:h(".tag",c),h3:h("h3",c),p:h("p",c),link:h(".link",c)}}),
  kraj:{eye:h(".eyebrow",cta),h2:h("h2",cta),p:h("p",cta)},spon:h(".sp-strip h3")};
 function a(o,c,at){return '<a class="'+c+'" href="'+o.href+'" '+(at||"")+'>'+(o.t||o.link)+'</a>'}
 var P={foto:foto,src:src,
  cta:function(c){return a(C.cta,"btn "+(c||""))},cta2:function(c){return a(C.cta2,c||"btn drugi")},a:a,
  grb:function(c){return sv("crest","0 0 100 120",c)},lopta:function(c){return sv("i-ball","0 0 24 24",c)},linije:function(c){return '<svg class="'+(c||"x-lin")+'" aria-hidden="true"><use href="#lines"/></svg>'},
  ik:function(id){return '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="'+id+'"/></svg>'},
  st:function(l,c){return '<dl class="'+(c||"x-st")+'">'+l.map(function(s){return "<div><dd>"+s.b.replace("<b","<b data-broj")+"</dd><dt>"+s.t+"</dt></div>"}).join("")+"</dl>"},
  karte:function(f){return C.karte.map(f).join("")},
  spon:function(c){return '<section class="x-sp '+(c||"")+'"><div class="wrap"><h3>'+C.spon+'</h3><div class="sp-row" data-sponsors="6"></div></div></section>'},
  /* dijelovi koje pune skripte (utakmica, obavijesti, trgovina, recenzije): premjeste se cijeli, s istim ID-om */
  mjesto:function(id){return '<div data-mjesto="'+id+'"></div>'},
  ima:function(id){return !!document.getElementById(id)},
  glava:function(id){var s=document.getElementById(id).closest(".wrap").querySelector(".sec-head"),l=s.querySelector("a");return {h2:h("h2",s),link:{href:l.getAttribute("href"),t:l.textContent}}}};
 /* gotove sekcije: obavijesti, trgovina i recenzije (id-evi moraju ostati, pune ih skripte) */
 function sekc(id,cls,sid){if(!P.ima(id))return "";var g=P.glava(id);return '<section class="'+cls+'"'+(sid?' id="'+sid+'"':"")+'><div class="wrap"><div class="glv rv"><h2>'+g.h2+'</h2>'+a(g.link,"link")+'</div>'+P.mjesto(id)+'</div></section>'}
 P.nov=function(c){return sekc("h-news","nov "+(c||""))};
 P.shop=function(c){return sekc("h-shop","shop "+(c||""),"h-shop-s")};
 P.rec=function(c){return sekc("h-rec","rec "+(c||""),"h-rec-s")};
 var okvir=document.createElement("div");okvir.innerHTML=DZ.pocetna(C,P);
 Array.prototype.forEach.call(okvir.querySelectorAll("[data-mjesto]"),function(x){var c=document.getElementById(x.dataset.mjesto);if(!c){x.remove();return}
  c.classList.remove("wrap");x.replaceWith(c)});
 m.textContent="";while(okvir.firstChild)m.appendChild(okvir.firstChild);
};

/* ---------- mirni učinci: brojevi, napredak pri skrolanju (--p od 0 do 1), traka na vrhu ---------- */
function ucinci(){
 var E=Array.prototype.slice,vh=innerHeight,wait=false,pr=E.call(document.querySelectorAll("[data-p]")),br=E.call(document.querySelectorAll("[data-broj]"));
 function upd(){wait=false;vh=innerHeight;H.classList.toggle("dz-vrh",scrollY<12);
  if(!DZ.mirno)pr.forEach(function(e){var r=e.getBoundingClientRect(),t=e.dataset.p,p;if(r.bottom<-200||r.top>vh+200)return;
   /* data-p="prolaz": cijeli prolaz kroz ekran; "ljepljivo": dok je sekcija zalijepljena; "ulaz": od donjeg ruba do sredine */
   p=t==="ljepljivo"?-r.top/Math.max(1,r.height-vh):t==="ulaz"?(vh-r.top)/(vh*.75):t==="odlazak"?-r.top/r.height:(vh-r.top)/(vh+r.height);
   e.style.setProperty("--p",Math.max(0,Math.min(1,p)).toFixed(4))})}
 function on(){if(!wait){wait=true;requestAnimationFrame(upd)}}
 addEventListener("scroll",on,{passive:true});addEventListener("resize",on);upd();
 if(!("IntersectionObserver" in window))return;
 if(!DZ.mirno){br.forEach(function(b){var t=b.textContent.trim(),x=t.match(/^(\d+)(.*)$/);if(!x)return;
  var v=+x[1],a=v>1000?v-50:0,io=new IntersectionObserver(function(e){if(!e[0].isIntersecting)return;io.disconnect();var t0=performance.now();
   (function f(z){var p=Math.max(0,Math.min(1,(z-t0)/1400));b.textContent=Math.round(a+(v-a)*(1-Math.pow(1-p,4)))+x[2];if(p<1)requestAnimationFrame(f)})(t0)},{threshold:.5});io.observe(b)})}
 /* .uz elementi dobiju klasu "vid" kad dođu na ekran */
 var v=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("vid");v.unobserve(e.target)}})},{threshold:.2});
 E.call(document.querySelectorAll(".uz")).forEach(function(x){if(DZ.mirno)x.classList.add("vid");else v.observe(x)});
 if(DZ.ucinak)DZ.ucinak();
}

/* ---------- mali birač za pregled ---------- */
function birac(){
 if(pregled)return;
 var L=DZ.lista.length,b=document.createElement("div");b.className="dz-birac";
 function ici(k){var u=new URL(location.href);u.searchParams.set("dizajn",k);u.hash="";return u.pathname.split("/").pop()+u.search}
 b.innerHTML='<a href="'+ici((n+L)%(L+1))+'" aria-label="Prethodni dizajn">‹</a><a class="ime" href="dizajni.html" title="Svi dizajni"><b>'+(n?n+"/"+L:"0")+'</b> '+(d?d.ime:"Sadašnji izgled")+'</a><a href="'+ici((n+1)%(L+1))+'" aria-label="Sljedeći dizajn">›</a>';
 document.body.appendChild(b);
}
document.addEventListener("DOMContentLoaded",function(){if(n)ucinci();birac()});
})();
