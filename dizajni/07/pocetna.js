/* Dizajn 7: Dan utakmice. Lijevo stalni pregled stranice, desno sadržaj. */
DZ.pocetna=function(C,P){var N=P.ima("h-news")?P.glava("h-news"):null,S=P.ima("h-shop")?P.glava("h-shop"):null,R=P.ima("h-rec")?P.glava("h-rec"):null,t=function(x){return x.replace(/<br>/g," ").replace(/<[^>]+>/g,"")};
 function s(id,h,c,extra){return `<section class="d7 ${c||""}" data-t="${t(h[0])}" ${extra||""}>${h[1]}</section>`}
 return `
<section class="hero7"><div class="wrap"><h1 class="u1">${C.ime}</h1><div class="dn u2"><div><p class="tdj">${C.trad}</p><p class="uv">${C.uvod}</p></div><div class="x-acts">${P.cta()}${P.cta2()}</div></div><div class="u3">${P.mjesto("h-match")}</div></div></section>
<div class="wrap dva7"><aside><nav id="pre7" aria-label="Na ovoj stranici"></nav></aside><div class="tok">
${N?s("n",[N.h2,`<div class="glv"><h2>${N.h2}</h2>${P.a(N.link,"link")}</div>${P.mjesto("h-news")}`]):""}
${s("k",[C.klub.h2r,`<h2 class="rv">${C.klub.h2r}</h2><div class="dvo rv"><div><p class="x-p">${C.klub.p}</p>${P.a(C.klub.link,"link")}</div>${P.st(C.klub.st)}</div>`])}
${s("s",[C.skola.h2r,`<figure class="x-slika rv">${P.foto("liga",1500,'loading="lazy"')}</figure><h2 class="rv">${C.skola.h2r}</h2><div class="dvo rv"><div><p class="x-p">${C.skola.p}</p>${P.a(C.skola.link,"btn")}</div>${P.st(C.skola.st)}</div>`])}
${S?s("w",[S.h2,`<div class="glv"><h2>${S.h2}</h2>${P.a(S.link,"link")}</div>${P.mjesto("h-shop")}`],"",'id="h-shop-s"'):""}
${s("v",[C.sve.h2,`<h2 class="rv">${C.sve.h2}</h2><p class="x-p rv">${C.sve.p}</p><ul>${P.karte(function(k){return `<li class="rv"><a href="${k.href}">${P.ik(k.ic)}<b>${k.h3}</b><span>${k.p}</span></a></li>`})}</ul>`])}
${R?s("r",[R.h2,`<div class="glv"><h2>${R.h2}</h2>${P.a(R.link,"link")}</div>${P.mjesto("h-rec")}`],"",'id="h-rec-s"'):""}
</div></div>
${P.spon()}
<section class="kr"><div class="wrap"><h2 class="rv">${C.kraj.h2}</h2><div class="rv"><p>${C.kraj.p}</p>${P.cta()}</div></div></section>`};
DZ.ucinak=function(){var n=document.getElementById("pre7"),S=[].slice.call(document.querySelectorAll(".d7")),L=[];
 S.forEach(function(s,i){if(!s.id)s.id="dio-"+(i+1);var a=document.createElement("a");a.href="#"+s.id;a.textContent=s.dataset.t;n.appendChild(a);L.push(a)});
 if(!window.IntersectionObserver)return;
 var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var k=S.indexOf(e.target);L.forEach(function(a,i){a.classList.toggle("on",i===k);if(i===k)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current")})}})},{rootMargin:"-40% 0px -55% 0px"});S.forEach(function(s){o.observe(s)});
 /* dio bez sadržaja skripte sakriju, pa se sakrije i njegova stavka */
 function sk(){S.forEach(function(s,i){L[i].hidden=s.hidden})}sk();if(window.MutationObserver)S.forEach(function(s){new MutationObserver(sk).observe(s,{attributes:true,attributeFilter:["hidden"]})})};
