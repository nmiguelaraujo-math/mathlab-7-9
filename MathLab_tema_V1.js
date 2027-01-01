/* MathLab 7–9 · tema comum V1 · uniformiza cabeçalho, ligação «Regressar» e rodapé dos módulos mais antigos */
(function(){'use strict';
var F=(location.pathname.split('/').pop()||'').replace(/\?.*$/,'');
var Y={'Numeros_inteiros_V3.html':[7],'Numeros_racionais_V3.html':[7,8],'Potencias_V3.html':[7,8],'Notacao_cientifica_V4.html':[7,8],'Dizimas_V2.html':[8],'Raizes_V2.html':[8],
 'Equacoes_1_grau_V2.html':[7,8,9],'MathLab_Funcoes_7ano_V20.html':[7],'MathLab_Funcoes_8ano_V7.html':[8],'Expressoes_algebricas_V3.html':[7,8,9],
 'Operacoes_reais_V3.html':[9],'Inequacoes_V2.html':[9],'Intervalos_V2.html':[9]};
var years=Y[F];if(!years)return;
var HAS_HERO_ALREADY={'Equacoes_1_grau_V2.html':1};

/* ===== fase 2: selects → cartões e títulos iguais ===== */
var LVDESC={'1':'Exercícios diretos e orientados.','2':'Mais etapas e maior autonomia.','3':'Situações mais exigentes e completas.'};
function pick(list){for(var i=0;i<list.length;i++){var e=document.querySelector(list[i]);if(e&&e.tagName==='SELECT')return e}return null}
function cardSet(sel,host,cls,descFn){
 host.innerHTML='';
 [].forEach.call(sel.options,function(o){
  if(o.disabled||o.hidden||o.style.display==='none')return;
  var b=document.createElement('button');b.type='button';b.className='choice'+(o.selected?' active':'');b.dataset.value=o.value;
  var t=document.createElement('span');t.className='choiceTitle';t.textContent=o.textContent.trim();b.appendChild(t);
  var d=descFn&&descFn(o);if(d){var sp=document.createElement('span');sp.textContent=d;b.appendChild(sp)}
  b.addEventListener('click',function(){sel.value=o.value;sel.dispatchEvent(new Event('change',{bubbles:true}));sel.dispatchEvent(new Event('input',{bubbles:true}))});
  host.appendChild(b)})}
function sync(sel,host){[].forEach.call(host.children,function(b){b.classList.toggle('active',b.dataset.value===sel.value)})}
function cardify(){
 var lv=pick(['#level','#nivel','#dificuldade']),ty=pick(['#category','#categoria']);
 if(!lv||!ty||document.querySelector('.mlt-setup'))return;
 var wl=lv.closest('.field')||lv.parentElement,wt=ty.closest('.field')||ty.parentElement;
 var controls=wl.parentElement;
 var box=document.createElement('div');box.className='mlt-setup';
 box.innerHTML='<h2>1. Tipo de exercício</h2><div class="cards type-cards" id="mlTypeCards"></div><h2>2. Grau de dificuldade</h2><div class="cards levels" id="mlLevelCards"></div>';
 controls.insertAdjacentElement('afterend',box);
 wl.style.display='none';wt.style.display='none';
 var th=box.querySelector('#mlTypeCards'),lh=box.querySelector('#mlLevelCards');
 var buildT=function(){cardSet(ty,th,'type',null);var n=th.children.length;th.className='cards type-cards'+(n>=6?' many':'');};
 var buildL=function(){cardSet(lv,lh,'level',function(o){return LVDESC[o.value]})};
 buildT();buildL();
 ty.addEventListener('change',function(){sync(ty,th)});lv.addEventListener('change',function(){sync(lv,lh)});
 try{new MutationObserver(function(){buildT()}).observe(ty,{childList:true,attributes:true,subtree:true,attributeFilter:['disabled','hidden','style']})}catch(e){}
 /* se o controlo «controls» ficou só com o ano, mantê-lo compacto */
 var vis=[].filter.call(controls.children,function(c){return c.style.display!=='none'});
 if(!vis.length)controls.style.display='none';
}
function headings(){
 var heads=[].slice.call(document.querySelectorAll('#freeMode h2,#freeMode h3,#freePanel h2,#freePanel h3,#setup h2,#setup h3,#config h2,#config h3,#trainconfig h2,#trainconfig h3'));
 var seen=[];heads=heads.filter(function(h){if(seen.indexOf(h)>=0)return false;seen.push(h);return !h.closest('#answerPanel,#stepsPanel,#rulesPanel,#helpPanel,.theory,.mlr,#lab,.paper,#teoriaBox,#reveal,#sheetPanel,#testPanel,#testMode,#sheetMode,#sheetconfig')&&!h.closest('.mlt-setup')});
 var n=0;heads.forEach(function(h){
  var sp=h.querySelector(':scope > span,:scope > b');var num=sp&&/^\d$/.test(sp.textContent.trim())?sp.textContent.trim():null;
  var txt=(num?h.textContent.replace(sp.textContent,''):h.textContent).trim().replace(/^\d+\.\s*/,'');
  var map=[[/^tipo de (treino|exercício)$/i,'Tipo de exercício'],[/^(grau de dificuldade|escolhe o nível)$/i,'Grau de dificuldade'],[/^escolhe o modo$/i,'Tipo de exercício']];
  for(var i=0;i<map.length;i++)if(map[i][0].test(txt)){txt=map[i][1];break}
  if(num||/^\d+\./.test(h.textContent.trim())||/^(Tipo de exercício|Grau de dificuldade)$/.test(txt)){n++;h.textContent=(num||n)+'. '+txt;h.classList.add('mlHead')}
 })}
function labels(){
 var g=document.getElementById('gerar');if(g&&/gerar novo/i.test(g.textContent))g.textContent='Novo exercício';
 var t=document.getElementById('toggleTeoria');if(t&&/consultar regras/i.test(t.textContent))t.textContent='Regras'}

function sheetText(){
 var C='#sheetPanel,#sheetMode,#worksheetMode,#sheetconfig,#sheetSettings,#wsConfig,#config';
 [].forEach.call(document.querySelectorAll(C),function(root){
  var n=0;
  [].forEach.call(root.querySelectorAll('h2,h3,label'),function(e){
   if(e.closest('.paper,#wsPaper,#paper,.mlr'))return;
   if(e.tagName==='LABEL'){var f=e.firstChild;if(f&&f.nodeType===3&&/^\s*Grau de dificuldade\s*$/.test(f.nodeValue))f.nodeValue='Dificuldade';return}
   if(e.querySelector('input,select,button'))return;
   var t=e.textContent.trim().replace(/^\d+\.\s*/,'').replace(/^\d\s+/,'');
   if(/^criar ficha de trabalho$/i.test(t)){e.classList.add('mltSheetTitle');return}
   var kind=/^tipos? de exercício$/i.test(t)?'Tipos de exercício':/^(número de (questões|exercícios)( por (tipo|conteúdo))?|quantidades?( de cada grupo)?)$/i.test(t)?'Número de questões':null;
   if(kind){n++;var v=n+'. '+kind;if(e.textContent!==v)e.textContent=v;e.classList.add('mltSheetSec')}
  })})}

/* ===== fase 3: rótulos iguais nos botões de apoio ===== */
var LAB=[[/^solução$/i,'Ver resposta'],[/^(ver (apenas )?solução)$/i,'Ver resposta'],[/^(ocultar|esconder) solução$/i,'Ocultar resposta'],
 [/^resolução$/i,'Ver resolução'],[/^ver passos da resolução$/i,'Ver resolução'],[/^(ocultar|esconder) (resolução|passos( da resolução)?)$/i,'Ocultar resolução'],
 [/^regras$/i,'Ver regras'],[/^consultar regras$/i,'Ver regras'],[/^(ocultar|esconder) regras$/i,'Ocultar regras'],
 [/^preciso de ajuda$/i,'Ajuda'],[/^(começar|iniciar) teste$/i,'Começar teste de 10 questões']];
function labelsNorm(){
 [].forEach.call(document.querySelectorAll('button,.btn-solucao,.btn-passos,.btn-teoria'),function(b){
  if(b.children.length||b.closest('.paper,#wsPaper,#paper,.mlr,.mlt-setup'))return;
  var t=b.textContent.trim();if(!t||t.length>40)return;
  for(var i=0;i<LAB.length;i++)if(LAB[i][0].test(t)){if(t!==LAB[i][1])b.textContent=LAB[i][1];return}
 });
 [].forEach.call(document.querySelectorAll('#answerPanel > h2'),function(h){if(/^solução$/i.test(h.textContent.trim()))h.textContent='Resposta'});
}
var FOOT='MathLab — Pratica hoje. Supera-te amanhã.';
function body0(){return document.body}
function $(s,r){return (r||document).querySelector(s)}
function init(){
 if(HAS_HERO_ALREADY[F]){var ft0=$('body > footer, footer')||body0().appendChild(document.createElement('footer'));ft0.textContent=FOOT;try{headings();sheetText();labelsNorm()}catch(e){}var t0;try{new MutationObserver(function(){clearTimeout(t0);t0=setTimeout(function(){try{sheetText();labelsNorm()}catch(e){}},120)}).observe(document.body,{childList:true,subtree:true})}catch(e){}return}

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
 try{cardify()}catch(e){}
 try{headings();labels();sheetText();labelsNorm()}catch(e){}
 var tmr;try{new MutationObserver(function(){clearTimeout(tmr);tmr=setTimeout(function(){try{sheetText();labelsNorm()}catch(e){}},120)}).observe(body,{childList:true,subtree:true})}catch(e){}
}
function run(){try{init()}catch(e){if(window.console)console.warn('tema',e)}
 setTimeout(function(){try{headings();labels()}catch(e){}},500);setTimeout(function(){try{headings()}catch(e){}},1500);
 /* voltar.js acrescenta uma ligação flutuante depois do carregamento */
 setTimeout(function(){var fl=$('.mathlab-back');if(fl)fl.parentNode.removeChild(fl)},300)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
window.addEventListener('load',function(){var fl=$('.mathlab-back');if(fl)fl.parentNode.removeChild(fl)});
})();
