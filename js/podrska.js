/* Skripta samo za stranicu Podrži klub: barkod za donaciju (HUB3, isti zapis kao na Članarini) */
(function(){
"use strict";
var $=NK.$,el=NK.el,P=CLUB.pay,OPIS="Donacija klubu",amt=20,box=$("amounts"),inp=$("d-amt");
function draw(){
 box.textContent="";[10,20,50,100].forEach(function(n){var b=el("button","chip",n+" €");b.type="button";b.setAttribute("aria-pressed",String(n===amt));b.onclick=function(){amt=n;inp.value="";draw()};box.appendChild(b)});
 var i=$("d-info");i.textContent="";[["Primatelj",P.name],["IBAN",P.iban],["Iznos",amt?NK.money(amt):"–"],["Opis",OPIS]].forEach(function(r){i.appendChild(el("dt",null,r[0]));i.appendChild(el("dd",null,r[1]))});
 var c=$("d-bc"),m=$("d-msg");c.hidden=true;
 if(!amt){m.textContent="Upišite iznos od 1 do 99.999 €.";return}
 if(!window.bwipjs||!NK.ibanOk(P.iban)){m.textContent="Barkod trenutno nije dostupan. Uplatite prema podacima na stranici.";return}
 var t=["HRVHUB30","EUR",String(Math.round(amt*100)).padStart(15,"0"),"","","",NK.clean(P.name,25),NK.clean(P.addr,25),NK.clean(P.city,27),P.iban.replace(/\s+/g,""),P.model||"HR99",NK.clean(P.ref,22),"OTHR",OPIS].join("\n")+"\n";
 try{bwipjs.toCanvas(c,{bcid:"pdf417",text:t,eclevel:4,columns:9,rowmult:3,scale:3,padding:4,backgroundcolor:"FFFFFF"});c.hidden=false;m.textContent="Skenirajte barkod u aplikaciji svoje banke."}
 catch(e){console.error(e);m.textContent="Barkod trenutno nije dostupan. Uplatite prema podacima na stranici."}}
inp.addEventListener("input",function(){var n=Math.round(Number(inp.value)*100)/100;amt=n>=1&&n<=99999?n:0;draw()});
draw();
})();
