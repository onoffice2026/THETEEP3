(function(){
var S=document.currentScript,BASE=(S&&S.getAttribute('data-base'))||'';
var IDX=null,LOAD=null;
function fold(s){s=String(s||'').replace(/\u00f8/g,'o').replace(/\u00d8/g,'O').replace(/\u0131/g,'i').replace(/\u0142/g,'l').replace(/\u00df/g,'ss');
 try{s=s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'')}catch(e){}
 return s.toLowerCase().replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim()}
function load(){if(LOAD)return LOAD;LOAD=fetch(BASE+'assets/tcn.json?v='+Date.now()).then(function(r){return r.ok?r.json():{}}).catch(function(){return {}}).then(function(j){IDX=j;return j});return LOAD}
function nm(c){var t=String(c.getAttribute('data-cp')||'').replace(/\s[\u2013\u2014]\s/g,' - ');var i=t.indexOf(' - ');return i<0?null:[t.slice(0,i),t.slice(i+3)]}
function close(){var o=document.getElementById('mc1556');if(o)o.remove();document.body.style.overflow=''}
function open(f,title){close();var o=document.createElement('div');o.id='mc1556';
 o.innerHTML='<div class="h"><span></span><button type="button">Close</button></div><div class="i"><iframe loading="lazy"></iframe></div>';
 o.querySelector('span').textContent=title;o.querySelector('button').onclick=close;
 var fr=o.querySelector('iframe');fr.src=BASE+'en/tc/'+f;fr.title=title;
 fr.onload=function(){try{var b=fr.contentDocument.body,fit=function(){fr.style.height=(b.scrollHeight+12)+'px'};fit();setTimeout(fit,700);b.addEventListener('click',function(){setTimeout(fit,120)})}catch(e){}};
 document.body.appendChild(o);document.body.style.overflow='hidden'}
document.addEventListener('click',function(e){
 var t=e.target;if(!t||!t.closest||t.closest('#mc1556'))return;
 if(t.closest('.ic1220,.lk502,.cp497,.tb621b,.ggb,.cf42b,button,input,select,textarea,summary,label'))return;
 var c=t.closest('main [data-cp]');if(!c)return;
 var a=t.closest('a');if(a){var h=a.getAttribute('href')||'';if(!(/-matches\.html|#m\d+/.test(h)||a===c))return}
 var n=nm(c);if(!n)return;
 if(IDX){var f=IDX[fold(n[0])+'|'+fold(n[1])];if(f){e.preventDefault();e.stopPropagation();open(f,n[0]+' - '+n[1])}return}
 var h2=a?a.getAttribute('href'):null;
 e.preventDefault();e.stopPropagation();
 load().then(function(j){var f=j[fold(n[0])+'|'+fold(n[1])];if(f)open(f,n[0]+' - '+n[1]);else if(h2)location.href=h2})
},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
setTimeout(load,1500);
})();
