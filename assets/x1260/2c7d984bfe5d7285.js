/* [29zz1573] club name right next to its rings */
(function(){
 function fix(){
  var R=document.querySelectorAll('.adnr'),W=[];
  for(var i=0;i<R.length;i++){
   var r=R[i],a=null,n=null,k=r.children;
   for(var j=0;j<k.length;j++){
    if(!a&&k[j].classList.contains('an'))a=k[j];
    if(!n&&k[j].classList.contains('adn'))n=k[j];
   }
   if(!a||!n)continue;
   var A=a.getBoundingClientRect(),N=n.getBoundingClientRect();
   if(!A.width||!N.width)continue;
   var side=N.left>=A.left+A.width*0.5&&N.top<A.bottom-2&&N.bottom>A.top+2;
   W.push([a,side]);
  }
  for(var q2=0;q2<W.length;q2++){var e=W[q2][0];
   if(W[q2][1]){if(e.style.textAlign!=='right')e.style.textAlign='right';if(!e.getAttribute('data-r1573'))e.setAttribute('data-r1573','1')}
   else if(e.getAttribute('data-r1573')&&e.style.textAlign){e.style.textAlign=''}
  }
 }
 var q=0;function soon(){clearTimeout(q);q=setTimeout(function(){try{fix()}catch(e){}},250)}
 function go(){fix();setTimeout(fix,600);setTimeout(fix,2000);
  try{new MutationObserver(soon).observe(document.body,{childList:true,subtree:true})}catch(e){}
  window.addEventListener('resize',soon)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
