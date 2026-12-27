(function(){
var HV={"O25": "DOUBLE CONFIRMATION, Over 2.5 at 1.40-1.70: the team characters and the expected goals both put this match in their top 10%.\nMeasured July 2025 - December 2026: 71.1% (76 matches) against 59.8% for all matches at those odds.", "1X": "DOUBLE CONFIRMATION, 1X at 1.20-1.40: the team characters and the expected goals both put this match in their top 10%.\nMeasured July 2025 - December 2026: 82.6% (109 matches) against 72.5% for all matches at those odds.", "X2": "DOUBLE CONFIRMATION, X2 at 1.20-1.40: the team characters and the expected goals both put this match in their top 10%.\nMeasured July 2025 - December 2026: 81.8% (77 matches) against 70.7% for all matches at those odds."},NM={"O25": "Over 2.5", "1X": "1X", "X2": "X2"},D=null,LD=0,BASE=(document.currentScript&&document.currentScript.src)?document.currentScript.src.replace(/dub1658\.js.*$/,''):'assets/';
function fold(s){s=String(s||'').replace(/\u00f8/g,'o').replace(/\u00d8/g,'O').replace(/\u0131/g,'i').replace(/\u0142/g,'l').replace(/\u00df/g,'ss');
 try{s=s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'')}catch(e){}
 return s.toLowerCase().replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim()}
function get(){if(LD)return;LD=1;fetch(BASE+'tg_auto.json?v='+Date.now()).then(function(r){return r.ok?r.json():{}}).then(function(j){D={};((j&&j.M)||[]).forEach(function(m){
 if(!m||!m.S)return;var c=Object.keys(NM).filter(function(k){return m.S['D_'+k]>=2});if(c.length)D[fold(m.h)+' - '+fold(m.a)]=c});pas()}).catch(function(){LD=0})}
function pas(){if(!D)return;
 [].forEach.call(document.querySelectorAll('main [data-cp]'),function(c){
  if(c.getAttribute('data-dub1658'))return;
  var t=String(c.getAttribute('data-cp')||'').replace(/\s[\u2013\u2014]\s/g,' - ');var i=t.indexOf(' - ');if(i<0)return;
  var k=D[fold(t.slice(0,i))+' - '+fold(t.slice(i+3))];c.setAttribute('data-dub1658',k?'1':'0');if(!k)return;
  var row=c.querySelector('.ic1220');if(!row){row=document.createElement('div');row.className='ic1220 r1504';c.insertBefore(row,c.firstChild)}
  k.slice().reverse().forEach(function(x){var b=document.createElement('span');b.className='dub1658';b.textContent='\u2713\u2713 DOUBLE '+NM[x];b.title=HV[x];row.insertBefore(b,row.firstChild)})})}
var tm=null;function nou(){clearTimeout(tm);tm=setTimeout(function(){get();pas()},500)}
function start(){setTimeout(function(){get();pas()},1800);try{var m=document.querySelector('main')||document.body;new MutationObserver(nou).observe(m,{childList:true,subtree:true})}catch(e){}}
if(document.readyState==='complete')start();else window.addEventListener('load',start)})();
