/* MathLab 7–9 · Semelhança de triângulos (9.º ano) · V1 · geradores (sem DOM; testáveis em Node) */
(function(root){'use strict';
const ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,pick=a=>a[ri(0,a.length-1)];
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=ri(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const D2R=Math.PI/180,f2=v=>Math.round(v*100)/100;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const fmt=v=>String(Math.round(v*1e6)/1e6).replace('.',',');
const fmtTex=v=>fmt(v).replace(',','{,}');
const fr=(p,q)=>{const g=gcd(p,q);p/=g;q/=g;return q===1?String(p):`\\frac{${p}}{${q}}`};
let uid=0;
function base(o){return Object.assign({id:'SEM-'+(++uid)+'-'+Math.random().toString(36).slice(2,6),level:1,helps:[],steps:[],figure:null,solutionFigure:null,unit:''},o)}
/* ───── opções ───── */
function optsU(correct,cands,unit,step=1){
  const f=v=>fmt(v)+(unit?' '+unit:''),seen=new Set([f(correct)]),out=[{s:f(correct),ok:true}];
  for(const v of shuffle(cands)){if(!(v>0)||!Number.isFinite(v))continue;const s=f(v);if(seen.has(s))continue;seen.add(s);out.push({s,ok:false});if(out.length>=4)break}
  let k=1;while(out.length<4){for(const v of [correct+k*step,correct-k*step]){const s=f(v);if(v>0&&!seen.has(s)&&out.length<4){seen.add(s);out.push({s,ok:false})}}k++}
  const sh=shuffle(out);return{options:sh.map(o=>o.s),correct:sh.findIndex(o=>o.ok),text:true}}
function chooseText(correct,wrongs,n=4){const seen=new Set([correct]),out=[{s:correct,ok:true}];for(const w of shuffle(wrongs)){if(seen.has(w))continue;seen.add(w);out.push({s:w,ok:false});if(out.length>=n)break}const sh=shuffle(out);return{options:sh.map(o=>o.s),correct:sh.findIndex(o=>o.ok),text:true}}
function tfNum(make,v,wrongs,unit=''){const ok=Math.random()<.5,cl=wrongs.filter(x=>x>0&&Math.abs(x-v)>1e-9),w=ok||!cl.length?v:pick(cl);return{prompt:make(fmt(w)+(unit?' '+unit:'')),truth:Math.abs(w-v)<1e-9,explain:null}}

/* ═════════ FIGURAS ═════════ */
const COL={ink:'#23364b',given:'#315ee7',unk:'#d9480f',fill:'#eef3ff',fill2:'#fff1e6'};
const px=v=>f2(v);
const line=(x1,y1,x2,y2,w=2,col=COL.ink,dash='')=>`<line x1="${px(x1)}" y1="${px(y1)}" x2="${px(x2)}" y2="${px(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dash?` stroke-dasharray="${dash}"`:''}/>`;
const HALO='stroke="#fff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round"';
function amark(cx,cy,a1,a2,label,kind,r,extra=''){
  const size=a2-a1,col=kind==='unk'?COL.unk:COL.given,P=t=>[cx+r*Math.cos(t*D2R),cy-r*Math.sin(t*D2R)],p1=P(a1),p2=P(a2);
  const sh=`<path d="M${px(cx)} ${px(cy)} L${px(p1[0])} ${px(p1[1])} A${r} ${r} 0 ${size>180?1:0} 0 ${px(p2[0])} ${px(p2[1])} Z" fill="${col}" fill-opacity=".13" stroke="${col}" stroke-width="2"/>`;
  const mid=(a1+a2)/2,lr=r+(size<40?20:size<70?15:12),lx=cx+lr*Math.cos(mid*D2R),ly=cy-lr*Math.sin(mid*D2R);
  const txt=label?`<text x="${px(lx)}" y="${px(ly+4)}" text-anchor="middle" font-size="12.5" font-weight="700" font-family="Arial,sans-serif" fill="${col}" ${HALO}>${label}</text>`:'';
  return `<g class="amark" data-a1="${f2(a1)}" data-a2="${f2(a2)}" data-lab="${label||''}" data-kind="${kind}"${extra}>${sh}${txt}</g>`}
function sectorBetween(V,P1,P2){const a1=Math.atan2(P1[1]-V[1],P1[0]-V[0])/D2R,a2=Math.atan2(P2[1]-V[1],P2[0]-V[0])/D2R,d=(((a2-a1)%360)+360)%360;return d<=180?[a1,a1+d]:[a2,a2+360-d]}
function fitBox(pm,x0,y0,w,h,pad,padx){padx=padx||pad;const xs=pm.map(p=>p[0]),ys=pm.map(p=>p[1]),minx=Math.min(...xs),maxx=Math.max(...xs),miny=Math.min(...ys),maxy=Math.max(...ys),dx=maxx-minx||1,dy=maxy-miny||1,s=Math.min((w-2*padx)/dx,(h-2*pad)/dy);
  return p=>[x0+(w-s*dx)/2+s*(p[0]-minx),y0+(h-s*dy)/2+s*(maxy-p[1])]}
const wrap=(W,H,body,label)=>`<svg class="sysGraph semFig" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label||'Figura geométrica'}">${body}</svg>`;
/* parts: [{pts:{A:[x,y]}, poly:[..], lines:[[n1,n2]], segs:[[n1,n2,raw,kind,disp?]], marks:[{v,a,b,label,kind}], letters:bool, fill, apex, unit}] */
function figParts(parts,W=360,H=200){
  const n=parts.length,bw=W/n;let body='';
  parts.forEach((P,k)=>{
    const names=Object.keys(P.pts),pm=names.map(nm=>P.pts[nm]),T=fitBox(pm,k*bw,0,bw,H,P.pad||36,P.padx||(n>1?50:44)),Q={};names.forEach((nm,i)=>Q[nm]=T(pm[i]));
    const cen=P.poly.reduce((s,nm)=>[s[0]+Q[nm][0]/P.poly.length,s[1]+Q[nm][1]/P.poly.length],[0,0]);
    body+=`<g class="part" data-grp="${k}" data-pts="${names.map(nm=>nm+':'+px(Q[nm][0])+','+px(Q[nm][1])).join(';')}">`;
    body+=`<polygon points="${P.poly.map(nm=>px(Q[nm][0])+','+px(Q[nm][1])).join(' ')}" fill="${P.fill||(k===0?COL.fill:COL.fill2)}" stroke="${COL.ink}" stroke-width="2.2" stroke-linejoin="round"/>`;
    for(const [a,b] of (P.lines||[]))body+=line(Q[a][0],Q[a][1],Q[b][0],Q[b][1],2,COL.ink);
    for(const m of (P.marks||[])){const V=P.pts[m.v],sec=sectorBetween(V,P.pts[m.a],P.pts[m.b]),c=Q[m.v];body+=amark(c[0],c[1],sec[0],sec[1],m.label,m.kind,m.r||16,` data-grp="${k}" data-v="${m.v}"`)}
    for(const [a,b,raw,kind,disp] of (P.segs||[])){
      const A=Q[a],B=Q[b],mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2,dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy);let nx=-dy/l,ny=dx/l;
      const ref=(P.apex&&!P.poly.includes(a)||P.apex&&!P.poly.includes(b))?Q[P.apex]:cen;
      if((mx-ref[0])*nx+(my-ref[1])*ny<0){nx=-nx;ny=-ny}
      const txt=disp||(kind==='unk'?raw:raw+(P.unit?' '+P.unit:'')),off=P.off||(9+txt.length*3.6*Math.abs(nx)+8*Math.abs(ny));
      body+=`<text class="slab" data-grp="${k}" data-seg="${a}${b}" data-lab="${raw}" x="${px(mx+nx*off)}" y="${px(my+ny*off+4)}" text-anchor="middle" font-size="12.5" font-weight="700" font-family="Arial,sans-serif" fill="${kind==='unk'?COL.unk:COL.given}" ${HALO}>${txt}</text>`}
    if(P.letters!==false)for(const nm of names){const c=Q[nm],dx=c[0]-cen[0],dy=c[1]-cen[1],l=Math.hypot(dx,dy)||1;body+=`<text class="vlab" x="${px(c[0]+dx/l*12)}" y="${px(c[1]+dy/l*12+4)}" text-anchor="middle" font-size="13" font-weight="700" font-family="Arial,sans-serif" fill="#5b6b82">${nm}</text>`}
    body+='</g>'});
  return wrap(W,H,body,'Figuras geométricas')}
/* triângulo a partir dos lados (a=BC, b=CA, c=AB); devolve {A,B,C} em coordenadas matemáticas, com transformação */
function sss(a,b,c){const x=(a*a+c*c-b*b)/(2*a),y=Math.sqrt(Math.max(0,c*c-x*x));return{A:[x,y],B:[0,0],C:[a,0]}}
function xform(P,mode){const out={},ph=(mode==='rot'?ri(25,335):0)*D2R,mir=mode==='mirror'||(mode==='rot'&&Math.random()<.5);
  for(const k of Object.keys(P)){let [x,y]=P[k];if(mir)x=-x;out[k]=[x*Math.cos(ph)-y*Math.sin(ph),x*Math.sin(ph)+y*Math.cos(ph)]}return out}
function renameTri(P,names){return{[names[0]]:P.A,[names[1]]:P.B,[names[2]]:P.C}}
const BASE=[[3,4,5],[4,5,6],[5,6,7],[5,7,8],[6,7,9],[4,6,7],[5,8,9],[6,8,10],[3,5,7],[7,8,10],[4,7,9],[6,9,10],[5,6,10],[4,5,8]];
const segOf=(names,i)=>[names[(i+1)%3],names[(i+2)%3]];  /* lado i é o oposto ao vértice i */
function triSeg(names,i,raw,kind,disp){const [a,b]=segOf(names,i);return [a,b,String(raw),kind,disp]}
function pairFig(s1,s2,lab1,lab2,mode2,opt={}){ /* lab: array(3) de [raw,kind]|null */
  const N1=['A','B','C'],N2=['D','E','F'],P1=xform(sss(...s1),opt.mode1||'same'),P2=xform(sss(...s2),mode2);
  const segs=(names,labs)=>labs.map((l,i)=>l?triSeg(names,i,l[0],l[1]):null).filter(Boolean);
  return figParts([{pts:renameTri(P1,N1),poly:N1,segs:segs(N1,lab1),unit:'cm',marks:opt.marks1,letters:true},{pts:renameTri(P2,N2),poly:N2,segs:segs(N2,lab2),unit:'cm',marks:opt.marks2,letters:true}],420,opt.H||200)}

/* ═════════ RAZÃO DE SEMELHANÇA E LADOS ═════════ */
const MAPTXT='Os triângulos [ABC] e [DEF] são semelhantes, com A↔D, B↔E e C↔F.';
const mulPairs=l=>l===1?pick([[1,2],[1,3],[1,2],[1,4]]):pick(l===2?[[2,3],[3,2],[3,4],[2,1],[3,1],[4,3],[2,5],[5,2],[4,1],[1,3]]:[[2,3],[3,2],[3,4],[4,3],[2,5],[5,2],[3,5],[5,3],[2,1],[1,2],[4,5],[5,4]]);
function qRside(level){
  const b=pick(BASE),[m1,m2]=mulPairs(level),s1=b.map(v=>v*m1),s2=b.map(v=>v*m2);
  const u=level===1?2:pick([1,2]),full=u===2?s1:s2,part=u===2?s2:s1,j=ri(0,2);let k;do{k=ri(0,2)}while(k===j);
  const x=part[k],vP=part[j],vF=full[j],cF=full[k];
  const labFull=full.map(v=>[v,'given']),labPart=[null,null,null];labPart[j]=[vP,'given'];labPart[k]=['x','unk'];
  const fig=u===2?pairFig(s1,s2,labFull,labPart,level===1?'same':level===2?'mirror':'rot'):pairFig(s1,s2,labPart,labFull,level===1?'same':level===2?'mirror':'rot');
  const N=u===2?['D','E','F']:['A','B','C'],M=u===2?['A','B','C']:['D','E','F'];
  const segN=(names,i)=>segOf(names,i).join('');
  return base({level,training:'ratio',family:'rside',familyLabel:'Lado em triângulos semelhantes',prompt:`${MAPTXT} Determina o valor de x (em cm).`,figure:fig,inputKind:'number',expected:x,unit:'cm',answer:`x=${x}\\text{ cm}`,
    steps:[{t:'Identificar lados correspondentes',m:[],text:`Os lados correspondentes opõem-se a ângulos iguais. Aqui, ${segN(N,j)} corresponde a ${segN(M,j)} e ${segN(N,k)} corresponde a ${segN(M,k)}.`},
      {t:'Razão de semelhança (lados conhecidos)',m:[`\\frac{${vP}}{${vF}}=${fr(vP,vF)}`]},
      {t:'Escrever a proporção',m:[`\\frac{x}{${cF}}=\\frac{${vP}}{${vF}}`]},
      {t:'Resolver',m:[`x=\\frac{${cF}\\times ${vP}}{${vF}}=${x}`]}],
    meta:{kind:'rside',s1,s2,u,j,k,x},helps:['Os triângulos semelhantes têm lados correspondentes proporcionais.','Calcula primeiro a razão entre dois lados correspondentes que conheces.'],
    mc:optsU(x,[cF,vP,x+1,x-1,cF+vP-vF,x+2],'cm'),fill:{prompt:'Observa os triângulos semelhantes. Qual é o valor de x (em cm)?',expected:x},tf:tfNum(w=>`Verdadeiro ou falso: na figura, x = ${w}.`,x,[cF,vP,x+1,x-1,x+2],'cm')})}
function qRsc(level){
  const b=pick(BASE);let m1,m2,inv=false;
  if(level===1){[m1,m2]=[1,pick([2,3,4])]}else if(level===2){[m1,m2]=pick([[2,3],[2,5],[2,1],[4,1],[4,5],[4,3],[5,4],[1,2]])}else{[m1,m2]=pick([[1,2],[2,1],[1,4],[4,1],[2,5],[5,2],[4,5],[5,4]]);inv=Math.random()<.5}
  const s1=b.map(v=>v*m1),s2=b.map(v=>v*m2),r=inv?m1/m2:m2/m1,from=inv?'[DEF]':'[ABC]',to=inv?'[ABC]':'[DEF]';
  const fig=pairFig(s1,s2,s1.map(v=>[v,'given']),s2.map(v=>[v,'given']),level===1?'same':level===2?'mirror':'rot');
  const num=inv?m1:m2,den=inv?m2:m1,i=ri(0,2),vn=(inv?s1:s2)[i],vd=(inv?s2:s1)[i],cls=r>1?'uma ampliação (r > 1)':r<1?'uma redução (0 < r < 1)':'uma congruência (r = 1)';
  return base({level,training:'ratio',family:'rsc',familyLabel:'Razão de semelhança',prompt:`${MAPTXT} Qual é a razão de semelhança que transforma ${from} em ${to}?`,figure:fig,inputKind:'number',expected:r,answer:`r=${fmtTex(r)}`,
    steps:[{t:'A razão de semelhança é a razão entre lados correspondentes',m:[`r=\\frac{\\text{lado de }${to}}{\\text{lado correspondente de }${from}}`]},{t:'Calcular com um par de lados correspondentes',m:[`r=\\frac{${vn}}{${vd}}=${fr(vn,vd)}=${fmtTex(r)}`]},{t:'Classificar',m:[],text:`Como r = ${fmt(r)}, a transformação é ${cls}.`}],
    meta:{kind:'rsc',s1,s2,inv,r},helps:['Divide o comprimento de um lado da figura final pelo do lado correspondente da figura inicial.','Confirma com outro par de lados correspondentes.'],
    mc:optsU(r,[1/r,r+1,Math.abs(vn-vd)||2,r*2,r/2,r+.5],'',0.25),fill:{prompt:`Os triângulos são semelhantes. Qual é a razão de semelhança de ${from} para ${to}?`,expected:r},tf:tfNum(w=>`Verdadeiro ou falso: a razão de semelhança de ${from} para ${to} é ${w}.`,r,[1/r,r+1,r*2,r/2])})}
function rectFig(a,b,c,d,lab1,lab2){const R=(w,h,off=0)=>({A:[0,0],B:[w,0],C:[w,h],D:[0,h]});const rn=(P,n)=>({[n[0]]:P.A,[n[1]]:P.B,[n[2]]:P.C,[n[3]]:P.D});
  const N1=['A','B','C','D'],N2=['E','F','G','H'];
  return figParts([{pts:rn(R(a,b),N1),poly:N1,segs:lab1,unit:'cm'},{pts:rn(R(c,d),N2),poly:N2,segs:lab2,unit:'cm'}],420,190)}
function qRrect(level){
  const mode=level===1?'miss':pick(['miss','miss','sim']);
  if(mode==='sim'){const a=ri(3,9),b=ri(2,a-1),k=pick([2,3]),yes=Math.random()<.5;let c=a*k,d=b*k;if(!yes){d+=pick([1,2,-1]);if(d<=0)d=b*k+1;if(c*b===a*d)d+=1}
    const ok=a*d===b*c;
    return base({level,training:'ratio',family:'rrect',familyLabel:'Retângulos semelhantes?',prompt:'Os dois retângulos são semelhantes?',figure:rectFig(a,b,c,d,[['A','B',String(a),'given'],['B','C',String(b),'given']],[['E','F',String(c),'given'],['F','G',String(d),'given']]),inputKind:'choice',answer:ok?'\\text{Sim}':'\\text{Não}',answerText:ok?'Sim':'Não',
      steps:[{t:'Comparar as razões entre lados correspondentes',m:[`\\frac{${c}}{${a}}=${fr(c,a)}\\qquad\\frac{${d}}{${b}}=${fr(d,b)}`]},{t:'Concluir',m:[],text:ok?'As razões são iguais: os lados são proporcionais e os ângulos são todos retos; os retângulos são semelhantes.':'As razões são diferentes: os lados não são proporcionais; os retângulos não são semelhantes.'}],
      meta:{kind:'rrect',mode,a,b,c,d,ok},helps:['Dois retângulos são semelhantes se os lados correspondentes forem proporcionais.'],mc:{options:['Sim','Não'],correct:ok?0:1,short:true},tf:null})}
  const [m1,m2]=level===2?pick([[1,2],[1,3],[2,3],[2,1],[3,2]]):pick([[2,3],[3,2],[3,4],[4,3],[2,5],[5,2]]),a0=ri(2,6),b0=ri(2,6);
  const a=a0*m1,b=b0*m1,c=a0*m2,d=b0*m2,asks=pick(['c','d']),x=asks==='c'?c:d,labs2=asks==='c'?[['E','F','x','unk'],['F','G',String(d),'given']]:[['E','F',String(c),'given'],['F','G','x','unk']];
  const vk=asks==='c'?a:b,vn=asks==='c'?c:d;
  return base({level,training:'ratio',family:'rrect',familyLabel:'Retângulos semelhantes',prompt:'Os retângulos são semelhantes. Determina o valor de x (em cm).',figure:rectFig(a,b,c,d,[['A','B',String(a),'given'],['B','C',String(b),'given']],labs2),inputKind:'number',expected:x,unit:'cm',answer:`x=${x}\\text{ cm}`,
    steps:[{t:'Lados correspondentes são proporcionais',m:[asks==='c'?`\\frac{x}{${a}}=\\frac{${d}}{${b}}`:`\\frac{x}{${b}}=\\frac{${c}}{${a}}`]},{t:'Resolver',m:[asks==='c'?`x=\\frac{${a}\\times ${d}}{${b}}=${x}`:`x=\\frac{${b}\\times ${c}}{${a}}=${x}`]}],meta:{kind:'rrect',mode,a,b,c,d,asks,x},helps:['Em retângulos semelhantes, a razão entre os comprimentos é igual à razão entre as larguras.'],
    mc:optsU(x,[vk,vn===x?vk+1:vn,x+1,x-1,x+2],'cm'),fill:{prompt:'Os retângulos são semelhantes. Qual é o valor de x (em cm)?',expected:x},tf:tfNum(w=>`Verdadeiro ou falso: na figura, x = ${w}.`,x,[vk,x+1,x-1,x+2],'cm')})}

/* ═════════ CRITÉRIOS ═════════ */
function angTriples(){for(;;){const a=ri(30,100),b=ri(30,100),c=180-a-b;if(c>=30&&c<=110&&new Set([a,b,c]).size===3)return[a,b,c]}}
function qAA(level){
  const T1=angTriples();let T2,yes=Math.random()<.5;
  if(yes)T2=shuffle(T1);else{for(;;){const x=angTriples();if(x.slice().sort().join()!==T1.slice().sort().join()){T2=level===1?[T1[0],x[1],180-T1[0]-x[1]]:x;if(T2.every(v=>v>=25&&v<=120)&&T2.slice().sort().join()!==T1.slice().sort().join())break}}}
  const sim=T1.slice().sort((p,q)=>p-q).join()===T2.slice().sort((p,q)=>p-q).join();
  const hid1=ri(0,2),hid2=level===1?hid1:ri(0,2),N1=['A','B','C'],N2=['D','E','F'];
  const P1=xform(sss(Math.sin(T1[0]*D2R),Math.sin(T1[1]*D2R),Math.sin(T1[2]*D2R)),'same'),P2=xform(sss(Math.sin(T2[0]*D2R),Math.sin(T2[1]*D2R),Math.sin(T2[2]*D2R)),level===3?'rot':'mirror');
  const mk=(names,T,hid)=>[0,1,2].filter(i=>i!==hid).map(i=>({v:names[i],a:names[(i+1)%3],b:names[(i+2)%3],label:`${T[i]}°`,kind:'given'}));
  const fig=figParts([{pts:renameTri(P1,N1),poly:N1,marks:mk(N1,T1,hid1)},{pts:renameTri(P2,N2),poly:N2,marks:mk(N2,T2,hid2)}],420,200);
  const k1=T1.filter((_,i)=>i!==hid1),k2=T2.filter((_,i)=>i!==hid2),t1=T1[hid1],t2=T2[hid2];
  return base({level,training:'criteria',family:'aa',familyLabel:'Critério AA',prompt:'Os triângulos [ABC] e [DEF] são semelhantes?',figure:fig,inputKind:'choice',answer:sim?'\\text{Sim (AA)}':'\\text{Não}',answerText:sim?'Sim, pelo critério AA':'Não são semelhantes',
    steps:[{t:'Calcular o terceiro ângulo de cada triângulo',m:[`[ABC]:\\ 180-${k1[0]}-${k1[1]}=${t1}`,`[DEF]:\\ 180-${k2[0]}-${k2[1]}=${t2}`]},{t:'Comparar os ângulos',m:[],text:`[ABC]: ${T1.slice().sort((p,q)=>p-q).join('°, ')}°. [DEF]: ${T2.slice().sort((p,q)=>p-q).join('°, ')}°. ${sim?'Há (pelo menos) dois ângulos iguais, um a um: critério AA, os triângulos são semelhantes.':'Não têm dois ângulos iguais, um a um: não são semelhantes.'}`}],
    meta:{kind:'aa',T1,T2,sim},helps:['Calcula o terceiro ângulo de cada triângulo.','Dois triângulos com dois ângulos iguais, um a um, são semelhantes (AA).'],mc:{options:['Sim, pelo critério AA','Não são semelhantes'],correct:sim?0:1,text:true},tf:null})}
function qLll(level){
  const b=pick(BASE),yes=Math.random()<.55,m=ri(1,3),k=pick([2,3,1.5,2.5].filter(v=>(b.every(x=>Number.isInteger(x*m*v)))));
  const s1=b.map(v=>v*m);let s2=s1.map(v=>v*k);
  if(!yes){const base2=s2.slice();for(let t=0;t<200;t++){const i=ri(0,2);s2=base2.slice();s2[i]+=pick([1,2,-1,-2,3]);const so=s2.slice().sort((p,q)=>p-q);if(s2.every(v=>v>0)&&so[0]+so[1]>so[2]&&!(so[0]*s1.slice().sort((p,q)=>p-q)[1]===so[1]*s1.slice().sort((p,q)=>p-q)[0]&&so[0]*s1.slice().sort((p,q)=>p-q)[2]===so[2]*s1.slice().sort((p,q)=>p-q)[0]))break}}
  const sim=(()=>{const a=s1.slice().sort((p,q)=>p-q),c=s2.slice().sort((p,q)=>p-q);return a[0]*c[1]===a[1]*c[0]&&a[0]*c[2]===a[2]*c[0]})();
  const S1=level===3?shuffle(s1):s1,S2=level===1?s2:shuffle(s2),a1=s1.slice().sort((p,q)=>p-q),a2=s2.slice().sort((p,q)=>p-q);
  const rs=a1.map((v,i)=>`\\frac{${a2[i]}}{${v}}=${fr(a2[i],v)}`);
  return base({level,training:'criteria',family:'lll',familyLabel:'Critério LLL',prompt:'Os triângulos [ABC] e [DEF] são semelhantes?',statementHtml:`Lados de [ABC]: ${S1.join(' cm, ')} cm. Lados de [DEF]: ${S2.join(' cm, ')} cm.`,inputKind:'choice',answer:sim?'\\text{Sim (LLL)}':'\\text{Não}',answerText:sim?'Sim, pelo critério LLL':'Não são semelhantes',
    steps:[{t:'Ordenar os lados de cada triângulo (do menor para o maior)',m:[],text:`[ABC]: ${a1.join(', ')}. [DEF]: ${a2.join(', ')}.`},{t:'Calcular as razões entre lados correspondentes',m:rs},{t:'Concluir',m:[],text:sim?'As três razões são iguais: critério LLL, os triângulos são semelhantes.':'As razões não são todas iguais: os triângulos não são semelhantes.'}],meta:{kind:'lll',s1,s2,sim},helps:['Ordena os lados e compara o menor com o menor, o médio com o médio e o maior com o maior.','Calcula as três razões: têm de ser iguais.'],mc:{options:['Sim, pelo critério LLL','Não são semelhantes'],correct:sim?0:1,text:true},tf:null})}
function qLal(level){
  const kind=level===1?pick(['yes','noAngle','noSides']):pick(['yes','noAngle','noSides','notIncl']);
  const a=ri(3,9),b=ri(3,9),ang=5*ri(6,16),k=pick([2,3]),c=a*k,d=b*k;let d2=d,ang2=ang,opts,corr,sim,txt;
  const T1=`[ABC] tem AB = ${a} cm, AC = ${b} cm e Â = ${ang}°.`;
  let T2,step;
  if(kind==='yes'){T2=`[DEF] tem DE = ${c} cm, DF = ${d} cm e D̂ = ${ang}°.`;sim='yes';step=`\\frac{${c}}{${a}}=${fr(c,a)}\\qquad\\frac{${d}}{${b}}=${fr(d,b)}`;txt='Os lados que formam o ângulo são proporcionais e o ângulo compreendido é igual: critério LAL.'}
  else if(kind==='noAngle'){ang2=ang+pick([10,15,-10,-15,20]);T2=`[DEF] tem DE = ${c} cm, DF = ${d} cm e D̂ = ${ang2}°.`;sim='no';step=`\\frac{${c}}{${a}}=${fr(c,a)}\\qquad\\frac{${d}}{${b}}=${fr(d,b)}\\qquad ${ang}^\\circ\\neq ${ang2}^\\circ`;txt='Os lados são proporcionais, mas os ângulos compreendidos são diferentes: o critério LAL não se verifica.'}
  else if(kind==='noSides'){d2=d+pick([1,2]);T2=`[DEF] tem DE = ${c} cm, DF = ${d2} cm e D̂ = ${ang}°.`;sim='no';step=`\\frac{${c}}{${a}}=${fr(c,a)}\\qquad\\frac{${d2}}{${b}}=${fr(d2,b)}`;txt='As razões entre os lados são diferentes: não são proporcionais; o critério LAL não se verifica.'}
  else{T2=`[DEF] tem DE = ${c} cm, EF = ${d} cm e Ê = ${ang}°. (O ângulo dado não é o que está entre os dois lados dados.)`;sim='cant';step='';txt='O ângulo igual tem de ser o ângulo compreendido entre os dois lados proporcionais. Com os dados não é possível concluir.'}
  const ans=sim==='yes'?'Sim, pelo critério LAL':sim==='no'?'Não são semelhantes':'Não é possível concluir';
  const options=sim==='cant'?['Sim, pelo critério LAL','Não são semelhantes','Não é possível concluir']:['Sim, pelo critério LAL','Não são semelhantes'];
  return base({level,training:'criteria',family:'lal',familyLabel:'Critério LAL',prompt:'Os triângulos [ABC] e [DEF] são semelhantes?',statementHtml:`${T1} ${T2}`,inputKind:'choice',answer:`\\text{${ans}}`,answerText:ans,
    steps:[...(step?[{t:'Comparar as razões entre os lados correspondentes',m:[step]}]:[]),{t:'Concluir',m:[],text:txt}],meta:{kind:'lal',sim,a,b,c,d,d2,ang,ang2,sub:kind},helps:['LAL: dois lados proporcionais e o ângulo compreendido entre eles igual.'],mc:{options,correct:options.indexOf(ans),text:true},tf:null})}
function qCrit(level){
  const cs=[['Os dois triângulos têm dois ângulos iguais, um a um.','AA'],['Os três lados de um triângulo são proporcionais aos três lados do outro.','LLL'],['Dois lados de um triângulo são proporcionais a dois lados do outro e os ângulos compreendidos são iguais.','LAL']];
  const [d,c]=pick(cs),full={AA:'AA (ângulo–ângulo)',LLL:'LLL (lado–lado–lado)',LAL:'LAL (lado–ângulo–lado)'};
  return base({level,training:'criteria',family:'crit',familyLabel:'Qual é o critério?',prompt:'Que critério de semelhança de triângulos permite concluir a semelhança?',statementHtml:d,inputKind:'choice',answer:`\\text{${c}}`,answerText:full[c],steps:[{t:'Reconhecer a informação dada',m:[],text:`${d} Isso corresponde ao critério ${full[c]}.`}],meta:{kind:'crit',c},helps:['AA: ângulos. LLL: três lados. LAL: dois lados e o ângulo entre eles.'],mc:{options:Object.values(full),correct:Object.keys(full).indexOf(c),text:true},tf:null})}

/* ═════════ PERÍMETROS E ÁREAS ═════════ */
const RF=[[1,2],[1,3],[2,3],[1,4],[4,3],[2,5],[5,2],[4,5],[5,4],[1,5]];
const rv=(m1,m2)=>m2/m1;
function qPerim(level){
  const [q,p]=pick(level===1?[[1,2],[1,3],[2,3],[1,4]]:RF),r=p/q,mode=level===1?pick(['rect','text']):pick(['rect','text','inv','rr']);
  if(mode==='rect'){const a0=ri(2,6),b0=ri(2,6),a=a0*q,b=b0*q,P1=2*(a+b),P2=2*(a0+b0)*p;
    return base({level,training:'measures',family:'perim',familyLabel:'Perímetro de figuras semelhantes',prompt:`Os retângulos são semelhantes e a razão de semelhança do retângulo [ABCD] para o retângulo [EFGH] é ${fmt(r)}. Qual é o perímetro de [EFGH]?`,figure:rectFig(a,b,a*p/q,b*p/q,[['A','B',String(a),'given'],['B','C',String(b),'given']],[]),inputKind:'number',expected:P2,unit:'cm',answer:`P=${P2}\\text{ cm}`,
      steps:[{t:'Perímetro do retângulo [ABCD]',m:[`P_1=2\\times(${a}+${b})=${P1}`]},{t:'Os perímetros estão na mesma razão que os lados',m:[`P_2=${fr(p,q)}\\times ${P1}=${P2}`]}],meta:{kind:'perim',mode,r,P1,P2,a,b},helps:['A razão entre os perímetros de figuras semelhantes é igual à razão de semelhança.'],mc:optsU(P2,[P1,P2+2*p,Math.round(P1*r*r),P2-2],'cm',2),fill:{prompt:'Qual é o perímetro de [EFGH] (em cm)?',expected:P2},tf:tfNum(w=>`Verdadeiro ou falso: o perímetro de [EFGH] é ${w}.`,P2,[P1,P2+2,P2-2,Math.round(P1*r*r)],'cm')})}
  if(mode==='text'){const P1=q*ri(4,9),P2=P1/q*p;
    return base({level,training:'measures',family:'perim',familyLabel:'Perímetro de figuras semelhantes',prompt:`Dois triângulos são semelhantes, com razão de semelhança ${fmt(r)} (do primeiro para o segundo). O perímetro do primeiro é ${P1} cm. Qual é o perímetro do segundo?`,inputKind:'number',expected:P2,unit:'cm',answer:`P_2=${P2}\\text{ cm}`,
      steps:[{t:'A razão entre perímetros é igual à razão de semelhança',m:[`P_2=${fr(p,q)}\\times ${P1}=${P2}`]}],meta:{kind:'perim',mode,r,P1,P2},helps:['A razão entre perímetros é igual à razão de semelhança.'],mc:optsU(P2,[P1,Math.round(P1*r*r),P2+q,P2-q],'cm'),fill:{prompt:'Qual é o perímetro do segundo triângulo (em cm)?',expected:P2},tf:tfNum(w=>`Verdadeiro ou falso: o perímetro do segundo triângulo é ${w}.`,P2,[P1,P2+1,P2-1,Math.round(P1*r*r)],'cm')})}
  if(mode==='inv'){const k=ri(3,8),P1=q*k,P2=p*k;
    return base({level,training:'measures',family:'perim',familyLabel:'Razão de semelhança a partir de perímetros',prompt:`Dois polígonos semelhantes têm perímetros de ${P1} cm e ${P2} cm. Qual é a razão de semelhança do primeiro para o segundo?`,inputKind:'number',expected:r,answer:`r=${fmtTex(r)}`,
      steps:[{t:'A razão de semelhança é igual à razão entre os perímetros',m:[`r=\\frac{${P2}}{${P1}}=${fr(P2,P1)}=${fmtTex(r)}`]}],meta:{kind:'perim',mode,r,P1,P2},helps:['A razão entre perímetros é igual à razão de semelhança.'],mc:optsU(r,[1/r,r*r,r+1,r+.5],'',0.25),fill:{prompt:`Perímetros ${P1} cm e ${P2} cm. Qual é a razão de semelhança (do primeiro para o segundo)?`,expected:r},tf:tfNum(w=>`Verdadeiro ou falso: a razão de semelhança é ${w}.`,r,[1/r,r*r,r+1])})}
  const rr=pick([2,3,4]);
  return base({level,training:'measures',family:'perim',familyLabel:'Razão entre perímetros',prompt:`Dois polígonos são semelhantes e a razão de semelhança é ${rr}. Quantas vezes o perímetro do maior é maior do que o do menor?`,inputKind:'number',expected:rr,answer:`${rr}`,steps:[{t:'A razão entre perímetros é igual à razão de semelhança',m:[`\\frac{P_2}{P_1}=r=${rr}`]}],meta:{kind:'perim',mode,r:rr},helps:['Perímetros: razão r. Áreas: razão r².'],mc:optsU(rr,[rr*rr,rr+1,rr-1,rr*2].filter(v=>v!==rr),''),fill:{prompt:`A razão de semelhança é ${rr}. Quantas vezes o perímetro aumenta?`,expected:rr},tf:tfNum(w=>`Verdadeiro ou falso: o perímetro fica multiplicado por ${w}.`,rr,[rr*rr,rr+1,rr-1])})}
function qArea(level){
  const [q,p]=pick(level===1?[[1,2],[1,3],[1,4],[1,2]]:RF),r=p/q,mode=level===1?pick(['rect','factor','text']):pick(['rect','factor','text','inv','copy','perimA']);
  if(mode==='rect'){const a0=ri(2,6),b0=ri(2,5),a=a0*q,b=b0*q,A1=a*b,A2=a0*b0*p*p;
    return base({level,training:'measures',family:'area',familyLabel:'Área de figuras semelhantes',prompt:`Os retângulos são semelhantes e a razão de semelhança do retângulo [ABCD] para o retângulo [EFGH] é ${fmt(r)}. Qual é a área de [EFGH]?`,figure:rectFig(a,b,a*p/q,b*p/q,[['A','B',String(a),'given'],['B','C',String(b),'given']],[]),inputKind:'number',expected:A2,unit:'cm²',answer:`A=${A2}\\text{ cm}^2`,
      steps:[{t:'Área de [ABCD]',m:[`A_1=${a}\\times ${b}=${A1}`]},{t:'A razão entre áreas é o quadrado da razão de semelhança',m:[`A_2=\\left(${fr(p,q)}\\right)^2\\times ${A1}=${fr(p*p,q*q)}\\times ${A1}=${A2}`]},{t:'Confirmar com os lados',m:[`${a*p/q}\\times ${b*p/q}=${A2}`]}],meta:{kind:'area',mode,r,A1,A2,a,b},helps:['A razão entre as áreas de figuras semelhantes é o quadrado da razão de semelhança.'],mc:optsU(A2,[Math.round(A1*r),Math.round(A1*r*r*r),A2+p,A2-p,A1],'cm²'),fill:{prompt:'Qual é a área de [EFGH] (em cm²)?',expected:A2},tf:tfNum(w=>`Verdadeiro ou falso: a área de [EFGH] é ${w}.`,A2,[Math.round(A1*r),A1,A2+p,A2-p],'cm²')})}
  if(mode==='factor'){const rr=pick([2,3,4,5,1.5,2.5,0.5]),f=rr*rr;
    return base({level,training:'measures',family:'area',familyLabel:'Razão entre áreas',prompt:`Dois polígonos são semelhantes e a razão de semelhança é ${fmt(rr)}. Qual é a razão entre as áreas (área da figura final ÷ área da figura inicial)?`,inputKind:'number',expected:f,answer:fmtTex(f),steps:[{t:'A razão entre áreas é o quadrado da razão de semelhança',m:[`r^2=${fmtTex(rr)}^2=${fmtTex(f)}`]}],meta:{kind:'area',mode,r:rr,f},helps:['Área: razão r². Perímetro: razão r.'],mc:optsU(f,[rr,rr*2,rr*rr*rr,rr+1,f+1],'',0.25),fill:{prompt:`Razão de semelhança ${fmt(rr)}. Qual é a razão entre as áreas?`,expected:f},tf:tfNum(w=>`Verdadeiro ou falso: a razão entre as áreas é ${w}.`,f,[rr,rr*2,rr*rr*rr,f+1])})}
  if(mode==='text'||mode==='copy'){const k=ri(2,9),A1=q*q*k,A2=p*p*k;
    return base({level,training:'measures',family:'area',familyLabel:'Área de figuras semelhantes',prompt:mode==='copy'?`Uma fotocopiadora amplia uma figura de forma semelhante, com razão de semelhança ${fmt(r)}. A figura original tem ${A1} cm² de área. Qual é a área da cópia?`:`Dois polígonos são semelhantes, com razão de semelhança ${fmt(r)} (do primeiro para o segundo). O primeiro tem ${A1} cm² de área. Qual é a área do segundo?`,inputKind:'number',expected:A2,unit:'cm²',answer:`A_2=${A2}\\text{ cm}^2`,
      steps:[{t:'A razão entre áreas é r²',m:[`A_2=${fr(p*p,q*q)}\\times ${A1}=${A2}`]}],meta:{kind:'area',mode,r,A1,A2},helps:['A razão entre áreas é o quadrado da razão de semelhança.'],mc:optsU(A2,[Math.round(A1*r),A1,A2+p,Math.round(A1*r*r*r)],'cm²'),fill:{prompt:`Razão de semelhança ${fmt(r)}; a área inicial é ${A1} cm². Qual é a área final (em cm²)?`,expected:A2},tf:tfNum(w=>`Verdadeiro ou falso: a área do segundo polígono é ${w}.`,A2,[Math.round(A1*r),A1,A2+p],'cm²')})}
  if(mode==='inv'){const k=ri(2,9),A1=q*q*k,A2=p*p*k;
    return base({level,training:'measures',family:'area',familyLabel:'Razão de semelhança a partir de áreas',prompt:`Dois polígonos semelhantes têm áreas de ${A1} cm² e ${A2} cm². Qual é a razão de semelhança do primeiro para o segundo?`,inputKind:'number',expected:r,answer:`r=${fmtTex(r)}`,
      steps:[{t:'A razão entre áreas é r²',m:[`r^2=\\frac{${A2}}{${A1}}=${fr(A2,A1)}`]},{t:'Extrair a raiz quadrada',m:[`r=\\sqrt{${fr(A2,A1)}}=${fr(p,q)}=${fmtTex(r)}`]}],meta:{kind:'area',mode,r,A1,A2},helps:['Calcula A₂ ÷ A₁ e extrai a raiz quadrada.'],mc:optsU(r,[A2/A1,1/r,r+1,r*r],'',0.25),fill:{prompt:`Áreas ${A1} cm² e ${A2} cm². Qual é a razão de semelhança (do primeiro para o segundo)?`,expected:r},tf:tfNum(w=>`Verdadeiro ou falso: a razão de semelhança é ${w}.`,r,[A2/A1,1/r,r+1])})}
  const k=ri(2,6),P1=q*k,P2=p*k,f=p*p/(q*q),A1=q*q*ri(2,5);
  return base({level,training:'measures',family:'area',familyLabel:'Áreas a partir de perímetros',prompt:`Dois polígonos semelhantes têm perímetros de ${P1} cm e ${P2} cm. Qual é a razão entre as suas áreas (área do segundo ÷ área do primeiro)?`,inputKind:'number',expected:f,answer:fmtTex(f),
    steps:[{t:'Razão de semelhança = razão entre perímetros',m:[`r=\\frac{${P2}}{${P1}}=${fr(P2,P1)}`]},{t:'Razão entre áreas = r²',m:[`r^2=\\left(${fr(p,q)}\\right)^2=${fr(p*p,q*q)}=${fmtTex(f)}`]}],meta:{kind:'area',mode:'perimA',r,f,P1,P2},helps:['Perímetros: razão r. Áreas: razão r².'],mc:optsU(f,[p/q,P2/P1+1,f+1,f*2],'',0.25),fill:{prompt:`Perímetros ${P1} cm e ${P2} cm. Qual é a razão entre as áreas?`,expected:f},tf:tfNum(w=>`Verdadeiro ou falso: a razão entre as áreas é ${w}.`,f,[p/q,f+1,f*2])})}

/* ═════════ PROBLEMAS E CONCEITOS ═════════ */
function parFig(AB,AC,BC,p,q,labs,tri){ /* labs: lista de [seg,raw,kind] */
  const P=sss(BC,AC,AB),t=p/q,D=[P.A[0]+t*(P.B[0]-P.A[0]),P.A[1]+t*(P.B[1]-P.A[1])],E=[P.A[0]+t*(P.C[0]-P.A[0]),P.A[1]+t*(P.C[1]-P.A[1])];
  const pts={A:P.A,B:P.B,C:P.C,D,E};
  return figParts([{pts,poly:['A','B','C'],lines:[['D','E']],apex:'A',unit:'cm',pad:40,segs:labs.map(([s,raw,kind])=>[s[0],s[1],String(raw),kind])}],340,210)}
function qPar(level){
  const mode=level===1?'DE':level===2?pick(['DE','BC']):pick(['AE','EC','BC']);
  const [q,p]=pick(level===1?[[2,1],[3,2],[5,3]]:level===2?[[3,1],[3,2],[5,2],[5,3],[2,1],[4,3]]:[[5,2],[5,3],[3,2],[4,3],[2,1]]);
  let b,srt,w,u,v;for(let t=0;t<100;t++){b=pick(BASE);srt=b.slice().sort((x,y)=>y-x);w=srt[0];[u,v]=shuffle([srt[1],srt[2]]);if(sss(w,v,u).A[1]/w>=0.3)break}
  const m=level===3?pick([1,1,2]):1,U=u*m,V=v*m,W=w*m;
  const AB=q*U,AC=q*V,BC=q*W,AD=p*U,DB=(q-p)*U,AE=p*V,EC=(q-p)*V,DE=p*W;
  let labs,x,steps,prompt='Na figura, DE ∥ BC. Determina o valor de x (em cm).';
  const just={t:'Justificar a semelhança',m:[],text:'Como DE ∥ BC, os ângulos ADE e ABC são correspondentes (iguais) e o ângulo A é comum aos dois triângulos. Pelo critério AA, [ADE] e [ABC] são semelhantes.'};
  if(mode==='DE'){labs=[['AD',AD,'given'],['DB',DB,'given'],['BC',BC,'given'],['DE','x','unk']];x=DE;steps=[just,{t:'Calcular AB',m:[`AB=${AD}+${DB}=${AB}`]},{t:'Proporção entre lados correspondentes',m:[`\\frac{DE}{BC}=\\frac{AD}{AB}\\ \\Rightarrow\\ \\frac{x}{${BC}}=\\frac{${AD}}{${AB}}`]},{t:'Resolver',m:[`x=\\frac{${BC}\\times ${AD}}{${AB}}=${x}`]}]}
  else if(mode==='BC'){labs=[['AD',AD,'given'],['DB',DB,'given'],['DE',DE,'given'],['BC','x','unk']];x=BC;steps=[just,{t:'Calcular AB',m:[`AB=${AD}+${DB}=${AB}`]},{t:'Proporção entre lados correspondentes',m:[`\\frac{BC}{DE}=\\frac{AB}{AD}\\ \\Rightarrow\\ \\frac{x}{${DE}}=\\frac{${AB}}{${AD}}`]},{t:'Resolver',m:[`x=\\frac{${DE}\\times ${AB}}{${AD}}=${x}`]}]}
  else if(mode==='AE'){labs=[['AD',AD,'given'],['DB',DB,'given'],['EC',EC,'given'],['AE','x','unk']];x=AE;steps=[just,{t:'Calcular AB e escrever AC = x + EC',m:[`AB=${AD}+${DB}=${AB}`,`AC=x+${EC}`]},{t:'Proporção entre lados correspondentes',m:[`\\frac{AD}{AB}=\\frac{AE}{AC}\\ \\Rightarrow\\ \\frac{${AD}}{${AB}}=\\frac{x}{x+${EC}}`]},{t:'Resolver a equação',m:[`${AD}(x+${EC})=${AB}x`,`${AD}x+${AD*EC}=${AB}x`,`${AD*EC}=${AB-AD}x`,`x=\\frac{${AD*EC}}{${DB}}=${x}`]}]}
  else{labs=[['AD',AD,'given'],['DB',DB,'given'],['AE',AE,'given'],['EC','x','unk']];x=EC;steps=[just,{t:'Calcular AB e escrever AC = AE + x',m:[`AB=${AD}+${DB}=${AB}`,`AC=${AE}+x`]},{t:'Proporção entre lados correspondentes',m:[`\\frac{AD}{AB}=\\frac{AE}{AC}\\ \\Rightarrow\\ \\frac{${AD}}{${AB}}=\\frac{${AE}}{${AE}+x}`]},{t:'Resolver a equação',m:[`${AD}(${AE}+x)=${AB}\\times ${AE}`,`${AD*AE}+${AD}x=${AB*AE}`,`${AD}x=${AB*AE-AD*AE}`,`x=\\frac{${AB*AE-AD*AE}}{${AD}}=${x}`]}]}
  return base({level,training:'problems',family:'par',familyLabel:'Paralela a um lado de um triângulo',prompt,figure:parFig(AB,AC,BC,p,q,labs),inputKind:'number',expected:x,unit:'cm',answer:`x=${x}\\text{ cm}`,steps,
    meta:{kind:'par',mode,AD,DB,AE,EC,DE,BC,AB,AC,x},helps:['A paralela DE a BC cria um triângulo [ADE] semelhante a [ABC].','Escreve a proporção entre lados correspondentes: AD/AB = AE/AC = DE/BC.'],mc:optsU(x,[AD,DB,x+1,x-1,AB,x+2],'cm'),fill:{prompt:'Na figura, DE ∥ BC. Qual é o valor de x (em cm)?',expected:x},tf:tfNum(w=>`Verdadeiro ou falso: na figura, x = ${w}.`,x,[AD,DB,x+1,x-1,x+2],'cm')})}
function rightTri(s,h){return{P:[0,0],Q:[s,0],R:[0,h]}}
function qShadow(level){
  const [a,b]=pick([[2,3],[3,2],[3,4],[2,5],[3,5],[4,3],[5,2],[3,1]]),[m1,m2]=level===1?pick([[1,2],[1,3],[1,4]]):pick([[1,4],[1,5],[2,3],[2,5],[1,6],[3,4]]),h1=a*m1,s1=b*m1,h2=a*m2,s2=b*m2;
  const ask=level===1?'h':pick(['h','s']),x=ask==='h'?h2:s2;
  const segs1=[['P','Q',String(s1),'given'],['P','R',String(h1),'given']],segs2=ask==='h'?[['P','Q',String(s2),'given'],['P','R','x','unk']]:[['P','Q','x','unk'],['P','R',String(h2),'given']];
  const fig=figParts([{pts:rightTri(s1,h1),poly:['P','Q','R'],segs:segs1,unit:'m',letters:false},{pts:rightTri(s2,h2),poly:['P','Q','R'],segs:segs2,unit:'m',letters:false}],420,190);
  const [n1,n2]=pick([['um poste','uma árvore'],['uma estaca','um prédio'],['uma pessoa','um candeeiro'],['um poste','uma torre']]);
  const txt=ask==='h'?`Ao mesmo tempo do dia, ${n1} com ${h1} m de altura projeta uma sombra de ${s1} m e ${n2} projeta uma sombra de ${s2} m. Qual é a altura de ${n2}?`:`Ao mesmo tempo do dia, ${n1} com ${h1} m de altura projeta uma sombra de ${s1} m e ${n2} com ${h2} m de altura projeta uma sombra. Qual é o comprimento dessa sombra?`;
  const steps=[{t:'Justificar a semelhança',m:[],text:'Os raios solares são paralelos e os objetos são perpendiculares ao solo: os dois triângulos têm um ângulo reto e o mesmo ângulo dos raios com o solo. Pelo critério AA são semelhantes.'},
    {t:'Proporção entre lados correspondentes',m:[ask==='h'?`\\frac{x}{${h1}}=\\frac{${s2}}{${s1}}`:`\\frac{x}{${s1}}=\\frac{${h2}}{${h1}}`]},{t:'Resolver',m:[ask==='h'?`x=\\frac{${h1}\\times ${s2}}{${s1}}=${x}`:`x=\\frac{${s1}\\times ${h2}}{${h1}}=${x}`]}];
  return base({level,training:'problems',family:'shadow',familyLabel:'Sombras e semelhança',prompt:'Resolve o problema.',statementHtml:txt,figure:fig,inputKind:'number',expected:x,unit:'m',answer:`x=${x}\\text{ m}`,steps:[...steps,{t:'Responder no contexto',m:[],text:`Resposta: ${x} m.`}],meta:{kind:'shadow',h1,s1,h2,s2,ask,x},helps:['Os raios solares são paralelos: os triângulos formados são semelhantes.'],mc:optsU(x,[h1,s1,x+1,x-1,h2+s2-s1,x+2].filter(v=>v!==x),'m'),fill:{prompt:'Resolve o problema (só o número, em metros).',expected:x},tf:null})}
function qMap(level){
  const den=pick([10000,20000,25000,50000,100000]),cm=ri(2,12),real=cm*den/100,mode=level===1?'real':pick(['real','scale','map']);
  if(mode==='real')return base({level,training:'problems',family:'map',familyLabel:'Escalas',prompt:'Resolve o problema.',statementHtml:`Num mapa à escala 1 : ${String(den).replace(/\B(?=(\d{3})+(?!\d))/g,' ')}, a distância entre duas localidades é ${cm} cm. Qual é a distância real, em metros?`,inputKind:'number',expected:real,unit:'m',answer:`\\text{${real} m}`,
    steps:[{t:'A escala 1 : '+den+' é uma razão de semelhança',m:[],text:`1 cm no mapa representa ${den} cm na realidade.`},{t:'Distância real em centímetros',m:[`${cm}\\times ${den}=${cm*den}\\text{ cm}`]},{t:'Converter para metros (÷ 100)',m:[`\\frac{${cm*den}}{100}=${real}`]},{t:'Responder no contexto',m:[],text:`Resposta: ${real} m.`}],meta:{kind:'map',mode,den,cm,real},helps:['Multiplica a distância no mapa pelo denominador da escala e converte para metros.'],mc:optsU(real,[real*10,real/10,cm*den,real+den/100],'m',100),fill:{prompt:'Resolve o problema (só o número, em metros).',expected:real},tf:null});
  if(mode==='scale')return base({level,training:'problems',family:'map',familyLabel:'Escalas',prompt:'Resolve o problema.',statementHtml:`Num mapa, ${cm} cm representam ${real} m na realidade. A escala do mapa é 1 : n. Qual é o valor de n?`,inputKind:'number',expected:den,unit:'',answer:`n=${den}`,
    steps:[{t:'Converter a distância real para centímetros',m:[`${real}\\text{ m}=${real*100}\\text{ cm}`]},{t:'n = distância real ÷ distância no mapa',m:[`n=\\frac{${real*100}}{${cm}}=${den}`]},{t:'Responder no contexto',m:[],text:`A escala é 1 : ${den}.`}],meta:{kind:'map',mode,den,cm,real},helps:['A escala é a razão entre a distância no mapa e a distância real, na mesma unidade.'],mc:optsU(den,[den*10,den/10,real,cm*100],'',1000),fill:{prompt:`${cm} cm no mapa representam ${real} m. Qual é o valor de n na escala 1 : n?`,expected:den},tf:null});
  const km=real/1000;if(!Number.isInteger(real/100))return qMap(level);
  return base({level,training:'problems',family:'map',familyLabel:'Escalas',prompt:'Resolve o problema.',statementHtml:`Num mapa à escala 1 : ${den}, um percurso real de ${real} m é representado por quantos centímetros?`,inputKind:'number',expected:cm,unit:'cm',answer:`\\text{${cm} cm}`,
    steps:[{t:'Converter o percurso para centímetros',m:[`${real}\\text{ m}=${real*100}\\text{ cm}`]},{t:'Dividir pelo denominador da escala',m:[`\\frac{${real*100}}{${den}}=${cm}`]},{t:'Responder no contexto',m:[],text:`Resposta: ${cm} cm.`}],meta:{kind:'map',mode,den,cm,real},helps:['Converte a distância real para centímetros e divide pelo denominador da escala.'],mc:optsU(cm,[cm*10,cm+1,Math.max(1,cm-1),cm*2],'cm'),fill:{prompt:'Resolve o problema (só o número, em cm).',expected:cm},tf:null})}
const TF=[
 ['Dois triângulos com dois ângulos iguais, um a um, são semelhantes.',true,'É o critério AA.'],
 ['Dois triângulos equiláteros são sempre semelhantes.',true,'Têm os três ângulos iguais a 60°: critério AA.'],
 ['Dois retângulos quaisquer são semelhantes.',false,'Têm os ângulos iguais, mas os lados podem não ser proporcionais.'],
 ['Dois quadrados quaisquer são semelhantes.',true,'Os ângulos são retos e os lados são sempre proporcionais.'],
 ['Se a razão de semelhança é 3, a razão entre as áreas é 3.',false,'A razão entre áreas é r² = 9.'],
 ['Se a razão de semelhança é 2, a razão entre os perímetros é 2.',true,'A razão entre perímetros é igual à razão de semelhança.'],
 ['Se a razão de semelhança é 1, as figuras são congruentes.',true,'r = 1: as figuras têm a mesma forma e o mesmo tamanho.'],
 ['Uma razão de semelhança menor do que 1 corresponde a uma redução.',true,'0 < r < 1: a figura final é menor do que a inicial.'],
 ['Para ser semelhantes, dois triângulos têm de ter os lados iguais.',false,'Têm de ter lados proporcionais (e ângulos iguais), não necessariamente iguais.'],
 ['Se duplicamos os lados de um triângulo, a área também duplica.',false,'A área fica multiplicada por 2² = 4.'],
 ['Uma paralela a um lado de um triângulo determina um triângulo semelhante ao inicial.',true,'Os ângulos correspondentes são iguais e o ângulo comum também: critério AA.'],
 ['Dois triângulos com lados 3, 4, 5 e 6, 8, 10 são semelhantes.',true,'Razões 2, 2, 2: critério LLL.'],
 ['Dois triângulos com lados 3, 4, 5 e 4, 5, 6 são semelhantes (cada lado aumenta 1).',false,'As razões 4/3, 5/4 e 6/5 não são iguais: não há proporcionalidade.'],
 ['Duas figuras semelhantes têm sempre a mesma área.',false,'Só têm a mesma área se forem congruentes (r = 1).']];
function qTF(level){const [s,t,e]=pick(TF);return base({level,training:'problems',family:'tf',familyLabel:'Verdadeiro ou falso',prompt:'Indica se a afirmação é verdadeira ou falsa.',statementHtml:s,inputKind:'choice',answer:t?'\\text{Verdadeira}':'\\text{Falsa}',answerText:t?'Verdadeira':'Falsa',steps:[{t:t?'Afirmação verdadeira':'Afirmação falsa',m:[],text:e}],helps:['Pensa na razão de semelhança e nos critérios.'],mc:{options:['Verdadeira','Falsa'],correct:t?0:1,short:true},tf:{prompt:'Indica se a afirmação é verdadeira ou falsa.',truth:t,explain:e,statement:s,static:true}})}
function qError(level){
  const kind=pick(['area','perim','aa','diff','inv','lal']);let stmt,diag,wr,steps;const r=pick([2,3,4]),A=ri(3,9);
  if(kind==='area'){stmt=`r=${r},\\ A_1=${A}\\text{ cm}^2\\ \\Rightarrow\\ A_2=${r}\\times ${A}=${r*A}\\text{ cm}^2`;diag=`A razão entre áreas é r², não r: \\(A_2=${r}^2\\times ${A}=${r*r*A}\\) cm².`;wr=['Devia somar r à área.','Devia dividir a área por r.','Não há erro.'];steps=[{t:'A razão entre áreas é r²',m:[`A_2=${r}^2\\times ${A}=${r*r*A}`]}]}
  else if(kind==='perim'){const P=ri(4,12);stmt=`r=${r},\\ P_1=${P}\\text{ cm}\\ \\Rightarrow\\ P_2=${r}^2\\times ${P}=${r*r*P}\\text{ cm}`;diag=`A razão entre perímetros é r (não r²): \\(P_2=${r}\\times ${P}=${r*P}\\) cm.`;wr=['Devia dividir por r.','Devia somar r ao perímetro.','Não há erro.'];steps=[{t:'A razão entre perímetros é r',m:[`P_2=${r}\\times ${P}=${r*P}`]}]}
  else if(kind==='aa'){const a=ri(4,9)*10,b=ri(4,9)*10;stmt=`\\text{Ambos têm um ângulo de }${a}^\\circ\\ \\Rightarrow\\ \\text{são semelhantes (AA)}`;diag='O critério AA exige dois ângulos iguais (um a um), não apenas um.';wr=['Devia exigir três lados iguais.','Devia comparar as áreas.','Não há erro.'];steps=[{t:'AA: dois ângulos iguais',m:[],text:'Com um só ângulo igual não se pode concluir.'}]}
  else if(kind==='diff'){stmt=`3,4,5\\ \\text{e}\\ 4,5,6:\\ \\text{cada lado aumenta }1\\Rightarrow\\text{ semelhantes}`;diag='Semelhança exige lados proporcionais (razões iguais), não diferenças iguais.';wr=['Devia somar os lados.','Devia comparar os ângulos apenas.','Não há erro.'];steps=[{t:'Calcular as razões',m:[`\\frac{4}{3}\\ne\\frac{5}{4}\\ne\\frac{6}{5}`]}]}
  else if(kind==='inv'){const s=ri(2,6);stmt=`[ABC]\\to[DEF]:\\ AB=${s*2},\\ DE=${s}\\ \\Rightarrow\\ r=\\frac{AB}{DE}=2`;diag='A razão de [ABC] para [DEF] é lado de [DEF] ÷ lado de [ABC] = DE ÷ AB = 1/2 (redução).';wr=['Devia somar os lados.','Devia multiplicar os lados.','Não há erro.'];steps=[{t:'r = lado da figura final ÷ lado da inicial',m:[`r=\\frac{DE}{AB}=\\frac{${s}}{${s*2}}=\\frac{1}{2}`]}]}
  else{stmt=`\\text{Dois lados proporcionais e um ângulo igual (não compreendido entre eles)}\\Rightarrow\\text{LAL}`;diag='No critério LAL o ângulo tem de ser o compreendido entre os dois lados proporcionais.';wr=['Devia exigir três ângulos iguais.','Devia comparar os perímetros.','Não há erro.'];steps=[{t:'LAL: ângulo compreendido',m:[],text:'O ângulo tem de estar entre os dois lados.'}]}
  const opts=shuffle([[diag,true],...wr.map(w=>[w,false])]);
  return base({level,training:'problems',family:'error:'+kind,familyLabel:'Análise de erros',prompt:'Um aluno resolveu assim. Identifica o erro cometido.',statementTex:stmt,inputKind:'choice',answer:diag,answerText:diag,steps,helps:['Repete o raciocínio com cuidado e compara com o do aluno.'],mc:{options:opts.map(o=>o[0]),correct:opts.findIndex(o=>o[1]),text:true,html:true},tf:null})}

/* laboratório: homotetia com centro no vértice do ângulo reto */
function labFig(a,b,r){const T1=[[0,0],[a,0],[0,b]],T2=T1.map(p=>[p[0]*r,p[1]*r]),all=T1.concat(T2),T=fitBox(all,0,0,340,230,26);
  const poly=(P,fill,st,w)=>`<polygon points="${P.map(p=>T(p).map(px).join(',')).join(' ')}" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const big=r>=1;return wrap(340,230,poly(big?T2:T1,big?COL.fill2:COL.fill,COL.ink,2)+poly(big?T1:T2,big?COL.fill:COL.fill2,COL.given,2.2)+`<circle cx="${px(T([0,0])[0])}" cy="${px(T([0,0])[1])}" r="3" fill="${COL.ink}"/>`,'Homotetia: triângulo e a sua imagem')}

const generators={ratio:l=>pick([qRside,qRsc,qRrect,qRside])(l),criteria:l=>pick([qAA,qLll,qLal,qCrit])(l),measures:l=>pick([qPerim,qArea,qArea])(l),problems:l=>pick([qPar,qShadow,qMap,qTF,qError])(l)};
const familyGenerators={rside:qRside,rsc:qRsc,rrect:qRrect,aa:qAA,lll:qLll,lal:qLal,crit:qCrit,perim:qPerim,area:qArea,par:qPar,shadow:qShadow,map:qMap,tf:qTF,errors:qError};
function generate(training,level,family){return (family?familyGenerators[family]:generators[training])(level)}
root.MathLabSemelhanca={generate,generators,familyGenerators,labFig,fmt};
if(typeof module!=='undefined')module.exports=root.MathLabSemelhanca;
})(typeof window!=='undefined'?window:globalThis);
