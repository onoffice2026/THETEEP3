/* [29zz1568] faint tint by ticket type */
(function(){
 var RX=/(?:^|[^A-Z0-9])(A1|A2|TPT)-[A-Z0-9]{3,8}/;
 var CL={A1:"tg-a1",A2:"tg-a2",TPT:"tg-man"};
 function one(c){
  if(c.classList.contains("tgt1568"))return;
  var n=c.querySelector(".r .n")||c;var m=RX.exec((n.textContent||"").slice(0,60));
  if(!m&&n!==c)m=RX.exec((c.textContent||"").slice(0,120));
  if(!m)return;
  c.classList.add("tgt1568",CL[m[1]]);
 }
 function all(){
  var L=document.querySelectorAll(".sc,.ac");
  for(var i=0;i<L.length;i++)one(L[i]);
 }
 var q=0;function soon(){if(q)return;q=requestAnimationFrame(function(){q=0;try{all()}catch(e){}})}
 function go(){all();try{new MutationObserver(soon).observe(document.body,{childList:true,subtree:true})}catch(e){}}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();
