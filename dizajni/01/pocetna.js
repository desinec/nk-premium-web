/* Dizajn 1: Klupska kuća */
DZ.pocetna=function(C,P){var g=(C.klub.st[0].b.match(/\d{4}/)||["1950"])[0];return `
<section class="hero1"><div class="wrap"><div class="tx"><h1 class="u1">${C.prvi}<br>${C.ostalo}</h1><p class="tdj u2">${C.trad}</p><p class="uv u3">${C.uvod}</p><div class="x-acts u4">${P.cta()}${P.cta2()}</div></div>
 <div class="zidd u2"><figure class="ram">${P.foto("liga",1500,'fetchpriority="high"')}</figure><div class="mjed" aria-hidden="true">${P.grb()}<b>${g}</b></div></div></div></section>
<section class="ut"><div class="wrap">${P.mjesto("h-match")}</div></section>
<section class="klb"><div class="wrap"><h2 class="rv">${C.klub.h2r}</h2><div class="rv"><p class="x-p">${C.klub.p}</p>${P.a(C.klub.link,"link")}</div>${P.st(C.klub.st,"x-st rv")}</div></section>
${P.shop()}
<section class="skl"><div class="wrap"><div class="zid3"><figure class="ram rv">${P.foto("trener",1100,'loading="lazy"')}</figure><figure class="ram m rv">${P.foto("gol",700,'loading="lazy"')}</figure></div><div class="rv"><h2>${C.skola.h2}</h2><p class="x-p">${C.skola.p}</p>${P.st(C.skola.st)}${P.a(C.skola.link,"btn")}</div></div></section>
${P.nov()}
<section class="sve"><div class="wrap"><h2 class="rv">${C.sve.h2}</h2><p class="x-p rv">${C.sve.p}</p><div class="plq">${P.karte(function(k){return `<a class="rv" href="${k.href}">${P.ik(k.ic)}<b>${k.h3}</b><span>${k.p}</span><i class="link">${k.link}</i></a>`})}</div></div></section>
${P.rec()}
${P.spon()}
<section class="kr"><div class="wrap">${P.grb("rv")}<h2 class="rv">${C.kraj.h2}</h2><p class="x-p rv">${C.kraj.p}</p><div class="rv">${P.cta()}</div></div></section>`};
