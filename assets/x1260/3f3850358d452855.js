(function(){function nk(s){return (s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'')}
var S=null,seen=new WeakSet();
function data(){try{return (0,eval)('typeof D!=="undefined"?D:null')}catch(e){return null}}
function lista(){if(window.TT2S)return new Set(window.TT2S);var DX=data();if(!DX||!DX.meciuri)return null;var s=new Set();
DX.meciuri.forEach(function(m){var t=m.t2_star||'';if(t.indexOf('H')>=0)s.add(nk(m.gazda));if(t.indexOf('A')>=0)s.add(nk(m.oaspete))});return s}
function una(t){var k=nk(t);return k.length>=3&&S.has(k)}
function run(){var L=lista();if(!L||!L.size)return;S=L;var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),n,ns=[];
while((n=w.nextNode())){if(!seen.has(n))ns.push(n)}
ns.forEach(function(n){seen.add(n);var p=n.parentNode;if(!p||/^(SCRIPT|STYLE|TEXTAREA|OPTION|INPUT)$/.test(p.nodeName))return;var s=n.nodeValue,t=s.trim();if(t.length<3||t.length>90)return;
if(una(t)){if(!/\*$/.test(t))n.nodeValue=s.replace(t,t+'*');return}
var m=t.match(/^(.+?)(\s+(?:-|–|v|vs\.?)\s+)(.+?)$/);if(m&&(una(m[1])||una(m[3]))){n.nodeValue=s.replace(t,(una(m[1])&&!/\*$/.test(m[1])?m[1]+'*':m[1])+m[2]+(una(m[3])&&!/\*$/.test(m[3])?m[3]+'*':m[3]))}})}
var q=0;new MutationObserver(function(){if(q)return;q=setTimeout(function(){q=0;try{run()}catch(e){}},150)}).observe(document.documentElement,{childList:true,subtree:true});
try{run()}catch(e){}})();