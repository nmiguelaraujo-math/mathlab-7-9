/* MathLab 7–9 · Pavimentações e polígonos regulares (9.º ano) · V1 · geradores (sem DOM; testáveis em Node) */
(function(root){'use strict';
const ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,pick=a=>a[ri(0,a.length-1)];
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=ri(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const f2=v=>Math.round(v*100)/100;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const fmt=v=>String(Math.round(v*1e6)/1e6).replace('.',',');
const fmtTex=v=>fmt(v).replace(',','{,}');
let uid=0;
const fixLt=s=>typeof s==='string'?s.replace(/</g,'\\lt ').replace(/>/g,'\\gt '):s;
function base(o){if(o.steps)o.steps=o.steps.map(s=>Object.assign({},s,{m:(s.m||[]).map(fixLt)}));if(o.statementTex)o.statementTex=fixLt(o.statementTex);if(typeof o.answer==='string'&&o.inputKind!=='choice')o.answer=fixLt(o.answer);return Object.assign({id:'PV-'+(++uid)+'-'+Math.random().toString(36).slice(2,6),level:1,helps:[],steps:[],figure:null,solutionFigure:null,unit:''},o)}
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
/* ═════════ POLÍGONOS REGULARES E VÉRTICES ═════════ */
const NS=[3,4,5,6,8,9,10,12,15,18,20,24];
const alpha=n=>180-360/n,ext=n=>360/n;
const nsL=l=>l===1?[3,4,5,6,8]:l===2?[3,4,5,6,8,9,10,12]:NS;
const T=(training,family,familyLabel,level)=>({level,training,family,familyLabel});
const SIDES=n=>({3:'triângulo equilátero',4:'quadrado',5:'pentágono regular',6:'hexágono regular',8:'octógono regular',9:'eneágono regular',10:'decágono regular',12:'dodecágono regular'}[n]||`polígono regular de ${n} lados`);
const FILL={3:'#fde2e4',4:'#dbe7ff',5:'#fff3bf',6:'#d3f9d8',8:'#e5dbff',9:'#ffe8cc',10:'#c5f6fa',12:'#ffd8a8',15:'#eebefa',18:'#d0ebff',20:'#e6fcf5',24:'#f1f3f5'};
/* todas as configurações de vértice (multiconjuntos) com soma 360° */
const VCFG=[];(function rec(start,left,cur){if(left===0){if(cur.length>=3)VCFG.push(cur.slice());return}if(cur.length>=6)return;for(let i=start;i<NS.length;i++){const a=alpha(NS[i]);if(a<=left){cur.push(NS[i]);rec(i,left-a,cur);cur.pop()}}})(0,360,[]);
const KNOWN=['3,3,3,3,3,3','4,4,4,4','6,6,6','3,3,3,3,6','3,3,3,4,4','3,3,4,3,4','3,4,6,4','3,6,3,6','3,12,12','4,6,12','4,8,8'];
const cfgName=c=>c.join('.');
const arrange=c=>{const a=c.slice();// permutação cíclica aleatória
  const r=shuffle(a);return r};
/* ───── figura: polígonos em volta de um vértice ───── */
function vertexFig(cfg,o={}){ // cfg: lista de n; o.gap: índice (último) omitido; o.hl: índice destacado; o.angs
  const s=1,polys=[];let th=-90+ri(0,0);let th0=0;const list=cfg.slice(),gapIdx=o.gap?list.length-1:-1;
  let ang=th0;const wedges=[];
  list.forEach((n,i)=>{const a=alpha(n);if(i!==gapIdx){const pts=[[0,0]];let x=0,y=0,h=ang;for(let k=0;k<n;k++){x+=Math.cos(h*Math.PI/180);y+=Math.sin(h*Math.PI/180);pts.push([x,y]);h+=360/n}pts.pop();polys.push({n,pts,i,a0:ang,a1:ang+a})}wedges.push([ang,ang+a,n,i]);ang+=a});
  const gapA=gapIdx>=0?wedges[gapIdx]:null;
  let xs=[0],ys=[0];polys.forEach(p=>p.pts.forEach(([x,y])=>{xs.push(x);ys.push(y)}));
  if(gapA){const g=1.2;xs.push(g*Math.cos(gapA[0]*Math.PI/180),g*Math.cos(gapA[1]*Math.PI/180));ys.push(g*Math.sin(gapA[0]*Math.PI/180),g*Math.sin(gapA[1]*Math.PI/180))}
  const W=440,H=300,pad=28,mnx=Math.min(...xs),mxx=Math.max(...xs),mny=Math.min(...ys),mxy=Math.max(...ys),sc=Math.min((W-2*pad)/(mxx-mnx),(H-2*pad)/(mxy-mny)),ox=W/2-(mnx+mxx)/2*sc,oy=H/2-(mny+mxy)/2*sc,X=x=>ox+x*sc,Y=y=>oy+y*sc;
  let body='';
  polys.forEach(p=>{const d=p.pts.map(([x,y],k)=>`${k?'L':'M'}${px(X(x))} ${px(Y(y))}`).join('')+'Z';body+=`<path d="${d}" fill="${o.hl===p.i?'#ffd43b':FILL[p.n]||'#eee'}" stroke="${COL.ink}" stroke-width="2" stroke-linejoin="round"/>`;
    const cx=p.pts.reduce((a,q)=>a+q[0],0)/p.n,cy=p.pts.reduce((a,q)=>a+q[1],0)/p.n;{const f=Math.max(10,Math.min(16,sc*.28));if(o.angs){body+=txt(X(cx),Y(cy)-1,String(p.n),{fs:f,b:1,c:'#334e68'})+txt(X(cx),Y(cy)+f*.95,alpha(p.n)+'°',{fs:Math.max(9,f*.75),b:1,c:COL.given})}else body+=txt(X(cx),Y(cy)+4,String(p.n),{fs:f,b:1,c:'#334e68'})}});
  if(gapA){const r=sc*.62,a0=gapA[0]*Math.PI/180,a1=gapA[1]*Math.PI/180,mid=(a0+a1)/2;body+=`<path d="M${px(X(0))} ${px(Y(0))}L${px(X(0)+r*Math.cos(a0)*1.6)} ${px(Y(0)+r*Math.sin(a0)*1.6)}M${px(X(0))} ${px(Y(0))}L${px(X(0)+r*Math.cos(a1)*1.6)} ${px(Y(0)+r*Math.sin(a1)*1.6)}" stroke="${COL.unk}" stroke-width="2" stroke-dasharray="5 4" fill="none"/>`+txt(X(0)+r*1.15*Math.cos(mid),Y(0)+r*1.15*Math.sin(mid)+5,'?',{fs:20,b:1,c:COL.unk})}
  body+=`<circle cx="${px(X(0))}" cy="${px(Y(0))}" r="3.5" fill="${COL.ink}"/>`;
  const data=` data-cfg="${list.join(',')}" data-polys='${JSON.stringify(polys.map(p=>({n:p.n,pts:p.pts.map(q=>[+q[0].toFixed(4),+q[1].toFixed(4)]),a0:p.a0,a1:p.a1})))}'`;
  return wrapSvg(W,H,body,'Polígonos regulares em volta de um vértice').replace('<svg ','<svg'+data+' ')}
/* ───── figura: polígono regular inscrito ───── */
function inscFig(n,o={}){const W=340,H=250,cx=170,cy=125,R=95,pts=[];for(let k=0;k<n;k++){const a=(-90+k*360/n)*Math.PI/180;pts.push([cx+R*Math.cos(a),cy+R*Math.sin(a)])}
  let s=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${COL.grid}" stroke-width="2"/>`+`<path d="${pts.map(([x,y],i)=>`${i?'L':'M'}${px(x)} ${px(y)}`).join('')}Z" fill="${FILL[n]||'#eee'}" stroke="${COL.ink}" stroke-width="2.5" stroke-linejoin="round"/>`;
  s+=line(cx,cy,pts[0][0],pts[0][1],2,COL.given)+line(cx,cy,pts[1][0],pts[1][1],2,COL.given);
  const a0=-90,a1=-90+360/n,r=26,p0=[cx+r*Math.cos(a0*Math.PI/180),cy+r*Math.sin(a0*Math.PI/180)],p1=[cx+r*Math.cos(a1*Math.PI/180),cy+r*Math.sin(a1*Math.PI/180)];
  s+=`<path d="M${px(p0[0])} ${px(p0[1])}A${r} ${r} 0 0 1 ${px(p1[0])} ${px(p1[1])}" fill="none" stroke="${COL.unk}" stroke-width="2.5"/>`;
  s+=txt(pts[0][0],pts[0][1]-8,'A',{fs:13,b:1})+txt(pts[1][0]+(pts[1][0]>cx?10:-10),pts[1][1]+4,'B',{fs:13,b:1})+txt(cx,cy+16,'O',{fs:13,b:1});
  if(o.R)s+=txt((cx+pts[0][0])/2-10,(cy+pts[0][1])/2,o.R,{fs:12,b:1,c:COL.given,halo:1});
  pts.forEach(([x,y])=>{s+=`<circle cx="${px(x)}" cy="${px(y)}" r="3" fill="${COL.ink}"/>`});
  return wrapSvg(W,H,s,'Polígono regular inscrito numa circunferência').replace('<svg ',`<svg data-n="${n}" `)}
/* ───── polígonos regulares: ângulos ───── */
function qRAng(level){const n=pick(nsL(level)),t=pick(['int','ext','cen']),e=ext(n),a=alpha(n),ans=t==='int'?a:e;
  const nm={int:'interno',ext:'externo',cen:'ao centro'}[t];
  const st=t==='int'?[{t:'O ângulo externo de um polígono regular com n lados mede 360° ÷ n',m:[`\\frac{360^\\circ}{${n}}=${e}^\\circ`]},{t:'O ângulo interno é o suplementar do externo',m:[`180^\\circ-${e}^\\circ=${a}^\\circ`]}]:t==='ext'?[{t:'A soma dos ângulos externos é 360°; num polígono regular são todos iguais',m:[`\\frac{360^\\circ}{${n}}=${e}^\\circ`]}]:[{t:'Os ${n} ângulos ao centro são iguais e somam 360°'.replace('${n}',n),m:[`\\frac{360^\\circ}{${n}}=${e}^\\circ`]}];
  return numQ(Object.assign(T('reg','rang','Ângulos de um polígono regular',level),{prompt:`Qual é a amplitude do ângulo ${nm} de um ${SIDES(n)}${n===3||n===4?'':' ('+n+' lados)'}?`,expected:ans,unit:'°',answerTex:`${ans}^\\circ`,wrongs:[t==='int'?e:a,180-ans+0,a*2,e*2,(n-2)*180,360-ans].filter(w=>w>0&&w!==ans),step:t==='int'?1:1,
    steps:st,helps:['Ângulo externo = 360° ÷ n; ângulo interno = 180° − externo.'],tfMake:x=>`O ângulo ${nm} mede ${x}.`,meta:{kind:'rang',n,t,ans}}))}
function qRInv(level){const n=pick(nsL(level).filter(x=>x>=3)),t=pick(['int','ext','cen']),val=t==='int'?alpha(n):ext(n),nm={int:'interno',ext:'externo',cen:'ao centro'}[t];
  const st=t==='int'?[{t:'O ângulo externo é o suplementar do interno',m:[`180^\\circ-${val}^\\circ=${ext(n)}^\\circ`]},{t:'n = 360° ÷ ângulo externo',m:[`n=\\frac{360}{${ext(n)}}=${n}`]}]:[{t:'n = 360° ÷ amplitude',m:[`n=\\frac{360}{${val}}=${n}`]}];
  return numQ(Object.assign(T('reg','rinv','Número de lados',level),{prompt:`Um polígono regular tem ângulo ${nm} de ${val}°. Quantos lados tem?`,expected:n,wrongs:[val,360-val,180-n,Math.round(360/(val||1))+1,n+2,n-1].filter(w=>w>0&&w!==n),step:1,steps:st,helps:['Usa 360° ÷ ângulo externo (ou ao centro).'],tfMake:x=>`O polígono tem ${x} lados.`,meta:{kind:'rinv',n,t,val}}))}
function qRInscr(level){
  if(Math.random()<.4){const R=ri(3,12);return numQ(Object.assign(T('reg','rinscr','Polígono regular inscrito',level),{prompt:`Um hexágono regular está inscrito numa circunferência de raio ${R} cm. Qual é o perímetro do hexágono?`,figure:inscFig(6,{R:R+' cm'}),expected:6*R,unit:'cm',wrongs:[R,12*R,3*R,6*R+R,R*R],step:1,
    steps:[{t:'O ângulo ao centro mede 360° ÷ 6 = 60°; o triângulo [OAB] é isósceles com ângulo de 60° no vértice, logo equilátero',m:['\\widehat{AOB}=60^\\circ']},{t:'O lado do hexágono é igual ao raio',m:[`\\overline{AB}=${R}\\text{ cm}`]},{t:'Perímetro = 6 × lado',m:[`P=6\\times ${R}=${6*R}\\text{ cm}`]}],helps:['No hexágono regular inscrito, o lado é igual ao raio.'],tfMake:x=>`O perímetro é ${x}.`,meta:{kind:'rinscr-hex',R,ans:6*R}}))}
  const n=pick(nsL(level).filter(x=>x!==3||level===1)),t=pick(['arc','ang']),ans=360/n;
  return numQ(Object.assign(T('reg','rinscr','Polígono regular inscrito',level),{prompt:t==='arc'?`Um ${SIDES(n)} está inscrito numa circunferência de centro O. Qual é a amplitude do arco AB correspondente a um lado?`:`Um ${SIDES(n)} está inscrito numa circunferência de centro O. Qual é a amplitude do ângulo ao centro AOB, em que [AB] é um lado?`,figure:inscFig(n),expected:ans,unit:'°',answerTex:`${ans}^\\circ`,wrongs:[180/n,alpha(n),360/n*2,360-ans,n],step:1,
    steps:[{t:'Os vértices dividem a circunferência em n arcos iguais',m:[`\\frac{360^\\circ}{${n}}=${ans}^\\circ`]},{t:t==='arc'?'A amplitude de um arco é igual à do ângulo ao centro correspondente':'O ângulo ao centro tem a amplitude do arco que lhe corresponde',m:[`${ans}^\\circ`]}],helps:['Divide 360° pelo número de lados.'],tfMake:x=>`A amplitude é ${x}.`,meta:{kind:'rinscr',n,ans}}))}
/* ───── pavimentações ───── */
function qPOne(level){const n=pick(level===1?[3,4,5,6,8]:level===2?[3,4,5,6,8,9,10,12]:NS),a=alpha(n),q=360/a,ok=Number.isInteger(q);
  return choiceQ(Object.assign(T('pav','pone','Pavimenta sozinho?',level),{prompt:`Um ${SIDES(n)}${n===3||n===4?'':' ('+n+' lados)'} pode pavimentar o plano sozinho (pavimentação regular, com ladrilhos iguais encaixados lado a lado)?`,answer:ok?'\\text{Sim}':'\\text{Não}',answerText:ok?'Sim':'Não',mc:{options:['Sim','Não'],correct:ok?0:1,short:true,text:true},
    solutionFigure:ok?vertexFig(Array(q).fill(n),{angs:true}):undefined,
    steps:[{t:'Ângulo interno do polígono',m:[`180^\\circ-\\frac{360^\\circ}{${n}}=${a}^\\circ`]},{t:'Em torno de cada vértice, os ângulos têm de somar exatamente 360°: 360 ÷ ângulo tem de ser um número inteiro',m:[`\\frac{360}{${a}}=${ok?q:fmtTex(360/a)}`]},{t:ok?`Dá ${q}: encaixam ${q} polígonos em cada vértice`:'Não é inteiro: não é possível',m:[]}],helps:['Verifica se 360° ÷ ângulo interno é um número inteiro.'],meta:{kind:'pone',n,ok}}))}
function qPCount(level){const n=pick([3,4,6]),a=alpha(n),q=360/a;
  return numQ(Object.assign(T('pav','pcount','Polígonos em cada vértice',level),{prompt:`Numa pavimentação regular só com ${n===3?'triângulos equiláteros':n===4?'quadrados':'hexágonos regulares'}, quantos polígonos se encontram em cada vértice?`,expected:q,step:1,wrongs:[q+1,q-1,n,a,2*q].filter(w=>w>0&&w!==q),
    solutionFigure:vertexFig(Array(q).fill(n),{angs:true}),steps:[{t:'Ângulo interno',m:[`${a}^\\circ`]},{t:'360° dividido pelo ângulo interno',m:[`\\frac{360}{${a}}=${q}`]}],helps:['Os ângulos em torno do vértice somam 360°.'],tfMake:x=>`Encontram-se ${x} polígonos.`,meta:{kind:'pcount',n,q}}))}
function pickValidCfg(level){const pool=VCFG.filter(c=>level===1?KNOWN.includes(c.join(',')):level===2?c.every(n=>[3,4,5,6,8,9,10,12].includes(n)):true);return pick(pool.length?pool:VCFG)}
function qPVert(level){const c0=pickValidCfg(level),c=shuffle(c0),hid=c.length-1,n=c[hid],others=c.slice(0,hid),sum=others.reduce((s,m)=>s+alpha(m),0),gap=360-sum,
  full=c;
  return numQ(Object.assign(T('pav','pvert','Polígono que falta',level),{prompt:`Em volta de um vértice encaixam-se, sem sobreposições nem espaços, polígonos regulares com ${others.join(', ')} lados e mais um polígono regular. Quantos lados tem esse polígono?`,figure:vertexFig(c,{gap:true}),solutionFigure:vertexFig(full,{angs:true,hl:hid}),expected:n,step:1,wrongs:[gap,n+1,n-1,n+2,n*2].filter(w=>w>0&&w!==n),
    steps:[{t:'Calcular os ângulos internos dos polígonos conhecidos',m:[others.map(m=>`${alpha(m)}^\\circ`).join('+')+`=${sum}^\\circ`]},{t:'O ângulo que falta completa 360°',m:[`360^\\circ-${sum}^\\circ=${gap}^\\circ`]},{t:'Esse ângulo é o interno do polígono: o externo é o suplementar e n = 360° ÷ externo',m:[`180^\\circ-${gap}^\\circ=${180-gap}^\\circ`,`n=\\frac{360}{${180-gap}}=${n}`]}],helps:['A soma dos ângulos internos em volta do vértice é 360°.'],tfMake:x=>`O polígono tem ${x} lados.`,meta:{kind:'pvert',others,n,gap}}))}
function qPCheck(level){const valid=Math.random()<.5;let cfg;
  if(valid)cfg=shuffle(pickValidCfg(level));else{let tries=0;do{const k=ri(3,level===1?4:5),pool=nsL(level);cfg=Array.from({length:k},()=>pick(pool));tries++}while(cfg.reduce((s,m)=>s+alpha(m),0)===360&&tries<50);if(cfg.reduce((s,m)=>s+alpha(m),0)===360)cfg=[3,3,3,3,3]}
  const sum=cfg.reduce((s,m)=>s+alpha(m),0),ok=sum===360,verdict=sum<360?`Faltam ${360-sum}°: ficaria um espaço`:sum>360?`Excede 360° em ${sum-360}°: haveria sobreposição`:'Soma 360°: encaixam';
  return choiceQ(Object.assign(T('pav','pcheck','Vértice válido?',level),{prompt:`Os polígonos regulares com ${cfg.join(', ')} lados podem encaixar-se em volta de um vértice, sem sobreposições nem espaços?`,statementTex:cfgName(cfg),answer:ok?'\\text{Sim}':'\\text{Não}',answerText:ok?'Sim':'Não',mc:{options:['Sim','Não'],correct:ok?0:1,short:true,text:true},
    solutionFigure:sum<=360?vertexFig(ok?cfg:cfg,{angs:true,gap:false}):undefined,
    steps:[{t:'Somar os ângulos internos',m:[cfg.map(m=>`${alpha(m)}^\\circ`).join('+')+`=${sum}^\\circ`]},{t:verdict,m:[]}],helps:['A soma tem de ser exatamente 360°.'],meta:{kind:'pcheck',cfg,sum,ok}}))}
function qPArch(level){const good=pickValidCfg(level),goodS=cfgName(good);let bads=[];let g=0;while(bads.length<3&&g++<400){const k=ri(3,5),pool=nsL(Math.max(level,2)),c=Array.from({length:k},()=>pick(pool));if(c.reduce((s,m)=>s+alpha(m),0)!==360){const s=cfgName(c);if(!bads.includes(s)&&s!==goodS)bads.push(s)}}
  const ch=chooseText(`\\(${goodS}\\)`,bads.map(b=>`\\(${b}\\)`),4);
  const row=s=>`${s.split('.').map(Number).map(m=>alpha(m)).join('+')}=${s.split('.').map(Number).reduce((t,m)=>t+alpha(m),0)}^\\circ`;
  return choiceQ(Object.assign(T('pav','parch','Configuração de vértice',level),{prompt:'Os números indicam os lados dos polígonos regulares que se encontram em volta de um vértice. Qual das configurações fecha o vértice, sem sobreposições nem espaços?',statementTex:'\\text{(ex.: }3.6.3.6\\text{ = triângulo, hexágono, triângulo, hexágono)}',answer:goodS,mc:{options:ch.options,correct:ch.correct},solutionFigure:vertexFig(good,{angs:true}),
    steps:[{t:'Somar os ângulos internos de cada configuração e procurar 360°',m:[row(goodS),...bads.slice(0,2).map(row)]},{t:'Só a configuração certa soma 360°',m:[goodS]}],helps:['Calcula 180° − 360°÷n para cada polígono.'],meta:{kind:'parch',good,bads}}))}
/* ───── aplicações ───── */
function qPTiles(level){const tl=pick(level===1?[20,25,30,40,50]:[10,15,20,25,30,40,50]),th=level===3?pick([tl,tl/2,tl*2].filter(x=>x>=10&&Number.isInteger(x))):tl,w=tl*ri(6,16),h=th*ri(4,12),
  W=w/100,H=h/100,N=(w/tl)*(h/th),rect=tl!==th;
  return numQ(Object.assign(T('apl','ptiles','Número de ladrilhos',level),{prompt:`Uma parede retangular de ${fmt(W)} m por ${fmt(H)} m vai ser totalmente revestida com ladrilhos ${rect?`retangulares de ${tl} cm por ${th} cm`:`quadrados de ${tl} cm de lado`}, sem cortes nem folgas. Quantos ladrilhos são necessários?`,expected:N,step:1,wrongs:[N+(w/tl),N-(h/th),(w/tl)+(h/th),N*2,Math.round(N/2)].filter(x=>x>0&&x!==N),
    steps:[{t:'Passar as medidas para centímetros',m:[`${fmtTex(W)}\\text{ m}=${w}\\text{ cm}\\quad ${fmtTex(H)}\\text{ m}=${h}\\text{ cm}`]},{t:'Número de ladrilhos em cada direção',m:[`\\frac{${w}}{${tl}}=${w/tl}\\quad\\frac{${h}}{${th}}=${h/th}`]},{t:'Multiplicar',m:[`${w/tl}\\times ${h/th}=${N}`]}],helps:['Divide cada medida da parede pela do ladrilho (na mesma unidade).'],tfMake:x=>`São necessários ${x} ladrilhos.`,meta:{kind:'ptiles',w,h,tl,th,N}}))}
function qPCost(level){const per=pick([10,12,15,20,25]),price=pick([14,18,22,25,30,36]),boxes=ri(3,12),extra=Math.random()<.65?ri(1,per-1):0,N=boxes*per-(extra?extra:0),nb=Math.ceil(N/per),cost=nb*price;
  return numQ(Object.assign(T('apl','pcost','Caixas de ladrilhos',level),{prompt:`Para pavimentar um terraço são necessários ${N} ladrilhos. Os ladrilhos vendem-se em caixas de ${per}, a ${price} € cada caixa (só se vendem caixas completas). Quanto custa a compra?`,expected:cost,unit:'€',step:price,wrongs:[Math.floor(N/per)*price,N*price,nb*price+price,Math.ceil(N/price)*per,cost-price].filter(x=>x>0&&x!==cost),
    steps:[{t:'Dividir o número de ladrilhos pelos de cada caixa',m:[`\\frac{${N}}{${per}}=${fmtTex(R2(N/per))}`]},{t:'Só se vendem caixas completas: arredondar por excesso',m:[`${nb}\\text{ caixas}`]},{t:'Custo',m:[`${nb}\\times ${price}=${cost}\\text{ €}`]}],helps:['Arredonda o número de caixas por excesso.'],tfMake:x=>`O custo é ${x}.`,meta:{kind:'pcost',N,per,price,nb,cost}}))}
function R2(x){return Math.round(x*100)/100}
/* ═════════ PROBLEMAS E CONCEITOS ═════════ */
const TFB=[
 ['O ângulo interno de um triângulo equilátero mede 60°.',true,'180° − 360° ÷ 3 = 60°.'],
 ['O hexágono regular pode pavimentar o plano sozinho.',true,'O ângulo interno é 120° e 360 ÷ 120 = 3: encaixam 3 hexágonos em cada vértice.'],
 ['O pentágono regular pode pavimentar o plano sozinho.',false,'O ângulo interno é 108° e 360 ÷ 108 não é inteiro.'],
 ['O octógono regular pode pavimentar o plano sozinho.',false,'O ângulo interno é 135° e 360 ÷ 135 não é inteiro.'],
 ['Em volta de um vértice de uma pavimentação, a soma das amplitudes dos ângulos é 360°.',true,'Os polígonos cobrem completamente o ângulo giro em volta do vértice.'],
 ['Um quadrado e dois octógonos regulares (4.8.8) fecham um vértice: 90° + 135° + 135° = 360°.',true,'A soma é 360°, por isso encaixam.'],
 ['Cinco triângulos equiláteros fecham um vértice completo.',false,'5 × 60° = 300°: faltam 60°.'],
 ['O ângulo externo de um polígono regular com n lados mede 360° ÷ n.',true,'A soma dos ângulos externos é 360° e são todos iguais.'],
 ['Num polígono regular, o ângulo ao centro e o ângulo externo têm a mesma amplitude.',true,'Ambos medem 360° ÷ n.'],
 ['O lado do hexágono regular inscrito numa circunferência é igual ao raio.',true,'O triângulo formado pelo centro e por um lado é equilátero.'],
 ['Triângulos equiláteros e quadrados podem encontrar-se no mesmo vértice, numa pavimentação.',true,'Por exemplo, 3.3.3.4.4: 3 × 60° + 2 × 90° = 360°.'],
 ['O ângulo interno de um polígono regular diminui quando aumenta o número de lados.',false,'Aumenta: 60°, 90°, 108°, 120°… aproxima-se de 180°.'],
 ['Existe um polígono regular com ângulo interno de 180°.',false,'Seria um ângulo raso: não forma um polígono.'],
 ['Seis triângulos equiláteros encaixam-se em volta de um vértice.',true,'6 × 60° = 360°.'],
 ['Se três polígonos regulares diferentes têm ângulos internos que somam 380°, encaixam-se em volta de um vértice.',false,'Só encaixam se a soma for exatamente 360°; 380° daria sobreposição.'],
 ['O ângulo ao centro correspondente ao lado de um pentágono regular inscrito mede 72°.',true,'360° ÷ 5 = 72°.']];
function qTF(level){const [s,t,e]=pick(TFB);return choiceQ({level,training:'problems',family:'tf',familyLabel:'Verdadeiro ou falso',prompt:'Indica se a afirmação é verdadeira ou falsa.',statementHtml:s,answer:t?'\\text{Verdadeira}':'\\text{Falsa}',answerText:t?'Verdadeira':'Falsa',steps:[{t:t?'Afirmação verdadeira':'Afirmação falsa',m:[],text:e}],helps:['Calcula os ângulos envolvidos.'],mc:{options:['Verdadeira','Falsa'],correct:t?0:1,short:true,text:true},tf:{prompt:'A afirmação seguinte é verdadeira.',truth:t,explain:e,static:true,statement:s},meta:{kind:'tf'}})}
function qError(level){const M=[
 ()=>{const n=pick([6,8,9,10,12]);return {stmt:`\\text{Ângulo interno do ${SIDES(n)}: }\\frac{360^\\circ}{${n}}=${ext(n)}^\\circ`,diag:`Calculou o ângulo externo (ou ao centro). O interno é 180° − ${ext(n)}° = ${alpha(n)}°.`,w:['Devia ter multiplicado por n.','Devia ter dividido 180° por n e somar 90°.'],st:[['O ângulo externo é 360° ÷ n',`\\frac{360}{${n}}=${ext(n)}^\\circ`],['O interno é o suplementar do externo',`180^\\circ-${ext(n)}^\\circ=${alpha(n)}^\\circ`]]}},
 ()=>{return {stmt:'\\text{Pentágono regular: }108^\\circ\\text{ e }360\\div 108\\approx 3{,}3\\ \\Rightarrow\\ \\text{pavimenta com 3 pentágonos por vértice}',diag:'Para pavimentar sozinho, 360° ÷ ângulo interno tem de ser inteiro; 3 pentágonos somam 324° e fica um espaço de 36°.',w:['O ângulo interno do pentágono é 120°.','Devia dividir 108 por 360.'],st:[['360 ÷ 108 não é inteiro','\\frac{360}{108}\\approx 3{,}3'],['3 pentágonos deixam um espaço','360^\\circ-3\\times 108^\\circ=36^\\circ']]}},
 ()=>{return {stmt:'\\text{Vértice 4.8.8: }4+8+8=20\\ne 360\\ \\Rightarrow\\ \\text{não encaixam}',diag:'Somou os números de lados em vez dos ângulos internos: 90° + 135° + 135° = 360°, logo encaixam.',w:['Devia ter multiplicado 4 × 8 × 8.','Está certo: 20 ≠ 360.'],st:[['Somar os ângulos internos','90^\\circ+135^\\circ+135^\\circ=360^\\circ']]}},
 ()=>{const n=pick([5,6,8,10,12]);return {stmt:`\\text{Amplitude do arco de um lado do ${SIDES(n)} inscrito: }\\frac{180^\\circ}{${n}}=${180/n}^\\circ`,diag:`A circunferência tem 360°, não 180°: o arco mede 360° ÷ ${n} = ${360/n}°.`,w:['Devia ter multiplicado 360° por n.','O arco mede o mesmo que o ângulo interno.'],st:[['A circunferência completa tem 360°',`\\frac{360}{${n}}=${360/n}^\\circ`]]}},
 ()=>{const n=pick([8,9,10,12,15,18]);return {stmt:`\\text{Ângulo ao centro de }${360/n}^\\circ:\\ n=${360/n}`,diag:`Confundiu a amplitude com o número de lados: n = 360 ÷ ${360/n} = ${n}.`,w:['Devia ter calculado 180 ÷ amplitude.','O polígono tem 360 lados.'],st:[['n = 360° ÷ amplitude',`n=\\frac{360}{${360/n}}=${n}`]]}}];
  const o=pick(M)(),opts=shuffle([[o.diag,true],...o.w.map(w=>[w,false])]);
  return choiceQ({level,training:'problems',family:'errors',familyLabel:'Análise de erros',prompt:'Um aluno resolveu como se vê abaixo. Identifica o erro cometido.',statementTex:o.stmt,answer:o.diag,answerText:o.diag,steps:o.st.map(([a,m])=>({t:a,m:[m]})),helps:['Refaz a resolução e compara.'],mc:{options:opts.map(x=>x[0]),correct:opts.findIndex(x=>x[1]),text:true},tf:null,meta:{kind:'err'}})}
/* ═════════ LABORATÓRIO ═════════ */
function labVertex(cfg){const c=cfg.filter(n=>n>=3),sum=c.reduce((s,n)=>s+alpha(n),0),gap=360-sum;let miss=null;if(gap>0&&gap<180){const e=180-gap,n=360/e;if(Number.isInteger(n)&&n>=3)miss=n}
  return{cfg:c,sum,gap,state:sum===360?'ok':sum<360?'gap':'over',miss,angles:c.map(alpha),alone:c.length?c.map(n=>Number.isInteger(360/alpha(n))):[],fig:c.length&&sum<=360?vertexFig(c,{angs:true}):(c.length?vertexFig(c,{angs:true}):'')}}
const generators={reg:l=>pick([qRAng,qRInv,qRInscr])(l),pav:l=>pick([qPOne,qPCount,qPVert,qPCheck,qPArch])(l),apl:l=>pick([qPTiles,qPCost])(l),problems:l=>pick([qTF,qError])(l)};
const familyGenerators={rang:qRAng,rinv:qRInv,rinscr:qRInscr,pone:qPOne,pcount:qPCount,pvert:qPVert,pcheck:qPCheck,parch:qPArch,ptiles:qPTiles,pcost:qPCost,tf:qTF,errors:qError};
function generate(training,level,family){return (family?familyGenerators[family]:generators[training])(level)}
root.MathLabPavimentacoes={generate,generators,familyGenerators,vertexFig,inscFig,alpha,ext,labVertex,NS,VCFG};
if(typeof module!=='undefined')module.exports=root.MathLabPavimentacoes;
})(typeof window!=='undefined'?window:globalThis);
