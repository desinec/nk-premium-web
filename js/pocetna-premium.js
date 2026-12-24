/* Početna, premium dijelovi: dres s imenom u naslovnici, izlog webshopa i recenzije */
(function(){
"use strict";
var $=NK.$,T=NK.trgovina,art=$("hd-art"),ime=$("hd-ime"),broj=$("hd-broj");
function dres(){art.innerHTML=NK.oprema.crtez("dres",{straga:true,ime:T.cistoIme(ime.value).trim()||(broj.value?"":"Tvoje ime"),broj:T.cistBroj(broj.value)||(ime.value?"":"10")})}
ime.oninput=dres;broj.oninput=function(){broj.value=T.cistBroj(broj.value);dres()};dres();
$("hd-f").onsubmit=function(e){e.preventDefault();var q=new URLSearchParams({p:"dres-domaci"}),a=T.cistoIme(ime.value).trim();if(a)q.set("ime",a);if(broj.value)q.set("broj",broj.value);location.href="webshop.html?"+q};
T.live($("h-shop"),function(d){var s=$("h-shop"),r=$("h-rec");s.textContent="";d.products.slice(0,4).forEach(function(p){s.appendChild(T.artikl(p,true))});NK.pop(s,".pz-i");
 $("h-shop-s").hidden=!d.products.length;r.textContent="";d.reviews.slice(0,3).forEach(function(x){r.appendChild(T.recenzija(x))});if(!CLUB.shop.api&&!$("h-rec-p")){var n=NK.el("p","note","Recenzije na ovoj pokaznoj stranici su primjeri.");n.id="h-rec-p";r.after(n)}$("h-rec-s").hidden=!d.reviews.length});
})();
