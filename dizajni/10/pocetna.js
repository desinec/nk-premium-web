/* Dizajn 10: Zlatna linija. Crta se dok skrolate i spaja dijelove stranice. */
DZ.pocetna=function(C,P){return `
<div class="lin10" id="lin10"><svg class="zl" id="zl10" aria-hidden="true"><path class="z0"/><path class="z1"/></svg>
<section class="hero10" data-t="-.02,.3 .5,.955"><div class="wrap"><h1 class="u1">${C.prvi}<br>${C.ostalo}</h1><div class="tx"><p class="tdj u2">${C.trad}</p><p class="uv u3">${C.uvod}</p><div class="x-acts u4">${P.cta()}${P.cta2()}</div></div></div></section>
<section class="ut" data-t=".985,.5"><div class="wrap">${P.mjesto("h-match")}</div></section>
<section class="klb" data-t=".985,.76 .5,.985"><div class="wrap"><h2 class="rv">${C.klub.h2}</h2><div class="rv"><p class="x-p">${C.klub.p}</p>${P.a(C.klub.link,"link")}</div>${P.st(C.klub.st,"x-st rv")}</div></section>
<section class="skl" data-t=".015,.45 .4,.97"><div class="wrap"><figure class="x-slika rv">${P.foto("liga",1500,'loading="lazy"')}</figure><div class="rv"><h2>${C.skola.h2}</h2><p class="x-p">${C.skola.p}</p>${P.st(C.skola.st)}${P.a(C.skola.link,"btn")}</div></div></section>
<div data-t=".985,.4">${P.shop()}</div>
<section class="sve" data-t=".6,.03 .015,.5"><div class="wrap"><div class="glv rv"><h2>${C.sve.h2}</h2><p class="x-p">${C.sve.p}</p></div><div class="cv">${P.karte(function(k){return `<a class="rv" href="${k.href}"><span class="t10">${P.ik(k.ic)}</span><b>${k.h3}</b><span>${k.p}</span><i class="link">${k.link}</i></a>`})}</div></div></section>
<div data-t=".985,.5">${P.nov()}</div>
<div data-t=".015,.5">${P.rec()}</div>
${P.spon()}
<section class="kr" data-t=".5,.14 .5,.24"><div class="wrap">${P.grb("rv")}<h2 class="rv">${C.kraj.h2}</h2><p class="x-p rv">${C.kraj.p}</p><div class="rv">${P.cta()}</div></div></section></div>`};
DZ.ucinak=function(){
 var n=document.getElementById("lin10"),sv=document.getElementById("zl10"),a=sv.querySelector(".z0"),b=sv.querySelector(".z1"),L=0,H=0,W=0,w8=false,Y=[];
 function slozi(){var r=n.getBoundingClientRect(),T=[],u;W=n.clientWidth;H=n.clientHeight;u=W<760;sv.setAttribute("viewBox","0 0 "+W+" "+H);
  n.querySelectorAll("[data-t]").forEach(function(s){var q=s.getBoundingClientRect();if(q.height<60)return;s.dataset.t.split(" ").forEach(function(t){t=t.split(",");var x=+t[0];if(u&&x>.02&&x<.98&&!s.matches(".kr"))x=x>.5?.985:.015;T.push([x*W,q.top-r.top+t[1]*q.height])})});
  if(T.length<2)return;var d="M"+T[0];for(var i=1;i<T.length;i++){var m=(T[i][1]-T[i-1][1])*.55;d+=" C"+T[i-1][0]+" "+(T[i-1][1]+m)+" "+T[i][0]+" "+(T[i][1]-m)+" "+T[i]}
  a.setAttribute("d",d);b.setAttribute("d",d);L=b.getTotalLength();b.style.strokeDasharray=L+" "+L;
  /* tablica visina po duljini, da se pri skrolanju ne računa po putanji */
  Y=[];for(i=0;i<=160;i++)Y.push(b.getPointAtLength(L*i/160).y);crtaj()}
 function crtaj(){w8=false;var y=innerHeight*.72-n.getBoundingClientRect().top,i=0;if(DZ.mirno){b.style.strokeDashoffset=0;return}while(i<160&&Y[i+1]<y)i++;var k=i>=160?1:(i+Math.max(0,Math.min(1,(y-Y[i])/Math.max(1,Y[i+1]-Y[i]))))/160;b.style.strokeDashoffset=(L*(1-k)).toFixed(1)}
 slozi();addEventListener("load",slozi);if(document.fonts)document.fonts.ready.then(slozi);
 if(window.ResizeObserver){var t;new ResizeObserver(function(){if(Math.abs(n.clientHeight-H)>4||n.clientWidth!==W){clearTimeout(t);t=setTimeout(slozi,120)}}).observe(n)}
 addEventListener("scroll",function(){if(!w8){w8=true;requestAnimationFrame(crtaj)}},{passive:true})};
