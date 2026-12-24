/* Skripta samo za stranicu Recenzije: popis i obrazac */
(function(){
"use strict";
var $=NK.$,el=NK.el,T=NK.trgovina,box=$("rc"),f=$("rc-f");
T.live(box,function(d){box.textContent="";$("rc-demo").hidden=!!CLUB.shop.api;
 if(!d.reviews.length){box.appendChild(el("p","note empty","Još nema recenzija. Budite prvi i napišite svoju."));return}
 d.reviews.forEach(function(r){box.appendChild(T.recenzija(r))});NK.pop(box,".rc")});
f.onsubmit=function(e){e.preventDefault();var E=f.elements;if(E.web.value)return;
 NK.posalji({akcija:"recenzija",ime:E.ime.value.trim(),uloga:E.uloga.value.trim(),tekst:E.tekst.value.trim(),privola:E.privola.checked},$("rc-b"),$("rc-m"),
  "Hvala! Recenziju ćemo objaviti nakon pregleda.",function(){f.reset()})};
})();
