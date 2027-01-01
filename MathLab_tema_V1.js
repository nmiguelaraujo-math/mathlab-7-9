/* MathLab 7–9 · tema comum V1 · uniformiza cabeçalho, ligação «Regressar» e rodapé dos módulos mais antigos */
(function(){'use strict';
var F=(location.pathname.split('/').pop()||'').replace(/\?.*$/,'');
var Y={'Numeros_inteiros_V3.html':[7],'Numeros_racionais_V3.html':[7,8],'Potencias_V3.html':[7,8],'Notacao_cientifica_V4.html':[7,8],'Dizimas_V2.html':[8],'Raizes_V2.html':[8],
 'Equacoes_1_grau_V2.html':[7,8,9],'MathLab_Funcoes_7ano_V20.html':[7],'MathLab_Funcoes_8ano_V7.html':[8],'Expressoes_algebricas_V3.html':[7,8,9],
 'Operacoes_reais_V3.html':[9],'Inequacoes_V2.html':[9],'Intervalos_V2.html':[9]};
var years=Y[F];if(!years)return;
var HAS_HERO_ALREADY={'Equacoes_1_grau_V2.html':1};
var FOOT='MathLab — Pratica hoje. Supera-te amanhã.';
function body0(){return document.body}
function $(s,r){return (r||document).querySelector(s)}
function init(){
 if(HAS_HERO_ALREADY[F]){var ft0=$('body > footer, footer')||body0().appendChild(document.createElement('footer'));ft0.textContent=FOOT;return}

 var body=document.body;if(body.dataset.mlTema)return;body.dataset.mlTema='1';
 var md=$('.modes');if(md&&md.parentNode&&md.parentNode.classList.contains('card')&&md.parentNode.children.length===1){md.parentNode.replaceWith(md)}
 /* 1. cabeçalho */
 var hero=$('.moduleHero');
 if(!hero){
  var old=$('body > header, main > header, .hero');
  var h1=old&&$('h1',old);var title=h1?h1.textContent.trim():(document.title.split('|')[0].replace(/—.*$/,'').trim());
  var subEl=old&&($('.subtitle',old)||$('p:not(.kicker)',old));var sub=subEl?subEl.textContent.trim():'';
  hero=document.createElement('header');hero.className='moduleHero';
  hero.innerHTML='<div class="heroInner"><h1></h1>'+(sub?'<p></p>':'')+'</div>';
  title=title.replace(/^[^A-Za-zÀ-ÿ0-9]+/,'');sub=sub.replace(/\s*·\s*\d\.º ano(\s*·\s*[A-Za-zÀ-ÿ ]+)?$/,'');hero.querySelector('h1').textContent=title;if(sub)hero.querySelector('p').textContent=sub;
  /* salvar a ligação «Regressar» antiga, se estiver dentro do cabeçalho */
  var keep=old?$('#mlBack,#mathlabBack,#backToMathlab,a.back',old):null;
  if(keep)keep.parentNode.removeChild(keep);
  if(old)old.parentNode.removeChild(old);
  var nav=$('.nav');if(nav&&nav.parentNode===body)body.removeChild(nav);
  body.insertBefore(hero,body.firstChild);
  hero._keep=keep;
 }
 /* 2. ligação «Regressar» */
 var yq=+(new URLSearchParams(location.search).get('ano'))||0;
 var yr=years.indexOf(yq)>=0?yq:years[0];
 var text=years.length===1?'← Regressar ao MathLab · '+years[0]+'.º ano':'← Regressar ao MathLab';
 var link=hero._keep||$('#mlBack,#mathlabBack,#backToMathlab,#backLink,a.back,.platform-nav a');
 var oldNav=link&&link.closest('nav');
 if(!link){link=document.createElement('a')}
 link.id='backLink';link.className='';link.removeAttribute('style');link.href='index.html#ano-'+yr;link.textContent=text;link.setAttribute('aria-label','Regressar à página inicial do MathLab');
 var pn=$('.platform-nav');
 if(!pn){pn=document.createElement('nav');pn.className='platform-nav print-hide';pn.setAttribute('aria-label','Regresso ao MathLab')}
 if(link.parentNode!==pn){if(link.parentNode)link.parentNode.removeChild(link);pn.appendChild(link)}
 if(oldNav&&oldNav!==pn&&!oldNav.children.length&&!oldNav.textContent.trim())oldNav.parentNode.removeChild(oldNav);
 hero.insertAdjacentElement('afterend',pn);
 var fl=$('.mathlab-back');if(fl)fl.parentNode.removeChild(fl);
 /* 3. rodapé */
 var ft=$('body > footer, footer');
 if(!ft){ft=document.createElement('footer');body.appendChild(ft)}
 ft.textContent=FOOT;
}
function run(){try{init()}catch(e){if(window.console)console.warn('tema',e)}
 /* voltar.js acrescenta uma ligação flutuante depois do carregamento */
 setTimeout(function(){var fl=$('.mathlab-back');if(fl)fl.parentNode.removeChild(fl)},300)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
window.addEventListener('load',function(){var fl=$('.mathlab-back');if(fl)fl.parentNode.removeChild(fl)});
})();
