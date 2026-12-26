(function(){
var HV={"O35": "OVER 3.5, DOUBLE CONFIRMED - stronger side Strength 0.92+ and Over 2.5 80%+, weaker side clean sheets 20% or less, at least 2 of 3 confirmations.\nMeasured 2026: 61.3% (111 matches).", "GG": "BOTH TEAMS SCORE, DOUBLE CONFIRMED - weaker side Over 2.5 80%+, stronger side clean sheets 20% or less, at least 2 of 3 confirmations.\nMeasured 2026: 70.2% (366 matches)."},D=null,LD=0,BASE=(document.currentScript&&document.currentScript.src)?document.currentScript.src.replace(/sem1646\.js.*$/,''):'assets/';
function fold(s){s=String(s||'').replace(/\u00f8/g,'o').replace(/\u00d8/g,'O').replace(/\u0131/g,'i').replace(/\u0142/g,'l').replace(/\u00df/g,'ss');
 try{s=s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'')}catch(e){}
 return s.toLowerCase().replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim()}
function get(){if(LD)return;LD=1;fetch(BASE+'tg_auto.json?v='+Date.now()).then(function(r){return r.ok?r.json():{}}).then(function(j){D={};((j&&j.M)||[]).forEach(function(m){
 if(!m||!m.S)return;var c=['O35','GG'].filter(function(k){return m.S[k]>=2});if(c.length)D[fold(m.h)+' - '+fold(m.a)]=c});pas()}).catch(function(){LD=0})}
function pas(){if(!D)return;
 [].forEach.call(document.querySelectorAll('main [data-cp]'),function(c){
  if(c.getAttribute('data-sem1646'))return;
  var t=String(c.getAttribute('data-cp')||'').replace(/\s[\u2013\u2014]\s/g,' - ');var i=t.indexOf(' - ');if(i<0)return;
  var k=D[fold(t.slice(0,i))+' - '+fold(t.slice(i+3))];c.setAttribute('data-sem1646',k?'1':'0');if(!k)return;
  var row=c.querySelector('.ic1220');if(!row){row=document.createElement('div');row.className='ic1220 r1504';c.insertBefore(row,c.firstChild)}
  k.slice().reverse().forEach(function(x){var b=document.createElement('span');b.className='sem1646'+(x==='O35'?' o':'');b.textContent='\u2713\u2713 '+(x==='O35'?'+3.5':'GG');b.title=HV[x];row.insertBefore(b,row.firstChild)})})}
var tm=null;function nou(){clearTimeout(tm);tm=setTimeout(function(){get();pas()},500)}
function start(){setTimeout(function(){get();pas()},1800);try{var m=document.querySelector('main')||document.body;new MutationObserver(nou).observe(m,{childList:true,subtree:true})}catch(e){}}
if(document.readyState==='complete')start();else window.addEventListener('load',start)})();
