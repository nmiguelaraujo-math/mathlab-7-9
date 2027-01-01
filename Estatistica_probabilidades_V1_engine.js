(()=>{'use strict';
const G=window.MathLabEstatistica;if(!G)return;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=ri(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const LV=['','Base','Consolidação','Desafio'];
const TR={data:'Dados e gráficos',measures:'Medidas estatísticas',prob:'Probabilidades',concepts:'Problemas e conceitos'};
const qy=+((new URLSearchParams(location.search)).get('ano'))||0,hy=+((location.hash.match(/ano-(7|8|9)/)||[])[1])||0;
function typeset(){try{window.MathJax?.typesetPromise?.()}catch(e){console.warn(e)}}
const tex=(s,d=false)=>d?'\\['+s+'\\]':'\\('+s+'\\)';
const safe=s=>String(s).replace(/</g,'&lt;');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const state={level:1,training:'data',mode:'free',year:[7,8,9].includes(qy)?qy:([7,8,9].includes(hy)?hy:8)};let current=null,helpIndex=0,answerVisible=false,resolutionVisible=false,graphVisible=false;
const mk=(training,level,family)=>{const q=G.generate(training,level,family,state.year);q.training=q.training||training;q.level=level;return q};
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
  $('#badges').innerHTML=`<span>${state.year}.º ano</span><span>${TR[state.training]}</span><span>${LV[state.level]}</span>${current.familyLabel?`<span>${esc(current.familyLabel)}</span>`:''}`;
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
$('#new').onclick=$('#another').onclick=()=>{render();showLab()};$('#help').onclick=showHelp;$('#answer').onclick=showAnswer;$('#solution').onclick=showSolution;$('#graphBtn').onclick=showGraph;
/* ───── laboratório ───── */
const labD={vals:[6,8,9,10,12,13,14],use:false,X:40};
const c2=v=>(Math.round(v*100)/100).toString().replace('.',',');
function labBuild(){
 $('#labR').innerHTML=labD.vals.map((v,i)=>`<div class="labRow"><label for="lab_v${i}">x${'₁₂₃₄₅₆₇'[i]}</label><input type="range" id="lab_v${i}" min="0" max="20" step="1" value="${v}"><output id="out_lab_v${i}">${v}</output></div>`).join('');
 $('#labS').innerHTML=`<label class="labCheck"><input type="checkbox" id="lab_use" ${labD.use?'checked':''}> Acrescentar um oitavo valor</label><div class="labRow"><label for="lab_x">x₈</label><input type="range" id="lab_x" min="0" max="60" step="1" value="${labD.X}"><output id="out_lab_x">${labD.X}</output></div>`;
 labD.vals.forEach((_,i)=>{$('#lab_v'+i).oninput=ev=>{labD.vals[i]=+ev.target.value;$('#out_lab_v'+i).textContent=ev.target.value;labUpdate()}});
 $('#lab_use').onchange=ev=>{labD.use=ev.target.checked;labUpdate()};$('#lab_x').oninput=ev=>{labD.X=+ev.target.value;$('#out_lab_x').textContent=ev.target.value;labUpdate()}}
function labUpdate(){const v=labD.use?labD.vals.concat([labD.X]):labD.vals,n=v.length,m=G.mean(v),md=G.median(v),s=[...v].sort((a,b)=>a-b),adv=state.year>=8;
 $('#labGraph').innerHTML=G.labFigM(v,adv);
 const cnt={};v.forEach(x=>cnt[x]=(cnt[x]||0)+1);const mx=Math.max(...Object.values(cnt)),modes=Object.keys(cnt).filter(k=>cnt[k]===mx);
 let h=tex(`n=${n}\\qquad \\bar{x}=\\frac{${v.reduce((a,b)=>a+b,0)}}{${n}}\\approx ${c2(m)}\\qquad \\text{mediana}=${c2(md)}`,true)+tex(`\\text{amplitude}=${s[n-1]}-${s[0]}=${s[n-1]-s[0]}`,true);
 h+=`<div>${mx>1?'Moda: <b>'+modes.map(x=>x.replace('.',',')).join(' e ')+'</b>':'Não há moda (todos os valores aparecem uma vez).'}</div>`;
 if(adv){const Q=G.quart(v);h+=tex(`Q_1=${c2(Q.q1)}\\quad Q_3=${c2(Q.q3)}\\quad AIQ=${c2(Q.q3-Q.q1)}`,true)}
 $('#labOut').innerHTML=h;typeset()}
labBuild();labUpdate();
/* laboratório de probabilidades */
const EXPS=[['Moeda: sair cara',.5,()=>Math.random()<.5],['Dado: sair a face 6',1/6,()=>ri(1,6)===6],['Dado: sair um número par',.5,()=>ri(1,6)%2===0],['Dado: sair um número maior do que 4',1/3,()=>ri(1,6)>4]];
const labP={e:0,n:0,k:0,pts:[]};
function labPBuild(){$('#labPSel').innerHTML=`<select id="labPe" class="labSel" aria-label="Experiência">${EXPS.map((e,i)=>`<option value="${i}" ${i===labP.e?'selected':''}>${e[0]}</option>`).join('')}</select>`;
 $('#labPBtns').innerHTML=`<div class="labBtns">${[1,10,100,1000].map(k=>`<button type="button" data-rep="${k}">+${k}</button>`).join('')}<button type="button" id="labPreset">Recomeçar</button></div>`;
 $('#labPe').onchange=ev=>{labP.e=+ev.target.value;labPReset()};$$('[data-rep]').forEach(b=>b.onclick=()=>{const t=+b.dataset.rep,f=EXPS[labP.e][2];for(let i=0;i<t;i++){labP.n++;if(f())labP.k++;if(labP.n<40||labP.n%Math.ceil(labP.n/50)===0||i===t-1)labP.pts.push([labP.n,labP.k/labP.n])}labPUpdate()});$('#labPreset').onclick=labPReset}
function labPReset(){labP.n=0;labP.k=0;labP.pts=[];labPUpdate()}
function labPUpdate(){const pT=EXPS[labP.e][1];$('#labPGraph').innerHTML=G.labFigP(labP.pts,pT,Math.max(10,labP.n));
 $('#labPOut').innerHTML=labP.n?tex(`n=${labP.n}\\qquad f=${labP.k}\\qquad f_r=\\frac{${labP.k}}{${labP.n}}\\approx ${c2(labP.k/labP.n)}`,true)+`<div>Probabilidade teórica: <b>${c2(pT)}</b> · diferença: <b>${c2(Math.abs(labP.k/labP.n-pT))}</b></div>`:'<div>Carrega nos botões para repetir a experiência.</div>';typeset()}
labPBuild();labPUpdate();
function showLab(){const t=state.training;$('#lab').classList.toggle('hidden',t==='prob');$('#labP').classList.toggle('hidden',!(t==='prob'&&state.year>=8))}
function setYear(y){state.year=y;$$('.yearBar [data-year]').forEach(b=>{const on=+b.dataset.year===y;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))});
 const bl=$('#backLink');bl.href='index.html#ano-'+y;bl.textContent='← Regressar ao MathLab · '+y+'.º ano';
 try{history.replaceState(null,'',location.pathname.split('/').pop()+'?ano='+y+(new URLSearchParams(location.search).get('resumo')==='1'?'&resumo=1':''))}catch(e){}
 $('#exercise').classList.add('hidden');$('#lab').classList.add('hidden');$('#labP').classList.add('hidden');
 if(state.mode==='sheet')renderSheetConfig();if(state.mode==='test')renderTestConfig();labUpdate();labPUpdate()}
$$('.yearBar [data-year]').forEach(b=>b.onclick=()=>setYear(+b.dataset.year));
/* ───── modo teste ───── */
const testState={items:[],answers:[],index:0,review:false},testConfig={level:2,types:['data','measures','prob','concepts']};
function renderTestConfig(){
 $('#testBody').innerHTML=`<div class="testConfig"><h2>Configurar modo teste</h2><p>Escolhe a dificuldade e os conteúdos. O teste terá 10 questões.</p><div class="testConfigGrid"><label>Dificuldade<select id="testLevel"><option value="1">Base</option><option value="2">Consolidação</option><option value="3">Desafio</option></select></label></div><h3>Tipos de questões</h3><div class="testCheckGrid">${Object.entries(TR).map(([k,l])=>`<label><input type="checkbox" data-test-type="${k}"> ${l}</label>`).join('')}</div><p id="testConfigWarning" class="testConfigWarning" aria-live="polite"></p><button id="beginTest" class="primary testStart">Começar teste de 10 questões</button></div>`;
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
 $('#testBody').innerHTML=`<div class="testHeading"><span class="testBadge">${state.year}.º ano · ${LV[q.level]} · ${TR[q.training]}</span><strong>Questão ${i+1} de ${testState.items.length}</strong></div><div class="progress"><i style="width:${(i+1)/testState.items.length*100}%"></i></div><div class="testQuestion"><p>${safe(promptOf(q))}</p><div class="math testStatement">${stmtFor(q)}</div>${input}</div><div class="numberNav">${testState.items.map((_,j)=>`<button data-goto="${j}" class="${j===i?'active':''} ${testState.answers[j]!==null&&testState.answers[j]!==''?'answered':''}" aria-label="Questão ${j+1}">${j+1}</button>`).join('')}</div><div class="testNav"><button id="prevTest" ${i===0?'disabled':''}>Anterior</button><button id="nextTest" ${i===testState.items.length-1?'disabled':''}>Seguinte</button><button id="finishTestBtn">Terminar teste</button></div>`;
 $$('[data-goto]').forEach(b=>b.onclick=()=>{testState.index=+b.dataset.goto;showTest()});
 $$('[data-choice]').forEach(b=>b.onclick=()=>{testState.answers[i]=b.dataset.choice;showTest()});
 $$('#testBody [data-value]').forEach(b=>b.onclick=()=>{testState.answers[i]=b.dataset.value;showTest()});
 const f=$('#testFill');if(f)f.oninput=()=>{testState.answers[i]=f.value;$$('[data-goto]')[i].classList.toggle('answered',!!f.value)};
 $('#prevTest').onclick=()=>{testState.index=Math.max(0,i-1);showTest()};$('#nextTest').onclick=()=>{testState.index=Math.min(testState.items.length-1,i+1);showTest()};$('#finishTestBtn').onclick=finishTest;typeset()}
function finishTest(){testState.review=true;const score=testState.items.reduce((s,q,i)=>s+(correctTest(q,testState.answers[i])?1:0),0),empty=testState.answers.filter(a=>a===null||a==='').length;
 $('#testBody').innerHTML=`<div class="testResult"><h2>Resultado do teste</h2><div class="testScore">${score}/${testState.items.length}</div><p>${score===testState.items.length?'Excelente! Respondeste corretamente a todas as questões.':'Revê os procedimentos e treina os erros identificados.'}</p>${empty?`<p class="unansweredNote">${empty} questões sem resposta.</p>`:''}<div class="testNav"><button id="reviewBtn">Rever respostas</button><button id="errorsBtn">Treinar os meus erros</button><button id="restartBtn">Novo teste</button></div></div>`;
 $('#reviewBtn').onclick=renderTestReview;
 $('#errorsBtn').onclick=()=>{const wrong=testState.items.filter((q,i)=>!correctTest(q,testState.answers[i]));if(!wrong.length){$('#testBody').insertAdjacentHTML('beforeend','<p>Não há respostas erradas para treinar.</p>');return}
  testState.items=wrong.map(q=>{const n=mk(q.training,q.level,G.familyGenerators[q.family]&&G.familiesOf(q.training,state.year).includes(q.family)?q.family:undefined);n.testFormat=q.testFormat==='fill'&&!n.fill?'mc':q.testFormat==='tf'&&!n.tf?'mc':q.testFormat;if(n.testFormat==='mc')n.mcOrder=shuffle(n.mc.options.map((_,j)=>j));return n});
  testState.answers=Array(wrong.length).fill(null);testState.index=0;testState.review=false;showTest()};
 $('#restartBtn').onclick=renderTestConfig;typeset()}
function renderTestReview(){let h='<h2 class="reviewTitle">Revisão das respostas</h2>';testState.items.forEach((q,i)=>{const sel=testState.answers[i],ok=correctTest(q,sel);
 h+=`<article class="reviewItem ${ok?'isCorrect':'isWrong'}"><h3>Questão ${i+1} · ${esc(q.familyLabel||TR[q.training])}</h3><p>${safe(promptOf(q))}</p><div class="reviewStatement">${stmtFor(q)}</div><div class="studentAnswer"><strong>A tua resposta:</strong> ${answerLabel(q,sel)}</div>${!ok?'<p class="reviewHint">Confirma os cálculos e os procedimentos utilizados.</p>':''}<div class="correctAnswer"><strong>Resposta correta:</strong> ${correctLabel(q)}</div><div class="reviewSteps">${stepsHTML(q.steps)}${q.solutionFigure?`<div class="sysFigure">${q.solutionFigure}</div>`:''}</div></article>`});
 h+='<button id="backResult" class="backResult">Voltar ao resultado</button>';$('#testBody').innerHTML=h;$('#backResult').onclick=finishTest;typeset()}
/* ───── criar ficha ───── */
const sheetTopicsAll=[
 {id:'data',name:'Dados e gráficos',description:'Variáveis, frequências, gráficos de barras e de linhas, classes e histogramas.',items:[['vartype','Tipos de variáveis'],['freq','Frequência absoluta'],['relfreq','Frequência relativa'],['bar','Gráfico de barras'],['line','Gráfico de linhas'],['classes','Classes de igual amplitude'],['hist','Histograma']]},
 {id:'measures',name:'Medidas estatísticas',description:'Média, moda, mediana, amplitude, quartis e diagramas de extremos e quartis.',items:[['mean','Média'],['mode','Moda'],['median','Mediana'],['range','Amplitude'],['meanfreq','Média (tabela de frequências)'],['quart','Quartis'],['aiq','Amplitude interquartil'],['box','Diagrama de extremos e quartis'],['boxcmp','Comparar diagramas']]},
 {id:'prob',name:'Probabilidades',description:'Casos favoráveis, modelos, urnas, tabelas, árvores, diagramas de Venn e regra de Laplace.',items:[['pdie','Casos favoráveis e possíveis'],['pmodel','Modelo de probabilidade'],['pmiss','Probabilidade em falta'],['purn','Urna com bolas'],['pcompl','Acontecimento contrário'],['ptable','Tabela de dupla entrada'],['ptree','Diagrama de árvore'],['venn','Diagrama de Venn'],['pfreq','Probabilidade frequencista'],['ptype','Tipos de acontecimentos'],['pdisj','União de acontecimentos'],['plap','Regra de Laplace']]},
 {id:'concepts',name:'Problemas e conceitos',description:'População e amostra, análise crítica, valores atípicos, verdadeiro ou falso e análise de erros.',items:[['popamostra','População e amostra'],['critgraf','Análise crítica de gráficos'],['meanmiss','Valor em falta numa média'],['outlier','Valores atípicos'],['tf','Verdadeiro ou falso'],['errors','Análise de erros']]}];
const sheetTopicsFor=()=>sheetTopicsAll.map(g=>({...g,items:g.items.filter(([id])=>G.familyYears(id).includes(state.year))})).filter(g=>g.items.length);
const sheetDefaults={};sheetTopicsAll.forEach(g=>g.items.forEach(([id])=>sheetDefaults[id]=0));
const activeGroups=new Set(['data','measures','prob','concepts']);let sheetItems=[],sheetSolutions=false;
function renderSheetConfig(){$('#sheetPreview').classList.add('hidden');$('#sheetSettings').classList.remove('hidden');
 const cards=$('#sheetTypeCards');cards.innerHTML=sheetTopicsFor().map(g=>`<label class="sheetTypeCard ${activeGroups.has(g.id)?'selected':''}"><input type="checkbox" data-sheet-group="${g.id}" ${activeGroups.has(g.id)?'checked':''}><span><strong>${g.name}</strong><small>${g.description}</small></span></label>`).join('');
 cards.querySelectorAll('[data-sheet-group]').forEach(el=>el.onchange=()=>{el.checked?activeGroups.add(el.dataset.sheetGroup):activeGroups.delete(el.dataset.sheetGroup);renderSheetConfig()});
 const wrap=$('#sheetTopicControls');wrap.innerHTML=sheetTopicsFor().filter(g=>activeGroups.has(g.id)).map(g=>`<div class="topicGroup"><h4>${g.name}</h4>${g.items.map(([id,l])=>`<div class="topicLine"><span>${l}</span><div class="stepper"><button type="button" data-step="${id}" data-delta="-1" aria-label="Diminuir ${l}">−</button><output id="count-${id}">${sheetDefaults[id]}</output><button type="button" data-step="${id}" data-delta="1" aria-label="Aumentar ${l}">+</button></div></div>`).join('')}</div>`).join('');
 wrap.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{const id=b.dataset.step,o=$('#count-'+id);sheetDefaults[id]=Math.max(0,Math.min(40,+o.textContent+(+b.dataset.delta)));o.textContent=sheetDefaults[id];updateTotal()});updateTotal()}
function updateTotal(){$('#sheetTotal').textContent=sheetTopicsFor().filter(g=>activeGroups.has(g.id)).flatMap(g=>g.items).reduce((s,[id])=>s+sheetDefaults[id],0)}
function generateSheet(){const lev=+$('#sheetLevel').value,entries=sheetTopicsFor().filter(g=>activeGroups.has(g.id)).flatMap(g=>g.items.map(([id,l])=>({id,l,g:g.name,t:g.id})));
 if(!entries.some(e=>sheetDefaults[e.id])){alert('Seleciona pelo menos um exercício.');return}
 const used=new Set();sheetItems=[];
 for(const e of entries)for(let i=0;i<sheetDefaults[e.id];i++){const q=mkDistinct(e.t,lev,used,e.id);sheetItems.push({...q,sheetGroup:e.g})}
 if($('#sheetOrganization').value==='mix')for(let i=sheetItems.length-1;i>0;i--){const j=ri(0,i);[sheetItems[i],sheetItems[j]]=[sheetItems[j],sheetItems[i]]}
 sheetSolutions=false;$('#sheetSettings').classList.add('hidden');$('#sheetPreview').classList.remove('hidden');renderSheet()}
function renderSheet(){const grouped=$('#sheetOrganization').value==='group';let last='';
 let h=`<div class="paperHeader"><div class="paperBrand">MathLab 7–9 · Matemática · ${state.year}.º ano</div><h2>Ficha de trabalho — Estatística e Probabilidades</h2><p>${state.year}.º ano · ${LV[+$('#sheetLevel').value]}</p><div class="studentLine">Nome: ___________________________ Turma: ______ Data: ____ / ____ / ______</div></div>`;
 sheetItems.forEach((q,i)=>{if(grouped&&q.sheetGroup!==last){h+=`<h3>${q.sheetGroup}</h3>`;last=q.sheetGroup}
  const opts=q.inputKind==='choice'&&q.mc?`<div class="paperOptions">${q.mc.options.map((o,j)=>`<div>${'ABCD'[j]}) ${optHtml(q,o)}</div>`).join('')}</div>`:'';
  h+=`<article class="paperExercise"><div>${i+1}. ${safe(q.prompt)}</div><div class="paperMath">${statementHTML(q)}${q.figure?`<div class="sysFigure">${q.figure}</div>`:''}</div>${opts}${sheetSolutions?`<div class="paperSteps">${stepsHTML(q.steps)}${q.solutionFigure&&!q.figure?`<div class="sysFigure">${q.solutionFigure}</div>`:''}<p><strong>Resposta:</strong> ${ansHtml(q,false)}</p></div>`:'<div class="answerSpace"></div>'}</article>`});
 h+='<div class="paperFooter">© 2026 — Nuno Araújo · MathLab 7–9</div>';$('#paper').innerHTML=h;$('#toggleSolutions').textContent=sheetSolutions?'Ocultar soluções':'Ver soluções';typeset()}
$('#makeSheet').onclick=generateSheet;$('#changeSheet').onclick=renderSheetConfig;$('#newSheet').onclick=generateSheet;$('#toggleSolutions').onclick=()=>{sheetSolutions=!sheetSolutions;renderSheet()};$('#printSheet').onclick=()=>window.print();
$('#sheetLevel').onchange=()=>{};
window.__estTest={mk,state};
setMode('free');setYear(state.year);
})();
