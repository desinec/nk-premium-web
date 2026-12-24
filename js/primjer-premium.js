/* PRIMJERI ZA WEBSHOP I RECENZIJE. Prikazuju se samo dok u js/club.js nije upisan CLUB.shop.api.
   Pravi artikli i recenzije dolaze iz Google tablice (apps-script/premium.gs). */
(function(){
"use strict";
var D=["116","128","140","152","164"],O=["S","M","L","XL","XXL"];
window.PRIMJER_PREMIUM={
 tisak:8,dostava:5,
 products:[
  {id:"dres-domaci",name:"Domaći dres",cat:"Dresovi",art:"dres",price:35,sizes:D.concat(O),print:true,text:"Crveni dres s bijelom lentom, isti kao na utakmicama."},
  {id:"dres-gostujuci",name:"Gostujući dres",cat:"Dresovi",art:"gost",price:35,sizes:D.concat(O),print:true,text:"Svijetli dres s crvenom lentom za utakmice u gostima."},
  {id:"majica-trening",name:"Majica za trening",cat:"Odjeća",art:"trening",price:22,sizes:D.concat(O),print:true,text:"Lagana majica za trening i slobodno vrijeme."},
  {id:"jakna",name:"Gornji dio trenirke",cat:"Odjeća",art:"jakna",price:42,sizes:D.concat(O),print:false,text:"Jakna s visokim ovratnikom i patentnim zatvaračem."},
  {id:"sal",name:"Navijački šal",cat:"Za navijače",art:"sal",price:15,sizes:[],print:false,text:"Pleteni šal s nazivom i grbom kluba."},
  {id:"kapa",name:"Zimska kapa",cat:"Za navijače",art:"kapa",price:14,sizes:[],print:false,text:"Topla kapa s cofom. Jedna veličina."},
  {id:"vreca",name:"Vrećica za kopačke",cat:"Oprema",art:"vreca",price:10,sizes:[],print:false,text:"Vrećica na vezanje za kopačke i mokru opremu."},
  {id:"lopta",name:"Lopta u mreži",cat:"Oprema",art:"lopta",price:25,sizes:[],print:false,text:"Lopta veličine 5 s mrežom za nošenje."}],
 reviews:[
  {name:"Ivana P.",role:"Mama igrača, U-9",text:"Sin je prvi mjesec stajao uz mene na rubu terena. Trener ga nije požurivao. Danas on mene požuruje na trening."},
  {name:"Marko P.",role:"Tata igračice, U-11",text:"Cijeli raspored mi je u kalendaru na mobitelu, pa više ne tražimo poruke po grupama da saznamo kad se igra."},
  {name:"Stjepan P.",role:"Navijač",text:"Na ovo igralište dolazim četrdeset godina. Lijepo je opet vidjeti toliko djece u našem dresu."},
  {name:"Lana P.",role:"Igračica, U-13",text:"Najdraže su mi utakmice u gostima jer svi zajedno idemo busom."}]
};
})();
