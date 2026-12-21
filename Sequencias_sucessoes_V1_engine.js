(()=>{'use strict';
const G=window.MathLabSequencias;if(!G)return;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=ri(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const LV=['','Principiante','Intermédio','Especialista'];
const TR={terms:'Termos e termo geral',patterns:'Padrões em figuras',problems:'Problemas',concepts:'Conceitos e erros'};
function typeset(){try{window.MathJax?.typesetPromise?.()}catch(e){console.warn(e)}}
const tex=(s,d=false)=>d?'\\['+s+'\\]':'\\('+s+'\\)';
const safe=s=>String(s).replace(/</g,'&lt;');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const state={level:1,training:'terms',mode:'free'};let current=null,helpIndex=0,answerVisible=false,resolutionVisible=false,graphVisible=false;
const mk=(training,level,family)=>{const q=G.generate(training,level,family);q.training=q.training||training;q.level=level;return q};
const key=q=>q.family+'|'+(q.statementTex||q.statementHtml||'')+'|'+q.prompt+(q.figure||'').length;
function mkDistinct(training,level,used,family){let q;for(let i=0;i<80;i++){q=mk(training,level,family);if(!used.has(key(q)))break}used.add(key(q));return q}
const optHtml=(q,o)=>q.mc.html?safe(o):(q.mc.text||q.mc.short)?esc(o):o;
const ansHtml=(q,d)=>q.answerText?`<p>${q.mc&&q.mc.html?safe(q.answerText):esc(q.answerText)}</p>`:tex(q.answer,d);
function statementHTML(q){let h='';if(q.statementTex)h+=tex(q.statementTex,true);if(q.statementHtml)h+=`<p class="verbalStatement">${safe(q.statementHtml)}</p>`;return h}
function mixed(m){if(!/\\text\{[^{}]{14,}\}/.test(m)||/\\begin|\\frac/.test(m))return tex(m,true);const parts=m.split(/\\text\{([^{}]*)\}/);return '<p>'+parts.map((x,i)=>i%2?esc(x):(x.trim()?tex(x):'')).join('')+'</p>'}
function stepsHTML(steps){return steps.map((s,i)=>`<div class="step"><b class="stepTitle">${i+1}. ${esc(s.t)}</b>${(s.m||[]).map(mixed).join('')}${s.text?`<p>${safe(s.text)}</p>`:''}</div>`).join('')}
function setMode(mode){state.mode=mode;$$('[data-mode]').forEach(b=>b.classList.toggle('active',b.dataset.mode===mode));['free','sheet','test'].forEach(m=>$('#'+m+'Panel').classList.toggle('hidden',m!==mode));if(mode==='sheet')renderSheetConfig();if(mode==='test')renderTestConfig()}
/* ───── treino livre ───── */
function render(){current=mk(state.training,state.level);helpIndex=0;answerVisible=resolutionVisible=graphVisible=false;updateReveal();
  $('#exercise').classList.remove('hidden');$('#reveal').innerHTML='';
  $('#badges').innerHTML=`<span>7.º ano</span><span>${TR[state.training]}</span><span>${LV[state.level]}</span>${current.familyLabel?`<span>${esc(current.familyLabel)}</span>`:''}`;
  $('#prompt').innerHTML=safe(current.prompt);$('#statement').innerHTML=statementHTML(current);$('#figure').innerHTML=current.figure||'';
  $('#graphBtn').style.display=current.solutionFigure?'':'none';
  renderAnswerArea();typeset()}
function updateReveal(){$('#answer').textContent=answerVisible?'Ocultar resposta':'Ver resposta';$('#solution').textContent=resolutionVisible?'Ocultar resolução':'Ver resolução';$('#graphBtn').textContent=graphVisible?'Ocultar figura':'Ver figura'}
function renderAnswerArea(){const q=current,A=$('#answerArea');let h='';
  if(q.inputKind==='pair')h=`<h3>A tua resposta</h3><div class="pairInputs"><label>x = <input id="inX" inputmode="numeric" autocomplete="off" aria-label="valor de x"></label><label>y = <input id="inY" inputmode="numeric" autocomplete="off" aria-label="valor de y"></label><button class="check" id="checkBtn">Verificar</button></div><div id="fb"></div>`;
  else if(q.inputKind==='number')h=`<h3>A tua resposta</h3><div class="pairInputs"><input class="numInput" id="inN" inputmode="decimal" autocomplete="off" aria-label="resposta numérica" placeholder="número"><span>${esc(q.unit||'')}</span><button class="check" id="checkBtn">Verificar</button></div><div id="fb"></div>`;
  else h=`<h3>Escolhe a resposta</h3><div class="optList ${(q.mc.short?'':(q.mc.text||q.mc.small)?'one':'')}">${q.mc.options.map((o,j)=>`<button class="optBtn" data-opt="${j}"><span class="optionLetter">${'ABCD'[j]}</span><span>${optHtml(q,o)}</span></button>`).join('')}</div><div id="fb"></div>`;
  A.innerHTML=h;
  const num=v=>{v=String(v).trim().replace(',','.').replace('−','-');return v===''||isNaN(+v)?null:+v};
  if(q.inputKind==='pair'){$('#checkBtn').onclick=()=>{const x=num($('#inX').value),y=num($('#inY').value),fb=$('#fb');
    if(x===null||y===null){fb.className='feedback info';fb.textContent='Escreve os valores de x e de y.';return}
    const ok=x===q.solution.x&&y===q.solution.y;
    if(ok){fb.className='feedback good';fb.innerHTML='Correto! O par '+tex(`(${x},\\,${y})`)+' verifica as duas equações.'}
    else{const E=q.sys.eqs,r=E.map(e=>e.a*x+e.b*y===e.c);fb.className='feedback bad';
      fb.textContent=r[0]&&!r[1]?'Ainda não: o teu par verifica a 1.ª equação, mas não a 2.ª.':!r[0]&&r[1]?'Ainda não: o teu par verifica a 2.ª equação, mas não a 1.ª.':'Ainda não: o teu par não verifica nenhuma das equações. Substitui x e y nas equações para testar.';}
    typeset()}}
  else if(q.inputKind==='number'){$('#checkBtn').onclick=()=>{const v=num($('#inN').value),fb=$('#fb');
    if(v===null){fb.className='feedback info';fb.textContent='Escreve um número.';return}
    if(Math.abs(v-q.expected)<1e-9){fb.className='feedback good';fb.textContent='Correto!'}else{fb.className='feedback bad';fb.textContent='Ainda não. Confirma o sistema que escreveste e se respondeste ao que é pedido.'}}}
  else $$('#answerArea [data-opt]').forEach(b=>b.onclick=()=>{const j=+b.dataset.opt,ok=j===q.mc.correct;$$('#answerArea [data-opt]').forEach(x=>x.disabled=true);b.classList.add(ok?'good':'bad');if(!ok)$$('#answerArea [data-opt]')[q.mc.correct].classList.add('good');
    const fb=$('#fb');fb.className='feedback '+(ok?'good':'bad');fb.textContent=ok?'Correto!':'Não é esta. A opção certa está assinalada — vê a resolução para perceber porquê.'});
}
function showAnswer(){answerVisible=!answerVisible;resolutionVisible=graphVisible=false;updateReveal();$('#reveal').innerHTML=answerVisible?`<div class="reveal"><div>Resposta</div><div>${ansHtml(current,true)}</div></div>`:'';if(answerVisible)typeset()}
function showHelp(){answerVisible=resolutionVisible=graphVisible=false;const hs=current.helps.length?current.helps:['Lê o enunciado com atenção.'];const h=hs[Math.min(helpIndex,hs.length-1)];helpIndex++;updateReveal();$('#reveal').innerHTML=`<div class="reveal"><div>Ajuda ${Math.min(helpIndex,hs.length)}/${hs.length}</div><div>${h}</div></div>`;typeset()}
function showSolution(){resolutionVisible=!resolutionVisible;answerVisible=graphVisible=false;updateReveal();if(!resolutionVisible){$('#reveal').innerHTML='';return}
  $('#reveal').innerHTML=`<div class="reveal"><div>Resolução</div>${stepsHTML(current.steps)}${current.solutionFigure?`<div class="sysFigure">${current.solutionFigure}</div>`:''}</div>`;typeset()}
function showGraph(){graphVisible=!graphVisible;answerVisible=resolutionVisible=false;updateReveal();$('#reveal').innerHTML=graphVisible?`<div class="reveal"><div>Figura de apoio</div><div class="sysFigure">${current.solutionFigure}</div></div>`:''}
$$('[data-group]').forEach(b=>b.onclick=()=>{const g=b.dataset.group;state[g]=g==='level'?+b.dataset.value:b.dataset.value;$$(`[data-group="${g}"]`).forEach(x=>x.classList.toggle('active',x===b))});
$$('[data-mode]').forEach(b=>b.onclick=()=>setMode(b.dataset.mode));
$('#new').onclick=$('#another').onclick=()=>{render();$('#lab').classList.remove('hidden')};$('#help').onclick=showHelp;$('#answer').onclick=showAnswer;$('#solution').onclick=showSolution;$('#graphBtn').onclick=showGraph;
/* ───── laboratório ───── */
const lab={a:3,b:2,n:8};
function labBuild(){$('#labR').innerHTML=`<div class="labRow"><label for="lab_a">r</label><input type="range" id="lab_a" min="-6" max="8" step="1" value="${lab.a}"><output id="out_lab_a">${lab.a}</output></div><div class="labRow"><label for="lab_b">b</label><input type="range" id="lab_b" min="-10" max="20" step="1" value="${lab.b}"><output id="out_lab_b">${lab.b}</output></div>`;
 $('#labS').innerHTML=`<div class="labRow"><label for="lab_n">n</label><input type="range" id="lab_n" min="4" max="12" step="1" value="${lab.n}"><output id="out_lab_n">${lab.n}</output></div>`;
 [['a','lab_a'],['b','lab_b'],['n','lab_n']].forEach(([k,id])=>{$('#'+id).oninput=ev=>{lab[k]=+ev.target.value;$('#out_'+id).textContent=lab[k];labUpdate()}})}
function labPlot(a,b,N){const W=360,H=240,L=34,Bm=26,T=12,R=12,vals=Array.from({length:N},(_,i)=>a*(i+1)+b);let mn=Math.min(0,...vals),mx=Math.max(0,...vals);if(mx===mn)mx=mn+1;const pad=(mx-mn)*.1;mn-=pad;mx+=pad;
 const X=n=>L+(n-0.5)/(N)*(W-L-R),Y=v=>T+(1-(v-mn)/(mx-mn))*(H-T-Bm);
 let s=`<svg class="sysGraph" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pontos (n, a_n)"><line x1="${L}" y1="${Y(0)}" x2="${W-R}" y2="${Y(0)}" stroke="#8a97ab"/><line x1="${L}" y1="${T}" x2="${L}" y2="${H-Bm}" stroke="#8a97ab"/>`;
 const step=Math.max(1,Math.ceil(N/8));for(let n=1;n<=N;n+=step)s+=`<text x="${X(n)}" y="${H-8}" text-anchor="middle" font-size="11" font-family="Arial" fill="#4a5a70">${n}</text>`;
 const nt=4;for(let i=0;i<=nt;i++){const v=Math.round(mn+(mx-mn)*i/nt);s+=`<text x="${L-5}" y="${Y(v)+4}" text-anchor="end" font-size="11" font-family="Arial" fill="#4a5a70">${v}</text><line x1="${L}" y1="${Y(v)}" x2="${W-R}" y2="${Y(v)}" stroke="#eef2fa"/>`}
 s+=`<line x1="${X(1)}" y1="${Y(vals[0])}" x2="${X(N)}" y2="${Y(vals[N-1])}" stroke="#b9c8f5" stroke-dasharray="4 3"/>`;
 vals.forEach((v,i)=>{s+=`<circle cx="${X(i+1)}" cy="${Y(v)}" r="4.5" fill="#315ee7"/>`});return s+'</svg>'}
function labUpdate(){const a=lab.a,b=lab.b,N=lab.n,vals=Array.from({length:N},(_,i)=>a*(i+1)+b);
 $('#labGraph').innerHTML=labPlot(a,b,N);
 const mono=a>0?'crescente (razão positiva)':a<0?'decrescente (razão negativa)':'constante (razão nula)';
 $('#labOut').innerHTML=tex(G.gen(a,b),true)+tex(vals.join(',\\ ')+',\\ \\ldots',true)+`<div>Razão: <b>${a}</b> · 1.º termo: <b>${vals[0]}</b> · a sucessão é <b>${mono}</b>.</div>`;typeset()}
labBuild();labUpdate();
/* ───── modo teste ───── */
const testState={items:[],answers:[],index:0,review:false},testConfig={level:2,types:['terms','patterns','problems','concepts']};
function renderTestConfig(){
 $('#testBody').innerHTML=`<div class="testConfig"><h2>Configurar modo teste</h2><p>Escolhe a dificuldade e os conteúdos. O teste terá 10 questões.</p><div class="testConfigGrid"><label>Dificuldade<select id="testLevel"><option value="1">Principiante</option><option value="2">Intermédio</option><option value="3">Especialista</option></select></label></div><h3>Tipos de questões</h3><div class="testCheckGrid">${Object.entries(TR).map(([k,l])=>`<label><input type="checkbox" data-test-type="${k}"> ${l}</label>`).join('')}</div><p id="testConfigWarning" class="testConfigWarning" aria-live="polite"></p><button id="beginTest" class="primary testStart">Começar teste de 10 questões</button></div>`;
 $('#testLevel').value=String(testConfig.level);
 $$('[data-test-type]').forEach(x=>{x.checked=testConfig.types.includes(x.dataset.testType);x.onchange=()=>{testConfig.types=$$('[data-test-type]:checked').map(y=>y.dataset.testType)}});
 $('#testLevel').onchange=e=>testConfig.level=+e.target.value;
 $('#beginTest').onclick=()=>{if(!testConfig.types.length){$('#testConfigWarning').textContent='Seleciona pelo menos um tipo de questões.';return}startTest()}}
function startTest(){const used=new Set(),modes=['mc','tf','mc','fill','mc','tf','mc','fill','mc','mc'];
 testState.items=Array.from({length:10},(_,i)=>{const q=mkDistinct(testConfig.types[i%testConfig.types.length],testConfig.level,used);let f=modes[i];if(f==='fill'&&!q.fill)f='mc';if(f==='tf'&&!q.tf)f='mc';q.testFormat=f;if(f==='mc')q.mcOrder=shuffle(q.mc.options.map((_,j)=>j));return q});
 testState.answers=Array(10).fill(null);testState.index=0;testState.review=false;showTest()}
const promptOf=q=>q.testFormat==='tf'?q.tf.prompt:q.testFormat==='fill'?q.fill.prompt:q.prompt;
function stmtOf(q){let h=statementHTML(q);if(q.testFormat==='tf'&&q.tf.static)h=`<p class="verbalStatement">${safe(q.tf.statement)}</p>`;return h+(q.figure?`<div class="sysFigure">${q.figure}</div>`:'')}
function isStaticTF(q){return q.testFormat==='tf'&&q.tf.static}
function stmtFor(q){if(isStaticTF(q))return `<p class="verbalStatement">${safe(q.tf.statement)}</p>`;return stmtOf(q)}
const num=v=>{v=String(v).trim().replace(',','.').replace('−','-');return v===''||isNaN(+v)?null:+v};
function correctTest(q,a){if(a===null||a==='')return false;if(q.testFormat==='mc')return q.mcOrder[+a]===q.mc.correct;if(q.testFormat==='tf')return (a==='V')===q.tf.truth;const v=num(a);return v!==null&&Math.abs(v-q.fill.expected)<1e-9}
function correctLabel(q){if(q.testFormat==='tf')return q.tf.truth?'Verdadeira':'Falsa';if(q.testFormat==='fill')return String(q.fill.expected);return optHtml(q,q.mc.options[q.mc.correct])}
function answerLabel(q,a){if(a===null||a==='')return 'Sem resposta';if(q.testFormat==='mc')return optHtml(q,q.mc.options[q.mcOrder[+a]]);if(q.testFormat==='tf')return a==='V'?'Verdadeira':'Falsa';return esc(a)}
function showTest(){const i=testState.index,q=testState.items[i];if(testState.review){renderTestReview();return}if(!q)return;let input='';
 if(q.testFormat==='mc')input=`<div class="testOptions">${q.mcOrder.map((oi,j)=>`<button class="test-option ${testState.answers[i]===String(j)?'selected':''}" data-choice="${j}"><span class="optionLetter">${'ABCD'[j]}</span><span>${optHtml(q,q.mc.options[oi])}</span></button>`).join('')}</div>`;
 else if(q.testFormat==='tf')input=`<div class="testOptions testTF">${[['V','Verdadeira'],['F','Falsa']].map(([v,l])=>`<button class="test-option ${testState.answers[i]===v?'selected':''}" data-value="${v}">${l}</button>`).join('')}</div>`;
 else input=`<div class="testFillWrap"><input id="testFill" aria-label="Resposta numérica" inputmode="decimal" autocomplete="off" placeholder="Escreve o número" value="${esc(testState.answers[i]||'')}"><p>Podes usar vírgula ou ponto.</p></div>`;
 $('#testBody').innerHTML=`<div class="testHeading"><span class="testBadge">7.º ano · ${LV[q.level]} · ${TR[q.training]}</span><strong>Questão ${i+1} de ${testState.items.length}</strong></div><div class="progress"><i style="width:${(i+1)/testState.items.length*100}%"></i></div><div class="testQuestion"><p>${safe(promptOf(q))}</p><div class="math testStatement">${stmtFor(q)}</div>${input}</div><div class="numberNav">${testState.items.map((_,j)=>`<button data-goto="${j}" class="${j===i?'active':''} ${testState.answers[j]!==null&&testState.answers[j]!==''?'answered':''}" aria-label="Questão ${j+1}">${j+1}</button>`).join('')}</div><div class="testNav"><button id="prevTest" ${i===0?'disabled':''}>Anterior</button><button id="nextTest" ${i===testState.items.length-1?'disabled':''}>Seguinte</button><button id="finishTestBtn">Terminar teste</button></div>`;
 $$('[data-goto]').forEach(b=>b.onclick=()=>{testState.index=+b.dataset.goto;showTest()});
 $$('[data-choice]').forEach(b=>b.onclick=()=>{testState.answers[i]=b.dataset.choice;showTest()});
 $$('#testBody [data-value]').forEach(b=>b.onclick=()=>{testState.answers[i]=b.dataset.value;showTest()});
 const f=$('#testFill');if(f)f.oninput=()=>{testState.answers[i]=f.value;$$('[data-goto]')[i].classList.toggle('answered',!!f.value)};
 $('#prevTest').onclick=()=>{testState.index=Math.max(0,i-1);showTest()};$('#nextTest').onclick=()=>{testState.index=Math.min(testState.items.length-1,i+1);showTest()};$('#finishTestBtn').onclick=finishTest;typeset()}
function finishTest(){testState.review=true;const score=testState.items.reduce((s,q,i)=>s+(correctTest(q,testState.answers[i])?1:0),0),empty=testState.answers.filter(a=>a===null||a==='').length;
 $('#testBody').innerHTML=`<div class="testResult"><h2>Resultado do teste</h2><div class="testScore">${score}/${testState.items.length}</div><p>${score===testState.items.length?'Excelente! Respondeste corretamente a todas as questões.':'Revê os procedimentos e treina os erros identificados.'}</p>${empty?`<p class="unansweredNote">${empty} questões sem resposta.</p>`:''}<div class="testNav"><button id="reviewBtn">Rever respostas</button><button id="errorsBtn">Treinar os meus erros</button><button id="restartBtn">Novo teste</button></div></div>`;
 $('#reviewBtn').onclick=renderTestReview;
 $('#errorsBtn').onclick=()=>{const wrong=testState.items.filter((q,i)=>!correctTest(q,testState.answers[i]));if(!wrong.length){$('#testBody').insertAdjacentHTML('beforeend','<p>Não há respostas erradas para treinar.</p>');return}
  testState.items=wrong.map(q=>{const n=mk(q.training,q.level,q.family&&q.family.startsWith('solve-')?q.family.slice(6):undefined);n.testFormat=q.testFormat==='fill'&&!n.fill?'mc':q.testFormat==='tf'&&!n.tf?'mc':q.testFormat;if(n.testFormat==='mc')n.mcOrder=shuffle(n.mc.options.map((_,j)=>j));return n});
  testState.answers=Array(wrong.length).fill(null);testState.index=0;testState.review=false;showTest()};
 $('#restartBtn').onclick=renderTestConfig;typeset()}
function renderTestReview(){let h='<h2 class="reviewTitle">Revisão das respostas</h2>';testState.items.forEach((q,i)=>{const sel=testState.answers[i],ok=correctTest(q,sel);
 h+=`<article class="reviewItem ${ok?'isCorrect':'isWrong'}"><h3>Questão ${i+1} · ${esc(q.familyLabel||TR[q.training])}</h3><p>${safe(promptOf(q))}</p><div class="reviewStatement">${stmtFor(q)}</div><div class="studentAnswer"><strong>A tua resposta:</strong> ${answerLabel(q,sel)}</div>${!ok?'<p class="reviewHint">Confirma os cálculos e os procedimentos utilizados.</p>':''}<div class="correctAnswer"><strong>Resposta correta:</strong> ${correctLabel(q)}</div><div class="reviewSteps">${stepsHTML(q.steps)}${q.solutionFigure?`<div class="sysFigure">${q.solutionFigure}</div>`:''}</div></article>`});
 h+='<button id="backResult" class="backResult">Voltar ao resultado</button>';$('#testBody').innerHTML=h;$('#backResult').onclick=finishTest;typeset()}
/* ───── criar ficha ───── */
const sheetTopics=[
 {id:'terms',name:'Termos e termo geral',description:'Calcular termos, descobrir o termo geral, ordem de um termo e verificar se um número é termo.',items:[['term','Calcular um termo (termo geral dado)'],['gen','Determinar o termo geral'],['next','Continuar a sucessão'],['pos','Ordem de um termo'],['is','Será termo da sucessão?']]},
 {id:'patterns',name:'Padrões em figuras',description:'Contar, generalizar e prever figuras de uma sequência.',items:[['patgen','Termo geral de um padrão'],['patval','Valor ou ordem de uma figura']]},
 {id:'problems',name:'Problemas',description:'Poupanças, filas, crescimento, temperaturas e preços.',items:[['problems','Problemas contextualizados']]},
 {id:'concepts',name:'Conceitos e erros',description:'Verdadeiro ou falso, crescente/decrescente e análise de erros.',items:[['concepts','Verdadeiro ou falso'],['mono','Crescente ou decrescente'],['errors','Análise de erros']]}];
const sheetDefaults={};sheetTopics.forEach(g=>g.items.forEach(([id])=>sheetDefaults[id]=0));
const activeGroups=new Set(['terms','patterns','problems','concepts']);let sheetItems=[],sheetSolutions=false;
function renderSheetConfig(){$('#sheetPreview').classList.add('hidden');$('#sheetSettings').classList.remove('hidden');
 const cards=$('#sheetTypeCards');cards.innerHTML=sheetTopics.map(g=>`<label class="sheetTypeCard ${activeGroups.has(g.id)?'selected':''}"><input type="checkbox" data-sheet-group="${g.id}" ${activeGroups.has(g.id)?'checked':''}><span><strong>${g.name}</strong><small>${g.description}</small></span></label>`).join('');
 cards.querySelectorAll('[data-sheet-group]').forEach(el=>el.onchange=()=>{el.checked?activeGroups.add(el.dataset.sheetGroup):activeGroups.delete(el.dataset.sheetGroup);renderSheetConfig()});
 const wrap=$('#sheetTopicControls');wrap.innerHTML=sheetTopics.filter(g=>activeGroups.has(g.id)).map(g=>`<div class="topicGroup"><h4>${g.name}</h4>${g.items.map(([id,l])=>`<div class="topicLine"><span>${l}</span><div class="stepper"><button type="button" data-step="${id}" data-delta="-1" aria-label="Diminuir ${l}">−</button><output id="count-${id}">${sheetDefaults[id]}</output><button type="button" data-step="${id}" data-delta="1" aria-label="Aumentar ${l}">+</button></div></div>`).join('')}</div>`).join('');
 wrap.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{const id=b.dataset.step,o=$('#count-'+id);sheetDefaults[id]=Math.max(0,Math.min(40,+o.textContent+(+b.dataset.delta)));o.textContent=sheetDefaults[id];updateTotal()});updateTotal()}
function updateTotal(){$('#sheetTotal').textContent=sheetTopics.filter(g=>activeGroups.has(g.id)).flatMap(g=>g.items).reduce((s,[id])=>s+sheetDefaults[id],0)}
function generateSheet(){const lev=+$('#sheetLevel').value,entries=sheetTopics.filter(g=>activeGroups.has(g.id)).flatMap(g=>g.items.map(([id,l])=>({id,l,g:g.name,t:g.id})));
 if(!entries.some(e=>sheetDefaults[e.id])){alert('Seleciona pelo menos um exercício.');return}
 const used=new Set();sheetItems=[];
 for(const e of entries)for(let i=0;i<sheetDefaults[e.id];i++){const q=mkDistinct(e.t,lev,used,e.id);sheetItems.push({...q,sheetGroup:e.g})}
 if($('#sheetOrganization').value==='mix')for(let i=sheetItems.length-1;i>0;i--){const j=ri(0,i);[sheetItems[i],sheetItems[j]]=[sheetItems[j],sheetItems[i]]}
 sheetSolutions=false;$('#sheetSettings').classList.add('hidden');$('#sheetPreview').classList.remove('hidden');renderSheet()}
function renderSheet(){const grouped=$('#sheetOrganization').value==='group';let last='';
 let h=`<div class="paperHeader"><div class="paperBrand">MathLab 7–9 · Matemática · 7.º ano</div><h2>Ficha de trabalho — Sequências e sucessões</h2><p>7.º ano · ${LV[+$('#sheetLevel').value]}</p><div class="studentLine">Nome: ___________________________ Turma: ______ Data: ____ / ____ / ______</div></div>`;
 sheetItems.forEach((q,i)=>{if(grouped&&q.sheetGroup!==last){h+=`<h3>${q.sheetGroup}</h3>`;last=q.sheetGroup}
  const opts=q.inputKind==='choice'&&q.mc?`<div class="paperOptions">${q.mc.options.map((o,j)=>`<div>${'ABCD'[j]}) ${optHtml(q,o)}</div>`).join('')}</div>`:'';
  h+=`<article class="paperExercise"><div>${i+1}. ${safe(q.prompt)}</div><div class="paperMath">${statementHTML(q)}${q.figure?`<div class="sysFigure">${q.figure}</div>`:''}</div>${opts}${sheetSolutions?`<div class="paperSteps">${stepsHTML(q.steps)}${q.solutionFigure&&!q.figure?`<div class="sysFigure">${q.solutionFigure}</div>`:''}<p><strong>Resposta:</strong> ${ansHtml(q,false)}</p></div>`:'<div class="answerSpace"></div>'}</article>`});
 h+='<div class="paperFooter">© 2026 — Nuno Araújo · MathLab 7–9</div>';$('#paper').innerHTML=h;$('#toggleSolutions').textContent=sheetSolutions?'Ocultar soluções':'Ver soluções';typeset()}
$('#makeSheet').onclick=generateSheet;$('#changeSheet').onclick=renderSheetConfig;$('#newSheet').onclick=generateSheet;$('#toggleSolutions').onclick=()=>{sheetSolutions=!sheetSolutions;renderSheet()};$('#printSheet').onclick=()=>window.print();
$('#sheetLevel').onchange=()=>{};
window.__seqTest={mk,state};
setMode('free');labUpdate();
})();
