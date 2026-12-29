/* Dizajn 6: Jutro na terenu */
DZ.pocetna=function(C,P){return `
<section class="hero6" data-p="odlazak"><i class="sun" aria-hidden="true"></i><div class="wrap"><h1 class="u2">${C.ime}</h1><p class="tdj u3">${C.trad}</p><p class="uv u3">${C.uvod}</p><div class="x-acts u4">${P.cta()}${P.cta2()}</div></div>
 <svg class="hor" viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden="true"><path fill="#cfe6d6" d="M0 110C360 10 1080 10 1440 110V300H0Z"/><path fill="#3f9468" d="M0 170C360 84 1080 84 1440 170V300H0Z"/><path fill="none" stroke="#fff" stroke-width="2.5" opacity=".85" d="M0 214C360 128 1080 128 1440 214M720 149V300M470 300C470 205 970 205 970 300"/></svg></section>
<section class="ut"><div class="wrap">${P.mjesto("h-match")}</div></section>
<section class="klb"><div class="wrap"><h2 class="rv">${C.klub.h2r}</h2><p class="vlk rv">${C.klub.p}</p><div class="rv">${P.st(C.klub.st)}</div><div class="rv">${P.a(C.klub.link,"link")}</div></div></section>
<section class="skl"><div class="wrap"><figure class="obl uz">${P.foto("narancasti",1800,'loading="lazy"')}</figure><div class="ds"><h2 class="rv">${C.skola.h2}</h2><div class="rv"><p class="x-p">${C.skola.p}</p>${P.st(C.skola.st)}${P.a(C.skola.link,"btn")}</div></div></div></section>
${P.shop()}
<section class="sve"><div class="wrap"><h2 class="rv">${C.sve.h2}</h2><p class="x-p rv">${C.sve.p}</p><div class="ob6">${P.karte(function(k){return `<a class="rv" href="${k.href}">${P.ik(k.ic)}<b>${k.h3}</b><span>${k.p}</span><i class="link">${k.link}</i></a>`})}</div></div></section>
${P.nov()}
${P.rec()}
${P.spon()}
<section class="kr"><i class="sun" aria-hidden="true"></i><div class="wrap"><h2 class="rv">${C.kraj.h2}</h2><p class="x-p rv">${C.kraj.p}</p><div class="rv">${P.cta()}</div></div></section>`};
