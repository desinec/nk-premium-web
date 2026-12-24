/* Skripta samo za stranicu Treninzi: sljedeći trening i tjedna ploča */
(function(){
"use strict";
var S=NK.sadrzaj,el=NK.el,box=NK.$("trainings"),ch=NK.$("chips"),ALL="Svi uzrasti",cur=ALL,DANI=["Ponedjeljak","Utorak","Srijeda","Četvrtak","Petak","Subota","Nedjelja"];
/* boje uzrasta istim redom kao CLUB.ages (iste su i na stranici Škola nogometa) */
var BOJE=["var(--accent)","#0f8f9a","#d6406f","#7b4fd1","#3a78d6","#2a9d63","#f0a02e","#e8553f"];
function boja(a){var i=CLUB.ages.indexOf(a);return BOJE[i<0?0:i%BOJE.length]}
/* "18:00 – 19:30" -> [početak, kraj] u minutama */
function mins(t){return (String(t).match(/\d{1,2}[:.]\d\d/g)||[]).map(function(x){var p=x.split(/[:.]/);return +p[0]*60+ +p[1]})}
function dow(){return (new Date().getDay()+6)%7}

/* najbliži termin od ovog trenutka */
function next(list){var now=new Date(),m=now.getHours()*60+now.getMinutes(),best=null;
 list.forEach(function(t){var i=DANI.indexOf(t.day),q=mins(t.time);if(i<0||!q.length)return;var n=(i-dow()+7)%7,on=n===0&&q[1]&&m>=q[0]&&m<q[1];if(n===0&&!on&&m>=q[0])n=7;
  var k=on?-1:n*1440+q[0];if(!best||k<best.k)best={k:k,t:t,days:n,on:on}});return best}

S.live(box,function(d){
 function draw(){
  var ag=S.ages(d.trainings);if(cur!==ALL&&ag.indexOf(cur)<0)cur=ALL;
  S.chips(ch,ag.length>1?[ALL].concat(ag):[],cur,function(a){cur=a;draw()});
  if(!ag.length){S.empty(box,"Termini treninga bit će objavljeni uskoro.");return}
  var L=d.trainings.filter(function(t){return cur===ALL||t.age===cur}),b=next(L);box.textContent="";

  if(b){var c=el("div","tn pitch");c.style.setProperty("--c",boja(b.t.age));c.innerHTML='<svg class="lines" aria-hidden="true"><use href="#lines"/></svg>';
   var x=el("div");x.appendChild(el("p","tn-h",b.on?"Trening je u tijeku":"Sljedeći trening"));
   x.appendChild(el("p","tn-w",b.on?"Upravo sada":b.days===0?"Danas":b.days===1?"Sutra":b.t.day));x.appendChild(el("p","tn-a",b.t.age));c.appendChild(x);
   var y=el("div","tn-r");y.appendChild(el("b",null,b.t.time));if(b.t.place)y.appendChild(el("span",null,b.t.place));if(b.t.note)y.appendChild(el("span",null,b.t.note));c.appendChild(y);box.appendChild(c)}

  box.appendChild(el("h2","hd",cur===ALL?"Tjedni raspored":cur));
  var g=el("div","wk");
  DANI.forEach(function(n,i){var D=L.filter(function(t){return t.day===n}).sort(function(p,q){return (mins(p.time)[0]||0)-(mins(q.time)[0]||0)});
   var k=el("section","wk-d"+(i===dow()?" now":"")+(D.length?"":" off")),h=el("h3",null,n);if(i===dow())h.appendChild(el("span",null,"danas"));k.appendChild(h);
   if(!D.length)k.appendChild(el("p","wk-0","Nema treninga"));
   D.forEach(function(t){var q=mins(t.time),r=el("article","tr");r.style.setProperty("--c",boja(t.age));
    var z=el("p","tr-t");z.appendChild(el("b",null,t.time.split(/\s*[–-]\s*/)[0]));if(q[1]>q[0])z.appendChild(el("span",null,(q[1]-q[0])+" min"));r.appendChild(z);
    r.appendChild(el("p","tr-a",cur===ALL?t.age:t.time));if(t.place)r.appendChild(el("p","tr-p",t.place));if(t.note)r.appendChild(el("p","tr-n",t.note));k.appendChild(r)});
   g.appendChild(k)});
  box.appendChild(g);NK.pop(g,".tr")}
 draw()});
})();
