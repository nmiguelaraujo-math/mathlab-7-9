/* MathLab 7–9 · Sistemas de equações do 1.º grau (8.º ano) · V1 · geradores
   Sem dependências do DOM: pode ser testado fora do browser.
   Modelo: cada equação tem uma forma canónica {a,b,c} (ax+by=c, inteiros) usada para verificar, desenhar e corrigir. */
(function(root){'use strict';
const ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,pick=a=>a[ri(0,a.length-1)];
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=ri(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1};
const lcm=(a,b)=>a/gcd(a,b)*b;
const N=n=>n<0?`(${n})`:String(n);               // número a substituir
const sg=n=>n<0?'-':'+';
/* termo c·v (primeiro ou não); v='' → constante */
function term(c,v,first){if(c===0)return'';const m=Math.abs(c),body=v?(m===1?v:m+v):String(m);return first?(c<0?'-':'')+body:sg(c)+body}
function lin(a,b,k=0,names=['x','y']){let s='';[[a,names[0]],[b,names[1]],[k,'']].forEach(([c,v])=>{const t=term(c,v,s==='');if(t)s+=t});return s||'0'}
const fracTex=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;if(d<0){n=-n;d=-d}return d===1?String(n):`${n<0?'-':''}\\frac{${Math.abs(n)}}{${d}}`};
const pairTex=(x,y)=>`(${x},\\,${y})`;
const setTex=(x,y)=>`S=\\left\\{${pairTex(x,y)}\\right\\}`;
const cases=(e1,e2)=>`\\begin{cases}${e1}\\\\${e2}\\end{cases}`;
const levelName=['','Principiante','Intermédio','Especialista'];

/* ───────── formas de apresentação de uma equação ───────── */
/* devolve {tex,canon:{a,b,c},style} */
function eqStd(a,b,c){return{tex:`${lin(a,b)}=${c}`,canon:{a,b,c},style:'std'}}
function eqSwap(a,b,c){return{tex:`${c}=${lin(a,b)}`,canon:{a,b,c},style:'swap'}}
function eqMix(a,b,c){if(!a||!b)return eqStd(a,b,c);return{tex:`${term(a,'x',true)}=${c}${term(-b,'y')}`,canon:{a,b,c},style:'mix'}}
function eqIsoY(a,b,c){const m=-a*b,q=c*b;return{tex:`y=${lin(m,0,q,['x','y'])}`,canon:{a,b,c},style:'isoY',pivot:{v:'y',p:q,q:m}}}
function eqIsoX(a,b,c){const m=-b*a,q=c*a;return{tex:`x=${lin(0,m,q,['x','y'])}`,canon:{a,b,c},style:'isoX',pivot:{v:'x',p:q,q:m}}}
function eqParen(a,b,c){
  const useX=Math.abs(a)>=2,useY=Math.abs(b)>=2;if(!useX&&!useY)return eqStd(a,b,c);
  const p=pick([-4,-3,-2,-1,1,2,3,4]);
  if(useX&&(!useY||Math.random()<.6)){const inner=`x${sg(p)}${Math.abs(p)}`;
    return{tex:`${a===1?'':a===-1?'-':a}(${inner})${term(b,'y')}=${c+a*p}`,canon:{a,b,c},style:'paren'}}
  const inner=`y${sg(p)}${Math.abs(p)}`;
  return{tex:`${term(a,'x',true)}${b<0?'-':'+'}${Math.abs(b)===1?'':Math.abs(b)}(${inner})=${c+b*p}`.replace(/^\+/,''),canon:{a,b,c},style:'paren'};
}
function eqFracGroup(a,b,c){ // (ax+by)/d = c/d
  const ds=[2,3,4,5,6].filter(d=>c%d===0&&Math.abs(c/d)>=0);if(!ds.length)return eqStd(a,b,c);
  const d=pick(ds);return{tex:`\\frac{${lin(a,b)}}{${d}}=${c/d}`,canon:{a,b,c},style:'frac'}}
/* x/d1 + y/d2 = r (canónica por multiplicação pelo mmc) */
function eqFracSum(x0,y0){
  const d1=pick([2,3,4,5]);let d2=pick([2,3,4,5]);if(d2===d1)d2=d1===5?2:d1+1;
  const L=lcm(d1,d2),a=L/d1,b=L/d2,c=a*x0+b*y0,rn=c,rd=L;
  return{tex:`\\frac{x}{${d1}}+\\frac{y}{${d2}}=${fracTex(rn,rd)}`,canon:{a,b,c},style:'fracsum'}}

/* ───────── gerar um sistema com solução inteira ───────── */
const nzr=(lo,hi,avoid=[])=>{let n;do{n=ri(lo,hi)}while(n===0||avoid.includes(n));return n};
function coefs(level){const r=level===1?[-4,5]:level===2?[-5,6]:[-7,8];return r}
function makeSystem(level,family){
  const R=level===1?6:level===2?9:11;
  let x0,y0;do{x0=ri(-R,R);y0=ri(-R,R)}while(x0===y0||(level<3&&(x0===0||y0===0))||(x0===0&&y0===0));
  const [lo,hi]=coefs(level);
  for(let tries=0;tries<400;tries++){
    let a1=nzr(lo,hi),b1=nzr(lo,hi),a2=nzr(lo,hi),b2=nzr(lo,hi);
    if(Math.abs(a1*b2-a2*b1)===0)continue;
    const unit=[a1,b1,a2,b2].some(v=>Math.abs(v)===1);if(!unit)continue;
    if(gcd(a1,b1)>1&&level<3)continue;
    const c1=a1*x0+b1*y0,c2=a2*x0+b2*y0;
    let e1,e2;
    if(family==='direct'){
      if(Math.random()<.5){b1=pick([-1,1]);e1=eqIsoY(a1,b1,a1*x0+b1*y0)}else{a1=pick([-1,1]);e1=eqIsoX(a1,b1,a1*x0+b1*y0)}
      if(Math.abs(a1*b2-a2*b1)===0)continue;e2=eqStd(a2,b2,a2*x0+b2*y0);
      if(Math.abs(e1.canon.a)===0||Math.abs(e1.canon.b)===0)continue;
    }else if(family==='isolate'){
      const mk=(a,b,c)=>pick([eqStd,eqStd,eqStd,eqSwap,eqMix])(a,b,c);
      e1=mk(a1,b1,c1);e2=mk(a2,b2,c2);
    }else{ // reduce
      const choices=[(a,b,c)=>eqParen(a,b,c),(a,b,c)=>eqFracGroup(a,b,c),(a,b,c)=>eqStd(a,b,c)];
      const f1=pick(choices.slice(0,2)),f2=pick(choices);
      if(Math.random()<.35){e1=eqFracSum(x0,y0);a1=e1.canon.a;b1=e1.canon.b}else e1=f1(a1,b1,c1);
      e2=f2(a2,b2,c2);
      if(Math.abs(e1.canon.a*e2.canon.b-e2.canon.a*e1.canon.b)===0)continue;
      if(e1.style==='std'&&e2.style==='std')continue;
      if(![e1.canon,e2.canon].some(c=>Math.abs(c.a)===1||Math.abs(c.b)===1)){continue}
    }
    if(Math.abs(e1.canon.a*e2.canon.b-e2.canon.a*e1.canon.b)===0)continue;
    if(family==='isolate'&&[e1,e2].some(e=>e.style==='mix'&&false))continue;
    return{e1,e2,x0,y0,eqs:[e1.canon,e2.canon]};
  }
  return makeSystem(level,'isolate');
}

/* ───────── resolução por substituição (a partir das formas canónicas) ───────── */
function choosePivot(sys){
  const [E1,E2]=sys.eqs,pref=sys.e1.pivot||sys.e2.pivot;
  if(sys.e1.pivot)return{i:0,v:sys.e1.pivot.v};
  if(sys.e2.pivot)return{i:1,v:sys.e2.pivot.v};
  const cands=[];[[0,E1],[1,E2]].forEach(([i,e])=>{if(Math.abs(e.b)===1)cands.push({i,v:'y',w:Math.abs(e.a)});if(Math.abs(e.a)===1)cands.push({i,v:'x',w:Math.abs(e.b)})});
  cands.sort((p,q)=>p.i-q.i||p.w-q.w);return cands[0];
}
function isolate(e,v){ // v=p+q·w
  const u=v==='x'?e.a:e.b,o=v==='x'?e.b:e.a;return{p:u*e.c,q:-u*o,w:v==='x'?'y':'x'}}
function wrap(k,inner,first){ // k·(inner)
  if(k===0)return'';const m=Math.abs(k),body=(m===1?'':String(m))+`(${inner})`;return first?(k<0?'-':'')+body:sg(k)+body}
function substitution(sys,pv){
  const eq=sys.eqs[pv.i],other=sys.eqs[1-pv.i],{p,q,w}=isolate(eq,pv.v),v=pv.v;
  const inner=lin(v==='x'?q:0,v==='x'?0:q,p,['x','y']).replace(/^$/,'0'); // expressão em w
  const innerW=lin(w==='x'?q:0,w==='y'?q:0,p);
  const kv=v==='x'?other.a:other.b,kw=v==='x'?other.b:other.a;
  const substTex=v==='x'?`${wrap(kv,innerW,true)}${term(kw,'y')}=${other.c}`:`${term(kw,'x',true)}${wrap(kv,innerW,false)}=${other.c}`;
  const K=kv*q+kw,M=other.c-kv*p;
  return{p,q,w,v,innerW,kv,kw,K,M,substTex:substTex.replace(/^\+/,''),other}}
const evalLhs=(e,x,y)=>e.a*x+e.b*y;
function verifyLines(sys,x,y){return sys.eqs.map((e,i)=>`${lin(e.a,0).replace('x','x')?'':''}${e.a===0?'':(e.a===1?'':e.a===-1?'-':e.a+'\\times')+N(x)}${e.b===0?'':(e.b<0?'-':'+')+(Math.abs(e.b)===1?'':Math.abs(e.b)+'\\times')+N(y).replace(/^\((-?\d+)\)$/,(m0,n)=>n<0?`(${n})`:n)}=${e.c}`).map(s=>s)}
function numSub(e,x,y){ // 2\times3+(-1)=5
  let s='';if(e.a!==0){const k=Math.abs(e.a);s+=(e.a<0?'-':'')+(k===1?'':k+'\\times')+N(x)}
  if(e.b!==0){const k=Math.abs(e.b);s+=(s?(e.b<0?'-':'+'):(e.b<0?'-':''))+(k===1?'':k+'\\times')+N(y)}
  return `${s}=${e.a*x+e.b*y}`}
function solveSteps(sys){
  const {x0,y0}=sys,steps=[];
  const [E1,E2]=sys.eqs;
  const simplified=[sys.e1,sys.e2].some(e=>!['std','swap','mix','isoX','isoY'].includes(e.style))||[sys.e1,sys.e2].some(e=>['swap','mix'].includes(e.style));
  if(simplified){
    const f=e=>`${lin(e.a,e.b)}=${e.c}`;
    steps.push({t:'Escrever cada equação na forma ax + by = c',m:[cases(f(E1),f(E2))]});
  }
  const pv=choosePivot(sys),S=substitution(sys,pv),{p,q,w,v,K,M,kv,kw}=S;
  const pe=sys.eqs[pv.i];
  const iso=`${v}=${lin(w==='x'?q:0,w==='y'?q:0,p)}`;
  steps.push({t:`Resolver a ${pv.i+1}.ª equação em ordem a ${v}`,m:[iso]});
  steps.push({t:`Substituir ${v} na ${2-pv.i}.ª equação`,m:[S.substTex]});
  const exp=[];
  // expansão
  const parts=[];
  const termW=kv*q,termK=kv*p;
  const expTex=v==='x'?`${term(termW,'y',true)}${term(termK,'')}${term(kw,'y')}=${S.other.c}`:`${term(kw,'x',true)}${term(termW,'x')}${term(termK,'')}=${S.other.c}`;
  steps.push({t:'Aplicar a propriedade distributiva',m:[expTex.replace(/^\+/,'')]});
  steps.push({t:`Simplificar e resolver em ordem a ${w}`,m:[`${term(K,w,true)}=${M}`,K===1?`${w}=${M}`:K===-1?`${w}=${-M}`:`${w}=${fracTex(M,K)}`,...(Math.abs(K)>1?[`${w}=${M/K}`]:[])]});
  const w0=w==='x'?x0:y0,v0=v==='x'?x0:y0;
  steps.push({t:`Calcular ${v} substituindo ${w}=${w0}`,m:[`${v}=${q===0?'':(Math.abs(q)===1?(q<0?'-':''):q+'\\times')+(q===0?'':N(w0))}${term(p,'')}`.replace(/=\+/,'=')+`=${v0}`]});
  steps.push({t:'Verificar nas duas equações',m:[numSub(E1,x0,y0),numSub(E2,x0,y0)]});
  steps.push({t:'Conjunto-solução',m:[setTex(x0,y0)]});
  return {steps,pv,S};
}
function helpsFor(sys,pv,S){
  const [E1,E2]=sys.eqs;
  return[
    `Procura a equação e a incógnita mais fáceis de isolar (coeficiente 1 ou −1). Aqui, podes isolar \\(${pv.v}\\) na ${pv.i+1}.ª equação.`,
    `Substitui \\(${pv.v}\\) pela expressão obtida na ${2-pv.i}.ª equação, usando parênteses. Fica uma equação com uma só incógnita (\\(${S.w}\\)).`,
    `Resolve a equação em \\(${S.w}\\); depois substitui o valor encontrado para obter \\(${pv.v}\\). No fim, verifica nas duas equações.`
  ];
}

/* ───────── escolha múltipla: pares ───────── */
function pairOptions(x0,y0,sys){
  const set=new Set([`${x0}|${y0}`]),out=[[x0,y0,true]];
  const cands=[[y0,x0],[-x0,y0],[x0,-y0],[x0+1,y0],[x0,y0+1],[x0-1,y0],[x0,y0-1],[-x0,-y0],[x0+2,y0-1],[x0-1,y0+2]];
  for(const [a,b] of shuffle(cands)){if(out.length>=4)break;const k=`${a}|${b}`;if(set.has(k))continue;
    if(sys&&sys.eqs.every(e=>e.a*a+e.b*b===e.c))continue;set.add(k);out.push([a,b,false])}
  let t=1;while(out.length<4){const a=x0+t,b=y0-t,k=`${a}|${b}`;t++;if(!set.has(k)){set.add(k);out.push([a,b,false])}}
  const opts=shuffle(out);return{options:opts.map(o=>`\\(${setTex(o[0],o[1])}\\)`),correct:opts.findIndex(o=>o[2])};
}
function pairFeedback(sys,x,y){ // quais equações verificam
  const r=sys.eqs.map(e=>e.a*x+e.b*y===e.c);return r}

/* ───────── gráficos SVG ───────── */
const COL={r:'#315ee7',s:'#d9480f',pt:'#12805c'};
function windowFor(pts,minR=5,maxR=12){let R=minR;pts.forEach(([x,y])=>{R=Math.max(R,Math.abs(x)+2,Math.abs(y)+2)});R=Math.min(maxR,R);return{xmin:-R,xmax:R,ymin:-R,ymax:R}}
function clipLine(e,w){ // segmento da reta ax+by=c dentro da janela
  const pts=[];const {a,b,c}=e;
  const add=(x,y)=>{if(x>=w.xmin-1e-9&&x<=w.xmax+1e-9&&y>=w.ymin-1e-9&&y<=w.ymax+1e-9&&!pts.some(p=>Math.abs(p[0]-x)<1e-9&&Math.abs(p[1]-y)<1e-9))pts.push([x,y])};
  if(b!==0){add(w.xmin,(c-a*w.xmin)/b);add(w.xmax,(c-a*w.xmax)/b)}
  if(a!==0){add((c-b*w.ymin)/a,w.ymin);add((c-b*w.ymax)/a,w.ymax)}
  return pts.length>=2?[pts[0],pts[pts.length-1]]:null}
function graphSVG(o){
  const {lines=[],point=null,w=windowFor(point?[point]:[]),size=330,labelLines=true}=o;
  const pad=24,W=size,H=size,sx=(W-2*pad)/(w.xmax-w.xmin),sy=(H-2*pad)/(w.ymax-w.ymin);
  const X=x=>pad+(x-w.xmin)*sx,Y=y=>H-pad-(y-w.ymin)*sy;
  let s='';
  const step=(w.xmax-w.xmin)>14?2:1;
  for(let x=Math.ceil(w.xmin);x<=w.xmax;x++)s+=`<line x1="${X(x)}" y1="${Y(w.ymin)}" x2="${X(x)}" y2="${Y(w.ymax)}" stroke="#e3e9f5" stroke-width="${x%5===0?1.1:.6}"/>`;
  for(let y=Math.ceil(w.ymin);y<=w.ymax;y++)s+=`<line x1="${X(w.xmin)}" y1="${Y(y)}" x2="${X(w.xmax)}" y2="${Y(y)}" stroke="#e3e9f5" stroke-width="${y%5===0?1.1:.6}"/>`;
  s+=`<line x1="${X(w.xmin)}" y1="${Y(0)}" x2="${X(w.xmax)+4}" y2="${Y(0)}" stroke="#23364b" stroke-width="1.4"/><line x1="${X(0)}" y1="${Y(w.ymin)}" x2="${X(0)}" y2="${Y(w.ymax)-4}" stroke="#23364b" stroke-width="1.4"/>`;
  s+=`<polygon points="${X(w.xmax)+8},${Y(0)} ${X(w.xmax)+1},${Y(0)-3} ${X(w.xmax)+1},${Y(0)+3}" fill="#23364b"/><polygon points="${X(0)},${Y(w.ymax)-8} ${X(0)-3},${Y(w.ymax)-1} ${X(0)+3},${Y(w.ymax)-1}" fill="#23364b"/>`;
  for(let x=Math.ceil(w.xmin);x<=w.xmax;x+=1){if(x!==0&&x%step===0)s+=`<text x="${X(x)}" y="${Y(0)+12}" text-anchor="middle" font-size="9" fill="#53647d" font-family="Arial,sans-serif">${x}</text>`}
  for(let y=Math.ceil(w.ymin);y<=w.ymax;y+=1){if(y!==0&&y%step===0)s+=`<text x="${X(0)-4}" y="${Y(y)+3}" text-anchor="end" font-size="9" fill="#53647d" font-family="Arial,sans-serif">${y}</text>`}
  s+=`<text x="${X(w.xmax)+2}" y="${Y(0)-8}" font-size="11" fill="#23364b" font-style="italic" font-family="Arial,sans-serif">x</text><text x="${X(0)+8}" y="${Y(w.ymax)+4}" font-size="11" fill="#23364b" font-style="italic" font-family="Arial,sans-serif">y</text><text x="${X(0)-8}" y="${Y(0)+12}" text-anchor="end" font-size="9" fill="#53647d" font-family="Arial,sans-serif">0</text>`;
  lines.forEach((ln,i)=>{const seg=clipLine(ln.eq,w);if(!seg)return;const col=ln.color||(i===0?COL.r:COL.s);
    s+=`<line x1="${X(seg[0][0])}" y1="${Y(seg[0][1])}" x2="${X(seg[1][0])}" y2="${Y(seg[1][1])}" stroke="${col}" stroke-width="2.4" stroke-linecap="round"/>`;
    if(labelLines&&ln.label){const t=.86,lx=seg[0][0]+(seg[1][0]-seg[0][0])*(i===0?t:1-t),ly=seg[0][1]+(seg[1][1]-seg[0][1])*(i===0?t:1-t);
      s+=`<text x="${X(lx)+(i===0?-8:8)}" y="${Y(ly)+(i===0?-6:-6)}" font-size="13" font-weight="700" fill="${col}" font-family="Arial,sans-serif" text-anchor="middle">${ln.label}</text>`}});
  if(point){s+=`<circle cx="${X(point[0])}" cy="${Y(point[1])}" r="5.2" fill="${COL.pt}" stroke="#fff" stroke-width="1.6"/><text x="${X(point[0])+8}" y="${Y(point[1])-8}" font-size="11.5" font-weight="700" fill="${COL.pt}" font-family="Arial,sans-serif">(${String(point[0]).replace(".",",")}; ${String(point[1]).replace(".",",")})</text>`}
  return `<svg class="sysGraph" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfico com as retas do sistema" width="${W}" height="${H}">${s}</svg>`;
}
function sysGraph(sys,showPoint,labels=true){
  const w=windowFor(showPoint?[[sys.x0,sys.y0]]:[[sys.x0||0,sys.y0||0]]);
  return graphSVG({lines:[{eq:sys.eqs[0],label:'r'},{eq:sys.eqs[1],label:'s'}],point:showPoint?[sys.x0,sys.y0]:null,w,labelLines:labels});
}

/* ───────── construção de perguntas ───────── */
let uid=0;
function base(o){return Object.assign({id:'SIS-'+(++uid)+'-'+Math.random().toString(36).slice(2,6),level:1,helps:[],steps:[],figure:null,solutionFigure:null},o)}
function sysStatement(sys){return cases(sys.e1.tex,sys.e2.tex)}

function qSolve(level,family){
  family=family||(level===1?(Math.random()<.75?'direct':'isolate'):level===2?(Math.random()<.85?'isolate':'direct'):(Math.random()<.8?'reduce':'isolate'));
  const sys=makeSystem(level,family),{steps,pv,S}=solveSteps(sys),{x0,y0}=sys;
  const po=pairOptions(x0,y0,sys);
  const askX=Math.random()<.5;
  return base({level,training:'solve',family:'solve-'+family,familyLabel:{direct:'Substituição direta',isolate:'Isolar e substituir',reduce:'Simplificar e resolver'}[family],
    prompt:family==='reduce'?'Resolve o sistema. Simplifica primeiro cada equação.':'Resolve o sistema pelo método de substituição.',
    statementTex:sysStatement(sys),sys,inputKind:'pair',solution:{x:x0,y:y0},answer:setTex(x0,y0),steps,helps:helpsFor(sys,pv,S),
    solutionFigure:sysGraph(sys,true),
    mc:{options:po.options,correct:po.correct},
    fill:{prompt:`Resolve o sistema e indica o valor de ${askX?'x':'y'}.`,expected:askX?x0:y0},
    tf:(()=>{const truth=Math.random()<.5;let a=x0,b=y0;if(!truth){[a,b]=pick([[y0,x0],[x0,-y0],[-x0,y0],[x0+1,y0],[x0,y0+2]])}
      const isSol=sys.eqs.every(e=>e.a*a+e.b*b===e.c);return{prompt:`O par ordenado ${pairTexPlain(a,b)} é a solução do sistema?`,truth:isSol,explain:null}})()});
}
const pairTexPlain=(x,y)=>`\\(${pairTex(x,y)}\\)`;

function qVerify(level){
  const family='verify',sys=makeSystem(Math.max(1,Math.min(level,2)),'isolate'),{x0,y0}=sys;
  const kind=pick(['yes','no','half1','half2','swap']);
  let a=x0,b=y0;
  if(kind==='half1'){ // verifica só a 1.ª
    const E=sys.eqs[0];let t=0;do{const dx=ri(-3,3)||1;a=x0+dx*E.b;b=y0-dx*E.a;t++}while(sys.eqs.every(e=>e.a*a+e.b*b===e.c)&&t<10)}
  else if(kind==='half2'){const E=sys.eqs[1];let t=0;do{const dx=ri(-3,3)||1;a=x0+dx*E.b;b=y0-dx*E.a;t++}while(sys.eqs.every(e=>e.a*a+e.b*b===e.c)&&t<10)}
  else if(kind==='swap'){a=y0;b=x0}
  else if(kind==='no'){a=x0+ri(1,3);b=y0-ri(1,3)}
  const ok=sys.eqs.every(e=>e.a*a+e.b*b===e.c);
  const [E1,E2]=sys.eqs,r=[E1.a*a+E1.b*b===E1.c,E2.a*a+E2.b*b===E2.c];
  const steps=[{t:'Substituir x e y em cada equação',m:[`${numSub(E1,a,b).replace(/=(-?\d+)$/,`=${E1.a*a+E1.b*b}`)}${r[0]?'\\;=\\;'+E1.c+'\\;\\checkmark':'\\;\\neq\\;'+E1.c+'\\;\\times'}`,`${numSub(E2,a,b)}${r[1]?'\\;=\\;'+E2.c+'\\;\\checkmark':'\\;\\neq\\;'+E2.c+'\\;\\times'}`].map(s=>s.replace(/=(-?\d+)\\;(=|\\neq)\\;/,'$2'))},
    {t:'Conclusão',m:[ok?`\\text{O par verifica as duas equações: é solução.}`:`\\text{O par não verifica ${(!r[0]&&!r[1])?'nenhuma das equações':'a '+(r[0]?'2.ª':'1.ª')+' equação'}: não é solução.}`]}];
  const options=['É solução do sistema','Não é solução do sistema'];
  return base({level,training:'concepts',family:'concept-verify',familyLabel:'Verificar se um par é solução',
    prompt:`O par ordenado ${pairTexPlain(a,b)} é solução do sistema?`,statementTex:cases(sys.e1.tex,sys.e2.tex),sys,inputKind:'choice',
    answer:ok?'\\text{É solução}':'\\text{Não é solução}',steps,helps:[`Um par é solução se verificar as DUAS equações. Substitui \\(x=${a}\\) e \\(y=${b}\\) em cada uma.`],
    mc:{options,correct:ok?0:1},tf:{prompt:`O par ordenado ${pairTexPlain(a,b)} é solução do sistema?`,truth:ok,explain:null},
    solutionFigure:graphSVG({lines:[{eq:sys.eqs[0],label:'r'},{eq:sys.eqs[1],label:'s'}],point:[x0,y0],w:windowFor([[x0,y0],[a,b]])})});
}

/* classificação por declives */
function qClassify(level){
  const t=pick(['det','imp','indet','det','imp','indet']);
  const m1=nzr(-4,4),q1=ri(-6,6);let m2,q2,k=pick([1,1,2,-1,3]);
  if(t==='det'){m2=nzr(-4,4,[m1]);q2=ri(-6,6)}
  else if(t==='imp'){m2=m1;q2=q1+nzr(-5,5)}else{m2=m1;q2=q1}
  const e1={a:-m1,b:1,c:q1},e2={a:-m2*k,b:k,c:q2*k};
  const s1=Math.random()<.5?eqStd(e1.a,e1.b,e1.c):eqIsoY(e1.a,e1.b,e1.c),s2=Math.random()<.5?eqStd(e2.a,e2.b,e2.c):eqSwap(e2.a,e2.b,e2.c);
  const sys={e1:s1,e2:s2,eqs:[e1,e2]};
  let x0=null,y0=null;
  if(t==='det'){const dx=(q2-q1)/(m1-m2);x0=dx;y0=m1*dx+q1}
  const isInt=t!=='det'||(Number.isInteger(x0)&&Number.isInteger(y0));
  if(t==='det'&&!isInt){return qClassify(level)}
  const yform=(m,q)=>`y=${lin(m,0,q,['x','y'])}`;
  const sol=t==='det'?`\\text{As retas intersetam-se em }${pairTexPlain(x0,y0)}.`:null;
  const opts=['Uma solução (possível e determinado)','Nenhuma solução (impossível)','Infinitas soluções (possível e indeterminado)','Duas soluções'];
  const correct=t==='det'?0:t==='imp'?1:2;
  const steps=[{t:'Escrever as duas equações na forma y = mx + b',m:[`r:\\; ${yform(m1,q1)}`,`s:\\; ${yform(m2,q2)}`]},
    {t:'Comparar os declives (m) e as ordenadas na origem (b)',m:[t==='det'?`m_r=${m1}\\neq ${m2}=m_s`:`m_r=m_s=${m1}`,...(t==='det'?[]:[t==='imp'?`b_r=${q1}\\neq ${q2}=b_s`:`b_r=b_s=${q1}`])]},
    {t:'Conclusão',m:[t==='det'?`\\text{Declives diferentes: retas concorrentes — uma solução.}`:t==='imp'?`\\text{Declives iguais e ordenadas diferentes: retas paralelas — nenhuma solução.}`:`\\text{Declives e ordenadas iguais: retas coincidentes — infinitas soluções.}`]}];
  if(t==='det')steps.push({t:'Solução',m:[setTex(x0,y0)]});
  const ans=['\\text{Uma solução}','\\text{Nenhuma solução}','\\text{Infinitas soluções}'][correct];
  const w=windowFor(t==='det'?[[x0,y0]]:[[0,q1],[0,q2]],6,12);
  return base({level,training:'geometry',family:'geo-classify-'+t,familyLabel:'Número de soluções',
    prompt:'Sem resolver o sistema, indica quantas soluções tem. Compara os declives e as ordenadas na origem.',
    statementTex:cases(s1.tex,s2.tex),sys:{...sys,x0,y0,type:t},inputKind:'choice',answer:ans,steps,
    helps:['Escreve cada equação na forma \\(y=mx+b\\). O declive é \\(m\\) e a ordenada na origem é \\(b\\).','Declives diferentes → retas concorrentes. Declives iguais → retas paralelas (ordenadas diferentes) ou coincidentes (ordenadas iguais).'],
    mc:{options:opts,correct},
    tf:(()=>{const k=ri(0,2);return{prompt:['O sistema tem uma única solução.','O sistema não tem solução.','O sistema tem infinitas soluções.'][k],truth:k===correct,explain:null}})(),
    solutionFigure:graphSVG({lines:[{eq:e1,label:'r'},{eq:e2,label:'s'}],point:t==='det'?[x0,y0]:null,w})});
}

/* ler a solução de um gráfico */
function qGraphRead(level){
  let x0,y0;do{x0=ri(-5,5);y0=ri(-5,5)}while(x0===y0||x0===0||y0===0);
  let m1,m2,q1,q2,tries=0;
  do{m1=nzr(-3,3);m2=nzr(-3,3,[m1]);q1=y0-m1*x0;q2=y0-m2*x0;tries++}while((Math.abs(q1)>8||Math.abs(q2)>8)&&tries<200);
  const e1={a:-m1,b:1,c:q1},e2={a:-m2,b:1,c:q2};
  const k=level>=2?pick([1,2,-1]):1;const f1=eqStd(e1.a,e1.b,e1.c),f2=level>=3?eqSwap(e2.a*k,e2.b*k,e2.c*k):eqStd(e2.a*k,e2.b*k,e2.c*k);
  const E2={a:e2.a*k,b:e2.b*k,c:e2.c*k};
  const sys={e1:f1,e2:f2,eqs:[e1,E2],x0,y0};
  const po=pairOptions(x0,y0,sys);
  const w=windowFor([[x0,y0]],6,12);
  const steps=[{t:'Ler as coordenadas do ponto de interseção das retas',m:[`x=${x0}\\quad\\text{e}\\quad y=${y0}`]},
    {t:'Verificar nas duas equações',m:[numSub(e1,x0,y0),numSub(E2,x0,y0)]},{t:'Conjunto-solução',m:[setTex(x0,y0)]}];
  return base({level,training:'geometry',family:'geo-read',familyLabel:'Ler a solução no gráfico',
    prompt:'As retas r e s representam as equações do sistema. Observa o gráfico e indica a solução.',
    statementTex:cases(`r:\\; ${f1.tex}`,`s:\\; ${f2.tex}`),
    figure:graphSVG({lines:[{eq:e1,label:'r'},{eq:E2,label:'s'}],point:null,w}),solutionFigure:graphSVG({lines:[{eq:e1,label:'r'},{eq:E2,label:'s'}],point:[x0,y0],w}),
    sys,inputKind:'pair',solution:{x:x0,y:y0},answer:setTex(x0,y0),steps,
    helps:['A solução de um sistema é o ponto onde as duas retas se cruzam.','Lê a abcissa (x) no eixo horizontal e a ordenada (y) no eixo vertical.'],
    mc:{options:po.options,correct:po.correct},fill:{prompt:'Observa o gráfico e indica o valor de x da solução.',expected:x0},
    tf:(()=>{const ok=Math.random()<.5;const [a,b]=ok?[x0,y0]:pick([[y0,x0],[x0,-y0],[-x0,y0],[x0+1,y0]]);return{prompt:`O par ordenado ${pairTexPlain(a,b)} é a solução do sistema representado?`,truth:ok,explain:null}})()});
}

/* associar gráfico e sistema */
function qGraphMatch(level){
  let x0,y0;do{x0=ri(-4,4);y0=ri(-4,4)}while(x0===y0||x0===0||y0===0);
  let m1,m2,q1,q2,tries=0;
  do{m1=nzr(-2,2);m2=nzr(-2,2,[m1]);q1=y0-m1*x0;q2=y0-m2*x0;tries++}while((Math.abs(q1)>6||Math.abs(q2)>6)&&tries<200);
  const mk=(ma,qa,mb,qb)=>cases(`y=${lin(ma,0,qa,['x','y'])}`,`y=${lin(mb,0,qb,['x','y'])}`);
  const correct=mk(m1,q1,m2,q2);
  const dist=[mk(-m1,q1,m2,q2),mk(m1,-q1,m2,q2),mk(m1,q1,-m2,q2),mk(m1,q1,m2,-q2),mk(m2,q2,m1,q1+1),mk(m1,q1+1,m2,q2)].filter(s=>s!==correct&&s!==mk(m2,q2,m1,q1));
  const options=[correct,...[...new Set(dist)].slice(0,3)];
  while(options.length<4)options.push(mk(m1+options.length,q1,m2,q2));
  const idx=shuffle(options.map((o,i)=>[o,i===0]));
  const e1={a:-m1,b:1,c:q1},e2={a:-m2,b:1,c:q2},w=windowFor([[x0,y0]],6,12);
  return base({level,training:'geometry',family:'geo-match',familyLabel:'Associar gráfico e sistema',
    prompt:'Qual dos sistemas é representado graficamente pelas retas r (azul) e s (laranja)?',statementTex:null,
    figure:graphSVG({lines:[{eq:e1,label:'r'},{eq:e2,label:'s'}],point:null,w}),solutionFigure:graphSVG({lines:[{eq:e1,label:'r'},{eq:e2,label:'s'}],point:[x0,y0],w}),
    sys:{eqs:[e1,e2],x0,y0},inputKind:'choice',answer:correct,
    steps:[{t:'Ler o declive e a ordenada na origem de cada reta',m:[`r:\\; m=${m1},\\; b=${q1}`,`s:\\; m=${m2},\\; b=${q2}`]},{t:'Escrever as equações y = mx + b',m:[correct]},{t:'Verificar o ponto de interseção',m:[`${pairTex(x0,y0)}\\;\\text{verifica as duas equações}`]}],
    helps:['O declive é a variação de y quando x aumenta 1 unidade. A ordenada na origem é o valor de y onde a reta corta o eixo vertical.'],
    mc:{options:idx.map(o=>`\\(${o[0]}\\)`),correct:idx.findIndex(o=>o[1]),small:true}});
}

/* conceitos (verdadeiro/falso) */
const CONCEPT_TF=[
 ['Um sistema de duas equações do 1.º grau a duas incógnitas pode ter exatamente duas soluções.',false,'Duas retas distintas têm no máximo um ponto comum. Se tivessem dois, seriam coincidentes e haveria infinitas soluções.'],
 ['Se as duas retas têm o mesmo declive e ordenadas na origem diferentes, o sistema é impossível.',true,'São retas paralelas distintas: não têm pontos comuns.'],
 ['Um par ordenado é solução de um sistema se verificar pelo menos uma das equações.',false,'Tem de verificar as duas equações em simultâneo.'],
 ['Trocar a ordem das equações de um sistema não altera a sua solução.',true,'As equações continuam as mesmas; só mudou a ordem em que são escritas.'],
 ['Para resolver um sistema basta determinar o valor de uma das incógnitas.',false,'A solução é um par ordenado: é preciso determinar as duas incógnitas.'],
 ['Graficamente, a solução de um sistema é o ponto de interseção das retas que representam as equações.',true,'As coordenadas desse ponto verificam as duas equações.'],
 ['Se as duas equações representam a mesma reta, o sistema tem infinitas soluções.',true,'Todos os pontos da reta verificam as duas equações.'],
 ['Multiplicar os dois membros de uma equação por um número diferente de zero origina uma equação equivalente.',true,'Princípio de equivalência: a solução não se altera.'],
 ['O par (0, 0) é solução de qualquer sistema de duas equações do 1.º grau.',false,'Só é solução se verificar as duas equações; por exemplo, não verifica x + y = 1.'],
 ['Duas retas com declives diferentes intersetam-se sempre num único ponto.',true,'Retas não paralelas são concorrentes: têm exatamente um ponto comum.'],
 ['Se, ao resolver, se obtém 0 = 5, o sistema é impossível.',true,'Uma igualdade falsa significa que não existe nenhum par que verifique as duas equações.'],
 ['Se, ao resolver, se obtém 0 = 0, o sistema não tem solução.',false,'Obter 0 = 0 significa que as equações são equivalentes: há infinitas soluções.']
];
function qConceptTF(level){
  const [s,t,e]=pick(CONCEPT_TF);
  return base({level,training:'concepts',family:'concept-tf',familyLabel:'Verdadeiro ou falso',prompt:'Indica se a afirmação é verdadeira ou falsa.',statementHtml:s,
    inputKind:'choice',answer:t?'\\text{Verdadeira}':'\\text{Falsa}',steps:[{t:t?'Afirmação verdadeira':'Afirmação falsa',m:[],text:e}],helps:['Pensa nas retas que representam as equações e no número de pontos que podem ter em comum.'],
    mc:{options:['Verdadeira','Falsa'],correct:t?0:1,short:true},tf:{prompt:'Indica se a afirmação é verdadeira ou falsa.',truth:t,explain:e,statement:s,static:true}});
}

/* análise de erros */
function qError(level){
  const kind=pick(['distrib','sign','same','half','swap']);
  let sys,steps=[],stmt,diag,wrongs;
  if(kind==='distrib'){
    let tries=0,a2,b2,c2,p,q;
    do{sys=makeSystem(2,'isolate');const E=sys.eqs;
      // eq1 com coeficiente unitário em x
      tries++;
      const e1=E.find(e=>Math.abs(e.a)===1),e2=E.find(e=>e!==e1);if(!e1||!e2)continue;
      if(Math.abs(e2.a)<2||e2.b===0)continue;
      const u=e1.a;p=u*e1.c;q=-u*e1.b;a2=e2.a;b2=e2.b;c2=e2.c;
      if(q===0||p===0)continue;sys.e1=eqStd(e1.a,e1.b,e1.c);sys.e2=eqStd(e2.a,e2.b,e2.c);break}while(tries<400);
    if(!sys.e1||!a2||p===undefined)return qError(level);
    const inner=lin(0,q,p,['x','y']);
    const wrongExp=`${term(a2*q,'y',true)}${term(p,'')}${term(b2,'y')}=${c2}`;
    const rightExp=`${term(a2*q,'y',true)}${term(a2*p,'')}${term(b2,'y')}=${c2}`;
    stmt=`\\begin{aligned}&${sys.e1.tex}\\;\\Rightarrow\\; x=${inner}\\\\ &${a2===1?'':a2===-1?'-':a2}(${inner})${term(b2,'y')}=${c2}\\;\\Rightarrow\\; ${wrongExp}\\end{aligned}`;
    diag='Não multiplicou todos os termos do parêntese pelo coeficiente de x (propriedade distributiva).';
    wrongs=['Isolou incorretamente a incógnita x na 1.ª equação.','Substituiu x na equação de onde o isolou.','Somou termos que não são semelhantes.'];
    steps=[{t:'Substituir x na 2.ª equação',m:[`${a2===1?'':a2===-1?'-':a2}(${inner})${term(b2,'y')}=${c2}`]},{t:'Aplicar a propriedade distributiva a todos os termos do parêntese',m:[rightExp]},{t:'Erro do aluno',m:[`\\text{O termo }${p}\\text{ não foi multiplicado por }${a2}.`]}];
  }else if(kind==='sign'){
    let e;do{sys=makeSystem(2,'isolate');e=sys.eqs.find(e=>e.a===1&&e.b!==0)}while(!e);
    const wrongRhs=`${e.c}${term(e.b,'y')}`,rightRhs=`${e.c}${term(-e.b,'y')}`;
    stmt=`${lin(1,e.b)}=${e.c}\\;\\Rightarrow\\; x=${wrongRhs}`;
    diag='Ao passar um termo para o outro membro, deve trocar-se o seu sinal.';
    wrongs=['Devia ter dividido os dois membros por y.','Trocou x por y.','Esqueceu-se de passar o termo constante.'];
    steps=[{t:'Isolar x passando o termo em y para o 2.º membro (troca de sinal)',m:[`x=${rightRhs}`]},{t:'Erro do aluno',m:[`\\text{O termo }${term(e.b,'y',true)}\\text{ passou para o 2.º membro sem trocar o sinal.}`]}];
    sys.e1=eqStd(e.a,e.b,e.c);
  }else if(kind==='same'){
    let e,o;do{sys=makeSystem(2,'isolate');e=sys.eqs.find(e=>e.a===1&&e.b!==0)}while(!e);
    const ex=`${e.c}${term(-e.b,'y')}`;
    stmt=`\\begin{aligned}&${lin(1,e.b)}=${e.c}\\;\\Rightarrow\\; x=${ex}\\\\&\\text{Substituindo na }1.ª\\text{ equação: }(${ex})${term(e.b,'y')}=${e.c}\\;\\Rightarrow\\;${e.c}=${e.c}\\end{aligned}`;
    diag='Substituiu x na mesma equação de onde o isolou; devia substituir na outra equação.';
    wrongs=['Isolou incorretamente a incógnita x.','Não aplicou a propriedade distributiva.','Trocou a ordem das incógnitas.'];
    steps=[{t:'A substituição deve fazer-se na OUTRA equação',m:[`\\text{Obter }${e.c}=${e.c}\\text{ não ajuda: a igualdade é sempre verdadeira.}`]}];
    sys.e1=eqStd(e.a,e.b,e.c);
  }else if(kind==='half'){
    sys=makeSystem(2,'isolate');
    stmt=`${cases(sys.e1.tex,sys.e2.tex)}\\;\\Rightarrow\\; y=${sys.y0}\\;\\Rightarrow\\; S=\\left\\{${sys.y0}\\right\\}`;
    diag='A solução é um par ordenado: faltou calcular o valor de x.';
    wrongs=['O valor de y está errado.','Devia ter escrito o conjunto-solução vazio.','O sistema é indeterminado.'];
    steps=[{t:'Calcular também x e escrever o par ordenado',m:[setTex(sys.x0,sys.y0)]}];
  }else{
    sys=makeSystem(2,'isolate');
    stmt=`${cases(sys.e1.tex,sys.e2.tex)}\\;\\Rightarrow\\; x=${sys.x0},\\; y=${sys.y0}\\;\\Rightarrow\\; S=\\left\\{${pairTex(sys.y0,sys.x0)}\\right\\}`;
    diag='Escreveu o par com as coordenadas trocadas: o par ordenado é (x, y), por esta ordem.';
    wrongs=['O valor de x está errado.','O valor de y está errado.','Devia ter escrito x = y.'];
    steps=[{t:'Escrever o par na ordem (x, y)',m:[setTex(sys.x0,sys.y0)]}];
  }
  const opts=shuffle([[diag,true],...wrongs.map(w=>[w,false])]);
  return base({level,training:'concepts',family:'concept-error-'+kind,familyLabel:'Análise de erros',prompt:'Um aluno resolveu assim. Identifica o erro cometido.',
    statementTex:stmt,sys,inputKind:'choice',answer:`\\text{${diag.replace(/[{}]/g,'')}}`,answerText:diag,steps,helps:['Repete a resolução passo a passo e compara com a do aluno: em que linha deixam de coincidir?'],
    mc:{options:opts.map(o=>o[0]),correct:opts.findIndex(o=>o[1]),text:true},tf:null});
}

/* problemas */
function eur(n){return String(n).replace('.',',')+' €'}
const P={};
P.sumdiff=l=>{const y=ri(l===1?3:6,l===1?12:20),d=ri(2,9),x=y+d,S=x+y;const [nm1,nm2]=pick([['o Rui','a Ana'],['o pai','a filha'],['o Tomás','a Inês']]);
  return pb(l,'idades',`A soma das idades d${nm1.slice(2)==='' ?'':''}${nm1} e d${nm2} é ${S} anos e ${nm1} é ${d} anos mais velho. Quantos anos tem ${nm2}?`.replace(/d(o|a) /g,(m,g)=>'d'+g+' '),[`x`,`y`],[`x+y=${S}`,`x-y=${d}`],{x,y},'y',`${y} anos`,{xN:nm1,yN:nm2})};
P.tickets=l=>{const c=ri(3,6),a=c+ri(2,5),n1=ri(5,12),n2=ri(4,10),T=a*n1+c*n2,n=n1+n2;
  const ask=pick(['adulto','criança']);return pb(l,'bilhetes',`Num espetáculo, o bilhete de adulto custa ${eur(a)} e o de criança ${eur(c)}. Foram vendidos ${n} bilhetes, num total de ${eur(T)}. Quantos bilhetes de ${ask} foram vendidos?`,['a','c'],[`a+c=${n}`,`${a}a+${c}c=${T}`],{x:n1,y:n2},ask==='adulto'?'x':'y',`${ask==='adulto'?n1:n2} bilhetes`,{xN:'adulto',yN:'criança'})};
P.coins=l=>{const a=ri(4,12),b=ri(3,9),T=a+2*b,n=a+b;
  return pb(l,'moedas',`Num mealheiro há ${n} moedas, todas de 1 € ou de 2 €, no valor total de ${T} €. Quantas moedas de 2 € há no mealheiro?`,['u','d'],[`u+d=${n}`,`u+2d=${T}`],{x:a,y:b},'y',`${b} moedas`,{xN:'1 €',yN:'2 €'})};
P.animals=l=>{const g=ri(5,15),c=ri(4,12),h=g+c,p=2*g+4*c;
  return pb(l,'animais',`Numa quinta há galinhas e coelhos. Contaram-se ${h} cabeças e ${p} patas. Quantos coelhos há?`,['g','c'],[`g+c=${h}`,`2g+4c=${p}`],{x:g,y:c},'y',`${c} coelhos`,{xN:'galinhas',yN:'coelhos'})};
P.perim=l=>{const w=ri(3,10),d=ri(2,7),len=w+d,per=2*(len+w);
  return pb(l,'retangulo',`O perímetro de um retângulo é ${per} cm. O comprimento excede a largura em ${d} cm. Qual é a área do retângulo, em cm²?`,['c','l'],[`2c+2l=${per}`,`c-l=${d}`],{x:len,y:w},'area',`${len*w} cm²`,{xN:'comprimento',yN:'largura',area:len*w,fig:{len,w}})};
P.prices=l=>{const c=ri(2,5),p=ri(1,4),n1=ri(2,4),n2=ri(1,3);
  let a1=n1,b1=ri(1,3),a2=ri(1,3),b2=ri(2,4);if(a1*b2-a2*b1===0)b2++;
  const T1=a1*c+b1*p,T2=a2*c+b2*p;
  return pb(l,'precos',`${a1} cadernos e ${b1} canetas custam ${eur(T1)}. ${a2} caderno${a2>1?'s':''} e ${b2} canetas custam ${eur(T2)}. Qual é o preço de um caderno, em euros?`,['c','p'],[`${a1}c+${b1}p=${T1}`,`${a2}c+${b2}p=${T2}`],{x:c,y:p},'x',eur(c),{xN:'caderno',yN:'caneta'})};
P.test=l=>{const n=ri(15,25),r=ri(10,n-3),w=n-r,pts=5*r-2*w;
  return pb(l,'teste',`Num questionário com ${n} perguntas, cada resposta certa vale 5 pontos e cada resposta errada desconta 2 pontos. Não há perguntas em branco. A Marta obteve ${pts} pontos. Quantas respostas certas teve?`,['c','e'],[`c+e=${n}`,`5c-2e=${pts}`],{x:r,y:w},'x',`${r} respostas`,{xN:'certas',yN:'erradas'})};
P.ages=l=>{const y0=ri(10,17),k=pick([3,4]),back=pick([3,5]);const x0=k*(y0-back)+back,S=x0+y0;
  return pb(l,'idades2',`A soma das idades de uma mãe e do seu filho é ${S} anos. Há ${back} anos, a idade da mãe era ${k===3?'o triplo':'o quádruplo'} da idade do filho. Quantos anos tem a mãe hoje?`,['m','f'],[`m+f=${S}`,`m-${back}=${k}(f-${back})`],{x:x0,y:y0},'x',`${x0} anos`,{xN:'mãe',yN:'filho',hard:true,back,k})};
P.double=l=>{const y=ri(4,14),k=pick([2,3]),d=ri(1,6),x=k*y-d,S=x+y;
  return pb(l,'dobro',`A soma de dois números é ${S}. O maior é igual a ${k===2?'ao dobro':'ao triplo'} do menor menos ${d}. Qual é o maior desses números?`,['a','b'],[`a+b=${S}`,`a=${k}b-${d}`],{x:x,y:y},'x',String(x),{xN:'maior',yN:'menor'})};
function pb(level,fam,text,vars,eqsTex,sol,ask,ansText,meta){
  const e1=eqsTex[0],e2=eqsTex[1];
  const parse=s=>{ // converte a equação textual em forma canónica
    const [L,R]=s.split('=');const f=t=>{let a=0,b=0,k=0;const m=t.replace(/\s+/g,'').replace(/(\d)\(([^)]*)\)/,'$1*($2)');return t};return null};
  const askVal=ask==='x'?sol.x:ask==='y'?sol.y:meta.area;
  const askName=ask==='x'?vars[0]:ask==='y'?vars[1]:'';
  const steps=[{t:'Definir as incógnitas',m:[`\\text{${vars[0]}: número de/valor de ${meta.xN}}\\quad\\text{${vars[1]}: ${meta.yN}}`].slice(0,0),text:`Seja \\(${vars[0]}\\) ${descr(meta.xN)} e \\(${vars[1]}\\) ${descr(meta.yN)}.`},
    {t:'Escrever o sistema',m:[cases(e1,e2)]},
    {t:'Resolver o sistema',m:[setTex(sol.x,sol.y).replace('S=',`(${vars[0]},${vars[1]})=`).replace('\\left\\{','').replace('\\right\\}','')]}];
  if(ask==='area')steps.push({t:'Calcular a área',m:[`A=${sol.x}\\times${sol.y}=${meta.area}\\ \\text{cm}^2`]});
  steps.push({t:'Responder no contexto do problema',m:[],text:`Resposta: ${ansText}.`});
  const wrongs=new Set([askVal]);const opts=[askVal];[sol.x,sol.y,sol.x+sol.y,askVal+1,askVal-1,askVal+2,Math.abs(sol.x-sol.y),askVal*2].forEach(v=>{if(opts.length<4&&v>0&&!wrongs.has(v)){wrongs.add(v);opts.push(v)}});
  let k=3;while(opts.length<4){const v=askVal+k++;if(!wrongs.has(v)){wrongs.add(v);opts.push(v)}}
  const sh=shuffle(opts.map((v,i)=>[v,i===0]));
  return base({level,training:'problems',family:'problem-'+fam,familyLabel:'Problema',prompt:'Resolve o problema escrevendo um sistema de equações.',statementHtml:text,
    inputKind:'number',expected:askVal,unit:ansText.replace(/^[-\d,.]+\s*/,''),answer:`\\text{${ansText.replace(/[{}]/g,'')}}`,answerText:ansText,eqsTex:[e1,e2],problemSol:{...sol},steps,
    figure:fam==='retangulo'?rectFig(meta.fig.len,meta.fig.w):null,
    helps:[`Identifica as duas incógnitas e escreve uma equação para cada informação do enunciado.`,`Depois de escrever o sistema, resolve-o por substituição e responde à pergunta feita (reler o enunciado!).`],
    mc:{options:sh.map(o=>String(o[0])+(ansText.replace(/^[-\d,.]+\s*/,'')?' '+ansText.replace(/^[-\d,.]+\s*/,''):'')),correct:sh.findIndex(o=>o[1]),text:true},
    fill:{prompt:'Resolve o problema e indica a resposta (apenas o número).',expected:askVal}});
}
const descr=n=>({adulto:'o número de bilhetes de adulto',criança:'o número de bilhetes de criança'}[n]||n);
function rectFig(len,w){
  return `<svg class="sysGraph probFig" viewBox="0 0 300 170" width="300" height="170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Retângulo"><rect x="50" y="30" width="200" height="100" fill="#e9eefb" stroke="#315ee7" stroke-width="2.4"/><text x="150" y="152" text-anchor="middle" font-size="14" font-family="Arial,sans-serif" fill="#23364b">comprimento (c)</text><text x="30" y="84" text-anchor="middle" font-size="14" font-family="Arial,sans-serif" fill="#23364b" transform="rotate(-90 30 84)">largura (l)</text></svg>`}
function qProblem(level){
  const pool=level===1?['sumdiff','coins','double','tickets']:level===2?['tickets','animals','perim','prices','sumdiff']:['prices','test','ages','perim','double','animals'];
  return P[pick(pool)](level);
}

/* ───────── interface pública ───────── */
const generators={solve:qSolve,geometry:l=>pick([qGraphRead,qGraphMatch,qClassify,qGraphRead,qClassify])(l),concepts:l=>pick([qVerify,qConceptTF,qError,qVerify,qError])(l),problems:qProblem};
const familyGenerators={direct:l=>qSolve(l,'direct'),isolate:l=>qSolve(l,'isolate'),reduce:l=>qSolve(l,'reduce'),
  graphread:qGraphRead,graphclass:qClassify,graphmatch:qGraphMatch,verify:qVerify,errors:qError,concepts:qConceptTF,problems:qProblem};
function generate(training,level,family){const f=family?familyGenerators[family]:generators[training];return f(level)}
root.MathLabSistemas={generate,generators,familyGenerators,levelName,graphSVG,sysGraph,windowFor,numSub,setTex,cases,lin,fracTex,makeSystem,solveSteps,clipLine,COL,pairTex};
if(typeof module!=='undefined')module.exports=root.MathLabSistemas;
})(typeof window!=='undefined'?window:globalThis);
