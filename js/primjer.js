/* PRIMJERI SADRŽAJA za pokaznu stranicu. Prikazuju se samo dok u js/club.js nije upisan CLUB.api.
   Datumi se računaju od današnjeg dana, pa pokazna stranica uvijek izgleda svježe. */
(function(){
"use strict";
function d(n){var x=new Date();x.setDate(x.getDate()+n);return x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0")}
/* n tjedana od najbliže subote (0 = subota koja dolazi) */
function sub(n){return d((6-new Date().getDay()+7)%7+n*7)}
function f(id){return "https://images.unsplash.com/"+id+"?w=1200&q=70&auto=format&fit=crop"}
var K=CLUB.name,L="Županijska liga",P=["photo-1522778119026-d647f0596c20","photo-1574629810360-7efbbe195018","photo-1526232761682-d26e03ac148e","photo-1604651684573-05470013b3b9","photo-1622659097509-4d56de14539e","photo-1526495959496-614af90aec86","photo-1622659097972-68f1d8c1829f","photo-1680024439029-d7d4b7f4cba1","photo-1614982515550-9bfde7c1c677","photo-1598880513655-d1c6d4b2dfbf"].map(f);
function m(id,age,comp,round,date,time,home,away,result){return {id:"m"+id,age:age,comp:comp,round:String(round),date:date,time:time,place:home===K?"Igralište kluba":"Gostovanje",home:home,away:away,result:result||""}}
function t(id,age,day,time){return {id:"t"+id,age:age,day:day,time:time,place:"Glavno igralište",note:""}}
window.PRIMJER={
 news:[
  {id:"1",title:"Pobjeda seniora u domaćem ogledu",date:d(-2),images:[P[1]],text:"Seniori su pred punim tribinama slavili 3:1 i ostali u samom vrhu ljestvice.\n\nDva pogotka postigao je Tomislav Primjer, a jednom je bio precizan Borna Primjer. Hvala svima koji su nas došli bodriti!"},
  {id:"2",title:"Novi termini treninga za limače",date:d(-5),images:[],text:"Od ponedjeljka limači treniraju u novim terminima: ponedjeljkom, srijedom i petkom u 17:30. Raspored za ostale uzraste ostaje isti."},
  {id:"3",title:"Turnir najmlađih okupio osam klubova",date:d(-9),images:[P[5],P[6]],text:"Više od 90 djece igralo je na našem turniru. Svi su otišli kući s medaljom i osmijehom.\n\nZahvaljujemo roditeljima volonterima i sponzorima bez kojih turnir ne bi bio moguć."},
  {id:"4",title:"Upisi u školu nogometa traju cijele godine",date:d(-16),images:[P[2]],text:"Pozivamo djevojčice i dječake od 5 godina nadalje da nam se pridruže. Prvi trening je besplatan, a prijavu možete ispuniti na stranici Upis."}],
 matches:[
  m(1,"Seniori",L,14,sub(0),"15:00",K,"NK Mladost Dol"),m(2,"Seniori",L,15,sub(1),"15:30","NK Sloga Brijeg",K),
  m(3,"Juniori (U-19)","Liga juniora",12,sub(0),"12:30",K,"NK Radnik Polje"),m(4,"Limači (U-11)","Liga limača",9,sub(0),"10:00","NK Graničar Lug",K),
  m(5,"Seniori",L,13,sub(-1),"15:00",K,"NK Napredak Luka","3:1"),m(6,"Seniori",L,12,sub(-2),"15:00","NK Radnik Polje",K,"1:1"),m(7,"Seniori",L,11,sub(-3),"16:00",K,"NK Graničar Lug","2:0"),
  m(8,"Juniori (U-19)","Liga juniora",11,sub(-1),"12:30","NK Mladost Dol",K,"2:1"),m(9,"Limači (U-11)","Liga limača",8,sub(-1),"10:00",K,"NK Sloga Brijeg","4:2")],
 trainings:[
  t(1,"Seniori","Utorak","19:30 – 21:00"),t(2,"Seniori","Četvrtak","19:30 – 21:00"),t(3,"Seniori","Petak","19:00 – 20:30"),
  t(4,"Juniori (U-19)","Ponedjeljak","19:00 – 20:30"),t(5,"Juniori (U-19)","Srijeda","19:00 – 20:30"),t(6,"Juniori (U-19)","Petak","17:30 – 19:00"),
  t(7,"Stariji pioniri (U-15)","Utorak","18:00 – 19:30"),t(8,"Stariji pioniri (U-15)","Četvrtak","18:00 – 19:30"),
  t(9,"Limači (U-11)","Ponedjeljak","17:30 – 18:45"),t(10,"Limači (U-11)","Srijeda","17:30 – 18:45"),t(11,"Limači (U-11)","Petak","16:15 – 17:30"),
  t(12,"Početnici (U-9)","Utorak","17:00 – 18:00"),t(13,"Početnici (U-9)","Četvrtak","17:00 – 18:00"),
  t(14,"Prstići (U-7)","Utorak","16:15 – 17:00"),t(15,"Prstići (U-7)","Četvrtak","16:15 – 17:00")],
 /* redak: mjesto, klub, odigrano, pobjede, neriješeno, porazi, golovi, bodovi */
 tables:[
  {age:"Seniori",comp:L,date:d(-2),rows:[["1","NK Sloga Brijeg","13","10","2","1","34:11","32"],["2",K,"13","9","2","2","31:14","29"],["3","NK Mladost Dol","13","7","3","3","25:16","24"],["4","NK Radnik Polje","13","5","4","4","20:19","19"],["5","NK Napredak Luka","13","2","2","9","13:33","8"],["6","NK Graničar Lug","13","1","1","11","9:39","4"]]},
  {age:"Juniori (U-19)",comp:"Liga juniora",date:d(-2),rows:[["1","NK Mladost Dol","11","8","1","2","30:12","25"],["2","NK Radnik Polje","11","6","2","3","22:15","20"],["3",K,"11","5","2","4","21:18","17"],["4","NK Sloga Brijeg","11","1","1","9","8:36","4"]]}],
 gallery:[
  {id:"g1",title:"Seniori: utakmica 13. kola",date:d(-2),images:[P[1],P[0],P[8]]},
  {id:"g2",title:"Turnir najmlađih",date:d(-9),images:[P[5],P[6],P[7],P[2]]},
  {id:"g3",title:"Trening mlađih kategorija",date:d(-20),images:[P[4],P[3],P[9]]}]
};
})();
