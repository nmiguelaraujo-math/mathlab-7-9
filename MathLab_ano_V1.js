/* MathLab 7–9 · seleção automática do ano via ?ano=7|8|9 (usada quando se entra a partir do índice) */
(function(){try{var a=new URLSearchParams(location.search).get('ano');if(!/^[789]$/.test(a||''))return;
function apply(){['year','ano','testYear'].forEach(function(id){var s=document.getElementById(id);if(!s||s.tagName!=='SELECT')return;
 if([].some.call(s.options,function(o){return o.value===a})&&s.value!==a){s.value=a;s.dispatchEvent(new Event('change',{bubbles:true}));s.dispatchEvent(new Event('input',{bubbles:true}))}})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(apply,50)});else setTimeout(apply,50);
window.addEventListener('load',function(){setTimeout(apply,150)})}catch(e){}})();
