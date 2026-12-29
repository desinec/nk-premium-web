/* Dizajn 3: Izlog */
DZ.pocetna=function(C,P){var sh=P.ima("h-shop")?P.glava("h-shop"):null;return `
<section class="hero3"><div class="wrap"><div class="gor"><h1 class="u1">${C.ime}</h1><div class="u2"><p class="tdj">${C.trad}</p><p class="uv">${C.uvod}</p><div class="x-acts">${P.cta()}${P.cta2()}</div></div></div></div>
 ${sh?`<div class="izl u3" id="h-shop-s"><div class="wrap"><div class="glv"><h2>${sh.h2}</h2>${P.a(sh.link,"link")}</div>${P.mjesto("h-shop")}</div></div>`:""}</section>
<section class="ut"><div class="wrap">${P.mjesto("h-match")}</div></section>
<section class="skl"><div class="wrap"><figure class="x-slika rv">${P.foto("liga",1600,'loading="lazy"')}</figure><div class="rv"><h2>${C.skola.h2}</h2><p class="x-p">${C.skola.p}</p>${P.st(C.skola.st)}${P.a(C.skola.link,"btn")}</div></div></section>
<section class="sve"><div class="wrap"><div class="glv rv"><h2>${C.sve.h2}</h2><p class="x-p">${C.sve.p}</p></div><div class="pol3">${P.karte(function(k){return `<a class="rv" href="${k.href}"><span class="k3">${P.ik(k.ic)}</span><b>${k.h3}</b><span>${k.p}</span><i class="link">${k.link}</i></a>`})}</div></div></section>
<section class="klb"><div class="wrap"><h2 class="rv">${C.klub.h2r}</h2><p class="x-p rv">${C.klub.p}</p><div class="rv">${P.st(C.klub.st)}</div><div class="rv">${P.a(C.klub.link,"link")}</div></div></section>
${P.nov()}
${P.rec()}
${P.spon()}
<section class="kr"><div class="wrap"><div class="rv kr3"><h2>${C.kraj.h2}</h2><div><p>${C.kraj.p}</p>${P.cta()}</div></div></div></section>`};
