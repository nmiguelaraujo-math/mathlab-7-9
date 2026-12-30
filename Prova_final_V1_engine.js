/* MathLab 7–9 · Prova final do 9.º ano · motor V1 */
(()=>{'use strict';
const PF=window.MathLabProvaFinal;if(!PF)return;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const typeset=()=>{try{window.MathJax?.typesetPromise?.()}catch(e){console.warn(e)}};
const track=(a,t)=>{try{window.MathLabTrack&&window.MathLabTrack(a,t)}catch(e){}};
const DOMN={NO:'Números e Operações',ALG:'Álgebra',FSS:'Funções, Sequências e Sucessões',GM:'Geometria e Medida',OTD:'Organização e Tratamento de Dados'};
const LV={1:['Nível 1','como as provas oficiais','Muito próximo das provas finais de 2025 e 2026: mesmos tipos de item, números simples.'],2:['Nível 2','mais exigente','Mesma estrutura, com cálculos e situações um pouco mais elaborados.'],3:['Nível 3','elevado','Itens com mais passos e raciocínio, para quem quer ir além da prova.']};
const S={lv:1,timed:true,items:[],ans:{},flag:{},cur:0,deadline:0,timer:null,self:{},done:false};
const letters='ABCD';
function seg(id,items,cur,on){$(id).innerHTML=items.map(([v,l,s])=>`<button data-v="${v}" class="${String(cur)===String(v)?'active':''}">${l}${s?`<small>${s}</small>`:''}</button>`).join('');$$(id+' [data-v]').forEach(b=>b.onclick=()=>on(b.dataset.v))}
function cfg(){seg('#lvSeg',[1,2,3].map(k=>[k,LV[k][0],LV[k][1]]),S.lv,v=>{S.lv=+v;cfg()});$('#lvDesc').textContent=LV[S.lv][2];
 seg('#timeSeg',[['t','90 minutos','termina automaticamente'],['f','Sem limite','só cronómetro']],S.timed?'t':'f',v=>{S.timed=v==='t';cfg()});
 $('#summary').innerHTML=`<strong>Prova final · ${LV[S.lv][0]}</strong><br><span class="muted">19 itens · 100 pontos · ${S.timed?'90 minutos':'sem limite de tempo'}</span>`}
const show=id=>{['cfgScreen','infoScreen','testScreen','resScreen'].forEach(x=>$('#'+x).classList.toggle('hidden',x!==id));scrollTo(0,0)};
/* ── informações e cotações ── */
function info(){const M=PF.MARKS,tot={};PF.DOMS.forEach((d,i)=>tot[d]=(tot[d]||0)+M[i]);
 $('#infoScreen').innerHTML=`<div class="pfInfo"><h2>Prova final do 9.º ano · Matemática</h2><p class="muted">Simulação MathLab · ${LV[S.lv][0]} (${LV[S.lv][1]})</p><ul>
 <li>A prova tem <b>19 itens</b> e a cotação total é de <b>100 pontos</b>.</li>
 <li>Duração: <b>${S.timed?'90 minutos':'sem limite (só cronómetro)'}</b>. Na prova oficial há ainda 30 minutos de tolerância.</li>
 <li>É permitido o uso de <b>calculadora</b>. Tens à disposição o <b>formulário</b> e a <b>tabela trigonométrica</b> (botão «Formulário»).</li>
 <li>Nos itens de escolha múltipla, seleciona <b>uma</b> opção. No item 6, escolhe a opção correta em cada espaço.</li>
 <li>Nos itens de desenvolvimento (8 e 10), resolve em papel; podes escrever o essencial na caixa de texto. No fim, <b>autoavalias-te</b> com os critérios de classificação.</li>
 <li>Podes sinalizar itens para voltar a eles. As respostas em branco valem 0 pontos.</li></ul>
 <h3>Cotações</h3><div class="pfCot">${M.map((m,i)=>`<div><b>${i+1}</b>${m} pts</div>`).join('')}</div>
 <p class="muted">${Object.keys(DOMN).map(d=>`${DOMN[d]}: ${tot[d]||0} pontos`).join(' · ')}</p>
 <div class="submitRow" style="margin:16px 0 0"><button id="goBack" class="ghost">← Voltar</button> <button id="goStart" class="primary big">Iniciar prova</button></div></div>`;
 $('#goBack').onclick=()=>show('cfgScreen');$('#goStart').onclick=start;show('infoScreen')}
/* ── prova ── */
function start(){S.items=PF.generate(S.lv);S.ans={};S.flag={};S.self={};S.cur=0;S.done=false;show('testScreen');track('prova-iniciada','Prova iniciada');track('prova-nivel-'+S.lv,'Prova nível '+S.lv);
 clearInterval(S.timer);const t0=Date.now();S.deadline=S.timed?t0+90*60000:0;S.t0=t0;tick();S.timer=setInterval(tick,1000);renderNav();renderItem()}
function fmt(ms){const s=Math.max(0,Math.round(ms/1000));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
function tick(){const c=$('#clock');if(S.timed){const r=S.deadline-Date.now();c.textContent=fmt(r);c.classList.toggle('warn',r<15*60000&&r>=5*60000);c.classList.toggle('crit',r<5*60000);if(r<=0){clearInterval(S.timer);finish(true)}}else c.textContent=fmt(Date.now()-S.t0)}
const answered=it=>{const a=S.ans[it.n];if(a==null)return false;if(it.kind==='steps')return a.some(x=>x!=null&&x!=='');if(it.kind==='dev')return String(a).trim()!=='';return true};
function renderNav(){$('#pfNav').innerHTML=S.items.map((it,i)=>`<button data-i="${i}" class="${i===S.cur?'cur':''} ${answered(it)?'done':''} ${S.flag[it.n]?'flag':''}" aria-label="Item ${it.n}">${it.n}</button>`).join('');$$('#pfNav button').forEach(b=>b.onclick=()=>{S.cur=+b.dataset.i;renderNav();renderItem()});
 $('#tbProg').textContent=` · ${S.items.filter(answered).length}/19 respondidos`}
function bodyHtml(it,pre){const fig=it.fig||'';let h=`<div class="paperMath">${it.prompt}</div>${fig}`;
 if(it.kind==='mc')h+=`<div class="pfOpts ${it.figOpts?'pfOptsFig':''}">${it.options.map((o,i)=>`<label class="tgOpt ${pre&&pre.sel===i?'sel':''}"><input type="radio" name="o${it.n}" value="${i}" ${pre&&pre.sel===i?'checked':''}><b>${letters[i]}</b><span>${o}</span></label>`).join('')}</div>`;
 return h}
function renderItem(){const it=S.items[S.cur],a=S.ans[it.n];let h=`<article class="tgQ"><div class="exHead"><span>Item ${it.n}</span><span class="pts">${it.marks} pontos</span></div>`;
 h+=bodyHtml(it,{sel:a});
 if(it.kind==='steps'){h+=`<div class="pfStep"><div class="paperMath">${it.head||''}</div>${it.selects.map((s,k)=>`<fieldset class="pfFs"><legend><b>Etapa ${k+1}</b></legend><div class="pfOpts">${s.options.map((o,i)=>`<label class="tgOpt ${a&&a[k]===i?'sel':''}"><input type="radio" name="s${it.n}_${k}" data-k="${k}" value="${i}" ${a&&a[k]===i?'checked':''}><b>${letters[i]}</b><span>${o}</span></label>`).join('')}</div></fieldset>`).join('')}</div>`}
 if(it.kind==='dev')h+=`<textarea class="pfArea" id="devTx" placeholder="Escreve aqui o essencial da tua resolução (opcional). Resolve em papel, com todos os passos.">${a?String(a).replace(/</g,'&lt;'):''}</textarea><p class="pfNote">Item de desenvolvimento: no fim, comparas a tua resolução com os critérios de classificação.</p>`;
 h+=`<div class="pfNavBtns"><button class="ghost" id="prevB" ${S.cur===0?'disabled':''}>← Anterior</button><button class="ghost" id="flagB">${S.flag[it.n]?'Retirar sinal':'Sinalizar'}</button>${S.cur<18?'<button class="primary" id="nextB">Próximo →</button>':'<button class="primary" id="endB">Terminar prova</button>'}</div></article>`;
 $('#pfItem').innerHTML=h;
 if(it.kind==='steps')$$('#pfItem .pfStep input[type=radio]').forEach(r=>r.onchange=()=>{const v=S.ans[it.n]||[null,null,null];v[+r.dataset.k]=+r.value;S.ans[it.n]=v;renderNav();$$('input[name="'+r.name+'"]').forEach(x=>x.closest('.tgOpt').classList.toggle('sel',x===r))});
 $$('#pfItem .pfOpts input[type=radio]').forEach(r=>it.kind==='mc'&&(r.onchange=()=>{S.ans[it.n]=+r.value;renderNav();$$('#pfItem .tgOpt').forEach((l,i)=>l.classList.toggle('sel',i===+r.value))}));
 const tx=$('#devTx');if(tx)tx.oninput=()=>{S.ans[it.n]=tx.value;renderNav()};
 $('#prevB').onclick=()=>{S.cur--;renderNav();renderItem()};const nb=$('#nextB');if(nb)nb.onclick=()=>{S.cur++;renderNav();renderItem();scrollTo(0,0)};const eb=$('#endB');if(eb)eb.onclick=()=>finish(false);
 $('#flagB').onclick=()=>{S.flag[it.n]=!S.flag[it.n];renderNav();renderItem()};typeset()}
/* as opções do item 6 são LaTeX: renderizamos como lista de botões (MathJax) em vez de <select> */
function finish(auto){if(S.done)return;if(!auto){const n=S.items.filter(answered).length;if(n<19&&!confirm(`Tens ${19-n} ${19-n===1?'item':'itens'} sem resposta. Queres mesmo terminar a prova?`))return}
 S.done=true;clearInterval(S.timer);S.used=Date.now()-S.t0;track('prova-entregue','Prova entregue');results()}
/* ── pontuação ── */
function score(it){const a=S.ans[it.n];if(it.kind==='mc')return a===it.correct?it.marks:0;
 if(it.kind==='steps')return (a||[]).reduce((s,v,k)=>s+(v===it.selects[k].correct?2:0),0);
 const sf=S.self[it.n];if(!sf)return null;if(it.mode==='sum')return it.etapas.reduce((s,e,i)=>s+(sf[i]?e.p:0),0);const c=sf.filter(Boolean).length;return c>=2?7:c===1?4:0}
function totals(){let tot=0,pend=0;const dom={};S.items.forEach(it=>{const sc=score(it);if(sc==null)pend++;tot+=sc||0;const d=dom[it.dom]=dom[it.dom]||[0,0];d[0]+=sc||0;d[1]+=it.marks});return {tot,pend,dom}}
function results(){show('resScreen');drawRes()}
function drawRes(){const t=totals();$('#resHead').innerHTML=`<div class="big">${t.tot}<small style="font-size:1.4rem">/100</small></div><div class="lvl">${t.tot} %</div><div class="bd"><span>${LV[S.lv][0]}</span><span>Tempo: ${fmt(S.used)}</span><span>${S.items.filter(answered).length}/19 respondidos</span></div>${t.pend?`<p class="muted" style="margin:10px 0 0">Faltam autoavaliar ${t.pend} ${t.pend===1?'item':'itens'} de desenvolvimento (itens 8 e 10): assinala nos critérios o que fizeste. A nota é atualizada.</p>`:''}`;
 $('#resTools').innerHTML=`<button id="again">Nova prova</button><button id="cfgB">Mudar nível</button><button id="prB">Imprimir correção</button>`;$('#again').onclick=start;$('#cfgB').onclick=()=>show('cfgScreen');$('#prB').onclick=()=>window.print();
 $('#resDoms').innerHTML=`<div class="pfDom">${Object.keys(DOMN).map(d=>`<div>${DOMN[d]}<b>${(t.dom[d]||[0,0])[0]}/${(t.dom[d]||[0,0])[1]}</b></div>`).join('')}</div>`;
 $('#resList').innerHTML=S.items.map(it=>{const sc=score(it),a=S.ans[it.n];let st,cls;if(sc==null){st='Por autoavaliar';cls='pend'}else if(sc===it.marks){st=`Certo · ${sc}/${it.marks}`;cls='ok'}else if(sc>0){st=`Parcial · ${sc}/${it.marks}`;cls='blank'}else{st=answered(it)||it.kind==='dev'?`${it.kind==='dev'?'0':'Errado'} · 0/${it.marks}`:`Em branco · 0/${it.marks}`;cls=answered(it)||it.kind==='dev'?'bad':'blank'}
  let h=`<article class="tgQ resQ ${cls}"><div class="exHead"><span>Item ${it.n} <span class="muted">· ${DOMN[it.dom]}</span></span><span class="pts">${it.marks} pontos</span></div><div class="verdict ${cls}">${st}</div>`;
  h+=`<div class="paperMath">${it.prompt}</div>${it.fig||''}`;
  if(it.kind==='mc')h+=`<div class="pfOpts ${it.figOpts?'pfOptsFig':''}">${it.options.map((o,i)=>`<div class="tgOpt ${i===it.correct?'right':(i===a?'wrong':'')}"><b>${letters[i]}</b><span>${o}</span></div>`).join('')}</div>`;
  if(it.kind==='steps')h+=`<div class="pfCC"><b>Respostas corretas:</b><br>${it.selects.map((s,k)=>`Etapa ${k+1}: ${s.options[s.correct]} ${a&&a[k]===s.correct?'✔':'✘'}`).join('<br>')}</div>`;
  if(it.kind==='dev'){h+=`<div class="pfCC"><b>Critérios de classificação</b>${it.mode==='sum'?'<p class="muted">Cada etapa vale a cotação indicada.</p>':'<p class="muted">Nível 2: 7 pontos (os dois tópicos) · Nível 1: 4 pontos (um tópico).</p>'}${(it.mode==='sum'?it.etapas.map(e=>({t:e.t,p:e.p})):it.tops.map(t=>({t,p:0}))).map((e,i)=>`<label><input type="checkbox" data-n="${it.n}" data-i="${i}" ${S.self[it.n]&&S.self[it.n][i]?'checked':''}><span>${e.t}${e.p?` <b>(${e.p} ${e.p===1?'ponto':'pontos'})</b>`:''}</span></label>`).join('')}</div>`;
   if(a&&String(a).trim())h+=`<details class="tgSteps"><summary>A tua resposta escrita</summary><p style="white-space:pre-wrap">${String(a).replace(/</g,'&lt;')}</p></details>`;if(it.answer)h+=`<p><b>Resposta:</b> ${it.answer}</p>`}
  h+=`<details class="tgSteps" ${cls==='ok'?'':'open'}><summary>Resolução</summary><div class="paperMath">${it.sol.map(x=>`<p>${x}</p>`).join('')}</div></details></article>`;return h}).join('');
 $$('#resList input[type=checkbox]').forEach(c=>c.onchange=()=>{const n=+c.dataset.n,it=S.items[n-1];const len=it.mode==='sum'?it.etapas.length:it.tops.length;const sf=S.self[n]||Array(len).fill(false);sf[+c.dataset.i]=c.checked;S.self[n]=sf;const y=scrollY;drawRes();scrollTo(0,y)});typeset()}
/* ── formulário ── */
function formulario(){const rows=[];for(let a=0;a<=90;a++){const r=a*Math.PI/180,f=x=>x.toFixed(4).replace('.',',');rows.push(`<tr><td>${a}°</td><td>${f(Math.sin(r))}</td><td>${f(Math.cos(r))}</td><td>${a===90?'—':f(Math.tan(r))}</td></tr>`)}
 $('#formBody').innerHTML=`<h4>Geometria</h4><div class="fg"><div>Área do círculo: \\(\\pi r^2\\)</div><div>Perímetro do círculo: \\(2\\pi r\\)</div><div>Área do trapézio: \\(\\dfrac{B+b}{2}\\times h\\)</div><div>Área do losango: \\(\\dfrac{D\\times d}{2}\\)</div><div>Área de superfície esférica: \\(4\\pi r^2\\)</div><div>Área lateral do cone: \\(\\pi r g\\)</div><div>Área lateral do cilindro: \\(2\\pi r h\\)</div><div>Soma dos ângulos internos de um polígono de \\(n\\) lados: \\((n-2)\\times180^\\circ\\)</div></div>
 <h4>Volumes</h4><div class="fg"><div>Prisma e cilindro: \\(A_{\\text{base}}\\times h\\)</div><div>Pirâmide e cone: \\(\\dfrac13A_{\\text{base}}\\times h\\)</div><div>Esfera: \\(\\dfrac43\\pi r^3\\)</div></div>
 <h4>Trigonometria e Pitágoras</h4><div class="fg"><div>\\(\\operatorname{sen}\\alpha=\\dfrac{\\text{cateto oposto}}{\\text{hipotenusa}}\\)</div><div>\\(\\cos\\alpha=\\dfrac{\\text{cateto adjacente}}{\\text{hipotenusa}}\\)</div><div>\\(\\operatorname{tg}\\alpha=\\dfrac{\\text{cateto oposto}}{\\text{cateto adjacente}}\\)</div><div>\\(a^2=b^2+c^2\\)</div></div>
 <h4>Outras relações</h4><div class="fg"><div>Ângulo inscrito: metade do arco compreendido</div><div>Semelhança: razão \\(k\\) → áreas \\(k^2\\), volumes \\(k^3\\)</div><div>Quartis: \\(Q_1\\), \\(Q_2\\) (mediana) e \\(Q_3\\); amplitude interquartil \\(Q_3-Q_1\\)</div></div>
 <h4>Tabela trigonométrica</h4><div class="trigT"><table><tr><th>Ângulo</th><th>sen</th><th>cos</th><th>tg</th></tr>${rows.join('')}</table></div><p class="muted">Valores aproximados às décimas de milésima. Também podes usar a calculadora.</p>`}
function openForm(){formulario();const d=$('#formDlg');d.showModal?d.showModal():d.setAttribute('open','');typeset()}
/* ── impressão ── */
function printAll(){const items=PF.generate(S.lv);const pa=$('#printArea');
 const body=items.map(it=>`<div class="prItem"><div class="exHead"><span>${it.n}.</span><span>${it.marks} pontos</span></div><div class="paperMath">${it.prompt}</div>${it.fig||''}${it.kind==='mc'?`<div class="${it.figOpts?'pfOptsFig pfOpts':''}">${it.options.map((o,i)=>`<p><b>(${letters[i]})</b> ${o}</p>`).join('')}</div>`:it.kind==='steps'?`<p>${it.selects.map((s,k)=>`<b>Etapa ${k+1}:</b> ______________________`).join('<br>')}</p>`:'<div class="prLines"></div><div class="prLines"></div><div class="prLines"></div><div class="prLines"></div><div class="prLines"></div><div class="prLines"></div>'}</div>`).join('');
 const L='ABCD',key=items.map(it=>it.kind==='mc'?`<tr><td>${it.n}</td><td>${L[it.correct]}</td><td>${it.marks}</td></tr>`:'').join('');
 const cc=items.map(it=>`<div class="prItem"><div class="exHead"><span>Item ${it.n}${it.kind==='mc'?' · Opção '+L[it.correct]:''}</span><span>${it.marks} pontos</span></div>${it.kind==='steps'?`<p>${it.selects.map((s,k)=>`Etapa ${k+1}: ${s.options[s.correct]}`).join('<br>')} (2 pontos por etapa)</p>`:''}${it.kind==='dev'?`<p><b>Critérios:</b></p><ul>${(it.mode==='sum'?it.etapas.map(e=>`<li>${e.t} <b>(${e.p})</b></li>`):it.tops.map(t=>`<li>${t}</li>`)).join('')}</ul>${it.mode==='levels'?'<p>Nível 2: 7 pontos (dois tópicos) · Nível 1: 4 pontos (um tópico).</p>':''}`:''}<div class="paperMath">${it.sol.map(x=>`<p>${x}</p>`).join('')}</div></div>`).join('');
 pa.innerHTML=`<div class="prPage"><h2>Prova final do 9.º ano · Matemática</h2><p>Simulação MathLab · ${LV[S.lv][0]} · Duração: 90 minutos · Calculadora, formulário e tabela trigonométrica permitidos · 19 itens · 100 pontos</p>${body}</div><div class="prPage pbreak"><h2>Critérios de classificação</h2><p>Itens de escolha múltipla: cada resposta correta vale a cotação do item; resposta incorreta ou em branco vale 0 pontos.</p>${cc}</div>`;
 document.body.classList.add('printing');track('prova-impressa','Prova impressa');typeset();const go=()=>{window.print()};(window.MathJax?.startup?.promise||Promise.resolve()).then(()=>window.MathJax?.typesetPromise?.([pa])).then(()=>setTimeout(go,150)).catch(go)}
window.addEventListener('afterprint',()=>document.body.classList.remove('printing'));
$('#startBtn').onclick=info;$('#printBtn').onclick=printAll;$('#formBtn').onclick=openForm;$('#formClose').onclick=()=>$('#formDlg').close();$('#finishTop').onclick=()=>finish(false);
window.__pf={S,finish};cfg()})();
