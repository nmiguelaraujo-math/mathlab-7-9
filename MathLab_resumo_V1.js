/* MathLab 7–9 · Resumos em cartões de estudo · V1
   Um único ficheiro para todos os módulos: cada página carrega este ficheiro e o ficheiro de conteúdo do módulo
   (ex.: Resumo_Equacoes_2_grau_V1.js), que chama MathLabResumo.mount({...}).
   Não altera o motor nem as folhas de estilo das páginas existentes. */
(function(root){'use strict';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const INK='#23364b',BLUE='#315ee7',OR='#d9480f',GR='#2b8a3e',GRID='#d5dde8';
const R=v=>Math.round(v*100)/100;
/* ───── CSS ───── */
const CSS=`
.mlr-open{font:inherit;font-weight:700;cursor:pointer;border:2px solid #f0b429;background:#fff8e1;color:#7a4b00;border-radius:12px;padding:10px 16px;margin-left:auto;white-space:nowrap}
.mlr-open:hover{background:#ffefb8}
.mlr-strip{margin:0 0 16px;display:flex}
.mlr-strip .mlr-open{width:100%;margin:0;display:flex;justify-content:space-between;align-items:center;gap:10px;text-align:left}
.mlr-strip .mlr-open{white-space:normal}
.mlr-strip .mlr-open small{font-weight:500;opacity:.8}
.mlr-theory{font:inherit;font-weight:650;cursor:pointer;border:2px solid #f0b429;background:#fff8e1;color:#7a4b00;border-radius:10px;padding:10px 14px}
.mlr-theory:hover{background:#ffefb8}
.mlr-float{position:fixed;right:14px;bottom:14px;z-index:900;box-shadow:0 6px 20px #0003}
.mlr{position:fixed;inset:0;z-index:2000;display:flex;justify-content:flex-end;font:16px/1.5 Aptos,"Segoe UI",Arial,sans-serif;color:${INK}}
.mlr[hidden]{display:none}
.mlr-back{position:absolute;inset:0;background:#10203a99}
.mlr-panel{position:relative;width:min(640px,100vw);height:100%;background:#f4f7fb;display:flex;flex-direction:column;box-shadow:-10px 0 40px #0004}
.mlr-head{background:linear-gradient(125deg,#263f9e,#5b54d8 68%,#7568e8);color:#fff;padding:14px 16px;display:flex;gap:10px;align-items:flex-start}
.mlr-head h2{margin:0;font-size:1.15rem;line-height:1.3;flex:1}.mlr-head h2 small{display:block;font-weight:400;opacity:.85;font-size:.82rem;margin-top:2px}
.mlr-head button{font:inherit;font-weight:650;cursor:pointer;border:1px solid #ffffff88;background:#ffffff22;color:#fff;border-radius:9px;padding:7px 11px}
.mlr-head button{flex:0 0 auto!important;width:auto!important;min-width:0!important;white-space:nowrap}
.mlr-head button:hover{background:#ffffff40}
.mlr-chips{display:flex;gap:6px;flex-wrap:wrap;padding:10px 14px;background:#fff;border-bottom:1px solid #d8e2ef}
.mlr-chips button{font:inherit;font-size:.82rem;cursor:pointer;border:1px solid #cbd9ee;background:#f7faff;color:#2448ad;border-radius:99px;padding:4px 10px}
.mlr-chips button:hover,.mlr-chips button.on{background:#315ee7;color:#fff;border-color:#315ee7}
.mlr-tools{padding:8px 14px 0;display:flex;justify-content:flex-end}
.mlr-tools button{font:inherit;font-size:.82rem;cursor:pointer;border:0;background:none;color:#2448ad;text-decoration:underline}
.mlr-body{flex:1;overflow:auto;padding:10px 14px 28px;-webkit-overflow-scrolling:touch}
.mlr-card{background:#fff;border:1px solid #d8e2ef;border-left:6px solid var(--c,#315ee7);border-radius:14px;margin:10px 0;box-shadow:0 3px 12px #17345a0d}
.mlr-card>summary{list-style:none;cursor:pointer;padding:13px 14px;font-weight:750;display:flex;gap:10px;align-items:center}
.mlr-card>summary::-webkit-details-marker{display:none}
.mlr-card>summary::after{content:"＋";margin-left:auto;color:#59697f;font-weight:400}
.mlr-card[open]>summary::after{content:"－"}
.mlr-card>summary .ic{font-size:1.25rem}
.mlr-card>summary .tt{min-width:0;overflow-wrap:anywhere}
.mlr-card.flash{animation:mlrflash 1.4s ease}
@keyframes mlrflash{0%,60%{box-shadow:0 0 0 4px #f0b42988}100%{box-shadow:0 3px 12px #17345a0d}}
.mlr-in{padding:0 16px 16px}
.mlr-key{font-size:1.02rem;margin:0 0 10px}
.mlr-key b{color:#1d3f9e}
.mlr-formula{background:#eef3ff;border:1px solid #cbd9ee;border-radius:12px;padding:10px 12px;margin:10px 0;text-align:center;overflow-x:auto;max-width:100%}
.mlr-formula p{margin:4px 0}
.mlr-ex,.mlr-dynout{background:#f8fafd;border:1px dashed #b9c8e0;border-radius:12px;padding:10px 12px;margin:10px 0;overflow-x:auto}
.mlr-ex>.lab,.mlr-dynout>.lab{display:block;font-size:.76rem;text-transform:uppercase;letter-spacing:.05em;font-weight:800;color:#2b8a3e;margin-bottom:4px}
.mlr-ex ol,.mlr-dynout ol{margin:.3rem 0 .3rem 1.2rem;padding:0}
.mlr-ex li,.mlr-dynout li{margin:.25rem 0}
.mlr-ans{font-weight:700;color:#1d3f9e;margin-top:.4rem}
.mlr-warn{background:#fff4e0;border:1px solid #f3c77a;border-radius:12px;padding:9px 12px;margin:10px 0;font-size:.94rem}
.mlr-warn b{color:#a34700}
.mlr-scroll{overflow-x:auto;max-width:100%}
.mlr-formula,.mlr-ex,.mlr-dynout,.mlr-scroll,.mlr-fig,.mlr-key{position:relative}
.mlr-key{overflow-x:auto}
.mlr-fig{text-align:center;margin:10px 0;overflow-x:auto}
.mlr-fig svg{max-width:100%;height:auto}
.mlr-fig .cap{font-size:.84rem;color:#59697f;margin-top:2px}
.mlr-dyn{font:inherit;font-weight:650;cursor:pointer;border:2px solid #cbd9ee;background:#fff;color:#2448ad;border-radius:10px;padding:7px 12px}
.mlr-dyn:hover{background:#eef3ff}
.mlr table.mlr-t{border-collapse:collapse;margin:8px auto;max-width:100%;font-size:.92rem}
.mlr table.mlr-t th,.mlr table.mlr-t td{border:1.5px solid #8ea3c1;padding:5px 9px;text-align:center}
.mlr table.mlr-t th{background:#edf2ff}
.mlr ul.mlr-l{margin:.3rem 0 .3rem 1.1rem;padding:0}.mlr ul.mlr-l li{margin:.25rem 0}
.mlr-dynout .function-table{border-collapse:collapse;margin:.4rem auto}
.mlr-dynout .function-table th,.mlr-dynout .function-table td{border:1.5px solid #8ea3c1;padding:.25rem .6rem;text-align:center}
.mlr-dynout .function-table th{background:#edf2ff}.mlr-dynout .function-table .missing{background:#fff7d6}
.mlr-dynout svg{max-width:100%;height:auto}
.mlr-dynout .graph{max-width:min(100%,380px);display:block;margin:.3rem auto}
.mlr-foot{font-size:.78rem;color:#59697f;margin:14px 2px 0}
body.mlr-lock{overflow:hidden}
@media (max-width:640px){.mlr-panel{width:100vw}.mlr-head{padding:12px}.mlr-in{padding:0 12px 14px}}
@media print{
 .mlr-strip,.mlr-open,.mlr-float,.mlr-theory{display:none!important}
 body.mlr-printing .mlr-open{display:none!important}
 body.mlr-printing>*:not(.mlr){display:none!important}
 body.mlr-printing{overflow:visible!important;background:#fff!important}
 body.mlr-printing .mlr{position:static;display:block;background:#fff}
 body.mlr-printing .mlr-back,body.mlr-printing .mlr-chips,body.mlr-printing .mlr-tools,body.mlr-printing .mlr-head button,body.mlr-printing .mlr-dyn{display:none!important}
 body.mlr-printing .mlr-panel{width:auto;height:auto;box-shadow:none;background:#fff}
 body.mlr-printing .mlr-head{background:#fff;color:#000;border-bottom:2px solid #000;padding:0 0 6px}
 body.mlr-printing .mlr-body{overflow:visible;padding:8px 0}
 body.mlr-printing .mlr-card{break-inside:avoid;box-shadow:none}
 body.mlr-printing .mlr-card>summary::after{content:""}
}`;
/* ───── ajudantes de SVG para os conteúdos ───── */
const FF='font-family="Arial,sans-serif"';
const ln=(x1,y1,x2,y2,w=2,c=INK,d='')=>`<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${d?` stroke-dasharray="${d}"`:''}/>`;
const tx=(x,y,s,o={})=>`<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a||'middle'}" font-size="${o.fs||12}" ${o.b?'font-weight="700" ':''}${FF} fill="${o.c||INK}">${s}</text>`;
/* gráfico cartesiano pequeno: lines:[{f,c,label,dash,dom:[x0,x1]}], pts:[{x,y,label,c}] */
function plot(o){const W=o.w||230,H=o.h||210,xr=o.xr||[-4,4],yr=o.yr||[-4,4],m=22,X=x=>m+(x-xr[0])/(xr[1]-xr[0])*(W-2*m),Y=y=>H-m-(y-yr[0])/(yr[1]-yr[0])*(H-2*m);
 let s=`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(o.alt||'Gráfico')}" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="${W}" height="${H}" fill="#fff" rx="8"/>`;
 for(let x=Math.ceil(xr[0]);x<=xr[1];x++)s+=ln(X(x),Y(yr[0]),X(x),Y(yr[1]),1,GRID);
 for(let y=Math.ceil(yr[0]);y<=yr[1];y++)s+=ln(X(xr[0]),Y(y),X(xr[1]),Y(y),1,GRID);
 s+=ln(X(xr[0]),Y(0),X(xr[1]),Y(0),1.8)+ln(X(0),Y(yr[0]),X(0),Y(yr[1]),1.8)+tx(X(xr[1])-4,Y(0)-6,'x',{fs:11})+tx(X(0)+8,Y(yr[1])+8,'y',{fs:11});
 (o.lines||[]).forEach(L=>{const a=L.dom?L.dom[0]:xr[0],b=L.dom?L.dom[1]:xr[1];let pts=[];const N=L.curve?60:2;for(let i=0;i<=N;i++){const x=a+(b-a)*i/N,y=L.f(x);if(y>=yr[0]-.01&&y<=yr[1]+.01)pts.push([X(x),Y(y)])}
  if(pts.length>1)s+=`<polyline points="${pts.map(p=>R(p[0])+','+R(p[1])).join(' ')}" fill="none" stroke="${L.c||BLUE}" stroke-width="3" stroke-linecap="round"${L.dash?` stroke-dasharray="${L.dash}"`:''}/>`;
  if(L.label&&pts.length){const p=pts[Math.min(pts.length-1,Math.floor(pts.length*(L.at||.85)))];s+=tx(p[0]+(L.dx||0),p[1]+(L.dy||-7),L.label,{c:L.c||BLUE,b:1,fs:12})}});
 (o.pts||[]).forEach(p=>{s+=`<circle cx="${R(X(p.x))}" cy="${R(Y(p.y))}" r="4" fill="${p.c||OR}"/>`;if(p.label)s+=tx(X(p.x)+(p.dx==null?8:p.dx),Y(p.y)+(p.dy==null?-7:p.dy),p.label,{a:'start',fs:11,b:1,c:p.c||OR})});
 return s+'</svg>'}
/* diagrama de setas: A, B listas de rótulos; pairs [[i,j],…] */
function arrows(o){const A=o.A,B=o.B,rows=Math.max(A.length,B.length),W=o.w||230,H=Math.max(110,rows*34+40),ya=i=>34+(H-50)/Math.max(1,A.length)*(i+.5),yb=j=>34+(H-50)/Math.max(1,B.length)*(j+.5);
 let s=`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(o.alt||'Diagrama de setas')}" xmlns="http://www.w3.org/2000/svg"><defs><marker id="ah${o.id||0}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="${INK}"/></marker></defs><rect width="${W}" height="${H}" fill="#fff" rx="8"/>`;
 s+=`<ellipse cx="55" cy="${H/2+8}" rx="36" ry="${H/2-18}" fill="#eef3ff" stroke="#6f8fe0" stroke-width="1.5"/><ellipse cx="${W-55}" cy="${H/2+8}" rx="36" ry="${H/2-18}" fill="#eef8ee" stroke="#6bb36f" stroke-width="1.5"/>`+tx(55,16,o.nameA||'A',{b:1,fs:13})+tx(W-55,16,o.nameB||'B',{b:1,fs:13});
 A.forEach((a,i)=>s+=tx(55,ya(i)+4,a,{fs:13}));B.forEach((b,j)=>s+=tx(W-55,yb(j)+4,b,{fs:13}));
 (o.pairs||[]).forEach(([i,j])=>s+=`<line x1="72" y1="${R(ya(i))}" x2="${W-74}" y2="${R(yb(j))}" stroke="${o.bad&&o.bad.some(p=>p[0]===i&&p[1]===j)?OR:INK}" stroke-width="1.8" marker-end="url(#ah${o.id||0})"/>`);
 return s+'</svg>'}
const fig=(svg,cap)=>`<div class="mlr-fig">${svg}${cap?`<div class="cap">${cap}</div>`:''}</div>`;
const table=(rows,head)=>`<div class="mlr-scroll"><table class="mlr-t">${head?`<tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>`:''}${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
const ul=items=>`<ul class="mlr-l">${items.map(i=>`<li>${i}</li>`).join('')}</ul>`;
/* exemplo resolvido: ex('Enunciado', ['passo 1','passo 2'], 'Resposta') */
const ex=(prompt,steps,ans,figure)=>`<div class="mlr-ex"><span class="lab">Exemplo resolvido</span><div>${prompt}</div>${figure||''}${steps&&steps.length?`<ol>${steps.map(s=>`<li>${s}</li>`).join('')}</ol>`:''}${ans?`<div class="mlr-ans">${ans}</div>`:''}</div>`;
const formula=(...lines)=>`<div class="mlr-formula">${lines.map(l=>`<p>${l}</p>`).join('')}</div>`;
const warn=t=>`<div class="mlr-warn"><b>⚠️ Erro frequente.</b> ${t}</div>`;
/* ───── montagem ───── */
function typeset(el){try{const M=root.MathJax;if(!M)return;const go=()=>M.typesetPromise&&M.typesetPromise([el]).catch(()=>{});if(M.startup&&M.startup.promise)M.startup.promise.then(go).catch(()=>{});else go()}catch(e){}}
const COLORS=['#315ee7','#d9480f','#2b8a3e','#7048e8','#c2255c','#0b7285','#a34700','#364fc7'];
const api={svg:{plot,arrows,ln,tx,fig},h:{table,ul,ex,formula,warn,fig,esc},_m:null,mount,open:(id)=>{if(api._m)api._m.open(id)},close:()=>{if(api._m)api._m.close()}};
function mount(cfg){
 if(api._m)return;
 const run=()=>{
  if(!document.getElementById('mlr-css')){const st=document.createElement('style');st.id='mlr-css';st.textContent=CSS;document.head.appendChild(st)}
  const allCards=cfg.cards;let cards=allCards;
  const wrap=document.createElement('div');wrap.className='mlr';wrap.hidden=true;wrap.id='mlr';
  wrap.innerHTML=`<div class="mlr-back" data-x="1"></div><aside class="mlr-panel" role="dialog" aria-modal="true" aria-label="Resumo — ${esc(cfg.title)}">
   <header class="mlr-head"><h2>📘 Resumo — ${esc(cfg.title)}${cfg.sub?`<small>${esc(cfg.sub)}</small>`:''}</h2><button type="button" data-print="1" title="Imprimir o resumo">🖨️ Imprimir</button><button type="button" data-x="1" aria-label="Fechar o resumo">✕ Fechar</button></header>
   <nav class="mlr-chips" aria-label="Temas do resumo">${cards.map(c=>`<button type="button" data-go="${c.id}">${c.ic||''} ${esc(c.short||c.t)}</button>`).join('')}</nav>
   <div class="mlr-tools"><button type="button" data-all="1">Abrir todos os cartões</button></div>
   <div class="mlr-body">${cards.map((c,i)=>`<details class="mlr-card" id="mlr-c-${c.id}" style="--c:${COLORS[i%COLORS.length]}"><summary><span class="ic">${c.ic||'📌'}</span><span class="tt">${c.t}</span></summary><div class="mlr-in">
     <p class="mlr-key">${c.key}</p>${c.formula||''}${c.fig||''}${c.ex||''}${c.warn?warn(c.warn):''}
     ${c.dyn?`<button type="button" class="mlr-dyn" data-dyn="${c.id}">🔄 Outro exemplo</button><div class="mlr-dynout" id="mlr-d-${c.id}" hidden></div>`:''}
   </div></details>`).join('')}<p class="mlr-foot">${cfg.foot||'Resumo de apoio ao estudo, de acordo com as Aprendizagens Essenciais. Os exemplos «Outro exemplo» são gerados pelo próprio módulo.'}</p></div></aside>`;
  document.body.appendChild(wrap);
  let opener=null,body=wrap.querySelector('.mlr-body'),chips=[...wrap.querySelectorAll('.mlr-chips button')];
  /* cartões por ano: c.y=[7,8,9] limita o cartão a esses anos; c.by={7:{...}} substitui campos num ano. Nunca se mostram aprendizagens de anos acima. */
  function curYear(){try{if(cfg.year){const y=cfg.year();if(y)return +y}
   for(const q of ['.yearBar [data-year].active','[data-year].active','[data-y].active','[data-year][aria-pressed="true"]']){const e=document.querySelector(q);if(e){const y=e.dataset.year||e.dataset.y;if(/^[789]$/.test(y))return +y}}
   for(const id of ['year','ano','testYear','yearSelect']){const e=document.getElementById(id);if(e&&/^[789]$/.test(e.value))return +e.value}
   const a=new URLSearchParams(location.search).get('ano');if(/^[789]$/.test(a||''))return +a}catch(e){}return cfg.yearDefault||null}
  function render(year){cards=allCards.filter(c=>!c.y||year==null||c.y.includes(year)).map(c=>c.by&&year&&c.by[year]?Object.assign({},c,c.by[year]):c);
   wrap.querySelector('.mlr-chips').innerHTML=cards.map(c=>`<button type="button" data-go="${c.id}">${c.ic||''} ${esc(c.short||c.t)}</button>`).join('');
   body.innerHTML=cards.map((c,i)=>`<details class="mlr-card" id="mlr-c-${c.id}" style="--c:${COLORS[i%COLORS.length]}"><summary><span class="ic">${c.ic||'📌'}</span><span class="tt">${c.t}</span></summary><div class="mlr-in"><p class="mlr-key">${c.key}</p>${c.formula||''}${c.fig||''}${c.ex||''}${c.warn?warn(c.warn):''}${c.dyn?`<button type="button" class="mlr-dyn" data-dyn="${c.id}">🔄 Outro exemplo</button><div class="mlr-dynout" id="mlr-d-${c.id}" hidden></div>`:''}</div></details>`).join('')+`<p class="mlr-foot">${cfg.foot||'Resumo de apoio ao estudo, de acordo com as Aprendizagens Essenciais. Os exemplos «Outro exemplo» são gerados pelo próprio módulo.'}</p>`;
   chips=[...wrap.querySelectorAll('.mlr-chips button')];const sm=wrap.querySelector('.mlr-head h2 small');if(sm&&cfg.subFor&&year)sm.textContent=cfg.subFor(year)}
  const det=id=>wrap.querySelector('#mlr-c-'+id);
  const dyn=id=>{const c=cards.find(x=>x.id===id);if(!c||!c.dyn)return;const out=wrap.querySelector('#mlr-d-'+id);let h='';try{h=c.dyn(curYear())}catch(e){h=''}
   out.hidden=false;out.innerHTML=h?`<span class="lab">Outro exemplo (gerado pelo módulo)</span>${h}`:'<span class="lab">Exemplo</span>Não foi possível gerar um exemplo agora. Tenta de novo.';typeset(out)};
  function vids(){try{const o=body.querySelector('.mlv');if(o)o.remove();const MV=window.MathLabVideos;if(!MV)return;const h=MV.html(null,curYear());if(h){body.insertAdjacentHTML('afterbegin',h);MV.bind(body)}}catch(e){}}
  function open(id){opener=document.activeElement;if(allCards.some(c=>c.y||c.by))render(curYear());vids();wrap.hidden=false;document.body.classList.add('mlr-lock');
   const target=id&&det(id)?det(id):(wrap.querySelector('.mlv')||wrap.querySelector('.mlr-card'));
   wrap.querySelectorAll('.mlr-card').forEach(d=>{if(d!==target&&!api._all)d.open=false});target.open=true;
   chips.forEach(b=>b.classList.toggle('on',b.dataset.go===(target.id.slice(6))));
   typeset(wrap);
   setTimeout(()=>{target.scrollIntoView({block:'start',behavior:'smooth'});if(id){target.classList.remove('flash');void target.offsetWidth;target.classList.add('flash')}wrap.querySelector('[data-x].mlr-head button,.mlr-head [data-x]').focus({preventScroll:true})},30)}
  function close(){wrap.hidden=true;document.body.classList.remove('mlr-lock');if(opener&&opener.focus)try{opener.focus()}catch(e){}}
  wrap.addEventListener('click',e=>{const t=e.target.closest('[data-x],[data-go],[data-dyn],[data-all],[data-print]');if(!t)return;
   if(t.dataset.x)close();else if(t.dataset.go){api._all=false;open(t.dataset.go)}else if(t.dataset.dyn)dyn(t.dataset.dyn);
   else if(t.dataset.all){const all=!api._all;api._all=all;wrap.querySelectorAll('.mlr-card').forEach(d=>d.open=all);t.textContent=all?'Fechar todos os cartões':'Abrir todos os cartões';if(all)typeset(wrap)}
   else if(t.dataset.print){document.body.classList.add('mlr-printing');wrap.querySelectorAll('.mlr-card').forEach(d=>{d.dataset.was=d.open?'1':'';d.open=true});typeset(wrap);setTimeout(()=>{window.print()},350)}});
  window.addEventListener('afterprint',()=>{document.body.classList.remove('mlr-printing');wrap.querySelectorAll('.mlr-card').forEach(d=>{if(d.dataset.was!==undefined){d.open=!!d.dataset.was;delete d.dataset.was}})});
  document.addEventListener('keydown',e=>{if(!wrap.hidden&&e.key==='Escape'){e.preventDefault();close()}});
  /* gerar o primeiro exemplo ao abrir um cartão com exemplos dinâmicos */
  wrap.addEventListener('toggle',e=>{const d=e.target;if(d.open&&d.classList.contains('mlr-card')){const id=d.id.slice(6),out=wrap.querySelector('#mlr-d-'+id);if(out&&out.hidden)dyn(id);if(!wrap.hidden)chips.forEach(b=>b.classList.toggle('on',b.dataset.go===id))}},true);
  /* botão de abertura */
  const bar=cfg.bar&&document.querySelector(cfg.bar),btn=document.createElement('button');btn.type='button';btn.className='mlr-open';btn.textContent='📘 Resumo';btn.setAttribute('aria-haspopup','dialog');
  if(bar){const strip=document.createElement('div');strip.className='mlr-strip print-hide';strip.appendChild(btn);bar.insertAdjacentElement('afterend',strip);btn.innerHTML='<span>📘 Resumo deste tema</span><small>cartões de estudo ›</small>'}else{btn.classList.add('mlr-float');document.body.appendChild(btn)}
  btn.addEventListener('click',()=>{api._all=false;open()});
  /* ligação «teoria deste tema» nos botões de ação */
  (cfg.theory||[]).forEach(sel=>document.querySelectorAll(sel).forEach(row=>{const b=document.createElement('button');b.type='button';b.className='mlr-theory';b.textContent='📘 Teoria deste tema';b.addEventListener('click',()=>{api._all=false;let id=null;try{id=cfg.topicOf&&cfg.topicOf()}catch(e){}open(id)});row.appendChild(b)}));
  api._m={open,close};
  /* ligação direta a partir da página de resumos: ?resumo=1 abre o painel */
  try{if(new URLSearchParams(location.search).get('resumo')==='1')setTimeout(()=>{api._all=false;open()},500)}catch(e){}
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
}
root.MathLabResumo=api;
})(typeof window!=='undefined'?window:globalThis);
