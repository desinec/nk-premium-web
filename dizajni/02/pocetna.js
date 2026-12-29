/* Dizajn 2: Travnjak */
DZ.pocetna=function(C,P){return `
<section class="hero2" data-p="odlazak"><div class="tra2" aria-hidden="true"><svg viewBox="0 0 1200 700" preserveAspectRatio="none"><path vector-effect="non-scaling-stroke" d="M0 26H1200M600 26V700"/></svg><i></i></div><div class="wrap"><h1 class="u1">${C.prvi}<br>${C.ostalo}</h1><div class="dn u3"><div><p class="tdj">${C.trad}</p><p class="uv">${C.uvod}</p></div><div class="x-acts">${P.cta()}${P.cta2()}</div></div></div></section>
<section class="ut"><div class="wrap">${P.mjesto("h-match")}</div></section>
<section class="klb"><div class="wrap"><div><h2 class="rv">${C.klub.h2}</h2><p class="x-p rv">${C.klub.p}</p><div class="rv">${P.a(C.klub.link,"link")}</div></div><div class="kos2 uz">${C.klub.st.map(function(s){return `<div><dd>${s.b.replace("<b","<b data-broj")}</dd><dt>${s.t}</dt></div>`}).join("")}</div></div></section>
<section class="skl"><div class="wrap"><figure class="x-slika rv">${P.foto("narancasti",1900,'loading="lazy"')}</figure><div class="pre rv"><h2>${C.skola.h2r}</h2><p class="x-p">${C.skola.p}</p>${P.st(C.skola.st)}${P.a(C.skola.link,"btn")}</div></div></section>
${P.shop()}
<section class="sve"><div class="wrap"><div class="glv rv"><h2>${C.sve.h2}</h2><p>${C.sve.p}</p></div></div><div class="pru">${P.karte(function(k){return `<a href="${k.href}">${P.ik(k.ic)}<b>${k.h3}</b><span>${k.p}</span><i class="link">${k.link}</i></a>`})}</div></section>
${P.nov()}
${P.rec()}
${P.spon()}
<section class="kr"><div class="wrap"><h2 class="rv">${C.kraj.h2}</h2><p class="rv">${C.kraj.p}</p><div class="rv">${P.cta()}</div></div></section>`};
