/* =========================================================
   CRTEŽI ARTIKALA u bojama kluba (css/style.css), za artikle bez fotografije.
   NK.oprema.crtez(vrsta, {ime, broj, straga}) vraća SVG kao tekst.
   Vrste: dres, gost, trening, jakna, sal, kapa, vreca, lopta
   ========================================================= */
(function(){
"use strict";
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var n=0,VJ='<path class="o-v" d="M200 4c-9 0-13 7-9 13 3 4 9 5 9 12M112 58L200 29l88 29"/>';
var DRES="M142 40C160 58 240 58 258 40L322 62C340 70 350 82 357 102L388 190 330 214 308 164C304 244 306 334 312 408 250 420 150 420 88 408 94 334 96 244 92 164L70 214 12 190 43 102C50 82 60 70 78 62Z";
var BOJE={dres:["var(--brand)","var(--accent)","#fff"],gost:["#f6f8f7","var(--brand)","var(--brand-deep)"],trening:["var(--brand-deep)","var(--accent)","#fff"]};

function majica(v,o){var b=BOJE[v],id="o"+(++n),t="",ime=String(o.ime||"").toUpperCase(),broj=String(o.broj||"");
 t+='<defs><clipPath id="'+id+'"><path d="'+DRES+'"/></clipPath><linearGradient id="'+id+'g"><stop offset=".18" stop-color="#000" stop-opacity=".26"/><stop offset=".36" stop-color="#000" stop-opacity="0"/><stop offset=".62" stop-color="#fff" stop-opacity=".07"/><stop offset=".82" stop-color="#000" stop-opacity=".24"/></linearGradient></defs>';
 t+=VJ+'<path d="M146 40C165 24 235 24 254 40L250 60H150Z" style="fill:var(--brand-deep)"/><path d="'+DRES+'" style="fill:'+b[0]+'"/><g clip-path="url(#'+id+')">';
 if(!o.straga&&v!=="trening")t+='<path d="M50 352L308 159V235L50 428Z" style="fill:'+b[1]+'" opacity=".95"/>';
 if(v==="trening")t+='<path d="M78 62L43 102 12 190 40 201 74 108 112 51ZM322 62L357 102 388 190 360 201 326 108 288 51Z" style="fill:'+b[1]+'"/>';
 t+='<path d="M12 190L70 214 76 200 18 176ZM388 190L330 214 324 200 382 176Z" style="fill:'+b[1]+'"/>';
 t+='<rect width="400" height="440" fill="url(#'+id+'g)"/><path class="o-n" d="M92 164C100 150 104 130 104 112M308 164C300 150 296 130 296 112M104 392C120 340 118 300 108 262M296 392C280 340 282 300 292 262"/></g>';
 t+='<path d="'+(o.straga?"M142 40C160 58 240 58 258 40":"M142 40C156 82 244 82 258 40")+'" fill="'+(o.straga?"none":"var(--brand-deep)")+'" style="stroke:'+b[1]+'" stroke-width="9" stroke-linejoin="round"/>';
 if(o.straga){var vel=ime.length>8?Math.max(24,340/ime.length):42;
  t+='<g text-anchor="middle" style="fill:'+b[2]+'" class="o-t"><text x="200" y="122" font-size="'+vel+'" letter-spacing="1.5">'+esc(ime)+'</text><text x="200" y="312" font-size="212">'+esc(broj)+'</text></g>'}
 else t+='<use href="#crest" x="226" y="100" width="42" height="50"/>';
 return t}

var OSTALO={
 jakna:function(){return VJ+'<path d="M150 46C165 58 235 58 250 46L304 64C326 74 336 96 342 128L368 338 320 346 302 194C303 264 304 334 308 404H92C96 334 97 264 98 194L80 346 32 338 58 128C64 96 74 74 96 64Z" style="fill:var(--brand)"/>'+
  '<path d="M96 64C74 74 64 96 58 128L32 338 50 341 76 130C80 100 92 84 118 57ZM304 64C326 74 336 96 342 128L368 338 350 341 324 130C320 100 308 84 282 57Z" style="fill:var(--accent)"/>'+
  '<path d="M150 46L156 22C176 32 224 32 244 22L250 46C235 60 165 60 150 46Z" style="fill:var(--brand-deep)"/><path d="M92 404L93 382H307L308 404ZM34 322L82 330 80 346 32 338ZM366 322L318 330 320 346 368 338Z" style="fill:var(--brand-deep)"/>'+
  '<path d="M200 34V404" stroke="#fff" stroke-width="3" stroke-dasharray="5 3"/><path class="o-n" d="M112 330L140 270M288 330L260 270M98 194C106 180 110 160 110 140M302 194C294 180 290 160 290 140"/><use href="#crest" x="228" y="112" width="40" height="48"/>'},
 sal:function(ime){var s="";[[116,48,388],[208,40,356]].forEach(function(p,k){var h=p[2]-p[1];
   s+='<rect x="'+p[0]+'" y="'+p[1]+'" width="78" height="'+h+'" style="fill:var(--brand)"/>';
   [h-96,h-72,h-48].forEach(function(y,i){s+='<rect x="'+p[0]+'" y="'+(p[1]+y)+'" width="78" height="14" style="fill:'+(i===1?"#fff":"var(--accent)")+'"/>'});
   for(var i=0;i<10;i++)s+='<path d="M'+(p[0]+4+i*7.8)+' '+p[2]+'v22" stroke-width="4" style="stroke:'+(i%2?"var(--accent)":"var(--brand)")+'"/>';
   if(!k)s+='<text class="o-t" transform="translate('+(p[0]+53)+' '+(p[1]+226)+') rotate(-90)" font-size="42" textLength="'+(ime.length>7?206:140)+'" lengthAdjust="spacingAndGlyphs" fill="#fff">'+esc(ime.toUpperCase())+'</text>';
   else s+='<use href="#crest" x="'+(p[0]+13)+'" y="'+(p[1]+96)+'" width="52" height="62"/>'});
  return '<path d="M116 50C116 12 286 6 286 42L208 60 194 50Z" style="fill:var(--brand-deep)"/>'+s+'<path d="M194 50V388" stroke="#000" stroke-opacity=".22" stroke-width="5"/>'},
 kapa:function(){var r="";for(var i=0;i<13;i++)r+='<path class="o-n" d="M'+(92+i*18)+' 292v66"/>';
  return '<path class="o-v" d="M200 4V60"/><circle cx="200" cy="100" r="44" style="fill:var(--accent)"/><circle cx="200" cy="100" r="37" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="7" stroke-dasharray="3 8"/><path d="M88 300C88 184 134 132 200 132S312 184 312 300Z" style="fill:var(--brand)"/><path d="M91 262C94 246 98 232 103 220H297C302 232 306 246 309 262Z" style="fill:var(--accent)"/><path class="o-n" d="M150 144C124 180 116 230 116 290M200 132V290M250 144C276 180 284 230 284 290"/><rect x="76" y="288" width="248" height="76" rx="15" style="fill:var(--brand-deep)"/>'+r+'<use href="#crest" x="174" y="293" width="52" height="64"/>'},
 vreca:function(){return '<path class="o-v" style="stroke:var(--accent);stroke-width:6" d="M200 6L108 136V392M200 6L292 136V392"/><path d="M100 134C150 120 250 120 300 134L322 396C250 412 150 412 78 396Z" style="fill:var(--brand-deep)"/><path d="M100 134C150 120 250 120 300 134L303 164C250 150 150 150 97 164Z" style="fill:var(--accent)"/><path class="o-n" d="M130 128L122 158M160 124L155 154M200 122V152M240 124L245 154M270 128L278 158M96 380C120 330 118 270 112 210M304 380C280 330 282 270 288 210"/><use href="#crest" x="138" y="196" width="124" height="150"/>'},
 lopta:function(){return '<circle cx="200" cy="290" r="110" fill="#fff"/><svg x="82" y="172" width="236" height="236" viewBox="0 0 24 24" style="color:var(--brand-deep)"><path d="M12 7.5l4 2.9-1.5 4.7h-5L8 10.4z" fill="currentColor"/><use href="#i-ball"/></svg><g fill="none" style="stroke:var(--accent)" stroke-width="4"><path d="M200 6V180M200 60C130 130 88 210 92 292M200 60C270 130 312 210 308 292M200 60C168 130 150 190 146 402M200 60C232 130 250 190 254 402M96 250C150 290 250 290 304 250M94 318C150 360 250 360 306 318M126 194C160 220 240 220 274 194"/></g>'}};

window.NK.oprema={vrste:["dres","gost","trening"].concat(Object.keys(OSTALO)),crtez:function(v,o){o=o||{};
 return '<svg class="opr" viewBox="0 0 400 440" aria-hidden="true">'+(OSTALO[v]?OSTALO[v](CLUB.name):majica(BOJE[v]?v:"dres",o))+'</svg>'}};
})();
