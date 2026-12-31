/* MathLab 7–9 · Poliedros e fórmula de Euler (8.º ano) · V1 · geradores (sem DOM; testáveis em Node) */
const Qn=w=>/^(aresta|face)/i.test(String(w))?'Quantas':'Quantos';
(function(root){'use strict';
const ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,pick=a=>a[ri(0,a.length-1)];
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=ri(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const f2=v=>Math.round(v*100)/100;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const fmt=v=>String(Math.round(v*1e6)/1e6).replace('.',',');
const fmtTex=v=>fmt(v).replace(',','{,}');
let uid=0;
const fixLt=s=>typeof s==='string'?s.replace(/</g,'\\lt ').replace(/>/g,'\\gt '):s;
function base(o){if(o.steps)o.steps=o.steps.map(s=>Object.assign({},s,{m:(s.m||[]).map(fixLt)}));if(o.statementTex)o.statementTex=fixLt(o.statementTex);if(typeof o.answer==='string'&&o.inputKind!=='choice')o.answer=fixLt(o.answer);return Object.assign({id:'PE-'+(++uid)+'-'+Math.random().toString(36).slice(2,6),level:1,helps:[],steps:[],figure:null,solutionFigure:null,unit:''},o)}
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
/* ═════════ FIGURAS GEOMÉTRICAS (unidades reais em data-pts) ═════════ */
const D2R=Math.PI/180,FW=460,FH=250;
const sinD=a=>Math.sin(a*D2R),cosD=a=>Math.cos(a*D2R);
const circle=(x,y,r,c)=>`<circle cx="${px(x)}" cy="${px(y)}" r="${r}" fill="${c}"/>`;
const unit2=(x,y)=>{const d=Math.hypot(x,y)||1;return[x/d,y/d]};
/* o: polys:[{pts,names,fill,c,dash,tag}], segs:[{p:[x,y],q:[x,y],c,dash,lab,off}], sides:[{poly,i,t,c}], angs:[{poly,i,t,c,d}], rights:[{poly,i}], ticks:[{poly,i,n}], arcs:[{poly,i,n,r}], dots:[{p,t,c}], texts:[{p,t,c}] */
function pf(o){
  const all=[];o.polys.forEach(q=>q.pts.forEach(p=>all.push(p)));(o.segs||[]).forEach(s=>{all.push(s.p,s.q)});(o.dots||[]).forEach(d=>all.push(d.p));(o.texts||[]).forEach(d=>all.push(d.p));
  const xs=all.map(p=>p[0]),ys=all.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),w=Math.max(x1-x0,1e-6),h=Math.max(y1-y0,1e-6),
    padX=o.padX||46,padY=o.padY||34,s=Math.min((FW-2*padX)/w,(FH-2*padY)/h,o.maxScale||60),ox=(FW-w*s)/2,oy=(FH-h*s)/2,X=x=>ox+(x-x0)*s,Y=y=>oy+(y1-y)*s,P=p=>[X(p[0]),Y(p[1])];
  let g='';
  o.polys.forEach((q,qi)=>{const c=q.c||COL.ink,pp=q.pts.map(P);
    g+=`<polygon class="poly" data-tag="${q.tag||''}" data-pts="${q.pts.map((p,i)=>(q.names?q.names[i]:'')+':'+f2(p[0])+','+f2(p[1])).join(';')}" points="${pp.map(p=>px(p[0])+','+px(p[1])).join(' ')}" fill="${q.fill||COL.fill}" stroke="${c}" stroke-width="2.4" stroke-linejoin="round"${q.dash?' stroke-dasharray="7 5"':''}/>`;
    q._pp=pp});
  (o.segs||[]).forEach(sg=>{const a=P(sg.p),b=P(sg.q);g+=`<g class="seg" data-p="${f2(sg.p[0])},${f2(sg.p[1])}" data-q="${f2(sg.q[0])},${f2(sg.q[1])}">${line(a[0],a[1],b[0],b[1],sg.w||1.8,sg.c||COL.ink,sg.dash===false?'':(sg.dash||'6 4'))}</g>`;
    if(sg.lab){const lt=sg.lt===undefined?.5:sg.lt,mx=a[0]+(b[0]-a[0])*lt,my=a[1]+(b[1]-a[1])*lt,[ux,uy]=unit2(b[0]-a[0],b[1]-a[1]),off0=sg.off===undefined?13:sg.off,off=off0+Math.sign(off0)*14*Math.abs(uy);g+=txt(mx-uy*off,my+ux*off+4,sg.lab,{fs:12,b:1,c:sg.lc||sg.c||COL.given,halo:1})}});
  o.polys.forEach(q=>{const pp=q._pp,n=pp.length,cx=pp.reduce((a,p)=>a+p[0],0)/n,cy=pp.reduce((a,p)=>a+p[1],0)/n;
    if(q.names)pp.forEach((p,i)=>{const [ux,uy]=unit2(p[0]-cx,p[1]-cy);g+=circle(p[0],p[1],3,q.c||COL.ink)+txt(p[0]+ux*14,p[1]+uy*14+4,q.names[i],{fs:13,b:1,halo:1})});
    q._c=[cx,cy]});
  (o.rights||[]).forEach(r=>{const q=o.polys[r.poly||0],pp=q._pp,n=pp.length,V=pp[r.i],A=pp[(r.i+n-1)%n],B=pp[(r.i+1)%n],[ax,ay]=unit2(A[0]-V[0],A[1]-V[1]),[bx,by]=unit2(B[0]-V[0],B[1]-V[1]),k=r.k||10;
    g+=`<path d="M${px(V[0]+ax*k)} ${px(V[1]+ay*k)} L${px(V[0]+(ax+bx)*k)} ${px(V[1]+(ay+by)*k)} L${px(V[0]+bx*k)} ${px(V[1]+by*k)}" fill="none" stroke="${r.c||COL.unk}" stroke-width="1.6"/>`});
  (o.rightsAt||[]).forEach(r=>{const V=P(r.v),A=P(r.a),B=P(r.b),[ax,ay]=unit2(A[0]-V[0],A[1]-V[1]),[bx,by]=unit2(B[0]-V[0],B[1]-V[1]),k=r.k||9;
    g+=`<path d="M${px(V[0]+ax*k)} ${px(V[1]+ay*k)} L${px(V[0]+(ax+bx)*k)} ${px(V[1]+(ay+by)*k)} L${px(V[0]+bx*k)} ${px(V[1]+by*k)}" fill="none" stroke="${r.c||COL.unk}" stroke-width="1.6"/>`});
  (o.ticks||[]).forEach(t=>{const q=o.polys[t.poly||0],pp=q._pp,n=pp.length,A=pp[t.i],B=pp[(t.i+1)%n],mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2,[ux,uy]=unit2(B[0]-A[0],B[1]-A[1]);
    for(let k=0;k<t.n;k++){const sh=(k-(t.n-1)/2)*5;g+=line(mx+ux*sh-uy*6,my+uy*sh+ux*6,mx+ux*sh+uy*6,my+uy*sh-ux*6,1.8,t.c||COL.unk)}});
  (o.arcs||[]).forEach(a=>{const q=o.polys[a.poly||0],pp=q._pp,n=pp.length,V=pp[a.i],A=pp[(a.i+n-1)%n],B=pp[(a.i+1)%n];
    for(let k=0;k<(a.n||1);k++){const r=(a.r||17)+k*4,[ax,ay]=unit2(A[0]-V[0],A[1]-V[1]),[bx,by]=unit2(B[0]-V[0],B[1]-V[1]),cross=ax*by-ay*bx,sweep=cross>0?1:0;
      g+=`<path d="M${px(V[0]+ax*r)} ${px(V[1]+ay*r)} A${r} ${r} 0 0 ${sweep} ${px(V[0]+bx*r)} ${px(V[1]+by*r)}" fill="none" stroke="${a.c||COL.unk}" stroke-width="1.8"/>`}});
  (o.sides||[]).forEach(sd=>{const q=o.polys[sd.poly||0],pp=q._pp,n=pp.length,A=pp[sd.i],B=pp[(sd.i+1)%n],mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2;let [nx,ny]=unit2(-(B[1]-A[1]),B[0]-A[0]);if((mx+nx-q._c[0])**2+(my+ny-q._c[1])**2<(mx-q._c[0])**2+(my-q._c[1])**2){nx=-nx;ny=-ny}
    const off=(sd.off||14)+14*Math.abs(nx);g+=txt(mx+nx*off,my+ny*off+4,sd.t,{fs:12,b:1,c:sd.c||COL.given,halo:1,data:` data-side="${sd.poly||0}:${sd.i}"`})});
  (o.angs||[]).forEach(an=>{const q=o.polys[an.poly||0],pp=q._pp,n=pp.length,V=pp[an.i],A=pp[(an.i+n-1)%n],B=pp[(an.i+1)%n],[ax,ay]=unit2(A[0]-V[0],A[1]-V[1]),[bx,by]=unit2(B[0]-V[0],B[1]-V[1]);let [mx,my]=unit2(ax+bx,ay+by);if(Math.hypot(ax+bx,ay+by)<1e-3){mx=-ay;my=ax}
    const d=an.d||30;g+=txt(V[0]+mx*d,V[1]+my*d+4,an.t,{fs:12,b:1,c:an.c||COL.unk,halo:1,data:` data-ang="${an.poly||0}:${an.i}"`})});
  (o.dots||[]).forEach(d=>{const p=P(d.p);g+=circle(p[0],p[1],d.r||3.5,d.c||COL.ink)+(d.t?txt(p[0]+(d.dx===undefined?9:d.dx),p[1]+(d.dy===undefined?-7:d.dy),d.t,{fs:12,b:1,c:d.c||COL.ink,halo:1}):'')});
  (o.texts||[]).forEach(d=>{const p=P(d.p);g+=txt(p[0],p[1]+4,d.t,{fs:d.fs||12,b:1,c:d.c||COL.unk,halo:1})});
  return `<svg class="sysGraph vecFig" viewBox="0 0 ${FW} ${FH}" width="${FW}" height="${FH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${o.label||'Figura geométrica'}">${g}</svg>`}
/* construções de triângulos A(0,0), B(c,0) */
function triSSS(a,b,c){const cA=(b*b+c*c-a*a)/(2*b*c),sA=Math.sqrt(Math.max(0,1-cA*cA));return[[0,0],[c,0],[b*cA,b*sA]]}
function triSAS(b,A,c){return[[0,0],[c,0],[b*cosD(A),b*sinD(A)]]}
function triASA(A,c,B){const C=180-A-B,b=c*sinD(B)/sinD(C);return[[0,0],[c,0],[b*cosD(A),b*sinD(A)]]}
function triAng(A,B,C){return triASA(A,6*sinD(C),B)}
const dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
const shoelace=pts=>Math.abs(pts.reduce((s,p,i)=>{const q=pts[(i+1)%pts.length];return s+p[0]*q[1]-q[0]*p[1]},0))/2;
const mirrorShift=(pts,dx)=>{const m=Math.max(...pts.map(p=>p[0]));return pts.map(p=>[2*m-p[0]+dx,p[1]])};
const shiftPts=(pts,dx,dy=0)=>pts.map(p=>[p[0]+dx,p[1]+dy]);
/* ═════════ SÓLIDOS 3D (projeção com arestas ocultas a tracejado) ═════════ */
const PHI=(1+Math.sqrt(5))/2;
const sub3=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross3=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function hullFaces(P){const n=P.length,seen=new Map();
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){const nv=cross3(sub3(P[j],P[i]),sub3(P[k],P[i])),L=Math.hypot(...nv);if(L<1e-9)continue;const u=nv.map(x=>x/L);let pos=0,neg=0;const on=[];
    for(let m=0;m<n;m++){const d=dot3(u,sub3(P[m],P[i]));if(Math.abs(d)<1e-7)on.push(m);else if(d>0)pos++;else neg++}
    if(pos&&neg)continue;const key=on.join(',');if(seen.has(key))continue;
    const c=on.reduce((a,m)=>[a[0]+P[m][0]/on.length,a[1]+P[m][1]/on.length,a[2]+P[m][2]/on.length],[0,0,0]);const out=pos?[-u[0],-u[1],-u[2]]:u;// normal exterior (os outros pontos ficam do lado oposto)
    const e1=unit3(sub3(P[on[0]],c)),e2=cross3(out,e1);on.sort((a,b)=>Math.atan2(dot3(sub3(P[a],c),e2),dot3(sub3(P[a],c),e1))-Math.atan2(dot3(sub3(P[b],c),e2),dot3(sub3(P[b],c),e1)));seen.set(key,on)}
  return[...seen.values()]}
const unit3=v=>{const L=Math.hypot(...v)||1;return v.map(x=>x/L)};
function ringPts(n,y,r=1.15,ph=90){return Array.from({length:n},(_,i)=>[r*cosD(ph+360*i/n),y,r*sinD(ph+360*i/n)])}
function prismSolid(n,h=1.5){const pts=[...ringPts(n,-h/2),...ringPts(n,h/2)];return{pts,faces:hullFaces(pts)}}
function pyrSolid(n,h=1.9){const pts=[...ringPts(n,-h/3),[0,2*h/3,0]];return{pts,faces:hullFaces(pts)}}
const SOLIDS={tetra:()=>{const pts=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]];return{pts,faces:hullFaces(pts)}},
 cubo:()=>{const pts=[];for(const x of[-1,1])for(const y of[-1,1])for(const z of[-1,1])pts.push([x,y,z]);return{pts,faces:hullFaces(pts)}},
 octa:()=>{const a=1.5,pts=[[a,0,0],[-a,0,0],[0,a,0],[0,-a,0],[0,0,a],[0,0,-a]];return{pts,faces:hullFaces(pts)}},
 icosa:()=>{const pts=[];for(const s of[-1,1])for(const t of[-1,1]){pts.push([0,s,t*PHI],[s,t*PHI,0],[t*PHI,0,s])}return{pts,faces:hullFaces(pts)}},
 dodeca:()=>{const pts=[],q=1/PHI;for(const x of[-1,1])for(const y of[-1,1])for(const z of[-1,1])pts.push([x,y,z]);for(const s of[-1,1])for(const t of[-1,1]){pts.push([0,s*q,t*PHI],[s*q,t*PHI,0],[t*PHI,0,s*q])}return{pts,faces:hullFaces(pts)}}};
function solidFig(S,o={}){const th=o.th===undefined?-28:o.th,tilt=o.tilt===undefined?24:o.tilt;const{pts,faces}=S;
  const cen=pts.reduce((a,p)=>[a[0]+p[0]/pts.length,a[1]+p[1]/pts.length,a[2]+p[2]/pts.length],[0,0,0]);const P3=pts.map(p=>sub3(p,cen));
  const rot=p=>{const c=cosD(th),s=sinD(th),x=p[0]*c+p[2]*s,z=-p[0]*s+p[2]*c,ct=cosD(tilt),st=sinD(tilt);return[x,p[1]*ct-z*st,p[1]*st+z*ct]};
  const R=P3.map(rot);const xs=R.map(p=>p[0]),ys=R.map(p=>p[1]),w=Math.max(...xs)-Math.min(...xs),h=Math.max(...ys)-Math.min(...ys),s=Math.min(300/w,170/h),X=x=>230+(x-(Math.max(...xs)+Math.min(...xs))/2)*s,Y=y=>125-(y-(Math.max(...ys)+Math.min(...ys))/2)*s;
  const vis=faces.map(f=>{const c=f.reduce((a,m)=>[a[0]+P3[m][0]/f.length,a[1]+P3[m][1]/f.length,a[2]+P3[m][2]/f.length],[0,0,0]);let nv=cross3(sub3(P3[f[1]],P3[f[0]]),sub3(P3[f[2]],P3[f[0]]));if(dot3(nv,c)<0)nv=nv.map(x=>-x);const rn=rot(nv),r0=rot([0,0,0]);return rn[2]-r0[2]>1e-9});
  let g='';faces.forEach((f,i)=>{if(vis[i])g+=`<polygon points="${f.map(m=>px(X(R[m][0]))+','+px(Y(R[m][1]))).join(' ')}" fill="${o.fill||'#dfe9ff'}" fill-opacity=".78" stroke="none"/>`});
  const E=new Map();faces.forEach((f,i)=>f.forEach((m,k)=>{const n2=f[(k+1)%f.length],key=Math.min(m,n2)+'-'+Math.max(m,n2);if(!E.has(key))E.set(key,[]);E.get(key).push(i)}));
  let hid='',shw='';for(const [key,fs] of E){const [a,b]=key.split('-').map(Number),v=fs.some(i=>vis[i]);const l=line(X(R[a][0]),Y(R[a][1]),X(R[b][0]),Y(R[b][1]),v?2.3:1.4,v?COL.ink:'#7b8aa0',v?'':'5 4');if(v)shw+=l;else hid+=l}
  g+=hid+shw;R.forEach((p,i)=>{g+=`<circle cx="${px(X(p[0]))}" cy="${px(Y(p[1]))}" r="3" fill="${COL.ink}"/>`});
  return `<svg class="sysGraph vecFig" viewBox="0 0 ${FW} ${FH}" width="${FW}" height="${FH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${o.label||'Poliedro'}" data-np="${pts.length}" data-faces="${faces.map(f=>f.join('.')).join(';')}">${g}</svg>`}
/* ═════════ EXERCÍCIOS ═════════ */
const T=(training,family,familyLabel,level)=>({level,training,family,familyLabel});
function numC(v,q){return numQ(Object.assign({},q,{expected:v,unit:q.unit||'',answerTex:q.answerTex||fmtTex(v)+(q.unit?`\\text{ ${q.unit}}`:''),step:q.step||1}))}
const NW={3:'triangular',4:'quadrangular',5:'pentagonal',6:'hexagonal',7:'heptagonal',8:'octogonal',9:'eneagonal',10:'decagonal',12:'dodecagonal'};
const NS={3:'triângulo',4:'quadrilátero',5:'pentágono',6:'hexágono',7:'heptágono',8:'octógono',9:'eneágono',10:'decágono',12:'dodecágono'};
const prismName=n=>'prisma '+NW[n],pyrName=n=>'pirâmide '+NW[n];
const VEF={prism:n=>[2*n,3*n,n+2],pyr:n=>[n+1,2*n,n+1]};
const REG={tetraedro:{F:4,V:4,A:6,faceN:3,fv:3,key:'tetra',faceTxt:'triângulos equiláteros'},cubo:{F:6,V:8,A:12,faceN:4,fv:3,key:'cubo',faceTxt:'quadrados'},octaedro:{F:8,V:6,A:12,faceN:3,fv:4,key:'octa',faceTxt:'triângulos equiláteros'},dodecaedro:{F:12,V:20,A:30,faceN:5,fv:3,key:'dodeca',faceTxt:'pentágonos regulares'},icosaedro:{F:20,V:12,A:30,faceN:3,fv:5,key:'icosa',faceTxt:'triângulos equiláteros'}};
const eulerSt=(V,A,F)=>({t:'Fórmula de Euler para poliedros convexos: V − A + F = 2',m:[`V-A+F=2`]});
/* ───── contar V, A, F ───── */
function qCprism(level){const T0=T('cont','cprism','Vértices, arestas e faces',level);
  const mode=level===1?'fig':level===2?pick(['fig','form']):pick(['form','inv','inv']);
  if(mode==='fig'){const isPr=Math.random()<.55,n=pick(isPr?[3,4,5,6]:[3,4,5,6]),[V,A,F]=(isPr?VEF.prism:VEF.pyr)(n),what=pick(['V','A','F']),S=isPr?prismSolid(n):pyrSolid(n),f=solidFig(S,{th:pick([-28,-35,25,32]),tilt:pick([20,26,32]),label:(isPr?prismName(n):pyrName(n))});
    const ans={V,A,F}[what],nm={V:'vértices',A:'arestas',F:'faces'}[what];
    return numC(ans,Object.assign(T0,{prompt:`${Qn(nm)} ${nm} tem ${isPr?'o '+prismName(n):'a '+pyrName(n)} representad${isPr?'o':'a'}? (As arestas a tracejado estão escondidas.)`,figure:f,wrongs:[V,A,F,ans+1,ans-1,ans+2].filter(x=>x!==ans),
      steps:[{t:`Contar os ${nm}, incluindo os escondidos`,m:[],text:isPr?`O ${prismName(n)} tem duas bases com ${n} lados e ${n} faces laterais retangulares.`:`A ${pyrName(n)} tem uma base com ${n} lados e ${n} faces laterais triangulares.`},{t:'Resultado',m:what==='V'?[isPr?`V=2\\times${n}=${V}`:`V=${n}+1=${V}`]:what==='A'?[isPr?`A=3\\times${n}=${A}`:`A=2\\times${n}=${A}`]:[isPr?`F=${n}+2=${F}`:`F=${n}+1=${F}`]}],helps:['Conta primeiro a base e depois o resto.'],tfMake:t=>`Tem ${t} ${nm}.`,meta:{kind:'cprism-fig',isPr,n,what,ans:'num'}}))}
  if(mode==='form'){const isPr=Math.random()<.5,n=ri(5,12),[V,A,F]=(isPr?VEF.prism:VEF.pyr)(n),what=pick(['V','A','F']),ans={V,A,F}[what],nm={V:'vértices',A:'arestas',F:'faces'}[what];
    return numC(ans,Object.assign(T0,{prompt:`${Qn(nm)} ${nm} tem ${isPr?'um prisma':'uma pirâmide'} cuja base é um polígono com ${n} lados?`,wrongs:[V,A,F,ans+1,ans-1,2*n].filter(x=>x!==ans),
      steps:isPr?[{t:`Duas bases com ${n} vértices cada; ${n} arestas em cada base e ${n} laterais; ${n} faces laterais mais 2 bases`,m:[`V=2\\times${n}=${V},\\quad A=3\\times${n}=${A},\\quad F=${n}+2=${F}`]}]:[{t:`Base com ${n} vértices mais o vértice do topo; ${n} arestas na base e ${n} laterais; ${n} faces laterais mais a base`,m:[`V=${n}+1=${V},\\quad A=2\\times${n}=${A},\\quad F=${n}+1=${F}`]}],helps:[isPr?'V = 2n, A = 3n, F = n + 2':'V = n + 1, A = 2n, F = n + 1'],tfMake:t=>`Tem ${t} ${nm}.`,meta:{kind:'cprism-form',isPr,n,what,ans:'num'}}))}
  // inv: dado o número de arestas/vértices/faces, achar n
  const isPr=Math.random()<.5,n=ri(4,14),[V,A,F]=(isPr?VEF.prism:VEF.pyr)(n),what=pick(['V','A','F']),val={V,A,F}[what],nm={V:'vértices',A:'arestas',F:'faces'}[what];
  const eq=isPr?{V:`2n=${V}`,A:`3n=${A}`,F:`n+2=${F}`}[what]:{V:`n+1=${V}`,A:`2n=${A}`,F:`n+1=${F}`}[what];
  return numC(n,Object.assign(T0,{prompt:`${isPr?'Um prisma':'Uma pirâmide'} tem ${val} ${nm}. Quantos lados tem o polígono da base?`,wrongs:[val,val/2,val/3,n+1,n-1,n+2].filter(x=>x>0&&Number.isInteger(x)&&x!==n),
    steps:[{t:`Escrever o número de ${nm} em função do número n de lados da base`,m:[eq]},{t:'Resolver',m:[`n=${n}`]}],helps:[isPr?'V = 2n, A = 3n, F = n + 2':'V = n + 1, A = 2n, F = n + 1'],tfMake:t=>`A base tem ${t} lados.`,meta:{kind:'cprism-inv',isPr,n,what,val,ans:'num'}}))}
/* ───── identificar o sólido pelos números ───── */
function qCdesc(level){const T0=T('cont','cdesc','Identificar o sólido',level),cands=[];[3,4,5,6,7,8].forEach(n=>{cands.push([prismName(n),...VEF.prism(n)]);cands.push([pyrName(n),...VEF.pyr(n)])});
  const c=pick(level===1?cands.filter(x=>/triangular|quadrangular|pentagonal/.test(x[0])):cands),[nm,V,A,F]=c,wr=cands.filter(x=>x[0]!==nm).map(x=>x[0]);
  return choiceQ(Object.assign(T0,{prompt:`Um poliedro tem ${V} vértices, ${A} arestas e ${F} faces. Qual das seguintes designações lhe corresponde?`,answer:`\\text{${nm}}`,answerText:nm,mc:chooseText(nm,wr),
    steps:[{t:'Comparar com as fórmulas de prismas e pirâmides com base de n lados',m:[`\\text{prisma: }V=2n,\\ A=3n,\\ F=n+2`,`\\text{pirâmide: }V=n+1,\\ A=2n,\\ F=n+1`]},{t:nm.startsWith('prisma')?`${V}=2n dá n = ${V/2}; confirma-se A = 3×${V/2} = ${A} e F = ${V/2}+2 = ${F}`:`${A}=2n dá n = ${A/2}; confirma-se V = ${A/2}+1 = ${V} e F = ${A/2}+1 = ${F}`,m:[],text:`Trata-se de um ${nm}.`}],helps:['A pirâmide tem tantos vértices como faces; o prisma tem mais vértices do que faces.'],tf:null,meta:{kind:'cdesc',nm,V,A,F,ans:'choice'}}))}
/* ───── planificações ───── */
function regOnEdge(n,A,B){const s=dist(A,B),ux=(B[0]-A[0])/s,uy=(B[1]-A[1])/s,nx=uy,ny=-ux,R=s/(2*sinD(180/n)),ap=s/(2*Math.tan(Math.PI/n)),c=[(A[0]+B[0])/2+nx*ap,(A[1]+B[1]+0)/2+ny*ap];
  const a0=Math.atan2(A[1]-c[1],A[0]-c[0]),dir=((B[0]-c[0])*(A[1]-c[1])-(B[1]-c[1])*(A[0]-c[0]))>0?-1:1;// orientação consistente
  const pts=[];for(let i=0;i<n;i++){const ang=a0+dir*i*2*Math.PI/n;pts.push([c[0]+R*Math.cos(ang),c[1]+R*Math.sin(ang)])}return pts}
function netPrism(n){const s=2,h=3,polys=[];for(let i=0;i<n;i++)polys.push([[i*s,0],[(i+1)*s,0],[(i+1)*s,h],[i*s,h]]);
  polys.push(regOnEdge(n,[s,h],[0,h]));polys.push(regOnEdge(n,[0,0],[s,0]));return polys}
function netPyr(n){const s=2,base=regOnEdge(n,[0,0],[s,0]).map(p=>[p[0],-p[1]]);// polígono para baixo? usar orientação: base sobre aresta superior
  const B=regOnEdge(n,[s,0],[0,0]);const polys=[B],ht={3:2.5,4:2.3,5:1.95,6:1.82}[n]||2;
  for(let i=0;i<n;i++){const a=B[i],b=B[(i+1)%n],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],c=B.reduce((q,p)=>[q[0]+p[0]/n,q[1]+p[1]/n],[0,0]);let nx=m[0]-c[0],ny=m[1]-c[1];const L=Math.hypot(nx,ny);nx/=L;ny/=L;polys.push([a,b,[m[0]+nx*ht,m[1]+ny*ht]])}
  return polys}
function netFig(polys){return pf({polys:polys.map(p=>({pts:p,fill:COL.fill})),label:'Planificação',maxScale:36,padX:36})}
function qNet(level){const T0=T('cont','net','Planificações',level),kind=level===1?pick(['p3','p4','y4','y3']):pick(['p3','p4','p5','p6','y3','y4','y5','y6']),isPr=kind[0]==='p',n=+kind.slice(1),polys=isPr?netPrism(n):netPyr(n),nm=isPr?prismName(n):pyrName(n),
    all=[3,4,5,6].flatMap(k=>[prismName(k),pyrName(k)]);
  return choiceQ(Object.assign(T0,{prompt:'Com a planificação representada constrói-se um sólido. Qual é?',figure:netFig(polys),answer:`\\text{${nm}}`,answerText:nm,mc:chooseText(nm,all.filter(x=>x!==nm)),
    steps:[{t:'Contar as faces da planificação e identificar a base',m:[],text:isPr?`Há ${n} retângulos (faces laterais) e 2 polígonos iguais com ${n} lados (as bases): é um ${nm}.`:`Há 1 polígono com ${n} lados (a base) e ${n} triângulos (faces laterais): é uma ${nm}.`}],helps:['Faces laterais retangulares: prisma. Faces laterais triangulares: pirâmide.'],tf:null,meta:{kind:'net',isPr,n,nfaces:polys.length,ans:'choice'}}))}
/* ───── fórmula de Euler ───── */
function qEuler(level){const T0=T('euler','euler','Fórmula de Euler',level),mode=level===1?'direct':level===2?pick(['direct','fig']):pick(['direct','fig','verify']);
  if(mode==='fig'){const k=pick(Object.keys(REG)),R=REG[k],f=solidFig(SOLIDS[R.key](),{th:pick([-30,30]),tilt:pick([22,28])}),what=pick(['V','A']);
    return numC({V:R.V,A:R.A}[what],Object.assign(T0,{prompt:`O poliedro representado tem ${R.F} faces e ${what==='V'?R.A+' arestas':R.V+' vértices'}. Usa a fórmula de Euler para determinar o número de ${what==='V'?'vértices':'arestas'}.`,figure:f,wrongs:[R.V,R.A,R.F,R.V+R.A-R.F,R.V+1,R.A-1].filter(x=>x!==R[what]),
      steps:[eulerSt(),{t:'Substituir os valores conhecidos',m:what==='V'?[`V-${R.A}+${R.F}=2`,`V=2+${R.A}-${R.F}=${R.V}`]:[`${R.V}-A+${R.F}=2`,`A=${R.V}+${R.F}-2=${R.A}`]}],helps:['V − A + F = 2'],tfMake:t=>`Tem ${t} ${what==='V'?'vértices':'arestas'}.`,meta:{kind:'euler-fig',k,what,V:R.V,A:R.A,F:R.F,ans:'num'}}))}
  if(mode==='verify'){const isPr=Math.random()<.5,n=ri(3,9),[V,A,F]=(isPr?VEF.prism:VEF.pyr)(n);
    return numC(V-A+F,Object.assign(T0,{prompt:`Calcula V − A + F para ${isPr?'o '+prismName(n):'a '+pyrName(n)}.`,wrongs:[V+A+F,V-A-F,1,0,3,A-V+F],steps:[{t:'Número de vértices, arestas e faces',m:[`V=${V},\\quad A=${A},\\quad F=${F}`]},{t:'Calcular',m:[`${V}-${A}+${F}=${V-A+F}`]}],helps:['Confirma a fórmula de Euler.'],tfMake:t=>`V − A + F = ${t}.`,meta:{kind:'euler-verify',isPr,n,V,A,F,ans:'num'}}))}
  // direct
  const [nm,V0,A0,F0]=pick([['prisma',...VEF.prism(ri(3,9))],['pirâmide',...VEF.pyr(ri(3,9))]]),what=pick(['V','A','F']),ans={V:V0,A:A0,F:F0}[what],lbl={V:'vértices',A:'arestas',F:'faces'},kn=['V','A','F'].filter(k=>k!==what);
  const know=Object.fromEntries(kn.map(k=>[k,{V:V0,A:A0,F:F0}[k]]));
  return numC(ans,Object.assign(T0,{prompt:`Um poliedro convexo tem ${know[kn[0]]} ${lbl[kn[0]]} e ${know[kn[1]]} ${lbl[kn[1]]}. ${Qn(lbl[what])} ${lbl[what]} tem?`,wrongs:[V0,A0,F0,ans+1,ans-1,ans+2].filter(x=>x!==ans&&x>0),
    steps:[eulerSt(),{t:'Substituir e resolver',m:what==='V'?[`V-${A0}+${F0}=2`,`V=2+${A0}-${F0}=${V0}`]:what==='A'?[`${V0}-A+${F0}=2`,`A=${V0}+${F0}-2=${A0}`]:[`${V0}-${A0}+F=2`,`F=2-${V0}+${A0}=${F0}`]}],helps:['V − A + F = 2'],tfMake:t=>`Tem ${t} ${lbl[what]}.`,meta:{kind:'euler-direct',V:V0,A:A0,F:F0,what,ans:'num'}}))}
/* ───── contagem por tipo de faces ───── */
function qEfaces(level){const T0=T('euler','efaces','Contar arestas e vértices pelas faces',level);let t,q,s;const opts=[];
  const REAL=[[2,3],[4,1],[4,3],[4,5],[6,3],[8,4]];
  [t,q]=pick(REAL);const A=(3*t+4*q)/2,F=t+q,V=2+A-F,ask=level===1?'A':pick(['A','V','V']);
  return numC(ask==='A'?A:V,Object.assign(T0,{prompt:`Um poliedro convexo tem ${t} faces triangulares e ${q} faces quadrangulares (e nenhuma outra). ${ask==='A'?'Quantas arestas':'Quantos vértices'} tem?`,wrongs:[A,V,F,3*t+4*q,(ask==='A'?A:V)+1,(ask==='A'?A:V)-1].filter(x=>x!==(ask==='A'?A:V)&&x>0),
    steps:[{t:'Cada aresta pertence a exatamente duas faces, por isso, somando os lados de todas as faces, cada aresta é contada duas vezes',m:[`2A=3\\times${t}+4\\times${q}=${3*t+4*q}`,`A=${A}`]},...(ask==='V'?[eulerSt(),{t:'Número de faces e aplicação da fórmula',m:[`F=${t}+${q}=${F}`,`V=2+A-F=2+${A}-${F}=${V}`]}]:[])],helps:['Soma os lados das faces: cada aresta conta duas vezes.'],tfMake:t2=>`A resposta é ${t2}.`,meta:{kind:'efaces',t,q,A,V,F,ask,ans:'num'}}))}
/* ───── cortar cantos ───── */
function qTrunc(level){const T0=T('euler','trunc','Cortar cantos',level),k=pick(Object.keys(REG)),R=REG[k],j=level===1?1:ri(1,Math.min(3,R.V-1)),what=pick(['V','A','F']),K=R.fv;
  // cortar um vértice por um plano que corta as K arestas que nele concorrem (em pontos interiores)
  const V2=R.V+j*(K-1),A2=R.A+j*K,F2=R.F+j,ans={V:V2,A:A2,F:F2}[what],nm={V:'vértices',A:'arestas',F:'faces'}[what];
  return numC(ans,Object.assign(T0,{prompt:`Num ${k} cortam-se ${j===1?'um canto':j+' cantos'} (${j===1?'um plano corta':'planos que cortam'} as ${K} arestas que concorrem em ${j===1?'um vértice':'cada vértice'}, em pontos interiores, sem se cruzarem). ${Qn(nm)} ${nm} tem o novo poliedro?`,figure:solidFig(SOLIDS[R.key](),{th:-30,tilt:24}),wrongs:[R.V,R.A,R.F,V2,A2,F2,ans+1,ans-1].filter(x=>x!==ans&&x>0),
    steps:[{t:`Em cada canto cortado: desaparece 1 vértice, surgem ${K} novos (um em cada aresta cortada), ${K} novas arestas (o contorno do corte) e 1 nova face`,m:[`V=${R.V}-${j}+${K*j}=${V2}`,`A=${R.A}+${K*j}=${A2}`,`F=${R.F}+${j}=${F2}`]},{t:'Verificação com a fórmula de Euler',m:[`${V2}-${A2}+${F2}=${V2-A2+F2}`]}],helps:['Conta o que desaparece e o que aparece em cada corte.'],tfMake:t=>`O novo poliedro tem ${t} ${nm}.`,meta:{kind:'trunc',k,j,K,V:R.V,A:R.A,F:R.F,V2,A2,F2,what,ans:'num'}}))}
/* ───── poliedros regulares ───── */
const RN=Object.keys(REG);
function qRname(level){const T0=T('reg','rname','Reconhecer poliedros regulares',level),k=pick(RN),R=REG[k],mode=level===1?'fig':pick(['fig','desc','desc2']);
  if(mode==='fig')return choiceQ(Object.assign(T0,{prompt:'Como se chama o poliedro regular representado?',figure:solidFig(SOLIDS[R.key](),{th:pick([-30,28]),tilt:pick([20,26])}),answer:`\\text{${k}}`,answerText:k,mc:chooseText(k,RN.filter(x=>x!==k),4),
    steps:[{t:'Observar o tipo e o número de faces',m:[],text:`Tem ${R.F} faces, todas ${R.faceTxt}: é o ${k}.`}],helps:['Os cinco poliedros regulares: tetraedro (4), cubo (6), octaedro (8), dodecaedro (12) e icosaedro (20 faces).'],tf:null,meta:{kind:'rname-fig',k,ans:'choice'}}));
  if(mode==='desc')return choiceQ(Object.assign(T0,{prompt:`Qual é o poliedro regular que tem ${R.F} faces?`,answer:`\\text{${k}}`,answerText:k,mc:chooseText(k,RN.filter(x=>x!==k),4),steps:[{t:'Recordar os poliedros regulares',m:[],text:'Tetraedro: 4 faces; cubo (hexaedro): 6; octaedro: 8; dodecaedro: 12; icosaedro: 20.'}],helps:['O prefixo grego indica o número de faces.'],tf:null,meta:{kind:'rname-desc',k,ans:'choice'}}));
  const cand=RN.filter(x=>REG[x].faceN===R.faceN&&REG[x].fv===R.fv);
  return choiceQ(Object.assign(T0,{prompt:`Qual é o poliedro regular cujas faces são ${R.faceTxt} e em que em cada vértice concorrem ${R.fv} faces${R.faceN===3?'':''}?`,answer:`\\text{${k}}`,answerText:k,mc:chooseText(k,RN.filter(x=>x!==k),4),steps:[{t:'Comparar com a tabela dos poliedros regulares',m:[],text:`Faces: ${R.faceTxt}; ${R.fv} faces em cada vértice → ${k}.`}],helps:['Triângulos: 3 por vértice (tetraedro), 4 (octaedro), 5 (icosaedro).'],tf:null,meta:{kind:'rname-desc2',k,fv:R.fv,faceN:R.faceN,cand,ans:'choice'}}))}
function qRcount(level){const T0=T('reg','rcount','Elementos dos poliedros regulares',level),k=pick(RN),R=REG[k],what=pick(['V','A','F','fv']),lbl={V:'vértices',A:'arestas',F:'faces',fv:'faces concorrem em cada vértice'}[what];
  const ans=R[what];
  const prompt=what==='fv'?`Quantas faces concorrem em cada vértice do ${k}?`:`${Qn(lbl)} ${lbl} tem o ${k}?`;
  const withFig=level<3;
  return numC(ans,Object.assign(T0,{prompt,figure:withFig?solidFig(SOLIDS[R.key](),{th:pick([-30,28]),tilt:24}):undefined,wrongs:[R.V,R.A,R.F,R.fv,ans+1,ans-1,ans+2].filter(x=>x!==ans&&x>0),
    steps:what==='A'?[{t:'Cada face tem '+R.faceN+' lados e cada aresta é comum a duas faces',m:[`A=\\dfrac{${R.F}\\times${R.faceN}}{2}=${R.A}`]}]:what==='V'?[{t:'Cada vértice pertence a '+R.fv+' faces. Somando os cantos de todas as faces, cada vértice conta '+R.fv+' vezes',m:[`V=\\dfrac{${R.F}\\times${R.faceN}}{${R.fv}}=${R.V}`]}]:[{t:`O ${k}`,m:[],text:`${R.F} faces (${R.faceTxt}), ${R.V} vértices, ${R.A} arestas, ${R.fv} faces em cada vértice. Confirma: ${R.V}−${R.A}+${R.F}=2.`}],helps:['Usa o número de faces e o tipo de face.'],tfMake:t=>`A resposta é ${t}.`,meta:{kind:'rcount',k,what,ans:'num'}}))}
function qRwhy(level){const T0=T('reg','rwhy','Porque só há cinco?',level),[nm,N,ang]=pick([['triângulos equiláteros',3,60],['quadrados',4,90],['pentágonos regulares',5,108],['hexágonos regulares',6,120],['heptágonos regulares',7,900/7]]);
  const mx=Math.ceil(360/ang)-1,ok=mx>=3;
  const mode=level===1?'angle':pick(['angle','max','max']);
  if(mode==='angle'){const a=N===7?null:ang;if(a===null)return qRwhy(level);return numC(a,Object.assign(T0,{prompt:`Qual é a amplitude, em graus, de cada ângulo interno de um ${NS[N]} regular?`,unit:'°',answerTex:`${a}^\\circ`,wrongs:[180-a,a+10,a-10,360/N,2*a],steps:[{t:'Soma dos ângulos internos de um polígono de n lados: (n − 2) × 180°. No polígono regular dividem-se por n',m:[`\\dfrac{(${N}-2)\\times180^\\circ}{${N}}=${a}^\\circ`]}],helps:['(n − 2) × 180° ÷ n'],tfMake:t=>`Cada ângulo mede ${t}°.`,meta:{kind:'rwhy-angle',N,a,ans:'num'}}))}
  if(N===7)return qRwhy(level);
  return numC(mx,Object.assign(T0,{prompt:`Num vértice de um poliedro, a soma dos ângulos das faces concorrentes tem de ser inferior a 360°. ${Qn(nm)} ${nm} (no máximo) podem concorrer num vértice?`,wrongs:[mx+1,mx-1,mx+2,3,4,6].filter(x=>x!==mx&&x>=0),
    steps:[{t:`Cada ângulo mede ${ang}°. Com k faces: k × ${ang}° < 360°`,m:[`k<\\dfrac{360}{${ang}}=${fmtTex(360/ang)}`]},{t:'Maior k inteiro',m:[`k=${mx}`]},{t:ok?'Como se precisam de pelo menos 3 faces por vértice, é possível formar poliedros regulares':'Como são precisas pelo menos 3 faces por vértice, não existe nenhum poliedro regular com estas faces',m:[],text:ok?`Com ${nm}: ${mx>=3?[...Array(mx-2)].map((_,i)=>i+3).join(', '):''} faces por vértice.`:undefined}],helps:['k × ângulo < 360°.'],tfMake:t=>`No máximo ${t}.`,meta:{kind:'rwhy-max',N,ang,mx,ans:'num'}}))}
/* ───── V/F e erros ───── */
const TFB=[
 ['Um poliedro convexo satisfaz V − A + F = 2.',true,'Fórmula de Euler.'],
 ['Um prisma cuja base tem n lados tem 3n arestas.',true,'n em cada base e n laterais: 2n + n = 3n.'],
 ['Uma pirâmide cuja base tem n lados tem n + 1 faces.',true,'n faces laterais mais a base.'],
 ['Uma pirâmide tem sempre tantos vértices como faces.',true,'V = n + 1 e F = n + 1.'],
 ['Um prisma tem sempre mais vértices do que faces (se a base tiver 3 ou mais lados).',true,'2n > n + 2 para n > 2.'],
 ['Existem exatamente cinco poliedros regulares convexos.',true,'Tetraedro, cubo, octaedro, dodecaedro e icosaedro.'],
 ['O cubo é um poliedro regular.',true,'Faces quadradas iguais, 3 em cada vértice.'],
 ['O cubo também se chama hexaedro regular.',true,'Tem 6 faces.'],
 ['Existe um poliedro regular com faces hexagonais.',false,'Três hexágonos regulares num vértice somam 360°: ficam num plano.'],
 ['O octaedro regular tem 8 faces triangulares.',true,'Octa = oito.'],
 ['O icosaedro regular tem 20 faces.',true,'Icosa = vinte.'],
 ['O dodecaedro regular tem 12 faces pentagonais.',true,'Dodeca = doze.'],
 ['Um poliedro com 6 vértices, 10 arestas e 5 faces é convexo.',false,'6 − 10 + 5 = 1 ≠ 2.'],
 ['Todas as faces de um poliedro regular são polígonos regulares iguais.',true,'E em cada vértice concorre o mesmo número de faces.'],
 ['Um prisma triangular tem 9 arestas.',true,'3 × 3 = 9.'],
 ['A pirâmide quadrangular tem 8 arestas.',true,'2 × 4 = 8.'],
 ['Qualquer poliedro com faces triangulares é uma pirâmide.',false,'O octaedro e o icosaedro têm faces triangulares e não são pirâmides.'],
 ['A planificação de uma pirâmide tem sempre faces laterais triangulares.',true,'Cada face lateral de uma pirâmide é um triângulo.'],
 ['As faces laterais de um prisma reto são retângulos.',true,'Prisma reto: arestas laterais perpendiculares às bases.'],
 ['A soma dos ângulos das faces que concorrem num vértice de um poliedro convexo é inferior a 360°.',true,'Se fosse 360° ficariam no mesmo plano.']
];
function qTF(level){const [s,t,e]=pick(TFB);return choiceQ({level,training:'problems',family:'tf',familyLabel:'Verdadeiro ou falso',prompt:'Indica se a afirmação é verdadeira ou falsa.',statementHtml:s,answer:t?'\\text{Verdadeira}':'\\text{Falsa}',answerText:t?'Verdadeira':'Falsa',steps:[{t:t?'Afirmação verdadeira':'Afirmação falsa',m:[],text:e}],helps:['Recorda as propriedades dos poliedros.'],mc:{options:['Verdadeira','Falsa'],correct:t?0:1,short:true},tf:{prompt:'A afirmação seguinte é verdadeira.',truth:t,explain:e,static:true,statement:s},meta:{kind:'tf'}})}
function qError(level){const kind=pick(['euler','prism','pyr','reg','edges','trunc']);let stmt,diag,wr,steps;
  if(kind==='euler'){const V=ri(6,12),F=ri(5,9),A=V+F-2;stmt=`V=${V},\\ F=${F}:\\quad A=V+F+2=${V+F+2}`;diag=`A fórmula de Euler é V − A + F = 2, logo A = V + F − 2 = ${A}.`;wr=['O número de arestas é V × F.','Devia dividir por 2.','Não há erro.'];steps=[{t:'Fórmula de Euler',m:[`A=V+F-2=${A}`]}]}
  else if(kind==='prism'){const n=ri(4,9);stmt=`\\text{Prisma com base de }${n}\\text{ lados: }A=2\\times${n}=${2*n}`;diag=`As arestas são ${n} em cada base e ${n} laterais: A = 3 × ${n} = ${3*n}.`;wr=['Um prisma tem n + 2 arestas.','Devia somar n e 2.','Não há erro.'];steps=[{t:'Arestas do prisma',m:[`A=3\\times${n}=${3*n}`]}]}
  else if(kind==='pyr'){const n=ri(4,9);stmt=`\\text{Pirâmide com base de }${n}\\text{ lados: }F=${n}`;diag=`Esqueceu-se da base: F = ${n} faces laterais + 1 base = ${n+1}.`;wr=['A pirâmide tem 2n faces.','Esqueceu-se do vértice do topo.','Não há erro.'];steps=[{t:'Faces da pirâmide',m:[`F=${n}+1=${n+1}`]}]}
  else if(kind==='reg'){stmt='\\text{O icosaedro tem 12 faces e o dodecaedro tem 20.}';diag='Trocou os números: o dodecaedro tem 12 faces (dodeca = doze) e o icosaedro tem 20 (icosa = vinte).';wr=['O icosaedro é o poliedro com 8 faces.','Ambos têm 12 faces.','Não há erro.'];steps=[{t:'Prefixos gregos',m:[],text:'Dodeca = 12 e icosa = 20.'}]}
  else if(kind==='edges'){const t=ri(2,4)*2,q=ri(1,3);stmt=`${t}\\text{ triângulos e }${q}\\text{ quadriláteros: }A=3\\times${t}+4\\times${q}=${3*t+4*q}`;diag=`Cada aresta foi contada duas vezes (pertence a duas faces): A = (3 × ${t} + 4 × ${q}) ÷ 2 = ${(3*t+4*q)/2}.`;wr=['Devia multiplicar em vez de somar.','Os triângulos têm 4 arestas.','Não há erro.'];steps=[{t:'Cada aresta conta duas vezes',m:[`A=\\dfrac{${3*t+4*q}}{2}=${(3*t+4*q)/2}`]}]}
  else{stmt='\\text{Cortando um canto do cubo: }V=8-1=7';diag='Ao cortar o canto surgem 3 vértices novos (um em cada aresta cortada): V = 8 − 1 + 3 = 10.';wr=['Cortar um canto não altera o número de vértices.','Surgem 4 vértices novos.','Não há erro.'];steps=[{t:'Cortar um canto',m:[`V=8-1+3=10`]}]}
  const opts=shuffle([[diag,true],...wr.map(w=>[w,false])]);
  return choiceQ({level,training:'problems',family:'errors',familyLabel:'Análise de erros',prompt:'Um aluno resolveu assim. Identifica o erro cometido.',statementTex:stmt,answer:diag,answerText:diag,steps,helps:['Repete o cálculo e compara com o do aluno.'],mc:{options:opts.map(o=>o[0]),correct:opts.findIndex(o=>o[1]),text:true},tf:null,meta:{kind:'err-'+kind}})}
/* ═════════ LABORATÓRIO ═════════ */
const LABKINDS=['tetraedro','cubo','octaedro','dodecaedro','icosaedro','prisma','pirâmide'];
function labSolid(kind,n){if(kind==='prisma')return prismSolid(n);if(kind==='pirâmide')return pyrSolid(n);return SOLIDS[REG[kind].key]()}
function labCalc(kind,n){const S=labSolid(kind,n),V=S.pts.length,F=S.faces.length,ed=new Set();S.faces.forEach(f=>f.forEach((m,i)=>{const b=f[(i+1)%f.length];ed.add(Math.min(m,b)+'-'+Math.max(m,b))}));return{V,A:ed.size,F,faces:S.faces}}
function labFig(kind,n,th,tilt){return solidFig(labSolid(kind,n),{th,tilt,label:kind})}
const generators={cont:l=>pick([qCprism,qCdesc,qNet])(l),euler:l=>pick([qEuler,qEfaces,qTrunc])(l),reg:l=>pick([qRname,qRcount,qRwhy])(l),problems:l=>pick([qTF,qError])(l)};
const familyGenerators={cprism:qCprism,cdesc:qCdesc,net:qNet,euler:qEuler,efaces:qEfaces,trunc:qTrunc,rname:qRname,rcount:qRcount,rwhy:qRwhy,tf:qTF,errors:qError};
function generate(training,level,family){return (family?familyGenerators[family]:generators[training])(level)}
root.MathLabPoliedros={generate,generators,familyGenerators,labFig,labCalc,fmt,LABKINDS};
if(typeof module!=='undefined')module.exports=root.MathLabPoliedros;
})(typeof window!=='undefined'?window:globalThis);
