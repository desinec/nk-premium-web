/* Početna, premium dijelovi: izlog webshopa i recenzije */
(function(){
"use strict";
var $=NK.$,T=NK.trgovina;
T.live($("h-shop"),function(d){var s=$("h-shop"),r=$("h-rec");s.textContent="";d.products.slice(0,4).forEach(function(p){s.appendChild(T.artikl(p,true))});NK.pop(s,".pz-i");
 $("h-shop-s").hidden=!d.products.length;r.textContent="";d.reviews.slice(0,3).forEach(function(x){r.appendChild(T.recenzija(x))});if(!CLUB.shop.api&&!$("h-rec-p")){var n=NK.el("p","note","Recenzije na ovoj pokaznoj stranici su primjeri.");n.id="h-rec-p";r.after(n)}$("h-rec-s").hidden=!d.reviews.length});
})();
