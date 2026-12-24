/* Skripta samo za stranicu Webshop: šipka s artiklima i prozor artikla */
(function(){
"use strict";
var $=NK.$,el=NK.el,T=NK.trgovina,box=$("ws"),ch=$("chips"),SVE="Sve",cur=SVE,data=null,dlg=$("pz-d"),prvi=true;
var q=new URLSearchParams(location.search);

function draw(){var cats=[SVE];data.products.forEach(function(p){if(p.cat&&cats.indexOf(p.cat)<0)cats.push(p.cat)});if(cats.indexOf(cur)<0)cur=SVE;
 ch.textContent="";ch.hidden=cats.length<3;cats.forEach(function(c){var b=el("button","chip",c);b.type="button";b.setAttribute("aria-pressed",String(c===cur));b.onclick=function(){NK.swap(function(){cur=c;draw();var n=ch.querySelector('[aria-pressed="true"]');if(n)n.focus({preventScroll:true})})};ch.appendChild(b)});
 box.textContent="";var L=data.products.filter(function(p){return cur===SVE||p.cat===cur});
 if(!L.length){box.appendChild(el("p","note empty","Webshop se upravo puni. Navratite uskoro."));return}
 L.forEach(function(p){var a=T.artikl(p);a.setAttribute("aria-haspopup","dialog");a.onclick=function(){open(p)};box.appendChild(a)});NK.pop(box,".pz-i")}

function polje(tekst,i){var l=el("label",null,tekst);l.appendChild(i);return l}
function open(p,ime,broj){
 dlg.textContent="";var tisak=!!p.print,st={vel:"",kol:1,ime:T.cistoIme(ime),broj:T.cistBroj(broj)},straga=!!(st.ime||st.broj);
 var L=el("div","pd-l pitch"),R=el("form","pd-r"),art=el("div","pd-a");L.innerHTML='<svg class="lines" aria-hidden="true"><use href="#lines"/></svg>';L.appendChild(art);
 function crtaj(){art.textContent="";art.appendChild(T.slika(p,{straga:straga,ime:st.ime,broj:st.broj}));if(st2)Array.prototype.forEach.call(st2.children,function(b,i){b.setAttribute("aria-pressed",String(!!i===straga))})}
 var st2=null;if(tisak&&!p.img){st2=el("div","pd-s");st2.setAttribute("role","group");st2.setAttribute("aria-label","Strana dresa");["Sprijeda","Straga"].forEach(function(n,i){var b=el("button",null,n);b.type="button";b.onclick=function(){straga=!!i;crtaj()};st2.appendChild(b)});L.appendChild(st2)}
 crtaj();
 var h=el("h2",null,p.name);h.id="pd-h";R.appendChild(h);if(p.text)R.appendChild(el("p","pd-o",p.text));

 if(p.sizes.length){var f=el("fieldset","pd-v");f.appendChild(el("legend",null,"Veličina"));p.sizes.forEach(function(v){var l=el("label"),i=el("input");i.type="radio";i.name="vel";i.value=v;i.required=true;i.onchange=function(){st.vel=v};l.appendChild(i);l.appendChild(el("span",null,v));f.appendChild(l)});R.appendChild(f)}
 var cijena=el("b","pd-c");
 function zbroj(){cijena.textContent=NK.money((p.price+((st.ime||st.broj)?data.tisak:0))*st.kol)}
 if(tisak){var g=el("div","pd-t"),a=el("input"),b=el("input");a.maxLength=12;a.autocomplete="off";a.value=st.ime;b.inputMode="numeric";b.maxLength=2;b.autocomplete="off";b.value=st.broj;
  a.oninput=function(){st.ime=T.cistoIme(a.value).trim();straga=true;crtaj();zbroj()};b.oninput=function(){b.value=st.broj=T.cistBroj(b.value);straga=true;crtaj();zbroj()};
  a.onblur=function(){a.value=st.ime};
  g.appendChild(polje("Ime na leđima",a));g.appendChild(polje("Broj",b));R.appendChild(g);R.appendChild(el("p","note","Tisak nije obavezan. Ime i broj zajedno stoje "+NK.money(data.tisak)+"."))}
 var k=el("div","kol"),m=el("button",null,"−"),kb=el("output",null,"1"),v=el("button",null,"+");m.type=v.type="button";m.setAttribute("aria-label","Manje");v.setAttribute("aria-label","Više");
 function kol(n){st.kol=Math.max(1,Math.min(20,st.kol+n));kb.textContent=st.kol;zbroj()}m.onclick=function(){kol(-1)};v.onclick=function(){kol(1)};k.appendChild(m);k.appendChild(kb);k.appendChild(v);
 var dno=el("div","pd-d");dno.appendChild(k);dno.appendChild(cijena);R.appendChild(dno);zbroj();
 var ok=el("button","btn","Dodaj u košaricu");ok.type="submit";R.appendChild(ok);
 R.onsubmit=function(e){e.preventDefault();NK.cart.add({id:p.id,vel:st.vel,ime:st.ime,broj:st.broj,kol:st.kol});
  R.textContent="";var h2=el("h2",null,"Dodano u košaricu");h2.id="pd-h";h2.tabIndex=-1;R.appendChild(h2);R.appendChild(el("p","pd-o",[p.name,T.opis(st),st.kol+" kom"].filter(Boolean).join(", ")));
  var a=el("a","btn","Otvori košaricu");a.href="kosarica.html";R.appendChild(a);var n=el("button","kal-x","Nastavi kupnju");n.type="button";n.onclick=function(){dlg.close()};R.appendChild(n);h2.focus()};
 var x=el("button","pl-x","×");x.type="button";x.setAttribute("aria-label","Zatvori");x.onclick=function(){dlg.close()};
 dlg.appendChild(L);dlg.appendChild(R);dlg.appendChild(x);dlg.showModal();document.body.style.overflow="hidden"}
dlg.addEventListener("click",function(e){if(e.target===dlg)dlg.close()});
dlg.addEventListener("close",function(){document.body.style.overflow="";if(location.search)history.replaceState(null,"",location.pathname)});

T.live(box,function(d){data=d;draw();
 if(prvi&&q.get("p")){var p=d.products.filter(function(x){return x.id===q.get("p")})[0];if(p)open(p,q.get("ime"),q.get("broj"))}prvi=false});
})();
