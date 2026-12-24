/* =========================================================
   ZAJEDNIČKI KOD za sve stranice: izbornik, kontakt podaci,
   sponzori, animacije i pomoćne funkcije (window.NK) koje
   koriste skripte pojedinih stranica.
   ========================================================= */
(function(){
"use strict";
var $=function(id){return document.getElementById(id)};
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function each(sel,fn){Array.prototype.forEach.call(document.querySelectorAll(sel),fn)}
var MJN=["siječanj","veljača","ožujak","travanj","svibanj","lipanj","srpanj","kolovoz","rujan","listopad","studeni","prosinac"];
function money(n){return n.toFixed(2).replace(".",",")+" €"}
function clean(s,max){s=String(s||"").replace(/đ/g,"dj").replace(/Đ/g,"Dj").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^0-9A-Za-z ,.:\-+?'\/()]/g,"").replace(/\s+/g," ").trim();return s.slice(0,max)}
function ibanOk(s){s=String(s).replace(/\s+/g,"").toUpperCase();if(!/^HR\d{19}$/.test(s))return false;var t=s.slice(4)+s.slice(0,4),r=0;
 for(var i=0;i<t.length;i++){var c=t.charCodeAt(i);var v=c>=65?String(c-55):t[i];for(var j=0;j<v.length;j++)r=(r*10+Number(v[j]))%97}return r===1}
function opt(sel,val,txt){var o=el("option",null,txt);o.value=val;sel.appendChild(o)}
/* popis članarina iz CLUB.pay.fees: [{g:"naziv", amt:iznos}] */
function feeList(){return String(CLUB.pay.fees||"").split("\n").map(function(l){var p=l.split(";");var g=(p[0]||"").trim();var n=parseFloat(String(p[1]||"").replace(",","."));return g?{g:g,amt:isFinite(n)&&n>0?n:null}:null}).filter(Boolean)}
/* slanje obrazaca (Kontakt, Upis) na e-mail kluba preko Google skripte (CLUB.contact.formUrl), a dok nje nema preko servisa Web3Forms, ključ je CLUB.contact.formKey.
   o: what ("Poruka"/"Prijava"), subject, fields {naziv: vrijednost}, reply (e-mail pošiljatelja, nije obavezno),
   btn i label (gumb i njegov tekst), wait i err (mjesta za obavijesti), trap (skriveno polje za robote), done (poziva se kad je poslano) */
function sendForm(o){var C=CLUB.contact;if(o.btn.disabled)return;o.err.hidden=true;
 /* sure=true: servis je odbio slanje ili nema interneta; inače je veza pukla pa je možda ipak stiglo */
 function fail(sure){o.err.textContent=(sure?o.what+" nažalost nije poslana. Pokušajte ponovno ili nam se javite na ":"Nismo dobili potvrdu slanja, ali "+o.what.toLowerCase()+" je možda ipak stigla. Ako vam se ne javimo, kontaktirajte nas na ")+C.email+(C.phone?" ili "+C.phone:"")+".";o.err.hidden=false}
 if(!(C.formUrl||C.formKey)||navigator.onLine===false||o.trap.value){fail(true);return}
 var data=C.formUrl?{obrazac:o.what}:{access_key:C.formKey,subject:o.subject};Object.keys(o.fields).forEach(function(k){data[k]=o.fields[k]});
 if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(o.reply||"")&&!C.formUrl)data.replyto=o.reply; /* "Odgovori" u pošti ide ravno pošiljatelju */
 var txt=o.label.textContent,t=setTimeout(function(){o.wait.textContent="Slanje još traje. Molimo ne zatvarajte stranicu."},6000);
 o.btn.disabled=true;o.label.textContent="Šaljem…";
 fetch(C.formUrl||"https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":C.formUrl?"text/plain;charset=utf-8":"application/json",Accept:"application/json"},body:JSON.stringify(data)})
  .then(function(r){return r.json().then(function(j){if(r.ok&&String(j.success)==="true")return;
   var x=new Error(j.message||(j.body&&j.body.message)||"HTTP "+r.status);x.refused=r.status<500;throw x})})
  .then(function(){return true},function(x){console.error("Slanje obrasca:",x);fail(x.refused===true);return false})
  .then(function(ok){clearTimeout(t);o.wait.textContent="";o.btn.disabled=false;o.label.textContent=txt;if(ok)o.done()})}
window.NK={$:$,el:el,each:each,MJN:MJN,money:money,clean:clean,ibanOk:ibanOk,opt:opt,feeList:feeList,sendForm:sendForm};

/* kontakt podaci (svugdje gdje postoje .ct-addr, .ct-email, .ct-phone, .ct-fb) */
function fillContact(){var C=CLUB.contact;
 each(".ct-addr",function(n){n.textContent=C.addr});
 each(".ct-email",function(n){n.textContent="";var a=el("a",null,C.email);a.href="mailto:"+C.email;a.style.textDecoration="none";n.appendChild(a)});
 each(".ct-phone",function(n){n.textContent="";if(!C.phone){n.textContent="bit će objavljeno";return}var a=el("a",null,C.phone);a.href="tel:"+C.phone.replace(/\s+/g,"");a.style.textDecoration="none";n.appendChild(a)});
 each(".ct-fb",function(a){a.href=C.facebook||"#"})}

/* sponzori (svugdje gdje postoji [data-sponsors]) */
function renderSponsors(){var L=CLUB.sponsors||[];
 each("[data-sponsors]",function(box){box.textContent="";var max=Number(box.getAttribute("data-sponsors"))||L.length;
  if(!L.length){box.appendChild(el("p","note","Popis sponzora bit će objavljen uskoro."));return}
  L.slice(0,max).forEach(function(s){var a=el("a","sp-logo");a.href=s.url||"#";if(s.url&&s.url!=="#"){a.target="_blank";a.rel="noopener"}a.setAttribute("aria-label",s.name);
   if(s.logo){var i=el("img");i.src=s.logo;i.alt=s.name;i.loading="lazy";a.appendChild(i)}
   else{a.appendChild(el("span","sp-ph","LOGO"));a.appendChild(el("span","sp-nm",s.name))}
   box.appendChild(a)})})}

/* izbornik: označi trenutnu stranicu, mobilni izbornik, sjena pri skrolanju */
function setupNav(){var bar=$("bar"),burger=$("burger");
 var here=(location.pathname.split("/").pop()||"index.html");
 each(".nav a:not(.btn)",function(a){if(a.getAttribute("href")!==here)return;a.setAttribute("aria-current","page");
  var g=a.closest(".nav-g");if(g)g.querySelector(".nav-b").classList.add("cur")});
 /* padajući dijelovi izbornika: klik ili tipkovnica otvara, klik drugdje i Esc zatvaraju */
 function openG(g){each(".nav-g",function(x){var on=x===g;x.classList.toggle("open",on);x.querySelector(".nav-b").setAttribute("aria-expanded",String(on))})}
 each(".nav-g",function(g){g.querySelector(".nav-b").onclick=function(){openG(g.classList.contains("open")?null:g)};
  g.addEventListener("mouseleave",function(){if(window.innerWidth>1230&&g.classList.contains("open"))openG(null)})});
 document.addEventListener("click",function(e){if(!e.target.closest(".nav-g"))openG(null)});
 document.addEventListener("keydown",function(e){var g=document.querySelector(".nav-g.open");if(e.key==="Escape"&&g){openG(null);g.querySelector(".nav-b").focus()}});
 function setMenu(open){bar.classList.toggle("open",open);burger.setAttribute("aria-expanded",String(open))}
 burger.onclick=function(){setMenu(!bar.classList.contains("open"))};
 window.addEventListener("scroll",function(){bar.classList.toggle("sc",window.scrollY>10)},{passive:true})}

/* animacija pri skrolanju */
function reveal(){var items=document.querySelectorAll(".rv");
 if(!("IntersectionObserver" in window)){each(".rv",function(n){n.classList.add("in")});return}
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
 Array.prototype.forEach.call(items,function(n,i){n.style.transitionDelay=(i%4)*80+"ms";io.observe(n)})}

/* kartice koje slažu skripte: ulaze jedna za drugom kad dođu na ekran */
var mirno=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,popIo=null;
function pop(box,sel){if(mirno||!("IntersectionObserver" in window))return;
 popIo=popIo||new IntersectionObserver(function(es){var k=0;es.forEach(function(e){if(!e.isIntersecting)return;e.target.style.setProperty("--i",Math.min(k++,10));e.target.classList.add("in");popIo.unobserve(e.target)})},{rootMargin:"0px 0px -5% 0px"});
 Array.prototype.forEach.call(box.querySelectorAll(sel),function(n){n.classList.add("pop");popIo.observe(n)})}
/* promjena prikaza (npr. drugi uzrast) s mekim prijelazom, gdje ga preglednik podržava */
function swap(fn){if(mirno||!document.startViewTransition)fn();else document.startViewTransition(fn)}
NK.pop=pop;NK.swap=swap;NK.mirno=mirno;

/* naslov podstranice: slova se dignu jedno za drugim, iscrtaju se linije igrališta, kosi rez na dnu */
function hero(){var h=document.querySelector(".st-hero,.page-hero,.ok-hero,.sn-hero.sm");if(!h)return;
 if(!h.classList.contains("pitch"))h.insertAdjacentHTML("afterbegin",'<svg class="st-lines" viewBox="0 0 700 420" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="2.5"><path pathLength="1" d="M350 -20V440"/><circle pathLength="1" cx="350" cy="210" r="130"/><path pathLength="1" d="M720 40H560V380H720"/><path pathLength="1" d="M560 150a78 78 0 0 0 0 120"/></g><circle cx="350" cy="210" r="6" fill="#fff"/></svg>');
 h.insertAdjacentHTML("beforeend",'<span class="st-red" aria-hidden="true"></span><span class="st-cut" aria-hidden="true"></span>');
 var t=h.querySelector("h1"),txt=t.textContent,n=0;t.classList.remove("up");t.setAttribute("aria-label",txt);t.textContent="";
 txt.split(" ").forEach(function(w,i){if(i)t.appendChild(document.createTextNode(" "));var s=el("span","wd");s.setAttribute("aria-hidden","true");
  w.split("").forEach(function(c){var x=el("span",null,c);x.style.setProperty("--i",n++);s.appendChild(x)});t.appendChild(s)});
 /* srodne stranice iz istog dijela izbornika, npr. Utakmice / Treninzi / Tablice */
 var me=document.querySelector('.nav-m a[aria-current="page"]');if(!me)return;
 var g=me.closest(".nav-g"),v=el("nav","st-sub");v.setAttribute("aria-label",g.querySelector(".nav-b").textContent);
 Array.prototype.forEach.call(g.querySelectorAll(".nav-m a"),function(a){var c=el("a",null,a.textContent);c.href=a.getAttribute("href");if(a===me)c.setAttribute("aria-current","page");v.appendChild(c)});
 h.querySelector(".wrap").appendChild(v);var on=v.querySelector("[aria-current]");v.scrollLeft=on.offsetLeft-v.offsetLeft-24}

/* lopta u kutu: kotrlja se dok skrolate, a klik vraća na vrh */
function topBall(){if(document.body.dataset.page==="pocetna")return;
 var b=el("button","topball");b.type="button";b.setAttribute("aria-label","Povratak na vrh");b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-ball"/></svg>';
 b.onclick=function(){window.scrollTo({top:0,behavior:mirno?"auto":"smooth"})};document.body.appendChild(b);
 var s=b.firstChild,wait=false;function upd(){wait=false;var y=window.scrollY;b.classList.toggle("on",y>500);if(!mirno)s.style.transform="rotate("+(y*.45).toFixed(0)+"deg)"}
 window.addEventListener("scroll",function(){if(!wait){wait=true;requestAnimationFrame(upd)}},{passive:true});upd()}

/* košarica: ostaje spremljena u pregledniku, a broj artikala stoji uz ikonu na svim stranicama */
var KK="nk-kosarica:"+(CLUB.site||CLUB.name),slusa=[];
function kGet(){try{var a=JSON.parse(localStorage.getItem(KK));return Array.isArray(a)?a:[]}catch(e){return kMem}}
var kMem=[];
function kSet(a){kMem=a;try{localStorage.setItem(KK,JSON.stringify(a))}catch(e){}kBroj();slusa.forEach(function(f){f()})}
function kBroj(){var n=kGet().reduce(function(s,x){return s+x.kol},0),b=$("kos-n");b.hidden=!n;b.textContent=n>99?"99+":n;b.parentNode.setAttribute("aria-label","Košarica, "+(n?"artikala: "+n:"prazna"))}
NK.cart={get:kGet,on:function(f){slusa.push(f)},clear:function(){kSet([])},
 add:function(s){var a=kGet(),x=a.filter(function(y){return ["id","vel","ime","broj"].every(function(k){return (y[k]||"")===(s[k]||"")})})[0];if(x)x.kol=Math.min(20,x.kol+s.kol);else a.push(s);kSet(a)},
 remove:function(i){var a=kGet();a.splice(i,1);kSet(a)},kol:function(i,n){var a=kGet();a[i].kol=Math.max(1,Math.min(20,n));kSet(a)}};
window.addEventListener("storage",function(e){if(e.key===KK){kBroj();slusa.forEach(function(f){f()})}});

/* kratko slanje skripti premium.gs (newsletter, recenzije) */
NK.posalji=function(podaci,gumb,poruka,uspjeh,gotovo){function kaze(t,ok){poruka.textContent=t;poruka.className=poruka.className.replace(/ ?\b(ok|err)\b/g,"")+(ok?" ok":" err")}
 if(!CLUB.shop.api){kaze("Ovo je pokazna stranica, pa ništa nije poslano.",true);return}
 var t=gumb.textContent;gumb.disabled=true;gumb.textContent="Šaljem…";
 fetch(CLUB.shop.api,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(podaci)}).then(function(r){return r.json()})
  .then(function(j){if(j.success){kaze(uspjeh,true);if(gotovo)gotovo()}else kaze(j.message||"Slanje nije uspjelo. Pokušajte ponovno.")})
  .catch(function(x){console.error(x);kaze("Slanje nije uspjelo. Provjerite vezu i pokušajte ponovno.")}).then(function(){gumb.disabled=false;gumb.textContent=t})};
$("nl-f").onsubmit=function(e){e.preventDefault();if($("nl-w").value)return;
 NK.posalji({akcija:"newsletter",email:$("nl-e").value.trim()},$("nl-b"),$("nl-m"),"Poslali smo vam e-mail. Otvorite ga i potvrdite prijavu.",function(){$("nl-f").reset()})};

kBroj();
$("yr").textContent=new Date().getFullYear();
setupNav();hero();topBall();fillContact();renderSponsors();reveal();
})();
