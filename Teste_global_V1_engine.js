(()=>{'use strict';
const F=window.MathLabFichaGlobal;if(!F)return;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const tex=(s,d)=>{s=esc(s);return d?'\\['+s+'\\]':'\\('+s+'\\)'};
const typeset=()=>{try{window.MathJax?.typesetPromise?.()}catch(e){console.warn(e)}};
const AUTO_MIX={calc:0,mc:.75,tf:.25,pe:0,label:'Teste autocorrigível'};
const letters='ABCDEF';
const S={year:8,sel:[],N:15,diff:'misto',time:'sug',b:null,qs:[],ans:{},self:{},t0:0,limit:0,timer:null,running:false,filter:'all'};
const modsOfYear=y=>F.MODS.filter(m=>m.years.includes(y)&&F.available(m));
/* ── helpers de renderização (iguais aos da Ficha global) ── */
const R=m=>{const raw=!!m.raw,safe=raw?(s=>String(s)):(s=>String(s).replace(/</g,'&lt;'));
 const optHtml=(q,o)=>q.mc.html?(raw?o:safe(o)):(q.mc.text||q.mc.short)?esc(o):o;
 const ansHtml=q=>q.answerText?`<span>${q.mc&&q.mc.html?(raw?q.answerText:safe(q.answerText)):esc(q.answerText)}</span>`:tex(q.answer,false);
 const mixed=m=>{if(!/\\text\{[^{}]{14,}\}/.test(m)||/\\begin|\\frac/.test(m))return tex(m,true);const parts=m.split(/\\text\{([^{}]*)\}/);return '<p>'+parts.map((x,i)=>i%2?esc(x):(x.trim()?tex(x):'')).join('')+'</p>'};
 const statementHTML=q=>{let h='';if(q.statementTex)h+=mixed(q.statementTex);if(q.statementHtml)h+=`<p class="verbalStatement">${safe(q.statementHtml)}</p>`;return h};
 const stepsHTML=st=>(st||[]).map((s,i)=>`<div class="step"><b class="stepTitle">${s.t?`${i+1}. ${esc(s.t)}`:`Passo ${i+1}`}</b>${(s.m||[]).map(mixed).join('')}${s.text?`<p>${safe(s.text)}</p>`:''}</div>`).join('');
 return {safe,optHtml,ansHtml,statementHTML,stepsHTML}};
const RC={};const rc=id=>RC[id]||(RC[id]=R(F.mod(id)));
/* ── configuração ── */
function seg(id,items,cur,on){$(id).innerHTML=items.map(([v,l,s])=>`<button data-v="${v}" class="${String(cur)===String(v)?'active':''}">${l}${s?`<small>${s}</small>`:''}</button>`).join('');$$(id+' [data-v]').forEach(b=>b.onclick=()=>on(b.dataset.v))}
function renderYear(){seg('#yearSeg',[7,8,9].map(y=>[y,y+'.º ano']),S.year,v=>{S.year=+v;S.sel=S.sel.filter(id=>F.mod(id).years.includes(S.year));renderAll()})}
function renderThemes(){const ms=modsOfYear(S.year);let h='';
 for(const d of Object.keys(F.DOM)){const list=ms.filter(m=>m.dom===d);if(!list.length)continue;const allOn=list.every(m=>S.sel.includes(m.id));
  h+=`<div class="domGroup"><div class="domHead"><h4>${F.DOM[d]}</h4><button data-dom="${d}">${allOn?'Desmarcar todos':'Selecionar todos'}</button></div><div class="themeGrid">${list.map(m=>`<label class="themeCard ${S.sel.includes(m.id)?'selected':''}"><input type="checkbox" data-mod="${m.id}" ${S.sel.includes(m.id)?'checked':''}><span><strong>${m.name}</strong><small>${m.desc}</small></span></label>`).join('')}</div></div>`}
 $('#themes').innerHTML=h||'<p class="noThemes">Ainda não há temas disponíveis para este ano.</p>';
 $('#themeHint').textContent=S.sel.length?`— ${S.sel.length} selecionado${S.sel.length>1?'s':''} (2 a 4 dá um teste equilibrado)`:'— escolhe pelo menos um';
 $$('#themes [data-mod]').forEach(c=>c.onchange=()=>{const id=c.dataset.mod;S.sel=c.checked?[...S.sel,id]:S.sel.filter(x=>x!==id);renderAll()});
 $$('#themes [data-dom]').forEach(b=>b.onclick=()=>{const ids=ms.filter(m=>m.dom===b.dataset.dom).map(m=>m.id),all=ids.every(i=>S.sel.includes(i));S.sel=all?S.sel.filter(i=>!ids.includes(i)):[...new Set([...S.sel,...ids])];renderAll()})}
const nEff=()=>Math.max(S.sel.length,S.N);
function renderOpts(){seg('#nSeg',[[10,'10','exercícios'],[15,'15','exercícios'],[20,'20','exercícios']],S.N,v=>{S.N=+v;renderAll()});
 seg('#diffSeg',Object.entries(F.DIFF).map(([k,v])=>[k,v.label,k==='facil'?'60% fáceis':k==='misto'?'30% / 50% / 20%':'50% desafio']),S.diff,v=>{S.diff=v;renderAll()});
 seg('#timeSeg',[['sug','Tempo sugerido','termina automaticamente'],['free','Sem limite','só cronómetro']],S.time,v=>{S.time=v;renderAll()})}
function renderSummary(){const n=S.sel.length;$('#summary').innerHTML=n?`<strong>${S.year}.º ano</strong> · ${n} tema${n>1?'s':''} · ${nEff()} exercícios · 100 pontos`:'<span class="muted">Escolhe pelo menos um tema.</span>';$('#startBtn').disabled=!n}
function renderAll(){renderYear();renderThemes();renderOpts();renderSummary()}
/* ── teste ── */
const pad=n=>String(n).padStart(2,'0'),fmt=s=>{s=Math.max(0,Math.round(s));return pad(Math.floor(s/60))+':'+pad(s%60)};
function start(){if(!S.sel.length)return;const btn=$('#startBtn');btn.disabled=true;btn.textContent='A preparar…';
 setTimeout(()=>{try{
  S.b=F.build({year:S.year,modules:S.sel.map(id=>({id})),N:nEff(),difficulty:S.diff,mix:AUTO_MIX,order:'mix',versions:'A'});
  S.qs=S.b.versions.A;S.ans={};S.self={};S.limit=S.time==='sug'?S.b.minutes*60:0;S.t0=Date.now();S.running=true;S.filter='all';
  $('#cfgScreen').classList.add('hidden');$('#resScreen').classList.add('hidden');$('#testScreen').classList.remove('hidden');renderTest();tick();clearInterval(S.timer);S.timer=setInterval(tick,500);window.scrollTo(0,0);
 }catch(e){console.error(e);const m=$('#msg');m.classList.remove('hidden');m.textContent='Não foi possível preparar o teste: '+e.message}
 btn.disabled=false;btn.textContent='Começar teste'},30)}
function answered(){return S.qs.filter((q,i)=>S.ans[i]!==undefined&&S.ans[i]!=='').length}
function tick(){if(!S.running)return;const el=(Date.now()-S.t0)/1000,c=$('#clock');
 if(S.limit){const left=S.limit-el;c.textContent=fmt(left);c.className=left<=60?'crit':left<=300?'warn':'';if(left<=0){submit(true)}}else{c.textContent=fmt(el);c.className=''}}
function renderTest(){
 $('#tbTitle').textContent=`Teste global · ${S.b.year}.º ano`;updProg();
 $('#qList').innerHTML=S.qs.map((q,i)=>{const r=rc(q.modId),s=S.b.slots[i];
  const body=q.inputKind==='choice'&&q.mc?`<div class="tgOpts" role="radiogroup" aria-label="Exercício ${i+1}">${q.mcOrder.map((oi,j)=>`<label class="tgOpt" data-q="${i}" data-o="${oi}"><input type="radio" name="q${i}" value="${oi}"><b>${letters[j]})</b><span>${r.optHtml(q,q.mc.options[oi])}</span></label>`).join('')}</div>`:`<input class="tgIn" data-q="${i}" type="text" autocomplete="off" placeholder="Escreve a tua resposta" aria-label="Resposta ao exercício ${i+1}">`;
  return `<article class="tgQ" id="q${i}"><div class="exHead"><div>${i+1}. ${r.safe(q.prompt)}</div><span class="pts">(${s.marks} pt${s.marks>1?'s':''})</span></div><div class="paperMath">${r.statementHTML(q)}${q.figure?`<div class="sysFigure">${q.figure}</div>`:''}</div>${body}</article>`}).join('');
 $$('#qList input[type=radio]').forEach(inp=>inp.onchange=()=>{const lab=inp.closest('.tgOpt'),i=+lab.dataset.q;S.ans[i]=+inp.value;$$('#q'+i+' .tgOpt').forEach(x=>x.classList.toggle('sel',x===lab));updProg()});
 $$('#qList .tgIn').forEach(inp=>inp.oninput=()=>{S.ans[+inp.dataset.q]=inp.value.trim();updProg()});
 typeset()}
function updProg(){$('#tbProg').textContent=`${answered()} de ${S.qs.length} respondidas`}
/* ── correção ── */
const nz=s=>String(s==null?'':s).toLowerCase().replace(/\\left|\\right|\\,|\\;|\\!|\\ |\\text\{([^{}]*)\}/g,'$1').replace(/\{,\}/g,',').replace(/[\s{}$]/g,'').replace(/^[a-z]=/,'').replace(/\\dfrac|\\tfrac/g,'\\frac').replace(/\.(?=\d)/g,',');
const nzU=s=>nz(s).replace(/(?<=\d)[a-zµ²³°%\^\d]*$/,m=>/^[a-zµ²³°%\^\d]*$/.test(m)&&/[a-zµ²³°%]/.test(m)&&!/^\^/.test(m)?'':m);
function typedOk(q,v){if(!v)return false;const c=[q.answer,q.answerText].filter(Boolean);const a=nz(v),au=nzU(v);return c.some(x=>nz(x)===a||nzU(x)===au||(nzU(x)===a)||nz(x)===au)}
function status(i){const q=S.qs[i],a=S.ans[i];
 if(q.inputKind==='choice'&&q.mc){if(a===undefined)return 'blank';return a===q.mc.correct?'ok':'bad'}
 if(a===undefined||a==='')return 'blank';if(typedOk(q,a))return 'ok';
 if(S.self[i]==='ok')return 'ok';if(S.self[i]==='bad')return 'bad';return 'pend'}
function score(){let t=0,pend=0,ok=0,bad=0,blank=0;S.qs.forEach((q,i)=>{const s=status(i);if(s==='ok'){t+=S.b.slots[i].marks;ok++}else if(s==='pend')pend++;else if(s==='bad')bad++;else blank++});return {t,pend,ok,bad,blank}}
function level(p){return p>=90?5:p>=70?4:p>=50?3:p>=20?2:1}
function corr(q){const r=rc(q.modId);if(q.inputKind==='choice'&&q.mc){const j=q.mcOrder.indexOf(q.mc.correct);return `${letters[j]}) ${r.optHtml(q,q.mc.options[q.mc.correct])}`}return r.ansHtml(q)}
function submit(auto){if(!S.running)return;
 if(!auto){const un=S.qs.length-answered();if(un>0&&!confirm(`Tens ${un} exercício${un>1?'s':''} sem resposta. Queres mesmo entregar?`))return}
 S.running=false;clearInterval(S.timer);S.spent=Math.round((Date.now()-S.t0)/1000);S.auto=!!auto;
 $('#testScreen').classList.add('hidden');$('#resScreen').classList.remove('hidden');renderRes();window.scrollTo(0,0)}
function renderRes(){const sc=score(),p=sc.t;
 $('#resHead').innerHTML=`${S.auto?'<p class="warn">O tempo terminou e o teste foi entregue automaticamente.</p>':''}<div class="big">${p} / 100</div><div><span class="lvl">Nível indicativo ${level(p)}</span></div><div class="bd"><span>✓ ${sc.ok} certas</span><span>✗ ${sc.bad} erradas</span><span>— ${sc.blank} em branco</span>${sc.pend?`<span>? ${sc.pend} por avaliar</span>`:''}<span>⏱ ${fmt(S.spent)}${S.limit?` de ${fmt(S.limit)}`:''}</span></div>${sc.pend?'<p class="muted">Nos exercícios «por avaliar», compara a tua resposta com a solução e indica se acertaste: a nota atualiza-se.</p>':''}`;
 $('#resTools').innerHTML=`<div class="resFilter">${[['all','Todos'],['bad','Só os que falhei'],['ok','Certos']].map(([k,l])=>`<button data-f="${k}" class="${S.filter===k?'primary':''}">${l}</button>`).join('')}</div><button id="rNew">Novo teste (mesmos temas)</button><button id="rBack">← Alterar pedido</button><button class="primary" id="rPrint">Imprimir resultado</button>`;
 $$('#resTools [data-f]').forEach(b=>b.onclick=()=>{S.filter=b.dataset.f;renderRes()});
 $('#rNew').onclick=start;$('#rBack').onclick=()=>{$('#resScreen').classList.add('hidden');$('#cfgScreen').classList.remove('hidden');window.scrollTo(0,0)};$('#rPrint').onclick=()=>window.print();
 $('#resList').innerHTML=S.qs.map((q,i)=>{const st=status(i);if(S.filter==='bad'&&!(st==='bad'||st==='blank'||st==='pend'))return '';if(S.filter==='ok'&&st!=='ok')return '';
  const r=rc(q.modId),s=S.b.slots[i],a=S.ans[i],isCh=q.inputKind==='choice'&&q.mc;
  const opts=isCh?`<div class="tgOpts">${q.mcOrder.map((oi,j)=>`<div class="tgOpt ${oi===q.mc.correct?'right':(a===oi?'wrong':'')}"><b>${letters[j]})</b><span>${r.optHtml(q,q.mc.options[oi])}</span>${a===oi?'<em> · a tua resposta</em>':''}${oi===q.mc.correct?'<em> · correta</em>':''}</div>`).join('')}</div>`:`<p><b>A tua resposta:</b> ${a?esc(a):'<em>em branco</em>'}</p><p><b>Solução:</b> ${corr(q)}</p>`;
  const verdict={ok:'✓ Certo',bad:'✗ Errado',blank:'— Em branco',pend:'? Compara com a solução'}[st];
  const self=(!isCh&&a&&st!=='ok'||(!isCh&&S.self[i]==='ok'&&!typedOk(q,a)))?`<div class="selfBtns"><button data-self="${i}" data-v="ok" class="${S.self[i]==='ok'?'on':''}">Acertei</button><button data-self="${i}" data-v="bad" class="${S.self[i]==='bad'?'on':''}">Errei</button></div>`:'';
  return `<article class="tgQ resQ ${st}"><div class="exHead"><div>${i+1}. ${r.safe(q.prompt)}</div><span class="pts">(${st==='ok'?s.marks:0}/${s.marks} pts)</span></div><div class="paperMath">${r.statementHTML(q)}${q.figure?`<div class="sysFigure">${q.figure}</div>`:''}</div>${opts}<div class="verdict ${st}">${verdict}</div>${self}<details class="tgSteps"><summary>Ver resolução</summary><div class="paperSteps">${r.stepsHTML(q.steps)}${q.solutionFigure&&q.solutionFigure!==q.figure?`<div class="sysFigure">${q.solutionFigure}</div>`:''}${/Resposta/.test(JSON.stringify(q.steps||[]))?'':`<p><b>Resposta:</b> ${corr(q)}</p>`}</div></details></article>`}).join('')||'<p class="muted">Nada para mostrar neste filtro.</p>';
 $$('#resList [data-self]').forEach(b=>b.onclick=()=>{S.self[+b.dataset.self]=b.dataset.v;renderRes()});
 typeset()}
window.addEventListener('beforeprint',()=>$$('details.tgSteps').forEach(d=>d.open=true));
window.addEventListener('beforeunload',e=>{if(S.running){e.preventDefault();e.returnValue=''}});
$('#startBtn').onclick=start;$('#submitBtn').onclick=()=>submit(false);$('#submitTop').onclick=()=>submit(false);
const q=new URLSearchParams(location.search);const ay=+q.get('ano');if([7,8,9].includes(ay))S.year=ay;
renderAll();
window.MathLabTesteGlobalUI={S,start,submit,score,status};
})();
