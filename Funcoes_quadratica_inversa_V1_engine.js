(()=>{'use strict';
const G=window.MathLabFuncoes9;if(!G)return;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=ri(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const LV=['','Principiante','Intermédio','Especialista'];
const TR={quad:'Função quadrática',inv:'Proporcionalidade inversa',graph:'Gráficos e conceitos',problems:'Problemas'};
function typeset(){try{window.MathJax?.typesetPromise?.()}catch(e){console.warn(e)}}
const tex=(s,d=false)=>d?'\\['+s+'\\]':'\\('+s+'\\)';
const safe=s=>String(s).replace(/</g,'&lt;');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const state={level:1,training:'quad',mode:'free'};let current=null,helpIndex=0,answerVisible=false,resolutionVisible=false,graphVisible=false;
const mk=(training,level,family)=>{const q=G.generate(training,level,family);q.training=q.training||training;q.level=level;return q};
const key=q=>q.family+'|'+(q.statementTex||q.statementHtml||'')+'|'+q.prompt+(q.figure||'').length;
function mkDistinct(training,level,used,family){let q;for(let i=0;i<80;i++){q=mk(training,level,family);if(!used.has(key(q)))break}used.add(key(q));return q}
const optHtml=(q,o)=>q.mc.html?safe(o):(q.mc.text||q.mc.short)?esc(o):o;
const ansHtml=(q,d)=>q.answerText?`<p>${q.mc&&q.mc.html?safe(q.answerText):esc(q.answerText)}</p>`:tex(q.answer,d);
function statementHTML(q){let h='';if(q.statementTex)h+=tex(q.statementTex,true);if(q.statementHtml)h+=`<p class="verbalStatement">${safe(q.statementHtml)}</p>`;return h}
function mixed(m){if(!/\\text\{[^{}]{14,}\}/.test(m)||/\\begin/.test(m))return tex(m,true);const parts=m.split(/\\text\{([^{}]*)\}/);return '<p>'+parts.map((x,i)=>i%2?esc(x):(x.trim()?tex(x):'')).join('')+'</p>'}
function stepsHTML(steps){return steps.map((s,i)=>`<div class="step"><b class="stepTitle">${i+1}. ${esc(s.t)}</b>${(s.m||[]).map(mixed).join('')}${s.text?`<p>${safe(s.text)}</p>`:''}</div>`).join('')}
function setMode(mode){state.mode=mode;$$('[data-mode]').forEach(b=>b.classList.toggle('active',b.dataset.mode===mode));['free','sheet','test'].forEach(m=>$('#'+m+'Panel').classList.toggle('hidden',m!==mode));if(mode==='sheet')renderSheetConfig();if(mode==='test')renderTestConfig()}
/* ───── treino livre ───── */
function render(){current=mk(state.training,state.level);helpIndex=0;answerVisible=resolutionVisible=graphVisible=false;updateReveal();
  $('#exercise').classList.remove('hidden');$('#reveal').innerHTML='';
  $('#badges').innerHTML=`<span>9.º ano</span><span>${TR[state.training]}</span><span>${LV[state.level]}</span>${current.familyLabel?`<span>${esc(current.familyLabel)}</span>`:''}`;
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
function showGraph(){graphVisible=!graphVisible;answerVisible=resolutionVisible=false;updateReveal();$('#reveal').innerHTML=graphVisible?`<div class="reveal"><div>Figura de apoio</div><div class="sysFigure">${current.solutionFigure}</div>${current.training==='calc'?'<p>A área do quadrado construído sobre a hipotenusa é igual à soma das áreas dos quadrados construídos sobre os catetos.</p>':''}</div>`:''}
$$('[data-group]').forEach(b=>b.onclick=()=>{const g=b.dataset.group;state[g]=g==='level'?+b.dataset.value:b.dataset.value;$$(`[data-group="${g}"]`).forEach(x=>x.classList.toggle('active',x===b))});
$$('[data-mode]').forEach(b=>b.onclick=()=>setMode(b.dataset.mode));
$('#new').onclick=$('#another').onclick=()=>{render();$('#lab').classList.remove('hidden')};$('#help').onclick=showHelp;$('#answer').onclick=showAnswer;$('#solution').onclick=showSolution;$('#graphBtn').onclick=showGraph;
/* ───── laboratório ───── */
const lab={mode:'q',a:1,k:6,x:2};
function labBuild(){const m=lab.mode;$('#labR').innerHTML=`<div class="labRow" style="grid-template-columns:1fr"><select id="labMode" aria-label="Tipo de função"><option value="q" ${m==='q'?'selected':''}>Função quadrática f(x) = a x²</option><option value="i" ${m==='i'?'selected':''}>Proporcionalidade inversa g(x) = k / x</option></select></div>`+
 (m==='q'?`<div class="labRow"><label for="lab_a">a</label><input type="range" id="lab_a" min="-5" max="5" step="0.5" value="${lab.a}"><output id="out_lab_a">${lab.a}</output></div>`:`<div class="labRow"><label for="lab_k">k</label><input type="range" id="lab_k" min="-12" max="12" step="1" value="${lab.k}"><output id="out_lab_k">${lab.k}</output></div>`);
 $('#labS').innerHTML=`<div class="labRow"><label for="lab_x">x</label><input type="range" id="lab_x" min="-6" max="6" step="1" value="${lab.x}"><output id="out_lab_x">${lab.x}</output></div>`;
 $('#labMode').onchange=ev=>{lab.mode=ev.target.value;if(lab.mode==='q'&&lab.a===0)lab.a=1;if(lab.mode==='i'&&lab.k===0)lab.k=6;labBuild();labUpdate()};
 const sl=(id,key)=>{const el=$('#'+id);if(el)el.oninput=ev=>{lab[key]=+ev.target.value;$('#out_'+id).textContent=String(lab[key]).replace('.',',');labUpdate()}};sl('lab_a','a');sl('lab_k','k');sl('lab_x','x')}
function labUpdate(){const F=window.MathLabFuncoes9,x=lab.x;let h;
 if(lab.mode==='q'){let a=lab.a;if(a===0){$('#labGraph').innerHTML='';$('#labOut').innerHTML='<div>Para \\(a=0\\) a função é constante: não é quadrática. Escolhe \\(a\\neq0\\).</div>';typeset();return}
  const y=F.rd(a*x*x),w={xmin:-6,xmax:6,ymin:-12,ymax:12};
  $('#labGraph').innerHTML=F.plot({...w,curves:[{f:t=>a*t*t,label:'f',lx:3.2}],points:[{x:x,y:y,label:`(${F.tx(x).replace('{,}',',')}; ${F.tx(y).replace('{,}',',')})`,anchor:x<0?'end':'start',dx:x<0?-8:8}].filter(p=>Math.abs(p.y)<=12),size:340});
  h=tex(`${F.quadTex(a)}`,true)+tex(`f(${F.tx(x)})=${F.aMul(a)}${x<0?'('+x+')':x}^2=${F.tx(y)}`,true)+`<div><b>Concavidade:</b> voltada para ${a>0?'cima':'baixo'} · <b>${a>0?'Mínimo':'Máximo'}:</b> 0 · <b>Vértice:</b> (0, 0) · <b>Eixo de simetria:</b> x = 0</div><div>${Math.abs(a)>1?'|a| > 1: parábola mais fechada.':Math.abs(a)<1?'|a| < 1: parábola mais aberta.':''}</div>`}
 else{const k=lab.k;if(k===0){$('#labGraph').innerHTML='';$('#labOut').innerHTML='<div>Com \\(k=0\\) a função seria constante. Escolhe \\(k\\neq0\\).</div>';typeset();return}
  const w={xmin:-8,xmax:8,ymin:-8,ymax:8};
  if(x===0){h=tex(F.invTex(k),true)+'<div>A função não está definida em \\(x=0\\): não se pode dividir por zero.</div>';$('#labGraph').innerHTML=F.plot({...w,curves:[{f:t=>k/t,hyper:true,label:'g',lx:k>0?6.5:-3}],size:340})}
  else{const y=F.rd(k/x);$('#labGraph').innerHTML=F.plot({...w,curves:[{f:t=>k/t,hyper:true,label:'g',lx:k>0?6.5:-3}],points:Math.abs(y)<=8?[{x,y,label:`(${F.tx(x)}; ${F.tx(y).replace('{,}',',')})`.replace('{,}',','),anchor:x<0?'end':'start',dx:x<0?-8:8,dy:y<0?16:-8}]:[],size:340});
   h=tex(F.invTex(k),true)+tex(`g(${F.tx(x)})=\\frac{${F.tx(k)}}{${x<0?'('+x+')':x}}=${F.tx(y)}`,true)+`<div><b>Produto x × y = k:</b> ${x} × ${String(y).replace('.',',')} = ${k}</div><div><b>Quadrantes:</b> ${k>0?'1.º e 3.º':'2.º e 4.º'}</div>`}}
 $('#labOut').innerHTML=h;typeset()}
labBuild();
/* ───── modo teste ───── */
const testState={items:[],answers:[],index:0,review:false},testConfig={level:2,types:['quad','inv','graph','problems']};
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
 $('#testBody').innerHTML=`<div class="testHeading"><span class="testBadge">9.º ano · ${LV[q.level]} · ${TR[q.training]}</span><strong>Questão ${i+1} de ${testState.items.length}</strong></div><div class="progress"><i style="width:${(i+1)/testState.items.length*100}%"></i></div><div class="testQuestion"><p>${safe(promptOf(q))}</p><div class="math testStatement">${stmtFor(q)}</div>${input}</div><div class="numberNav">${testState.items.map((_,j)=>`<button data-goto="${j}" class="${j===i?'active':''} ${testState.answers[j]!==null&&testState.answers[j]!==''?'answered':''}" aria-label="Questão ${j+1}">${j+1}</button>`).join('')}</div><div class="testNav"><button id="prevTest" ${i===0?'disabled':''}>Anterior</button><button id="nextTest" ${i===testState.items.length-1?'disabled':''}>Seguinte</button><button id="finishTestBtn">Terminar teste</button></div>`;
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
 {id:'quad',name:'Função quadrática',description:'Imagens, objetos, coeficiente a, simetria e propriedades.',items:[['img','Imagem de um objeto'],['obj','Objetos de uma imagem'],['deta','Determinar o coeficiente a'],['sym','Simetria do gráfico'],['feat','Propriedades da parábola']]},
 {id:'inv',name:'Proporcionalidade inversa',description:'y = k/x: imagens, constante k, tabelas e propriedades.',items:[['invimg','Imagem de um objeto'],['invk','Determinar k e a expressão'],['inveq','Objeto de uma imagem'],['invtab','Tabelas'],['invfeat','Propriedades da função']]},
 {id:'graph',name:'Gráficos e conceitos',description:'Ler gráficos, expressões, V/F e erros.',items:[['gexpr','Expressão a partir do gráfico'],['gval','Ler imagens no gráfico'],['concepts','Verdadeiro ou falso'],['errors','Análise de erros']]},
 {id:'problems',name:'Problemas',description:'Queda livre, áreas, custos, operários e velocidades.',items:[['problems','Problemas contextualizados']]}];
const sheetDefaults={};sheetTopics.forEach(g=>g.items.forEach(([id])=>sheetDefaults[id]=0));
const activeGroups=new Set(['quad','inv','graph','problems']);let sheetItems=[],sheetSolutions=false;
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
 let h=`<div class="paperHeader"><div class="paperBrand">MathLab 7–9 · Matemática · 9.º ano</div><h2>Ficha de trabalho — Função quadrática e proporcionalidade inversa</h2><p>9.º ano · ${LV[+$('#sheetLevel').value]}</p><div class="studentLine">Nome: ___________________________ Turma: ______ Data: ____ / ____ / ______</div></div>`;
 sheetItems.forEach((q,i)=>{if(grouped&&q.sheetGroup!==last){h+=`<h3>${q.sheetGroup}</h3>`;last=q.sheetGroup}
  const opts=q.inputKind==='choice'&&q.mc?`<div class="paperOptions">${q.mc.options.map((o,j)=>`<div>${'ABCD'[j]}) ${optHtml(q,o)}</div>`).join('')}</div>`:'';
  h+=`<article class="paperExercise"><div>${i+1}. ${safe(q.prompt)}</div><div class="paperMath">${statementHTML(q)}${q.figure?`<div class="sysFigure">${q.figure}</div>`:''}</div>${opts}${sheetSolutions?`<div class="paperSteps">${stepsHTML(q.steps)}${q.solutionFigure&&!q.figure?`<div class="sysFigure">${q.solutionFigure}</div>`:''}<p><strong>Resposta:</strong> ${ansHtml(q,false)}</p></div>`:'<div class="answerSpace"></div>'}</article>`});
 h+='<div class="paperFooter">© 2026 — Nuno Araújo · MathLab 7–9</div>';$('#paper').innerHTML=h;$('#toggleSolutions').textContent=sheetSolutions?'Ocultar soluções':'Ver soluções';typeset()}
$('#makeSheet').onclick=generateSheet;$('#changeSheet').onclick=renderSheetConfig;$('#newSheet').onclick=generateSheet;$('#toggleSolutions').onclick=()=>{sheetSolutions=!sheetSolutions;renderSheet()};$('#printSheet').onclick=()=>window.print();
$('#sheetLevel').onchange=()=>{};
window.__fqTest={mk,state};
setMode('free');labUpdate();
})();
