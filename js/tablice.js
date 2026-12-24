/* Skripta samo za stranicu Tablice */
(function(){
"use strict";
var S=NK.sadrzaj,el=NK.el,box=NK.$("tables"),ch=NK.$("chips"),cur="";
/* naziv stupca, puni naziv, klasa (hm = skriveno na mobitelu) */
var COL=[["#","Mjesto","n"],["Klub","Klub",""],["Ut.","Odigrano","n"],["P","Pobjede","n hm"],["N","Neriješeno","n hm"],["I","Porazi","n hm"],["Gol","Golovi","n"],["Bod.","Bodovi","n pts"]];
S.live(box,function(d){
 function draw(){
  var ag=S.ages(d.tables);if(ag.indexOf(cur)<0)cur=ag[0]||"";
  S.chips(ch,ag,cur,function(a){cur=a;draw()});
  if(!ag.length){S.empty(box,"Tablice će biti objavljene uskoro.");return}
  var t=d.tables.filter(function(x){return x.age===cur})[0];box.textContent="";
  var h=el("div","tb-h");h.appendChild(el("h2","hd",t.comp||cur));h.appendChild(el("p","note","Stanje: "+S.fmtLong(t.date)));
  /* naš klub ukratko: mjesto, bodovi, gol-razlika i razmak do vodećeg */
  var i=t.rows.findIndex(function(r){return S.ours(r[1])}),u=t.rows[i],top=Math.max.apply(null,t.rows.map(function(r){return +r[7]||0}))||1;
  if(u){var g=String(u[6]).split(":"),gr=g.length===2?g[0]-g[1]:0,k=el("div","pos pitch");k.innerHTML='<svg class="lines" aria-hidden="true"><use href="#lines"/></svg>';
   var z=el("div","pos-m");z.appendChild(el("b",null,parseInt(u[0],10)+"."));var zt=el("div");zt.appendChild(el("strong",null,u[1]));zt.appendChild(el("span",null,cur+", "+(t.comp||"liga")));z.appendChild(zt);k.appendChild(z);
   var dl=el("dl"),raz=i?t.rows[0][7]-u[7]:t.rows[1]?u[7]-t.rows[1][7]:0;
   [["Bodovi",u[7]],["Pobjede",u[3]],["Gol-razlika",(gr>0?"+":"")+gr],[i?"Do vrha":"Prednost",raz+" b."]].forEach(function(q){var e=el("div");e.appendChild(el("dt",null,q[0]));e.appendChild(el("dd",null,q[1]));dl.appendChild(e)});
   k.appendChild(dl);box.appendChild(k)}
  box.appendChild(h);
  var w=el("div","tb"),tb=el("table"),hd=el("thead"),tr=el("tr");
  COL.forEach(function(c){var x=el("th",c[2],c[0]);x.scope="col";x.title=c[1];tr.appendChild(x)});hd.appendChild(tr);tb.appendChild(hd);
  var bd=el("tbody");t.rows.forEach(function(r){var y=el("tr",S.ours(r[1])?"us":"");COL.forEach(function(c,i){var q=el("td",c[2],i===1?null:r[i]);
    if(i===1){q.className="kl";var w1=el("div");w1.appendChild(S.crest(r[1]));var s=el("span",null,r[1]),m=el("i");m.style.setProperty("--w",Math.round((+r[7]||0)/top*100)+"%");s.appendChild(m);w1.appendChild(s);q.appendChild(w1)}
    y.appendChild(q)});bd.appendChild(y)});
  tb.appendChild(bd);w.appendChild(tb);box.appendChild(w);NK.pop(bd,"tr")}
 draw()});
})();
