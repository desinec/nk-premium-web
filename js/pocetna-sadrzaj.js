/* Početna: sljedeća utakmica i zadnje tri obavijesti */
(function(){
"use strict";
var S=NK.sadrzaj,news=NK.$("h-news"),match=NK.$("h-match");
S.live(news,function(d){
 var up=S.split(d).up,m=up.filter(function(x){return x.age===CLUB.ages[0]})[0]||up[0];
 match.textContent="";if(m)match.appendChild(S.nextMatch(m));
 var L=S.newsSorted(d).slice(0,3);if(!L.length){S.empty(news,"Trenutno nema obavijesti.");return}
 news.textContent="";L.forEach(function(n){news.appendChild(S.newsCard(n))});NK.pop(news,".nc")});
})();
