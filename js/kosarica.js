/* Skripta samo za Košaricu: stavke, podaci za narudžbu i potvrda s barkodom */
(function(){
"use strict";
var $=NK.$,el=NK.el,T=NK.trgovina,data=null,box=$("ko-s"),form=$("ko-f"),zahtjev="",poslano=false;
function val(n){var x=form.elements[n];return x?String(x.value||"").trim():""}
function posta(){return val("preuzimanje")==="posta"}
function zbroj(){var L=T.stavke(data),r=L.reduce(function(s,x){return s+x.iznos},0),d=posta()?data.dostava:0;return{L:L,roba:r,dostava:d,ukupno:r+d}}

function draw(){if(poslano)return;var z=zbroj();box.textContent="";$("ko-prazna").hidden=!!z.L.length;$("ko").hidden=!z.L.length;if(!z.L.length)return;
 z.L.forEach(function(x){var r=el("li","ks"),o=T.opis(x.s);r.appendChild(T.slika(x.p,{straga:!!(x.s.ime||x.s.broj),ime:x.s.ime,broj:x.s.broj}));
  var t=el("div","ks-t");t.appendChild(el("b",null,x.p.name));if(o)t.appendChild(el("span",null,o));
  var u=el("button","ks-u","Ukloni");u.type="button";u.setAttribute("aria-label","Ukloni "+x.p.name);u.onclick=function(){NK.cart.remove(x.i);(box.querySelector(".ks-u")||$("ko-prazna").querySelector("a")).focus()};t.appendChild(u);r.appendChild(t);
  var k=el("div","kol");[[-1,"−","Manje"],[0],[1,"+","Više"]].forEach(function(q){if(!q[0]){k.appendChild(el("output",null,x.s.kol));return}
   var b=el("button",null,q[1]);b.type="button";b.setAttribute("aria-label",q[2]+": "+x.p.name);b.disabled=x.s.kol+q[0]<1||x.s.kol+q[0]>20;b.onclick=function(){NK.cart.kol(x.i,x.s.kol+q[0]);var n=box.children[z.L.indexOf(x)];if(n){var g=n.querySelectorAll(".kol button")[q[0]<0?0:1];if(!g.disabled)g.focus()}};k.appendChild(b)});
  r.appendChild(k);r.appendChild(el("b","ks-c",NK.money(x.iznos)));box.appendChild(r)});
 cijene()}
function cijene(){var z=zbroj(),p=posta();$("ko-roba").textContent=NK.money(z.roba);$("ko-dost").textContent=z.dostava?NK.money(z.dostava):"besplatno";$("ko-uk").textContent=NK.money(z.ukupno);
 $("ko-pc").textContent=NK.money(data.dostava);$("ko-adresa").hidden=!p;form.elements.adresa.required=p;
 /* pošiljka se plaća unaprijed */
 var g=form.querySelector('[value="preuzimanje"]');g.disabled=p;g.closest("label").classList.toggle("off",p);if(p&&g.checked)form.querySelector('[value="uplata"]').checked=true}
form.addEventListener("change",cijene);form.addEventListener("input",function(){zahtjev=""});
NK.cart.on(function(){zahtjev="";if(data)draw()});

function greska(t){var e=$("ko-err");e.textContent=t;e.hidden=false;e.scrollIntoView({block:"nearest"})}
function potvrda(n,z){poslano=true;var kupac=val("ime"),uplata=val("placanje")==="uplata",demo=!CLUB.shop.api;$("ko").hidden=true;$("ko-ok").hidden=false;NK.cart.clear();
 $("ok-h").textContent=demo?"Ovako izgleda potvrda narudžbe":"Narudžba je zaprimljena";
 $("ok-p").textContent=demo?"Ovo je pokazna stranica, pa narudžba nije poslana i ništa ne treba platiti.":"Hvala, "+kupac+". Potvrdu smo poslali na "+val("email")+".";
 $("ok-n").textContent=n;$("ok-u").textContent=NK.money(z.ukupno);$("ok-d").textContent=posta()?"Slanje poštom nakon uplate":"U klubu, javit ćemo vam kad je spremno";
 $("ok-uplata").hidden=!uplata;$("ok-gotovina").hidden=uplata;
 if(uplata){$("ok-iban").textContent=CLUB.pay.iban;$("ok-prim").textContent=CLUB.pay.name;$("ok-ref").textContent="HR00 "+n;
  if(!T.barkod($("ok-bc"),z.ukupno,"Narudzba "+n,"HR00",n)){$("ok-bc").hidden=true;$("ok-bt").textContent="Uplatite prema podacima ispod."}
  else if(demo)$("ok-bt").textContent="Primjer barkoda. Nemojte ga platiti."}
 $("ok-h").focus({preventScroll:true});window.scrollTo({top:0})}

form.onsubmit=function(e){e.preventDefault();var z=zbroj(),b=$("ko-b"),txt=b.textContent;if(b.disabled||!z.L.length)return;$("ko-err").hidden=true;if(val("web"))return;
 if(!CLUB.shop.api){potvrda("2026-001",z);return}
 zahtjev=zahtjev||(crypto.randomUUID?crypto.randomUUID():Date.now()+"-"+Math.random().toString(36).slice(2,12));
 b.disabled=true;b.textContent="Šaljem…";
 fetch(CLUB.shop.api,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({akcija:"narudzba",zahtjev:zahtjev,ukupno:z.ukupno,
   stavke:z.L.map(function(x){return x.s}),ime:val("ime"),email:val("email"),telefon:val("telefon"),preuzimanje:val("preuzimanje"),adresa:val("adresa"),placanje:val("placanje"),napomena:val("napomena")})})
  .then(function(r){return r.json()}).then(function(j){if(j.success)potvrda(j.broj,z);else greska(j.message||"Narudžba nije poslana. Pokušajte ponovno.")})
  .catch(function(x){console.error("Narudžba:",x);greska("Nismo dobili potvrdu da je narudžba stigla. Pokušajte ponovno: ista narudžba neće se zaprimiti dvaput.")})
  .then(function(){b.disabled=false;b.textContent=txt})};

T.live(box,function(d){data=d;draw()});
/* poruka o učitavanju mora biti vidljiva i prije nego stignu podaci */
if(!data)$("ko").hidden=false;
})();
