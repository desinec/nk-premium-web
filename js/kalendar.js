/* =========================================================
   DODAJ TEKMU U KALENDAR: Google kalendar ili datoteka .ics
   (iPhone, Outlook, Samsung…). Učitava se prije js/sadrzaj.js.
   ========================================================= */
(function(){
"use strict";
var el=NK.el,TRAJE=120; /* minuta */
function p2(n){return String(n).padStart(2,"0")}
/* "2026-12-24","15:00" -> ["20261224T150000","20261224T170000"]; bez vremena cijeli dan */
function termin(m){var d=m.date.split("-").map(Number),v=/^(\d\d?):(\d\d)$/.exec(m.time||"");
 function z(x,sat){var s=x.getUTCFullYear()+p2(x.getUTCMonth()+1)+p2(x.getUTCDate());return sat?s+"T"+p2(x.getUTCHours())+p2(x.getUTCMinutes())+"00":s}
 var a=new Date(Date.UTC(d[0],d[1]-1,d[2],v?+v[1]:0,v?+v[2]:0)),b=new Date(a.getTime()+(v?TRAJE*6e4:864e5));return{od:z(a,v),doo:z(b,v),sat:!!v}}
function naslov(m){return m.home+" – "+m.away}
function opis(m){return [m.age,m.comp,m.round?(/^\d+$/.test(m.round)?m.round+". kolo":m.round):""].filter(Boolean).join(", ")}
function e(s){return String(s||"").replace(/\\/g,"\\\\").replace(/([;,])/g,"\\$1").replace(/\r?\n/g,"\\n")}
/* red smije imati najviše 75 bajtova */
function prelomi(s){var o="",n=0;Array.from(s).forEach(function(c){var b=unescape(encodeURIComponent(c)).length;if(n+b>73){o+="\r\n ";n=1}o+=c;n+=b});return o}
var ZONA=["BEGIN:VTIMEZONE","TZID:Europe/Zagreb","BEGIN:DAYLIGHT","TZOFFSETFROM:+0100","TZOFFSETTO:+0200","TZNAME:CEST","DTSTART:19700329T020000","RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU","END:DAYLIGHT","BEGIN:STANDARD","TZOFFSETFROM:+0200","TZOFFSETTO:+0100","TZNAME:CET","DTSTART:19701025T030000","RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU","END:STANDARD","END:VTIMEZONE"];
function ics(list){var sad=new Date().toISOString().replace(/[-:]|\.\d+/g,""),L=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//"+CLUB.name+"//Utakmice//HR","CALSCALE:GREGORIAN","METHOD:PUBLISH"].concat(ZONA);
 list.forEach(function(m){var t=termin(m),z=t.sat?";TZID=Europe/Zagreb:":";VALUE=DATE:";
  L.push("BEGIN:VEVENT","UID:"+m.id+"@"+(CLUB.site||"nk").replace(/^https?:\/\//,"").replace(/[^\w.-]/g,"-"),"DTSTAMP:"+sad,"DTSTART"+z+t.od,"DTEND"+z+t.doo,"SUMMARY:"+e(naslov(m)),"DESCRIPTION:"+e(opis(m)));
  if(m.place)L.push("LOCATION:"+e(m.place));L.push("END:VEVENT")});
 return L.concat("END:VCALENDAR").map(prelomi).join("\r\n")+"\r\n"}
function preuzmi(list,ime){var a=el("a"),u=URL.createObjectURL(new Blob([ics(list)],{type:"text/calendar;charset=utf-8"}));a.href=u;a.download=NK.clean(ime,60).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")+".ics";
 document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000)}
function google(m){var t=termin(m);return "https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(naslov(m))+"&dates="+t.od+"/"+t.doo+"&ctz=Europe/Zagreb&details="+encodeURIComponent(opis(m))+"&location="+encodeURIComponent(m.place||"")}

var IK='<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M12 12.5v6M9 15.5h6"/></g></svg>';
var dlg=null;
function otvori(m){if(!dlg){dlg=el("dialog","kal");dlg.setAttribute("aria-labelledby","kal-h");document.body.appendChild(dlg);dlg.addEventListener("click",function(x){if(x.target===dlg)dlg.close()})}
 dlg.textContent="";var h=el("h2",null,"Dodaj u kalendar");h.id="kal-h";dlg.appendChild(h);
 dlg.appendChild(el("p",null,naslov(m)+", "+NK.sadrzaj.fmtLong(m.date)+(m.time?" u "+m.time:"")));
 var g=el("a","btn","Google kalendar");g.href=google(m);g.target="_blank";g.rel="noopener";g.onclick=function(){dlg.close()};dlg.appendChild(g);
 var i=el("button","btn dark","iPhone, Outlook i ostali");i.type="button";i.onclick=function(){preuzmi([m],naslov(m));dlg.close()};dlg.appendChild(i);
 var x=el("button","kal-x","Odustani");x.type="button";x.onclick=function(){dlg.close()};dlg.appendChild(x);dlg.showModal()}
function gumb(m){var b=el("button","kal-b");b.type="button";b.innerHTML=IK;b.appendChild(el("span",null,"Dodaj u kalendar"));b.setAttribute("aria-label","Dodaj u kalendar: "+naslov(m));b.onclick=function(){otvori(m)};return b}

/* cijeli raspored: pretplata (sama povlači promjene) kad je spojena skripta sadrzaj.gs, inače jednokratno preuzimanje */
function raspored(list,uzrast){var b=el("div","kal-s pitch");b.innerHTML='<svg class="lines" aria-hidden="true"><use href="#lines"/></svg>';
 var t=el("div");t.appendChild(el("h3",null,"Cijeli raspored u kalendaru"));var A=CLUB.api,a=el("div","kal-g");
 t.appendChild(el("p",null,(uzrast?uzrast:"Svi uzrasti")+(A?": nove utakmice i promjene termina stižu same.":": spremite sve najavljene utakmice odjednom.")));b.appendChild(t);
 if(A){var u=A.replace(/^https?:/,"webcal:")+"?kalendar="+encodeURIComponent(uzrast||"svi"),x=el("a","btn","Pretplati se");x.href=u;a.appendChild(x);
  var g=el("a","btn ghost","Google kalendar");g.href="https://calendar.google.com/calendar/r?cid="+encodeURIComponent(u);g.target="_blank";g.rel="noopener";a.appendChild(g)}
 else{var c=el("button","btn","Preuzmi raspored");c.type="button";c.onclick=function(){preuzmi(list,CLUB.name+" "+(uzrast||"raspored"))};a.appendChild(c)}
 b.appendChild(a);return b}

NK.kalendar={gumb:gumb,raspored:raspored,ics:ics,google:google};
})();
