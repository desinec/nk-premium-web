/* Skripta samo za stranicu Utakmice */
(function(){
"use strict";
var S=NK.sadrzaj,el=NK.el,box=NK.$("matches"),ch=NK.$("chips"),ALL="Svi uzrasti",cur=ALL;
S.live(box,function(d){
 function draw(){
  var ag=S.ages(d.matches);if(cur!==ALL&&ag.indexOf(cur)<0)cur=ALL;
  S.chips(ch,ag.length>1?[ALL].concat(ag):[],cur,function(a){cur=a;draw()});
  var f=function(m){return cur===ALL||m.age===cur},s=S.split(d),up=s.up.filter(f),past=s.past.filter(f);
  box.textContent="";
  if(!up.length&&!past.length){S.empty(box,"Raspored utakmica bit će objavljen uskoro.");return}
  if(up.length){box.appendChild(S.nextMatch(up[0]));
   if(up.length>1){box.appendChild(el("h2","hd","Raspored"));var u=el("div","m-list");up.slice(1).forEach(function(m){u.appendChild(S.matchRow(m))});box.appendChild(u)}
   box.appendChild(NK.kalendar.raspored(up,cur===ALL?"":cur))}
  if(past.length){var h=el("div","hd-r"),fa=cur===ALL?CLUB.ages[0]:cur,fo=S.form(past.filter(function(m){return m.age===fa}));h.appendChild(el("h2","hd","Rezultati"));
   if(fo){var q=el("div","form-w");q.appendChild(el("span",null,"Forma: "+fa));q.appendChild(fo);h.appendChild(q)}box.appendChild(h);
   var p=el("div","m-list");past.forEach(function(m){p.appendChild(S.matchRow(m))});box.appendChild(p)}
  NK.pop(box,".mr")}
 draw()});
})();
