/* MathLab 7–9 · Ângulos e polígonos (7.º ano) · V1 · geradores (sem DOM; testáveis em Node) */
(function(root){'use strict';
const ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,pick=a=>a[ri(0,a.length-1)];
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=ri(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const D2R=Math.PI/180,f2=v=>Math.round(v*100)/100;
let uid=0;
function base(o){return Object.assign({id:'ANG-'+(++uid)+'-'+Math.random().toString(36).slice(2,6),level:1,helps:[],steps:[],figure:null,solutionFigure:null,unit:'°'},o)}
/* an+b em TeX (variável x) */
function lin(a,b,v='x'){let s='';if(a!==0)s+=(a<0?'-':'')+(Math.abs(a)===1?'':Math.abs(a))+v;if(b!==0)s+=(b<0?'-':(s?'+':''))+Math.abs(b);return s||'0'}
const deg=v=>`${v}^\\circ`;
/* ───── opções ───── */
function numOptions(correct,cands){
  const seen=new Set([correct]),out=[{v:correct,ok:true}];
  for(const v of shuffle(cands)){if(!Number.isInteger(v)||v<=0||seen.has(v))continue;seen.add(v);out.push({v,ok:false});if(out.length>=4)break}
  let k=5;while(out.length<4){for(const v of [correct+k,correct-k]){if(v>0&&!seen.has(v)&&out.length<4){seen.add(v);out.push({v,ok:false})}}k+=5}
  const sh=shuffle(out);return{options:sh.map(o=>`${o.v}°`),correct:sh.findIndex(o=>o.ok),text:true}}
function numOptionsPlain(correct,cands){
  const seen=new Set([correct]),out=[{v:correct,ok:true}];
  for(const v of shuffle(cands)){if(!Number.isInteger(v)||v<=0||seen.has(v))continue;seen.add(v);out.push({v,ok:false});if(out.length>=4)break}
  let k=1;while(out.length<4){for(const v of [correct+k,correct-k]){if(v>0&&!seen.has(v)&&out.length<4){seen.add(v);out.push({v,ok:false})}}k++}
  const sh=shuffle(out);return{options:sh.map(o=>String(o.v)),correct:sh.findIndex(o=>o.ok),text:true}}
function chooseText(correct,wrongs,n=4){const seen=new Set([correct]),out=[{s:correct,ok:true}];for(const w of shuffle(wrongs)){if(seen.has(w))continue;seen.add(w);out.push({s:w,ok:false});if(out.length>=n)break}const sh=shuffle(out);return{options:sh.map(o=>o.s),correct:sh.findIndex(o=>o.ok),text:true}}
function tfNum(make,v,wrongs){const ok=Math.random()<.5,w=ok?v:pick(wrongs.filter(x=>x!==v&&x>0));return{prompt:make(w),truth:w===v,explain:null}}

/* ═════════ FIGURAS ═════════ */
const COL={ink:'#23364b',given:'#315ee7',unk:'#d9480f',fill:'#eef3ff'};
function wrap(W,H,body,label){return `<svg class="sysGraph angFig" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label||'Figura geométrica'}">${body}</svg>`}
const px=v=>f2(v);
/* marca de ângulo: centro em px (cx,cy), setor entre a1 e a2 (graus, sentido anti-horário, orientação matemática) */
function amark(cx,cy,a1,a2,label,kind,r=22,extra=''){
  const size=a2-a1,col=kind==='unk'?COL.unk:COL.given,P=t=>[cx+r*Math.cos(t*D2R),cy-r*Math.sin(t*D2R)];
  let sh;
  if(Math.abs(size-90)<1e-9){const s=r*0.62,p1=[cx+s*Math.cos(a1*D2R),cy-s*Math.sin(a1*D2R)],p3=[cx+s*Math.cos(a2*D2R),cy-s*Math.sin(a2*D2R)],p2=[p1[0]+p3[0]-cx,p1[1]+p3[1]-cy];sh=`<path d="M${px(p1[0])} ${px(p1[1])} L${px(p2[0])} ${px(p2[1])} L${px(p3[0])} ${px(p3[1])}" fill="none" stroke="${col}" stroke-width="2"/>`}
  else{const p1=P(a1),p2=P(a2);sh=`<path d="M${px(cx)} ${px(cy)} L${px(p1[0])} ${px(p1[1])} A${r} ${r} 0 ${size>180?1:0} 0 ${px(p2[0])} ${px(p2[1])} Z" fill="${col}" fill-opacity=".13" stroke="${col}" stroke-width="2"/>`}
  const mid=(a1+a2)/2,lr=r+(size<40?20:size<70?15:12)+Math.max(0,String(label||'').length-4)*(size<90?3.2:1.6),lx=cx+lr*Math.cos(mid*D2R),ly=cy-lr*Math.sin(mid*D2R);
  const txt=label?`<text x="${px(lx)}" y="${px(ly+4)}" text-anchor="middle" font-size="12.5" font-weight="700" font-family="Arial,sans-serif" fill="${col}" stroke="#fff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round">${String(label).replace(/-/g,'−')}</text>`:'';
  return `<g class="amark" data-a1="${f2(a1)}" data-a2="${f2(a2)}" data-lab="${label||''}" data-kind="${kind}"${extra}>${sh}${txt}</g>`}
const line=(x1,y1,x2,y2,w=2,col=COL.ink,dash='')=>`<line x1="${px(x1)}" y1="${px(y1)}" x2="${px(x2)}" y2="${px(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dash?` stroke-dasharray="${dash}"`:''}/>`;
const ptxt=(x,y,t,col=COL.ink,anchor='middle',size=13)=>`<text x="${px(x)}" y="${px(y)}" text-anchor="${anchor}" font-size="${size}" font-weight="700" font-family="Arial,sans-serif" fill="${col}">${t}</text>`;
/* duas retas concorrentes; marks: [{s:0..3,label,kind}] */
function crossFig(alpha,theta,marks){
  const W=300,H=220,cx=150,cy=110,L=100,beta=alpha+theta;let body='';
  for(const d of [alpha,beta])body+=line(cx-L*Math.cos(d*D2R),cy+L*Math.sin(d*D2R),cx+L*Math.cos(d*D2R),cy-L*Math.sin(d*D2R));
  const S=[[alpha,beta],[beta,alpha+180],[alpha+180,beta+180],[beta+180,alpha+360]];
  body+=`<circle cx="${cx}" cy="${cy}" r="3" fill="${COL.ink}"/>`;
  for(const m of marks)body+=amark(cx,cy,S[m.s][0],S[m.s][1],m.label,m.kind,m.r||26);
  return wrap(W,H,body,'Duas retas concorrentes')}
/* ângulos num raio/reta: T=90 (complementares) ou 180 (suplementares); parte 1 = (0,t) */
function csFig(T,t,l1,k1,l2,k2){
  const W=300,H=T===90?200:170,cx=T===90?70:150,cy=T===90?170:140,L=T===90?150:120;let body='';
  if(T===90){body+=line(cx,cy,cx+L,cy)+line(cx,cy,cx,cy-L*0.95)+line(cx,cy,cx+L*0.95*Math.cos(t*D2R),cy-L*0.95*Math.sin(t*D2R),2,COL.ink)}
  else{body+=line(cx-L,cy,cx+L,cy)+line(cx,cy,cx+L*0.9*Math.cos(t*D2R),cy-L*0.9*Math.sin(t*D2R))}
  body+=`<circle cx="${cx}" cy="${cy}" r="3" fill="${COL.ink}"/>`;
  body+=amark(cx,cy,0,t,l1,k1,T===90?40:34)+amark(cx,cy,t,T,l2,k2,T===90?40:34);
  return wrap(W,H,body,T===90?'Ângulos complementares':'Ângulos suplementares')}
/* retas paralelas r (em cima) e s (em baixo) cortadas por t (direção theta). setores: A=(0,θ) B=(θ,180) C=(180,180+θ) D=(180+θ,360) */
const SEC=['A','B','C','D'];
function secBounds(i,theta){return [[0,theta],[theta,180],[180,180+theta],[180+theta,360]][i]}
function parFig(theta,marks){
  const W=330,H=240,yP=82,yQ=172,t=1/Math.tan(theta*D2R),mx=165,Px=mx+(yQ-yP)/2*t,Qx=mx-(yQ-yP)/2*t;let body='';
  body+=line(22,yP,308,yP)+line(22,yQ,308,yQ);
  const ext=34,dx=Math.cos(theta*D2R),dy=-Math.sin(theta*D2R);
  const ux=Px-Qx,uy=yP-yQ,len=Math.hypot(ux,uy),ex=ux/len,ey=uy/len;
  body+=line(Qx-ex*ext,yQ-ey*ext,Px+ex*ext,yP+ey*ext,2,COL.ink);
  for(const yy of [yP,yQ])for(const o of [0,7])body+=`<path d="M${284+o} ${yy-6} L${291+o} ${yy} L${284+o} ${yy+6}" fill="none" stroke="${COL.ink}" stroke-width="1.6"/>`;
  body+=ptxt(16,yP-8,'r')+ptxt(16,yQ-8,'s');
  const tx=Px+ex*(ext+8),ty=yP+ey*(ext+8);body+=ptxt(tx+(ex>0?8:-8),ty+4,'t');
  body+=`<circle cx="${px(Px)}" cy="${yP}" r="3" fill="${COL.ink}"/><circle cx="${px(Qx)}" cy="${yQ}" r="3" fill="${COL.ink}"/>`;
  for(const m of marks){const [a1,a2]=secBounds(m.s,theta),c=m.at==='P'?[Px,yP]:[Qx,yQ];body+=amark(c[0],c[1],a1,a2,m.label,m.kind,m.r||24)}
  return wrap(W,H,body,'Retas paralelas cortadas por uma secante')}
/* polígono geral: pts em coordenadas matemáticas; marks [{v,label,kind,ext}] */
function fit(pts,W,H,pad){const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),minx=Math.min(...xs),maxx=Math.max(...xs),miny=Math.min(...ys),maxy=Math.max(...ys);
  const s=Math.min((W-2*pad)/((maxx-minx)||1),(H-2*pad)/((maxy-miny)||1)),ox=(W-s*(maxx-minx))/2-s*minx,oy=(H-s*(maxy-miny))/2+s*maxy;return p=>[ox+s*p[0],oy-s*p[1]]}
function sectorBetween(V,P1,P2){const a1=Math.atan2(P1[1]-V[1],P1[0]-V[0])/D2R,a2=Math.atan2(P2[1]-V[1],P2[0]-V[0])/D2R,d=(((a2-a1)%360)+360)%360;return d<=180?[a1,a1+d]:[a2,a2+360-d]}
function polyFig(pts,marks=[],opt={}){
  const W=opt.W||320,H=opt.H||220,n=pts.length;
  const extPts=marks.filter(m=>m.ext).map(m=>{const V=pts[m.v],Pv=pts[(m.v-1+n)%n];return [V[0]+(V[0]-Pv[0])*.45,V[1]+(V[1]-Pv[1])*.45]});
  const T=fit(pts.concat(extPts),W,H,opt.pad||30),Q=pts.map(T);let body='';
  body+=`<polygon class="poly" data-pts="${Q.map(p=>px(p[0])+','+px(p[1])).join(' ')}" points="${Q.map(p=>px(p[0])+','+px(p[1])).join(' ')}" fill="${COL.fill}" stroke="${COL.ink}" stroke-width="2.2" stroke-linejoin="round"/>`;
  for(const m of marks.filter(m=>m.ext)){const V=pts[m.v],Pv=pts[(m.v-1+n)%n],E=[V[0]+(V[0]-Pv[0])*.45,V[1]+(V[1]-Pv[1])*.45],a=T(V),e=T(E);body+=line(a[0],a[1],e[0],e[1],2,COL.ink,'5 4')}
  for(const t of (opt.ticks||[])){const a=Q[t[0]],b=Q[t[1]],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),nx=-dy/l*6,ny=dx/l*6;body+=line(mx-nx,my-ny,mx+nx,my+ny,2,COL.ink)}
  for(const m of marks){const V=pts[m.v],Pp=pts[(m.v-1+n)%n],Nx=pts[(m.v+1)%n],c=Q[m.v];let sec;
    const dl=(A,B)=>Math.hypot(...T(A).map((v,i)=>v-T(B)[i]));
    const r=m.r||Math.max(14,Math.min(22,0.32*Math.min(dl(V,Pp),dl(V,Nx))));
    if(m.ext){const E=[V[0]+(V[0]-Pp[0])*.45,V[1]+(V[1]-Pp[1])*.45];sec=sectorBetween(V,E,Nx)}else sec=sectorBetween(V,Pp,Nx);
    body+=amark(c[0],c[1],sec[0],sec[1],m.label,m.kind,r,` data-v="${m.v}" data-ext="${m.ext?1:0}"`)}
  return wrap(W,H,body,opt.label||'Polígono')}
function regPts(n){return Array.from({length:n},(_,i)=>[Math.cos((90+360*i/n)*D2R),Math.sin((90+360*i/n)*D2R)])}
function triPts(A,B,C,flip){const a=Math.sin(A*D2R),c=Math.sin(C*D2R),V0=[c*Math.cos(B*D2R)*(flip?-1:1),c*Math.sin(B*D2R)],V1=[0,0],V2=[a*(flip?-1:1),0];return [V0,V1,V2]}
function inscPts(arcs){let t=90+ri(-20,20);const out=[];for(let i=0;i<arcs.length;i++){out.push([Math.cos(t*D2R),Math.sin(t*D2R)]);t+=arcs[i]}return out}
function regDecompFig(n){const P=regPts(n),T=fit(P,320,240,16),Q=P.map(T);let body=`<polygon points="${Q.map(p=>px(p[0])+','+px(p[1])).join(' ')}" fill="${COL.fill}" stroke="${COL.ink}" stroke-width="2.2" stroke-linejoin="round"/>`;
  for(let i=2;i<n-1;i++)body+=line(Q[0][0],Q[0][1],Q[i][0],Q[i][1],1.8,COL.unk,'5 4');
  return wrap(320,240,body,`Polígono de ${n} lados decomposto em ${n-2} triângulos`)}
function regFig(n,marks=[]){return polyFig(regPts(n),marks,{W:320,H:240,pad:26,label:`Polígono regular de ${n} lados`})}

/* ═════════ ÁLGEBRA DOS ÂNGULOS ═════════ */
function algParts(k,total,level,lo=15,hi=150){
  for(let t=0;t<800;t++){
    const as=Array.from({length:k},()=>ri(1,3)),S=as.reduce((s,v)=>s+v,0);
    if(level===1){if(total%S)continue;const x=total/S,vals=as.map(a=>a*x);if(vals.every(v=>v>=lo&&v<=hi)&&new Set(as).size>1)return{x,parts:as.map(a=>({a,b:0})),vals};continue}
    const x=ri(8,40),bs=[];let sb=0;for(let i=0;i<k-1;i++){const b=ri(-15,25);bs.push(b);sb+=b}
    const bl=total-S*x-sb;if(Math.abs(bl)>40)continue;bs.push(bl);const vals=as.map((a,i)=>a*x+bs[i]);
    if(vals.every(v=>v>=lo&&v<=hi))return{x,parts:as.map((a,i)=>({a,b:bs[i]})),vals}}
  const as=k===2?[1,2]:[1,2,3],S=as.reduce((s,v)=>s+v,0),x=total/S;return{x,parts:as.map(a=>({a,b:0})),vals:as.map(a=>a*x)}}
function algEq(level,lo=25,hi=155){
  for(let t=0;t<800;t++){let a1=ri(2,5),a2=ri(1,a1-1);const x=level===1?ri(10,25):ri(8,30),b1=level===1?0:ri(-10,30),v=a1*x+b1,b2=v-a2*x;
    if(Math.abs(b2)>40||v<lo||v>hi)continue;if(level===1&&b2!==0&&false)continue;return{x,p1:{a:a1,b:b1},p2:{a:a2,b:b2},v}}
  return{x:20,p1:{a:3,b:0},p2:{a:2,b:20},v:60}}
const lab=p=>{const t=lin(p.a,p.b);return /[+-]/.test(t.slice(1))?`(${t})°`:`${t}°`};
function eqSteps(p1,p2,x){const d=p1.a-p2.a,rhs=p2.b-p1.b;return [{t:'Igualar as amplitudes',m:[`${lin(p1.a,p1.b)}=${lin(p2.a,p2.b)}`]},{t:'Agrupar os termos em x',m:[`${lin(d,0)}=${rhs}`]},{t:'Resolver',m:[`x=${x}`]}]}
function sumSteps(parts,T,x){const sa=parts.reduce((s,p)=>s+p.a,0),sb=parts.reduce((s,p)=>s+p.b,0);
  const m=[`${parts.map(p=>`(${lin(p.a,p.b)})`).join('+')}=${T}`,`${lin(sa,sb)}=${T}`];if(sb!==0)m.push(`${lin(sa,0)}=${T-sb}`);m.push(`x=${x}`);
  return [{t:'Escrever a equação (a soma é '+T+'°)',m:[m[0]]},{t:'Simplificar',m:m.slice(1,m.length-1)},{t:'Resolver',m:[m[m.length-1]]}]}

/* ═════════ ÂNGULOS E RETAS ═════════ */
function qCS(level){
  const T=pick([90,180]),name=T===90?'complementares':'suplementares';
  if(level<=2&&Math.random()<.35){const th=level===1?5*ri(2,T/5-2):ri(8,T-8),v=T-th,nm=T===90?'complemento':'suplemento';
    return base({level,training:'angles',family:'cs-text',familyLabel:'Complemento e suplemento',prompt:`Qual é o ${nm} de um ângulo de ${th}°?`,inputKind:'number',expected:v,answer:`x=${deg(v)}`,
      steps:[{t:T===90?'Dois ângulos são complementares se a soma é 90°':'Dois ângulos são suplementares se a soma é 180°',m:[`x+${th}^\\circ=${deg(T)}`]},{t:'Resolver',m:[`x=${T}-${th}=${v}`]}],
      meta:{kind:'cs-text',T,th,v},helps:[`Ângulos ${name}: a soma das amplitudes é ${T}°.`],mc:numOptions(v,[th,T===90?180-th:90-th,v+10,v-10]),fill:{prompt:`Qual é o ${nm} de um ângulo de ${th}°? (em graus)`,expected:v},
      tf:tfNum(w=>`Verdadeiro ou falso: o ${nm} de um ângulo de ${th}° mede ${w}°.`,v,[th,T===90?180-th:90-th,v+10,v-10])})}
  if(level===3&&Math.random()<.6){const {x,parts,vals}=algParts(2,T,3,10,T-10);
    return base({level,training:'angles',family:'cs-alg',familyLabel:'Ângulos '+name+' com equação',prompt:`Os dois ângulos assinalados são ${name}. Determina o valor de x.`,figure:csFig(T,vals[0],lab(parts[0]),'given',lab(parts[1]),'given'),inputKind:'number',expected:x,unit:'',answer:`x=${x}`,
      steps:[...sumSteps(parts,T,x),{t:'Amplitudes dos ângulos',m:[],text:`Os ângulos medem ${vals[0]}° e ${vals[1]}°.`}],meta:{kind:'cs',T,alg:true,vals,parts,x},helps:['A soma das amplitudes é '+T+'°: escreve uma equação em x.'],
      mc:numOptionsPlain(x,[vals[0],vals[1],x+5,x-5,x*2]),fill:{prompt:'Observa a figura. Determina o valor de x.',expected:x},tf:tfNum(w=>`Verdadeiro ou falso: na figura, x = ${w}.`,x,[x+5,x-5,x+10,vals[0]])})}
  const th=level===1?5*ri(2,T/5-2):ri(8,T-8),v=T-th,swap=Math.random()<.5;
  const fig=swap?csFig(T,v,'x','unk',`${th}°`,'given'):csFig(T,th,`${th}°`,'given','x','unk');
  return base({level,training:'angles',family:'cs',familyLabel:'Ângulos '+name,prompt:`Os ângulos assinalados são ${name}. Qual é o valor de x?`,figure:fig,inputKind:'number',expected:v,answer:`x=${deg(v)}`,
    steps:[{t:T===90?'Ângulos complementares: soma 90°':'Ângulos suplementares: soma 180°',m:[`x+${th}^\\circ=${deg(T)}`]},{t:'Resolver',m:[`x=${T}-${th}=${v}`]}],
    meta:{kind:'cs',T,alg:false,vals:swap?[v,th]:[th,v],v},helps:[`A soma das amplitudes de dois ângulos ${name} é ${T}°.`],mc:numOptions(v,[th,T===90?180-th:90-th,v+10,v-10]),fill:{prompt:'Observa a figura. Qual é o valor de x (em graus)?',expected:v},
    tf:tfNum(w=>`Verdadeiro ou falso: na figura, x = ${w}°.`,v,[th,T===90?180-th:90-th,v+10,v-10])})}

function qVert(level){
  const alpha=ri(8,40)+(Math.random()<.5?0:0);
  if(level===3&&Math.random()<.7){
    if(Math.random()<.55){const e=algEq(3,25,155),th=e.v;
      return base({level,training:'angles',family:'vert-alg',familyLabel:'Ângulos verticalmente opostos (equação)',prompt:'As duas retas são concorrentes. Os ângulos assinalados são verticalmente opostos. Determina o valor de x.',figure:crossFig(alpha,th,[{s:0,label:lab(e.p1),kind:'given'},{s:2,label:lab(e.p2),kind:'given'}]),inputKind:'number',expected:e.x,unit:'',answer:`x=${e.x}`,
        steps:[{t:'Ângulos verticalmente opostos são iguais',m:[`${lin(e.p1.a,e.p1.b)}=${lin(e.p2.a,e.p2.b)}`]},{t:'Agrupar os termos em x',m:[`${lin(e.p1.a-e.p2.a,0)}=${e.p2.b-e.p1.b}`]},{t:'Resolver',m:[`x=${e.x}`],text:`Cada ângulo mede ${e.v}°.`}],meta:{kind:'vert',alg:true,x:e.x,v:e.v},helps:['Ângulos verticalmente opostos têm a mesma amplitude.'],
        mc:numOptionsPlain(e.x,[e.v,e.x+5,e.x-5,e.x+10]),fill:{prompt:'Observa a figura. Determina o valor de x.',expected:e.x},tf:tfNum(w=>`Verdadeiro ou falso: na figura, x = ${w}.`,e.x,[e.v,e.x+5,e.x-5,e.x+10])})}
    const {x,parts,vals}=algParts(2,180,3,25,155);
    return base({level,training:'angles',family:'vert-alg',familyLabel:'Ângulos adjacentes (equação)',prompt:'Os ângulos assinalados são adjacentes e suplementares. Determina o valor de x.',figure:crossFig(alpha,vals[0],[{s:0,label:lab(parts[0]),kind:'given'},{s:1,label:lab(parts[1]),kind:'given'}]),inputKind:'number',expected:x,unit:'',answer:`x=${x}`,
      steps:[...sumSteps(parts,180,x),{t:'Amplitudes dos ângulos',m:[],text:`Os ângulos medem ${vals[0]}° e ${vals[1]}°.`}],meta:{kind:'vert',alg:true,x,rel:'adj'},helps:['Dois ângulos adjacentes sobre uma reta somam 180°.'],mc:numOptionsPlain(x,[vals[0],vals[1],x+5,x-5]),fill:{prompt:'Observa a figura. Determina o valor de x.',expected:x},tf:tfNum(w=>`Verdadeiro ou falso: na figura, x = ${w}.`,x,[vals[0],x+5,x-5,x+10])})}
  let th=level===1?5*ri(6,30):ri(35,145);if(th===90)th=80;
  const rel=level===1?'vert':pick(['vert','adj']),v=rel==='vert'?th:180-th,s=rel==='vert'?2:1;
  return base({level,training:'angles',family:'vert',familyLabel:rel==='vert'?'Ângulos verticalmente opostos':'Ângulos adjacentes e suplementares',prompt:rel==='vert'?'Duas retas concorrentes formam ângulos verticalmente opostos. Qual é o valor de x?':'Duas retas concorrentes formam ângulos adjacentes. Qual é o valor de x?',figure:crossFig(alpha,th,[{s:0,label:`${th}°`,kind:'given'},{s,label:'x',kind:'unk'}]),inputKind:'number',expected:v,answer:`x=${deg(v)}`,
    steps:[{t:rel==='vert'?'Ângulos verticalmente opostos são iguais':'Ângulos adjacentes sobre uma reta são suplementares',m:rel==='vert'?[`x=${th}^\\circ`]:[`x+${th}^\\circ=180^\\circ`,`x=180-${th}=${v}`]}],meta:{kind:'vert',alg:false,rel,v,th},helps:[rel==='vert'?'Ângulos verticalmente opostos têm a mesma amplitude.':'Dois ângulos adjacentes sobre uma reta somam 180°.'],
    mc:numOptions(v,[th,180-th,90-(th%90),v+10,v-10,360-2*th]),fill:{prompt:'Observa a figura. Qual é o valor de x (em graus)?',expected:v},tf:tfNum(w=>`Verdadeiro ou falso: na figura, x = ${w}°.`,v,[th,180-th,v+10,v-10])})}

const REL={corr:'correspondentes',altint:'alternos internos',altext:'alternos externos',colint:'colaterais internos',colext:'colaterais externos',vert:'verticalmente opostos',adj:'adjacentes (suplementares)'};
const EQ_REL=['corr','altint','altext','vert'],SUP_REL=['colint','colext','adj'];
const PAIR={ /* [pt,sec] -> parceiro por relação */
  corr:(p,s)=>[p==='P'?'Q':'P',s],
  altint:(p,s)=>({PC:['Q','A'],PD:['Q','B'],QA:['P','C'],QB:['P','D']})[p+s],
  altext:(p,s)=>({PA:['Q','C'],PB:['Q','D'],QC:['P','A'],QD:['P','B']})[p+s],
  colint:(p,s)=>({PC:['Q','B'],PD:['Q','A'],QB:['P','C'],QA:['P','D']})[p+s],
  colext:(p,s)=>({PA:['Q','D'],PB:['Q','C'],QD:['P','A'],QC:['P','B']})[p+s],
  vert:(p,s)=>[p,{A:'C',B:'D',C:'A',D:'B'}[s]],adj:(p,s)=>[p,{A:'B',B:'C',C:'D',D:'A'}[s]]};
const secSize=(s,th)=>s==='A'||s==='C'?th:180-th;
function pickPair(rels){for(let t=0;t<50;t++){const rel=pick(rels),p=pick(['P','Q']),s=pick(SEC),q=PAIR[rel](p,s);if(q)return{rel,g:[p,s],t:q}}return{rel:'corr',g:['P','A'],t:['Q','A']}}
function qPar(level){
  const th0=level===1?5*ri(8,28):ri(40,140),th=Math.abs(th0-90)<15?(th0<90?th0-20:th0+20):th0;
  const rels=level===1?['corr','altint','vert']:level===2?[...EQ_REL,...SUP_REL]:[...EQ_REL,...SUP_REL];
  const pr=pickPair(rels),sup=SUP_REL.includes(pr.rel),gi=SEC.indexOf(pr.g[1]),ti=SEC.indexOf(pr.t[1]),gv=secSize(pr.g[1],th),tv=secSize(pr.t[1],th);
  const statedRel=level===1?` Os ângulos assinalados são ${REL[pr.rel]}.`:'';
  const why=sup?`Ângulos ${REL[pr.rel]} (entre paralelas) são suplementares: a soma é 180°.`:`Ângulos ${REL[pr.rel]} (entre paralelas) são iguais.`;
  if(level===3&&Math.random()<.7){
    let p1,p2,x,vg,vt;
    if(!sup){const e=algEq(3,40,140);p1=e.p1;p2=e.p2;x=e.x;vg=vt=e.v}else{const r=algParts(2,180,3,40,140);p1=r.parts[0];p2=r.parts[1];x=r.x;vg=r.vals[0];vt=r.vals[1]}
    const th2=secSize(pr.g[1],1)===1?vg:180-vg;   /* θ tal que o setor dado mede vg */
    const fig=parFig(th2,[{at:pr.g[0],s:gi,label:lab(p1),kind:'given'},{at:pr.t[0],s:ti,label:lab(p2),kind:'given'}]);
    return base({level,training:'angles',family:'par-alg',familyLabel:'Paralelas e secante (equação)',prompt:'As retas r e s são paralelas e t é uma secante. Determina o valor de x.',figure:fig,inputKind:'number',expected:x,unit:'',answer:`x=${x}`,
      steps:sup?[{t:'Identificar a relação',m:[],text:why},...sumSteps([p1,p2],180,x)]:[{t:'Identificar a relação',m:[],text:why},...eqSteps(p1,p2,x)],meta:{kind:'par',alg:true,rel:pr.rel,x,th:th2},helps:['Identifica a relação entre os ângulos (correspondentes, alternos internos…) e escreve uma equação.'],mc:numOptionsPlain(x,[vg,vt,x+5,x-5]),fill:{prompt:'Observa a figura (r // s). Determina o valor de x.',expected:x},tf:tfNum(w=>`Verdadeiro ou falso: na figura, x = ${w}.`,x,[vg,x+5,x-5,x+10])})}
  const fig=parFig(th,[{at:pr.g[0],s:gi,label:`${gv}°`,kind:'given'},{at:pr.t[0],s:ti,label:'x',kind:'unk'}]);
  return base({level,training:'angles',family:'par',familyLabel:'Retas paralelas e secante',prompt:`As retas r e s são paralelas e t é uma secante.${statedRel} Qual é o valor de x?`,figure:fig,inputKind:'number',expected:tv,answer:`x=${deg(tv)}`,
    steps:[{t:'Identificar a relação entre os ângulos',m:[],text:`Os ângulos assinalados são ${REL[pr.rel]}. ${why}`},{t:'Calcular',m:sup?[`x+${gv}^\\circ=180^\\circ`,`x=180-${gv}=${tv}`]:[`x=${gv}^\\circ`]}],meta:{kind:'par',alg:false,rel:pr.rel,th,gv,v:tv},helps:['Identifica a relação (correspondentes, alternos internos, colaterais…).','Entre paralelas: correspondentes e alternos são iguais; colaterais somam 180°.'],
    mc:numOptions(tv,[gv,180-gv,90-(gv%90),tv+10,tv-10]),fill:{prompt:'Observa a figura (r // s). Qual é o valor de x (em graus)?',expected:tv},tf:tfNum(w=>`Verdadeiro ou falso: na figura, x = ${w}°.`,tv,[gv,180-gv,tv+10,tv-10])})}
function qParName(level){
  const th0=ri(40,140),th=Math.abs(th0-90)<15?th0+25:th0,pr=pickPair(level===1?['corr','altint','vert']:Object.keys(REL)),gi=SEC.indexOf(pr.g[1]),ti=SEC.indexOf(pr.t[1]);
  const pool=level===1?['correspondentes','alternos internos','verticalmente opostos','colaterais internos']:Object.values(REL);
  const right=REL[pr.rel],ch=chooseText(right,pool.filter(x=>x!==right));
  return base({level,training:'angles',family:'par-name',familyLabel:'Nome dos pares de ângulos',prompt:'As retas r e s são paralelas e t é uma secante. Como se chamam os ângulos α e β assinalados?',figure:parFig(th,[{at:pr.g[0],s:gi,label:'α',kind:'given'},{at:pr.t[0],s:ti,label:'β',kind:'unk'}]),inputKind:'choice',answer:right,answerText:right,
    steps:[{t:'Observar a posição dos ângulos',m:[],text:`Os ângulos α e β são ${right}.`+(SUP_REL.includes(pr.rel)?' Entre paralelas, somam 180°.':' Entre paralelas, são iguais.')}],meta:{kind:'parname',rel:pr.rel,th},helps:['Vê se estão do mesmo lado ou de lados opostos da secante, e se estão entre as paralelas (internos) ou fora (externos).'],mc:ch,tf:null})}

/* ═════════ TRIÂNGULOS ═════════ */
function triFig(A,B,C,marks,opt={}){const flip=Math.random()<.5;return polyFig(triPts(A,B,C,flip),marks,Object.assign({W:300,H:190,pad:34,label:'Triângulo'},opt))}
function qTsum(level){
  let A,B,C;for(;;){if(level===1){A=5*ri(5,16);B=5*ri(5,16)}else{A=ri(25,95);B=ri(25,95)}C=180-A-B;if(C>=20&&C<=140&&(level===1?C%5===0:true))break}
  const right=level===1&&Math.random()<.3;if(right){A=90;B=5*ri(5,15);C=90-B}
  const angs=[A,B,C],u=ri(0,2),gi=[0,1,2].filter(i=>i!==u),lbl=i=>`${angs[i]}°`;
  const marks=[{v:u,label:'x',kind:'unk'},...gi.map(i=>({v:i,label:lbl(i),kind:'given'}))],S=angs[gi[0]]+angs[gi[1]],v=angs[u];
  return base({level,training:'triangles',family:'tsum',familyLabel:'Soma dos ângulos de um triângulo',prompt:'Determina o valor de x.',figure:triFig(A,B,C,marks),inputKind:'number',expected:v,answer:`x=${deg(v)}`,
    steps:[{t:'A soma dos ângulos internos de um triângulo é 180°',m:[`x+${angs[gi[0]]}^\\circ+${angs[gi[1]]}^\\circ=180^\\circ`]},{t:'Calcular',m:[`x=180-(${angs[gi[0]]}+${angs[gi[1]]})=180-${S}=${v}`]}],meta:{kind:'tsum',angs,u,v},helps:['A soma dos ângulos internos de qualquer triângulo é 180°.'],
    mc:numOptions(v,[S,360-S,90-(S%90),v+10,v-10,180-angs[gi[0]]]),fill:{prompt:'Observa o triângulo. Qual é o valor de x (em graus)?',expected:v},tf:tfNum(w=>`Verdadeiro ou falso: no triângulo, x = ${w}°.`,v,[S,v+10,v-10,180-angs[gi[0]]])})}
function qText(level){
  let A,B,C;for(;;){A=level===1?5*ri(5,16):ri(25,95);B=level===1?5*ri(5,16):ri(25,95);C=180-A-B;if(C>=20&&C<=140&&(level===1?C%5===0:true))break}
  const angs=[A,B,C],i=ri(0,2),j=(i+1)%3,k=(i+2)%3,E=180-angs[i],mode=level===1?'a':pick(['a','b']);
  if(mode==='a'){const marks=[{v:i,ext:true,label:'x',kind:'unk'},{v:j,label:`${angs[j]}°`,kind:'given'},{v:k,label:`${angs[k]}°`,kind:'given'}];
    return base({level,training:'triangles',family:'text',familyLabel:'Ângulo externo',prompt:'Determina o valor de x (ângulo externo do triângulo).',figure:triFig(A,B,C,marks),inputKind:'number',expected:E,answer:`x=${deg(E)}`,
      steps:[{t:'Um ângulo externo é igual à soma dos dois ângulos internos não adjacentes',m:[`x=${angs[j]}^\\circ+${angs[k]}^\\circ=${E}^\\circ`]},{t:'Confirmar',m:[],text:`Em alternativa: o ângulo interno adjacente mede ${angs[i]}° e \\(${angs[i]}+x=180\\), logo \\(x=${E}\\).`}],meta:{kind:'text',angs,i,mode,E},helps:['O ângulo externo é suplementar do ângulo interno adjacente.','Também é igual à soma dos outros dois ângulos internos.'],
      mc:numOptions(E,[angs[i],angs[j],angs[k],E+10,E-10,360-E]),fill:{prompt:'Observa o triângulo. Qual é o valor de x (em graus)?',expected:E},tf:tfNum(w=>`Verdadeiro ou falso: no triângulo, x = ${w}°.`,E,[angs[i],angs[j]+10,E+10,E-10])})}
  const marks=[{v:i,ext:true,label:`${E}°`,kind:'given'},{v:j,label:`${angs[j]}°`,kind:'given'},{v:k,label:'x',kind:'unk'}],v=angs[k];
  return base({level,training:'triangles',family:'text',familyLabel:'Ângulo externo',prompt:'Dado o ângulo externo assinalado, determina o valor de x.',figure:triFig(A,B,C,marks),inputKind:'number',expected:v,answer:`x=${deg(v)}`,
    steps:[{t:'O ângulo externo é igual à soma dos dois ângulos internos não adjacentes',m:[`${E}^\\circ=${angs[j]}^\\circ+x`]},{t:'Resolver',m:[`x=${E}-${angs[j]}=${v}`]}],meta:{kind:'text',angs,i,mode,E,v},helps:['O ângulo externo é igual à soma dos dois ângulos internos não adjacentes.'],
    mc:numOptions(v,[E,E+angs[j],angs[i],v+10,v-10]),fill:{prompt:'Observa o triângulo. Qual é o valor de x (em graus)?',expected:v},tf:tfNum(w=>`Verdadeiro ou falso: no triângulo, x = ${w}°.`,v,[E,angs[i],v+10,v-10])})}
function qTiso(level){
  const kind=level===1?pick(['apex','base','equi']):level===2?pick(['apex','base']):pick(['apex','base','alg']);
  const ticksFor=[[0,1],[0,2]];
  if(kind==='equi'){const marks=[{v:0,label:'x',kind:'unk'}];return base({level,training:'triangles',family:'tiso',familyLabel:'Triângulo equilátero',prompt:'O triângulo é equilátero (os três lados são iguais). Qual é o valor de x?',figure:polyFig(triPts(60,60,60,false),marks,{W:300,H:190,pad:34,ticks:[[0,1],[1,2],[2,0]]}),inputKind:'number',expected:60,answer:`x=${deg(60)}`,
    steps:[{t:'Num triângulo equilátero os três ângulos são iguais',m:[`3x=180^\\circ`,`x=60^\\circ`]}],meta:{kind:'tiso',type:'equi',angs:[60,60,60],v:60},helps:['Os três ângulos são iguais e somam 180°.'],mc:numOptions(60,[30,45,90,120]),fill:{prompt:'O triângulo é equilátero. Qual é o valor de x (em graus)?',expected:60},tf:null})}
  if(kind==='apex'){const ap=level===1?10*ri(2,12):2*ri(10,60),b=(180-ap)/2,marks=[{v:0,label:`${ap}°`,kind:'given'},{v:1,label:'x',kind:'unk'}];
    return base({level,training:'triangles',family:'tiso',familyLabel:'Triângulo isósceles',prompt:'O triângulo é isósceles (os lados com marcas são iguais). Qual é o valor de x?',figure:polyFig(triPts(ap,b,b,false),marks,{W:300,H:190,pad:34,ticks:ticksFor}),inputKind:'number',expected:b,answer:`x=${deg(b)}`,
      steps:[{t:'Os ângulos da base de um triângulo isósceles são iguais',m:[`x+x+${ap}^\\circ=180^\\circ`]},{t:'Resolver',m:[`2x=${180-ap}^\\circ`,`x=${b}^\\circ`]}],meta:{kind:'tiso',type:'apex',angs:[ap,b,b],v:b},helps:['Os dois ângulos da base são iguais.','A soma dos três ângulos é 180°.'],mc:numOptions(b,[180-ap,ap,(180-ap)/2+10,b-10,90-ap]),fill:{prompt:'O triângulo é isósceles. Qual é o valor de x (em graus)?',expected:b},tf:tfNum(w=>`Verdadeiro ou falso: no triângulo isósceles, x = ${w}°.`,b,[180-ap,ap,b+10,b-10])})}
  if(kind==='base'){const b=level===1?5*ri(4,16):ri(25,80),ap=180-2*b,marks=[{v:1,label:`${b}°`,kind:'given'},{v:0,label:'x',kind:'unk'}];
    return base({level,training:'triangles',family:'tiso',familyLabel:'Triângulo isósceles',prompt:'O triângulo é isósceles (os lados com marcas são iguais). Qual é o valor de x?',figure:polyFig(triPts(ap,b,b,false),marks,{W:300,H:190,pad:34,ticks:ticksFor}),inputKind:'number',expected:ap,answer:`x=${deg(ap)}`,
      steps:[{t:'Os ângulos da base são iguais',m:[`${b}^\\circ+${b}^\\circ+x=180^\\circ`]},{t:'Resolver',m:[`x=180-${2*b}=${ap}`]}],meta:{kind:'tiso',type:'base',angs:[ap,b,b],v:ap},helps:['Os dois ângulos da base são iguais.'],mc:numOptions(ap,[180-b,b,2*b,ap+10,ap-10]),fill:{prompt:'O triângulo é isósceles. Qual é o valor de x (em graus)?',expected:ap},tf:tfNum(w=>`Verdadeiro ou falso: no triângulo isósceles, x = ${w}°.`,ap,[180-b,b,ap+10,ap-10])})}
  const e=algEq(3,25,80),b=e.v,ap=180-2*b;
  if(ap<15)return qTiso(level);
  return base({level,training:'triangles',family:'tiso',familyLabel:'Triângulo isósceles (equação)',prompt:'O triângulo é isósceles (os lados com marcas são iguais). Determina o valor de x.',figure:polyFig(triPts(ap,b,b,false),[{v:1,label:lab(e.p1),kind:'given'},{v:2,label:lab(e.p2),kind:'given'}],{W:300,H:190,pad:34,ticks:ticksFor}),inputKind:'number',expected:e.x,unit:'',answer:`x=${e.x}`,
    steps:[{t:'Os ângulos da base são iguais',m:[`${lin(e.p1.a,e.p1.b)}=${lin(e.p2.a,e.p2.b)}`]},{t:'Agrupar os termos em x',m:[`${lin(e.p1.a-e.p2.a,0)}=${e.p2.b-e.p1.b}`]},{t:'Resolver',m:[`x=${e.x}`],text:`Cada ângulo da base mede ${b}°.`}],meta:{kind:'tiso',type:'alg',angs:[ap,b,b],x:e.x,alg:true},helps:['Os ângulos da base são iguais: iguala as duas expressões.'],mc:numOptionsPlain(e.x,[b,e.x+5,e.x-5,ap]),fill:{prompt:'Observa o triângulo isósceles. Determina o valor de x.',expected:e.x},tf:null})}
function qTalg(level){
  const r=algParts(3,180,level,20,130),order=shuffle([0,1,2]),parts=order.map(i=>r.parts[i]),vals=order.map(i=>r.vals[i]);
  const marks=parts.map((p,i)=>({v:i,label:lab(p),kind:'given'}));
  return base({level,training:'triangles',family:'talg',familyLabel:'Triângulo e equação',prompt:'Determina o valor de x.',figure:triFig(vals[0],vals[1],vals[2],marks),inputKind:'number',expected:r.x,unit:'',answer:`x=${r.x}`,
    steps:[...sumSteps(parts,180,r.x),{t:'Amplitudes dos ângulos',m:[],text:`Os ângulos medem ${vals.join('°, ')}°.`}],meta:{kind:'talg',vals,x:r.x},helps:['A soma dos ângulos internos de um triângulo é 180°: escreve uma equação.'],mc:numOptionsPlain(r.x,[vals[0],vals[1],r.x+5,r.x-5,r.x*2]),fill:{prompt:'Observa o triângulo. Determina o valor de x.',expected:r.x},tf:tfNum(w=>`Verdadeiro ou falso: no triângulo, x = ${w}.`,r.x,[vals[0],r.x+5,r.x-5,r.x+10])})}

/* ═════════ POLÍGONOS ═════════ */
const NAMES={3:'triângulo',4:'quadrilátero',5:'pentágono',6:'hexágono',7:'heptágono',8:'octógono',9:'eneágono',10:'decágono'};
const polyName=n=>NAMES[n]?`${NAMES[n]}`:`polígono de ${n} lados`;
const DIV360=[3,4,5,6,8,9,10,12,15,18,20,24];
function qPsum(level){const n=level===1?ri(5,8):level===2?ri(5,12):ri(7,20),S=(n-2)*180;
  return base({level,training:'polygons',family:'psum',familyLabel:'Soma dos ângulos internos',prompt:`Qual é a soma das amplitudes dos ângulos internos de um ${polyName(n)}?`,figure:regFig(n),solutionFigure:regDecompFig(n),inputKind:'number',expected:S,answer:`S=${deg(S)}`,
    steps:[{t:'Decompor em triângulos a partir de um vértice',m:[],text:`Um polígono de ${n} lados decompõe-se em ${n-2} triângulos.`},{t:'Cada triângulo tem soma 180°',m:[`S=(${n}-2)\\times 180^\\circ=${n-2}\\times 180^\\circ=${S}^\\circ`]}],meta:{kind:'psum',n,S},helps:['Um polígono de n lados decompõe-se em n − 2 triângulos.','Cada triângulo tem ângulos internos que somam 180°.'],
    mc:numOptions(S,[n*180,(n-1)*180,(n-3)*180,360,(n-2)*90,S+180]),fill:{prompt:`Soma dos ângulos internos de um polígono de ${n} lados (em graus)?`,expected:S},tf:tfNum(w=>`Verdadeiro ou falso: a soma dos ângulos internos de um ${polyName(n)} é ${w}°.`,S,[n*180,(n-1)*180,(n-3)*180,360])})}
function qPn(level){const n=level===1?ri(5,8):level===2?ri(5,12):ri(7,20),S=(n-2)*180;
  return base({level,training:'polygons',family:'pn',familyLabel:'Número de lados',prompt:`A soma das amplitudes dos ângulos internos de um polígono convexo é ${S}°. Quantos lados tem o polígono?`,inputKind:'number',expected:n,unit:'lados',answer:`n=${n}`,
    steps:[{t:'Usar a fórmula da soma dos ângulos internos',m:[`(n-2)\\times 180=${S}`]},{t:'Dividir por 180',m:[`n-2=\\frac{${S}}{180}=${n-2}`]},{t:'Resolver',m:[`n=${n-2}+2=${n}`]}],meta:{kind:'pn',n,S},helps:['A soma é (n − 2) × 180°.'],mc:numOptionsPlain(n,[n-2,n+1,n-1,S/180,n+2]),fill:{prompt:`A soma dos ângulos internos é ${S}°. Quantos lados tem o polígono?`,expected:n},tf:tfNum(w=>`Verdadeiro ou falso: um polígono convexo cuja soma dos ângulos internos é ${S}° tem ${w} lados.`,n,[n-2,n+1,n-1,n+2])})}
function qPreg(level){const n=pick(level===1?[3,4,5,6,8,10,12]:level===2?[5,6,8,9,10,12,15]:DIV360.filter(x=>x>=5)),S=(n-2)*180,v=S/n;
  return base({level,training:'polygons',family:'preg',familyLabel:'Polígono regular: ângulo interno',prompt:`Qual é a amplitude de cada ângulo interno de um ${polyName(n)} regular?`,figure:regFig(n,[{v:0,label:'x',kind:'unk'}]),inputKind:'number',expected:v,answer:`x=${deg(v)}`,
    steps:[{t:'Soma dos ângulos internos',m:[`S=(${n}-2)\\times 180^\\circ=${S}^\\circ`]},{t:`Dividir pelos ${n} ângulos iguais`,m:[`x=\\frac{${S}}{${n}}=${v}^\\circ`]}],meta:{kind:'preg',n,v},helps:['Calcula primeiro a soma dos ângulos internos.','Num polígono regular todos os ângulos são iguais.'],
    mc:numOptions(v,[360/n,180-v,S/(n-1),v+10,v-10,(n-2)*90]),fill:{prompt:`Ângulo interno de um polígono regular de ${n} lados (em graus)?`,expected:v},tf:tfNum(w=>`Verdadeiro ou falso: cada ângulo interno de um ${polyName(n)} regular mede ${w}°.`,v,[360/n,180-v,v+10,v-10])})}
function qPext(level){const n=pick(level===1?[3,4,5,6,8,10,12]:DIV360),e=360/n,i=180-e,mode=level===1?'ext':pick(['ext','nfromext','nfromint']);
  if(mode==='ext')return base({level,training:'polygons',family:'pext',familyLabel:'Ângulo externo de um polígono regular',prompt:`Qual é a amplitude de cada ângulo externo de um ${polyName(n)} regular?`,figure:regFig(n,[{v:0,ext:true,label:'x',kind:'unk'}]),inputKind:'number',expected:e,answer:`x=${deg(e)}`,
    steps:[{t:'A soma dos ângulos externos de um polígono convexo é 360°',m:[`x=\\frac{360}{${n}}=${e}^\\circ`]},{t:'Verificar com o ângulo interno',m:[`${i}^\\circ+${e}^\\circ=180^\\circ`]}],meta:{kind:'pext',n,mode,v:e},helps:['A soma dos ângulos externos (um por vértice) de qualquer polígono convexo é 360°.'],mc:numOptions(e,[i,180-i-e+e,e*2,360-e,e+10]),fill:{prompt:`Ângulo externo de um polígono regular de ${n} lados (em graus)?`,expected:e},tf:tfNum(w=>`Verdadeiro ou falso: cada ângulo externo de um ${polyName(n)} regular mede ${w}°.`,e,[i,e*2,e+10,e-5])});
  if(mode==='nfromext')return base({level,training:'polygons',family:'pext',familyLabel:'Número de lados (ângulo externo)',prompt:`Cada ângulo externo de um polígono regular mede ${e}°. Quantos lados tem o polígono?`,inputKind:'number',expected:n,unit:'lados',answer:`n=${n}`,
    steps:[{t:'A soma dos ângulos externos é 360°',m:[`n\\times ${e}^\\circ=360^\\circ`,`n=\\frac{360}{${e}}=${n}`]}],meta:{kind:'pext',n,mode,e},helps:['Os n ângulos externos, todos iguais, somam 360°.'],mc:numOptionsPlain(n,[n+2,n-1,n+1,e,180/e]),fill:{prompt:`Cada ângulo externo de um polígono regular mede ${e}°. Quantos lados tem?`,expected:n},tf:null});
  return base({level,training:'polygons',family:'pext',familyLabel:'Número de lados (ângulo interno)',prompt:`Cada ângulo interno de um polígono regular mede ${i}°. Quantos lados tem o polígono?`,inputKind:'number',expected:n,unit:'lados',answer:`n=${n}`,
    steps:[{t:'Calcular o ângulo externo (suplementar do interno)',m:[`180^\\circ-${i}^\\circ=${e}^\\circ`]},{t:'A soma dos ângulos externos é 360°',m:[`n=\\frac{360}{${e}}=${n}`]}],meta:{kind:'pext',n,mode,i},helps:['O ângulo externo é suplementar do interno.','Os ângulos externos somam 360°.'],mc:numOptionsPlain(n,[n+2,n-1,n+1,e,Math.round(180/i)||1]),fill:{prompt:`Cada ângulo interno de um polígono regular mede ${i}°. Quantos lados tem?`,expected:n},tf:null})}
function qPmiss(level){
  const n=level===1?4:level===2?pick([4,5]):pick([4,5,6]);
  let arcs;for(;;){arcs=[];let rem=360;for(let k=0;k<n-1;k++){const a=2*ri(20,70);arcs.push(a);rem-=a}if(rem>=40&&rem<=140&&rem%2===0){arcs.push(rem);break}}
  const ang=arcs.map((_,i)=>180-(arcs[(i-1+n)%n]+arcs[i])/2);if(ang.some(a=>a<30||a>150))return qPmiss(level);
  const u=ri(0,n-1),marks=ang.map((a,i)=>i===u?{v:i,label:'x',kind:'unk'}:{v:i,label:`${a}°`,kind:'given'}),S=(n-2)*180,v=ang[u],known=ang.filter((_,i)=>i!==u),ks=known.reduce((s,t)=>s+t,0);
  return base({level,training:'polygons',family:'pmiss',familyLabel:'Ângulo em falta num polígono',prompt:`Determina o valor de x no ${polyName(n)}.`,figure:polyFig(inscPts(arcs),marks,{W:320,H:230,pad:34,label:polyName(n)}),inputKind:'number',expected:v,answer:`x=${deg(v)}`,
    steps:[{t:`Soma dos ângulos internos de um ${polyName(n)}`,m:[`S=(${n}-2)\\times 180^\\circ=${S}^\\circ`]},{t:'Escrever a equação',m:[`x+${known.join('+')}=${S}`,`x+${ks}=${S}`]},{t:'Resolver',m:[`x=${S}-${ks}=${v}`]}],meta:{kind:'pmiss',n,ang,u,v},helps:[`A soma dos ângulos internos de um ${polyName(n)} é ${S}°.`],mc:numOptions(v,[ks,S-ks+10,v+10,v-10,360-ks,180-ks%180||10]),fill:{prompt:`Observa o ${polyName(n)}. Qual é o valor de x (em graus)?`,expected:v},tf:tfNum(w=>`Verdadeiro ou falso: no ${polyName(n)}, x = ${w}°.`,v,[ks,v+10,v-10,360-ks])})}
function qPquad(level){
  if(level===3&&Math.random()<.5){const r=algParts(2,180,3,30,150),th=r.vals[0];if(Math.abs(th-90)<14)return qPquad(level);
    const A=th,w=1,d=0.7,Ap=[0,0],Bp=[w,0],Dp=[d*Math.cos(A*D2R),d*Math.sin(A*D2R)],Cp=[w+Dp[0],Dp[1]];
    return base({level,training:'polygons',family:'pquad',familyLabel:'Paralelogramo (equação)',prompt:'O quadrilátero é um paralelogramo. Determina o valor de x.',figure:polyFig([Ap,Bp,Cp,Dp],[{v:0,label:lab(r.parts[0]),kind:'given'},{v:1,label:lab(r.parts[1]),kind:'given'}],{W:320,H:200,pad:36,label:'Paralelogramo'}),inputKind:'number',expected:r.x,unit:'',answer:`x=${r.x}`,
      steps:[{t:'Num paralelogramo, ângulos consecutivos são suplementares',m:[],text:'Os ângulos de vértices consecutivos somam 180°.'},...sumSteps(r.parts,180,r.x)],meta:{kind:'pquad',alg:true,x:r.x,A},helps:['Num paralelogramo, ângulos consecutivos somam 180°.'],mc:numOptionsPlain(r.x,[r.vals[0],r.vals[1],r.x+5,r.x-5]),fill:{prompt:'Observa o paralelogramo. Determina o valor de x.',expected:r.x},tf:null})}
  let th=level===1?5*ri(4,16):ri(35,145);if(Math.abs(th-90)<14)th=th<90?th-15:th+15;const ask=pick(['B','C','D']),A=th,w=1,d=pick([.6,.75,.9]),Ap=[0,0],Bp=[w,0],Dp=[d*Math.cos(A*D2R),d*Math.sin(A*D2R)],Cp=[w+Dp[0],Dp[1]],vi={B:1,C:2,D:3}[ask],v=ask==='C'?th:180-th;
  return base({level,training:'polygons',family:'pquad',familyLabel:'Ângulos de um paralelogramo',prompt:'O quadrilátero é um paralelogramo. Qual é o valor de x?',figure:polyFig([Ap,Bp,Cp,Dp],[{v:0,label:`${th}°`,kind:'given'},{v:vi,label:'x',kind:'unk'}],{W:320,H:200,pad:36,label:'Paralelogramo'}),inputKind:'number',expected:v,answer:`x=${deg(v)}`,
    steps:ask==='C'?[{t:'Num paralelogramo, ângulos opostos são iguais',m:[`x=${th}^\\circ`]}]:[{t:'Num paralelogramo, ângulos consecutivos são suplementares',m:[`x+${th}^\\circ=180^\\circ`,`x=180-${th}=${v}`]}],meta:{kind:'pquad',alg:false,th,ask,v},helps:['Num paralelogramo: ângulos opostos são iguais e ângulos consecutivos somam 180°.'],mc:numOptions(v,[th,180-th,360-2*th,v+10,v-10]),fill:{prompt:'Observa o paralelogramo. Qual é o valor de x (em graus)?',expected:v},tf:tfNum(w=>`Verdadeiro ou falso: no paralelogramo, x = ${w}°.`,v,[th,180-th,v+10,v-10])})}

/* ═════════ CONCEITOS, ERROS E PROBLEMAS ═════════ */
const TF=[
 ['A soma dos ângulos internos de qualquer triângulo é 180°.',true,'É uma propriedade de todos os triângulos.'],
 ['Dois ângulos complementares somam 180°.',false,'Complementares somam 90°; suplementares somam 180°.'],
 ['Ângulos verticalmente opostos são iguais.',true,'Têm a mesma amplitude.'],
 ['Um triângulo pode ter dois ângulos retos.',false,'Dois ângulos retos somam 180° e não sobraria nada para o terceiro ângulo.'],
 ['Um ângulo obtuso mede mais de 90° e menos de 180°.',true,'Agudo: menos de 90°; reto: 90°; obtuso: entre 90° e 180°.'],
 ['Entre retas paralelas, os ângulos alternos internos são iguais.',true,'Retas paralelas cortadas por uma secante formam ângulos alternos internos iguais.'],
 ['Entre retas paralelas, os ângulos colaterais internos são iguais.',false,'Os ângulos colaterais internos são suplementares: somam 180°.'],
 ['A soma dos ângulos externos de um polígono convexo é 360°.',true,'Vale para qualquer polígono convexo (um ângulo externo por vértice).'],
 ['A soma dos ângulos internos de um quadrilátero é 180°.',false,'É (4 − 2) × 180° = 360°.'],
 ['Num triângulo isósceles os ângulos da base são iguais.',true,'Aos lados iguais opõem-se ângulos iguais.'],
 ['Um ângulo externo de um triângulo é igual à soma dos dois ângulos internos não adjacentes.',true,'É uma consequência de a soma dos ângulos internos ser 180°.'],
 ['Existe um triângulo com lados de 3 cm, 4 cm e 8 cm.',false,'Em qualquer triângulo, cada lado é menor do que a soma dos outros dois: 8 > 3 + 4.'],
 ['O ângulo interno de um polígono regular de n lados é 360° ÷ n.',false,'360° ÷ n é o ângulo externo. O interno é 180° menos esse valor.'],
 ['Os ângulos adjacentes sobre uma reta são suplementares.',true,'Juntos formam um ângulo raso (180°).']];
function qTF(level){const [s,t,e]=pick(TF);return base({level,training:'concepts',family:'tf',familyLabel:'Verdadeiro ou falso',prompt:'Indica se a afirmação é verdadeira ou falsa.',statementHtml:s,inputKind:'choice',answer:t?'\\text{Verdadeira}':'\\text{Falsa}',answerText:t?'Verdadeira':'Falsa',steps:[{t:t?'Afirmação verdadeira':'Afirmação falsa',m:[],text:e}],helps:['Pensa numa figura ou num exemplo.'],mc:{options:['Verdadeira','Falsa'],correct:t?0:1,short:true},tf:{prompt:'Indica se a afirmação é verdadeira ou falsa.',truth:t,explain:e,statement:s,static:true}})}
function qClass(level){
  const kind=pick(['angle','triang','trilad','exists']);
  if(kind==='angle'){const v=pick([ri(10,80),90,ri(100,170),180]),c=v<90?'agudo':v===90?'reto':v<180?'obtuso':'raso';
    return base({level,training:'concepts',family:'class',familyLabel:'Classificação de ângulos',prompt:`Como se classifica um ângulo de ${v}°?`,inputKind:'choice',answer:c,answerText:c,steps:[{t:'Comparar com 90° e 180°',m:[],text:'Agudo: menos de 90°. Reto: 90°. Obtuso: entre 90° e 180°. Raso: 180°.'}],meta:{kind:'class',sub:'angle',v,c},helps:['Compara com 90° e 180°.'],mc:{options:['agudo','reto','obtuso','raso'],correct:['agudo','reto','obtuso','raso'].indexOf(c),text:true},tf:null})}
  if(kind==='triang'){let A,B,C,c;for(;;){A=ri(20,110);B=ri(20,110);C=180-A-B;if(C<15||C>140)continue;c=[A,B,C].some(x=>x===90)?'retângulo':[A,B,C].some(x=>x>90)?'obtusângulo':'acutângulo';if(Math.random()<.3&&c!=='retângulo'){A=90;B=ri(20,70);C=90-B;c='retângulo'}break}
    return base({level,training:'concepts',family:'class',familyLabel:'Classificação de triângulos',prompt:`Um triângulo tem ângulos de ${A}°, ${B}° e ${C}°. Como se classifica quanto aos ângulos?`,inputKind:'choice',answer:c,answerText:c,steps:[{t:'Ver se há um ângulo reto ou obtuso',m:[],text:'Acutângulo: três ângulos agudos. Retângulo: um ângulo reto. Obtusângulo: um ângulo obtuso.'}],meta:{kind:'class',sub:'triang',angs:[A,B,C],c},helps:['Procura um ângulo igual ou maior do que 90°.'],mc:{options:['acutângulo','retângulo','obtusângulo'],correct:['acutângulo','retângulo','obtusângulo'].indexOf(c),text:true},tf:null})}
  if(kind==='trilad'){const t=pick(['equilátero','isósceles','escaleno']);let a,b,c3;if(t==='equilátero'){a=b=c3=ri(3,12)}else if(t==='isósceles'){a=b=ri(4,12);do{c3=ri(2,2*a-1)}while(c3===a)}else{do{a=ri(3,12);b=ri(3,12);c3=ri(3,12)}while(a===b||b===c3||a===c3||a+b<=c3||a+c3<=b||b+c3<=a)}
    const L=shuffle([a,b,c3]);return base({level,training:'concepts',family:'class',familyLabel:'Classificação de triângulos',prompt:`Um triângulo tem lados de ${L[0]} cm, ${L[1]} cm e ${L[2]} cm. Como se classifica quanto aos lados?`,inputKind:'choice',answer:t,answerText:t,steps:[{t:'Comparar os comprimentos dos lados',m:[],text:'Equilátero: três lados iguais. Isósceles: dois lados iguais. Escaleno: três lados diferentes.'}],meta:{kind:'class',sub:'trilad',sides:L,c:t},helps:['Quantos lados têm o mesmo comprimento?'],mc:{options:['equilátero','isósceles','escaleno'],correct:['equilátero','isósceles','escaleno'].indexOf(t),text:true},tf:null})}
  const ok=Math.random()<.5;let a=ri(3,10),b=ri(3,10),c3;if(ok){c3=ri(Math.abs(a-b)+1,a+b-1)}else{c3=a+b+ri(0,4)}if(!ok&&Math.random()<.5){c3=a+b}
  const L=shuffle([a,b,c3]),ex=Math.max(...L)<L.reduce((s,v)=>s+v,0)-Math.max(...L);
  return base({level,training:'concepts',family:'class',familyLabel:'Desigualdade triangular',prompt:`É possível construir um triângulo com lados de ${L[0]} cm, ${L[1]} cm e ${L[2]} cm?`,inputKind:'choice',answer:ex?'Sim':'Não',answerText:ex?'Sim':'Não',steps:[{t:'O maior lado tem de ser menor do que a soma dos outros dois',m:[],text:`Maior lado: ${Math.max(...L)} cm. Soma dos outros dois: ${L.reduce((s,v)=>s+v,0)-Math.max(...L)} cm. ${ex?'Como '+Math.max(...L)+' < '+(L.reduce((s,v)=>s+v,0)-Math.max(...L))+', é possível.':'Como '+Math.max(...L)+' não é menor do que '+(L.reduce((s,v)=>s+v,0)-Math.max(...L))+', não é possível.'}`}],meta:{kind:'class',sub:'exists',sides:L,ex},helps:['Compara o maior lado com a soma dos outros dois.'],mc:{options:['Sim','Não'],correct:ex?0:1,short:true},tf:null})}
function qError(level){
  const kind=pick(['soma','cs','altint','tri360','ext','regint']);let stmt,diag,wr,steps,n=ri(5,9),a=5*ri(2,16);
  if(kind==='soma'){stmt=`S=${n}\\times 180^\\circ=${n*180}^\\circ\\quad(${polyName(n)})`;diag=`Esqueceu-se de subtrair 2: a soma é \\((${n}-2)\\times 180^\\circ=${(n-2)*180}^\\circ\\).`;wr=['Devia multiplicar por 360°.','Devia dividir por 180°.','Não há erro.'];steps=[{t:'A soma é (n − 2) × 180°',m:[`S=(${n}-2)\\times 180^\\circ=${(n-2)*180}^\\circ`]}]}
  else if(kind==='cs'){stmt=`\\text{Complementar de }${a}^\\circ:\\ 180^\\circ-${a}^\\circ=${180-a}^\\circ`;diag='Confundiu complementar (soma 90°) com suplementar (soma 180°).';wr=['Devia somar os ângulos.','Devia dividir por 2.','Não há erro.'];steps=[{t:'Complementares somam 90°',m:[`90^\\circ-${a}^\\circ=${90-a}^\\circ`]}]}
  else if(kind==='altint'){stmt=`\\text{Alternos internos entre paralelas: }x+${a}^\\circ=180^\\circ\\Rightarrow x=${180-a}^\\circ`;diag='Os alternos internos são iguais (não suplementares): x = '+a+'°.';wr=['Devia usar 360°.','Devia usar 90°.','Não há erro.'];steps=[{t:'Alternos internos entre paralelas são iguais',m:[`x=${a}^\\circ`]}]}
  else if(kind==='tri360'){const b=5*ri(4,14),c=180-a-b;if(c<10)return qError(level);stmt=`x=360^\\circ-${a}^\\circ-${b}^\\circ=${360-a-b}^\\circ`;diag='A soma dos ângulos de um triângulo é 180°, não 360°.';wr=['Devia somar os dois ângulos.','Devia dividir por 3.','Não há erro.'];steps=[{t:'Soma 180°',m:[`x=180^\\circ-${a}^\\circ-${b}^\\circ=${c}^\\circ`]}]}
  else if(kind==='ext'){const b=5*ri(4,14),c=180-a-b;if(c<10)return qError(level);stmt=`\\text{Ângulo externo}=${a}^\\circ+${c}^\\circ+${b}^\\circ=180^\\circ`;diag='O ângulo externo é a soma dos dois ângulos internos não adjacentes, não dos três.';wr=['Devia subtrair os ângulos.','Devia multiplicar por 2.','Não há erro.'];steps=[{t:'Somar só os dois não adjacentes',m:[`${a}^\\circ+${b}^\\circ=${a+b}^\\circ`]}]}
  else{const m=pick([5,6,8,10,12]);stmt=`\\text{Ângulo interno do ${NAMES[m]||'polígono'} regular}=\\frac{360^\\circ}{${m}}=${360/m}^\\circ`;diag=`\\(360^\\circ\\div ${m}\\) é o ângulo externo. O interno é \\(180^\\circ-${360/m}^\\circ=${180-360/m}^\\circ\\).`;wr=['Devia dividir por 180.','Devia multiplicar por '+m+'.','Não há erro.'];steps=[{t:'Interno = 180° − externo',m:[`180^\\circ-${360/m}^\\circ=${180-360/m}^\\circ`]}]}
  const opts=shuffle([[diag,true],...wr.map(w=>[w,false])]);
  return base({level,training:'concepts',family:'error:'+kind,familyLabel:'Análise de erros',prompt:'Um aluno resolveu assim. Identifica o erro cometido.',statementTex:stmt,inputKind:'choice',answer:diag,answerText:diag,steps,helps:['Repete o cálculo com cuidado e compara com o do aluno.'],mc:{options:opts.map(o=>o[0]),correct:opts.findIndex(o=>o[1]),text:true,html:true},tf:null})}

function pq(level,fam,text,ans,unit,steps,wrong){return base({level,training:'concepts',family:'problem-'+fam,familyLabel:'Problema',prompt:'Resolve o problema.',statementHtml:text,inputKind:'number',expected:ans,unit,answer:`\\text{${ans}${unit?' '+unit:''}}`,answerText:`${ans}${unit?' '+unit:''}`,
  steps:[...steps,{t:'Responder no contexto',m:[],text:`Resposta: ${ans}${unit?' '+unit:''}.`}],helps:['Faz um esquema e identifica que propriedade dos ângulos podes usar.'],meta:{kind:'problem',fam,ans},mc:unit==='°'?numOptions(ans,wrong):numOptionsPlain(ans,wrong),fill:{prompt:'Resolve o problema (só o número).',expected:ans},tf:null})}
const PR={
 clock:l=>{const h=ri(1,11),a=30*h>180?360-30*h:30*h;if(h===6)return PR.clock(l);return pq(l,'relogio',`Um relógio de ponteiros marca exatamente ${h} horas. Qual é a amplitude do menor ângulo formado pelos dois ponteiros? (Entre duas horas consecutivas há 30°.)`,a,'°',[{t:'Cada hora corresponde a 30°',m:[`${h}\\times 30^\\circ=${30*h}^\\circ`]},...(30*h>180?[{t:'O menor ângulo é o suplementar do excesso',m:[`360^\\circ-${30*h}^\\circ=${a}^\\circ`]}]:[])],[30*h,360-30*h,12-h,a+30,a-30])},
 pizza:l=>{const n=pick([4,5,6,8,9,10,12]),a=360/n;return pq(l,'pizza',`Uma pizza circular é dividida em ${n} fatias iguais. Qual é a amplitude do ângulo de cada fatia?`,a,'°',[{t:'Uma volta completa mede 360°',m:[`\\frac{360^\\circ}{${n}}=${a}^\\circ`]}],[180/n,360-a,a*2,a+10,n])},
 roof:l=>{const ap=2*ri(20,60),b=(180-ap)/2;return pq(l,'telhado',`Um telhado tem a forma de um triângulo isósceles. O ângulo no vértice (entre os dois lados iguais) mede ${ap}°. Quanto mede cada ângulo da base?`,b,'°',[{t:'Os ângulos da base são iguais e a soma é 180°',m:[`2x+${ap}^\\circ=180^\\circ`,`x=\\frac{${180-ap}}{2}=${b}`]}],[180-ap,ap,b+10,b-10,90-ap])},
 robot:l=>{const n=pick([3,4,5,6,8,10,12]),a=360/n;return pq(l,'robot',`Um robô percorre o contorno de um ${polyName(n)} regular. Em cada vértice roda sempre o mesmo ângulo e, ao fim de uma volta, volta a ficar virado como no início. Quantos graus roda em cada vértice?`,a,'°',[{t:'Ao fim do contorno rodou 360° (soma dos ângulos externos)',m:[`\\frac{360^\\circ}{${n}}=${a}^\\circ`]}],[180-a,a*2,360-a,a+10,n])},
 tiles:l=>{const n=pick([3,4,6]),k=360/(180-360/n);return pq(l,'ladrilhos',`Quantos ladrilhos em forma de ${NAMES[n]==='triângulo'?'triângulo equilátero':n===4?'quadrado':'hexágono regular'} se podem juntar à volta de um ponto, sem sobreposições nem espaços?`,k,'ladrilhos',[{t:'Ângulo interno do polígono regular',m:[`180^\\circ-\\frac{360^\\circ}{${n}}=${180-360/n}^\\circ`]},{t:'Uma volta completa é 360°',m:[`\\frac{360}{${180-360/n}}=${k}`]}],[k+1,k-1,k+2,n,360/n])}};
function qProblem(level){return PR[pick(level===1?['clock','pizza','roof','robot']:['clock','pizza','roof','robot','tiles','roof','robot'])](level)}

const generators={angles:l=>pick([qCS,qVert,qPar,qPar,qParName])(l),triangles:l=>pick([qTsum,qText,qTiso,qTalg])(l),polygons:l=>pick([qPsum,qPn,qPreg,qPext,qPmiss,qPquad])(l),concepts:l=>pick([qTF,qClass,qError,qProblem,qProblem])(l)};
const familyGenerators={cs:qCS,vert:qVert,par:qPar,parname:qParName,tsum:qTsum,text:qText,tiso:qTiso,talg:qTalg,psum:qPsum,pn:qPn,preg:qPreg,pext:qPext,pmiss:qPmiss,pquad:qPquad,tf:qTF,class:qClass,errors:qError,problems:qProblem};
function generate(training,level,family){return (family?familyGenerators[family]:generators[training])(level)}
root.MathLabAngulos={generate,generators,familyGenerators,regFig,regDecompFig,lin,REL};
if(typeof module!=='undefined')module.exports=root.MathLabAngulos;
})(typeof window!=='undefined'?window:globalThis);
