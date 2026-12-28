(function(){
var C=".ic1220,.tn .cpw639 .ic1220{max-width:100%!important;min-width:0;box-sizing:border-box;flex-wrap:wrap!important;row-gap:4px}.ic1220>*,.tn .cpw639 .ic1220>*,.bz1685>*{max-width:100%!important;min-width:0;box-sizing:border-box;white-space:normal!important;overflow-wrap:anywhere;flex:0 1 auto!important}.ic1220>.int1622,.ic1220>.scr1612,.bz1685>*{border-radius:12px!important;margin-right:0}.bz1685{display:flex;flex-wrap:wrap;gap:4px;max-width:100%;min-width:0;grid-column:1/-1;flex:1 0 100%;width:100%;margin:3px 0 0;box-sizing:border-box}.bz1685:empty{display:none}";var s=document.createElement('style');s.id='cadru1685';s.textContent=C;(document.head||document.documentElement).appendChild(s);
function mic(h){return h.tagName==='BUTTON'||(h.classList&&h.classList.contains('cpw639'))}
function rand(h){var li=h.closest('li'),p=li||h.parentNode;if(!p)return null;var k=p.querySelector(':scope > .bz1685');
 if(!k){k=document.createElement('div');k.className='bz1685';if(li)li.appendChild(k);else p.insertBefore(k,h.nextSibling)}return k}
function pas(){
 [].forEach.call(document.querySelectorAll('button[data-cp],span.cpw639[data-cp]'),function(h){
  if(!mic(h))return;var L=[];
  [].forEach.call(h.children,function(e){
   if(e.tagName.toLowerCase()==='svg'||e.tagName==='BUTTON')return;
   if(e.classList.contains('ic1220')){[].forEach.call(e.children,function(x){if(x.tagName!=='BUTTON')L.push(x)});return}
   L.push(e)});
  if(!L.length)return;var k=rand(h);if(!k)return;
  L.forEach(function(x){var d=[].some.call(k.children,function(y){return y.className===x.className&&y.textContent===x.textContent});
   if(d)x.parentNode.removeChild(x);else k.appendChild(x)});
  var v=h.querySelector(':scope > .ic1220');if(v&&!v.children.length)h.removeChild(v)});
 [].forEach.call(document.querySelectorAll('.ic1220>*,.bz1685>*'),function(e){
  var c=e.parentNode.closest('li,[data-cp]');if(!c||!e.offsetWidth||!c.offsetWidth)return;
  if(e.offsetWidth>c.clientWidth)e.style.maxWidth=Math.max(40,c.clientWidth-16)+'px'})}
var t=null;function nou(){if(t)return;t=setTimeout(function(){t=null;pas()},120)}
function start(){pas();try{new MutationObserver(nou).observe(document.body,{childList:true,subtree:true})}catch(e){}
 window.addEventListener('resize',nou)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start()})();
