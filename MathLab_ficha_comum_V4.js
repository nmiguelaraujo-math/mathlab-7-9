/* MathLab 7–9 · Componente partilhado «Criar ficha» · V4 (opções em frase como texto; tipos por ano; enunciados em TeX ou texto com \\[ \\])
   Uso: MathLabFicha.init({ titulo, subtitulo, anos:[{v,l}], tipos:[{k,l,d,n}] ou ano=>[...], statementTex:true se o enunciado vier em TeX simples; statementEsc:true se vier já com \\[ \\] (escapa < > &), gerar:(tipo,ano,nivel)=>questao })
   Cada questão devolvida pelo gerador do módulo tem: type, prompt, statement, options|cards|expected, answerTex, steps, topic.
   Tipos de questão suportados: choice, representation, membership, sign, truefalse, fill, numeric, order. */
(()=>{'use strict';
const $=s=>document.querySelector(s),levels=['','Principiante','Intermédio','Especialista'];
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const dec=t=>esc(t).replace(/(\d),(\d)/g,'$1{,}$2');
/* Uma opção que é só \text{frase} escreve-se como texto normal (quebra linha); o resto, como fórmula. */
const optHtml=t=>{const m=/^\\text\{([^{}]*)\}$/.exec(String(t).trim());return m?esc(m[1]):`\\(${dec(t)}\\)`};
const OPTION_TYPES=['choice','representation','membership','sign','truefalse'];
const SHORT_TYPES=['truefalse','sign','membership'];
/* Um passo é «prosa» (texto corrido) se tiver palavras fora de comandos TeX. */
function isProse(s){const t=String(s).replace(/\\text\{[^}]*\}/g,'').replace(/\\[a-zA-Z]+/g,'');return /[A-Za-zÀ-ÿ]{4,}/.test(t)&&!/\\text\{/.test(String(s))}
function stepHtml(s){return isProse(s)?`<div class="ws-step-text">${esc(s)}</div>`:`<div class="ws-step-math">\\[${esc(s)}\\]</div>`}

function init(cfg){
 const mode=$('#worksheetMode');if(!mode)return;
 const free=$('#freeMode'),test=$('#testMode'),bFree=$('#freeModeBtn'),bSheet=$('#worksheetModeBtn'),bTest=$('#testModeBtn');
 mode.innerHTML=`<section class="ws-card ws-builder"><h2>Criar ficha de trabalho</h2><p>Define a composição da ficha. Os exercícios usam os mesmos geradores do treino livre e do modo teste.</p>
<div class="ws-grid"><label>Ano<select id="wsYear">${cfg.anos.map(a=>`<option value="${a.v}">${a.l}</option>`).join('')}</select></label><label>Grau de dificuldade<select id="wsLevel"><option value="1">Principiante</option><option value="2">Intermédio</option><option value="3">Especialista</option></select></label><label>Organização<select id="wsOrder"><option value="grouped">Agrupar por tipo</option><option value="mixed">Misturar exercícios</option></select></label></div>
<h3>Número de questões por tipo</h3><div id="wsQuantities"></div><div class="ws-total"><span id="wsWarning"></span><strong>Total: <b id="wsTotal">0</b> questões</strong></div><button id="wsGenerate" class="primary">Gerar ficha</button></section>
<section id="wsPreview" class="ws-card hidden-mode"><div class="ws-toolbar"><button id="wsBack">Alterar configuração</button><button id="wsRegenerate">Gerar outra ficha</button><button id="wsSolutions">Ver soluções</button><button id="wsPrint" class="primary">Imprimir / Guardar PDF</button></div><article id="wsPaper" class="ws-paper"></article></section>`;
 document.head.insertAdjacentHTML('beforeend',`<style>
.mode-switch{grid-template-columns:repeat(3,1fr)!important}
.ws-card{background:#fff;border:1px solid #d8e2ef;border-radius:16px;padding:18px;margin-bottom:16px;box-shadow:0 3px 14px #17345a0d}
.ws-card h3{margin:20px 0 6px;font-size:1.05rem}.ws-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.ws-grid label{font-weight:750}.ws-grid select{margin-top:5px}
.ws-quantity{display:grid;grid-template-columns:minmax(0,1fr) 124px;align-items:center;gap:12px;padding:9px 0;border-bottom:1px solid #e5ebf3}.ws-quantity small{display:block;color:#59697f;font-weight:400}
.ws-stepper{display:grid;grid-template-columns:34px 48px 34px;gap:3px}.ws-stepper button{padding:6px}.ws-stepper input{text-align:center;padding:6px;width:100%;font:inherit;border:1px solid #b7c5d7;border-radius:10px}
.ws-total{display:flex;justify-content:space-between;gap:15px;margin:16px 0}.ws-total span{color:#a33b32}
.ws-toolbar{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-bottom:16px}
.ws-paper{box-sizing:border-box;width:210mm;max-width:100%;min-height:297mm;margin:0 auto;padding:19mm 19mm 17mm;background:#fff;color:#171717;font-family:Arial,Helvetica,sans-serif;font-size:11pt;line-height:1.5;box-shadow:0 2px 18px #1c29431a;border:1px solid #e3e3e3}
.ws-paper-header{border-bottom:1px solid #333;padding:0 0 8mm;margin:0 0 7mm}.ws-paper-header h1,.ws-paper h1{font-size:15pt;line-height:1.3;margin:0 0 2mm;color:#111}.ws-paper-header p{font-size:10pt;color:#444;margin:0}
.ws-student{display:grid;grid-template-columns:minmax(0,1fr) 34mm 40mm;gap:5mm;margin:0 0 9mm;font-size:10pt}.ws-student span{white-space:normal;overflow-wrap:anywhere;border-bottom:1px solid #555;padding-bottom:1px}
.ws-section{margin:0 0 7mm}.ws-section h2{font-size:11pt;margin:0 0 4mm;line-height:1.4}
.ws-question{display:grid;grid-template-columns:10mm minmax(0,1fr);column-gap:2mm;align-items:start;margin:0 0 5mm;break-inside:avoid;page-break-inside:avoid}
.ws-question.work{min-height:30mm}.ws-prompt{margin:0 0 1mm}.ws-statement{margin:0}.ws-statement mjx-container[display="true"],.ws-solution mjx-container[display="true"]{text-align:left!important;margin:1.5mm 0!important}
.ws-options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1mm 6mm;margin:1mm 0 0}.ws-options.short{display:flex;flex-wrap:wrap;gap:1mm 9mm}.ws-options>div{min-height:1.5em}
.ws-answer-line{margin-top:3mm}.ws-answer-line span{display:inline-block;border-bottom:1px solid #555;min-width:55mm}
.ws-solution{border-top:1px solid #ddd;padding:3mm 0;font-size:10pt;break-inside:avoid;page-break-inside:avoid}.ws-solution .ws-step-text{color:#444;margin:1mm 0}.ws-solution .ws-step-math{margin:0}
.ws-paper-footer{font-size:8pt;color:#666;border-top:1px solid #aaa;margin-top:12mm;padding-top:3mm;text-align:center;break-inside:avoid}
.ws-paper.show-solutions .student-only{display:none}.ws-paper:not(.show-solutions) .solutions-only{display:none}.ws-paper,.ws-paper *{font-weight:400}.ws-paper h1,.ws-paper h2{font-weight:700}
.ws-disabled{opacity:.45}
@media(max-width:740px){.ws-grid,.ws-toolbar{grid-template-columns:1fr 1fr}.ws-quantity{grid-template-columns:minmax(0,1fr) 120px}.ws-paper{width:100%;min-height:0;padding:16px;font-size:10pt}.ws-student{grid-template-columns:1fr;gap:6px}.ws-options{grid-template-columns:1fr}.ws-question{grid-template-columns:8mm minmax(0,1fr)}.ws-answer-line span{min-width:40mm}.ws-paper mjx-container{max-width:100%;overflow-x:auto;overflow-y:hidden}}
@media(max-width:480px){.ws-grid,.ws-toolbar{grid-template-columns:1fr}}
@media print{@page{size:A4;margin:19mm 19mm 20mm}html,body{background:#fff!important}
 body.print-worksheet>*:not(#wsPrintRoot){display:none!important}
 #wsPrintRoot .ws-paper{width:100%!important;max-width:none!important;min-height:0!important;margin:0!important;padding:0!important;border:0!important;box-shadow:none!important}}
</style>`);
 const year=$('#wsYear'),level=$('#wsLevel'),order=$('#wsOrder'),box=$('#wsQuantities'),paper=$('#wsPaper');
 const tipos=()=>typeof cfg.tipos==='function'?cfg.tipos(+year.value):cfg.tipos;
 const entry=+new URLSearchParams(location.search).get('ano');if(cfg.anos.some(a=>a.v===entry))year.value=String(entry);
 const MAX=30,WARN=20;
 function drawQuantities(){box.innerHTML=tipos().map(t=>`<div class="ws-quantity"><span>${esc(t.l)}${t.d?`<small>${esc(t.d)}</small>`:''}</span><div class="ws-stepper"><button type="button" data-step="-1" data-target="wsq_${t.k}" aria-label="Menos">−</button><input id="wsq_${t.k}" type="number" min="0" max="10" value="${t.n??1}" aria-label="${esc(t.l)}"><button type="button" data-step="1" data-target="wsq_${t.k}" aria-label="Mais">+</button></div></div>`).join('');
  box.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{const i=$('#'+b.dataset.target);i.value=Math.max(0,Math.min(10,(+i.value||0)+ +b.dataset.step));updateTotal()});box.querySelectorAll('input').forEach(i=>i.oninput=updateTotal);updateTotal()}
 function counts(){return tipos().map(t=>({t,n:Math.max(0,Math.min(10,Math.floor(+$('#wsq_'+t.k).value||0)))}))}
 function updateTotal(){const total=counts().reduce((s,c)=>s+c.n,0);$('#wsTotal').textContent=total;$('#wsWarning').textContent=total>MAX?`O máximo é ${MAX} questões.`:total>WARN?`Ficha extensa: recomendamos até ${WARN} questões.`:'';$('#wsGenerate').disabled=!total||total>MAX}
 function typeset(){if(window.MathJax?.typesetPromise){try{MathJax.typesetClear?.([paper])}catch{}return MathJax.typesetPromise([paper]).catch(()=>{})}return Promise.resolve()}

 let items=[];
 function make(){
  const y=+year.value,l=+level.value,seen=new Set(),out=[];
  for(const {t,n} of counts()){for(let i=0;i<n;i++){let q=null,tries=0;
   do{q=cfg.gerar(t.k,y,l);tries++}while(q&&seen.has(`${q.prompt}|${q.statement}|${q.answerTex}`)&&tries<40);
   if(!q)continue;seen.add(`${q.prompt}|${q.statement}|${q.answerTex}`);out.push({q,t})}}
  if(order.value==='mixed'){for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}}
  return out;
 }
 function questionHtml(q,n){
  const letter=i=>String.fromCharCode(65+i);
  let st=q.statement?(cfg.statementTex?`\\[${esc(q.statement)}\\]`:cfg.statementEsc?esc(q.statement):q.statement):'',body='';
  if(q.type==='order'){st='';body=`<div class="ws-options short">${q.cards.map((c,i)=>`<div><b>${letter(i)}</b>&nbsp;\\(${dec(c.text)}\\)</div>`).join('')}</div><div class="ws-answer-line">Ordem: <span></span></div>`}
  else if(OPTION_TYPES.includes(q.type)){
   const short=SHORT_TYPES.includes(q.type);
   body=`<div class="ws-options ${short?'short':''}">${q.options.map((o,i)=>`<div>${short?'☐':letter(i)+')'}&nbsp;${optHtml(o.text)}</div>`).join('')}</div>`}
  else body=`<div class="ws-answer-line">Resposta: <span></span></div>`;
  const work=q.type==='numeric'||q.type==='fill'?(st?'':'work'):'';
  return `<div class="ws-question ${work}"><span>${n}.</span><div><p class="ws-prompt">${q.prompt}</p>${st?`<div class="ws-statement">${st}</div>`:''}${body}</div></div>`;
 }
 function solutionHtml(q,n){
  let ans;
  if(q.type==='order'){const idx=q.correctOrder.map(id=>q.cards.findIndex(c=>c.id===id));return `<div class="ws-solution"><div><b>${n}.</b> ${idx.map(i=>String.fromCharCode(65+i)).join(' , ')}</div><div class="ws-step-math">\\[${dec(q.answerTex)}\\]</div>${(Array.isArray(q.steps)?q.steps:[q.steps]).filter(Boolean).filter(x=>x!==q.answerTex).map(stepHtml).join('')}</div>`}
  else ans=optHtml(q.answerTex);
  const steps=(Array.isArray(q.steps)?q.steps:[q.steps]).filter(Boolean);
  return `<div class="ws-solution"><div><b>${n}.</b> ${ans}</div>${steps.map(stepHtml).join('')}</div>`;
 }
 function render(){
  const y=year.options[year.selectedIndex].text,l=levels[+level.value];
  let n=0,html='',sol='',last=null;
  const groups=order.value==='grouped';
  items.forEach(({q,t})=>{n++;if(groups&&last!==t.k){html+=`${last!==null?'</section>':''}<section class="ws-section"><h2>${esc(t.l)}</h2>`;last=t.k}else if(!groups&&last===null){html+='<section class="ws-section">';last='x'}
   html+=questionHtml(q,n);sol+=solutionHtml(q,n)});html+='</section>';
  const credit=`<div class="ws-paper-footer">MathLab 7–9 · ${esc(cfg.titulo)} · Prof. Nuno Araújo · nmiguelaraujo-math.github.io/mathlab-7-9</div>`;
  paper.innerHTML=`<div class="student-only"><div class="ws-paper-header"><h1>Ficha de trabalho — ${esc(cfg.titulo)}</h1><p>${esc(y)} · ${esc(l)} · ${items.length} questões</p></div><div class="ws-student"><span>Nome:</span><span>Turma:</span><span>Data:</span></div>${html}${credit}</div><div class="solutions-only"><h1>Soluções — ${esc(cfg.titulo)}</h1><p>${esc(y)} · ${esc(l)}</p>${sol}${credit}</div>`;
  paper.classList.remove('show-solutions');$('#wsSolutions').textContent='Ver soluções';typeset();
 }
 function generate(){items=make();if(!items.length)return;$('.ws-builder').classList.add('hidden-mode');$('#wsPreview').classList.remove('hidden-mode');render();window.scrollTo({top:0,behavior:'smooth'})}
 $('#wsGenerate').onclick=generate;$('#wsRegenerate').onclick=generate;
 $('#wsBack').onclick=()=>{$('#wsPreview').classList.add('hidden-mode');$('.ws-builder').classList.remove('hidden-mode')};
 $('#wsSolutions').onclick=()=>{const on=paper.classList.toggle('show-solutions');$('#wsSolutions').textContent=on?'Ver ficha':'Ver soluções';typeset()};
 $('#wsPrint').onclick=()=>{const root=document.createElement('div');root.id='wsPrintRoot';root.appendChild(paper.cloneNode(true));document.body.appendChild(root);document.body.classList.add('print-worksheet');const done=()=>{document.body.classList.remove('print-worksheet');root.remove()};window.addEventListener('afterprint',done,{once:true});setTimeout(()=>window.print(),50)};
 year.onchange=drawQuantities;
 function show(which){const s=which==='sheet',t=which==='test';free.classList.toggle('hidden-mode',which!=='free');test.classList.toggle('hidden-mode',!t);mode.classList.toggle('hidden-mode',!s);bFree.classList.toggle('active',which==='free');bSheet.classList.toggle('active',s);bTest.classList.toggle('active',t)}
 /* Os botões de treino e teste do módulo continuam a funcionar; acrescentamos a ficha. */
 bSheet.onclick=()=>show('sheet');bFree.addEventListener('click',()=>show('free'));bTest.addEventListener('click',()=>show('test'));
 drawQuantities();
}
window.MathLabFicha={init,stepHtml,isProse};
})();
