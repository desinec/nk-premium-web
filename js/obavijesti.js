/* Skripta samo za stranicu Obavijesti: velika zadnja obavijest, kartice i prozor za čitanje */
(function(){
"use strict";
var S=NK.sadrzaj,el=NK.el,box=NK.$("news"),more=NK.$("more"),STEP=9,shown=STEP+1,L=[],w=null,at=-1;

function read(i){at=i;var n=L[i];
 if(!w){w=el("dialog","art");w.setAttribute("aria-labelledby","art-t");document.body.appendChild(w);
  w.addEventListener("click",function(e){if(e.target===w)w.close()});
  w.addEventListener("close",function(){try{history.replaceState(null,"",location.pathname+location.search)}catch(e){location.hash=""}})}
 w.textContent="";
 var x=el("button","pl-x","×");x.type="button";x.setAttribute("aria-label","Zatvori");x.onclick=function(){w.close()};
 w.appendChild(S.cover(n,1600));
 var b=el("div","art-b"),t=el("time",null,S.fmtLong(n.date));t.dateTime=n.date;b.appendChild(t);
 var h=el("h2",null,n.title);h.id="art-t";b.appendChild(h);b.appendChild(el("p",null,n.text));
 if(n.images&&n.images.length)b.appendChild(S.thumbs(n.images,n.title));
 var f=el("div","art-n");[[i+1,"Starija obavijest"],[i-1,"Novija obavijest"]].forEach(function(q){if(!L[q[0]])return;var k=el("button");k.type="button";k.appendChild(el("small",null,q[1]));k.appendChild(el("b",null,L[q[0]].title));k.onclick=function(){NK.swap(function(){read(q[0])})};f.appendChild(k)});
 if(f.firstChild)b.appendChild(f);
 w.appendChild(b);w.appendChild(x);if(!w.open)w.showModal();w.scrollTop=0;x.focus({preventScroll:true})}
/* adresa #n-šifra otvara obavijest: tako rade kartice ovdje i na Početnoj */
function fromHash(){var id=decodeURIComponent(location.hash.slice(1)),i=L.findIndex(function(n){return "n-"+n.id===id});if(i>=0)read(i)}
window.addEventListener("hashchange",fromHash);

S.live(box,function(d){L=S.newsSorted(d);
 function draw(from){if(!from)box.textContent="";if(!L.length){S.empty(box,"Trenutno nema obavijesti.");more.hidden=true;return}
  L.slice(from,shown).forEach(function(n,i){box.appendChild(S.newsCard(n,!from&&!i))});
  NK.pop(box,".nc:not(.pop)");more.hidden=shown>=L.length}
 more.onclick=function(){var f=shown;shown+=STEP;draw(f)};
 draw(0);if(!w||!w.open)fromHash()});
})();
