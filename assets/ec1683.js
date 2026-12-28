(function(){
var S=document.currentScript,BASE=(S&&S.getAttribute('data-base'))||'',C=null,I=null;
function nk(s){s=String(s||'');try{s=s.normalize('NFD').replace(/[\u0300-\u036f]/g,'')}catch(e){}return s.toLowerCase().replace(/[^a-z0-9\u00c0-\u024f]+/g,'')}
function fold(s){s=String(s||'').replace(/\u00f8/g,'o').replace(/\u00d8/g,'O').replace(/\u0131/g,'i').replace(/\u0142/g,'l').replace(/\u00df/g,'ss');
 try{s=s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'')}catch(e){}return s.toLowerCase().replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim()}
function J(u){return fetch(BASE+u+'?v='+Date.now()).then(function(r){return r.ok?r.json():{}}).catch(function(){return {}})}
function load(){J('assets/tcn.json').then(function(j){C=j});J('assets/tc.json').then(function(j){I=j});
 if(!window.TT2N){var s=document.createElement('script');s.src=BASE+'assets/next.js?v='+Date.now();document.head.appendChild(s)}}
function card(text){
 var t=String(text||'').replace(/\s+/g,' ').trim().replace(/^\d{1,3}\.\s*/,'').replace(/\s*\((home|away)\)$/i,'');
 if(t.length<3||t.length>45||!window.TT2N||!C)return null;
 var v=TT2N[nk(t)]||TT2N[nk(t.replace(/^(C\.D\.|F\.C\.|S\.C\.|C\.F\.|CD|SC|FC|CF)\s+/,''))];
 if(!v)return null;
 var h=v[3]==='A'?v[2]:t,a=v[3]==='A'?t:v[2],f=C[fold(h)+'|'+fold(a)];
 if(!f&&I){var want=nk(v[3]==='A'?v[2]:v[2]);for(var k in I){var p=k.split('|');
  if(p[0].slice(0,10)===String(v[0]).slice(0,10)&&nk(v[3]==='A'?p[1]:p[2])===want){f=I[k];break}}}
 return f?{f:f,t:h+' - '+a}:null}
function close(){document.documentElement.classList.remove('ec1683o');var o=document.getElementById('ec1683');if(o){o.remove();document.body.style.overflow=''}}
function open(c){close();var o=document.createElement('div');o.id='ec1683';
 o.innerHTML='<div class="h"><span></span><button type="button">Close</button></div><div class="i"><iframe></iframe></div>';
 o.querySelector('span').textContent=c.t;o.querySelector('button').onclick=close;
 var fr=o.querySelector('iframe');fr.src=BASE+'en/tc/'+c.f;fr.title=c.t;
 fr.onload=function(){try{var d=fr.contentDocument,b=d.body,fit=function(){fr.style.height=(b.scrollHeight+12)+'px'};
  d.documentElement.classList.add('t3gl');d.documentElement.style.setProperty('background','transparent','important');b.style.setProperty('background','transparent','important');
  fit();setTimeout(fit,700);b.addEventListener('click',function(){setTimeout(fit,120)})}catch(e){}};
 document.documentElement.classList.add('ec1683o');document.body.appendChild(o);document.body.style.overflow='hidden'}
window.addEventListener('click',function(e){
 var t=e.target;if(!t||!t.closest||e.ctrlKey||e.metaKey)return;
 if(t.closest('#ec1683,button,input,select,textarea,summary,label,header,nav,footer'))return;
 var c=null,el=t,n=0;                     // the name can sit in several spans (next.js splits the last letter for its hover)
 while(el&&n<3&&!c){var x=String(el.textContent||'');if(x.length>60)break;c=card(x);el=el.parentElement;n++}
 if(!c)return;
 e.preventDefault();e.stopImmediatePropagation();open(c)},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
load();
})();
