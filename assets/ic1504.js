(function(){
var SEL='main .card,main .s671,main .t2c,main .lt726,main .t3pc,main .ccard,main .f892,main .sotd,main [class*="card"],main .gc';
var TT='.t,.mt,.tt2n,.tm,h3,h4,b';var TOT=0;
function nz(s){return String(s||'').replace(/\s+/g,' ').replace(/\s[\u2013\u2014]\s/g,' - ').trim()}
function ok(t){var m=t.match(/^(.{2,42}?) - (.{2,42})$/);return !!m&&!/^\d+$/.test(m[1])&&!/^\d+$/.test(m[2])&&t.indexOf(' - ',t.indexOf(' - ')+3)<0}
function nm(c){
 var d=nz(c.getAttribute('data-cp'));if(ok(d))return d;
 var L=c.querySelectorAll(TT);for(var i=0;i<L.length;i++){var t=nz(L[i].textContent);if(ok(t))return t}
 var h=c.querySelector('.sfn'),a=c.querySelector('.sfo1218');if(h&&a){var u=nz(h.textContent+' - '+a.textContent);if(ok(u))return u}
 return ''}
function mk(cls,title,html,u){var b=document.createElement('button');b.type='button';b.className=cls;b.title=title;b.setAttribute('aria-label',title);if(html.charAt(0)==='&')b.innerHTML=html;else b.textContent=html;if(u)b.setAttribute('data-u',u);return b}
var R={cards:0,complete:0,fixed:0,noname:[]};
function pas(){
 var all=[].slice.call(document.querySelectorAll(SEL)),C=[];
 all.forEach(function(c){if(c.closest('.tb621')||c.closest('#au1504')||c.hasAttribute('data-tm'))return;C.push(c)});
 R={cards:0,complete:0,fixed:0,noname:[]};
 C.forEach(function(c){
  var inner=0;C.forEach(function(x){if(x!==c&&c.contains(x)&&nm(x))inner++});if(inner>=2)return;
  var t=nm(c);if(!t){var tx=nz(c.textContent);if(tx.length>12&&tx.length<900&&c.querySelectorAll('a,span,div').length>2&&!c.querySelector('.ic1220'))R.noname.push(tx.slice(0,70));return}
  if(C.some(function(x){return x!==c&&x.contains(c)&&nm(x)===t&&x.getAttribute('data-i1504')}))return;
  R.cards++;
  var tb=c.querySelector('.tb621b'),fs=c.querySelector('.lk502.fs'),ss=c.querySelector('.lk502.ss'),cp=c.querySelector('.cp497');
  if(tb&&fs&&ss&&cp&&c.querySelector('.ic1220 .tb621b')){c.setAttribute('data-i1504','1');R.complete++;return}
  if(!c.getAttribute('data-cp'))c.setAttribute('data-cp',t);
  var i=t.indexOf(' - '),h=t.slice(0,i),a=t.slice(i+3),q=function(s){return 'https://www.google.com/search?btnI=1&q='+encodeURIComponent(s+' '+h+' '+a)};
  var row=c.querySelector(':scope>.ic1220')||c.querySelector('.ic1220');
  if(!row){row=document.createElement('div');row.className='ic1220 r1504';c.insertBefore(row,c.firstChild)}
  var X=[[tb,'tb621b','standings','&#9776;',''],[fs,'lk502 fs','Flashscore','F',q('flashscore')],[ss,'lk502 ss','SofaScore','S',q('sofascore')],[cp,'cp497','copy','&#10697;','']];
  X.forEach(function(z){var b=z[0];if(!b){b=mk(z[1],z[2],z[3],z[4])}
   if(b.parentNode!==row||true){b.style.right='';row.appendChild(b)}});
  c.classList.add('i1504');c.setAttribute('data-i1504','1');R.fixed++;TOT++})
 if(/[?&]icons=1|#icons/.test(location.href))pan()}
function pan(){var p=document.getElementById('au1504');if(!p){p=document.createElement('div');p.id='au1504';document.body.appendChild(p)}
 p.innerHTML='<b>Icon audit</b> - cards found: '+R.cards+' | already complete: '+R.complete+' | completed by this layer (total): '+TOT+' | no match name: '+R.noname.length+(R.noname.length?'<ul>'+R.noname.slice(0,12).map(function(x){return '<li>'+x.replace(/</g,'&lt;')+'</li>'}).join('')+'</ul>':'')}
window.IC1504=function(){return R};
var tm=null;function nou(){clearTimeout(tm);tm=setTimeout(pas,350)}
function start(){setTimeout(pas,900);try{var m=document.querySelector('main')||document.body;new MutationObserver(function(ms){var s=ms.some(function(x){return !(x.target.closest&&x.target.closest('#au1504'))&&x.addedNodes&&x.addedNodes.length&&[].some.call(x.addedNodes,function(n){return n.nodeType===1&&!(n.classList&&(n.classList.contains('ic1220')||n.classList.contains('tb621')))&&n.id!=='au1504'})});if(s)nou()}).observe(m,{childList:true,subtree:true})}catch(e){}}
if(document.readyState==='complete')start();else window.addEventListener('load',start)})();
