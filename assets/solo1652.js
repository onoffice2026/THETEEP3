(function(){
var HV="HOME WIN SIGNAL - home 1.60-2.00, away 4.65+, draw-or-away 2.15+, Over 3.5 at 3.50 or less, home form rising.\nMeasured since July 2025: 63.4% (257 matches, average price 1.64) against 52.4% for all home teams at 1.60-2.00.",D=null,LD=0,BASE=(document.currentScript&&document.currentScript.src)?document.currentScript.src.replace(/solo1652\.js.*$/,''):'assets/';
function fold(s){s=String(s||'').replace(/\u00f8/g,'o').replace(/\u00d8/g,'O').replace(/\u0131/g,'i').replace(/\u0142/g,'l').replace(/\u00df/g,'ss');
 try{s=s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'')}catch(e){}
 return s.toLowerCase().replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim()}
function get(){if(LD)return;LD=1;fetch(BASE+'tg_auto.json?v='+Date.now()).then(function(r){return r.ok?r.json():{}}).then(function(j){D={};((j&&j.M)||[]).forEach(function(m){
 if(m&&m.S&&m.S.S1>=2)D[fold(m.h)+' - '+fold(m.a)]=1});pas()}).catch(function(){LD=0})}
function pas(){if(!D)return;
 [].forEach.call(document.querySelectorAll('main [data-cp]'),function(c){
  if(c.getAttribute('data-solo1652'))return;
  var t=String(c.getAttribute('data-cp')||'').replace(/\s[\u2013\u2014]\s/g,' - ');var i=t.indexOf(' - ');if(i<0)return;
  var k=D[fold(t.slice(0,i))+' - '+fold(t.slice(i+3))];c.setAttribute('data-solo1652',k?'1':'0');if(!k)return;
  var row=c.querySelector('.ic1220');if(!row){row=document.createElement('div');row.className='ic1220 r1504';c.insertBefore(row,c.firstChild)}
  var b=document.createElement('span');b.className='solo1652';b.textContent='\u2713\u2713 1';b.title=HV;row.insertBefore(b,row.firstChild)})}
var tm=null;function nou(){clearTimeout(tm);tm=setTimeout(function(){get();pas()},500)}
function start(){setTimeout(function(){get();pas()},1800);try{var m=document.querySelector('main')||document.body;new MutationObserver(nou).observe(m,{childList:true,subtree:true})}catch(e){}}
if(document.readyState==='complete')start();else window.addEventListener('load',start)})();
