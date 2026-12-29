/* Dizajn 8: Galerija */
DZ.pocetna=function(C,P){return `
<section class="hero8"><div class="wrap"><div class="tx"><h1 class="u1">${C.prvi}<br>${C.ostalo}</h1><p class="tdj u2">${C.trad}</p><p class="uv u3">${C.uvod}</p><div class="x-acts u4">${P.cta()}${P.cta2("link")}</div></div><figure class="okv8 g u2">${P.foto("liga",1600,'fetchpriority="high"')}</figure></div></section>
<section class="ut"><div class="wrap">${P.mjesto("h-match")}</div></section>
<section class="klb"><div class="wrap"><figure class="okv8 a rv">${P.foto("stadion",1100,'loading="lazy"')}</figure><div class="tk8"><h2 class="rv">${C.klub.h2}</h2><p class="x-p rv">${C.klub.p}</p><div class="rv">${P.a(C.klub.link,"link")}</div></div><figure class="okv8 b rv">${P.foto("lopta",700,'loading="lazy"')}</figure></div></section>
<section class="brj"><div class="wrap">${C.klub.st.concat(C.skola.st).map(function(s){return `<div class="rv"><dd>${s.b.replace("<b","<b data-broj")}</dd><dt>${s.t}</dt></div>`}).join("")}</div></section>
<section class="skl"><div class="wrap"><div class="tk8"><h2 class="rv">${C.skola.h2}</h2><p class="x-p rv">${C.skola.p}</p><div class="rv">${P.a(C.skola.link,"btn")}</div></div><figure class="okv8 c rv">${P.foto("narancasti",1400,'loading="lazy"')}</figure></div></section>
${P.shop()}
${P.nov()}
<section class="sve"><div class="wrap"><h2 class="rv">${C.sve.h2}</h2><p class="x-p rv">${C.sve.p}</p><div class="kat">${P.karte(function(k,i){return `<a class="rv" href="${k.href}"><figure class="okv8">${P.foto(["trener","lopta","gol","stadion"][i],700,'loading="lazy"')}</figure><b>${k.h3}</b><span>${k.p}</span><i class="link">${k.link}</i></a>`})}</div></div></section>
${P.rec()}
${P.spon()}
<section class="kr"><div class="wrap"><h2 class="rv">${C.kraj.h2}</h2><p class="x-p rv">${C.kraj.p}</p><div class="rv">${P.cta()}</div></div></section>`};
