/* Dizajn 5: Vitrina s peharima */
DZ.pocetna=function(C,P){return `
<section class="hero5"><div class="wrap"><div class="tx"><h1 class="u1">${C.prvi}<br>${C.ostalo}</h1><p class="tdj u2">${C.trad}</p><p class="uv u3">${C.uvod}</p><div class="x-acts u4">${P.cta()}${P.cta2()}</div></div>
 <div class="nis"><figure class="lu l1">${P.foto("gol",800)}</figure><figure class="lu l2">${P.grb()}<i></i></figure><figure class="lu l3">${P.foto("narancasti",800)}</figure></div></div><span class="pol" aria-hidden="true"></span></section>
<section class="ut"><div class="wrap">${P.mjesto("h-match")}</div></section>
<section class="klb"><div class="wrap"><div><h2 class="rv">${C.klub.h2}</h2><p class="x-p rv">${C.klub.p}</p><div class="rv">${P.a(C.klub.link,"link")}</div></div><div class="dvn">${C.klub.st.map(function(s){return `<div class="lu rv"><dd>${s.b.replace("<b","<b data-broj")}</dd><dt>${s.t}</dt></div>`}).join("")}</div></div></section>
${P.shop("vit")}
<section class="skl"><div class="wrap"><figure class="lu vel5 uz">${P.foto("trener",1600,'loading="lazy"')}</figure><div class="rv"><h2>${C.skola.h2}</h2><p class="x-p">${C.skola.p}</p>${P.st(C.skola.st)}${P.a(C.skola.link,"btn")}</div></div></section>
${P.nov()}
<section class="sve"><div class="wrap"><h2 class="rv">${C.sve.h2}</h2><p class="x-p rv">${C.sve.p}</p><div class="ce5">${P.karte(function(k){return `<a class="lu rv" href="${k.href}">${P.ik(k.ic)}<b>${k.h3}</b><span>${k.p}</span><i class="link">${k.link}</i></a>`})}</div></div></section>
${P.rec()}
${P.spon()}
<section class="kr"><div class="wrap"><h2 class="rv">${C.kraj.h2}</h2><p class="x-p rv">${C.kraj.p}</p><div class="rv">${P.cta()}</div></div></section>`};
