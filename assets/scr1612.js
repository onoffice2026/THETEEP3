(function(){
var HV="TOP 20% SCORE - the score of the 43 team characters (+ the house chance) puts this match in the top 20% of the legs for: __C__\nMeasured walk-forward 2025-2026 on legs priced 1.40-1.70: Over 2.5 60.9 -> 64.7%, Under 3.5 64.4 -> 67.8%, 1 61.3 -> 66.2%, 1X 61.6 -> 65.4%, goal in the 1st half 65.5 -> 67.8%.\nOrdering of the Auto tickets only; nothing is removed. Journal running on new matches.",NM={"1": "1", "1X": "1X", "O25": "Over 2.5", "U35": "Under 3.5", "H1O05": "Goal in the 1st half"},D=null,LD=0,BASE=(document.currentScript&&document.currentScript.src)?document.currentScript.src.replace(/scr1612\.js.*$/,''):'assets/';
function fold(s){s=String(s||'').replace(/\u00f8/g,'o').replace(/\u00d8/g,'O').replace(/\u0131/g,'i').replace(/\u0142/g,'l').replace(/\u00df/g,'ss');
 try{s=s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'')}catch(e){}
 return s.toLowerCase().replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim()}
function get(){if(LD)return;LD=1;fetch(BASE+'tg_auto.json?v='+Date.now()).then(function(r){return r.ok?r.json():{}}).then(function(j){D={};((j&&j.M)||[]).forEach(function(m){
 if(m&&m.Z){var c=[];Object.keys(NM).forEach(function(k){if(m.Z[k]&&m.Z[k][1])c.push(k)});if(c.length)D[fold(m.h)+' - '+fold(m.a)]=c}});pas()}).catch(function(){D={}})}
function pas(){if(!D)return;
 [].forEach.call(document.querySelectorAll('main [data-cp]'),function(c){
  if(c.getAttribute('data-scr1612'))return;
  var t=String(c.getAttribute('data-cp')||'').replace(/\s[\u2013\u2014]\s/g,' - ');var i=t.indexOf(' - ');if(i<0)return;
  var k=D[fold(t.slice(0,i))+' - '+fold(t.slice(i+3))];c.setAttribute('data-scr1612',k?'1':'0');if(!k)return;
  var b=document.createElement('span');b.className='scr1612';b.textContent='\u2605 TOP 20%: '+k.map(function(x){return NM[x]}).join(' \u00b7 ');b.title=HV.replace('__C__',k.map(function(x){return NM[x]}).join(', '));
  var row=c.querySelector('.ic1220');if(!row){row=document.createElement('div');row.className='ic1220 r1504';c.insertBefore(row,c.firstChild)}
  row.insertBefore(b,row.firstChild)})}
var tm=null;function nou(){clearTimeout(tm);tm=setTimeout(function(){get();pas()},500)}
function start(){setTimeout(function(){get();pas()},1800);try{var m=document.querySelector('main')||document.body;new MutationObserver(nou).observe(m,{childList:true,subtree:true})}catch(e){}}
if(document.readyState==='complete')start();else window.addEventListener('load',start)})();
