/* Dizajn 4: Zlatna medalja */
DZ.pocetna=function(C,P){return `
<section class="hero4"><div class="njih" aria-hidden="true"><i class="vr l"></i><i class="vr d"></i><span class="med"><span>${P.grb()}</span></span></div>
 <div class="wrap"><h1 class="u2">${C.ime}</h1><p class="tdj u3">${C.trad}</p><p class="uv u3">${C.uvod}</p><div class="x-acts u4">${P.cta()}${P.cta2()}</div></div></section>
<section class="ut"><div class="wrap">${P.mjesto("h-match")}</div></section>
<section class="klb"><div class="wrap"><h2 class="rv">${C.klub.h2r}</h2><p class="x-p rv">${C.klub.p}</p><div class="mdl">${C.klub.st.concat(C.skola.st).map(function(s,i){return `<div class="rv m${i}"><span><dd>${s.b.replace("<b","<b data-broj")}</dd><dt>${s.t}</dt></span></div>`}).join("")}</div><div class="rv">${P.a(C.klub.link,"link")}</div></div></section>
<section class="skl"><div class="wrap"><div class="rv"><h2>${C.skola.h2}</h2><p class="x-p">${C.skola.p}</p>${P.a(C.skola.link,"btn")}</div><figure class="kru uz">${P.foto("gol",1400,'loading="lazy"')}</figure></div></section>
${P.shop()}
<section class="sve"><div class="wrap"><h2 class="rv">${C.sve.h2}</h2><p class="x-p rv">${C.sve.p}</p><div class="ok4">${P.karte(function(k){return `<a class="rv" href="${k.href}"><span class="k4">${P.ik(k.ic)}</span><b>${k.h3}</b><span>${k.p}</span><i class="link">${k.link}</i></a>`})}</div></div></section>
${P.nov()}
${P.rec()}
${P.spon()}
<section class="kr"><div class="wrap"><h2 class="rv">${C.kraj.h2}</h2><p class="x-p rv">${C.kraj.p}</p><div class="rv">${P.cta()}</div></div></section>`};
