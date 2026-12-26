/* MathLab 7–9 · Circunferência (9.º ano) · V1 · geradores (sem DOM; testáveis em Node) */
(function(root){'use strict';
const ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,pick=a=>a[ri(0,a.length-1)];
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=ri(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const f2=v=>Math.round(v*100)/100;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const fmt=v=>String(Math.round(v*1e6)/1e6).replace('.',',');
const fmtTex=v=>fmt(v).replace(',','{,}');
let uid=0;
function base(o){return Object.assign({id:'CI-'+(++uid)+'-'+Math.random().toString(36).slice(2,6),level:1,helps:[],steps:[],figure:null,solutionFigure:null,unit:''},o)}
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

/* ═════════ FIGURAS DA CIRCUNFERÊNCIA (dados legíveis por máquina) ═════════ */
const D2R=Math.PI/180,CW=460,CH=270,CX=230,CY=135,CR=94;
const F_BL='#eef3ff',F_OR='#fff1e6';
const ptOn=(deg,r=CR)=>[CX+r*Math.cos(deg*D2R),CY-r*Math.sin(deg*D2R)];
const nrm=a=>{a%=360;return a<0?a+360:a};
function markSvg(V,Q1,Q2,v,lab,unk,o={}){
  const col=unk?COL.unk:COL.given,a1=Math.atan2(Q1[1]-V[1],Q1[0]-V[0]),a2=Math.atan2(Q2[1]-V[1],Q2[0]-V[0]);let d=a2-a1;while(d>Math.PI)d-=2*Math.PI;while(d<=-Math.PI)d+=2*Math.PI;
  const r=o.r||(Math.abs(d)<.5?30:Math.abs(d)<1?26:22),P1=[V[0]+r*Math.cos(a1),V[1]+r*Math.sin(a1)],P2=[V[0]+r*Math.cos(a2),V[1]+r*Math.sin(a2)],mid=a1+d/2,lr=r+(Math.abs(d)<.6?17:13);
  const body=o.right?(()=>{const s=14,u1=[Math.cos(a1),Math.sin(a1)],u2=[Math.cos(a2),Math.sin(a2)];const A=[V[0]+s*u1[0],V[1]+s*u1[1]],B=[A[0]+s*u2[0],A[1]+s*u2[1]],C=[V[0]+s*u2[0],V[1]+s*u2[1]];return `<polyline points="${px(A[0])},${px(A[1])} ${px(B[0])},${px(B[1])} ${px(C[0])},${px(C[1])}" fill="none" stroke="${col}" stroke-width="2"/>`})()
   :`<path d="M${px(V[0])} ${px(V[1])} L${px(P1[0])} ${px(P1[1])} A${r} ${r} 0 0 ${d>0?1:0} ${px(P2[0])} ${px(P2[1])} Z" fill="${col}" fill-opacity=".16" stroke="${col}" stroke-width="2"/>`;
  const t=lab&&!o.right?txt(V[0]+lr*Math.cos(mid),V[1]+lr*Math.sin(mid)+4,lab,{b:1,fs:13,c:col,halo:1}):'';
  return `<g class="amark" data-vtx="${o.vn}" data-p1="${o.n1}" data-p2="${o.n2}" data-v="${v}" data-unk="${unk?1:0}" data-lab="${lab||''}">${body}${t}</g>`}
/* spec: {on:{A:deg}, free:{P:[x,y]}, O:true, segs:[[a,b,style,label]], marks:[{vn,n1,n2,v,lab,unk,right}], arcs:[{t1,t2,lab,unk,n1,n2}], circle:true, tan:{at:'T'}, names:bool, poly:[names] , extra:svg} */
function circFig(o){
  const pos={};if(o.O!==false)pos.O=[CX,CY];Object.entries(o.on||{}).forEach(([n,a])=>pos[n]=ptOn(a));Object.entries(o.free||{}).forEach(([n,p])=>pos[n]=p);
  let g=`<circle cx="${CX}" cy="${CY}" r="${CR}" fill="#fbfcff" stroke="${COL.ink}" stroke-width="2.2"/>`;
  (o.arcs||[]).forEach(a=>{const span=nrm(a.t2-a.t1),p1=ptOn(a.t1),p2=ptOn(a.t2),col=a.unk?COL.unk:COL.given,m=ptOn(a.t1+span/2,CR+16);
    g+=`<g class="arc" data-t1="${px(nrm(a.t1))}" data-t2="${px(nrm(a.t2))}" data-v="${a.v===undefined?px(span):a.v}" data-unk="${a.unk?1:0}" data-n1="${a.n1||''}" data-n2="${a.n2||''}"><path d="M${px(p1[0])} ${px(p1[1])} A${CR} ${CR} 0 ${span>180?1:0} 0 ${px(p2[0])} ${px(p2[1])}" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round"/>${a.lab?txt(m[0],m[1]+4,a.lab,{b:1,fs:13,c:col,halo:1}):''}</g>`});
  if(o.poly)g+=`<polygon class="poly" data-pts="${o.poly.join(',')}" points="${o.poly.map(n=>px(pos[n][0])+','+px(pos[n][1])).join(' ')}" fill="${F_BL}" fill-opacity=".7" stroke="${COL.ink}" stroke-width="2" stroke-linejoin="round"/>`;
  (o.marks||[]).forEach(m=>{g+=markSvg(pos[m.vn],pos[m.n1],pos[m.n2],m.v,m.lab,m.unk,{right:m.right,vn:m.vn,n1:m.n1,n2:m.n2,r:m.r})});
  (o.segs||[]).forEach(([a,b,st,lab,off,tt])=>{const A=pos[a],B=pos[b],col=st==='unk'?COL.unk:st==='given'?COL.given:COL.ink,dash=st==='dash'?'5 4':'';
    g+=`<g class="seg" data-a="${a}" data-b="${b}" data-lab="${lab||''}">${line(A[0],A[1],B[0],B[1],st==='dash'?1.8:2.2,col,dash)}`;
    if(lab){const tf=tt===undefined?.5:tt,mx=A[0]+(B[0]-A[0])*tf,my=A[1]+(B[1]-A[1])*tf,dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,sg=off||1;g+=txt(mx+sg*nx*14,my+sg*ny*14+4,lab,{b:1,fs:13,c:st==='unk'?COL.unk:COL.given,halo:1})}g+='</g>'});
  if(o.tanLine){const T=pos[o.tanLine],dx=-(T[1]-CY),dy=T[0]-CX,L=Math.hypot(dx,dy);g+=line(T[0]-dx/L*120,T[1]-dy/L*120,T[0]+dx/L*120,T[1]+dy/L*120,1.8,COL.ink,'6 4')}
  let oOff=[-11,17];{let sx=0,sy=0;(o.marks||[]).filter(m=>m.vn==='O').forEach(m=>{const a=pos[m.n1],b=pos[m.n2];const u1=[a[0]-CX,a[1]-CY],u2=[b[0]-CX,b[1]-CY],l1=Math.hypot(...u1)||1,l2=Math.hypot(...u2)||1;sx+=u1[0]/l1+u2[0]/l2;sy+=u1[1]/l1+u2[1]/l2});(o.segs||[]).filter(s=>s[0]==='O').forEach(s=>{const b=pos[s[1]];const l=Math.hypot(b[0]-CX,b[1]-CY)||1;sx+=(b[0]-CX)/l;sy+=(b[1]-CY)/l});const l=Math.hypot(sx,sy);if(l>.3)oOff=[-sx/l*14,-sy/l*14+4]}
  Object.entries(pos).forEach(([n,p])=>{const isO=n==='O',ang=o.on&&o.on[n]!==undefined,dx=p[0]-CX,dy=p[1]-CY,L=Math.hypot(dx,dy)||1;
    g+=`<circle class="pt" data-name="${n}" data-x="${px(p[0])}" data-y="${px(p[1])}"${ang?` data-ang="${px(nrm(o.on[n]))}"`:''} cx="${px(p[0])}" cy="${px(p[1])}" r="${isO?3.5:3.2}" fill="${COL.ink}"/>`;
    if(o.names!==false){const off=isO?oOff:[dx/L*(ang?16:14),dy/L*(ang?16:14)+4];g+=txt(p[0]+off[0],p[1]+off[1],n,{b:1,fs:14,halo:1})}});
  g+=(o.extra||'');
  return `<svg class="sysGraph cirFig" viewBox="0 0 ${CW} ${CH}" width="${CW}" height="${CH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${o.label||'Circunferência'}">${g}</svg>`}

/* ═════════ EXERCÍCIOS ═════════ */
const T=(training,family,familyLabel,level)=>({level,training,family,familyLabel});
const deg=v=>`${fmtTex(v)}^\\circ`;
const W=(v,xs)=>[...new Set(xs.map(x=>Math.round(x*1e6)/1e6))].filter(x=>x>0&&x<=360&&Math.abs(x-v)>1e-9);
function angQ(v,q){return numQ(Object.assign({},q,{expected:v,unit:'°',answerTex:deg(v),step:q.step||5,max:360}))}
function lenQ(v,u,q){return numQ(Object.assign({},q,{expected:v,unit:u,answerTex:`${fmtTex(v)}\\ \\text{${u}}`}))}
const lin=(a,b)=>(a===1?'':a)+'x'+(b>0?'+'+b:b<0?String(b):'');
const lq=(a,b)=>`(${lin(a,b)})°`;
const linTex=(a,b)=>(a===1?'':a)+'x'+(b>0?'+'+b:b<0?String(b):'');
const rotR=()=>ri(0,35)*10+ri(0,1)*5;
/* ───── ângulo ao centro ───── */
function qCtr(level){const rot=rotR(),mode=level===1?pick(['arc','ang']):level===2?pick(['arc','ang','alg']):pick(['major','alg','ang','major']);
  const T0=T('angles','ctr','Ângulo ao centro e arco',level);
  const mk=(s,lab,unk)=>({vn:'O',n1:'A',n2:'B',v:s,lab,unk});
  if(mode==='alg'){const x=ri(8,25),s=pick([60,70,80,90,100,110,120,130,140].filter(v=>true)),a=pick([2,3,4]),c=pick([1,2,3,5].filter(v=>v!==a)),b=s-a*x,d=s-c*x;
    if(b===0||d===0||Math.abs(b)>60||Math.abs(d)>60)return qCtr(level);
    return numQ(Object.assign(T0,{prompt:`Na figura, O é o centro da circunferência. A amplitude do ângulo ao centro AOB é ${lq(a,b)} e a do arco AB é ${lq(c,d)}. Determina o valor de x.`,
      figure:circFig({on:{A:rot,B:rot+s},marks:[mk(s,lq(a,b),0)],arcs:[{t1:rot,t2:rot+s,lab:lq(c,d),n1:'A',n2:'B'}],segs:[['O','A'],['O','B']]}),
      expected:x,unit:'',answerTex:`x=${x}`,wrongs:[x+1,x-1,x+2,s,Math.round(s/2)],step:1,
      steps:[{t:'O ângulo ao centro e o arco correspondente têm a mesma amplitude',m:[`${linTex(a,b)}=${linTex(c,d)}`]},{t:'Resolver a equação',m:[`${a-c}x=${d-b}`,`x=${x}`]}],helps:['Ângulo ao centro = arco compreendido.'],tfMake:t=>`O valor de x é ${t}.`,meta:{kind:'ctr-alg',a,b,c,d,s,x}}))}
  if(mode==='major'){const s=ri(4,16)*10;
    return angQ(360-s,Object.assign(T0,{prompt:`Na figura, O é o centro da circunferência e o ângulo AOB mede ${s}°. Qual é a amplitude do arco maior AB (o que não está contido no ângulo)?`,
      figure:circFig({on:{A:rot,B:rot+s},marks:[mk(s,s+'°',0)],arcs:[{t1:rot+s,t2:rot,lab:'?',unk:1,n1:'B',n2:'A'}],segs:[['O','A'],['O','B']]}),wrongs:[s,180-s,360-2*s,s*2,180+s],
      steps:[{t:'A circunferência completa tem 360°',m:['360^\\circ']},{t:'O arco menor mede o mesmo que o ângulo ao centro',m:[`\\widehat{AB}_{menor}=${s}^\\circ`]},{t:'O arco maior é o que falta para 360°',m:[`360^\\circ-${s}^\\circ=${360-s}^\\circ`]}],helps:['Os dois arcos AB somam 360°.'],tfMake:t=>`O arco maior AB mede ${t}.`,meta:{kind:'ctr-major',s}}))}
  const s=level===1?ri(3,15)*10:ri(2,17)*10;
  if(mode==='arc')return angQ(s,Object.assign(T0,{prompt:`Na figura, O é o centro da circunferência e o ângulo AOB mede ${s}°. Qual é a amplitude do arco AB?`,
    figure:circFig({on:{A:rot,B:rot+s},marks:[mk(s,s+'°',0)],arcs:[{t1:rot,t2:rot+s,lab:'?',unk:1,n1:'A',n2:'B'}],segs:[['O','A'],['O','B']]}),wrongs:[s*2,s/2,180-s,360-s,90-s>0?90-s:s+10],
    steps:[{t:'A amplitude de um arco é igual à do ângulo ao centro correspondente',m:[`\\widehat{AB}=\\angle AOB=${s}^\\circ`]}],helps:['Ângulo ao centro e arco correspondente têm a mesma amplitude.'],tfMake:t=>`O arco AB mede ${t}.`,meta:{kind:'ctr-arc',s,ans:'arc'}}));
  return angQ(s,Object.assign(T0,{prompt:`Na figura, O é o centro da circunferência e o arco AB mede ${s}°. Qual é a amplitude do ângulo ao centro AOB?`,
    figure:circFig({on:{A:rot,B:rot+s},marks:[mk(s,'?',1)],arcs:[{t1:rot,t2:rot+s,lab:s+'°',n1:'A',n2:'B'}],segs:[['O','A'],['O','B']]}),wrongs:[s*2,s/2,180-s,360-s,s+10],
    steps:[{t:'O ângulo ao centro tem a amplitude do arco que compreende',m:[`\\angle AOB=\\widehat{AB}=${s}^\\circ`]}],helps:['O ângulo ao centro é igual ao arco.'],tfMake:t=>`O ângulo AOB mede ${t}.`,meta:{kind:'ctr-ang',s,ans:'mark'}}))}
/* ───── ângulo inscrito ───── */
function qInsc(level){const rot=rotR(),T0=T('angles','insc','Ângulo inscrito e arco',level),mode=level===1?pick(['a2i','i2a']):level===2?pick(['c2i','i2c','a2i','i2a']):pick(['same','bigarc','c2i','i2c','same']);
  const segsP=[['P','A'],['P','B']];
  const mkI=(lab,unk)=>({vn:'P',n1:'A',n2:'B',v:null,lab,unk});
  const build=(arc,ins,o)=>{const P=rot+arc+ri(30,Math.max(31,360-arc-30));const marks=[Object.assign(mkI(o.pl,o.pu),{v:ins})];let on={A:rot,B:rot+arc,P},segs=segsP.slice();
    if(o.cen){marks.push({vn:'O',n1:'A',n2:'B',v:arc,lab:o.cl,unk:o.cu});segs.push(['O','A','dash'],['O','B','dash'])}
    const arcs=o.al?[{t1:rot,t2:rot+arc,lab:o.al,unk:o.au,n1:'A',n2:'B'}]:[];
    return circFig({on,marks,segs,arcs})};
  if(mode==='a2i'||mode==='i2a'){const x=ri(level===1?2:1,8)*10+(level>1?ri(0,1)*5:0),arc=2*x;
    return angQ(mode==='a2i'?x:arc,Object.assign(T0,{prompt:mode==='a2i'?`Na figura, o arco AB mede ${arc}°. Qual é a amplitude do ângulo inscrito APB?`:`Na figura, o ângulo inscrito APB mede ${x}°. Qual é a amplitude do arco AB?`,
      figure:mode==='a2i'?build(arc,x,{pl:'?',pu:1,al:arc+'°'}):build(arc,x,{pl:x+'°',al:'?',au:1}),
      wrongs:mode==='a2i'?[arc,arc*2,180-x,90-x,x+10]:[x,x/2,180-arc,x*4,360-arc],
      steps:[{t:'A amplitude de um ângulo inscrito é metade da do arco compreendido entre os seus lados',m:['\\angle APB=\\frac{\\widehat{AB}}{2}'],text:'Equivalente: o arco mede o dobro do ângulo inscrito.'},mode==='a2i'?{t:'Substituir',m:[`\\angle APB=\\frac{${arc}^\\circ}{2}=${x}^\\circ`]}:{t:'Substituir',m:[`\\widehat{AB}=2\\times${x}^\\circ=${arc}^\\circ`]}],helps:['Inscrito = arco ÷ 2.'],tfMake:t=>mode==='a2i'?`O ângulo APB mede ${t}.`:`O arco AB mede ${t}.`,meta:{kind:'insc-'+mode,arc,x,ans:mode==='a2i'?'mark':'arc'}}))}
  if(mode==='c2i'||mode==='i2c'){const x=ri(2,8)*10+ri(0,1)*5,arc=2*x;if(arc>170)return qInsc(level);
    return angQ(mode==='c2i'?x:arc,Object.assign(T0,{prompt:mode==='c2i'?`Na figura, O é o centro da circunferência e o ângulo ao centro AOB mede ${arc}°. Qual é a amplitude do ângulo inscrito APB, que compreende o mesmo arco?`:`Na figura, O é o centro da circunferência e o ângulo inscrito APB mede ${x}°. Qual é a amplitude do ângulo ao centro AOB?`,
      figure:mode==='c2i'?build(arc,x,{pl:'?',pu:1,cen:1,cl:arc+'°'}):build(arc,x,{pl:x+'°',cen:1,cl:'?',cu:1}),
      wrongs:mode==='c2i'?[arc,arc*2,180-arc,90-x>0?90-x:x+15,x+10]:[x,x/2,180-x,x*4,arc+10],
      steps:[{t:'Ângulo ao centro e ângulo inscrito compreendem o mesmo arco AB',m:['\\angle AOB=\\widehat{AB}','\\angle APB=\\frac{\\widehat{AB}}{2}']},{t:'Logo, o ângulo ao centro é o dobro do inscrito',m:mode==='c2i'?[`\\angle APB=\\frac{${arc}^\\circ}{2}=${x}^\\circ`]:[`\\angle AOB=2\\times${x}^\\circ=${arc}^\\circ`]}],helps:['Central = 2 × inscrito.'],tfMake:t=>mode==='c2i'?`O ângulo inscrito mede ${t}.`:`O ângulo ao centro mede ${t}.`,meta:{kind:'insc-'+mode,arc,x,ans:'mark'}}))}
  if(mode==='bigarc'){const x=ri(10,15)*10/ 1+ (ri(0,1)*5),arc=2*x;if(arc>=320||arc<=190)return qInsc(level);
    return angQ(arc,Object.assign(T0,{prompt:`Na figura, o ângulo inscrito APB mede ${x}°. Qual é a amplitude do arco AB que não contém o ponto P?`,figure:build(arc,x,{pl:x+'°',al:'?',au:1}),wrongs:[x,360-arc,360-x,x/2,180-x+90],
      steps:[{t:'O arco compreendido entre os lados do ângulo inscrito mede o dobro do ângulo',m:[`\\widehat{AB}=2\\times${x}^\\circ=${arc}^\\circ`],text:'O ângulo inscrito é obtuso, por isso o arco é maior do que uma semicircunferência.'}],helps:['O arco é o dobro do ângulo inscrito, mesmo que passe dos 180°.'],tfMake:t=>`O arco AB mede ${t}.`,meta:{kind:'insc-big',arc,x,ans:'arc'}}))}
  /* same: dois ângulos inscritos no mesmo arco */
  const x=ri(2,8)*10+ri(0,1)*5,arc=2*x,Pa=rot+arc+ri(25,60),Qa=Pa+ri(40,Math.max(41,rot+335-Pa));if(Qa>rot+360-20)return qInsc(level);
  return angQ(x,Object.assign(T0,{prompt:`Na figura, A, B, P e Q são pontos da circunferência e o ângulo APB mede ${x}°. Qual é a amplitude do ângulo AQB?`,
    figure:circFig({on:{A:rot,B:rot+arc,P:Pa,Q:Qa},marks:[{vn:'P',n1:'A',n2:'B',v:x,lab:x+'°'},{vn:'Q',n1:'A',n2:'B',v:x,lab:'?',unk:1}],segs:[['P','A'],['P','B'],['Q','A'],['Q','B']],O:false}),wrongs:[2*x,x/2,180-x,90-x>0?90-x:x+10,x+10],
    steps:[{t:'Os dois ângulos inscritos compreendem o mesmo arco AB',m:['\\angle APB=\\frac{\\widehat{AB}}{2}=\\angle AQB']},{t:'Ângulos inscritos no mesmo arco são iguais',m:[`\\angle AQB=${x}^\\circ`]}],helps:['Têm o mesmo arco, logo a mesma amplitude.'],tfMake:t=>`O ângulo AQB mede ${t}.`,meta:{kind:'insc-same',x,ans:'mark'}}))}
/* ───── semicircunferência ───── */
const SEMI=[[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[12,16,20],[7,24,25],[15,20,25],[20,21,29],[9,40,41]];
function qSemi(level){const rot=rotR(),T0=T('angles','semi','Ângulo inscrito na semicircunferência',level),mode=level===1?pick(['rec','ang']):level===2?pick(['ang','len']):pick(['len','len2','ang']);
  const fig=(alpha,o)=>{const P=rot+2*alpha;return circFig({on:{A:rot+180,B:rot,P},segs:o.segs,marks:o.marks})};
  if(mode==='rec'){const al=ri(2,8)*5;return angQ(90,Object.assign(T0,{prompt:'Na figura, [AB] é um diâmetro da circunferência e P é um ponto da circunferência distinto de A e de B. Qual é a amplitude do ângulo APB?',figure:fig(al*1+10,{segs:[['A','B'],['A','P'],['P','B']],marks:[{vn:'P',n1:'A',n2:'B',v:90,lab:'?',unk:1}]}),wrongs:[180,45,60,120,360-90*2+90*0+30],
    steps:[{t:'O ângulo APB é um ângulo inscrito que compreende uma semicircunferência (arco de 180°)',m:['\\widehat{AB}=180^\\circ']},{t:'Ângulo inscrito = metade do arco',m:['\\angle APB=\\frac{180^\\circ}{2}=90^\\circ']}],helps:['Um diâmetro divide a circunferência em dois arcos de 180°.'],tfMake:t=>`O ângulo APB mede ${t}.`,meta:{kind:'semi-rec',ans:'mark'}}))}
  if(mode==='ang'){const al=ri(2,8)*5+ri(0,1)*10+10,be=90-al;if(al>=80)return qSemi(level);
    return angQ(be,Object.assign(T0,{prompt:`Na figura, [AB] é um diâmetro da circunferência e o ângulo PAB mede ${al}°. Qual é a amplitude do ângulo PBA?`,figure:fig(al,{segs:[['A','B'],['A','P'],['P','B']],marks:[{vn:'P',n1:'A',n2:'B',v:90,right:1},{vn:'A',n1:'B',n2:'P',v:al,lab:al+'°'},{vn:'B',n1:'A',n2:'P',v:be,lab:'?',unk:1}]}),wrongs:[90-be,180-al,al,90+al,180-al-be+al],
      steps:[{t:'O triângulo [ABP] é retângulo em P (ângulo inscrito na semicircunferência)',m:['\\angle APB=90^\\circ']},{t:'A soma dos ângulos internos de um triângulo é 180°',m:[`\\angle PBA=180^\\circ-90^\\circ-${al}^\\circ=${be}^\\circ`]}],helps:['Primeiro descobre quanto mede o ângulo em P.'],tfMake:t=>`O ângulo PBA mede ${t}.`,meta:{kind:'semi-ang',al,be,ans:'mark'}}))}
  const [p,q,d]=pick(level===2?SEMI.slice(0,6):SEMI),u=pick(['cm','cm','m']),al=Math.atan2(q,p)*180/Math.PI,swap=Math.random()<.5,known=swap?q:p,ask=swap?p:q;
  const useR=mode==='len2'&&d%2===0,dl=useR?'r = '+fmt(d/2)+' '+u:null;
  const segs=useR?[['A','B'],['O','B','given',dl,-1,.5],['A','P','given',known+' '+u,-1],['P','B','unk','?',1]]:[['A','B','given',d+' '+u,1,.2],['A','P','given',known+' '+u,-1],['P','B','unk','?',1]];
  if(swap){/* conhecido é PB: troca papéis visuais */segs[useR?2:1]=['P','B','given',known+' '+u,1];segs[useR?3:2]=['A','P','unk','?',-1]}
  const hyp=useR?`O raio da circunferência é ${fmt(d/2)} ${u}, logo o diâmetro mede ${d} ${u}.`:'';
  return lenQ(ask,u,Object.assign(T0,{prompt:`Na figura, [AB] é um diâmetro da circunferência${useR?' de raio '+fmt(d/2)+' '+u:' ('+d+' '+u+')'} e P pertence à circunferência. Sabendo que ${swap?'PB':'AP'} = ${known} ${u}, determina ${swap?'AP':'PB'}.`,
    figure:fig(al,{segs,marks:[{vn:'P',n1:'A',n2:'B',v:90,right:1}]}),wrongs:[d-known,d+known,Math.sqrt(d*d+known*known),(d+known)/2,known+ ask-1,ask+1],step:1,
    steps:[...(useR?[{t:'O diâmetro é o dobro do raio',m:[`d=2\\times${fmtTex(d/2)}=${d}`]}]:[]),{t:'O triângulo [ABP] é retângulo em P e [AB] é a hipotenusa',m:['\\angle APB=90^\\circ']},{t:'Teorema de Pitágoras',m:[`${swap?'AP':'PB'}^2=${d}^2-${known}^2=${d*d-known*known}`,`${swap?'AP':'PB'}=${ask}`]}],helps:['O diâmetro é a hipotenusa do triângulo retângulo.'],tfMake:t=>`${swap?'AP':'PB'} mede ${t}.`,meta:{kind:'semi-len',d,known,ask,swap,useR}}))}
/* ───── tangente ───── */
const TT=[[3,4,5],[4,3,5],[6,8,10],[8,6,10],[12,5,13],[15,8,17],[24,7,25],[20,21,29],[21,20,29],[9,12,15],[12,16,20]];
function tanFig(th,o){/* th = ∠TOP em graus; P a distância R/cos(th) */
  const phi=pick([0,180,20,160,-20,200]),s=Math.random()<.5?1:-1,Rp=CR/Math.cos(th*D2R),P=[CX+Rp*Math.cos(phi*D2R),CY-Rp*Math.sin(phi*D2R)];
  return circFig({on:{T:phi+s*th},free:{P},segs:o.segs,marks:o.marks,tanLine:o.tanLine?'T':null,label:'Tangente à circunferência'})}
function qTang(level){const T0=T('angles','tang','Tangente e raio',level),mode=level===1?pick(['p2o','o2p']):level===2?pick(['len','len','p2o','rad']):pick(['two','two','len','rad','twoR']);
  const segsT=(lr,lt,lo)=>[['O','T',lr?'given':'',lr||'',1],['T','P',lt==='?'?'unk':lt?'given':'',lt||'',-1],['O','P',lo==='?'?'unk':lo?'given':'',lo||'',1]];
  if(mode==='p2o'||mode==='o2p'){const th=ri(2,5)*10+ri(0,1)*5,ph=90-th,sw=Math.random()<.5,unkP=mode==='o2p';
    const mT=(v,l,u)=>({vn:'O',n1:'T',n2:'P',v,lab:l,unk:u}),mP=(v,l,u)=>({vn:'P',n1:'T',n2:'O',v,lab:l,unk:u});
    return angQ(unkP?ph:th,Object.assign(T0,{prompt:unkP?`Na figura, a reta PT é tangente à circunferência de centro O no ponto T e o ângulo TOP mede ${th}°. Qual é a amplitude do ângulo TPO?`:`Na figura, a reta PT é tangente à circunferência de centro O no ponto T e o ângulo TPO mede ${ph}°. Qual é a amplitude do ângulo TOP?`,
      figure:tanFig(th,{tanLine:1,segs:[['O','T'],['T','P'],['O','P']],marks:[{vn:'T',n1:'O',n2:'P',v:90,right:1},unkP?mT(th,th+'°'):mT(th,'?',1),unkP?mP(ph,'?',1):mP(ph,ph+'°')]}),
      wrongs:[90-(unkP?ph:th)+0,180-(unkP?th:ph)-90+10,180-(unkP?th:ph),th+ph,(unkP?th:ph)*2],
      steps:[{t:'A tangente é perpendicular ao raio no ponto de tangência',m:['\\angle OTP=90^\\circ']},{t:'O triângulo [OTP] é retângulo em T: os ângulos agudos somam 90°',m:[`\\angle ${unkP?'TPO':'TOP'}=90^\\circ-${unkP?th:ph}^\\circ=${unkP?ph:th}^\\circ`]}],helps:['Tangente ⟂ raio: o triângulo OTP é retângulo.'],tfMake:t=>`O ângulo ${unkP?'TPO':'TOP'} mede ${t}.`,meta:{kind:'tang-ang',th,ph,unkP,ans:'mark'}}))}
  if(mode==='len'||mode==='rad'){const [r,pt,op]=pick(level===2?TT.slice(0,6):TT),u=pick(['cm','cm','m']),th=Math.acos(r/op)*180/Math.PI;
    const ask=mode==='rad'?'r':pick(['pt','op','pt']);
    if(ask==='op'){return lenQ(op,u,Object.assign(T0,{prompt:`Na figura, PT é tangente à circunferência de centro O em T. O raio mede ${r} ${u} e PT = ${pt} ${u}. Determina OP.`,figure:tanFig(th,{tanLine:1,segs:segsT(r+' '+u,pt+' '+u,'?'),marks:[{vn:'T',n1:'O',n2:'P',v:90,right:1}]}),wrongs:[r+pt,Math.sqrt(Math.abs(pt*pt-r*r)),pt-r,r*pt,op+1,(r+pt)/2],step:1,
      steps:[{t:'A tangente é perpendicular ao raio em T: [OTP] é retângulo e [OP] é a hipotenusa',m:['\\angle OTP=90^\\circ']},{t:'Teorema de Pitágoras',m:[`OP^2=${r}^2+${pt}^2=${r*r+pt*pt}`,`OP=${op}`]}],helps:['Triângulo retângulo com hipotenusa OP.'],tfMake:t=>`OP mede ${t}.`,meta:{kind:'tang-len',r,pt,op,ask}}))}
    if(ask==='pt'){return lenQ(pt,u,Object.assign(T0,{prompt:`Na figura, PT é tangente à circunferência de centro O em T. O raio mede ${r} ${u} e OP = ${op} ${u}. Determina PT.`,figure:tanFig(th,{tanLine:1,segs:segsT(r+' '+u,'?',op+' '+u),marks:[{vn:'T',n1:'O',n2:'P',v:90,right:1}]}),wrongs:[op-r,op+r,Math.sqrt(op*op+r*r),r+op,pt+1,(op+r)/2],step:1,
      steps:[{t:'[OTP] é retângulo em T (tangente ⟂ raio) e [OP] é a hipotenusa',m:['\\angle OTP=90^\\circ']},{t:'Teorema de Pitágoras',m:[`PT^2=${op}^2-${r}^2=${op*op-r*r}`,`PT=${pt}`]}],helps:['Usa o teorema de Pitágoras.'],tfMake:t=>`PT mede ${t}.`,meta:{kind:'tang-len',r,pt,op,ask}}))}
    return lenQ(r,u,Object.assign(T0,{prompt:`Na figura, PT é tangente à circunferência de centro O em T. Sabe-se que PT = ${pt} ${u} e OP = ${op} ${u}. Determina o raio da circunferência.`,figure:tanFig(th,{tanLine:1,segs:segsT('?',pt+' '+u,op+' '+u).map((x,i)=>i===0?['O','T','unk','r = ?',1]:x),marks:[{vn:'T',n1:'O',n2:'P',v:90,right:1}]}),wrongs:[op-pt,op+pt,Math.sqrt(op*op+pt*pt),pt-1,r+1],step:1,
      steps:[{t:'[OTP] é retângulo em T; o raio OT é um cateto',m:['\\angle OTP=90^\\circ']},{t:'Teorema de Pitágoras',m:[`OT^2=${op}^2-${pt}^2=${op*op-pt*pt}`,`r=${r}`]}],helps:['O raio é um cateto.'],tfMake:t=>`O raio mede ${t}.`,meta:{kind:'tang-len',r,pt,op,ask:'r'}}))}
  /* duas tangentes: quadrilátero OTPS */
  const x=ri(4,12)*10,th=x/2,phi=pick([0,180]),Rp=CR/Math.cos(th*D2R),P=[CX+Rp*Math.cos(phi*D2R),CY-Rp*Math.sin(phi*D2R)],yy=180-x,askP=mode==='twoR'||Math.random()<.5;
  const base={on:{T:phi+th,S:phi-th},free:{P},segs:[['O','T'],['T','P'],['P','S'],['S','O']],label:'Duas tangentes'};
  const rt=[{vn:'T',n1:'O',n2:'P',v:90,right:1},{vn:'S',n1:'O',n2:'P',v:90,right:1}];
  if(askP||mode==='two'){return angQ(yy,Object.assign(T0,{prompt:`Na figura, PT e PS são tangentes à circunferência de centro O, nos pontos T e S. O ângulo TOS mede ${x}°. Qual é a amplitude do ângulo TPS?`,figure:circFig(Object.assign({},base,{marks:[...rt,{vn:'O',n1:'T',n2:'S',v:x,lab:x+'°'},{vn:'P',n1:'T',n2:'S',v:yy,lab:'?',unk:1}]})),wrongs:[x,90-th,180-th,360-x,yy-10],
    steps:[{t:'As tangentes são perpendiculares aos raios nos pontos de tangência',m:['\\angle OTP=\\angle OSP=90^\\circ']},{t:'A soma dos ângulos internos de um quadrilátero é 360°',m:[`\\angle TPS=360^\\circ-90^\\circ-90^\\circ-${x}^\\circ=${yy}^\\circ`]}],helps:['O quadrilátero [OTPS] tem dois ângulos retos.'],tfMake:t=>`O ângulo TPS mede ${t}.`,meta:{kind:'tang-two',x,yy,ans:'mark'}}))}
  return angQ(x,Object.assign(T0,{prompt:`Na figura, PT e PS são tangentes à circunferência de centro O, nos pontos T e S. O ângulo TPS mede ${yy}°. Qual é a amplitude do ângulo TOS?`,figure:circFig(Object.assign({},base,{marks:[...rt,{vn:'O',n1:'T',n2:'S',v:x,lab:'?',unk:1},{vn:'P',n1:'T',n2:'S',v:yy,lab:yy+'°'}]})),wrongs:[yy,90-yy/2>0?90-yy/2:20,360-yy,x/2,x+10],
    steps:[{t:'As tangentes são perpendiculares aos raios nos pontos de tangência',m:['\\angle OTP=\\angle OSP=90^\\circ']},{t:'A soma dos ângulos internos de um quadrilátero é 360°',m:[`\\angle TOS=360^\\circ-90^\\circ-90^\\circ-${yy}^\\circ=${x}^\\circ`]}],helps:['Quadrilátero com dois ângulos retos.'],tfMake:t=>`O ângulo TOS mede ${t}.`,meta:{kind:'tang-two',x,yy,ans:'mark'}}))}
/* ───── corda ───── */
const CHT=[[5,3,4],[5,4,3],[10,6,8],[10,8,6],[13,5,12],[13,12,5],[15,9,12],[17,8,15],[25,7,24],[25,24,7],[26,10,24],[20,12,16]];
function chordFig(r,d,half,labs){const s=CR/r,phi=pick([90,270,0,180,45,135]),M=[CX+d*s*Math.cos(phi*D2R),CY-d*s*Math.sin(phi*D2R)],ux=-Math.sin(phi*D2R),uy=-Math.cos(phi*D2R);
  const A=[M[0]-half*s*ux,M[1]-half*s*uy],B=[M[0]+half*s*ux,M[1]+half*s*uy];
  return circFig({free:{A,B,M},segs:labs.segs,marks:[{vn:'M',n1:'O',n2:'B',v:90,right:1}],label:'Corda'})}
function qChord(level){const T0=T('angles','chord','Corda e ângulo ao centro',level),mode=level===1?pick(['iso','eq60','eq60b']):level===2?pick(['len','iso','equal','eq60b','dist']):pick(['len','dist','rad','equal']);const rot=rotR();
  const u=pick(['cm','cm','m']);
  if(mode==='iso'){const x=ri(3,15)*10,b=(180-x)/2;return angQ(b,Object.assign(T0,{prompt:`Na figura, O é o centro da circunferência e o ângulo AOB mede ${x}°. Qual é a amplitude do ângulo OAB?`,figure:circFig({on:{A:rot,B:rot+x},segs:[['O','A'],['O','B'],['A','B']],marks:[{vn:'O',n1:'A',n2:'B',v:x,lab:x+'°'},{vn:'A',n1:'B',n2:'O',v:b,lab:'?',unk:1,r:22}]}),wrongs:[x/2,180-x,90-x/2+0.0001>0?x:x,x+b,2*b-x>0?2*b-x:b+10],step:5,
    steps:[{t:'[OA] e [OB] são raios: o triângulo [OAB] é isósceles',m:['\\overline{OA}=\\overline{OB}']},{t:'Os ângulos da base são iguais e a soma dos ângulos internos é 180°',m:[`\\angle OAB=\\frac{180^\\circ-${x}^\\circ}{2}=${b}^\\circ`]}],helps:['Os ângulos da base de um triângulo isósceles são iguais.'],tfMake:t=>`O ângulo OAB mede ${t}.`,meta:{kind:'chord-iso',x,b,ans:'mark'}}))}
  if(mode==='eq60'||mode==='eq60b'){const r=ri(2,12);
    if(mode==='eq60')return lenQ(r,u,Object.assign(T0,{prompt:`Na figura, O é o centro da circunferência de raio ${r} ${u} e o ângulo AOB mede 60°. Qual é o comprimento da corda [AB]?`,figure:circFig({on:{A:rot,B:rot+60},segs:[['O','A','given',r+' '+u,1],['O','B','given',r+' '+u,-1],['A','B','unk','?',1]],marks:[{vn:'O',n1:'A',n2:'B',v:60,lab:'60°',r:24}]}),wrongs:[2*r,r/2,r*2/3+0,r+1,r*Math.sqrt(2)],step:1,
      steps:[{t:'O triângulo [OAB] é isósceles (OA = OB = r) com ângulo no vértice de 60°',m:[`\\angle OAB=\\angle OBA=\\frac{180^\\circ-60^\\circ}{2}=60^\\circ`]},{t:'Os três ângulos medem 60°: o triângulo é equilátero',m:[`AB=OA=${r}\\ \\text{${u}}`]}],helps:['Calcula os outros dois ângulos do triângulo.'],tfMake:t=>`A corda AB mede ${t}.`,meta:{kind:'chord-60',r,ans:'len'}}));
    return angQ(60,Object.assign(T0,{prompt:`Na figura, O é o centro da circunferência de raio ${r} ${u} e a corda [AB] mede também ${r} ${u}. Qual é a amplitude do ângulo ao centro AOB?`,figure:circFig({on:{A:rot,B:rot+60},segs:[['O','A','given',r+' '+u,1],['O','B','given',r+' '+u,-1],['A','B','given',r+' '+u,1]],marks:[{vn:'O',n1:'A',n2:'B',v:60,lab:'?',unk:1,r:24}]}),wrongs:[30,90,120,45,180],
      steps:[{t:'OA = OB = AB = r: o triângulo [OAB] é equilátero',m:[`OA=OB=AB=${r}`]},{t:'Num triângulo equilátero todos os ângulos medem 60°',m:['\\angle AOB=60^\\circ']}],helps:['Três lados iguais: triângulo equilátero.'],tfMake:t=>`O ângulo AOB mede ${t}.`,meta:{kind:'chord-60b',r,ans:'mark'}}))}
  if(mode==='equal'){const a=ri(3,14)*10,t2=rot+a+ri(30,360-a-60-30>40?150:60);const C=t2,Dd=t2+a;if(Dd>rot+330)return qChord(level);
    return angQ(a,Object.assign(T0,{prompt:`Na figura, as cordas [AB] e [CD] têm o mesmo comprimento e o arco AB mede ${a}°. Qual é a amplitude do arco CD?`,figure:circFig({on:{A:rot,B:rot+a,C,D:Dd},segs:[['A','B'],['C','D']],arcs:[{t1:rot,t2:rot+a,lab:a+'°',n1:'A',n2:'B'},{t1:C,t2:Dd,lab:'?',unk:1,n1:'C',n2:'D'}]}),wrongs:[a*2,a/2,180-a,360-a,a+10],
      steps:[{t:'Numa circunferência, cordas iguais correspondem a arcos iguais (e a ângulos ao centro iguais)',m:[`AB=CD\\Rightarrow\\widehat{CD}=\\widehat{AB}=${a}^\\circ`]}],helps:['Cordas iguais ↔ arcos iguais.'],tfMake:t=>`O arco CD mede ${t}.`,meta:{kind:'chord-equal',a,ans:'arc'}}))}
  const [r0,d0,h0]=pick(level===2?CHT.slice(0,6):CHT),k=level===3&&Math.random()<.3?0.5:1,r=r0*k,d=d0*k,half=h0*k,A=2*half,fx=chordFig;
  const mkS=(rl,dl,al)=>[['O','A',rl==='?'?'unk':'given',rl==='?'?'r = ?':'r = '+fmt(rl)+' '+u,1],['O','M',dl==='?'?'unk':'given',dl==='?'?'?':fmt(dl)+' '+u,1],['A','B',al==='?'?'unk':'given',al==='?'?'?':fmt(al)+' '+u,-1]];
  const stM=m=>m;
  if(mode==='len')return lenQ(A,u,Object.assign(T0,{prompt:`Na figura, O é o centro da circunferência de raio ${fmt(r)} ${u} e M é o ponto médio da corda [AB]. Sabendo que OM = ${fmt(d)} ${u}, determina o comprimento da corda [AB].`,figure:fx(r,d,half,{segs:mkS(r,d,'?')}),wrongs:[half,2*r,2*d,r+d,Math.sqrt(r*r+d*d)*2],step:1,
    steps:[{t:'O raio que passa no ponto médio de uma corda é perpendicular a ela: [OMA] é retângulo em M',m:['\\angle OMA=90^\\circ']},{t:'Pitágoras para calcular AM',m:[`AM^2=${fmtTex(r)}^2-${fmtTex(d)}^2=${fmtTex(r*r-d*d)}`,`AM=${fmtTex(half)}`]},{t:'M é ponto médio: AB = 2 × AM',m:[`AB=2\\times${fmtTex(half)}=${fmtTex(A)}`]}],helps:['Usa o triângulo [OMA], retângulo em M.'],tfMake:t=>`A corda AB mede ${t}.`,meta:{kind:'chord-len',r,d,half,ask:'ab'}}));
  if(mode==='dist')return lenQ(d,u,Object.assign(T0,{prompt:`Na figura, O é o centro da circunferência de raio ${fmt(r)} ${u} e M é o ponto médio da corda [AB], de comprimento ${fmt(A)} ${u}. Qual é a distância do centro à corda, OM?`,figure:fx(r,d,half,{segs:mkS(r,'?',A)}),wrongs:[half,r-half,r+half,Math.sqrt(r*r+half*half),d+1],step:1,
    steps:[{t:'M é o ponto médio da corda',m:[`AM=\\frac{${fmtTex(A)}}{2}=${fmtTex(half)}`]},{t:'[OMA] é retângulo em M: Pitágoras',m:[`OM^2=${fmtTex(r)}^2-${fmtTex(half)}^2=${fmtTex(r*r-half*half)}`,`OM=${fmtTex(d)}`]}],helps:['O raio perpendicular à corda passa no seu ponto médio.'],tfMake:t=>`A distância OM é ${t}.`,meta:{kind:'chord-len',r,d,half,ask:'om'}}));
  return lenQ(r,u,Object.assign(T0,{prompt:`Na figura, O é o centro da circunferência e M é o ponto médio da corda [AB], de comprimento ${fmt(A)} ${u}. Sabendo que OM = ${fmt(d)} ${u}, determina o raio da circunferência.`,figure:fx(r,d,half,{segs:mkS('?',d,A)}),wrongs:[half+d,Math.abs(half-d),A+d,Math.sqrt(Math.abs(d*d-half*half)),r+1],step:1,
    steps:[{t:'M é o ponto médio da corda',m:[`AM=\\frac{${fmtTex(A)}}{2}=${fmtTex(half)}`]},{t:'[OMA] é retângulo em M; o raio é a hipotenusa',m:[`r^2=${fmtTex(half)}^2+${fmtTex(d)}^2=${fmtTex(r*r)}`,`r=${fmtTex(r)}`]}],helps:['O raio é a hipotenusa do triângulo [OMA].'],tfMake:t=>`O raio mede ${t}.`,meta:{kind:'chord-len',r,d,half,ask:'r'}}))}
/* ───── triângulo inscrito ───── */
function qTri(level){const T0=T('angles','tri','Triângulo inscrito',level),rot=rotR(),mode=level===1?pick(['arcs2ang','angs2arc']):level===2?pick(['arcs2ang','angs2arc','ratio']):pick(['ratio','angs2arc','ratio']);
  const mkFig=(ab,bc,ca,marks,arcs)=>circFig({on:{A:rot,B:rot+ab,C:rot+ab+bc},poly:['A','B','C'],marks,arcs,O:false});
  const arcSet=()=>{for(;;){const ab=ri(5,20)*10,bc=ri(5,20)*10,ca=360-ab-bc;if(ca>=50&&ca<=200&&ab+bc<=310)return[ab,bc,ca]}};
  if(mode==='ratio'){const k=pick([2,3,4]),sets=[[2,3,4],[1,2,3],[3,4,5],[1,1,2],[2,2,5],[1,3,5],[3,3,4],[1,2,2],[2,5,5],[4,5,6]].filter(r=>360%(r[0]+r[1]+r[2])===0);const [p,q,r]=pick(sets.filter(x=>x[0]+x[1]+x[2]!==0)),m=360/(p+q+r),arcs=[p*m,q*m,r*m];if(arcs.some(a=>a>=180||a<40))return qTri(level);
    const which=pick(['A','B','C']),ang={A:arcs[1]/2,B:arcs[2]/2,C:arcs[0]/2}; /* AB=p, BC=q, CA=r */
    const opp={A:'BC',B:'CA',C:'AB'};
    return angQ(ang[which],Object.assign(T0,{prompt:`O triângulo [ABC] está inscrito numa circunferência e os arcos AB, BC e CA (que não contêm o terceiro vértice) estão na razão ${p} : ${q} : ${r}. Qual é a amplitude do ângulo em ${which}?`,figure:mkFig(arcs[0],arcs[1],arcs[2],[{vn:which,n1:{A:'B',B:'C',C:'A'}[which],n2:{A:'C',B:'A',C:'B'}[which],v:ang[which],lab:'?',unk:1}]),wrongs:[ang[which]*2,ang[which]/2,arcs[0],arcs[1],arcs[2],180-ang[which]].filter(x=>x!==ang[which]),
      steps:[{t:'Os três arcos somam 360°; dividir na razão dada',m:[`${p}k+${q}k+${r}k=360^\\circ\\Rightarrow k=${m}^\\circ`]},{t:'Arcos',m:[`\\widehat{AB}=${arcs[0]}^\\circ,\\ \\widehat{BC}=${arcs[1]}^\\circ,\\ \\widehat{CA}=${arcs[2]}^\\circ`]},{t:`O ângulo em ${which} é inscrito e compreende o arco ${opp[which]}`,m:[`\\angle ${which}=\\frac{${arcs[{A:1,B:2,C:0}[which]]}^\\circ}{2}=${ang[which]}^\\circ`]}],helps:['Ângulo inscrito = arco ÷ 2.'],tfMake:t=>`O ângulo em ${which} mede ${t}.`,meta:{kind:'tri-ratio',arcs,which,ans:'mark'}}))}
  if(mode==='arcs2ang'){const [ab,bc,ca]=arcSet(),which=pick(['A','B','C']),idx={A:bc,B:ca,C:ab},v=idx[which]/2,opp={A:'BC',B:'CA',C:'AB'};
    const given=[['AB',ab],['BC',bc],['CA',ca]].filter(x=>x[0]!==opp[which]),arcsFig=[{t1:rot,t2:rot+ab,lab:ab+'°',n1:'A',n2:'B'},{t1:rot+ab,t2:rot+ab+bc,lab:bc+'°',n1:'B',n2:'C'},{t1:rot+ab+bc,t2:rot+360,lab:ca+'°',n1:'C',n2:'A'}].filter((a,i)=>[ 'AB','BC','CA'][i]!==opp[which]);
    return angQ(v,Object.assign(T0,{prompt:`O triângulo [ABC] está inscrito numa circunferência. Sabe-se que ${given.map(g=>'o arco '+g[0]+' mede '+g[1]+'°').join(' e ')}. Qual é a amplitude do ângulo em ${which}?`,figure:mkFig(ab,bc,ca,[{vn:which,n1:{A:'B',B:'C',C:'A'}[which],n2:{A:'C',B:'A',C:'B'}[which],v,lab:'?',unk:1}],arcsFig),wrongs:[idx[which],v*2,180-v,given[0][1]/2,given[1][1]/2],
      steps:[{t:`O ângulo em ${which} compreende o arco ${opp[which]}, que é o que falta para 360°`,m:[`\\widehat{${opp[which]}}=360^\\circ-${given[0][1]}^\\circ-${given[1][1]}^\\circ=${idx[which]}^\\circ`]},{t:'Ângulo inscrito = metade do arco',m:[`\\angle ${which}=\\frac{${idx[which]}^\\circ}{2}=${v}^\\circ`]}],helps:['Os três arcos somam 360°.'],tfMake:t=>`O ângulo em ${which} mede ${t}.`,meta:{kind:'tri-arcs',ab,bc,ca,which,ans:'mark'}}))}
  /* angs2arc: ângulos A e B dados; arco AB */
  const [ab,bc,ca]=arcSet(),A=bc/2,B=ca/2,C=ab/2;
  return angQ(ab,Object.assign(T0,{prompt:`O triângulo [ABC] está inscrito numa circunferência. Os ângulos em A e em B medem ${A}° e ${B}°, respetivamente. Qual é a amplitude do arco AB que não contém C?`,figure:mkFig(ab,bc,ca,[{vn:'A',n1:'B',n2:'C',v:A,lab:A+'°'},{vn:'B',n1:'C',n2:'A',v:B,lab:B+'°'}],[{t1:rot,t2:rot+ab,lab:'?',unk:1,n1:'A',n2:'B'}]),wrongs:[C,2*A+2*B,A+B,360-2*A-2*B+0.0001>0?2*(A+B):ab+10,ab/2+20],
    steps:[{t:'A soma dos ângulos internos do triângulo é 180°',m:[`\\angle C=180^\\circ-${A}^\\circ-${B}^\\circ=${C}^\\circ`]},{t:'O ângulo C é inscrito e compreende o arco AB: o arco é o dobro',m:[`\\widehat{AB}=2\\times${C}^\\circ=${ab}^\\circ`]}],helps:['Primeiro descobre o ângulo em C.'],tfMake:t=>`O arco AB mede ${t}.`,meta:{kind:'tri-angs',A,B,C,ab,ans:'arc'}}))}
/* ───── quadriláteros inscritos ───── */
const QN=['A','B','C','D'];
function quadSet(){for(;;){const a=ri(5,14)*10,b=ri(5,14)*10,c=ri(5,14)*10,d=360-a-b-c;if(d>=50&&d<=140)return[a,b,c,d]}}
function quadFig(rot,arcs,marks,hl){const [a,b,c]=arcs;return circFig({on:{A:rot,B:rot+a,C:rot+a+b,D:rot+a+b+c},poly:['A','B','C','D'],marks,arcs:hl||[],O:false,label:'Quadrilátero inscrito'})}
function qQuad(level){const T0=T('polys','quad','Quadriláteros inscritos',level),rot=rotR(),mode=level===1?pick(['opp','opp','two']):level===2?pick(['opp','two','arcs']):pick(['alg','alg','arcs','two']);
  const arcs=quadSet(),[a,b,c,d]=arcs,ang={A:(b+c)/2,B:(c+d)/2,C:(d+a)/2,D:(a+b)/2},nb={A:['D','B'],B:['A','C'],C:['B','D'],D:['C','A']};
  const M=(V,lab,unk)=>({vn:V,n1:nb[V][0],n2:nb[V][1],v:ang[V],lab,unk});
  if(mode==='opp'){const V=pick(QN),O=QN[(QN.indexOf(V)+2)%4];
    return angQ(ang[O],Object.assign(T0,{prompt:`O quadrilátero [ABCD] está inscrito numa circunferência e o ângulo em ${V} mede ${ang[V]}°. Qual é a amplitude do ângulo em ${O}?`,figure:quadFig(rot,arcs,[M(V,ang[V]+'°'),M(O,'?',1)]),wrongs:[ang[V],360-ang[V],90,180-ang[V]/2,ang[V]/2],
      steps:[{t:'Num quadrilátero inscrito, os ângulos opostos são suplementares (somam 180°)',m:[`\\angle ${V}+\\angle ${O}=180^\\circ`],text:'Cada um é um ângulo inscrito; compreendem arcos que juntos dão 360°.'},{t:'Calcular',m:[`\\angle ${O}=180^\\circ-${ang[V]}^\\circ=${ang[O]}^\\circ`]}],helps:['Ângulos opostos: soma 180°.'],tfMake:t=>`O ângulo em ${O} mede ${t}.`,meta:{kind:'quad-opp',V,O,ans:'mark'}}))}
  if(mode==='two'){const V=pick(['A','B']),O1=QN[(QN.indexOf(V)+2)%4],W1=V==='A'?'B':'A',W2=QN[(QN.indexOf(W1)+2)%4],ask=pick([O1,W2]),other=ask===O1?V:W1;
    return angQ(ang[ask],Object.assign(T0,{prompt:`O quadrilátero [ABCD] está inscrito numa circunferência. Sabe-se que ∠${V} = ${ang[V]}° e ∠${W1} = ${ang[W1]}°. Determina a amplitude do ângulo em ${ask}.`,figure:quadFig(rot,arcs,[M(V,ang[V]+'°'),M(W1,ang[W1]+'°'),M(ask,'?',1)]),wrongs:[ang[other],360-ang[other],90,ang[other]/2,180-ang[V]+10],
      steps:[{t:`O ângulo em ${ask} é oposto ao ângulo em ${other}`,m:[`\\angle ${ask}+\\angle ${other}=180^\\circ`]},{t:'Calcular',m:[`\\angle ${ask}=180^\\circ-${ang[other]}^\\circ=${ang[ask]}^\\circ`]}],helps:['Identifica qual é o ângulo oposto.'],tfMake:t=>`O ângulo em ${ask} mede ${t}.`,meta:{kind:'quad-two',ask,other,ans:'mark'}}))}
  if(mode==='arcs'){const V='D',Ang=ang.D,given=[['AB',a],['BC',b]];
    return angQ(Ang,Object.assign(T0,{prompt:`O quadrilátero [ABCD] está inscrito numa circunferência e os arcos AB e BC medem ${a}° e ${b}°. Qual é a amplitude do ângulo em D?`,figure:quadFig(rot,arcs,[M('D','?',1)],[{t1:rot,t2:rot+a,lab:a+'°',n1:'A',n2:'B'},{t1:rot+a,t2:rot+a+b,lab:b+'°',n1:'B',n2:'C'}]),wrongs:[a+b,a,b,360-a-b,180-Ang],
      steps:[{t:'O ângulo em D é inscrito e compreende o arco ABC (arcos AB e BC)',m:[`\\widehat{ABC}=${a}^\\circ+${b}^\\circ=${a+b}^\\circ`]},{t:'Ângulo inscrito = metade do arco',m:[`\\angle D=\\frac{${a+b}^\\circ}{2}=${Ang}^\\circ`]}],helps:['O arco compreendido é AB + BC.'],tfMake:t=>`O ângulo em D mede ${t}.`,meta:{kind:'quad-arcs',a,b,ans:'mark'}}))}
  /* alg */
  for(;;){const V=pick(QN),O=QN[(QN.indexOf(V)+2)%4],x=ri(8,30),a1=pick([1,2,3,4]),a2=pick([1,2,3,5]),b1=ri(-20,30),Av=ang[V],Cv=ang[O],b1b=Av-a1*x,b2=Cv-a2*x;if(Math.abs(b1b)>50||Math.abs(b2)>50||b1b===0||b2===0||(a1+a2)*x+b1b+b2!==180)continue;
    return numQ(Object.assign(T0,{prompt:`O quadrilátero [ABCD] está inscrito numa circunferência. Os ângulos opostos em ${V} e em ${O} medem ${lq(a1,b1b)} e ${lq(a2,b2)}. Determina o valor de x.`,figure:quadFig(rot,arcs,[M(V,lq(a1,b1b)),M(O,lq(a2,b2))]),expected:x,unit:'',answerTex:`x=${x}`,wrongs:[x+1,x-1,x+2,Math.round(Av/a1),Av],step:1,
      steps:[{t:'Ângulos opostos de um quadrilátero inscrito são suplementares',m:[`${linTex(a1,b1b)}+${linTex(a2,b2)}=180`]},{t:'Resolver a equação',m:[`${a1+a2}x=${180-b1b-b2}`,`x=${x}`]}],helps:['Soma dos opostos = 180.'],tfMake:t=>`x = ${t}.`,meta:{kind:'quad-alg',a1,b1:b1b,a2,b2,x,Av,ans:'x'}}))}}
/* ───── que quadriláteros são inscritíveis ───── */
const INSC_YES=['Quadrado','Retângulo','Trapézio isósceles','Papagaio com dois ângulos retos opostos'],INSC_NO=['Losango que não é quadrado','Paralelogramo que não é retângulo','Trapézio retângulo (só com dois ângulos retos adjacentes)','Trapézio escaleno'];
function qCanIns(level){const T0=T('polys','canins','Quadriláteros inscritíveis',level),mode=level===1?'which':pick(['angles','which','angles']);
  if(mode==='which'){const yes=pick(INSC_YES),wrongs=shuffle(INSC_NO).slice(0,3);
    return choiceQ(Object.assign(T0,{prompt:'Qual dos seguintes quadriláteros pode sempre ser inscrito numa circunferência?',answer:`\\text{${yes}}`,answerText:yes,mc:chooseText(yes,wrongs),
      steps:[{t:'Um quadrilátero é inscritível se e só se os ângulos opostos forem suplementares',m:[],text:yes==='Quadrado'||yes==='Retângulo'?'Todos os ângulos são retos: 90° + 90° = 180°.':yes==='Trapézio isósceles'?'Os ângulos adjacentes a cada base são iguais e os de lados opostos somam 180°.':'Tem dois ângulos opostos retos, que somam 180°; os outros dois ficam também suplementares.'}],helps:['Verifica se os ângulos opostos podem somar 180°.'],tf:null,meta:{kind:'canins-which'}}))}
  const ok=Math.random()<.5,A=ri(6,12)*10,B=ri(6,12)*10,C=ok?180-A:ri(5,15)*10+(Math.random()<.5?0:5),D=360-A-B-C;
  if(D<=0||D>=170||(A+C===180)!==ok||C<=0||C>=170||(B+D===180)!==(ok&&B+D===180))return qCanIns(level);
  const real=(A+C===180)&&(B+D===180);
  return choiceQ(Object.assign(T0,{prompt:`Um quadrilátero [ABCD] tem ângulos internos A = ${A}°, B = ${B}°, C = ${C}° e D = ${D}°. Pode ser inscrito numa circunferência?`,answer:real?'\\text{Sim}':'\\text{Não}',answerText:real?'Sim':'Não',mc:{options:['Sim','Não'],correct:real?0:1,short:true},
    steps:[{t:'Verificar se os ângulos opostos são suplementares',m:[`A+C=${A}^\\circ+${C}^\\circ=${A+C}^\\circ`,`B+D=${B}^\\circ+${D}^\\circ=${B+D}^\\circ`]},{t:real?'Ambas as somas são 180°':'Pelo menos uma soma não é 180°',m:[],text:real?'Logo, é inscritível.':'Logo, não pode ser inscrito numa circunferência.'}],helps:['Soma os ângulos opostos.'],
    tf:{prompt:'Este quadrilátero pode ser inscrito numa circunferência.',truth:real,explain:'Só é inscritível se A + C = 180° e B + D = 180°.'},meta:{kind:'canins-angles',A,B,C,D,real}}))}
/* ───── polígonos regulares inscritos ───── */
const NAMES={3:'triângulo equilátero',4:'quadrado',5:'pentágono regular',6:'hexágono regular',7:'heptágono regular',8:'octógono regular',9:'eneágono regular',10:'decágono regular',12:'dodecágono regular',15:'polígono regular de 15 lados',18:'polígono regular de 18 lados'};
function regFig(n,rot,o){const names=[];const on={};for(let i=0;i<n;i++){on['V'+i]=rot+i*360/n}
  const fg=circFig({on,poly:o.noPoly?undefined:Array.from({length:n},(_,i)=>'V'+i),segs:o.segs,marks:o.marks,arcs:o.arcs,names:false,label:'Polígono regular inscrito'});return fg}
function qReg(level){const T0=T('polys','reg','Polígonos regulares inscritos',level),rot=rotR(),ns=level===1?[3,4,5,6,8,10]:level===2?[3,4,5,6,8,9,10,12]:[5,6,8,9,10,12,15,18],n=pick(ns),c=360/n,
    mode=level===1?pick(['cen','n','hexside']):level===2?pick(['cen','n','int','hexside','hexper']):pick(['int','n','cen','hexper','arc2']);
  const mk=(v,lab,unk)=>({vn:'O',n1:'V0',n2:'V1',v,lab,unk,r:24});
  if(mode==='cen')return angQ(c,Object.assign(T0,{prompt:`Um ${NAMES[n]} está inscrito numa circunferência de centro O. Qual é a amplitude do ângulo ao centro compreendido por um dos seus lados (ângulo V₀OV₁)?`,figure:regFig(n,rot,{segs:[['O','V0'],['O','V1']],marks:[mk(c,'?',1)]}),wrongs:[180-c,360/(n+1),360/(n-1>2?n-1:n+2),c*2,(n-2)*180/n],
    steps:[{t:`Os ${n} lados correspondem a ${n} arcos iguais`,m:[`\\text{${n} arcos iguais}`]},{t:'Dividir 360° por n',m:[`\\frac{360^\\circ}{${n}}=${c}^\\circ`]}],helps:['A circunferência tem 360°.'],tfMake:t=>`O ângulo ao centro mede ${t}.`,meta:{kind:'reg-cen',n,ans:'mark'}}));
  if(mode==='n'){return numQ(Object.assign(T0,{prompt:`Um polígono regular está inscrito numa circunferência e o ângulo ao centro correspondente a cada lado mede ${c}°. Quantos lados tem o polígono?`,figure:regFig(n,rot,{noPoly:1,segs:[['O','V0'],['O','V1']],marks:[mk(c,c+'°')]}),expected:n,unit:'',answerTex:String(n),wrongs:[n+1,n-1,n+2,n*2,180/c+2],step:1,
    steps:[{t:'O ângulo ao centro de cada lado é 360° ÷ n',m:[`\\frac{360^\\circ}{n}=${c}^\\circ`]},{t:'Resolver em ordem a n',m:[`n=\\frac{360}{${c}}=${n}`]}],helps:['n = 360° ÷ ângulo ao centro.'],tfMake:t=>`O polígono tem ${t} lados.`,meta:{kind:'reg-n',n,c,ans:'none'}}))}
  if(mode==='int'){const ia=180-c;return angQ(ia,Object.assign(T0,{prompt:`Qual é a amplitude de cada ângulo interno de um ${NAMES[n]}?`,figure:regFig(n,rot,{segs:[['O','V0'],['O','V1']],marks:[{vn:'V1',n1:'V0',n2:'V2',v:ia,lab:'?',unk:1,r:24}]}),wrongs:[c,360-ia,ia/2,c*2,(n-1)*180/n],
    steps:[{t:'Ângulo ao centro de cada lado',m:[`\\frac{360^\\circ}{${n}}=${c}^\\circ`]},{t:'O triângulo [OV₀V₁] é isósceles; cada ângulo da base mede (180° − ângulo ao centro) ÷ 2, e o ângulo interno do polígono é o dobro',m:[`${ia}^\\circ=180^\\circ-${c}^\\circ`]}],helps:['Ângulo interno = 180° − ângulo ao centro.'],tfMake:t=>`Cada ângulo interno mede ${t}.`,meta:{kind:'reg-int',n,ans:'mark'}}))}
  if(mode==='arc2'){const k=pick([2,3]),span=k*c;if(span>=180)return qReg(level);
    return angQ(span/2,Object.assign(T0,{prompt:`Um ${NAMES[n]} [V₀V₁V₂…] está inscrito numa circunferência. Qual é a amplitude do ângulo inscrito V₀ V${n-1} V${k}, que compreende ${k} arcos correspondentes a lados consecutivos?`,
      figure:regFig(n,rot,{noPoly:0,segs:[['V'+(n-1),'V0'],['V'+(n-1),'V'+k]],marks:[{vn:'V'+(n-1),n1:'V0',n2:'V'+k,v:span/2,lab:'?',unk:1,r:26}],arcs:[{t1:rot,t2:rot+span,lab:span+'°',n1:'V0',n2:'V'+k}]}),wrongs:[span,c,span*2,180-span/2,c/2],
      steps:[{t:`Cada lado corresponde a um arco de 360° ÷ ${n} = ${c}°`,m:[`\\frac{360^\\circ}{${n}}=${c}^\\circ`]},{t:`O ângulo inscrito compreende ${k} arcos`,m:[`\\widehat{V_0V_${k}}=${k}\\times${c}^\\circ=${span}^\\circ`]},{t:'Ângulo inscrito = metade do arco',m:[`\\frac{${span}^\\circ}{2}=${span/2}^\\circ`]}],helps:['Conta quantos arcos de 360° ÷ n estão compreendidos.'],tfMake:t=>`O ângulo mede ${t}.`,meta:{kind:'reg-arc2',n,k,ans:'mark'}}))}
  const u=pick(['cm','cm','m']),r=ri(2,12);
  if(mode==='hexside')return lenQ(r,u,Object.assign(T0,{prompt:`Um hexágono regular está inscrito numa circunferência de raio ${r} ${u}. Qual é o comprimento de cada lado do hexágono?`,figure:regFig(6,rot,{segs:[['O','V0','given','r = '+r+' '+u,1],['O','V1','given','',1],['V0','V1','unk','?',1]],marks:[{vn:'O',n1:'V0',n2:'V1',v:60,lab:'60°',r:24}]}),wrongs:[2*r,r/2,r*Math.sqrt(3),6*r,r+1],step:1,
    steps:[{t:'Ângulo ao centro de cada lado',m:['\\frac{360^\\circ}{6}=60^\\circ']},{t:'[OV₀V₁] é isósceles com ângulo de 60° no vértice: é equilátero',m:[`\\text{lado}=r=${r}\\ \\text{${u}}`]}],helps:['No hexágono regular o lado é igual ao raio.'],tfMake:t=>`O lado do hexágono mede ${t}.`,meta:{kind:'reg-hex',r,ask:'side'}}));
  return lenQ(6*r,u,Object.assign(T0,{prompt:`Um hexágono regular está inscrito numa circunferência de raio ${r} ${u}. Qual é o perímetro do hexágono?`,figure:regFig(6,rot,{segs:[['O','V0','given','r = '+r+' '+u,1]],marks:[{vn:'O',n1:'V0',n2:'V1',v:60,lab:'60°',r:24}]}),wrongs:[r,2*r,6*r*r,12*r,r*Math.sqrt(3)*6],step:1,
    steps:[{t:'O lado do hexágono regular inscrito é igual ao raio',m:[`\\text{lado}=${r}\\ \\text{${u}}`]},{t:'Perímetro = 6 × lado',m:[`P=6\\times${r}=${6*r}\\ \\text{${u}}`]}],helps:['Lado = raio.'],tfMake:t=>`O perímetro mede ${t}.`,meta:{kind:'reg-hex',r,ask:'per'}}))}
/* ───── polígonos estrelados ───── */
const STAR=[[5,2],[8,3],[10,3],[12,5],[9,2],[9,4],[10,3],[5,2]];
function qStar(level){const [n,k]=pick(level===1?[[5,2],[8,3],[10,3]]:STAR),T0=T('polys','star','Polígonos estrelados',level),rot=rotR()+90,tip=180*(n-2*k)/n,c=360/n;
  const on={};for(let i=0;i<n;i++)on['V'+i]=rot+i*c;const segs=[];for(let i=0;i<n;i++)segs.push(['V'+i,'V'+(i+k)%n]);
  const fg=circFig({on,segs,names:false,marks:[{vn:'V0',n1:'V'+k,n2:'V'+(n-k),v:tip,lab:'?',unk:1,r:20}],label:'Polígono estrelado',O:false});
  return angQ(tip,Object.assign(T0,{prompt:`Os ${n} pontos da figura dividem a circunferência em arcos iguais e estão unidos de ${k} em ${k}, formando um polígono estrelado. Qual é a amplitude do ângulo de cada «ponta» da estrela?`,figure:fg,wrongs:[c,tip*2,180-tip,c*k,360-2*k*c],
    steps:[{t:'Cada arco entre pontos consecutivos mede',m:[`\\frac{360^\\circ}{${n}}=${c}^\\circ`]},{t:`O ângulo da ponta é inscrito e compreende o arco que tem ${n-2*k} desses arcos (o que não contém a ponta)`,m:[`\\text{arco}=${n-2*k}\\times${c}^\\circ=${(n-2*k)*c}^\\circ`]},{t:'Ângulo inscrito = metade do arco',m:[`\\frac{${(n-2*k)*c}^\\circ}{2}=${tip}^\\circ`]}],helps:['Conta quantos arcos de 360° ÷ n estão do lado oposto à ponta.'],tfMake:t=>`O ângulo de cada ponta mede ${t}.`,meta:{kind:'star',n,k,ans:'mark'}}))}
/* ───── lugares geométricos ───── */
function locMed(lA,lB){const A=[90,160],B=[330,160],P=[210,66];const tick=(x1,y1,x2,y2)=>{const mx=(x1+x2)/2,my=(y1+y2)/2;return line(mx-4,my-6,mx+4,my+6,2,COL.unk)};
  const g=`${line(210,24,210,250,1.8,COL.ink,'6 4')}${line(...A,...B,1.6,'#8a98ab','4 4')}${line(...A,...P,2.2)}${line(...B,...P,2.2)}${tick(...A,...P)}${tick(...B,...P)}`+
   [[A,'A',-14,18],[B,'B',14,18],[P,'P',0,-10],[[210,160],'M',12,18]].map(([p,n,dx,dy])=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.4" fill="${COL.ink}"/>`+txt(p[0]+dx,p[1]+dy,n,{b:1,fs:14,halo:1})).join('')+
   (lA?txt(138,100,lA,{b:1,fs:14,c:COL.given,halo:1,a:'middle'}):'')+(lB?txt(282,100,lB,{b:1,fs:14,c:COL.given,halo:1}):'')+txt(226,40,'mediatriz de [AB]',{fs:12,a:'start',c:COL.ink});
  return wrapSvg(420,270,g,'Mediatriz do segmento AB')}
function locBis(phi,lA,lB){const O=[50,135],u=phi*D2R,L=Math.min(330,118/Math.sin(u)),R=Math.min(260,L*.8),e1=[O[0]+L*Math.cos(u),O[1]-L*Math.sin(u)],e2=[O[0]+L*Math.cos(u),O[1]+L*Math.sin(u)],P=[O[0]+R,O[1]],t=R*Math.cos(u),F1=[O[0]+t*Math.cos(u),O[1]-t*Math.sin(u)],F2=[O[0]+t*Math.cos(u),O[1]+t*Math.sin(u)];
  const sq=(F,dir)=>'';
  const g=`${line(...O,...e1,2.2)}${line(...O,...e2,2.2)}${line(...O,...[O[0]+L,O[1]],1.8,COL.ink,'6 4')}${line(...P,...F1,2,COL.unk)}${line(...P,...F2,2,COL.unk)}`+
   [[O,'O',-12,16],[P,'P',12,6],[F1,'M',8,-8],[F2,'N',8,16]].map(([p,n,dx,dy])=>`<circle cx="${px(p[0])}" cy="${px(p[1])}" r="3.4" fill="${COL.ink}"/>`+txt(p[0]+dx,p[1]+dy,n,{b:1,fs:14,halo:1})).join('')+
   (lA?txt((P[0]+F1[0])/2+16,(P[1]+F1[1])/2,lA,{b:1,fs:14,c:COL.given,halo:1}):'')+(lB?txt((P[0]+F2[0])/2+16,(P[1]+F2[1])/2+6,lB,{b:1,fs:14,c:COL.given,halo:1}):'')+txt(150,126,'bissetriz',{fs:12,c:COL.ink,a:'middle'});
  return wrapSvg(420,270,g,'Bissetriz de um ângulo e distâncias aos lados')}
const LOCS=[['Qual é o lugar geométrico dos pontos do plano que distam 3 cm de um ponto fixo O?','a circunferência de centro O e raio 3 cm',['o círculo de centro O e raio 3 cm','a mediatriz de um segmento de 3 cm','uma reta que passa por O'],'Os pontos a uma distância fixa de O formam a circunferência (apenas a linha).'],
 ['Qual é o lugar geométrico dos pontos do plano cuja distância a um ponto fixo O é menor ou igual a 4 cm?','o círculo de centro O e raio 4 cm',['a circunferência de centro O e raio 4 cm','a mediatriz de um segmento de 4 cm','a bissetriz de um ângulo de 4°'],'Incluindo o interior, obtém-se o círculo (a circunferência é só a fronteira).'],
 ['Qual é o lugar geométrico dos pontos do plano equidistantes de dois pontos distintos A e B?','a mediatriz do segmento [AB]',['a bissetriz do ângulo AOB','a circunferência de diâmetro [AB]','a reta AB'],'A mediatriz é perpendicular a [AB] no seu ponto médio.'],
 ['Qual é o lugar geométrico dos pontos de um ângulo que estão à mesma distância dos seus dois lados?','a bissetriz do ângulo',['a mediatriz de um dos lados','a circunferência com centro no vértice','a perpendicular a um dos lados'],'A bissetriz divide o ângulo em dois ângulos iguais.'],
 ['O centro de uma circunferência que passa pelos pontos A e B pertence a…','a mediatriz do segmento [AB]',['a bissetriz do ângulo AOB','ao segmento [AB], mas não ao seu ponto médio','à circunferência'],'O centro está à mesma distância de A e de B (ambos são raios).'],
 ['Qual é o lugar geométrico dos centros das circunferências tangentes a duas retas concorrentes?','as bissetrizes dos ângulos formados pelas retas',['a mediatriz do segmento que une as retas','a circunferência com centro na interseção','uma das retas'],'O centro dista o mesmo (o raio) de ambas as retas.']];
function qLocus(level){const T0=T('loci','locus','Lugares geométricos',level),mode=level===1?'conc':pick(['conc','med','bis','bang','med','bis']);
  if(mode==='conc'){const [p,c,w,e]=pick(LOCS);return choiceQ(Object.assign(T0,{prompt:p,answer:`\\text{${c}}`,answerText:c,mc:chooseText(c,w),steps:[{t:'Aplicar a definição de lugar geométrico',m:[],text:e}],helps:['Pensa na propriedade comum a todos os pontos.'],tf:null,meta:{kind:'locus-conc'}}))}
  if(mode==='med'){const x=ri(2,12),a1=pick([1,2,3]),a2=a1+pick([1,2]),b1=ri(1,9),b2=b1-(a2-a1)*x;if(b2<-12||b2>12&&false)return qLocus(level);const PA=a1*x+b1,PB=a2*x+b2;if(PA!==PB||PA<=0)return qLocus(level);
    const la=`${linTex(a1,b1)}`,lb=`${linTex(a2,b2)}`;return numQ(Object.assign(T0,{prompt:`O ponto P pertence à mediatriz do segmento [AB], com PA = ${la} e PB = ${lb} (em cm). Determina o valor de x.`,figure:locMed(la,lb),expected:x,unit:'',answerTex:`x=${x}`,wrongs:[x+1,x-1,x+2,PA,Math.abs(b1-b2)],step:1,
      steps:[{t:'Os pontos da mediatriz estão à mesma distância de A e de B',m:['PA=PB']},{t:'Escrever e resolver a equação',m:[`${la}=${lb}`,`${(a2-a1)===1?'':a2-a1}x=${b1-b2}`,`x=${x}`]}],helps:['PA = PB.'],tfMake:t=>`x = ${t}.`,meta:{kind:'locus-med',a1,b1,a2,b2,x,ans:'x'}}))}
  if(mode==='bis'){const x=ri(2,10),a1=pick([2,3,4]),a2=pick([1,2]),b1=ri(-3,5),b2=a1*x+b1-a2*x;if(b2<0||b2>12||a1===a2)return qLocus(level);const d=a1*x+b1;if(d<=0)return qLocus(level);
    const la=linTex(a1,b1),lb=linTex(a2,b2);return numQ(Object.assign(T0,{prompt:`O ponto P pertence à bissetriz do ângulo de vértice O. As distâncias de P aos lados do ângulo, PM e PN, medem ${la} e ${lb} (em cm). Determina o valor de x.`,figure:locBis(pick([25,30,35,40]),la,lb),expected:x,unit:'',answerTex:`x=${x}`,wrongs:[x+1,x-1,x+2,d,b2],step:1,
      steps:[{t:'Os pontos da bissetriz equidistam dos lados do ângulo',m:['PM=PN']},{t:'Resolver a equação',m:[`${la}=${lb}`,`${a1-a2===1?'':a1-a2}x=${b2-b1}`,`x=${x}`]}],helps:['PM = PN.'],tfMake:t=>`x = ${t}.`,meta:{kind:'locus-bis',a1,b1,a2,b2,x,ans:'x'}}))}
  const a=ri(3,17)*10,h=a/2;return angQ(h,Object.assign(T0,{prompt:`A semirreta [OC] é a bissetriz do ângulo AOB, que mede ${a}°. Qual é a amplitude do ângulo AOC?`,figure:bisFig(a),wrongs:[a,a*2,180-a,90-h>0?90-h:h+10,h+10],
    steps:[{t:'A bissetriz divide o ângulo em dois ângulos iguais',m:[`\\angle AOC=\\frac{\\angle AOB}{2}=\\frac{${a}^\\circ}{2}=${h}^\\circ`]}],helps:['Divide o ângulo ao meio.'],tfMake:t=>`O ângulo AOC mede ${t}.`,meta:{kind:'locus-bang',a,h,ans:'none'}}))}
function bisFig(a){const O=[70,135],u=a/2*D2R,L=Math.min(250,118/Math.sin(u)),A=[O[0]+L*Math.cos(u),O[1]-L*Math.sin(u)],B=[O[0]+L*Math.cos(u),O[1]+L*Math.sin(u)],C=[O[0]+L,O[1]];
  const g=`${line(...O,...A,2.2)}${line(...O,...B,2.2)}${line(...O,...C,2,COL.unk,'6 4')}<path d="M${px(O[0]+44*Math.cos(u))} ${px(O[1]-44*Math.sin(u))} A44 44 0 0 1 ${px(O[0]+44*Math.cos(u))} ${px(O[1]+44*Math.sin(u))}" fill="none" stroke="${COL.given}" stroke-width="2.5"/>${txt(O[0]+66,O[1]+4,a+'°',{b:1,fs:14,c:COL.given,halo:1})}`+
  [[O,'O',-12,16],[A,'A',10,-6],[B,'B',10,16],[C,'C',12,4]].map(([p,n,dx,dy])=>`<circle cx="${px(p[0])}" cy="${px(p[1])}" r="3.4" fill="${COL.ink}"/>`+txt(p[0]+dx,p[1]+dy,n,{b:1,fs:14,halo:1})).join('');
  return wrapSvg(420,270,g,'Bissetriz do ângulo AOB')}
/* ───── construções ───── */
function qConstr(level){const T0=T('loci','constr','Construções',level),mode=level===1?pick(['hip','circ']):level===2?pick(['hip','circum','hex','circ']):pick(['circum','hex','circum','uniq','hip']);const rot=rotR(),u=pick(['cm','cm','m']);
  if(mode==='hip'){const d=ri(4,12);return choiceQ(Object.assign(T0,{prompt:`Pretende-se construir um triângulo retângulo [ABC] em que a hipotenusa é o segmento [AB], com ${d} ${u}. Onde deve ser colocado o vértice C?`,answer:'\\text{Na circunferência de diâmetro }[AB]',answerText:'Na circunferência de diâmetro [AB] (C ≠ A, B)',mc:chooseText('Na circunferência de diâmetro [AB] (C ≠ A, B)',['Na mediatriz de [AB]','Na circunferência de centro A e raio '+d+' '+u,'Na bissetriz do ângulo CAB']),
    figure:circFig({on:{A:rot+180,B:rot,C:rot+ri(3,8)*20},segs:[['A','B'],['A','C'],['C','B']],marks:[{vn:'C',n1:'A',n2:'B',v:90,right:1}]}),
    steps:[{t:'Um ângulo inscrito numa semicircunferência é reto',m:[],text:'Todos os pontos C da circunferência de diâmetro [AB] (exceto A e B) formam com A e B um ângulo de 90° em C.'}],helps:['Pensa no ângulo inscrito numa semicircunferência.'],tf:null,meta:{kind:'constr-hip'}}))}
  if(mode==='uniq'){return choiceQ(Object.assign(T0,{prompt:'Dado o segmento [AB], quantos triângulos retângulos diferentes existem com hipotenusa [AB]?',answer:'\\text{Infinitos}',answerText:'Infinitos',mc:chooseText('Infinitos',['Apenas um','Exatamente dois','Exatamente quatro']),steps:[{t:'O vértice do ângulo reto pode ser qualquer ponto da circunferência de diâmetro [AB] (menos A e B)',m:[],text:'Há infinitas posições possíveis para o vértice: o triângulo não é único.'}],helps:['Onde pode estar o vértice do ângulo reto?'],tf:null,meta:{kind:'constr-uniq'}}))}
  if(mode==='circ'){return choiceQ(Object.assign(T0,{prompt:'Para construir a circunferência que passa pelos três vértices de um triângulo, determina-se o seu centro. Como se obtém esse ponto?',answer:'\\text{Interseção das mediatrizes dos lados}',answerText:'Na interseção das mediatrizes de dois lados do triângulo',mc:chooseText('Na interseção das mediatrizes de dois lados do triângulo',['Na interseção das bissetrizes dos ângulos internos','No ponto médio do maior lado, sempre','Na interseção das alturas']),steps:[{t:'O centro está à mesma distância dos três vértices',m:[],text:'Como equidista de A e B, está na mediatriz de [AB]; como equidista de B e C, está na mediatriz de [BC]. O centro é a interseção das mediatrizes.'}],helps:['O centro equidista dos vértices.'],tf:null,meta:{kind:'constr-circ'}}))}
  if(mode==='hex'){const r=ri(2,9);return lenQ(r,u,Object.assign(T0,{prompt:`Queres inscrever um hexágono regular numa circunferência de raio ${r} ${u}, com régua e compasso. Qual deve ser a abertura do compasso para marcar os vértices sobre a circunferência?`,figure:regFig(6,rot,{segs:[['O','V0','given','r = '+r+' '+u,1],['V0','V1','unk','?',1]],marks:[{vn:'O',n1:'V0',n2:'V1',v:60,lab:'60°',r:24}]}),wrongs:[2*r,r/2,r*Math.sqrt(3),r+1,3*r],step:1,
    steps:[{t:'O ângulo ao centro de cada lado do hexágono é 360° ÷ 6 = 60°',m:['\\frac{360^\\circ}{6}=60^\\circ']},{t:'O triângulo [OV₀V₁] é equilátero: o lado é igual ao raio',m:[`\\text{abertura}=r=${r}\\ \\text{${u}}`]}],helps:['No hexágono regular o lado é igual ao raio.'],tfMake:t=>`A abertura do compasso é ${t}.`,meta:{kind:'constr-hex',r}}))}
  /* circum: triângulo retângulo -> raio da circunferência circunscrita */
  const [p,q,d]=pick(level===2?SEMI.slice(0,6):SEMI),al=Math.atan2(q,p)*180/Math.PI,P=rot+2*al,R=d/2;
  return lenQ(R,u,Object.assign(T0,{prompt:`Um triângulo retângulo [ABP], com catetos AP = ${p} ${u} e PB = ${q} ${u}, está inscrito numa circunferência. Qual é o raio da circunferência?`,figure:circFig({on:{A:rot+180,B:rot,P},segs:[['A','P','given',p+' '+u,-1],['P','B','given',q+' '+u,1],['A','B','dash']],marks:[{vn:'P',n1:'A',n2:'B',v:90,right:1}]}),wrongs:[d,p+q,(p+q)/2,Math.sqrt(p*q),R+1,R-1],step:0.5,
    steps:[{t:'Hipotenusa (Pitágoras)',m:[`AB^2=${p}^2+${q}^2=${p*p+q*q}`,`AB=${d}`]},{t:'A hipotenusa é um diâmetro (o ângulo reto está inscrito numa semicircunferência)',m:[`r=\\frac{${d}}{2}=${fmtTex(R)}`]}],helps:['O ângulo reto é inscrito: compreende uma semicircunferência.'],tfMake:t=>`O raio mede ${t}.`,meta:{kind:'constr-circum',p,q,d,R}}))}
/* ───── V/F e erros ───── */
const TFB=[
 ['Um ângulo inscrito numa semicircunferência é sempre reto.',true,'Compreende um arco de 180° e o ângulo inscrito é metade do arco: 90°.'],
 ['A amplitude de um ângulo inscrito é o dobro da do arco que compreende.',false,'É metade da do arco compreendido.'],
 ['A tangente a uma circunferência num ponto é perpendicular ao raio nesse ponto.',true,'É a caracterização da tangente.'],
 ['Qualquer paralelogramo pode ser inscrito numa circunferência.',false,'Só os que têm ângulos opostos suplementares: os retângulos (e quadrados).'],
 ['Num quadrilátero inscrito numa circunferência, os ângulos opostos são suplementares.',true,'Cada par de ângulos opostos soma 180°.'],
 ['Dois ângulos inscritos que compreendem o mesmo arco têm a mesma amplitude.',true,'Ambos medem metade do mesmo arco.'],
 ['Numa circunferência, cordas com o mesmo comprimento correspondem a arcos com a mesma amplitude.',true,'Cordas iguais ↔ ângulos ao centro iguais ↔ arcos iguais.'],
 ['A mediatriz de [AB] é o lugar geométrico dos pontos equidistantes de A e de B.',true,'É a sua definição como lugar geométrico.'],
 ['A circunferência e o círculo de mesmo centro e mesmo raio são o mesmo conjunto de pontos.',false,'O círculo inclui o interior; a circunferência é só a linha.'],
 ['O lado de um hexágono regular inscrito numa circunferência é igual ao raio.',true,'O ângulo ao centro é 60°, logo [OAB] é equilátero.'],
 ['O ângulo ao centro e o ângulo inscrito que compreendem o mesmo arco têm a mesma amplitude.',false,'O ângulo ao centro é o dobro do inscrito.'],
 ['Existe um único triângulo retângulo com uma dada hipotenusa [AB].',false,'O vértice do ângulo reto pode ser qualquer ponto da circunferência de diâmetro [AB]: há infinitos triângulos.'],
 ['Um losango que não é quadrado pode ser inscrito numa circunferência.',false,'Os seus ângulos opostos são iguais mas não são retos, logo não são suplementares.'],
 ['O ângulo ao centro correspondente a cada lado de um pentágono regular inscrito mede 72°.',true,'360° ÷ 5 = 72°.'],
 ['O centro da circunferência circunscrita a um triângulo retângulo é o ponto médio da hipotenusa.',true,'A hipotenusa é um diâmetro.'],
 ['Se uma reta é perpendicular a um raio num ponto da circunferência, então é tangente à circunferência nesse ponto.',true,'É a mesma propriedade, lida no sentido inverso.']];
function qTF(level){const [s,t,e]=pick(TFB);return choiceQ({level,training:'problems',family:'tf',familyLabel:'Verdadeiro ou falso',prompt:'Indica se a afirmação é verdadeira ou falsa.',statementHtml:s,answer:t?'\\text{Verdadeira}':'\\text{Falsa}',answerText:t?'Verdadeira':'Falsa',steps:[{t:t?'Afirmação verdadeira':'Afirmação falsa',m:[],text:e}],helps:['Recorda as propriedades da circunferência.'],mc:{options:['Verdadeira','Falsa'],correct:t?0:1,short:true},tf:{prompt:'A afirmação seguinte é verdadeira.',truth:t,explain:e,static:true,statement:s},meta:{kind:'tf'}})}
function qError(level){const kind=pick(['insc','semi','quad','tang','reg','chord','major']);let stmt,diag,wr,steps;
  if(kind==='insc'){const x=ri(3,8)*10;stmt=`\\text{Arco }AB=${2*x}^\\circ\\ \\Rightarrow\\ \\angle APB\\ (\\text{inscrito})=${4*x}^\\circ`;diag=`O ângulo inscrito é metade do arco: ${2*x}° ÷ 2 = ${x}°.`;wr=['O ângulo inscrito devia ser igual ao arco.','Devia somar 180° ao arco.','Não há erro.'];steps=[{t:'Inscrito = arco ÷ 2',m:[`\\frac{${2*x}^\\circ}{2}=${x}^\\circ`]}]}
  else if(kind==='semi'){stmt='\\text{[AB] é diâmetro e }P\\text{ está na circunferência: }\\angle APB=180^\\circ';diag='O ângulo inscrito na semicircunferência é metade de 180°: mede 90°.';wr=['O ângulo APB devia medir 45°.','O ângulo APB devia medir 360°.','Não há erro.'];steps=[{t:'Arco de 180° → inscrito de 90°',m:['\\frac{180^\\circ}{2}=90^\\circ']}]}
  else if(kind==='quad'){const A=ri(6,12)*10;stmt=`\\text{Quadrilátero inscrito: }\\angle A=${A}^\\circ\\ \\Rightarrow\\ \\angle C=${A}^\\circ`;diag=`Ângulos opostos são suplementares: ∠C = 180° − ${A}° = ${180-A}°.`;wr=['Ângulos opostos devem ser complementares (somar 90°).','Devia ser ∠C = 360° − 2 × ∠A.','Não há erro.'];steps=[{t:'Opostos somam 180°',m:[`180^\\circ-${A}^\\circ=${180-A}^\\circ`]}]}
  else if(kind==='tang'){const [r,pt,op]=pick([[3,4,5],[6,8,10],[5,12,13]]);stmt=`\\text{PT tangente em }T,\\ r=${r},\\ PT=${pt}:\\quad OP=${r}+${pt}=${r+pt}`;diag=`[OTP] é retângulo em T, por isso OP² = ${r}² + ${pt}² = ${r*r+pt*pt} e OP = ${op}.`;wr=['A tangente não é perpendicular ao raio, logo não se pode usar o triângulo.','Devia multiplicar r por PT.','Não há erro.'];steps=[{t:'Tangente ⟂ raio: Pitágoras',m:[`OP=\\sqrt{${r}^2+${pt}^2}=${op}`]}]}
  else if(kind==='reg'){const n=pick([5,8,9,10,12]);stmt=`\\text{Polígono regular com }${n}\\text{ lados: ângulo ao centro}=180^\\circ\\div${n}=${fmt(180/n)}^\\circ`;diag=`A circunferência tem 360°: o ângulo ao centro é 360° ÷ ${n} = ${360/n}°.`;wr=['O ângulo ao centro devia ser 180° × n.','O ângulo ao centro devia ser (n − 2) × 180°.','Não há erro.'];steps=[{t:'Dividir 360° por n',m:[`\\frac{360^\\circ}{${n}}=${360/n}^\\circ`]}]}
  else if(kind==='chord'){const [r,d,h]=pick([[5,3,4],[10,6,8],[13,5,12],[17,8,15]]);stmt=`\\text{Raio }${r},\\ OM=${d},\\ M\\text{ ponto médio de }[AB]:\\quad AB=\\sqrt{${r}^2-${d}^2}=${h}`;diag=`Calculou-se só AM = ${h}. Como M é ponto médio, AB = 2 × AM = ${2*h}.`;wr=['Devia somar r e OM.','Devia usar r² + OM².','Não há erro.'];steps=[{t:'AM=√(r²−OM²) e AB = 2·AM',m:[`AB=2\\times${h}=${2*h}`]}]}
  else{const s=ri(4,16)*10;stmt=`\\widehat{AB}_{menor}=${s}^\\circ\\ \\Rightarrow\\ \\widehat{AB}_{maior}=180^\\circ-${s}^\\circ=${180-s}^\\circ`;diag=`Os dois arcos somam 360°: arco maior = 360° − ${s}° = ${360-s}°.`;wr=['O arco maior devia ser igual ao menor.','O arco maior devia ser 2 × '+s+'°.','Não há erro.'];steps=[{t:'Arcos complementares até 360°',m:[`360^\\circ-${s}^\\circ=${360-s}^\\circ`]}]}
  const opts=shuffle([[diag,true],...wr.map(w=>[w,false])]);
  return choiceQ({level,training:'problems',family:'errors',familyLabel:'Análise de erros',prompt:'Um aluno resolveu assim. Identifica o erro cometido.',statementTex:stmt,answer:diag,answerText:diag,steps,helps:['Repete o cálculo e compara com o do aluno.'],mc:{options:opts.map(o=>o[0]),correct:opts.findIndex(o=>o[1]),text:true},tf:null,meta:{kind:'err-'+kind}})}
/* ═════════ LABORATÓRIO ═════════ */
function labFig(s,f){const rot=90-s/2,P=rot+s+f*(360-s);return circFig({on:{A:rot,B:rot+s,P},segs:[['P','A'],['P','B'],['O','A','dash'],['O','B','dash']],marks:[{vn:'P',n1:'A',n2:'B',v:s/2,lab:s/2+'°'},{vn:'O',n1:'A',n2:'B',v:s,lab:s+'°'}],arcs:[{t1:rot,t2:rot+s,lab:s+'°',n1:'A',n2:'B'}],label:'Laboratório: ângulo inscrito'})}
function labCalc(s){return{ins:s/2,cen:s,arc:s}}
const generators={angles:l=>pick([qCtr,qInsc,qSemi,qTang,qChord,qTri])(l),polys:l=>pick([qQuad,qCanIns,qReg,qStar])(l),loci:l=>pick([qLocus,qConstr])(l),problems:l=>pick([qTF,qError])(l)};
const familyGenerators={ctr:qCtr,insc:qInsc,semi:qSemi,tang:qTang,chord:qChord,tri:qTri,quad:qQuad,canins:qCanIns,reg:qReg,star:qStar,locus:qLocus,constr:qConstr,tf:qTF,errors:qError};
function generate(training,level,family){return (family?familyGenerators[family]:generators[training])(level)}
root.MathLabCircunferencia={generate,generators,familyGenerators,labFig,labCalc,fmt};
if(typeof module!=='undefined')module.exports=root.MathLabCircunferencia;
})(typeof window!=='undefined'?window:globalThis);
