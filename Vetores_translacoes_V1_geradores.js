/* MathLab 7–9 · Vetores, translações e simetrias (8.º ano) · V1 · geradores (sem DOM; testáveis em Node) */
(function(root){'use strict';
const ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,pick=a=>a[ri(0,a.length-1)];
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=ri(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const f2=v=>Math.round(v*100)/100;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const fmt=v=>String(Math.round(v*1e6)/1e6).replace('.',',');
const fmtTex=v=>fmt(v).replace(',','{,}');
let uid=0;
function base(o){return Object.assign({id:'VE-'+(++uid)+'-'+Math.random().toString(36).slice(2,6),level:1,helps:[],steps:[],figure:null,solutionFigure:null,unit:''},o)}
/* ───── opções ───── */
function optsN(correct,cands,o={}){
  const unit=o.unit||'',step=o.step||1,max=o.max===undefined?Infinity:o.max,f=v=>fmt(v)+(unit?(unit==='°'?'':' ')+unit:''),ok=v=>Number.isFinite(v)&&v>=0&&v<=max+1e-9;
  const seen=new Set([f(correct)]),out=[{s:f(correct),ok:true}];
  for(const v of shuffle(cands.map(x=>Math.round(x*1e6)/1e6))){if(!ok(v))continue;const s=f(v);if(seen.has(s))continue;seen.add(s);out.push({s,ok:false});if(out.length>=4)break}
  for(let k=1;out.length<4&&k<400;k++){for(const v0 of [correct+k*step,correct-k*step]){const v=Math.round(v0*1e6)/1e6,s=f(v);if(ok(v)&&!seen.has(s)&&out.length<4){seen.add(s);out.push({s,ok:false})}}}
  const sh=shuffle(out);return{options:sh.map(x=>x.s),correct:sh.findIndex(x=>x.ok),text:true}}
function chooseText(correct,wrongs,n=4){const seen=new Set([correct]),out=[{s:correct,ok:true}];for(const w of shuffle(wrongs)){if(seen.has(w))continue;seen.add(w);out.push({s:w,ok:false});if(out.length>=n)break}const sh=shuffle(out);return{options:sh.map(x=>x.s),correct:sh.findIndex(x=>x.ok),text:true}}
function tfNum(make,v,wrongs,unit=''){const ok=Math.random()<.5,cl=wrongs.filter(x=>x>=0&&Math.abs(x-v)>1e-9),w=ok||!cl.length?v:pick(cl);return{prompt:make(fmt(w)+(unit?(unit==='°'?'':' ')+unit:'')),truth:Math.abs(w-v)<1e-9,explain:null}}
function numQ(o){
  const mc=optsN(o.expected,o.wrongs||[],{unit:o.unit,step:o.step,max:o.max});
  const ans=o.answerTex||fmtTex(o.expected)+(o.unit?`\\text{ ${o.unit.replace('%','\\%')}}`:'');
  const q=Object.assign({},o);delete q.wrongs;delete q.tfMake;delete q.step;delete q.max;delete q.fillPrompt;delete q.answerTex;
  return base(Object.assign(q,{inputKind:'number',answer:ans,mc,fill:{prompt:o.fillPrompt||o.prompt,expected:o.expected},tf:o.tfMake?tfNum(o.tfMake,o.expected,o.wrongs||[],o.unit):null}))}
function choiceQ(o){return base(Object.assign({inputKind:'choice',tf:null},o))}
const frTex=(p,q)=>{const g=gcd(p,q);p/=g;q/=g;return q===1?String(p):`\\frac{${p}}{${q}}`};
const frOpt=(p,q)=>`\\(${frTex(p,q)}\\)`;
const terminating=q=>{while(q%2===0)q/=2;while(q%5===0)q/=5;return q===1};
/* ═════════ FIGURAS ═════════ */
const COL={ink:'#23364b',given:'#315ee7',unk:'#d9480f',fill:'#eef3ff',fill2:'#fff1e6',grid:'#d5dde8'};
const px=v=>f2(v),FF='font-family="Arial,sans-serif"';
const line=(x1,y1,x2,y2,w=2,col=COL.ink,dash='')=>`<line x1="${px(x1)}" y1="${px(y1)}" x2="${px(x2)}" y2="${px(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dash?` stroke-dasharray="${dash}"`:''}/>`;
const HALO='stroke="#fff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round"';
const txt=(x,y,s,o={})=>`<text${o.cls?` class="${o.cls}"`:''}${o.data||''} x="${px(x)}" y="${px(y)}" text-anchor="${o.a||'middle'}" font-size="${o.fs||12}" ${o.b?'font-weight="700" ':''}${FF} fill="${o.c||COL.ink}"${o.halo?' '+HALO:''}${o.rot?` transform="rotate(${o.rot} ${px(x)} ${px(y)})"`:''}>${s}</text>`;
const wrapSvg=(W,H,body,label)=>`<svg class="sysGraph estFig" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label||'Representação gráfica'}">${body}</svg>`;

/* ═════════ FIGURAS EM GRELHA (coordenadas legíveis por máquina) ═════════ */
const GW=460,GH=300,D2R=Math.PI/180;
const sgn=v=>v<0?'−'+Math.abs(v):String(v);
const pr=(x,y)=>`(${sgn(x)}, ${sgn(y)})`;
function gridFig(o){
  const xs=[0],ys=[0];if(o.range){xs.push(o.range[0],o.range[1]);ys.push(o.range[2],o.range[3])}
  (o.pts||[]).forEach(p=>{xs.push(p.x);ys.push(p.y)});(o.vecs||[]).forEach(v=>{xs.push(v.x1,v.x2);ys.push(v.y1,v.y2)});(o.polys||[]).forEach(q=>q.pts.forEach(p=>{xs.push(p[0]);ys.push(p[1])}));(o.lines||[]).forEach(l=>{xs.push(l.x1,l.x2);ys.push(l.y1,l.y2)});
  const x0=Math.floor(Math.min(...xs))-1,x1=Math.ceil(Math.max(...xs))+1,y0=Math.floor(Math.min(...ys))-1,y1=Math.ceil(Math.max(...ys))+1,w=x1-x0,h=y1-y0,
    u=Math.min(32,(GW-16)/w,(GH-16)/h),L=(GW-w*u)/2,Tp=(GH-h*u)/2,gx=x=>L+(x-x0)*u,gy=y=>Tp+(y1-y)*u;
  let g='';
  for(let x=x0;x<=x1;x++)g+=line(gx(x),gy(y0),gx(x),gy(y1),1,COL.grid);
  for(let y=y0;y<=y1;y++)g+=line(gx(x0),gy(y),gx(x1),gy(y),1,COL.grid);
  g+=line(gx(x0),gy(0),gx(x1),gy(0),1.8,'#7b8aa0')+line(gx(0),gy(y0),gx(0),gy(y1),1.8,'#7b8aa0');
  if(u>=17){for(let x=x0+1;x<x1;x++)if(x)g+=txt(gx(x),gy(0)+12,sgn(x),{fs:9,c:'#6b7a90'});for(let y=y0+1;y<y1;y++)if(y)g+=txt(gx(0)-5,gy(y)+3,sgn(y),{fs:9,c:'#6b7a90',a:'end'});g+=txt(gx(x1)-4,gy(0)-5,'x',{fs:11,c:'#6b7a90',a:'end'})+txt(gx(0)+8,gy(y1)+10,'y',{fs:11,c:'#6b7a90',a:'start'})}
  (o.lines||[]).forEach(l=>{g+=`<g class="gline" data-x1="${l.x1}" data-y1="${l.y1}" data-x2="${l.x2}" data-y2="${l.y2}">${line(gx(l.x1),gy(l.y1),gx(l.x2),gy(l.y2),2,l.c||COL.ink,l.dash===false?'':'7 5')}${l.lab?txt(gx(l.x2)+(l.dx||6),gy(l.y2)+(l.dy||4),l.lab,{fs:12,b:1,a:'start',c:l.c||COL.ink,halo:1}):''}</g>`});
  (o.polys||[]).forEach(q=>{const c=q.c||COL.ink;g+=`<polygon class="gpoly" data-pts="${q.pts.map((p,i)=>(q.names?q.names[i]:'')+':'+p[0]+','+p[1]).join(';')}" data-tag="${q.tag||''}" points="${q.pts.map(p=>px(gx(p[0]))+','+px(gy(p[1]))).join(' ')}" fill="${q.fill||'none'}" fill-opacity=".6" stroke="${c}" stroke-width="2.2" stroke-linejoin="round"${q.dash?' stroke-dasharray="6 4"':''}/>`;
    if(q.names){const cx=q.pts.reduce((s,p)=>s+p[0],0)/q.pts.length,cy=q.pts.reduce((s,p)=>s+p[1],0)/q.pts.length;q.pts.forEach((p,i)=>{let dx=p[0]-cx,dy=p[1]-cy;const d=Math.hypot(dx,dy)||1;g+=circle(gx(p[0]),gy(p[1]),3.3,c)+txt(gx(p[0])+dx/d*13,gy(p[1])-dy/d*13+4,q.names[i],{b:1,fs:13,c,halo:1})})}});
  (o.vecs||[]).forEach(v=>{const X1=gx(v.x1),Y1=gy(v.y1),X2=gx(v.x2),Y2=gy(v.y2),a=Math.atan2(Y2-Y1,X2-X1),c=v.c||COL.given,hl=11,hw=5;
    g+=`<g class="vec" data-x1="${v.x1}" data-y1="${v.y1}" data-x2="${v.x2}" data-y2="${v.y2}" data-lab="${v.lab||''}">${line(X1,Y1,X2-hl*.6*Math.cos(a),Y2-hl*.6*Math.sin(a),v.dash?2:2.8,c,v.dash?'6 4':'')}<polygon points="${px(X2)},${px(Y2)} ${px(X2-hl*Math.cos(a)+hw*Math.sin(a))},${px(Y2-hl*Math.sin(a)-hw*Math.cos(a))} ${px(X2-hl*Math.cos(a)-hw*Math.sin(a))},${px(Y2-hl*Math.sin(a)+hw*Math.cos(a))}" fill="${c}"/>${v.lab?txt((X1+X2)/2-Math.sin(a)*(v.off||13)*-1,(Y1+Y2)/2+Math.cos(a)*(v.off||13)*-1+4,v.lab,{b:1,fs:14,c,halo:1}):''}</g>`});
  (o.pts||[]).forEach(p=>{const c=p.c||COL.ink;g+=`<circle class="gp" data-name="${p.n}" data-x="${p.x}" data-y="${p.y}" cx="${px(gx(p.x))}" cy="${px(gy(p.y))}" r="4" fill="${c}"/>`+txt(gx(p.x)+(p.dx===undefined?10:p.dx),gy(p.y)+(p.dy===undefined?-8:p.dy),p.lab||p.n,{b:1,fs:14,c,halo:1})});
  return `<svg class="sysGraph vecFig" viewBox="0 0 ${GW} ${GH}" width="${GW}" height="${GH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${o.label||'Plano cartesiano'}">${g}${o.extra||''}</svg>`}
const circle=(x,y,r,c)=>`<circle cx="${px(x)}" cy="${px(y)}" r="${r}" fill="${c}"/>`;

/* ═════════ EXERCÍCIOS ═════════ */
const T=(training,family,familyLabel,level)=>({level,training,family,familyLabel});
const vtex=(n,a,b)=>`\\vec{${n}}=(${a},${b})`;
const pairOpts=(a,b,wr)=>{const s=(x,y)=>pr(x,y),cor=s(a,b),c=[...wr.map(w=>s(...w))];return chooseText(cor,c)};
const prTex=(x,y)=>`(${x},${y})`;
function pairQ(a,b,q){const wr=q.wrongs||[];delete q.wrongs;return choiceQ(Object.assign({},q,{answer:`${q.ansLhs||''}${prTex(a,b)}`,answerText:pr(a,b),mc:pairOpts(a,b,shuffle([...wr,[b,a],[-a,-b],[a,-b],[-a,b],[a+1,b],[a,b+1],[a-1,b-1]].filter(w=>w[0]!==a||w[1]!==b)))}))}
function numC(v,q){return numQ(Object.assign({},q,{expected:v,unit:q.unit||'',answerTex:q.answerTex||fmtTex(v),step:q.step||1}))}
const rr=(a,b)=>ri(a,b);
const nz=(a,b)=>{let v=0;while(v===0)v=ri(a,b);return v};
const TRI=[[3,4,5],[6,8,10],[5,12,13],[8,6,10],[4,3,5],[12,5,13],[9,12,15],[8,15,17],[15,8,17],[12,9,15]];
/* ───── componentes do vetor ───── */
function qVcoord(level){const T0=T('vec','vcoord','Vetor e componentes',level),mode=level===1?'draw':pick(['draw','ab','draw']);
  const R=level===1?4:6;const a=nz(-R,R),b=level===1&&Math.random()<.4?0:nz(-R,R);const x1=ri(-3,3),y1=ri(-3,3),x2=x1+a,y2=y1+b;
  if(mode==='draw'||level===1)return pairQ(a,b,Object.assign(T0,{prompt:'Na grelha, o lado de cada quadrícula mede 1 unidade. Quais são as componentes do vetor u representado?',
    figure:gridFig({vecs:[{x1,y1,x2,y2,lab:'u'}],pts:[{n:'A',x:x1,y:y1},{n:'B',x:x2,y:y2}]}),ansLhs:'\\vec{u}=',
    steps:[{t:'Contar o deslocamento horizontal (para a direita é positivo)',m:[`x_B-x_A=${x2}-(${x1})=${a}`]},{t:'Contar o deslocamento vertical (para cima é positivo)',m:[`y_B-y_A=${y2}-(${y1})=${b}`]},{t:'Componentes do vetor',m:[vtex('u',a,b)]}],helps:['Do ponto de partida (origem) ao ponto de chegada (extremidade).'],meta:{kind:'vcoord',a,b,x1,y1,x2,y2,ans:'pair'}}));
  return pairQ(a,b,Object.assign(T0,{prompt:`Dados os pontos A${pr(x1,y1)} e B${pr(x2,y2)}, quais são as componentes do vetor AB (de origem A e extremidade B)?`,
    figure:gridFig({vecs:[{x1,y1,x2,y2,lab:'AB'}],pts:[{n:'A',x:x1,y:y1},{n:'B',x:x2,y:y2}]}),ansLhs:'\\overrightarrow{AB}=',
    steps:[{t:'Extremidade menos origem, coordenada a coordenada',m:[`\\overrightarrow{AB}=B-A=(${x2}-(${x1}),\\ ${y2}-(${y1}))`]},{t:'Calcular',m:[`\\overrightarrow{AB}=(${a},${b})`]}],helps:['Subtrai as coordenadas da origem às da extremidade.'],meta:{kind:'vcoord',a,b,x1,y1,x2,y2,ans:'pair'}}))}
/* ───── comprimento ───── */
function qVlen(level){const T0=T('vec','vlen','Comprimento de um vetor',level),[p,q,d]=pick(level===1?TRI.slice(0,4):TRI),sa=pick([-1,1]),sb=pick([-1,1]),a=sa*p,b=sb*q,x1=ri(-2,2)-(a>0?3:0),y1=ri(-2,2)-(b>0?3:0)+0,x2=x1+a,y2=y1+b;
  const f=gridFig({vecs:[{x1,y1,x2,y2,lab:'u'}],pts:[{n:'A',x:x1,y:y1},{n:'B',x:x2,y:y2}]});
  return numC(d,Object.assign(T0,{prompt:level===3?`Considera os pontos A${pr(x1,y1)} e B${pr(x2,y2)}. Determina o comprimento do vetor AB (em unidades da grelha).`:'Na grelha, o lado de cada quadrícula mede 1 unidade. Qual é o comprimento do vetor u?',figure:f,wrongs:[p+q,Math.abs(p-q),p*q,d+1,d-1,(p+q)/2],
    steps:[{t:'Componentes do vetor',m:[`\\vec{u}=(${a},${b})`]},{t:'O vetor é a hipotenusa de um triângulo retângulo de catetos |a| e |b| (Pitágoras)',m:[`\\|\\vec{u}\\|=\\sqrt{${p}^2+${q}^2}=\\sqrt{${p*p+q*q}}`]},{t:'Calcular',m:[`\\|\\vec{u}\\|=${d}`]}],helps:['Usa o teorema de Pitágoras com as componentes.'],tfMake:t=>`O comprimento do vetor é ${t}.`,meta:{kind:'vlen',a,b,d,x1,y1,x2,y2,ans:'num'}}))}
/* ───── soma de vetores / composição de translações ───── */
function qVsum(level){const T0=T('vec','vsum','Soma de vetores e composição de translações',level),mode=level===1?pick(['sum','opp']):level===2?pick(['sum','comp','opp']):pick(['comp','unk','unk','sum']);
  const a=nz(-4,4),b=nz(-3,3),c=nz(-4,4),d=nz(-3,3),sx=a+c,sy=b+d;
  const figSum=gridFig({vecs:[{x1:0,y1:0,x2:a,y2:b,lab:'u',c:COL.given},{x1:a,y1:b,x2:sx,y2:sy,lab:'v',c:COL.ink}],pts:[]});
  if(mode==='opp'){return pairQ(-a,-b,Object.assign(T0,{prompt:`O vetor u tem componentes (${a}, ${b}). Quais são as componentes do vetor simétrico, −u?`,figure:gridFig({vecs:[{x1:0,y1:0,x2:a,y2:b,lab:'u'}]}),ansLhs:'-\\vec{u}=',steps:[{t:'O vetor simétrico tem a mesma direção e o mesmo comprimento, mas sentido contrário',m:[`-\\vec{u}=(-(${a}),-(${b}))=(${-a},${-b})`]}],helps:['Troca o sinal às duas componentes.'],meta:{kind:'vopp',a,b,ans:'pair'},wrongs:[[b,a],[-b,a],[a,-b],[-a,b]]}))}
  if(mode==='sum'||mode==='comp'){const comp=mode==='comp';
    return pairQ(sx,sy,Object.assign(T0,{prompt:comp?`A translação T₁ tem vetor u = (${a}, ${b}) e a translação T₂ tem vetor v = (${c}, ${d}). A composição «T₁ seguida de T₂» é a translação de que vetor?`:`Sejam u = (${a}, ${b}) e v = (${c}, ${d}). Quais são as componentes de u + v?`,figure:figSum,ansLhs:comp?'\\vec{u}+\\vec{v}=':'\\vec{u}+\\vec{v}=',
      steps:[comp?{t:'A composição de duas translações é uma translação cujo vetor é a soma dos vetores',m:['T_{\\vec u+\\vec v}=T_{\\vec v}\\circ T_{\\vec u}']}:{t:'Somar componente a componente',m:[]},{t:'Calcular',m:[`(${a}+(${c}),\\ ${b}+(${d}))=(${sx},${sy})`]}],helps:['Soma as primeiras componentes entre si e as segundas entre si.'],meta:{kind:'vsum',a,b,c,d,sx,sy,ans:'pair'},wrongs:[[a*c,b*d],[a-c,b-d],[c-a,d-b]]}))}
  /* unk: u + v = w, descobrir uma componente */
  const which=pick(['c','d']);const e=which==='c'?c:d;
  return numC(e,Object.assign(T0,{prompt:`Sabe-se que u = (${a}, ${b}) e que u + v = (${sx}, ${sy}). Determina a ${which==='c'?'primeira':'segunda'} componente de v.`,figure:gridFig({vecs:[{x1:0,y1:0,x2:a,y2:b,lab:'u',c:COL.given},{x1:0,y1:0,x2:sx,y2:sy,lab:'u+v',c:COL.unk,dash:1,off:-14}]}),solutionFigure:figSum,wrongs:[which==='c'?sx+a:sy+b,-e,which==='c'?sx:sy,e+1,e-1],
    steps:[{t:'v é a diferença entre a soma e u',m:[`\\vec{v}=(${sx},${sy})-(${a},${b})`]},{t:'Calcular',m:[`\\vec{v}=(${sx-a},${sy-b})`]}],helps:['v = (u+v) − u.'],tfMake:t=>`A componente pedida é ${t}.`,meta:{kind:'vunk',a,b,c,d,sx,sy,which,ans:'num'}}))}
/* ───── imagem de um ponto por translação ───── */
function qTimg(level){const T0=T('trans','timg','Imagem de um ponto por translação',level),mode=level===1?'img':level===2?pick(['img','img','vec']):pick(['vec','pre','img']);
  const x=ri(-4,4),y=ri(-3,3),a=nz(-4,4),b=level===1?pick([0,nz(-3,3)]):nz(-3,3),x2=x+a,y2=y+b;
  if(mode==='img')return pairQ(x2,y2,Object.assign(T0,{prompt:`Considera o ponto P${pr(x,y)} e a translação T de vetor u = (${a}, ${b}). Quais são as coordenadas da imagem de P por T?`,
    figure:gridFig({pts:[{n:'P',x,y}],vecs:[{x1:0,y1:0,x2:a,y2:b,lab:'u',c:COL.given,dash:0}]}),ansLhs:"P'=",
    steps:[{t:"A imagem de P é o ponto P' = P + u",m:[`P'=(${x}+(${a}),\\ ${y}+(${b}))`]},{t:'Calcular',m:[`P'=(${x2},${y2})`]}],helps:['Soma as componentes do vetor às coordenadas do ponto.'],meta:{kind:'timg',x,y,a,b,x2,y2,ans:'pair'},solutionFigure:gridFig({pts:[{n:'P',x,y},{n:"P'",x:x2,y:y2,c:COL.unk}],vecs:[{x1:x,y1:y,x2,y2,lab:'u',c:COL.given}]}),wrongs:[[x-a,y-b],[x*a,y*b]]}));
  if(mode==='vec')return pairQ(a,b,Object.assign(T0,{prompt:`A translação T transforma o ponto A${pr(x,y)} no ponto A'${pr(x2,y2)}. Qual é o vetor da translação T?`,figure:gridFig({pts:[{n:'A',x,y},{n:"A'",x:x2,y:y2}],vecs:[{x1:x,y1:y,x2,y2,lab:'?',c:COL.unk,dash:1}]}),ansLhs:'\\vec{u}=',
    steps:[{t:"O vetor da translação é AA' = A' − A",m:[`\\vec{u}=(${x2}-(${x}),\\ ${y2}-(${y}))`]},{t:'Calcular',m:[`\\vec{u}=(${a},${b})`]}],helps:['Extremidade menos origem.'],meta:{kind:'tvec',x,y,a,b,x2,y2,ans:'pair'}}));
  return pairQ(x,y,Object.assign(T0,{prompt:`A imagem de um ponto P pela translação de vetor u = (${a}, ${b}) é o ponto P'${pr(x2,y2)}. Quais são as coordenadas de P?`,figure:gridFig({pts:[{n:"P'",x:x2,y:y2}],vecs:[{x1:0,y1:0,x2:a,y2:b,lab:'u'}]}),ansLhs:'P=',
    steps:[{t:"P' = P + u, logo P = P' − u",m:[`P=(${x2}-(${a}),\\ ${y2}-(${b}))`]},{t:'Calcular',m:[`P=(${x},${y})`]}],helps:['Faz a operação inversa: subtrai o vetor.'],meta:{kind:'tpre',x,y,a,b,x2,y2,ans:'pair'}}))}
/* ───── imagem de uma figura ───── */
function qTfig(level){const T0=T('trans','tfig','Imagem de uma figura por translação',level);
  const a=nz(-5,5),b=nz(-3,3),A=[ri(-3,0),ri(-2,1)],B=[A[0]+ri(2,4),A[1]+ri(-1,1)],C=[A[0]+ri(0,3),A[1]+ri(2,3)];const V=['A','B','C'],P=[A,B,C],P2=P.map(p=>[p[0]+a,p[1]+b]);
  const w=pick([0,1,2]),axis=pick(['x','y']),val=P2[w][axis==='x'?0:1];
  const f0={polys:[{pts:P,names:V,fill:COL.fill}],vecs:[{x1:0,y1:0,x2:a,y2:b,lab:'u',c:COL.given,off:-13}]},f1={polys:[{pts:P,names:V,fill:COL.fill},{pts:P2,names:V.map(n=>n+"'"),c:COL.unk,fill:COL.fill2,dash:1}],vecs:[{x1:P[w][0],y1:P[w][1],x2:P2[w][0],y2:P2[w][1],lab:'u',c:COL.given}]};
  return numC(val,Object.assign(T0,{prompt:`O triângulo [ABC] da figura é transformado em [A'B'C'] pela translação de vetor u = (${a}, ${b}). Qual é a ${axis==='x'?'abcissa':'ordenada'} do ponto ${V[w]}'?`,figure:gridFig(f0),solutionFigure:gridFig(f1),
    wrongs:[P[w][axis==='x'?0:1]-(axis==='x'?a:b),axis==='x'?P2[w][1]:P2[w][0],val+1,val-1,axis==='x'?a:b],
    steps:[{t:`Coordenadas de ${V[w]}`,m:[`${V[w]}(${P[w][0]},${P[w][1]})`]},{t:`Somar o vetor: ${V[w]}' = ${V[w]} + u`,m:[`${V[w]}'=(${P[w][0]}+(${a}),\\ ${P[w][1]}+(${b}))=(${P2[w][0]},${P2[w][1]})`]}],helps:['Todos os pontos se deslocam segundo o mesmo vetor.'],tfMake:t=>`A ${axis==='x'?'abcissa':'ordenada'} de ${V[w]}' é ${t}.`,
    meta:{kind:'tfig',P,a,b,w,axis,val,ans:'num'}}))}
function qTprop(level){const T0=T('trans','tprop','Propriedades da translação',level),[p,q,d]=pick(TRI),a=nz(-5,5),b=nz(-3,3),A=[ri(-3,0),ri(-2,0)],B=[A[0]+p,A[1]],C=[A[0],A[1]+q];const P=[A,B,C],P2=P.map(s=>[s[0]+a,s[1]+b]),mode=level===1?pick(['per','ang']):pick(['per','area','ang','per']);
  const f0={polys:[{pts:P,names:['A','B','C'],fill:COL.fill}],vecs:[{x1:0,y1:0,x2:a,y2:b,lab:'u',c:COL.given}]},f1={polys:[{pts:P,names:['A','B','C'],fill:COL.fill},{pts:P2,names:["A'","B'","C'"],c:COL.unk,fill:COL.fill2,dash:1}],vecs:[{x1:0,y1:0,x2:a,y2:b,lab:'u',c:COL.given}]};
  const common={figure:gridFig(f0),solutionFigure:gridFig(f1),helps:['A translação é uma isometria: conserva comprimentos e amplitudes.']};
  if(mode==='per')return numC(p+q+d,Object.assign(T0,common,{prompt:`O triângulo [ABC] é retângulo em A e é transformado em [A'B'C'] pela translação de vetor u = (${a}, ${b}). Qual é o perímetro de [A'B'C']? (a grelha tem lado 1)`,wrongs:[p+q,p*q/2,d,p+q+d+Math.abs(a),2*(p+q)],
    steps:[{t:'Uma translação conserva os comprimentos: [A′B′C′] é geometricamente igual a [ABC]',m:[]},{t:'Hipotenusa (Pitágoras)',m:[`BC=\\sqrt{${p}^2+${q}^2}=${d}`]},{t:'Perímetro',m:[`${p}+${q}+${d}=${p+q+d}`]}],tfMake:t=>`O perímetro é ${t}.`,meta:{kind:'tprop',p,q,d,P,a,b,ask:'per',ans:'num'}}));
  if(mode==='area')return numC(p*q/2,Object.assign(T0,common,{prompt:`O triângulo [ABC] é retângulo em A e é transformado em [A'B'C'] pela translação de vetor u = (${a}, ${b}). Qual é a área de [A'B'C']? (a grelha tem lado 1)`,wrongs:[p*q,p+q,(p+q+d),p*q/2+Math.abs(a)],step:.5,
    steps:[{t:'A translação conserva comprimentos e, por isso, áreas',m:[]},{t:'Área do triângulo retângulo',m:[`\\frac{${p}\\times${q}}{2}=${fmtTex(p*q/2)}`]}],tfMake:t=>`A área é ${t}.`,meta:{kind:'tprop',p,q,d,P,a,b,ask:'area',ans:'num'}}));
  const al=pick([30,40,50,60,70]);
  return numQ(Object.assign(T0,{prompt:`Um triângulo tem um ângulo de ${al}° e é transformado por uma translação. Qual é a amplitude do ângulo homólogo na imagem?`,figure:null,expected:al,unit:'°',answerTex:`${al}^\\circ`,wrongs:[al*2,180-al,90-al,al/2],step:5,max:360,helps:common.helps,
    steps:[{t:'A translação é uma isometria: conserva as amplitudes dos ângulos',m:[`${al}^\\circ`]}],tfMake:t=>`O ângulo homólogo mede ${t}.`,meta:{kind:'tprop-ang',al,ans:'none'}}))}
/* ───── reflexão e reflexão deslizante ───── */
function qGlide(level){const T0=T('sym','glide','Reflexão e reflexão deslizante',level),mode=level===1?'refl':level===2?pick(['glide','refl','glide']):pick(['glide','vecfind','glide']);
  const vert=Math.random()<.5,k=ri(-2,3),x=ri(-4,4),y=ri(-3,3);if(vert&&x===k||!vert&&y===k)return qGlide(level);
  const t=nz(-4,4),R=[vert?2*k-x:x,vert?y:2*k-y],F=[vert?R[0]:R[0]+t,vert?R[1]+t:R[1]];
  const axisL=vert?{x1:k,y1:-5,x2:k,y2:5,lab:`x = ${sgn(k)}`,dy:-4,dx:6}:{x1:-6,y1:k,x2:6,y2:k,lab:`y = ${sgn(k)}`,dx:-60,dy:-8};
  const fig=(extra)=>gridFig({lines:[axisL],pts:[{n:'P',x,y},...(extra||[])],range:vert?[k-1,k+1,-5,5]:[-6,6,k-1,k+1]});
  const vv=vert?[0,t]:[t,0];
  if(mode==='refl'){const ask=vert?'abcissa':'ordenada',val=vert?R[0]:R[1];
    return numC(val,Object.assign(T0,{prompt:`Considera o ponto P${pr(x,y)} e a reflexão de eixo ${vert?'x = '+sgn(k):'y = '+sgn(k)}. Qual é a ${ask} da imagem de P?`,figure:fig(),solutionFigure:fig([{n:"P'",x:R[0],y:R[1],c:COL.unk}]),
      wrongs:[vert?x:y,-(vert?x:y),vert?k-x:k-y,vert?x+2*k:y+2*k,val+1,val-1],
      steps:[{t:'Na reflexão, P e a imagem estão à mesma distância do eixo, em lados opostos (o eixo é a mediatriz de [PP′])',m:[]},{t:vert?'A ordenada mantém-se; a abcissa x′ cumpre (x+x′)/2 = k':'A abcissa mantém-se; a ordenada y′ cumpre (y+y′)/2 = k',m:[vert?`x'=2\\times${sgn(k)}-(${x})=${val}`:`y'=2\\times${sgn(k)}-(${y})=${val}`]}],helps:['O eixo passa a meio de [PP′].'],tfMake:t=>`A ${ask} da imagem é ${t}.`,meta:{kind:'refl',vert,k,x,y,R,ask,val,ans:'num'}}))}
  if(mode==='glide'){
    return pairQ(F[0],F[1],Object.assign(T0,{prompt:`Considera a reflexão deslizante de eixo ${vert?'x = '+sgn(k):'y = '+sgn(k)} e vetor v = ${pr(...vv)} (paralelo ao eixo). Quais são as coordenadas da imagem de P${pr(x,y)}?`,
      figure:gridFig({lines:[axisL],pts:[{n:'P',x,y}],vecs:[{x1:vert?k:0,y1:vert?0:k,x2:vert?k:t,y2:vert?t:k,lab:'v',c:COL.given}],range:vert?[k-1,k+1,-5,5]:[-6,6,k-1,k+1]}),
      solutionFigure:gridFig({lines:[axisL],pts:[{n:'P',x,y},{n:'P₁',x:R[0],y:R[1],c:'#7b8aa0'},{n:"P'",x:F[0],y:F[1],c:COL.unk}],vecs:[{x1:R[0],y1:R[1],x2:F[0],y2:F[1],lab:'v',c:COL.given}]}),ansLhs:"P'=",
      steps:[{t:'A reflexão deslizante é a composição de uma reflexão de eixo e com uma translação de vetor paralelo ao eixo',m:[]},{t:'1.º) Reflexão: imagem intermédia P₁',m:[vert?`P_1=(2\\times${sgn(k)}-(${x}),\\ ${y})=(${R[0]},${R[1]})`:`P_1=(${x},\\ 2\\times${sgn(k)}-(${y}))=(${R[0]},${R[1]})`]},{t:`2.º) Translação de vetor (${vv[0]}, ${vv[1]})`,m:[`P'=P_1+\\vec{v}=(${F[0]},${F[1]})`]}],helps:['Primeiro reflete, depois desliza.'],meta:{kind:'glide',vert,k,x,y,t,R,F,ans:'pair'},wrongs:[[vert?x:x+t,vert?y+t:y],[R[0],R[1]],[vert?-x:x+t,vert?y+t:-y]]}))}
  /* vecfind: dado P e P', descobrir t */
  return numC(t,Object.assign(T0,{prompt:`A reflexão deslizante de eixo ${vert?'x = '+sgn(k):'y = '+sgn(k)} transforma P${pr(x,y)} em P'${pr(...F)}. Qual é a ${vert?'segunda':'primeira'} componente do vetor v da translação (a outra é 0)?`,
    figure:gridFig({lines:[axisL],pts:[{n:'P',x,y},{n:"P'",x:F[0],y:F[1],c:COL.unk}],range:vert?[k-1,k+1,-5,5]:[-6,6,k-1,k+1]}),solutionFigure:gridFig({lines:[axisL],pts:[{n:'P',x,y},{n:'P₁',x:R[0],y:R[1],c:'#7b8aa0'},{n:"P'",x:F[0],y:F[1],c:COL.unk}],vecs:[{x1:R[0],y1:R[1],x2:F[0],y2:F[1],lab:'v',c:COL.given}]}),
    wrongs:[-t,t+1,t-1,vert?F[1]-y+0:F[0]-x+0,2*t],
    steps:[{t:'Fazer primeiro a reflexão',m:[`P_1=(${R[0]},${R[1]})`]},{t:'A translação leva P₁ em P′: o vetor é P′ − P₁',m:[`\\vec{v}=(${F[0]-R[0]},${F[1]-R[1]})`]}],helps:['Calcula P₁ e compara com P′.'],tfMake:q=>`A componente é ${q}.`,meta:{kind:'vecfind',vert,k,x,y,t,R,F,ans:'num'}}))}
/* ───── simetrias de figuras ───── */
const SHAPES=[
 {id:'eqtri',name:'triângulo equilátero',ax:3,ro:3,v:[[0,1],[-.866,-.5],[.866,-.5]]},
 {id:'sq',name:'quadrado',ax:4,ro:4,v:[[-.7,-.7],[.7,-.7],[.7,.7],[-.7,.7]]},
 {id:'rect',name:'retângulo (não quadrado)',ax:2,ro:2,v:[[-1,-.55],[1,-.55],[1,.55],[-1,.55]]},
 {id:'rhomb',name:'losango (não quadrado)',ax:2,ro:2,v:[[-1,0],[0,-.6],[1,0],[0,.6]]},
 {id:'par',name:'paralelogramo (não retângulo nem losango)',ax:0,ro:2,v:[[-1,-.55],[.6,-.55],[1,.55],[-.6,.55]]},
 {id:'trap',name:'trapézio isósceles',ax:1,ro:1,v:[[-1,-.55],[1,-.55],[.55,.55],[-.55,.55]]},
 {id:'isotri',name:'triângulo isósceles (não equilátero)',ax:1,ro:1,v:[[0,1],[-.6,-.6],[.6,-.6]]},
 {id:'kite',name:'papagaio',ax:1,ro:1,v:[[0,1],[-.55,.1],[0,-.5],[.55,.1]]},
 {id:'scal',name:'triângulo escaleno',ax:0,ro:1,v:[[-1,-.5],[.9,-.5],[-.3,.8]]},
 {id:'pent',name:'pentágono regular',ax:5,ro:5,reg:5},{id:'hex',name:'hexágono regular',ax:6,ro:6,reg:6},{id:'oct',name:'octógono regular',ax:8,ro:8,reg:8}];
function shapeVerts(s){if(s.reg){return Array.from({length:s.reg},(_,i)=>[Math.sin(2*Math.PI*i/s.reg),Math.cos(2*Math.PI*i/s.reg)])}return s.v}
function shapeFig(s,rotDeg,withAxes){const V=shapeVerts(s).map(p=>{const a=rotDeg*D2R;return[p[0]*Math.cos(a)-p[1]*Math.sin(a),p[0]*Math.sin(a)+p[1]*Math.cos(a)]}),sc=95,cx=230,cy=150,pts=V.map(p=>[cx+p[0]*sc,cy-p[1]*sc]);
  let g=`<polygon class="shape" data-pts="${V.map(p=>px(p[0])+','+px(p[1])).join(';')}" points="${pts.map(p=>px(p[0])+','+px(p[1])).join(' ')}" fill="${COL.fill}" stroke="${COL.ink}" stroke-width="2.4" stroke-linejoin="round"/>`;
  if(withAxes){/* eixos: reconstrução independente por força bruta */const axes=symAxes(V),ce=centroid(V),zx=cx+ce[0]*sc,zy=cy-ce[1]*sc;axes.forEach(a=>{const d=[Math.cos(a),Math.sin(a)];g+=line(zx-d[0]*125,zy+d[1]*125,zx+d[0]*125,zy-d[1]*125,1.8,COL.unk,'7 5')});g+=circle(zx,zy,3.5,COL.unk)}
  return `<svg class="sysGraph vecFig" viewBox="0 0 ${GW} ${GH}" width="${GW}" height="${GH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Figura geométrica">${g}</svg>`}
function setKey(P){return P.map(p=>Math.round(p[0]*1000)+','+Math.round(p[1]*1000)).sort().join('|')}
function centroid(V){return[V.reduce((s,p)=>s+p[0],0)/V.length,V.reduce((s,p)=>s+p[1],0)/V.length]}
function symAxes(V){const c=centroid(V),n=V.length,key=setKey(V),found=[];const cand=[];V.forEach(p=>cand.push(Math.atan2(p[1]-c[1],p[0]-c[0])));for(let i=0;i<n;i++){const a=V[i],b=V[(i+1)%n];cand.push(Math.atan2((a[1]+b[1])/2-c[1],(a[0]+b[0])/2-c[0]))}
  for(const t of cand){const tt=((t%Math.PI)+Math.PI)%Math.PI,cos2=Math.cos(2*tt),sin2=Math.sin(2*tt),R=V.map(p=>{const dx=p[0]-c[0],dy=p[1]-c[1];return[c[0]+dx*cos2+dy*sin2,c[1]+dx*sin2-dy*cos2]});if(setKey(R)===key&&!found.some(f=>Math.abs(f-tt)<1e-3))found.push(tt)}return found}
function qSymFig(level){const pool=level===1?SHAPES.filter(s=>['eqtri','sq','rect','rhomb','isotri','pent'].includes(s.id)):level===2?SHAPES.filter(s=>s.id!=='oct'):SHAPES,s=pick(pool),rot=ri(0,35)*10,T0=T('sym','symfig','Simetrias de figuras',level);
  const mode=s.ro>1&&level>1&&Math.random()<.5?'rot':'axes';
  if(mode==='rot'){const ang=360/s.ro;return numQ(Object.assign(T0,{prompt:`Qual é a menor amplitude (em graus) de uma rotação de centro no centro da figura que transforma o ${s.name} nele próprio?`,figure:shapeFig(s,rot),expected:ang,unit:'°',answerTex:`${ang}^\\circ`,wrongs:[ang*2,ang/2,360/(s.ro+1),180,90,360].filter(x=>x!==ang),step:ang>=60?10:5,max:360,
    steps:[{t:`O ${s.name} tem ${s.ro} posições em que coincide consigo próprio ao rodar uma volta completa`,m:[]},{t:'Dividir 360° pelo número de posições',m:[`\\frac{360^\\circ}{${s.ro}}=${ang}^\\circ`]}],helps:['Uma volta completa tem 360°.'],tfMake:t=>`A menor rotação mede ${t}.`,meta:{kind:'symrot',shape:s.id,ro:s.ro,ans:'none'}}))}
  return numQ(Object.assign(T0,{prompt:`Quantos eixos de simetria (de reflexão) tem o ${s.name}?`,figure:shapeFig(s,rot),solutionFigure:shapeFig(s,rot,true),expected:s.ax,unit:'',answerTex:String(s.ax),wrongs:[s.ax+1,s.ax-1,s.ax*2,s.ro+(s.ax===s.ro?1:0),s.ax+2,1,2,4],step:1,max:12,
    steps:[{t:'Um eixo de simetria divide a figura em duas partes que coincidem por reflexão',m:[]},{t:'Contar os eixos',m:[`\\text{${s.name}: ${s.ax} eixo${s.ax===1?'':'s'}}`]}],helps:['Imagina dobrar a figura: as duas metades têm de coincidir.'],tfMake:t=>`A figura tem ${t} eixos de simetria.`,meta:{kind:'symaxes',shape:s.id,ax:s.ax,ans:'none'}}))}
/* ───── frisos ───── */
const FMOT={F:[[0,0],[1,0],[1,2.2],[2.6,2.2],[2.6,3.2],[1,3.2],[1,4.2],[3.2,4.2],[3.2,5.2],[0,5.2]],A:[[0,.6],[3.2,2.6],[0,4.6],[1.1,2.6]]};
const FH=5.2;
function frisoTiles(type,n){const m=type==='arrow'?FMOT.A:FMOT.F,W=3.2,g=1.4;let tiles=[m.map(p=>p.slice())],cur=tiles[0];
  for(let i=1;i<n;i++){const right=Math.max(...cur.map(p=>p[0])),left=Math.min(...cur.map(p=>p[0]));let nx;
    if(type==='T1'||type==='arrow')nx=cur.map(p=>[p[0]+W+g,p[1]]);
    else if(type==='T2'){const c=right+g/2;nx=cur.map(p=>[2*c-p[0],p[1]])}
    else if(type==='T3'){nx=cur.map(p=>[p[0]+W+g,FH-p[1]])}
    else{const c=right+g/2;nx=cur.map(p=>[2*c-p[0],FH-p[1]])}
    tiles.push(nx);cur=nx}
  return tiles}
const FRI_ANS={T1:'Só translações',T2:'Translações e reflexões em eixos verticais',T3:'Translações e reflexões deslizantes',T4:'Translações e rotações de 180°',arrow:'Translações e reflexão num eixo horizontal'};
const FRI_NEXT={T1:'Translação',T2:'Reflexão',T3:'Reflexão deslizante',T4:'Rotação de 180°'};
function frisoFig(type,n,o={}){const tiles=frisoTiles(type,n),s=12,xs=tiles.flat().map(p=>p[0]),minx=Math.min(...xs),maxx=Math.max(...xs),ox=(GW-(maxx-minx)*s)/2-minx*s,oy=(GH+FH*s)/2+(o.dim?-8:0);
  let g=line(10,oy+14,GW-10,oy+14,1,COL.grid);
  tiles.forEach((t,i)=>{g+=`<polygon class="tile" data-i="${i}" data-pts="${t.map(p=>px(p[0])+','+px(p[1])).join(';')}" points="${t.map(p=>px(ox+p[0]*s)+','+px(oy-p[1]*s)).join(' ')}" fill="${COL.fill}" stroke="${COL.ink}" stroke-width="2" stroke-linejoin="round"/>`});
  if(o.dim){const x1=ox+tiles[0][0][0]*s,x2=ox+tiles[1][0][0]*s,y=oy+30;g+=`<g class="fdim" data-v="${o.dim}">${line(x1,y,x2,y,1.8,COL.given)}${line(x1,y-5,x1,y+5,1.8,COL.given)}${line(x2,y-5,x2,y+5,1.8,COL.given)}${txt((x1+x2)/2,y+17,o.dim+' cm',{b:1,fs:13,c:COL.given})}</g>`}
  if(o.mark!==undefined){g+=txt(ox+tiles[o.mark][0][0]*s+14,oy-FH*s-8,'1.ª',{fs:11,c:'#6b7a90'})}
  return `<svg class="sysGraph vecFig" viewBox="0 0 ${GW} ${GH}" width="${GW}" height="${GH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Friso" data-type="${type}">${g}</svg>`}
function qFriso(level){const T0=T('sym','friso','Frisos e simetrias',level),mode=level===1?pick(['next','step']):level===2?pick(['next','type','step']):pick(['type','type','step']);
  if(mode==='step'){const a=ri(2,7),k=ri(3,5),n=6;
    return numC(a*(k-1),Object.assign(T0,{prompt:`No friso da figura, a distância entre pontos homólogos de figuras consecutivas é ${a} cm. Qual é o comprimento do vetor da translação que transforma a 1.ª figura na ${k}.ª?`,figure:frisoFig('T1',n,{dim:a}),wrongs:[a*k,a,a*(k-2),a*(k+1),a+k],unit:'cm',answerTex:`${fmtTex(a*(k-1))}\\ \\text{cm}`,
      steps:[{t:'A translação que leva a 1.ª figura na k-ésima é a composição de k − 1 translações iguais',m:[`\\vec{u}_1+\\dots+\\vec{u}_{${k-1}}`]},{t:'Somar os vetores (mesma direção e sentido: somam-se os comprimentos)',m:[`${k-1}\\times${a}=${a*(k-1)}\\ \\text{cm}`]}],helps:['Quantos «passos» há entre a 1.ª e a '+k+'.ª figura?'],tfMake:t=>`O comprimento é ${t}.`,meta:{kind:'fstep',a,k,ans:'num'}}))}
  if(mode==='next'){const t=pick(['T1','T2','T3','T4']);return choiceQ(Object.assign(T0,{prompt:'Qual é a transformação geométrica que leva a 1.ª figura do friso na 2.ª?',figure:frisoFig(t,4),answer:`\\text{${FRI_NEXT[t]}}`,answerText:FRI_NEXT[t],mc:chooseText(FRI_NEXT[t],Object.values(FRI_NEXT).filter(x=>x!==FRI_NEXT[t])),
    steps:[{t:'Comparar a posição e a orientação das duas figuras',m:[],text:t==='T1'?'A figura mantém a orientação e desloca-se: translação.':t==='T2'?'A figura aparece «de espelho» em relação a um eixo vertical entre as duas: reflexão.':t==='T3'?'A figura fica virada «de cabeça para baixo» (reflexão num eixo horizontal) e deslocada: reflexão deslizante.':'A figura aparece rodada meia volta (180°) em torno de um ponto entre as duas: rotação de 180°.'}],helps:['Vê se a figura foi deslocada, espelhada ou rodada.'],tf:null,meta:{kind:'fnext',type:t,ans:'none'}}))}
  const t=pick(['T1','T2','T3','T4','arrow']),correct=FRI_ANS[t];
  return choiceQ(Object.assign(T0,{prompt:'Que simetrias tem o friso da figura (continua-se indefinidamente nos dois sentidos)?',figure:frisoFig(t,6),answer:`\\text{${correct}}`,answerText:correct,mc:chooseText(correct,Object.values(FRI_ANS).filter(x=>x!==correct)),
    steps:[{t:'Um friso tem sempre simetria de translação',m:[]},{t:'Procurar outras simetrias: eixos verticais, eixo horizontal, rotações de 180° e reflexões deslizantes',m:[],text:{T1:'As figuras são todas iguais e com a mesma orientação: apenas translações.',T2:'Figuras consecutivas são imagem uma da outra por reflexão num eixo vertical.',T3:'Figuras consecutivas ficam alternadamente viradas para cima e para baixo: reflexão deslizante (e não há eixos verticais nem rotações).',T4:'Figuras consecutivas estão rodadas meia volta uma da outra: rotações de 180°.',arrow:'O motivo é simétrico em relação a um eixo horizontal que o atravessa; as setas repetem-se por translação.'}[t]}],helps:['Experimenta: é possível «dobrar» o friso? Rodá-lo meia volta?'],tf:null,meta:{kind:'ftype',type:t,ans:'none'}}))}
/* ───── V/F e erros ───── */
const TFB=[
 ['Dois vetores com a mesma direção, o mesmo sentido e o mesmo comprimento são iguais.',true,'São as três características que definem um vetor.'],
 ['Vetores simétricos têm o mesmo sentido.',false,'Têm a mesma direção e o mesmo comprimento, mas sentidos opostos.'],
 ['Uma translação transforma uma figura numa figura com a mesma forma e as mesmas dimensões.',true,'A translação é uma isometria.'],
 ['Uma translação altera a amplitude dos ângulos de uma figura.',false,'Conserva comprimentos e amplitudes.'],
 ['A composição de duas translações é uma translação cujo vetor é a soma dos vetores das duas translações.',true,'T_u seguida de T_v é T_(u+v).'],
 ['A reflexão deslizante é a composição de uma reflexão com uma translação de vetor paralelo ao eixo.',true,'É a definição de reflexão deslizante.'],
 ['Um retângulo que não é um quadrado tem 4 eixos de simetria.',false,'Tem apenas 2: as mediatrizes dos lados.'],
 ['Um paralelogramo que não é retângulo nem losango não tem eixos de simetria.',true,'Tem simetria de rotação de 180°, mas nenhum eixo de simetria.'],
 ['O comprimento do vetor de componentes (3, 4) é 7.',false,'√(3² + 4²) = 5.'],
 ['Qualquer friso tem simetria de translação.',true,'O padrão repete-se indefinidamente por translação.'],
 ['Um polígono regular com n lados tem n eixos de simetria.',true,'Há n eixos: passam pelo centro.'],
 ['Pela translação de vetor (1, 2), o ponto (0, 0) é transformado no ponto (2, 1).',false,'A imagem é (0+1, 0+2) = (1, 2).'],
 ['A translação associada ao vetor nulo transforma cada ponto nele próprio.',true,'P + (0, 0) = P.'],
 ['A imagem de uma reta por uma translação é uma reta paralela à reta inicial (ou a própria reta).',true,'A translação conserva as direções.'],
 ['O vetor AB e o vetor BA são iguais.',false,'São simétricos: têm sentidos opostos.'],
 ['Uma reflexão num eixo conserva o sentido de rotação (ordem dos vértices) de uma figura.',false,'A reflexão inverte a orientação; a translação e a rotação conservam-na.']];
function qTF(level){const [s,t,e]=pick(TFB);return choiceQ({level,training:'problems',family:'tf',familyLabel:'Verdadeiro ou falso',prompt:'Indica se a afirmação é verdadeira ou falsa.',statementHtml:s,answer:t?'\\text{Verdadeira}':'\\text{Falsa}',answerText:t?'Verdadeira':'Falsa',steps:[{t:t?'Afirmação verdadeira':'Afirmação falsa',m:[],text:e}],helps:['Recorda as definições e propriedades.'],mc:{options:['Verdadeira','Falsa'],correct:t?0:1,short:true},tf:{prompt:'A afirmação seguinte é verdadeira.',truth:t,explain:e,static:true,statement:s},meta:{kind:'tf'}})}
function qError(level){const kind=pick(['tp','len','sum','glide','axes','inv']);let stmt,diag,wr,steps;
  if(kind==='tp'){const x=ri(-3,4),y=ri(-3,3),a=nz(1,4),b=nz(1,4);stmt=`P${pr(x,y)},\\ \\vec{u}=(${a},${b}):\\quad P'=(${x}-${a},\\ ${y}-${b})=(${x-a},${y-b})`;diag=`A imagem obtém-se somando o vetor: P' = (${x}+${a}, ${y}+${b}) = (${x+a}, ${y+b}).`;wr=['O vetor deve ser multiplicado pelas coordenadas do ponto.','As coordenadas devem ser trocadas.','Não há erro.'];steps=[{t:'P′ = P + u',m:[`(${x+a},${y+b})`]}]}
  else if(kind==='len'){const [p,q,d]=pick(TRI);stmt=`\\vec{u}=(${p},${q}):\\quad \\|\\vec{u}\\|=${p}+${q}=${p+q}`;diag=`O comprimento calcula-se com Pitágoras: √(${p}² + ${q}²) = ${d}.`;wr=['Devia multiplicar as componentes.','Devia usar apenas a maior componente.','Não há erro.'];steps=[{t:'Pitágoras',m:[`\\sqrt{${p}^2+${q}^2}=${d}`]}]}
  else if(kind==='sum'){const a=ri(1,4),b=ri(1,4),c=ri(1,4),d=ri(1,4);stmt=`(${a},${b})+(${c},-${d})=(${a+c},\\ ${b+d})`;diag=`A segunda componente de v é negativa: ${b} + (−${d}) = ${b-d}. O resultado é (${a+c}, ${b-d}).`;wr=['Devia multiplicar as componentes.','Devia subtrair as primeiras componentes.','Não há erro.'];steps=[{t:'Somar componente a componente',m:[`(${a+c},${b-d})`]}]}
  else if(kind==='glide'){const k=ri(1,3),x=ri(-4,-1),y=ri(-3,3);stmt=`\\text{Reflexão de eixo }x=${k},\\ P(${x},${y}):\\quad P'=(-${x<0?'('+x+')':x},\\ ${y})=(${-x},${y})`;diag=`A reflexão de eixo x = ${k} dá x' = 2×${k} − (${x}) = ${2*k-x}. Só se troca o sinal quando o eixo é x = 0.`;wr=['A ordenada devia mudar de sinal.','O eixo de reflexão é o eixo dos yy.','Não há erro.'];steps=[{t:"x′ = 2k − x",m:[`x'=2\\times${k}-(${x})=${2*k-x}`]}]}
  else if(kind==='axes'){const s=pick([['retângulo',2],['paralelogramo (não retângulo nem losango)',0],['losango (não quadrado)',2]]);stmt=`\\text{O ${s[0]} tem 4 eixos de simetria.}`;diag=`O ${s[0]} tem ${s[1]} eixo${s[1]===1?'':'s'} de simetria; só o quadrado tem 4.`;wr=['Tem tantos eixos quantos os vértices.','Tem sempre 1 eixo.','Não há erro.'];steps=[{t:'Contar os eixos',m:[]}]}
  else{const x=ri(-3,3),y=ri(-3,3),a=nz(1,4),b=nz(1,4);stmt=`P${pr(x,y)}\\mapsto P'${pr(x+a,y+b)}:\\quad \\vec{u}=P-P'=(${-a},${-b})`;diag=`O vetor vai de P para P': u = P' − P = (${a}, ${b}) (extremidade menos origem).`;wr=['O vetor devia ter as coordenadas de P′.','O vetor devia ser P + P′.','Não há erro.'];steps=[{t:'u = P′ − P',m:[`(${a},${b})`]}]}
  const opts=shuffle([[diag,true],...wr.map(w=>[w,false])]);
  return choiceQ({level,training:'problems',family:'errors',familyLabel:'Análise de erros',prompt:'Um aluno resolveu assim. Identifica o erro cometido.',statementTex:stmt,answer:diag,answerText:diag,steps,helps:['Repete o cálculo e compara com o do aluno.'],mc:{options:opts.map(o=>o[0]),correct:opts.findIndex(o=>o[1]),text:true},tf:null,meta:{kind:'err-'+kind}})}
/* ═════════ LABORATÓRIO ═════════ */
function labCalc(a,b,c,d){return{sx:a+c,sy:b+d,lu:Math.sqrt(a*a+b*b),lv:Math.sqrt(c*c+d*d),ls:Math.sqrt((a+c)**2+(b+d)**2)}}
function labFig(a,b,c,d){const P=[[-1,0],[1,0],[0,2]],P1=P.map(p=>[p[0]+a,p[1]+b]),P2=P1.map(p=>[p[0]+c,p[1]+d]);
  return gridFig({range:[-12,12,-7,7],polys:[{pts:P,names:['A','B','C'],fill:COL.fill},{pts:P1,names:["A'","B'","C'"],c:COL.given,dash:1,fill:'none'},{pts:P2,names:["A''","B''","C''"],c:COL.unk,dash:1,fill:COL.fill2}],
    vecs:[{x1:0,y1:0,x2:a,y2:b,lab:'u',c:COL.given},{x1:a,y1:b,x2:a+c,y2:b+d,lab:'v',c:'#2b8a3e'},{x1:0,y1:0,x2:a+c,y2:b+d,lab:'u+v',c:COL.unk,dash:1,off:-14}],label:'Laboratório: composição de translações'})}
const generators={vec:l=>pick([qVcoord,qVlen,qVsum])(l),trans:l=>pick([qTimg,qTfig,qTprop])(l),sym:l=>pick([qGlide,qSymFig,qFriso])(l),problems:l=>pick([qTF,qError])(l)};
const familyGenerators={vcoord:qVcoord,vlen:qVlen,vsum:qVsum,timg:qTimg,tfig:qTfig,tprop:qTprop,glide:qGlide,symfig:qSymFig,friso:qFriso,tf:qTF,errors:qError};
function generate(training,level,family){return (family?familyGenerators[family]:generators[training])(level)}
root.MathLabVetores={generate,generators,familyGenerators,labFig,labCalc,fmt};
if(typeof module!=='undefined')module.exports=root.MathLabVetores;
})(typeof window!=='undefined'?window:globalThis);
