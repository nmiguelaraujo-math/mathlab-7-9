/* MathLab 7–9 · Laboratórios interativos · V1
   Um único ficheiro para todos os módulos: cada página declara o seu laboratório com
   <script defer src="MathLab_Labs_V1.js" data-lab="eq2"></script>.
   Não altera o motor nem as folhas de estilo das páginas existentes. */
(function(){'use strict';
const INK='#23364b',BLUE='#315ee7',OR='#d9480f',GR='#2b8a3e',GRID='#d5dde8',FILL='#eef3ff',FILL2='#fff1e6',FILL3='#e8f6ec';
const R=v=>Math.round(v*1e6)/1e6,fm=v=>String(R(v)).replace('.',','),sg=v=>v<0?'−'+fm(Math.abs(v)):fm(v),tn=v=>fm(v).replace(',','{,}'),tsg=v=>v<0?'-'+tn(Math.abs(v)):tn(v);
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const frTex=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;n/=g;d/=g;return d===1?String(n<0?'-'+Math.abs(n):n):(n<0?'-':'')+`\\frac{${Math.abs(n)}}{${d}}`};
const frTxt=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;n/=g;d/=g;return d===1?sg(n):sg(n)+'/'+d};
/* ───── ajudantes de SVG ───── */
const FF='font-family="Arial,sans-serif"';
const ln=(x1,y1,x2,y2,w=2,c=INK,d='')=>`<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${d?` stroke-dasharray="${d}"`:''}/>`;
const tx=(x,y,s,o={})=>`<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a||'middle'}" font-size="${o.fs||12}" ${o.b?'font-weight="700" ':''}${FF} fill="${o.c||INK}"${o.halo?' stroke="#fff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round"':''}>${esc(s)}</text>`;
const dot=(x,y,r=4,c=INK,open=false)=>`<circle cx="${R(x)}" cy="${R(y)}" r="${r}" fill="${open?'#fff':c}" stroke="${c}" stroke-width="2"/>`;
const rect=(x,y,w,h,f,s=INK,sw=1.6)=>`<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
let uid=0;
function plot(xmin,xmax,ymin,ymax,o={}){const W=o.W||440,H=o.H||290,l=34,t=12,r=14,b=26,pw=W-l-r,ph=H-t-b,X=x=>l+(x-xmin)/(xmax-xmin)*pw,Y=y=>t+(ymax-y)/(ymax-ymin)*ph,id='mlc'+(++uid),sx=o.sx||2,sy=o.sy||2;let g='';
  for(let x=Math.ceil(xmin/sx)*sx;x<=xmax;x+=sx){g+=ln(X(x),t,X(x),t+ph,1,GRID)+(x?tx(X(x),Y(0)>t+ph-12?t+ph+14:Y(0)+13,sg(x),{fs:10,c:'#6b7a90'}):'')}
  for(let y=Math.ceil(ymin/sy)*sy;y<=ymax;y+=sy){g+=ln(l,Y(y),l+pw,Y(y),1,GRID)+(y?tx(X(0)<l+14?l+16:X(0)-6,Y(y)+4,sg(y),{fs:10,c:'#6b7a90',a:'end'}):'')}
  g+=ln(l,Y(0),l+pw,Y(0),1.8,'#7b8aa0')+ln(X(0),t,X(0),t+ph,1.8,'#7b8aa0');
  return{X,Y,W,H,l,t,pw,ph,id,base:`<defs><clipPath id="${id}"><rect x="${l}" y="${t}" width="${pw}" height="${ph}"/></clipPath></defs>${g}`,clip:s=>`<g clip-path="url(#${id})">${s}</g>`,wrap:s=>`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(o.label||'Gráfico')}">${s}</svg>`}}
function nline(min,max,y,X,o={}){let g=ln(X(min),y,X(max),y,2,INK);for(let v=min;v<=max;v+=(o.step||1)){g+=ln(X(v),y-4,X(v),y+4,1.4,INK);if(!o.nolabel&&(v%(o.lstep||2)===0))g+=tx(X(v),y+17,sg(v),{fs:10.5,c:'#4a5b73'})}return g}
const css=`.mlLab{margin-top:18px;border:1px solid #dbe4f5;border-radius:16px;background:#fff;font-family:inherit}.mlLab>summary{cursor:pointer;padding:14px 16px;font-weight:800;color:#315ee7}.mlBody{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:16px;padding:0 16px 16px}@media(max-width:760px){.mlBody{grid-template-columns:minmax(0,1fr)}}.mlBox{border:1px solid #e1e8f7;border-radius:12px;padding:10px;margin-bottom:10px}.mlBox h4{margin:0 0 6px;font-size:1rem}.mlRow{display:grid;grid-template-columns:64px minmax(0,1fr) 46px;gap:8px;align-items:center;font-size:.95rem;margin:4px 0}.mlRow.sel{grid-template-columns:64px minmax(0,1fr)}.mlRow input[type=range]{width:100%}.mlRow select{width:100%;padding:6px;border:1px solid #c9d5ee;border-radius:8px;font:inherit;background:#fff}.mlRow output{font-weight:700;text-align:right;color:#23364b}.mlFig{display:flex;justify-content:center;margin:6px 0;overflow:hidden}.mlFig svg{max-width:100%;height:auto}.mlOut{border-radius:12px;padding:12px;background:#f3f6fd;font-weight:600;overflow-x:auto}.mlOut div{margin:6px 0}.mlTip{font-size:.88rem;color:#53647d;margin:6px 0 0;font-weight:400}.mlTable{border-collapse:collapse;font-size:.9rem;margin:6px 0}.mlTable td,.mlTable th{border:1px solid #d5dde8;padding:3px 8px;text-align:center}.mlOut mjx-container{max-width:100%;overflow-x:auto;overflow-y:hidden}.mlOut mjx-container[display=true]{margin:.4em 0!important}`;
function mount(cfg){
  if(document.getElementById('mlLab'))return;
  const st={};(cfg.controls||[]).forEach(c=>st[c.k]=c.value);
  const host=document.getElementById('freePanel')||document.querySelector('main')||document.body;
  const d=document.createElement('details');d.id='mlLab';d.className='mlLab';
  const grp=(cfg.groups||[{title:'Controlos',keys:(cfg.controls||[]).map(c=>c.k)}]);
  const ctl=k=>{const c=cfg.controls.find(x=>x.k===k);if(c.type==='select')return `<div class="mlRow sel"><label for="ml_${k}">${esc(c.label)}</label><select id="ml_${k}" data-k="${k}">${c.options.map(([v,l])=>`<option value="${esc(v)}"${String(v)===String(c.value)?' selected':''}>${esc(l)}</option>`).join('')}</select></div>`;
    return `<div class="mlRow"><label for="ml_${k}">${esc(c.label)}</label><input type="range" id="ml_${k}" data-k="${k}" min="${c.min}" max="${c.max}" step="${c.step||1}" value="${c.value}"><output id="mo_${k}">${(c.fmt||sg)(c.value)}</output></div>`};
  d.innerHTML=`<summary>🔬 ${esc(cfg.title)}</summary><div class="mlBody"><div>${grp.map((g,i)=>`<div class="mlBox"><h4 style="color:${[BLUE,OR,GR][i%3]}">${esc(g.title)}</h4>${g.keys.map(ctl).join('')}</div>`).join('')}${cfg.tip?`<p class="mlTip">${cfg.tip}</p>`:''}</div><div><div class="mlFig" id="mlFig"></div><div class="mlOut" id="mlOut"></div></div></div>`;
  host.appendChild(d);
  const upd=()=>{let r;try{r=cfg.render(st)}catch(e){console.warn('lab',e);r={svg:'',html:'<div>Valores indisponíveis.</div>'}}
    d.querySelector('#mlFig').innerHTML=r.svg||'';d.querySelector('#mlOut').innerHTML=(r.tex||[]).filter((t,i,a)=>i===0||t!==a[i-1]).map(t=>`<div>\\[${String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}\\]</div>`).join('')+(r.html||'');
    try{if(window.MathJax&&MathJax.typesetPromise){window.__mlTp=(window.__mlTp||Promise.resolve()).then(()=>MathJax.typesetPromise([d.querySelector('#mlOut')])).catch(()=>{});}}catch(e){}};
  d.querySelectorAll('[data-k]').forEach(el=>{el.addEventListener('input',()=>{const k=el.dataset.k,c=cfg.controls.find(x=>x.k===k);st[k]=el.tagName==='SELECT'?(isNaN(+el.value)?el.value:+el.value):+el.value;const o=d.querySelector('#mo_'+k);if(o)o.textContent=(c.fmt||sg)(st[k]);if(cfg.onchange)cfg.onchange(st,k);upd()})});
  d.addEventListener('toggle',()=>{if(d.open)upd()});
  /* só aparece no treino livre */
  const modes=[...document.querySelectorAll('[data-mode]')];
  if(modes.length){const sync=()=>{const a=modes.find(b=>b.classList.contains('active'));d.hidden=!!a&&/^(sheet|test|ficha|teste)/i.test(a.dataset.mode)};modes.forEach(b=>b.addEventListener('click',()=>setTimeout(sync,30)));sync()}
  window.__mlLab={st,upd,cfg};upd();
}
window.MathLabLab={mount,lib:{R,fm,sg,tn,tsg,gcd,frTex,frTxt,esc,ln,tx,dot,rect,plot,nline,INK,BLUE,OR,GR,FILL,FILL2,FILL3,GRID},labs:{}};
function init(){const s=document.currentScript||document.querySelector('script[data-lab]');const id=(document.querySelector('script[data-lab]')||s).dataset.lab;const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);const cfg=window.MathLabLab.labs[id];if(cfg)mount(cfg)}
window.MathLabLab.init=init;
})();
/* ═════════ LABORATÓRIOS ═════════ */
(function(){const L=window.MathLabLab,{R,fm,sg,tn,tsg,gcd,frTex,frTxt,esc,ln,tx,dot,rect,plot,nline,INK,BLUE,OR,GR,FILL,FILL2,FILL3}=L.lib;
const lin=(a,b,v='x')=>{let s='';if(a!==0)s+=(a===1?'':a===-1?'-':tn(a))+v;if(b!==0)s+=(b>0&&s?'+':'')+(b<0?'-':'')+tn(Math.abs(b));return s||'0'};
const fac=r=>r===0?'x':r>0?`(x-${r})`:`(x+${-r})`;
/* ═══ Equações do 1.º grau ═══ */
L.labs.eq1={title:'Laboratório — a equação como encontro de duas retas',tip:'Resolver ax + b = cx + d é descobrir onde as duas retas y = ax + b e y = cx + d se cruzam: a abcissa desse ponto é a solução. Retas paralelas nunca se cruzam (equação impossível); retas coincidentes cruzam-se em todos os pontos (equação possível indeterminada).',
 controls:[{k:'a',label:'a',min:-5,max:5,value:2},{k:'b',label:'b',min:-8,max:8,value:-3},{k:'c',label:'c',min:-5,max:5,value:-1},{k:'d',label:'d',min:-8,max:8,value:6}],groups:[{title:'Membro esquerdo: ax + b',keys:['a','b']},{title:'Membro direito: cx + d',keys:['c','d']}],
 render(s){const {a,b,c,d}=s,P=plot(-10,10,-12,12,{sx:2,sy:4,label:'Retas y=ax+b e y=cx+d'});
  const l1=P.clip(ln(P.X(-10),P.Y(-10*a+b),P.X(10),P.Y(10*a+b),2.8,BLUE)),l2=P.clip(ln(P.X(-10),P.Y(-10*c+d),P.X(10),P.Y(10*c+d),2.8,OR));let g=P.base+l1+l2,tex=[`${lin(a,b)}=${lin(c,d)}`],html='';
  if(a===c){if(b===d){html='<div>As retas <b>coincidem</b>: qualquer valor de x é solução. A equação é <b>possível indeterminada</b>.</div>';tex.push(`${lin(a-c,0)}=${d-b}\\ \\Rightarrow\\ 0=0`)}else{html='<div>As retas são <b>paralelas</b>: nunca se cruzam. A equação é <b>impossível</b>.</div>';tex.push(`0x=${d-b}\\ \\Rightarrow\\ 0=${d-b}\\ \\text{(falso)}`)}}
  else{const n=d-b,m=a-c,x=n/m,y=a*x+b;tex.push(`${lin(a,0)}-${c<0?'('+tn(c)+')':tn(c)}x=${d}-${b<0?'('+tn(b)+')':tn(b)}`,`${tn(m)}x=${tn(n)}`,`x=${frTex(n,m)}`);
   if(Math.abs(x)<=10&&Math.abs(y)<=12){g+=P.clip(ln(P.X(x),P.Y(y),P.X(x),P.Y(0),1.6,GR,'5 4'))+dot(P.X(x),P.Y(y),5,GR)+dot(P.X(x),P.Y(0),5,GR)+tx(P.X(x),P.Y(0)+(y>=0?16:-9),'x = '+frTxt(n,m),{b:1,fs:12,c:GR,halo:1})}
   html=`<div>As retas cruzam-se no ponto de abcissa <b>${frTxt(n,m)}</b>${Math.abs(x)>10||Math.abs(y)>12?' (fora da janela do gráfico)':''}.</div>`}
  return{svg:P.wrap(g),tex,html}}};
/* ═══ Equações do 2.º grau ═══ */
L.labs.eq2={title:'Laboratório — do produto de fatores à equação do 2.º grau',tip:'Escolhe as soluções r₁ e r₂ e o valor de a: a equação a(x − r₁)(x − r₂) = 0 desenvolve-se numa equação ax² + bx + c = 0, que se resolve pela lei do anulamento do produto ou pela fórmula resolvente. (A parábola é uma ampliação, só para visualizar as soluções.)',
 controls:[{k:'a',label:'a',type:'select',value:1,options:[[-3,'−3'],[-2,'−2'],[-1,'−1'],[1,'1'],[2,'2'],[3,'3']]},{k:'r1',label:'r₁',min:-6,max:6,value:-2},{k:'r2',label:'r₂',min:-6,max:6,value:3}],groups:[{title:'Equação factorizada',keys:['a','r1','r2']}],
 render(s){const {a,r1,r2}=s,b=-a*(r1+r2),c=a*r1*r2,D=b*b-4*a*c,sq=Math.abs(a)*Math.abs(r1-r2);
  const P=plot(-8,8,-12,12,{sx:2,sy:4,label:'Parábola'});let g=P.base;const pts=[];for(let i=0;i<=160;i++){const x=-8+i*0.1;pts.push(`${R(P.X(x))},${R(P.Y(a*x*x+b*x+c))}`)}
  g+=P.clip(`<polyline points="${pts.join(' ')}" fill="none" stroke="${BLUE}" stroke-width="2.8"/>`)+dot(P.X(r1),P.Y(0),5,OR)+(r1!==r2?dot(P.X(r2),P.Y(0),5,OR):'')+tx(P.X(r1),P.Y(0)+(a>0?16:-9),'x = '+sg(r1),{b:1,fs:12,c:OR,halo:1})+(r1!==r2?tx(P.X(r2),P.Y(0)+(a>0?16:-9),'x = '+sg(r2),{b:1,fs:12,c:OR,halo:1}):'');
  const tex=[`${a===1?'':a===-1?'-':a}${fac(r1)}${fac(r2)}=0`,`${lin(a,0).replace('x','x^2')}${b?(b>0?'+':'-')+(Math.abs(b)===1?'':tn(Math.abs(b)))+'x':''}${c?(c>0?'+':'-')+tn(Math.abs(c)):''}=0`,`\\Delta=b^2-4ac=(${tn(b)})^2-4\\times${a<0?'('+a+')':a}\\times${c<0?'('+tn(c)+')':tn(c)}=${tn(D)}`];
  const html=r1===r2?`<div>Δ = 0: a equação tem <b>uma única solução</b>, x = ${sg(r1)} (solução dupla).</div>`:`<div>Δ &gt; 0: duas soluções, <b>x = ${sg(r1)}</b> e <b>x = ${sg(r2)}</b>.</div>`;
  tex.push(`x=\\frac{${tsg(-b)}\\pm\\sqrt{${tn(D)}}}{${tn(2*a)}}=\\frac{${tsg(-b)}\\pm${tn(sq)}}{${tn(2*a)}}`);
  return{svg:P.wrap(g),tex,html:html+`<div>Lei do anulamento do produto: ${fac(r1)}=0 ou ${fac(r2)}=0.</div>`.replace(/\(x-(\d+)\)/g,'x − $1').replace(/\(x\+(\d+)\)/g,'x + $1')}}};
/* ═══ Inequações do 1.º grau ═══ */
L.labs.ineq={title:'Laboratório — a solução de uma inequação na reta real',tip:'Ao multiplicar ou dividir os dois membros por um número negativo, o sentido da desigualdade inverte-se. Experimenta mudar o sinal de a.',
 controls:[{k:'a',label:'a',type:'select',value:2,options:[-4,-3,-2,-1,1,2,3,4].map(v=>[v,String(v).replace('-','−')])},{k:'b',label:'b',min:-8,max:8,value:-3},{k:'c',label:'c',min:-8,max:8,value:5},{k:'op',label:'Sinal',type:'select',value:'<=',options:[['<','<'],['<=','≤'],['>','>'],['>=','≥']]}],groups:[{title:'Inequação  ax + b ⋚ c',keys:['a','b','c','op']}],
 render(s){const {a,b,c,op}=s,S={'<':'<','<=':'\\le','>':'>','>=':'\\ge'},Sf={'<':'>','<=':'\\ge','>':'<','>=':'\\le'},sym=S[op],n=c-b,v=n/a,flip=a<0,fo=flip?Sf[op]:S[op];
  const less=(op==='<'||op==='<=')!==flip,closed=op==='<='||op==='>=',X=x=>30+(x+10)/20*380,y=70;let g=nline(-10,10,y,X,{lstep:2});
  const vx=Math.max(-10,Math.min(10,v)),off=v<-10||v>10;
  if(!off||(less&&v>10)||(!less&&v<-10)){const x1=less?X(-10):X(Math.min(vx,10)),x2=less?X(Math.min(vx,10)):X(10);g+=ln(x1,y,x2,y,7,BLUE).replace('stroke-linecap="round"','stroke-linecap="butt"')+(less?tx(X(-10)+2,y-14,'◀',{fs:14,c:BLUE}):tx(X(10)-2,y-14,'▶',{fs:14,c:BLUE}))}
  if(!off)g+=dot(X(v),y,6,OR,!closed)+tx(X(v),y-16,frTxt(n,a),{b:1,fs:12,c:OR,halo:1});
  const svg=`<svg viewBox="0 0 440 120" width="440" height="120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reta real com a solução">${g}</svg>`;
  const L1=less?'\\left]-\\infty;':(closed?'\\left[':'\\left]'),R1=less?(closed?'\\right]':'\\right['):'+\\infty\\right[';
  const tex=[`${lin(a,b)}${sym}${tn(c)}`,`${lin(a,0)}${sym}${tn(n)}`,`x${fo}${frTex(n,a)}`,`S=${L1}${less?'':frTex(n,a)+';'}${less?frTex(n,a):''}${R1}`];
  return{svg,tex,html:`<div>${flip?'Como <b>a é negativo</b>, o sentido da desigualdade inverteu-se ao dividir por a.':'Como a é positivo, o sentido da desigualdade mantém-se.'}${off?' O valor-fronteira está fora da janela representada.':''}</div>`}}};
/* ═══ Intervalos ═══ */
const fmtI=I=>I.empty?'∅':`${I.lc?'[':']'}${fm(I.lo)} ; ${fm(I.hi)}${I.hc?']':'['}`,setb=I=>I.empty?'{ }':`{x ∈ ℝ : ${fm(I.lo)} ${I.lc?'≤':'<'} x ${I.hc?'≤':'<'} ${fm(I.hi)}}`;
function mkI(p,q,lc,hc){const lo=Math.min(p,q),hi=Math.max(p,q);return{lo,hi,lc:lc==='c',hc:hc==='c',empty:false}}
function inter(A,B){let lo,lc,hi,hc;if(A.lo>B.lo){lo=A.lo;lc=A.lc}else if(A.lo<B.lo){lo=B.lo;lc=B.lc}else{lo=A.lo;lc=A.lc&&B.lc}
  if(A.hi<B.hi){hi=A.hi;hc=A.hc}else if(A.hi>B.hi){hi=B.hi;hc=B.hc}else{hi=A.hi;hc=A.hc&&B.hc}
  const empty=lo>hi||(lo===hi&&!(lc&&hc));return{lo,hi,lc,hc,empty}}
function union(A,B){const I=inter(A,B),touch=(A.hi===B.lo&&(A.hc||B.lc))||(B.hi===A.lo&&(B.hc||A.lc));if(!I.empty||touch){let lo,lc,hi,hc;if(A.lo<B.lo||(A.lo===B.lo&&A.lc)){lo=A.lo;lc=A.lc}else{lo=B.lo;lc=B.lc}if(A.lo===B.lo)lc=A.lc||B.lc;if(A.hi>B.hi||(A.hi===B.hi&&A.hc)){hi=A.hi;hc=A.hc}else{hi=B.hi;hc=B.hc}if(A.hi===B.hi)hc=A.hc||B.hc;return[{lo,hi,lc,hc,empty:false}]}return[A,B].sort((x,y)=>x.lo-y.lo)}
L.labs.interv={title:'Laboratório — intervalos, interseção e reunião na reta real',tip:'Bolinha cheia = extremo incluído (intervalo fechado nesse extremo); bolinha vazia = extremo excluído. A interseção contém os pontos comuns; a reunião, os pontos que estão em pelo menos um dos intervalos.',
 controls:[{k:'p',label:'início',min:-8,max:8,value:-4},{k:'q',label:'fim',min:-8,max:8,value:2},{k:'lc',label:'extremo esq.',type:'select',value:'c',options:[['c','fechado ['],['o','aberto ]']]},{k:'hc',label:'extremo dir.',type:'select',value:'o',options:[['c','fechado ]'],['o','aberto [']]},
  {k:'r',label:'início',min:-8,max:8,value:0},{k:'s',label:'fim',min:-8,max:8,value:6},{k:'lc2',label:'extremo esq.',type:'select',value:'o',options:[['c','fechado ['],['o','aberto ]']]},{k:'hc2',label:'extremo dir.',type:'select',value:'c',options:[['c','fechado ]'],['o','aberto [']]},{k:'op',label:'Operação',type:'select',value:'i',options:[['i','Interseção  A ∩ B'],['u','Reunião  A ∪ B']]}],
 groups:[{title:'Intervalo A',keys:['p','q','lc','hc']},{title:'Intervalo B',keys:['r','s','lc2','hc2']},{title:'Operação',keys:['op']}],
 render(s){const A=mkI(s.p,s.q,s.lc,s.hc),B=mkI(s.r,s.s,s.lc2,s.hc2),X=x=>30+(x+10)/20*380;let g='',rows=[[A,'A',BLUE,28],[B,'B',OR,66]];
  const res=s.op==='i'?[inter(A,B)]:union(A,B),bar=(I,c,y)=>I.empty?'':ln(X(I.lo),y,X(I.hi),y,8,c).replace('stroke-linecap="round"','stroke-linecap="butt"')+dot(X(I.lo),y,6,c,!I.lc)+dot(X(I.hi),y,6,c,!I.hc);
  g+=nline(-10,10,126,X,{lstep:2});rows.forEach(([I,n,c,y])=>{g+=tx(14,y+4,n,{b:1,fs:13,c})+bar(I,c,y)});g+=tx(14,100,s.op==='i'?'∩':'∪',{b:1,fs:14,c:GR});res.forEach(I=>g+=bar(I,GR,98));
  const svg=`<svg viewBox="0 0 440 150" width="440" height="150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Intervalos na reta real">${g}</svg>`;
  const rs=res.every(I=>I.empty)?'∅':res.map(fmtI).join(' ∪ ');
  return{svg,tex:[],html:`<div><b>A</b> = ${fmtI(A)} = ${setb(A)}</div><div><b>B</b> = ${fmtI(B)} = ${setb(B)}</div><div><b>A ${s.op==='i'?'∩':'∪'} B</b> = ${rs}</div>${s.op==='i'&&res[0].empty?'<div>Os intervalos não têm pontos em comum.</div>':''}`}}};
/* ═══ Números inteiros ═══ */
L.labs.int={title:'Laboratório — adição e subtração na reta numérica',tip:'Somar um número positivo é andar para a direita; somar um negativo é andar para a esquerda. Subtrair é somar o simétrico: a − b = a + (−b).',
 controls:[{k:'a',label:'a',min:-10,max:10,value:-3},{k:'op',label:'Operação',type:'select',value:'+',options:[['+','Adição  a + b'],['-','Subtração  a − b']]},{k:'b',label:'b',min:-10,max:10,value:5}],groups:[{title:'Cálculo',keys:['a','op','b']}],
 render(s){const {a,b,op}=s,mv=op==='+'?b:-b,r=a+mv,X=x=>20+(x+20)/40*400,y=80;let g=nline(-20,20,y,X,{lstep:5});
  const arrow=(x1,x2,yy,c,l)=>{const dir=x2>=x1?1:-1;return ln(X(x1),yy,X(x2),yy,3.5,c)+(x1===x2?'':`<polygon points="${R(X(x2))},${yy} ${R(X(x2)-dir*10)},${yy-6} ${R(X(x2)-dir*10)},${yy+6}" fill="${c}"/>`)+tx((X(x1)+X(x2))/2,yy-10,l,{b:1,fs:12,c,halo:1})};
  g+=arrow(0,a,y-26,BLUE,'a = '+sg(a))+arrow(a,r,y-50,OR,(mv>=0?'+':'−')+Math.abs(mv))+dot(X(r),y,6,GR)+tx(X(r),y+34,'= '+sg(r),{b:1,fs:13,c:GR,halo:1});
  const svg=`<svg viewBox="0 0 440 130" width="440" height="130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reta numérica">${g}</svg>`;
  const A=a<0?`(${tn(a)})`:tn(a),B=b<0?`(${tn(b)})`:`(+${tn(b)})`;
  const tex=op==='+'?[`${A}+${B}=${tn(r)}`]:[`${A}-${B}=${A}+(${tsg(-b)})=${tn(r)}`];
  return{svg,tex,html:`<div>${op==='+'?(b>=0?'Soma de um positivo: avança '+b+' casa'+(b===1?'':'s')+' para a direita.':'Soma de um negativo: recua '+(-b)+' casa'+(b===-1?'':'s')+' para a esquerda.'):'Subtrair '+sg(b)+' equivale a somar '+sg(-b)+': '+(mv>=0?'avança '+mv+' para a direita.':'recua '+(-mv)+' para a esquerda.')}</div>`}}};
})();
(function(){const L=window.MathLabLab,{R,fm,sg,tn,tsg,gcd,frTex,frTxt,esc,ln,tx,dot,rect,plot,nline,INK,BLUE,OR,GR,FILL,FILL2,FILL3,GRID}=L.lib;
const svgw=(W,H,g,l)=>`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(l||'Figura')}">${g}</svg>`;
/* ═══ Potências ═══ */
const bp=(n,d,e)=>{let N=1n,D=1n;const pn=BigInt(n),pd=BigInt(d);for(let i=0;i<Math.abs(e);i++){N*=pn;D*=pd}return e<0?[D,N]:[N,D]};
const fr=(N,D)=>{if(D<0n){N=-N;D=-D}const g=(function g(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a})(N,D)||1n;N/=g;D/=g;return[N,D]};
const frt=([N,D])=>D===1n?(N<0n?'-'+(-N):String(N)):`${N<0n?'-':''}\\frac{${N<0n?-N:N}}{${D}}`;
L.labs.pot={title:'Laboratório — potências e as suas propriedades',tip:'Experimenta bases positivas e negativas, expoentes positivos, nulo e negativos. Repara: expoente negativo = inverso da potência; qualquer base não nula com expoente 0 dá 1.',
 controls:[{k:'p',label:'numer.',min:-5,max:5,value:2},{k:'q',label:'denom.',min:1,max:4,value:1},{k:'n',label:'n',min:-4,max:6,value:3},{k:'m',label:'m',min:-4,max:6,value:2}],groups:[{title:'Base  p/q',keys:['p','q']},{title:'Expoentes',keys:['n','m']}],
 render(s){const {p,q,n,m}=s,bT=q===1?(p<0?`(${p})`:String(p)):`\\left(${frTex(p,q)}\\right)`;if(p===0)return{svg:'',tex:[],html:'<div>Com base 0: 0<sup>n</sup> = 0 se n &gt; 0; para n ≤ 0 a potência <b>não está definida</b>. Escolhe outra base para explorar as propriedades.</div>'};
  const val=(e)=>fr(...bp(p,q,e)),exp=(e)=>{if(e===0)return `${bT}^{0}=1`;const k=Math.abs(e);const fac=Array(Math.min(k,6)).fill(q===1?(p<0?`(${p})`:p):`\\left(${frTex(p,q)}\\right)`).join('\\times')+(k>6?'\\times\\cdots':'');return e>0?`${bT}^{${e}}=${fac}=${frt(val(e))}`:`${bT}^{${e}}=\\frac{1}{${bT}^{${k}}}=${frt(val(e))}`};
  const tex=[exp(n),exp(m)],sum=n+m,dif=n-m;
  tex.push(`${bT}^{${n}}\\times${bT}^{${m}}=${bT}^{${n}+(${m})}=${bT}^{${sum}}=${frt(val(sum))}`);
  if(p!==0)tex.push(`${bT}^{${n}}\\div${bT}^{${m}}=${bT}^{${n}-(${m})}=${bT}^{${dif}}=${frt(val(dif))}`);
  tex.push(`\\left(${bT}^{${n}}\\right)^{${m}}=${bT}^{${n}\\times(${m})}=${bT}^{${n*m}}=${frt(val(n*m))}`);
  let g='';const k=Math.min(Math.abs(n),6);const lbl=q===1?String(p):`${p}/${q}`;
  if(n===0)g+=tx(220,50,'expoente 0 → resultado 1',{b:1,fs:15,c:GR});else for(let i=0;i<k;i++){g+=rect(20+i*68,20,60,44,i%2?FILL2:FILL)+tx(50+i*68,48,lbl,{b:1,fs:15})}
  g+=tx(220,98,n>0?`${Math.abs(n)} fator${Math.abs(n)===1?'':'es'} iguais a ${lbl} multiplicados`:n<0?`inverso de ${Math.abs(n)} fator${Math.abs(n)===1?'':'es'}`:'', {fs:12,c:'#53647d'});
  return{svg:svgw(440,115,g,'Fatores da potência'),tex,html:''}}};
/* ═══ Notação científica ═══ */
L.labs.nc={title:'Laboratório — o ponto decimal e a potência de 10',tip:'Em notação científica, o fator a·10ⁿ tem 1 ≤ a < 10. O expoente n diz quantas casas o ponto decimal se desloca: para a direita se n > 0, para a esquerda se n < 0.',
 controls:[{k:'m',label:'a',min:10,max:99,step:1,value:47,fmt:v=>fm(v/10)},{k:'e',label:'n',min:-9,max:9,value:5}],groups:[{title:'Número  a × 10ⁿ  (1 ≤ a < 10)',keys:['m','e']}],
 render(s){const mant=String(s.m),a=mant[0]+','+mant[1],digs=mant,pt=1+s.e;let str;if(s.e>=0){const need=Math.max(0,pt-digs.length);str=(digs+'0'.repeat(need)).slice(0,pt)+(digs.length+need>pt?','+(digs+'0'.repeat(need)).slice(pt):'')}else str='0,'+'0'.repeat(-pt)+digs;
  str=str.replace(/,0$/,'');const dec=str.replace(',','{,}');
  const chars=str.split(''),W=Math.min(34,400/chars.length),x0=(440-W*chars.length)/2;let g='';chars.forEach((c,i)=>{const isD=c===',';g+=(isD?'':rect(x0+i*W+1,34,W-2,40,'#fff',GRID,1.2))+tx(x0+i*W+W/2,62,c,{b:1,fs:Math.min(22,W*.75),c:isD?OR:INK})});
  g+=tx(220,20,s.e===0?'o ponto não se desloca':`o ponto decimal desloca-se ${Math.abs(s.e)} casa${Math.abs(s.e)===1?'':'s'} para a ${s.e>0?'direita':'esquerda'}`,{b:1,fs:13,c:OR})+tx(220,102,`${a} × 10${String(s.e).replace('-','−').replace(/[0-9−]/g,c=>({'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','−':'⁻'})[c])}`,{b:1,fs:16,c:BLUE});
  return{svg:svgw(440,118,g,'Casas decimais'),tex:[`${tn(s.m/10)}\\times10^{${s.e}}=${dec}`],html:`<div>Ordem de grandeza: 10<sup>${s.e<0?'−'+(-s.e):s.e}</sup>.</div>`}}};
/* ═══ Raízes ═══ */
L.labs.raiz={title:'Laboratório — raízes quadradas e cúbicas',tip:'A raiz quadrada de A é o comprimento do lado de um quadrado de área A. A raiz cúbica de V é o comprimento da aresta de um cubo de volume V.',
 controls:[{k:'kind',label:'Tipo',type:'select',value:2,options:[[2,'Raiz quadrada (área do quadrado)'],[3,'Raiz cúbica (volume do cubo)']]},{k:'N',label:'valor',min:1,max:150,value:20}],groups:[{title:'Escolhe',keys:['kind','N']}],
 render(s){const k=+s.kind,N=k===3?Math.min(s.N,125):s.N,root=Math.pow(N,1/k),fl=Math.floor(root+1e-9),perfect=Math.abs(Math.round(root)**k-N)<1e-9;let g='';
  if(k===2){const side=Math.min(150,root*20),x=(440-side)/2;g+=rect(x,15,side,side,FILL,BLUE,2.4)+tx(220,15+side/2+5,`área = ${N}`,{b:1,fs:15,c:BLUE})+tx(220,15+side+18,`lado = √${N} ≈ ${fm(Math.round(root*100)/100)}`,{b:1,fs:13,c:OR})}
  else{const u=Math.min(110,root*17),dx=u*.45,dy=u*.45,x=(440-u-dx)/2,y=20+dy;g+=`<polygon points="${R(x)},${R(y)} ${R(x+u)},${R(y)} ${R(x+u+dx)},${R(y-dy)} ${R(x+dx)},${R(y-dy)}" fill="#dbe6ff" stroke="${BLUE}" stroke-width="2"/>`+rect(x,y,u,u,FILL,BLUE,2.4)+`<polygon points="${R(x+u)},${R(y)} ${R(x+u+dx)},${R(y-dy)} ${R(x+u+dx)},${R(y+u-dy)} ${R(x+u)},${R(y+u)}" fill="#c8d8fb" stroke="${BLUE}" stroke-width="2"/>`+tx(x+u/2,y+u/2+5,`V = ${N}`,{b:1,fs:15,c:BLUE})+tx(220,y+u+22,`aresta = ∛${N} ≈ ${fm(Math.round(root*100)/100)}`,{b:1,fs:13,c:OR})}
  const sy=k===2?'\\sqrt':'\\sqrt[3]',hi=(fl+1)**k;
  const html=perfect?`<div>${N} é um <b>${k===2?'quadrado':'cubo'} perfeito</b>: ${fl}${k===2?'²':'³'} = ${N}.</div>`:`<div>${N} <b>não é</b> ${k===2?'quadrado':'cubo'} perfeito: ${fl}${k===2?'²':'³'} = ${fl**k} &lt; ${N} &lt; ${hi} = ${fl+1}${k===2?'²':'³'}.</div>`;
  return{svg:svgw(440,k===2?200:190,g,'Raiz'),tex:[perfect?`${sy}{${N}}=${fl}`:`${fl}<${sy}{${N}}<${fl+1},\\qquad ${sy}{${N}}\\approx${tn(Math.round(root*100)/100)}`],html}}};
/* ═══ Dízimas ═══ */
L.labs.diz={title:'Laboratório — da fração à dízima: divisão passo a passo',tip:'Uma fração irredutível tem dízima finita se o denominador só tiver os fatores primos 2 e 5; caso contrário, a dízima é infinita periódica. Os restos repetem-se: é por isso que surge o período.',
 controls:[{k:'p',label:'numer.',min:1,max:60,value:3},{k:'q',label:'denom.',min:2,max:60,value:7}],groups:[{title:'Fração  p/q',keys:['p','q']}],
 render(s){const {p,q}=s,g=gcd(p,q),np=p/g,nq=q/g;let r=np%nq,ip=Math.floor(np/nq),digs=[],seen=new Map(),rem=[],per=-1;while(r!==0&&per<0&&digs.length<60){if(seen.has(r)){per=seen.get(r);break}seen.set(r,digs.length);rem.push(r);r*=10;digs.push(Math.floor(r/nq));r%=nq}
  const fin=r===0&&per<0;let dec;if(fin)dec=digs.join('');else{dec=digs.slice(0,per).join('')+'\\overline{'+digs.slice(per).join('')+'}'}
  const val=`${ip}${dec?'{,}'+dec:''}`;let f2=nq,a2=0,a5=0;while(f2%2===0){f2/=2;a2++}while(f2%5===0){f2/=5;a5++}
  const rows=rem.slice(0,10).map((rm,i)=>`<tr><td>${i+1}</td><td>${rm}×10 = ${rm*10}</td><td>${Math.floor(rm*10/nq)}</td><td>${(rm*10)%nq}</td></tr>`).join('');
  const html=`<div>${g>1?`Fração irredutível: ${np}/${nq}. `:''}Denominador ${nq} = ${fin||f2===1?`2<sup>${a2}</sup>×5<sup>${a5}</sup>: só fatores 2 e 5 → <b>dízima finita</b>.`:`${nq}${a2||a5?'':''} com fator primo diferente de 2 e 5 → <b>dízima infinita periódica</b>${per>=0?` (período com ${digs.length-per} algarismo${digs.length-per===1?'':'s'})`:''}.`}</div><table class="mlTable"><tr><th>passo</th><th>resto×10</th><th>algarismo</th><th>novo resto</th></tr>${rows}</table>`;
  return{svg:'',tex:[`\\frac{${p}}{${q}}=${val}`],html}}};
/* ═══ Números racionais ═══ */
L.labs.rac={title:'Laboratório — frações na reta numérica e comparação',tip:'Duas frações podem ser comparadas escrevendo-as com o mesmo denominador (ou por produtos cruzados, com denominadores positivos). Na reta, a maior fica sempre mais à direita.',
 controls:[{k:'p1',label:'numer.',min:-12,max:12,value:3},{k:'q1',label:'denom.',min:1,max:12,value:4},{k:'p2',label:'numer.',min:-12,max:12,value:-5},{k:'q2',label:'denom.',min:1,max:12,value:6}],groups:[{title:'Fração A',keys:['p1','q1']},{title:'Fração B',keys:['p2','q2']}],
 render(s){const {p1,q1,p2,q2}=s,A=p1/q1,B=p2/q2,X=x=>30+(x+3)/6*380,y=84;let g=nline(-3,3,y,X,{lstep:1});
  const mk=(v,c,l,up)=>dot(X(Math.max(-3,Math.min(3,v))),y,6,c)+tx(X(Math.max(-3,Math.min(3,v))),y+(up?-16:36),l,{b:1,fs:12,c,halo:1});
  g+=mk(A,BLUE,frTxt(p1,q1),true)+mk(B,OR,frTxt(p2,q2),false);const cmp=p1*q2>p2*q1?'>':p1*q2<p2*q1?'<':'=';
  const pct=v=>fm(Math.round(v*10000)/100)+' %',mixed=(p,q)=>{const a=Math.abs(p),w=Math.floor(a/q),r=a%q;return r===0||w===0?'':`= ${p<0?'−':''}${w} ${r}/${q}`};
  return{svg:svgw(440,125,g,'Frações na reta'),tex:[`\\frac{${p1}}{${q1}}\\ ${cmp}\\ \\frac{${p2}}{${q2}}`,`\\frac{${p1}}{${q1}}=${frTex(p1,q1)}\\approx${tn(Math.round(A*1000)/1000)}\\qquad\\frac{${p2}}{${q2}}=${frTex(p2,q2)}\\approx${tn(Math.round(B*1000)/1000)}`],
   html:`<div>Com denominador comum ${q1*q2}: ${p1*q2}/${q1*q2} ${cmp} ${p2*q1}/${q1*q2}.</div><div>A = ${pct(A)} ${mixed(p1,q1)}; B = ${pct(B)} ${mixed(p2,q2)}</div>`}}};
/* ═══ Operações com números reais ═══ */
const TEXN={r2:'\\sqrt{2}',r3:'\\sqrt{3}',r5:'\\sqrt{5}',r7:'\\sqrt{7}',pi:'\\pi',phi:'\\frac{1+\\sqrt{5}}{2}',e:'e'};
const IRR={r2:['√2',Math.SQRT2],r3:['√3',Math.sqrt(3)],r5:['√5',Math.sqrt(5)],r7:['√7',Math.sqrt(7)],pi:['π',Math.PI],phi:['(1+√5)/2',(1+Math.sqrt(5))/2],e:['e',Math.E]};
L.labs.real={title:'Laboratório — aproximar um número irracional',tip:'Um número irracional tem dízima infinita não periódica: nunca é igual a nenhuma das suas aproximações decimais. Quantas mais casas decimais, mais pequeno é o intervalo e o erro.',
 controls:[{k:'num',label:'Número',type:'select',value:'r2',options:Object.entries(IRR).map(([k,v])=>[k,v[0]])},{k:'n',label:'casas',min:0,max:6,value:2}],groups:[{title:'Escolhe',keys:['num','n']}],
 render(s){const [name,v]=IRR[s.num],n=s.n,f=10**n,lo=Math.floor(v*f)/f,hi=lo+1/f,rd=Math.round(v*f)/f,X=x=>30+(x-lo)/(hi-lo)*380;let g=ln(30,70,410,70,2,INK)+ln(30,62,30,78,2)+ln(410,62,410,78,2)+dot(X(v),70,6,OR)+tx(30,95,fm(lo),{b:1,fs:12,c:BLUE})+tx(410,95,fm(hi),{b:1,fs:12,c:BLUE})+tx(X(v),52,name,{b:1,fs:13,c:OR,halo:1})+tx(220,25,`intervalo de amplitude 10^−${n} = ${fm(1/f)}`,{fs:12,c:'#53647d'})+dot(X(rd),70,3.5,GR)+tx(X(rd),112,'arred. '+fm(rd),{fs:11,c:GR});
  const dp=(x,k)=>x.toFixed(k).replace('.',',');
  return{svg:svgw(440,125,g,'Aproximações'),tex:[`${tn(lo)}<${TEXN[s.num]}<${tn(hi)}`],
   html:`<div>Aproximação por <b>defeito</b>: ${dp(lo,n)} · por <b>excesso</b>: ${dp(hi,n)}.</div><div>Arredondamento às ${n===0?'unidades':n===1?'décimas':n===2?'centésimas':n===3?'milésimas':'10<sup>−'+n+'</sup>'}: ${dp(rd,n)}.</div><div>Erro do arredondamento ≤ 0,5×10<sup>−${n}</sup> = ${fm(0.5/f)}. (Aqui: ≈ ${fm(+Math.abs(rd-v).toFixed(8))}.)</div>`}}};
})();
(function(){const L=window.MathLabLab,{R,fm,sg,tn,tsg,gcd,frTex,frTxt,esc,ln,tx,dot,rect,plot,nline,INK,BLUE,OR,GR,FILL,FILL2,FILL3,GRID}=L.lib;
const svgw=(W,H,g,l)=>`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(l||'Figura')}">${g}</svg>`;
/* ═══ Expressões algébricas: casos notáveis ═══ */
L.labs.expr={title:'Laboratório — os casos notáveis vistos como áreas',tip:'Cada produto notável é uma igualdade entre áreas: a mesma figura pode ser medida de duas maneiras. Os valores de a e b são comprimentos.',
 controls:[{k:'id',label:'Caso',type:'select',value:'sq',options:[['sq','(a + b)²'],['sd','(a − b)²'],['dif','(a + b)(a − b)']]},{k:'a',label:'a',min:2,max:9,value:6},{k:'b',label:'b',min:1,max:8,value:2}],groups:[{title:'Escolhe',keys:['id','a','b']}],
 render(s){let {a,b}=s;const id=s.id;let note='';if(id!=='sq'&&b>=a){b=a-1;note=`<div>Para este caso é preciso b &lt; a: usou-se b = ${b}.</div>`}
  const lab=(x,y,t,c=INK)=>tx(x,y,t,{b:1,fs:13,c});let g='';
  if(id==='sq'){const u=210/(a+b),x0=115,y0=14,A=a*u,B=b*u;g+=rect(x0,y0,A,A,FILL,BLUE,2)+rect(x0+A,y0,B,A,FILL2,OR,2)+rect(x0,y0+A,A,B,FILL2,OR,2)+rect(x0+A,y0+A,B,B,FILL3,GR,2)+lab(x0+A/2,y0+A/2+5,`a² = ${a*a}`,BLUE)+lab(x0+A+B/2,y0+A/2+5,`ab = ${a*b}`,OR)+lab(x0+A/2,y0+A+B/2+5,`ab = ${a*b}`,OR)+lab(x0+A+B/2,y0+A+B/2+4,`b² = ${b*b}`,GR)+tx(x0+A/2,y0-2,'a',{fs:12})+tx(x0+A+B/2,y0-2,'b',{fs:12})+tx(x0-8,y0+A/2,'a',{fs:12})+tx(x0-8,y0+A+B/2,'b',{fs:12})}
  else if(id==='sd'){const u=210/a,x0=115,y0=14,A=a*u,B=b*u,C=(a-b)*u;g+=rect(x0,y0,C,C,FILL,BLUE,2.4)+rect(x0+C,y0,B,C,FILL2,OR,2)+rect(x0,y0+C,C,B,FILL2,OR,2)+rect(x0+C,y0+C,B,B,FILL3,GR,2)+lab(x0+C/2,y0+C/2+5,`(a−b)² = ${(a-b)**2}`,BLUE)+lab(x0+C+B/2,y0+C/2+5,`b(a−b)`,OR)+lab(x0+C/2,y0+C+B/2+5,`b(a−b)`,OR)+lab(x0+C+B/2,y0+C+B/2+4,`b² = ${b*b}`,GR)+tx(x0+A/2,y0+A+16,`lado a = ${a}`,{fs:12})}
  else{const u=Math.min(190/a,190/(a+b)*1.0),A=a*u,B=b*u,C=(a-b)*u,x0=8,y0=14;g+=rect(x0,y0,A,C,FILL,BLUE,2)+rect(x0,y0+C,C,B,FILL2,OR,2)+`<rect x="${R(x0+C)}" y="${R(y0+C)}" width="${R(B)}" height="${R(B)}" fill="#fff" stroke="#8a98ab" stroke-width="1.5" stroke-dasharray="5 4"/>`+tx(x0+C+B/2,y0+C+B/2+4,`b² = ${b*b}`,{fs:11,c:'#6b7a90'})+lab(x0+A/2,y0+C/2+5,'a(a−b)',BLUE)+lab(x0+C/2,y0+C+B/2+5,'(a−b)b',OR)
   const x1=x0+A+34;g+=rect(x1,y0,A,C,FILL,BLUE,2)+rect(x1+A,y0,B,C,FILL2,OR,2)+lab(x1+A/2,y0+C/2+5,'a(a−b)',BLUE)+lab(x1+A+B/2,y0+C/2+5,'(a−b)b',OR)+tx(x1+(A+B)/2,y0+C+18,`largura a + b = ${a+b}`,{fs:12})+tx(x1-8,y0+C/2,`${a-b}`,{fs:12})+tx(x0+A/2,y0+A+16,'quadrado de lado a, sem o quadrado de lado b',{fs:11.5,c:'#53647d'})}
  const tex=id==='sq'?[`(${a}+${b})^2=${a}^2+2\\times${a}\\times${b}+${b}^2=${a*a}+${2*a*b}+${b*b}=${(a+b)**2}`,`(a+b)^2=a^2+2ab+b^2`]:id==='sd'?[`(${a}-${b})^2=${a}^2-2\\times${a}\\times${b}+${b}^2=${a*a}-${2*a*b}+${b*b}=${(a-b)**2}`,`(a-b)^2=a^2-2ab+b^2`]:[`(${a}+${b})(${a}-${b})=${a}^2-${b}^2=${a*a}-${b*b}=${a*a-b*b}`,`(a+b)(a-b)=a^2-b^2`];
  return{svg:svgw(440,id==='dif'?240:250,g,'Áreas e casos notáveis'),tex,html:note}}};
/* ═══ Funções 7.º ano: proporcionalidade direta ═══ */
L.labs.f7={title:'Laboratório — função de proporcionalidade direta  y = kx',tip:'O gráfico de uma função de proporcionalidade direta é uma reta que passa na origem. A constante k = y/x diz «quanto cresce y por cada unidade de x».',
 controls:[{k:'k',label:'k',min:-10,max:10,value:3,fmt:v=>sg(v/2)},{k:'x0',label:'x',min:-10,max:10,value:4,fmt:v=>sg(v/2)}],groups:[{title:'Constante e ponto',keys:['k','x0']}],
 render(s){const k=s.k/2,x=s.x0/2,P=plot(-6,6,-10,10,{sx:2,sy:2,label:'Reta y=kx'});let g=P.base+P.clip(ln(P.X(-6),P.Y(-6*k),P.X(6),P.Y(6*k),3,BLUE));const y=k*x;
  if(k!==0&&Math.abs(y)<=10){g+=ln(P.X(x),P.Y(0),P.X(x),P.Y(y),1.5,OR,'5 4')+ln(P.X(0),P.Y(y),P.X(x),P.Y(y),1.5,OR,'5 4')+dot(P.X(x),P.Y(y),5.5,OR)+tx(P.X(x)+8,P.Y(y)-8,`(${sg(x)} ; ${sg(y)})`,{b:1,fs:12,c:OR,halo:1})}
  const xs=[-3,-2,-1,0,1,2,3],tab=`<table class="mlTable"><tr><th>x</th>${xs.map(v=>`<td>${sg(v)}</td>`).join('')}</tr><tr><th>y</th>${xs.map(v=>`<td>${sg(v*k)}</td>`).join('')}</tr></table>`;
  const cls=k===0?'k = 0: a função é constante (y = 0); não é de proporcionalidade direta (k ≠ 0).':k>0?'k &gt; 0: a função é <b>crescente</b> (a reta «sobe»).':'k &lt; 0: a função é <b>decrescente</b> (a reta «desce»).';
  return{svg:P.wrap(g),tex:[`f(x)=${k===1?'':k===-1?'-':tn(k)}x`,k!==0&&x!==0?`k=\\frac{y}{x}=\\frac{${tn(y)}}{${tn(x)}}=${tn(k)}`:`f(${tsg(x)})=${tn(k)}\\times${x<0?'('+tn(x)+')':tn(x)}=${tsg(y)}`],html:`<div>${cls}</div>${tab}`}}};
/* ═══ Funções 8.º ano: função afim ═══ */
L.labs.f8={title:'Laboratório — função afim  f(x) = ax + b',tip:'a é o declive (quanto y varia por cada unidade de x) e b é a ordenada na origem (onde a reta corta o eixo dos yy). Se b = 0 a função é linear; se a = 0 é constante.',
 controls:[{k:'a',label:'a',min:-8,max:8,value:2,fmt:v=>sg(v/2)},{k:'b',label:'b',min:-8,max:8,value:-1},{k:'x0',label:'x',min:-10,max:10,value:3,fmt:v=>sg(v/2)}],groups:[{title:'Parâmetros',keys:['a','b']},{title:'Ponto da reta',keys:['x0']}],
 render(s){const a=s.a/2,b=s.b,x=s.x0/2,P=plot(-6,6,-10,10,{sx:2,sy:2,label:'Reta y=ax+b'});let g=P.base+P.clip(ln(P.X(-6),P.Y(-6*a+b),P.X(6),P.Y(6*a+b),3,BLUE));const y=a*x+b;
  g+=dot(P.X(0),P.Y(b),5,GR);if(a!==0&&Math.abs(b/a)<=6)g+=dot(P.X(-b/a),P.Y(0),5,GR);if(Math.abs(y)<=10)g+=ln(P.X(x),P.Y(0),P.X(x),P.Y(y),1.5,OR,'5 4')+dot(P.X(x),P.Y(y),5.5,OR)+tx(P.X(x)+8,P.Y(y)-8,`(${sg(x)} ; ${sg(y)})`,{b:1,fs:12,c:OR,halo:1});
  const kind=a===0?'função constante':b===0?'função linear (proporcionalidade direta)':'função afim (não linear)';
  const lin=`${a===0?'':(a===1?'':a===-1?'-':tn(a))+'x'}${b===0?(a===0?'0':''):(b>0&&a!==0?'+':'')+(b<0?'-':'')+tn(Math.abs(b))}`;
  const zero=a===0?(b===0?'todos os x são zeros':'sem zeros'):`x = ${sg(R(-b/a))}`;
  return{svg:P.wrap(g),tex:[`f(x)=${lin}`,`f(${tsg(x)})=${a===0?'':tn(a)+'\\times'+(x<0?'('+tn(x)+')':tn(x))+(b>=0?'+':'-')}${tn(Math.abs(b))}=${tsg(y)}`],
   html:`<div>${kind}. Declive <b>${sg(a)}</b> → ${a>0?'crescente':a<0?'decrescente':'constante'}. Ordenada na origem: <b>${sg(b)}</b>. Zero da função: <b>${zero}</b>.</div>`}}};
})();
window.MathLabLab&&window.MathLabLab.init();
