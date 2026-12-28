(()=>{'use strict';
const F=window.MathLabFichaGlobal;if(!F)return;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const tex=(s,d=false)=>{s=esc(s);return d?'\\['+s+'\\]':'\\('+s+'\\)'};
function typeset(){try{window.MathJax?.typesetPromise?.()}catch(e){console.warn(e)}}
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const TL={calc:'cálculo',mc:'esc. múltipla',tf:'V/F',prob:'problema',err:'erros'};
const S={role:null,year:8,sel:[],N:null,diff:'misto',mix:'misto',counts:null,famOff:{},fromText:{},last:null,tab:'A'};
const modsOfYear=y=>F.MODS.filter(m=>m.years.includes(y)&&F.available(m));
/* helpers de renderização (por módulo: alguns geradores devolvem HTML sem escapar) */
const R=m=>{const raw=!!m.raw,safe=raw?(s=>String(s)):(s=>String(s).replace(/</g,'&lt;'));
 const optHtml=(q,o)=>q.mc.html?(raw?o:safe(o)):(q.mc.text||q.mc.short)?esc(o):o;
 const ansHtml=q=>q.answerText?`<span>${q.mc&&q.mc.html?(raw?q.answerText:safe(q.answerText)):esc(q.answerText)}</span>`:tex(q.answer,false);
 const statementHTML=q=>{let h='';if(q.statementTex)h+=mixed(q.statementTex);if(q.statementHtml)h+=`<p class="verbalStatement">${safe(q.statementHtml)}</p>`;return h};
 const mixed=m=>{if(!/\\text\{[^{}]{14,}\}/.test(m)||/\\begin|\\frac/.test(m))return tex(m,true);const parts=m.split(/\\text\{([^{}]*)\}/);return '<p>'+parts.map((x,i)=>i%2?esc(x):(x.trim()?tex(x):'')).join('')+'</p>'};
 const stepsHTML=st=>(st||[]).map((s,i)=>`<div class="step"><b class="stepTitle">${s.t?`${i+1}. ${esc(s.t)}`:`Passo ${i+1}`}</b>${(s.m||[]).map(mixed).join('')}${s.text?`<p>${safe(s.text)}</p>`:''}</div>`).join('');
 return {safe,optHtml,ansHtml,statementHTML,stepsHTML}};
const RC={};const rc=id=>RC[id]||(RC[id]=R(F.mod(id)));
/* ───── perfil ───── */
function setRole(r){S.role=r;store.set('mlfg_role',r);$('#roleScreen').classList.add('hidden');$('#outScreen').classList.add('hidden');$('#cfgScreen').classList.remove('hidden');
 $('#roleBadge').textContent=r==='professor'?'Perfil: professor':'Perfil: estudante';$('#proBox').classList.toggle('hidden',r!=='professor');renderExamples();renderAll();window.scrollTo(0,0)}
$$('[data-role]').forEach(b=>b.onclick=()=>setRole(b.dataset.role));
$('#changeRole').onclick=()=>{$('#cfgScreen').classList.add('hidden');$('#outScreen').classList.add('hidden');$('#roleScreen').classList.remove('hidden')};
/* ───── configuração ───── */
function renderYear(){$('#yearSeg').innerHTML=[7,8,9].map(y=>`<button data-y="${y}" class="${S.year===y?'active':''}">${y}.º ano</button>`).join('');
 $$('#yearSeg [data-y]').forEach(b=>b.onclick=()=>{S.year=+b.dataset.y;S.sel=S.sel.filter(id=>F.mod(id).years.includes(S.year));S.counts=null;renderAll()})}
function renderThemes(){const ms=modsOfYear(S.year);let h='';
 for(const d of Object.keys(F.DOM)){const list=ms.filter(m=>m.dom===d);if(!list.length)continue;const allOn=list.every(m=>S.sel.includes(m.id));
  h+=`<div class="domGroup"><div class="domHead"><h4>${F.DOM[d]}</h4><button data-dom="${d}">${allOn?'Desmarcar todos':'Selecionar todos'}</button></div><div class="themeGrid">${list.map(m=>`<label class="themeCard ${S.sel.includes(m.id)?'selected':''}"><input type="checkbox" data-mod="${m.id}" ${S.sel.includes(m.id)?'checked':''}><span><strong>${m.name}</strong><small>${m.desc}</small></span></label>`).join('')}</div></div>`}
 $('#themes').innerHTML=h||'<p class="noThemes">Ainda não há temas disponíveis para este ano.</p>';
 $('#themeHint').textContent=S.sel.length?`— ${S.sel.length} selecionado${S.sel.length>1?'s':''} (2 a 4 dá uma ficha equilibrada)`:'— escolhe pelo menos um';
 $$('#themes [data-mod]').forEach(c=>c.onchange=()=>{const id=c.dataset.mod;S.sel=c.checked?[...S.sel,id]:S.sel.filter(x=>x!==id);S.counts=null;renderAll()});
 $$('#themes [data-dom]').forEach(b=>b.onclick=()=>{const ids=ms.filter(m=>m.dom===b.dataset.dom).map(m=>m.id),all=ids.every(i=>S.sel.includes(i));S.sel=all?S.sel.filter(i=>!ids.includes(i)):[...new Set([...S.sel,...ids])];S.counts=null;renderAll()})}
function autoN(){return Math.max(S.sel.length,Math.min(F.MAXN,F.PERTHEME*S.sel.length))}
function curN(){if(S.counts)return Object.values(S.counts).reduce((a,b)=>a+b,0);return S.N?Math.max(S.sel.length,S.N):autoN()}
function renderN(){const T=S.sel.length;
 if(S.role==='professor'){$('#nBox').innerHTML=`<div class="nRow"><input id="nInput" type="number" min="${Math.max(1,T)}" max="${F.MAXN}" value="${curN()}" aria-label="Número de exercícios" ${S.counts?'disabled':''}><button class="linkBtn" id="nAuto">${S.counts?'Repor distribuição automática':'Automático (4 por tema)'}</button><span class="muted">máx. ${F.MAXN}${S.counts?' · definido por tema nas opções do professor':''}</span></div>`;
  const i=$('#nInput');i.onchange=()=>{S.N=Math.max(1,Math.min(F.MAXN,+i.value||autoN()));S.counts=null;renderAll()};$('#nAuto').onclick=()=>{S.N=null;S.counts=null;renderAll()}}
 else{const opts=[[null,'Automático',T?`${autoN()} exercícios`:'4 por tema'],...[5,10,15,20,25,30].map(n=>[n,n,'exercícios'])];
  $('#nBox').innerHTML='<div class="seg">'+opts.map(([v,l,s])=>`<button data-n="${v}" class="${(S.N||null)===v?'active':''}">${l}<small>${s}</small></button>`).join('')+'</div>';
  $$('#nBox [data-n]').forEach(b=>b.onclick=()=>{S.N=b.dataset.n==='null'?null:+b.dataset.n;renderAll()})}}
function renderDiff(){$('#diffSeg').innerHTML=Object.entries(F.DIFF).map(([k,v])=>`<button data-d="${k}" class="${S.diff===k?'active':''}">${v.label}<small>${k==='facil'?'60% fáceis':k==='misto'?'30% / 50% / 20%':'50% desafio'}</small></button>`).join('');
 $$('#diffSeg [data-d]').forEach(b=>b.onclick=()=>{S.diff=b.dataset.d;renderAll()})}
function autoCounts(){const T=S.sel.length,N=curN(),base=Math.floor(N/T),o={};S.sel.forEach((id,i)=>o[id]=base+(i<N-base*T?1:0));return o}
function renderPro(){if(S.role!=='professor')return;const box=$('#proCounts');if(!S.sel.length){box.innerHTML='';return}
 const cur=S.counts||autoCounts();
 box.innerHTML='<p class="muted" style="margin:6px 0">Exercícios por tema e famílias de exercícios a incluir:</p>'+S.sel.map(id=>{const m=F.mod(id),ids=F.famIds(m,S.year),off=S.famOff[id]||[];
  return `<div class="cntLine"><div class="cntHead"><strong>${m.name}</strong><div class="stepper"><button type="button" data-dec="${id}" aria-label="Menos">−</button><output>${cur[id]}</output><button type="button" data-inc="${id}" aria-label="Mais">+</button></div></div><details><summary class="muted">Famílias de exercícios (${ids.length-off.filter(f=>ids.includes(f)).length}/${ids.length})</summary><div class="famChips">${ids.map(f=>`<label class="${off.includes(f)?'off':''}"><input type="checkbox" data-fam="${id}|${f}" ${off.includes(f)?'':'checked'}>${esc(F.famLabel(m,f,S.year))} <span class="t">${TL[F.famType(m,f,S.year)]}</span></label>`).join('')}</div></details></div>`}).join('');
 const step=(id,d)=>{const c={...(S.counts||autoCounts())};c[id]=Math.max(0,Math.min(F.MAXN,c[id]+d));if(Object.values(c).reduce((a,b)=>a+b,0)>F.MAXN)return;if(!Object.values(c).some(v=>v>0))return;S.counts=c;renderAll()};
 $$('#proCounts [data-dec]').forEach(b=>b.onclick=()=>step(b.dataset.dec,-1));$$('#proCounts [data-inc]').forEach(b=>b.onclick=()=>step(b.dataset.inc,1));
 $$('#proCounts [data-fam]').forEach(c=>c.onchange=()=>{const [id,f]=c.dataset.fam.split('|');const o=new Set(S.famOff[id]||[]);c.checked?o.delete(f):o.add(f);const ids=F.famIds(F.mod(id),S.year);if(ids.every(x=>o.has(x)))return renderAll();S.famOff[id]=[...o];renderPro()})}
function renderSummary(){const T=S.sel.length,N=T?curN():0;$('#summary').innerHTML=T?`<strong>${N}</strong> exercícios · <strong>100</strong> pontos · <strong>${T}</strong> tema${T>1?'s':''} · cerca de <strong>${Math.max(10,Math.round(N*4.5/5)*5)}</strong> minutos`:'Escolhe pelo menos um tema.';
 $('#genBtn').disabled=!T;const w=[];if(T>6)w.push('Tens muitos temas; uma ficha com 2 a 4 temas fica mais equilibrada.');if(T&&S.N&&S.N<T)w.push(`Escolheste ${T} temas, por isso a ficha terá pelo menos ${T} exercícios (um por tema).`);
 const m=$('#msg');m.classList.toggle('hidden',!w.length);m.textContent=w.join(' ')}
function renderAll(){renderYear();renderThemes();renderN();renderDiff();renderPro();renderSummary();renderChips()}
/* ───── pedido livre ───── */
const EX={aluno:['Quero treinar Pitágoras e áreas e volumes, 10 exercícios fáceis','Sou do 9.º ano: trigonometria e função quadrática, difíceis, com mais problemas','Estatística e probabilidades do 7.º ano com verdadeiro ou falso'],professor:['8.º ano, sistemas e equações literais, 16 exercícios, dificuldade média','9.º ano: circunferência, semelhança e trigonometria, mais problemas, 20 exercícios','7.º ano, ângulos e polígonos e sequências, 12 exercícios fáceis']};
function renderExamples(){$('#examples').innerHTML='<span class="muted">Exemplos:</span>'+(EX[S.role||'aluno']).map((t,i)=>`<button type="button" data-ex="${i}">${esc(t)}</button>`).join('');$$('#examples [data-ex]').forEach(b=>b.onclick=()=>{$('#freeText').value=EX[S.role||'aluno'][+b.dataset.ex];interpretNow()})}
function interpretNow(){const r=F.interpret($('#freeText').value);const prev=S.fromText||{};if(prev.diff&&!r.difficulty)S.diff='misto';if(prev.mix&&!r.mix)S.mix='misto';if(prev.N&&!r.N)S.N=null;S.fromText={};const notes=[];
 let y=r.year;let ids=[...r.modules];
 r.domains.forEach(d=>{F.MODS.filter(m=>m.dom===d).forEach(m=>{if(!ids.includes(m.id))ids.push(m.id)})});
 if(!y&&ids.length){const ys=[...new Set(ids.flatMap(id=>F.mod(id).years))];const fit=ys.filter(yy=>ids.every(id=>F.mod(id).years.includes(yy)));if(!fit.includes(S.year)&&fit.length)y=fit[0]}
 if(y){S.year=y;S.fromText.year=true}
 if(ids.length){const ok=ids.filter(id=>F.mod(id).years.includes(S.year)&&F.available(F.mod(id))),bad=ids.filter(id=>!ok.includes(id));S.sel=ok;S.fromText.mods=true;S.counts=null;bad.forEach(id=>notes.push(`${F.mod(id).name} não existe no ${S.year}.º ano`))}
 if(r.N){S.N=r.N;S.fromText.N=true;S.counts=null}if(r.difficulty){S.diff=r.difficulty;S.fromText.diff=true}if(r.mix){S.mix=r.mix;S.fromText.mix=true}
 S.notes=notes;if(!y&&!ids.length&&!r.N&&!r.difficulty&&!r.mix)S.notes=['Não percebi o pedido. Tenta indicar o ano, os temas e o número de exercícios — ou usa os botões abaixo.'];
 renderAll()}
function renderChips(){const c=[];const x=(k,l)=>c.push(`<span class="chip">${l}<button type="button" data-x="${k}" aria-label="Remover">×</button></span>`);
 if(S.fromText.year)x('year',`${S.year}.º ano`);if(S.fromText.mods)S.sel.forEach(id=>x('mod:'+id,esc(F.mod(id).name)));if(S.fromText.N)x('N',`${S.N} exercícios`);if(S.fromText.diff)x('diff',F.DIFF[S.diff].label);if(S.fromText.mix)x('mix',F.MIXES[S.mix].label);
 (S.notes||[]).forEach(n=>c.push(`<span class="chip info">${esc(n)}</span>`));
 $('#understood').innerHTML=c.length?'<span class="muted">Percebi:</span>'+c.join(''):'';
 $$('#understood [data-x]').forEach(b=>b.onclick=()=>{const k=b.dataset.x;if(k==='year')delete S.fromText.year;else if(k.startsWith('mod:')){S.sel=S.sel.filter(i=>i!==k.slice(4));S.counts=null}else if(k==='N'){S.N=null;delete S.fromText.N}else if(k==='diff'){S.diff='misto';delete S.fromText.diff}else if(k==='mix'){S.mix='misto';delete S.fromText.mix}renderAll()})}
$('#interpretBtn').onclick=interpretNow;$('#freeText').addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();interpretNow()}});
/* ───── geração e impressão ───── */
function spec(){const pro=S.role==='professor';return {year:S.year,modules:S.sel.map(id=>({id,count:S.counts?S.counts[id]:undefined,fams:(S.famOff[id]&&S.famOff[id].length)?F.famIds(F.mod(id),S.year).filter(f=>!S.famOff[id].includes(f)):undefined})),N:S.counts?undefined:curN(),difficulty:S.diff,mix:F.MIXES[S.mix],order:pro?$('#proOrder').value:'mix',versions:pro?$('#proVers').value:'A'}}
function generate(){if(!S.sel.length)return;const btn=$('#genBtn');btn.disabled=true;btn.textContent='A gerar…';
 setTimeout(()=>{try{S.last=F.build(spec());S.tab='A';showOut()}catch(e){console.error(e);const m=$('#msg');m.classList.remove('hidden');m.textContent='Não foi possível gerar a ficha: '+e.message}
  btn.disabled=false;btn.textContent='Gerar ficha'},30)}
$('#genBtn').onclick=generate;
const letters='ABCDEF';
function paperHtml(v,b){const pro=S.role==='professor',two=!!b.versions.B,title=(pro&&$('#proTitle').value.trim())||`Ficha global — ${b.year}.º ano`;
 const names=b.modules.map(id=>F.mod(id).name),qs=b.versions[v];
 let h=`<div class="paperHeader"><h2>${esc(title)}${two?`<span class="verTag">Versão ${v}</span>`:''}</h2><p>${b.year}.º ano · Temas: ${esc(names.join(' · '))}</p><div class="metaRow"><span>Duração sugerida: ${b.minutes} min</span><span>Total: 100 pontos</span><span>Classificação: ______ / 100</span></div><div class="studentLine">Nome: ___________________________ N.º: ____ Turma: ______ Data: ____ / ____ / ______</div></div>`;
 qs.forEach((q,i)=>{const r=rc(q.modId),s=b.slots[i];
  const opts=q.inputKind==='choice'&&q.mc?`<div class="paperOptions">${q.mcOrder.map((oi,j)=>`<div>${letters[j]}) ${r.optHtml(q,q.mc.options[oi])}</div>`).join('')}</div>`:'';
  const ans=q.inputKind==='pair'?'<div class="ansLine">x = ____________ &nbsp;&nbsp; y = ____________</div>':(q.inputKind==='number'||q.inputKind==='expr')?'<div class="ansLine">Resposta: ______________________</div>':'';
  const sp=q.inputKind==='choice'?'':`<div class="answerSpace ${s.type==='prob'||s.type==='err'?'l':''}"></div>`;
  h+=`<article class="paperExercise"><div class="exHead"><div>${i+1}. ${r.safe(q.prompt)}</div><span class="pts">(${s.marks} pt${s.marks>1?'s':''})</span></div><div class="paperMath">${r.statementHTML(q)}${q.figure?`<div class="sysFigure">${q.figure}</div>`:''}</div>${opts}${sp}${ans}</article>`});
 h+=`<div class="paperFooter">Fim da ficha · MathLab 7–9 · © 2026 Nuno Araújo</div>`;
 /* correção */
 const corr=q=>{const r=rc(q.modId);if(q.inputKind==='choice'&&q.mc){const j=q.mcOrder.indexOf(q.mc.correct);return `${letters[j]}) ${r.optHtml(q,q.mc.options[q.mc.correct])}`}return r.ansHtml(q)};
 h+=`<section class="corr"><h2>Correção${two?` — Versão ${v}`:''}</h2><p class="muted">${esc(title)} · ${b.year}.º ano · Total: 100 pontos</p><table class="keyTable"><thead><tr><th>N.º</th><th>Resposta</th><th>Cotação</th></tr></thead><tbody>${qs.map((q,i)=>`<tr><td>${i+1}</td><td>${corr(q)}</td><td>${b.slots[i].marks}</td></tr>`).join('')}</tbody></table>`;
 qs.forEach((q,i)=>{const r=rc(q.modId);h+=`<div class="corrItem"><b>${i+1}.</b> <span class="muted">(${b.slots[i].marks} pts · ${esc(q.familyLabel||'')})</span><div class="paperSteps">${r.stepsHTML(q.steps)}${q.solutionFigure&&q.solutionFigure!==q.figure?`<div class="sysFigure">${q.solutionFigure}</div>`:''}${/Resposta/.test(JSON.stringify(q.steps||[]))?'':`<p><b>Resposta:</b> ${corr(q)}</p>`}</div></div>`});
 return h+'</section>'}
function showOut(){const b=S.last,two=!!b.versions.B,pro=S.role==='professor';$('#cfgScreen').classList.add('hidden');$('#outScreen').classList.remove('hidden');
 const showCorr=pro?$('#proCorr').value==='1':false;
 $('#papers').dataset.corr=showCorr?'1':'0';$('#papers').dataset.tab=S.tab;
 $('#papers').innerHTML=`<div class="paper" id="paperA">${paperHtml('A',b)}</div>${two?`<div class="paper" id="paperB">${paperHtml('B',b)}</div>`:''}`;
 $('#tabs').innerHTML=two?['A','B'].map(v=>`<button data-tab="${v}" class="${S.tab===v?'active':''}">Versão ${v}</button>`).join(''):'';
 $$('#tabs [data-tab]').forEach(t=>t.onclick=()=>{S.tab=t.dataset.tab;$('#papers').dataset.tab=S.tab;document.body.dataset.print=S.tab;$$('#tabs button').forEach(x=>x.classList.toggle('active',x===t))});
 document.body.dataset.print=S.tab;
 $('#toolbar').innerHTML=`<button id="tbBack">← Alterar pedido</button><button id="tbNew">Nova ficha (mesmo pedido)</button><button id="tbCorr">${showCorr?'Ocultar correção':'Mostrar correção (última página)'}</button>${two?'<button class="primary" id="pA">Imprimir versão A</button><button class="primary" id="pB">Imprimir versão B</button><button class="primary" id="pAB">Imprimir A e B</button>':'<button class="primary" id="pA">Imprimir / Guardar PDF</button>'}`;
 $('#tbBack').onclick=()=>{$('#outScreen').classList.add('hidden');$('#cfgScreen').classList.remove('hidden');window.scrollTo(0,0)};
 $('#tbNew').onclick=generate;
 $('#tbCorr').onclick=()=>{const p=$('#papers');p.dataset.corr=p.dataset.corr==='1'?'0':'1';$('#tbCorr').textContent=p.dataset.corr==='1'?'Ocultar correção':'Mostrar correção (última página)'};
 const pr=m=>()=>{document.body.dataset.print=m;window.print()};$('#pA').onclick=pr(two?'A':'A');if(two){$('#pB').onclick=pr('B');$('#pAB').onclick=pr('AB')}
 window.scrollTo(0,0);typeset()}
/* ───── arranque ───── */
renderExamples();
const saved=store.get('mlfg_role');const q=new URLSearchParams(location.search);const ay=+q.get('ano');if([7,8,9].includes(ay))S.year=ay;
if(saved==='aluno'||saved==='professor'){setRole(saved)}
window.MathLabFichaGlobalUI={S,renderAll,generate,interpretNow};
})();
