/* Dizajn 9: Loža */
DZ.pocetna=function(C,P){return `
<section class="hero9" data-p="odlazak"><figure>${P.foto("stadion",2000,'fetchpriority="high"')}</figure><div class="unt"><h1 class="u1">${C.prvi}<br>${C.ostalo}</h1><div class="dn u3"><p class="tdj">${C.trad}</p><p class="uv">${C.uvod}</p><div class="x-acts">${P.cta()}${P.cta2()}</div></div></div></section>
<section class="ut"><div class="wrap">${P.mjesto("h-match")}</div></section>
<section class="klb"><div class="wrap"><h2 class="rv">${C.klub.h2}</h2><div class="rv"><p class="x-p">${C.klub.p}</p>${P.a(C.klub.link,"link")}</div></div><div class="wrap">${P.st(C.klub.st,"x-st rv")}</div></section>
<section class="skl"><figure class="x-slika uz">${P.foto("trener",1600,'loading="lazy"')}</figure><div class="tx rv"><h2>${C.skola.h2}</h2><p class="x-p">${C.skola.p}</p>${P.st(C.skola.st)}${P.a(C.skola.link,"btn")}</div></section>
${P.shop()}
${P.nov()}
<section class="sve"><div class="wrap"><div class="glv rv"><h2>${C.sve.h2}</h2><p class="x-p">${C.sve.p}</p></div><div class="mr9">${P.karte(function(k){return `<a class="rv" href="${k.href}">${P.ik(k.ic)}<b>${k.h3}</b><span>${k.p}</span><i class="link">${k.link}</i></a>`})}</div></div></section>
${P.rec()}
${P.spon()}
<section class="kr"><div class="wrap"><h2 class="rv">${C.kraj.h2}</h2><p class="x-p rv">${C.kraj.p}</p><div class="rv">${P.cta()}</div></div></section>`};
