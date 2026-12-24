/* Stranice Treneri, Seniori, Dokumenti i Česta pitanja: podaci su u js/club.js */
(function(){
"use strict";
var $=NK.$,el=NK.el;
function groups(list,key){var o=[];list.forEach(function(x){if(o.indexOf(x[key])<0)o.push(x[key])});return o}

/* zamjena za fotografiju: igrač u dresu s brojem ili trener u trenirci s inicijalima */
function kit(txt,coach){return '<svg class="kit" viewBox="0 0 320 300" aria-hidden="true"><path class="k-h" d="M160 36a36 42 0 0 1 21 76v26c0 10-9 18-21 18s-21-8-21-18v-26a36 42 0 0 1 21-76z"/>'+
 '<path class="k-b" d="M124 138c-20 9-52 15-72 28-22 15-31 62-35 134h286c-4-72-13-119-35-134-20-13-52-19-72-28-6 16-20 25-36 25s-30-9-36-25z"/>'+
 (coach?'<path class="k-s" d="M52 166c-22 15-31 62-35 134h22c5-66 14-108 34-126 14-12 40-19 60-25l-9-11c-20 9-52 15-72 28zM268 166c22 15 31 62 35 134h-22c-5-66-14-108-34-126-14-12-40-19-60-25l9-11c20 9 52 15 72 28z"/><path class="k-l" d="M160 163V300"/><use href="#crest" x="92" y="196" width="34" height="41"/><text x="212" y="228" text-anchor="middle" font-size="32">'+txt+'</text>'
  :'<path class="k-l" d="M70 300c0-38-4-66-12-88M250 300c0-38 4-66 12-88"/><path class="k-c" d="M122 139c6 18 21 28 38 28s32-10 38-28"/><text x="160" y="278" text-anchor="middle" font-size="104">'+txt+'</text>')+'</svg>'}

var c=$("coaches");
if(c){CLUB.coaches.forEach(function(t,k){var a=el("article","co"+(k?"":" big")),i=el("div","co-i");
 if(t.img){var im=el("img");im.src=t.img;im.alt=t.name;im.loading="lazy";i.appendChild(im)}
 else i.innerHTML=kit(t.name.split(/\s+/).map(function(w){return w.charAt(0).toUpperCase()}).slice(0,2).join("").replace(/[<&]/g,""),true);
 a.appendChild(i);var b=el("div","co-b");b.appendChild(el("p","co-r",t.role));b.appendChild(el("h3",null,t.name));
 var q=el("dl");[["Vodi",t.team],["Licenca",t.license]].forEach(function(r){if(!r[1])return;var g=el("div");g.appendChild(el("dt",null,r[0]));g.appendChild(el("dd",null,r[1]));q.appendChild(g)});b.appendChild(q);
 if(!k){var l=el("a","btn",t.team?"Pogledaj momčad":"");l.href="seniori.html";if(t.team===CLUB.ages[0])b.appendChild(l)}
 a.appendChild(b);c.appendChild(a)});NK.pop(c,".co")}

/* Seniori: postava na terenu, klupa i kartica igrača */
var s=$("squad");
if(s){
 var by={},used={},card=el("dialog","pl");
 CLUB.squad.forEach(function(p){by[p.n]=p});
 card.setAttribute("aria-labelledby","pl-name");document.body.appendChild(card);
 card.addEventListener("click",function(e){if(e.target===card)card.close()});

 var openCard=function(p){
  card.textContent="";
  var x=el("button","pl-x","×");x.type="button";x.setAttribute("aria-label","Zatvori");x.onclick=function(){card.close()};
  var pic=el("div","pl-pic");
  if(p.img){var im=el("img");im.src=p.img;im.alt=p.name;pic.appendChild(im)}
  else pic.innerHTML=kit(p.n);
  if(p.img)pic.appendChild(el("b","pl-n",p.n));if(p.pos==="Vratar")pic.className+=" gk";
  var b=el("div","pl-b"),h=el("h2",null,p.name);h.id="pl-name";b.appendChild(h);
  var m=el("p","pl-m",p.pos+(p.year?" · "+p.year+". godište":""));if(p.n===CLUB.captain)m.appendChild(el("span","cap","Kapetan"));b.appendChild(m);
  var k=Object.keys(p.stats||{}).slice(0,4);
  if(k.length){var dl=el("dl","pl-s");k.forEach(function(q){var g=el("div");g.appendChild(el("dt",null,q));g.appendChild(el("dd",null,p.stats[q]));dl.appendChild(g)});b.appendChild(dl)}
  card.appendChild(pic);card.appendChild(b);card.appendChild(x);card.showModal()};

 var token=function(p,cls){
  var a=el("button","tk "+cls+(p.pos==="Vratar"?" gk":""));a.type="button";a.setAttribute("aria-haspopup","dialog");
  a.setAttribute("aria-label","Broj "+p.n+", "+p.name+", "+p.pos.toLowerCase()+(p.n===CLUB.captain?", kapetan":""));
  var c=el("span","tk-c",p.n);if(p.n===CLUB.captain)c.appendChild(el("i",null,"K"));a.appendChild(c);
  var t=el("span","tk-t");t.appendChild(el("span","tk-n",p.name));if(cls==="on-bench")t.appendChild(el("small",null,p.pos));a.appendChild(t);
  a.onclick=function(){openCard(p)};return a};

 var board=el("div","board"),field=el("div","field"),bench=el("div","bench");
 field.innerHTML='<svg viewBox="0 0 680 800" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="3"><rect x="24" y="24" width="632" height="752" rx="3"/><path d="M24 400H656"/><circle cx="340" cy="400" r="76"/><path d="M160 24v122h360V24M250 24v46h180V24M160 776V654h360v122M250 776v-46h180v46"/><path d="M280 146a70 70 0 0 0 120 0M280 654a70 70 0 0 1 120 0"/></g><g fill="#fff"><circle cx="340" cy="400" r="5"/><circle cx="340" cy="106" r="5"/><circle cx="340" cy="694" r="5"/></g></svg>';
 var lines=[1].concat(String(CLUB.formation||"").split("-").map(Number).filter(Boolean)),i=0,last=lines.length-1,step=[0,0,34,29,23.5,19];
 lines.forEach(function(k,r){for(var j=0;j<k;j++){
  var p=by[(CLUB.lineup||[])[i++]];if(!p||used[p.n])continue;used[p.n]=1;
  var off=j-(k-1)/2,a=token(p,"on-field");
  a.style.left=50+off*(step[k]||90/k)+"%";
  a.style.top=(last?87-r*(73/last):87)+Math.abs(off)*(r===last?2.5:-2)+"%";
  a.style.setProperty("--i",r*3+j);field.appendChild(a)}});
 var rest=CLUB.squad.filter(function(p){return !used[p.n]});
 bench.appendChild(el("h2",null,"Klupa"));var bl=el("div","bench-l"+(rest.length>8?" many":""));rest.forEach(function(p){bl.appendChild(token(p,"on-bench"))});bench.appendChild(bl);
 var tr=CLUB.coaches.filter(function(x){return x.team===CLUB.ages[0]});if(tr.length){var td=el("div","bench-t");tr.forEach(function(x){var p=el("p");p.appendChild(el("span",null,x.role));p.appendChild(el("b",null,x.name));td.appendChild(p)});bench.appendChild(td)}
 var head=el("div","board-h");head.appendChild(el("h2","hd","Postava "+(CLUB.formation||"")));head.appendChild(el("p","note","Kliknite na igrača za njegovu karticu."));
 s.appendChild(head);board.appendChild(field);if(rest.length)board.appendChild(bench);s.appendChild(board);
}

var d=$("docs");
if(d){groups(CLUB.docs,"group").forEach(function(g){var s=el("section","dg");s.appendChild(el("h2","hd",g));var w=el("div","dl");
 CLUB.docs.filter(function(x){return x.group===g}).forEach(function(x){var a=el("a","doc");a.href=x.file;a.setAttribute("download","");
  var p=el("span","doc-p");p.setAttribute("aria-hidden","true");p.appendChild(el("i"));p.appendChild(el("i"));p.appendChild(el("i"));p.appendChild(el("b",null,x.file.split(".").pop().toUpperCase()));a.appendChild(p);
  var t=el("span","doc-t");t.appendChild(el("b",null,x.name));t.appendChild(el("span",null,x.note));a.appendChild(t);
  var o=el("span","doc-g");o.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path class="ar" d="M12 4v10M8 10.5l4 4 4-4"/><path d="M5 19h14"/></g></svg>';o.appendChild(el("span",null,"Preuzmi"));a.appendChild(o);w.appendChild(a)});s.appendChild(w);d.appendChild(s)});NK.pop(d,".doc")}

/* Česta pitanja: tražilica, popis cjelina i odgovori */
var f=$("faq");
if(f){var nav=$("faq-nav"),q=$("faq-q"),none=$("faq-0"),bez=function(x){return x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d")};
 CLUB.faq.forEach(function(g,k){var s=el("section","fg");s.id="p-"+k;s.appendChild(el("h2","hd",g.group));
  g.items.forEach(function(i){var x=el("details");x.appendChild(el("summary",null,i[0]));x.appendChild(el("p",null,i[1]));x.dataset.t=bez(i[0]+" "+i[1]);s.appendChild(x)});f.appendChild(s);
  var a=el("a",null,g.group);a.href="#p-"+k;a.appendChild(el("span",null,g.items.length));nav.appendChild(a)});
 q.addEventListener("input",function(){var w=bez(q.value.trim()).split(/\s+/),any=false;
  NK.each(".fg",function(s){var n=0;Array.prototype.forEach.call(s.querySelectorAll("details"),function(x){var on=w.every(function(z){return x.dataset.t.indexOf(z)>=0});x.hidden=!on;if(on)n++});s.hidden=!n;any=any||n>0});none.hidden=any});
 if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)Array.prototype.forEach.call(nav.children,function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id)})})},{rootMargin:"-25% 0px -65% 0px"});NK.each(".fg",function(s){io.observe(s)})}
 NK.pop(f,"details")}
})();
