/* MathLab 7–9 · Teorema de Pitágoras (8.º ano) · V1 · geradores (sem DOM; testáveis em Node) */
(function(root){'use strict';
const ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,pick=a=>a[ri(0,a.length-1)];
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=ri(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const rd=v=>Math.round(v*1e6)/1e6;
const tx=v=>{v=rd(v);return Number.isInteger(v)?String(v):String(v).replace('.','{,}')};   // TeX
const tt=v=>String(rd(v)).replace('.',',');                                                 // texto
const isSq=n=>Number.isInteger(n)&&Math.sqrt(n)%1===0;
function simp(n){let k=1,m=n;for(let f=2;f*f<=m;f++)while(m%(f*f)===0){m/=f*f;k*=f}return{k,m}}
function radTex(n){if(isSq(n))return String(Math.sqrt(n));const {k,m}=simp(n);return (k===1?'':k)+`\\sqrt{${m}}`}
const TRI=[[3,4,5],[5,12,13],[6,8,10],[8,15,17],[9,12,15],[12,16,20],[7,24,25],[15,20,25],[20,21,29],[9,40,41],[10,24,26],[12,35,37],[16,30,34],[18,24,30],[21,28,35]];
const UNITS=['cm','m','dm','mm'];
const LV=['','Principiante','Intermédio','Especialista'];
let uid=0;
function base(o){return Object.assign({id:'PIT-'+(++uid)+'-'+Math.random().toString(36).slice(2,6),level:1,helps:[],steps:[],figure:null,solutionFigure:null},o)}
const ucm=u=>`\\text{ ${u}}`;
const withU=(v,u)=>`${tx(v)}${u?'\\,\\text{'+u+'}':''}`;
const txtU=(v,u)=>`${tt(v)}${u?' '+u:''}`;

/* ───── figuras ───── */
const C={stroke:'#315ee7',fill:'#eaf0ff',q:'#d9480f',ink:'#23364b',ok:'#12805c'};
const sv=(w,h,body,label)=>`<svg class="sysGraph pitFig" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${body}</svg>`;
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.size||14}" text-anchor="${o.anchor||'middle'}" font-family="Arial,sans-serif" font-weight="${o.w||600}" fill="${o.fill||C.ink}">${s}</text>`;
/* triângulo retângulo com ângulo reto à esquerda em baixo (ou espelhado) */
function triSVG(a,b,labs,opt={}){
  const W=300,H=230,pad=34,s=Math.min((W-2*pad)/a,(H-2*pad)/b),mir=!!opt.mirror;
  const X0=mir?W-pad:pad,dir=mir?-1:1,Y0=H-pad,pa=[X0+dir*a*s,Y0],pb=[X0,Y0-b*s];
  let g=`<polygon points="${X0},${Y0} ${pa[0]},${pa[1]} ${pb[0]},${pb[1]}" fill="${C.fill}" stroke="${C.stroke}" stroke-width="2.6" stroke-linejoin="round"/>`;
  const q=Math.min(14,a*s/3,b*s/3);g+=`<polyline points="${X0+dir*q},${Y0} ${X0+dir*q},${Y0-q} ${X0},${Y0-q}" fill="none" stroke="${C.ink}" stroke-width="1.6"/>`;
  const col=l=>/[a-z?]/i.test(String(l))&&String(l).includes('?')||String(l)==='x'||String(l).startsWith('x')?C.q:C.ink;
  g+=T((X0+pa[0])/2,Y0+22,labs[0],{fill:col(labs[0]),size:15});
  g+=T(X0-dir*12,(Y0+pb[1])/2+5,labs[1],{fill:col(labs[1]),size:15,anchor:mir?'start':'end'});
  const mx=(pa[0]+pb[0])/2,my=(pa[1]+pb[1])/2,nx=(pa[1]-pb[1]),ny=(pb[0]-pa[0]),nn=Math.hypot(nx,ny),sg=mir?-1:1;
  g+=T(mx+dir*Math.abs(nx)/nn*20,my-Math.abs(ny)/nn*16,labs[2],{fill:col(labs[2]),size:15,anchor:mir?'end':'start'});
  return sv(W,H,g,'Triângulo retângulo com as medidas dos lados');
}
/* quadrados sobre os lados */
function sqSVG(a,b,showVals=true){
  const c=Math.hypot(a,b),minx=-b,maxx=a+b,miny=-a,maxy=a+b,W=320,H=320,pad=14;
  const s=Math.min((W-2*pad)/(maxx-minx),(H-2*pad)/(maxy-miny)),X=x=>pad+(x-minx)*s,Y=y=>H-pad-(y-miny)*s;
  const poly=(pts,f)=>`<polygon points="${pts.map(p=>X(p[0])+','+Y(p[1])).join(' ')}" fill="${f}" stroke="${C.ink}" stroke-width="1.4"/>`;
  const cen=pts=>[pts.reduce((s,p)=>s+p[0],0)/4,pts.reduce((s,p)=>s+p[1],0)/4];
  const sA=[[0,0],[a,0],[a,-a],[0,-a]],sB=[[0,0],[0,b],[-b,b],[-b,0]],sC=[[a,0],[0,b],[b,a+b],[a+b,a]];
  let g=poly(sA,'#d9edfa')+poly(sB,'#fde9d2')+poly(sC,'#e3f4e8');
  g+=`<polygon points="${X(0)},${Y(0)} ${X(a)},${Y(0)} ${X(0)},${Y(b)}" fill="#fff" stroke="${C.stroke}" stroke-width="2.4"/>`;
  const lab=(pts,t)=>{const [cx,cy]=cen(pts);return T(X(cx),Y(cy)+5,t,{size:Math.max(11,Math.min(16,Math.sqrt(Math.abs((pts[1][0]-pts[0][0])*(pts[1][0]-pts[0][0])+(pts[1][1]-pts[0][1])*(pts[1][1]-pts[0][1])))*s/3.4))})};
  if(showVals){g+=lab(sA,`${tt(rd(a*a))}`)+lab(sB,`${tt(rd(b*b))}`)+lab(sC,`${tt(rd(a*a+b*b))}`)}
  return sv(W,H,g,'Quadrados construídos sobre os lados do triângulo retângulo');
}
/* malha com dois pontos e triângulo auxiliar */
function gridSVG(P,Q,showTri,showLabels){
  const R=Math.max(5,Math.max(...[P[0],P[1],Q[0],Q[1]].map(Math.abs))+1),W=330,H=330,pad=22,s=(W-2*pad)/(2*R),X=x=>pad+(x+R)*s,Y=y=>H-pad-(y+R)*s;let g='';
  for(let i=-R;i<=R;i++){g+=`<line x1="${X(i)}" y1="${Y(-R)}" x2="${X(i)}" y2="${Y(R)}" stroke="#e3e9f5" stroke-width=".8"/><line x1="${X(-R)}" y1="${Y(i)}" x2="${X(R)}" y2="${Y(i)}" stroke="#e3e9f5" stroke-width=".8"/>`}
  g+=`<line x1="${X(-R)}" y1="${Y(0)}" x2="${X(R)}" y2="${Y(0)}" stroke="${C.ink}" stroke-width="1.3"/><line x1="${X(0)}" y1="${Y(-R)}" x2="${X(0)}" y2="${Y(R)}" stroke="${C.ink}" stroke-width="1.3"/>`;
  for(let i=-R+1;i<R;i++)if(i){g+=T(X(i),Y(0)+12,i,{size:9,fill:'#53647d',w:400})+T(X(0)-5,Y(i)+3,i,{size:9,fill:'#53647d',w:400,anchor:'end'})}
  const M=[Q[0],P[1]];
  if(showTri){g+=`<polyline points="${X(P[0])},${Y(P[1])} ${X(M[0])},${Y(M[1])} ${X(Q[0])},${Y(Q[1])}" fill="none" stroke="#8a97ad" stroke-width="1.8" stroke-dasharray="5 4"/>`;
    if(showLabels){const dx=Math.abs(Q[0]-P[0]),dy=Math.abs(Q[1]-P[1]);if(dx)g+=T(X((P[0]+Q[0])/2),Y(P[1])+(Q[1]>P[1]?16:-8),dx,{size:12,fill:C.ok});if(dy)g+=T(X(Q[0])+(Q[0]>P[0]?-10:10),Y((P[1]+Q[1])/2)+4,dy,{size:12,fill:C.ok})}}
  g+=`<line x1="${X(P[0])}" y1="${Y(P[1])}" x2="${X(Q[0])}" y2="${Y(Q[1])}" stroke="${C.stroke}" stroke-width="2.6"/>`;
  [[P,'A'],[Q,'B']].forEach(([p,l])=>{g+=`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="4.8" fill="${C.q}" stroke="#fff" stroke-width="1.5"/>`+T(X(p[0])+9,Y(p[1])-8,`${l}(${p[0]},${p[1]})`,{size:11.5,anchor:'start',fill:C.q})});
  return sv(W,H,g,'Malha quadriculada com dois pontos A e B');
}
/* retângulo/quadrado com diagonal */
function rectSVG(w,h,labs,diagLab,sq){
  const W=300,H=220,pad=36,s=Math.min((W-2*pad)/w,(H-2*pad)/h),x0=(W-w*s)/2,y0=(H-h*s)/2;
  let g=`<rect x="${x0}" y="${y0}" width="${w*s}" height="${h*s}" fill="${C.fill}" stroke="${C.stroke}" stroke-width="2.6"/><line x1="${x0}" y1="${y0+h*s}" x2="${x0+w*s}" y2="${y0}" stroke="${C.q}" stroke-width="2.4" stroke-dasharray="6 4"/>`;
  g+=T(x0+w*s/2,y0+h*s+22,labs[0],{size:15})+T(x0-10,y0+h*s/2+5,labs[1],{size:15,anchor:'end'})+T(x0+w*s/2+8,y0+h*s/2-10,diagLab,{size:15,fill:C.q,anchor:'start'});
  return sv(W,H,g,sq?'Quadrado com a sua diagonal':'Retângulo com a sua diagonal');
}
/* triângulo isósceles com altura */
function isoSVG(m,h,labs){
  const W=300,H=240,pad=36,s=Math.min((W-2*pad)/(2*m),(H-2*pad)/h),cx=W/2,yb=H-pad,yt=yb-h*s;
  let g=`<polygon points="${cx-m*s},${yb} ${cx+m*s},${yb} ${cx},${yt}" fill="${C.fill}" stroke="${C.stroke}" stroke-width="2.6" stroke-linejoin="round"/><line x1="${cx}" y1="${yt}" x2="${cx}" y2="${yb}" stroke="${C.q}" stroke-width="2.2" stroke-dasharray="6 4"/><polyline points="${cx-11},${yb} ${cx-11},${yb-11} ${cx},${yb-11}" fill="none" stroke="${C.ink}" stroke-width="1.4"/>`;
  g+=T(cx,yb+22,labs.base,{size:15})+T(cx-m*s/2-14,(yt+yb)/2-4,labs.side,{size:15,anchor:'end'})+T(cx+8,(yt+yb)/2+5,labs.h,{size:15,fill:C.q,anchor:'start'});
  return sv(W,H,g,'Triângulo isósceles com a altura relativa à base');
}

/* ───── passos de resolução ───── */
function stepsHyp(a,b,c2,u,exact){
  const c=Math.sqrt(c2),res=[];
  res.push({t:'Identificar a hipotenusa',m:[],text:'A hipotenusa é o lado oposto ao ângulo reto (o maior lado do triângulo). Os outros dois lados são os catetos.'});
  res.push({t:'Aplicar o Teorema de Pitágoras',m:['c^2=a^2+b^2']});
  res.push({t:'Substituir os valores dos catetos',m:[`c^2=${tx(a)}^2+${tx(b)}^2=${tx(rd(a*a))}+${tx(rd(b*b))}=${tx(rd(c2))}`]});
  if(exact){const r=simp(c2);res.push({t:'Extrair a raiz quadrada (c > 0)',m:[`c=\\sqrt{${tx(c2)}}`+(r.k>1?`=\\sqrt{${r.k*r.k}\\times ${r.m}}=${radTex(c2)}`:'')]});
    res.push({t:'Valor aproximado às décimas',m:[`c\\approx ${tx(Math.round(c*10)/10)}`+(u?`\\,\\text{${u}}`:'')]})}
  else res.push({t:'Extrair a raiz quadrada (c > 0)',m:[`c=\\sqrt{${tx(c2)}}=${tx(c)}`]});
  return res}
function stepsLeg(a,c,x2,u,exact,name='b'){ // cateto desconhecido b: b²=c²−a²
  const x=Math.sqrt(x2),res=[];
  res.push({t:'Identificar a hipotenusa',m:[],text:`A hipotenusa mede ${tt(c)}${u?' '+u:''} (é o lado oposto ao ângulo reto). O lado que procuramos é um cateto.`});
  res.push({t:'Aplicar o Teorema de Pitágoras',m:['c^2=a^2+b^2','b^2=c^2-a^2']});
  res.push({t:'Substituir os valores conhecidos',m:[`b^2=${tx(c)}^2-${tx(a)}^2=${tx(rd(c*c))}-${tx(rd(a*a))}=${tx(rd(x2))}`]});
  if(exact){const r=simp(Math.round(x2));res.push({t:'Extrair a raiz quadrada (b > 0)',m:[`b=\\sqrt{${tx(x2)}}`+(r.k>1?`=\\sqrt{${r.k*r.k}\\times ${r.m}}=${radTex(Math.round(x2))}`:'')]});
    res.push({t:'Valor aproximado às décimas',m:[`b\\approx ${tx(Math.round(x*10)/10)}`+(u?`\\,\\text{${u}}`:'')]})}
  else res.push({t:'Extrair a raiz quadrada (b > 0)',m:[`b=\\sqrt{${tx(x2)}}=${tx(x)}`]});
  return res}

/* ───── opções numéricas ───── */
function numOptions(correct,cands,u,exactFmt){
  const seen=new Set([rd(correct)]),out=[{v:correct,ok:true}];
  for(const v of shuffle(cands)){const r=Math.round(v*10)/10;if(!(r>0)||seen.has(r))continue;seen.add(r);out.push({v:r,ok:false});if(out.length>=4)break}
  let k=1;while(out.length<4){for(const v of [correct+k,correct-k]){const r=rd(v);if(r>0&&!seen.has(r)&&out.length<4){seen.add(r);out.push({v:r,ok:false})}}k++}
  const sh=shuffle(out);return{options:sh.map(o=>exactFmt?exactFmt(o.v):txtU(o.v,u)),correct:sh.findIndex(o=>o.ok),text:true}}
/* opções em radical (por valor de c²) */
function radOptions(n2,cands,u){
  const seen=new Set([n2]),out=[{n:n2,ok:true}];
  for(const v of shuffle(cands)){const n=Math.round(v);if(n<=0||seen.has(n)||Math.abs(Math.sqrt(n)-Math.sqrt(n2))<1e-9)continue;seen.add(n);out.push({n,ok:false});if(out.length>=4)break}
  let k=1;while(out.length<4){const n=n2+k*pick([1,2,3]);k++;if(n>0&&!seen.has(n)){seen.add(n);out.push({n,ok:false})}}
  const sh=shuffle(out);return{options:sh.map(o=>`\\(${radTex(o.n)}${u?'\\,\\text{'+u+'}':''}\\)`),correct:sh.findIndex(o=>o.ok)}}

/* ───── escolha de medidas ───── */
function triple(level){
  if(level===1){const t=pick(TRI.slice(0,8));return{a:t[0],b:t[1],c:t[2]}}
  if(level===2){const t=pick(TRI);const k=pick([1,1,0.5,0.1,2,0.5,0.1]);const f=k===0.1&&t[2]>30?1:k;const r=[t[0],t[1],t[2]].map(v=>rd(v*f));if(f===0.5&&t.some(v=>v%2&&false))return triple(level);
    const ok=r.every(v=>rd(v*10)%1===0||f===0.5);return ok?{a:r[0],b:r[1],c:r[2]}:{a:t[0],b:t[1],c:t[2]}}
  const t=pick(TRI);return{a:t[0],b:t[1],c:t[2]}}
function nonSquarePair(level){ // catetos inteiros com a²+b² não quadrado perfeito
  for(let i=0;i<300;i++){const a=ri(2,level===3?12:9),b=ri(2,level===3?12:9),n=a*a+b*b;if(a!==b&&Math.max(a,b)/Math.min(a,b)<=3&&!isSq(n)&&(i<150?simp(n).k>1:true))return{a,b,n}}
  return{a:2,b:5,n:29}}
const swapP=()=>Math.random()<.5;

/* ───── perguntas ───── */
function qHyp(level){
  const u=pick(UNITS);
  if(level===3&&Math.random()<.8){const {a,b,n}=nonSquarePair(3),A=swapP()?a:b,B=A===a?b:a,mir=Math.random()<.5,c=Math.sqrt(n),ex=simp(n).k>1;
    const ask=Math.random()<.5;
    const q=base({level,training:'calc',family:'hyp-exact',familyLabel:'Hipotenusa (valor exato)',
      prompt:ask?`Determina o valor exato de x, em ${u}, na forma mais simples.`:`Determina o valor de x, em ${u}, arredondado às décimas.`,
      statementHtml:`Considera o triângulo retângulo da figura (medidas em ${u}).`,figure:triSVG(A,B,[A,B,'x'],{mirror:mir}),solutionFigure:sqSVG(A,B),
      inputKind:ask?'choice':'number',steps:stepsHyp(A,B,n,u,true),unit:u,expected:Math.round(c*10)/10,
      answer:ask?`x=${radTex(n)}\\,\\text{${u}}`:`x\\approx ${tx(Math.round(c*10)/10)}\\,\\text{${u}}`,
      helps:['x é a hipotenusa (opõe-se ao ângulo reto). Usa \\(c^2=a^2+b^2\\).','Calcula \\(a^2+b^2\\) e depois extrai a raiz quadrada.'],
      mc:radOptions(n,[Math.abs(A*A-B*B),(A+B)*(A+B),A+B,n+A,2*n],u),
      fill:{prompt:`Determina x, em ${u}, arredondado às décimas.`,expected:Math.round(c*10)/10},
      tf:(()=>{const ok=Math.random()<.5,v=ok?n:pick([A+B,n+1,Math.abs(A*A-B*B)||n+2]);return{prompt:`Verdadeiro ou falso: \\(x=${radTex(v)}\\,\\text{${u}}\\).`,truth:ok&&true||(v===n),explain:null}})()});
    if(!ask){q.mc=numOptions(Math.round(c*10)/10,[A+B,Math.round(Math.sqrt(Math.abs(A*A-B*B))*10)/10,n,Math.round(c*10)/10+0.1,Math.round(c*10)/10-0.1],u)}
    return q}
  const t=triple(level),A=t.a,B=t.b,Cc=t.c,sw=swapP(),a=sw?A:B,b=sw?B:A,mir=Math.random()<.5;
  const c2=rd(a*a+b*b);
  return base({level,training:'calc',family:'hyp',familyLabel:'Calcular a hipotenusa',
    prompt:`Determina o valor de x, em ${u}.`,statementHtml:`Considera o triângulo retângulo da figura (medidas em ${u}).`,figure:triSVG(a,b,[tx(a),tx(b),'x'],{mirror:mir}),solutionFigure:sqSVG(a,b),
    inputKind:'number',expected:Cc,unit:u,steps:stepsHyp(a,b,c2,u,false),answer:`x=${tx(Cc)}\\,\\text{${u}}`,
    helps:['x é a hipotenusa: o lado oposto ao ângulo reto. Usa \\(c^2=a^2+b^2\\).','Soma os quadrados dos catetos e extrai a raiz quadrada do resultado.'],
    mc:numOptions(Cc,[rd(a+b),c2,Math.sqrt(Math.abs(b*b-a*a))||Cc+2,rd(Cc+1),rd(Cc-1)],u),
    fill:{prompt:`Determina o valor de x (só o número, em ${u}).`,expected:Cc},
    tf:(()=>{const ok=Math.random()<.5,v=ok?Cc:pick([rd(a+b),rd(Cc+1),rd(Cc-1)]);return{prompt:`Verdadeiro ou falso: \\(x=${tx(v)}\\,\\text{${u}}\\).`,truth:ok,explain:null}})()});
}
function qLeg(level){
  const u=pick(UNITS);
  if(level===3&&Math.random()<.75){ // c inteiro, cateto irracional
    let a,c,n;for(let i=0;i<300;i++){c=ri(5,15);a=ri(2,c-1);n=c*c-a*a;if(n>0&&!isSq(n)&&Math.sqrt(n)/a<=3&&a/Math.sqrt(n)<=3&&(i<150?simp(n).k>1:true))break}
    const ask=Math.random()<.5,mir=Math.random()<.5,x=Math.sqrt(n),xr=Math.round(x*10)/10;
    const q=base({level,training:'calc',family:'leg-exact',familyLabel:'Cateto (valor exato)',
      prompt:ask?`Determina o valor exato de x, em ${u}, na forma mais simples.`:`Determina o valor de x, em ${u}, arredondado às décimas.`,
      statementHtml:`Considera o triângulo retângulo da figura (medidas em ${u}).`,figure:triSVG(a,Math.sqrt(n),[a,'x',c],{mirror:mir,scaleB:1}),solutionFigure:sqSVG(a,Math.sqrt(n)),
      inputKind:ask?'choice':'number',expected:xr,unit:u,steps:stepsLeg(a,c,n,u,true,'x').map(s=>({...s,m:s.m.map(m=>m.replace(/\bb\b/g,'x').replace(/b\^2/g,'x^2'))})),
      answer:ask?`x=${radTex(n)}\\,\\text{${u}}`:`x\\approx ${tx(xr)}\\,\\text{${u}}`,
      helps:['A hipotenusa é o lado de maior medida (oposto ao ângulo reto). Aqui, x é um cateto.','Usa \\(x^2=c^2-a^2\\) (subtrai!).'],
      mc:radOptions(n,[c*c+a*a,(c-a)*(c-a),c-a,n+a,Math.round(Math.pow(c-a,2))],u),
      fill:{prompt:`Determina x, em ${u}, arredondado às décimas.`,expected:xr},
      tf:(()=>{const ok=Math.random()<.5,v=ok?n:pick([c*c+a*a,c-a,n+1]);return{prompt:`Verdadeiro ou falso: \\(x=${radTex(v)}\\,\\text{${u}}\\).`,truth:v===n,explain:null}})()});
    if(!ask)q.mc=numOptions(xr,[Math.round(Math.sqrt(c*c+a*a)*10)/10,c-a,n,xr+0.1,xr-0.1],u);
    return q}
  const t=triple(level),sw=swapP(),a=sw?t.a:t.b,x=sw?t.b:t.a,c=t.c,mir=Math.random()<.5,x2=rd(c*c-a*a);
  return base({level,training:'calc',family:'leg',familyLabel:'Calcular um cateto',
    prompt:`Determina o valor de x, em ${u}.`,statementHtml:`Considera o triângulo retângulo da figura (medidas em ${u}).`,figure:triSVG(a,x,[tx(a),'x',tx(c)],{mirror:mir}),solutionFigure:sqSVG(a,x),
    inputKind:'number',expected:x,unit:u,steps:stepsLeg(a,c,x2,u,false).map(s=>({...s,m:s.m.map(m=>m.replace(/b\^2/g,'x^2').replace(/\bb=/g,'x='))})),answer:`x=${tx(x)}\\,\\text{${u}}`,
    helps:['Atenção: a hipotenusa (lado oposto ao ângulo reto) é o lado de maior medida. Aqui, x é um cateto.','Usa \\(x^2=c^2-a^2\\): subtrai o quadrado do cateto conhecido ao quadrado da hipotenusa.'],
    mc:numOptions(x,[rd(Math.sqrt(c*c+a*a)),rd(c-a),x2,rd(x+1),rd(x-1)],u),
    fill:{prompt:`Determina o valor de x (só o número, em ${u}).`,expected:x},
    tf:(()=>{const ok=Math.random()<.5,v=ok?x:pick([rd(c-a),rd(x+1),rd(x-1)]);return{prompt:`Verdadeiro ou falso: \\(x=${tx(v)}\\,\\text{${u}}\\).`,truth:v===x,explain:null}})()});
}

/* recíproco */
function qRecip(level){
  const u=pick(UNITS);let a,b,c,ok=Math.random()<.5,rad=false;
  if(level===3&&Math.random()<.4){ // lados com radicais
    const p=ri(2,8),q=ri(2,8);if(p===q)return qRecip(level);rad=true;a=Math.sqrt(p);b=Math.sqrt(q);c=Math.sqrt(p+q);
    const sides=ok?[p,q,p+q]:[p,q,p+q+pick([1,2,-1])];const [s1,s2,s3]=sides;
    const arr=shuffle([[s1,0],[s2,0],[s3,0]].map(x=>x[0]));const mx=Math.max(...arr),others=arr.filter((v,i)=>i!==arr.indexOf(mx));
    const right=others[0]+others[1]===mx;
    const lbl=arr.map(v=>`\\sqrt{${v}}`).join('\\ ,\\ ');
    const steps=[{t:'Identificar o maior lado',m:[`\\sqrt{${mx}}\\ \\text{é o maior}`.replace('\\text{é o maior}','\\ (\\text{maior lado})')]},{t:'Comparar o quadrado do maior lado com a soma dos quadrados dos outros dois',m:[`(\\sqrt{${others[0]}})^2+(\\sqrt{${others[1]}})^2=${others[0]}+${others[1]}=${others[0]+others[1]}`,`(\\sqrt{${mx}})^2=${mx}`]},{t:'Conclusão',m:[],text:right?'Como as duas quantidades são iguais, o triângulo é retângulo (recíproco do Teorema de Pitágoras).':'Como as duas quantidades são diferentes, o triângulo não é retângulo.'}];
    return recipQ(level,`\\sqrt{${arr[0]}}\\ \\text{e}\\ \\sqrt{${arr[1]}}\\ \\text{e}\\ \\sqrt{${arr[2]}}`.replace(/\\ \\text\{e\}\\ /g,',\\ '),right,steps,u,null,true)}
  const t=pick(TRI.slice(0,level===1?8:15));let k=level===1?1:pick([1,1,0.5,0.1,2]);if(k===0.1&&t[2]>30)k=1;
  a=rd(t[0]*k);b=rd(t[1]*k);c=rd(t[2]*k);
  if(!ok){const d=pick([0.1,0.2,1,2,-1]),dd=k===1?pick([1,2,-1]):pick([d]);const m=pick(['c','b','a']);
    if(m==='c')c=rd(c+(k>=1?pick([1,2,-1]):pick([0.1,0.2])));else if(m==='b')b=rd(b+(k>=1?pick([1,-1,2]):pick([0.1,-0.1])));else a=rd(a+(k>=1?pick([1,-1]):pick([0.1,-0.1])));
    if(a<=0||b<=0)return qRecip(level)}
  const sides=shuffle([a,b,c]),mx=Math.max(...sides),others=sides.filter((v,i)=>i!==sides.indexOf(mx)),s1=rd(others[0]*others[0]),s2=rd(others[1]*others[1]),sum=rd(s1+s2),mq=rd(mx*mx),right=Math.abs(sum-mq)<1e-9;
  if(others[0]+others[1]<=mx)return qRecip(level);
  const steps=[{t:'Identificar o maior lado',m:[],text:`O maior lado mede ${tt(mx)} ${u}: seria a hipotenusa.`},
    {t:'Calcular a soma dos quadrados dos outros dois lados',m:[`${tx(others[0])}^2+${tx(others[1])}^2=${tx(s1)}+${tx(s2)}=${tx(sum)}`]},
    {t:'Calcular o quadrado do maior lado',m:[`${tx(mx)}^2=${tx(mq)}`]},
    {t:'Conclusão',m:[],text:right?`Como \\(${tx(sum)}=${tx(mq)}\\), o triângulo é retângulo (recíproco do Teorema de Pitágoras).`:`Como \\(${tx(sum)}\\neq ${tx(mq)}\\), o triângulo não é retângulo.`}];
  return recipQ(level,sides.map(v=>tx(v)+'\\ \\text{'+u+'}').join(',\\ '),right,steps,u,{sides,mx},false)}
function recipQ(level,listTex,right,steps,u,info,rad){
  const st=`\\text{Lados: }${listTex}`.replace('\\text{Lados: }','');
  return base({level,training:'recip',family:rad?'recip-rad':'recip',familyLabel:'Será retângulo? (recíproco)',
    prompt:'Um triângulo tem lados com as medidas indicadas. Será um triângulo retângulo? Justifica com o Teorema de Pitágoras.',
    statementTex:`\\text{Medidas dos lados:}\\quad ${st}`,inputKind:'choice',answer:right?'\\text{É um triângulo retângulo}':'\\text{Não é um triângulo retângulo}',answerText:right?'É um triângulo retângulo.':'Não é um triângulo retângulo.',steps,
    helps:['Se o triângulo for retângulo, a hipotenusa é o maior lado. Verifica se \\(c^2=a^2+b^2\\) com c o maior lado.','Compara o quadrado do maior lado com a soma dos quadrados dos outros dois.'],
    mc:{options:['É um triângulo retângulo','Não é um triângulo retângulo'],correct:right?0:1,text:true},
    tf:{prompt:'Verdadeiro ou falso: com estas medidas é possível construir um triângulo retângulo.',truth:right,explain:null,statementOnly:false}})}

/* figuras */
function qFig(level){
  const kind=pick(level===1?['rect','rect','grid']:['sq','rect','iso','grid','eq']);
  const u=pick(UNITS);
  if(kind==='sq'){const a=level===3?ri(2,9):ri(2,8),n=2*a*a;
    return base({level,training:'geom',family:'fig-square',familyLabel:'Diagonal do quadrado',prompt:`Qual é o comprimento da diagonal do quadrado, em ${u}? Indica o valor exato.`,statementHtml:`Quadrado de lado ${a} ${u}.`,
      figure:rectSVG(1,1,[String(a),String(a)],'d',true),inputKind:'choice',answer:`d=${a}\\sqrt{2}\\,\\text{${u}}`,
      steps:[{t:'A diagonal divide o quadrado em dois triângulos retângulos isósceles',m:[],text:'Os catetos são os lados do quadrado e a diagonal é a hipotenusa.'},{t:'Aplicar o Teorema de Pitágoras',m:[`d^2=${a}^2+${a}^2=${a*a}+${a*a}=${n}`]},{t:'Extrair a raiz quadrada',m:[`d=\\sqrt{${n}}=${radTex(n)}`]},{t:'Valor aproximado às décimas',m:[`d\\approx ${tx(Math.round(Math.sqrt(n)*10)/10)}\\,\\text{${u}}`]}],
      helps:['A diagonal é a hipotenusa de um triângulo retângulo cujos catetos são dois lados do quadrado.'],
      mc:radOptions(n,[a*a,2*a,a+a+a,4*a*a,a*a+1],u),tf:null})}
  if(kind==='rect'||kind==='eq0'){const t=triple(Math.min(level,2)),sw=swapP(),w=sw?t.a:t.b,h=sw?t.b:t.a,d=t.c;
    return base({level,training:'geom',family:'fig-rect',familyLabel:'Diagonal do retângulo',prompt:`Determina o comprimento da diagonal do retângulo, em ${u}.`,statementHtml:`Retângulo com ${tt(w)} ${u} de comprimento e ${tt(h)} ${u} de largura.`,
      figure:rectSVG(w,h,[tx(w),tx(h)],'d'),inputKind:'number',expected:d,unit:u,answer:`d=${tx(d)}\\,\\text{${u}}`,
      steps:[{t:'A diagonal divide o retângulo em dois triângulos retângulos',m:[],text:'Os catetos são o comprimento e a largura; a diagonal é a hipotenusa.'},{t:'Aplicar o Teorema de Pitágoras',m:[`d^2=${tx(w)}^2+${tx(h)}^2=${tx(rd(w*w))}+${tx(rd(h*h))}=${tx(rd(w*w+h*h))}`]},{t:'Extrair a raiz quadrada',m:[`d=\\sqrt{${tx(rd(w*w+h*h))}}=${tx(d)}`]}],
      helps:['A diagonal é a hipotenusa de um triângulo retângulo cujos catetos são os lados do retângulo.'],
      mc:numOptions(d,[rd(w+h),rd(w*w+h*h),rd(d+1),rd(d-1)],u),fill:{prompt:`Determina o comprimento da diagonal (só o número, em ${u}).`,expected:d},tf:null})}
  if(kind==='iso'){const t=pick(TRI.slice(0,8).filter(x=>x[0]<x[1])),m=pick([t[0],t[1]]),h=m===t[0]?t[1]:t[0],l=t[2];
    return base({level,training:'geom',family:'fig-iso',familyLabel:'Altura de um triângulo isósceles',prompt:`Determina a altura h do triângulo, em ${u}.`,statementHtml:`Triângulo isósceles com lados iguais de ${l} ${u} e base de ${2*m} ${u}. A altura relativa à base divide-a ao meio.`,
      figure:isoSVG(m,h,{base:String(2*m),side:String(l),h:'h'}),inputKind:'number',expected:h,unit:u,answer:`h=${h}\\,\\text{${u}}`,
      steps:[{t:'A altura divide a base ao meio',m:[`${2*m}\\div 2=${m}`]},{t:'Formar um triângulo retângulo: hipotenusa = lado igual; catetos = h e metade da base',m:[`${l}^2=h^2+${m}^2`,`h^2=${l*l}-${m*m}=${l*l-m*m}`]},{t:'Extrair a raiz quadrada',m:[`h=\\sqrt{${l*l-m*m}}=${h}`]}],
      helps:['A altura de um triângulo isósceles relativa à base cai no ponto médio da base.','Forma um triângulo retângulo: a hipotenusa é um dos lados iguais.'],
      mc:numOptions(h,[l-m,l+m,l*l-m*m,h+1,h-1],u),fill:{prompt:`Determina a altura (só o número, em ${u}).`,expected:h},tf:null})}
  if(kind==='eq'){const m=ri(1,6),l=2*m,n=3*m*m;
    return base({level,training:'geom',family:'fig-eq',familyLabel:'Altura de um triângulo equilátero',prompt:`Determina o valor exato da altura do triângulo equilátero, em ${u}.`,statementHtml:`Triângulo equilátero de lado ${l} ${u}. A altura divide a base ao meio.`,
      figure:isoSVG(m,Math.sqrt(3)*m,{base:String(l),side:String(l),h:'h'}),inputKind:'choice',answer:`h=${radTex(n)}\\,\\text{${u}}`,
      steps:[{t:'A altura divide a base ao meio',m:[`${l}\\div 2=${m}`]},{t:'Aplicar o Teorema de Pitágoras',m:[`${l}^2=h^2+${m}^2`,`h^2=${l*l}-${m*m}=${n}`]},{t:'Extrair a raiz quadrada',m:[`h=\\sqrt{${n}}=${radTex(n)}`]},{t:'Valor aproximado às décimas',m:[`h\\approx ${tx(Math.round(Math.sqrt(n)*10)/10)}\\,\\text{${u}}`]}],
      helps:['Forma um triângulo retângulo: a hipotenusa é o lado do triângulo, um cateto é metade da base.'],
      mc:radOptions(n,[l*l+m*m,l*l,m*m,l*l-m,2*n],u),tf:null})}
  // grelha
  let P,Q,dx,dy,n;do{P=[ri(-5,5),ri(-5,5)];dx=ri(1,level===3?7:5);dy=ri(1,level===3?7:5);if(level<3&&Math.random()<.7){const t=pick([[3,4],[4,3]]);dx=t[0];dy=t[1]}
    Q=[P[0]+dx*pick([-1,1]),P[1]+dy*pick([-1,1])];n=dx*dx+dy*dy}while(Math.abs(Q[0])>6||Math.abs(Q[1])>6);
  const sq=isSq(n);
  return base({level,training:'geom',family:'fig-grid',familyLabel:'Distância entre dois pontos',prompt:sq?'Determina a distância entre os pontos A e B (uma unidade da malha).':'Determina a distância exata entre os pontos A e B (uma unidade da malha).',
    statementHtml:`Dados os pontos A(${P[0]}, ${P[1]}) e B(${Q[0]}, ${Q[1]}).`,figure:gridSVG(P,Q,false),solutionFigure:gridSVG(P,Q,true,true),inputKind:sq?'number':'choice',expected:Math.sqrt(n),unit:'',
    answer:`d=${radTex(n)}`,steps:[{t:'Construir um triângulo retângulo com os catetos paralelos aos eixos',m:[`\\Delta x=|${Q[0]}-${N(P[0])}|=${dx}`,`\\Delta y=|${Q[1]}-${N(P[1])}|=${dy}`]},{t:'Aplicar o Teorema de Pitágoras',m:[`d^2=${dx}^2+${dy}^2=${dx*dx}+${dy*dy}=${n}`]},{t:'Extrair a raiz quadrada',m:[`d=\\sqrt{${n}}${sq?'='+Math.sqrt(n):(simp(n).k>1?'='+radTex(n):'')}`]}],
    helps:['Conta os quadrados na horizontal e na vertical: são os catetos de um triângulo retângulo. A distância AB é a hipotenusa.'],
    mc:sq?numOptions(Math.sqrt(n),[dx+dy,n,Math.sqrt(n)+1,Math.sqrt(n)-1],''):radOptions(n,[dx+dy,(dx+dy)*(dx+dy),n+1,Math.abs(dx*dx-dy*dy),n*2],''),
    fill:sq?{prompt:'Determina a distância AB (só o número).',expected:Math.sqrt(n)}:null,tf:null})
}
const N=n=>n<0?`(${n})`:String(n);

/* problemas */
const PR={};
PR.ladder=l=>{const t=pick(TRI.slice(0,8)),sw=swapP(),base_=sw?t[0]:t[1],h=sw?t[1]:t[0],L=t[2],ask=pick(['h','b']);
  const [kn,un]=ask==='h'?[base_,h]:[h,base_];
  return pq(l,'escada',`Uma escada de ${L} m está encostada a uma parede vertical. ${ask==='h'?`O pé da escada está a ${base_} m da parede. A que altura da parede chega a escada?`:`O topo da escada está a ${h} m do chão. A que distância da parede está o pé da escada?`}`,un,'m',[`\\text{escada (hipotenusa)}=${L}`,`\\text{dado}=${kn}`],{c:L,known:kn,x:un},false)};
PR.field=l=>{const t=pick(TRI.slice(0,8)),w=t[0],h=t[1],d=t[2];
  return pq(l,'campo',`Um campo retangular tem ${w*10} m de comprimento e ${h*10} m de largura. Um atleta corre ao longo da diagonal. Quantos metros percorre?`,d*10,'m',[`${w*10}`,`${h*10}`],{a:w*10,b:h*10,x:d*10},true)};
PR.ship=l=>{const t=pick(TRI.slice(0,8)),a=t[0]*(l>1?2:1),b=t[1]*(l>1?2:1),d=t[2]*(l>1?2:1);
  return pq(l,'barco',`Um barco navega ${a} km para norte e depois ${b} km para este. A que distância em linha reta está do ponto de partida?`,d,'km',[`${a}`,`${b}`],{a,b,x:d},true)};
PR.pole=l=>{const t=pick(TRI.slice(0,8)),h=t[1],b=t[0],c=t[2];
  return pq(l,'mastro',`Um mastro vertical de ${h} m é segurado por um cabo preso no topo e fixo no chão a ${b} m da base do mastro. Qual é o comprimento do cabo, em metros?`,c,'m',[`${h}`,`${b}`],{a:h,b:b,x:c},true)};
PR.ramp=l=>{const t=pick(TRI.slice(0,8)),hh=t[0],hor=t[1],len=t[2],ask=pick(['len','hor']);
  return ask==='len'?pq(l,'rampa',`Uma rampa sobe ${hh} m de altura e avança ${hor} m na horizontal. Qual é o comprimento da rampa, em metros?`,len,'m',[`${hh}`,`${hor}`],{a:hh,b:hor,x:len},true)
   :pq(l,'rampa2',`Uma rampa com ${len} m de comprimento sobe ${hh} m de altura. Qual é a distância horizontal que ocupa, em metros?`,hor,'m',[`${len}`,`${hh}`],{c:len,known:hh,x:hor},false)};
PR.tv=l=>{const t=pick(TRI.slice(0,8)),w=t[0]*10,h=t[1]*10,d=t[2]*10;
  return pq(l,'ecra',`Um ecrã retangular tem ${w} cm de largura e ${h} cm de altura. Qual é o comprimento da sua diagonal, em centímetros?`,d,'cm',[`${w}`,`${h}`],{a:w,b:h,x:d},true)};
PR.sq=l=>{const a=ri(3,9),n=2*a*a;return base({level:l,training:'problems',family:'problem-quadrado',familyLabel:'Problema',prompt:'Resolve o problema.',statementHtml:`Uma toalha quadrada tem ${a} dm de lado. Qual é o comprimento da diagonal, em dm? Indica o valor exato.`,inputKind:'choice',answer:`d=${a}\\sqrt{2}\\,\\text{dm}`,answerText:`${a}√2 dm`,steps:[{t:'Esboçar a figura e identificar o triângulo retângulo',m:[],text:'A diagonal é a hipotenusa de um triângulo cujos catetos são dois lados do quadrado.'},{t:'Aplicar o Teorema de Pitágoras',m:[`d^2=${a}^2+${a}^2=${n}`]},{t:'Extrair a raiz quadrada',m:[`d=\\sqrt{${n}}=${radTex(n)}`]},{t:'Responder no contexto',m:[],text:`A diagonal mede ${a}√2 dm (≈ ${tt(Math.round(Math.sqrt(n)*10)/10)} dm).`}],helps:['A diagonal é a hipotenusa de um triângulo retângulo.'],mc:radOptions(n,[a*a,2*a,4*a*a,n+1],'dm'),tf:null})};
function pq(level,fam,text,ans,unit,given,info,hyp){
  const steps=[{t:'Fazer um esboço e identificar o triângulo retângulo',m:[],text:'Desenha a situação: o triângulo retângulo tem o ângulo reto onde a parede e o chão (ou os lados do percurso) se encontram.'}];
  if(hyp)steps.push({t:'A incógnita é a hipotenusa',m:[`x^2=${info.a}^2+${info.b}^2=${info.a*info.a}+${info.b*info.b}=${info.a*info.a+info.b*info.b}`]},{t:'Extrair a raiz quadrada',m:[`x=\\sqrt{${info.a*info.a+info.b*info.b}}=${ans}`]});
  else steps.push({t:'A incógnita é um cateto',m:[`x^2=${info.c}^2-${info.known}^2=${info.c*info.c}-${info.known*info.known}=${info.c*info.c-info.known*info.known}`]},{t:'Extrair a raiz quadrada',m:[`x=\\sqrt{${info.c*info.c-info.known*info.known}}=${ans}`]});
  steps.push({t:'Responder no contexto do problema',m:[],text:`Resposta: ${ans} ${unit}.`});
  const cand=hyp?[info.a+info.b,info.a*info.a+info.b*info.b,Math.abs(info.a-info.b),ans+1,ans-1]:[info.c-info.known,Math.sqrt(info.c*info.c+info.known*info.known),ans+1,ans-1];
  return base({level,training:'problems',family:'problem-'+fam,familyLabel:'Problema',prompt:'Resolve o problema. Faz um esboço e identifica o triângulo retângulo.',statementHtml:text,inputKind:'number',expected:ans,unit,answer:`\\text{${tt(ans)} ${unit}}`,answerText:`${tt(ans)} ${unit}`,steps,
    helps:['Desenha o esboço e marca o ângulo reto. Decide se a incógnita é a hipotenusa ou um cateto.','Hipotenusa: soma os quadrados dos catetos. Cateto: subtrai.'],
    mc:numOptions(ans,cand.map(rd),unit),fill:{prompt:'Resolve o problema (só o número).',expected:ans},tf:null})}
function qProblem(level){const pool=level===1?['ladder','ship','pole','ramp']:level===2?['field','ladder','tv','ramp','ship','pole']:['sq','tv','field','ramp','ladder','sq'];return PR[pick(pool)](level)}

/* conceitos */
const TF=[
 ['O Teorema de Pitágoras aplica-se a qualquer triângulo.',false,'Só se aplica a triângulos retângulos.'],
 ['Num triângulo retângulo, a hipotenusa é o lado de maior comprimento.',true,'A hipotenusa opõe-se ao ângulo reto, o maior ângulo do triângulo, logo é o maior lado.'],
 ['Se um triângulo tem lados de medidas 3, 4 e 5, então é retângulo.',true,'\\(3^2+4^2=9+16=25=5^2\\): pelo recíproco do Teorema de Pitágoras, é retângulo.'],
 ['Se um triângulo tem lados de medidas 4, 5 e 6, então é retângulo.',false,'\\(4^2+5^2=41\\neq 36=6^2\\).'],
 ['Num triângulo retângulo de hipotenusa c e catetos a e b, tem-se \\(c=a+b\\).',false,'A igualdade correta é \\(c^2=a^2+b^2\\). Em qualquer triângulo, c < a + b.'],
 ['Num triângulo retângulo, o quadrado da hipotenusa é igual à soma dos quadrados dos catetos.',true,'É o enunciado do Teorema de Pitágoras.'],
 ['Os números 5, 12 e 13 formam um terno pitagórico.',true,'\\(5^2+12^2=25+144=169=13^2\\).'],
 ['Se \\(c^2=a^2+b^2\\), o ângulo oposto ao lado c é reto.',true,'É o recíproco do Teorema de Pitágoras.'],
 ['A diagonal de um quadrado de lado 1 mede 2.',false,'\\(d^2=1^2+1^2=2\\), logo \\(d=\\sqrt{2}\\approx 1{,}41\\).'],
 ['Num triângulo retângulo, um cateto pode ser maior do que a hipotenusa.',false,'A hipotenusa é sempre o maior lado.'],
 ['Se os catetos de um triângulo retângulo medem 6 e 8, a hipotenusa mede 10.',true,'\\(6^2+8^2=100\\) e \\(\\sqrt{100}=10\\).'],
 ['Para calcular um cateto, somam-se os quadrados da hipotenusa e do outro cateto.',false,'Calcula-se um cateto subtraindo: \\(b^2=c^2-a^2\\).']];
function qConceptTF(level){const [s,t,e]=pick(TF);
  return base({level,training:'recip',family:'concept-tf',familyLabel:'Verdadeiro ou falso',prompt:'Indica se a afirmação é verdadeira ou falsa.',statementHtml:s,inputKind:'choice',answer:t?'\\text{Verdadeira}':'\\text{Falsa}',answerText:t?'Verdadeira':'Falsa',steps:[{t:t?'Afirmação verdadeira':'Afirmação falsa',m:[],text:e}],helps:['Pensa no enunciado do Teorema de Pitágoras e no seu recíproco.'],mc:{options:['Verdadeira','Falsa'],correct:t?0:1,short:true},tf:{prompt:'Indica se a afirmação é verdadeira ou falsa.',truth:t,explain:e,statement:s,static:true}})}
function qError(level){
  const kind=pick(['sum','root','legplus','square','which']);let stmt,diag,wr,steps;
  const t=pick(TRI.slice(0,6)),a=t[0],b=t[1],c=t[2];
  if(kind==='sum'){stmt=`c^2=${a}^2+${b}^2\\ \\Rightarrow\\ c=${a}+${b}=${a+b}`;diag='Somou os catetos em vez de extrair a raiz quadrada de \\(a^2+b^2\\).';wr=['Usou \\(c^2=a^2-b^2\\).','Esqueceu-se de elevar os catetos ao quadrado.','Trocou a hipotenusa por um cateto.'];steps=[{t:'Calcular a soma dos quadrados',m:[`c^2=${a}^2+${b}^2=${a*a}+${b*b}=${a*a+b*b}`]},{t:'Extrair a raiz quadrada',m:[`c=\\sqrt{${a*a+b*b}}=${c}`]}]}
  else if(kind==='root'){stmt=`c^2=${a}^2+${b}^2=${a*a+b*b}\\ \\Rightarrow\\ c=${a*a+b*b}`;diag='Esqueceu-se de extrair a raiz quadrada: o valor calculado é \\(c^2\\), não \\(c\\).';wr=['Somou mal os quadrados.','Usou a fórmula \\(c=a^2+b^2\\) corretamente.','Devia ter dividido por 2.'];steps=[{t:'Depois de obter \\(c^2\\), extrair a raiz quadrada',m:[`c=\\sqrt{${a*a+b*b}}=${c}`]}]}
  else if(kind==='legplus'){stmt=`${a}^2=${c}^2+${b}^2\\ \\Rightarrow\\ ${a}^2=${c*c+b*b}`;diag='Para calcular um cateto, a hipotenusa deve ficar sozinha de um lado: a equação correta é \\(c^2=a^2+b^2\\); o aluno trocou os papéis da hipotenusa e do cateto.';wr=['Esqueceu-se da raiz quadrada.','Calculou \\(c^2\\) corretamente.','Escolheu o maior lado como cateto, o que está certo.'];steps=[{t:'Escrever corretamente o Teorema de Pitágoras',m:[`${c}^2=${a}^2+${b}^2\\ \\Rightarrow\\ ${a}^2=${c}^2-${b}^2=${c*c-b*b}`]}]}
  else if(kind==='square'){stmt=`${a}^2+${b}^2=(${a}+${b})^2=${(a+b)*(a+b)}`;diag='\\(a^2+b^2\\neq (a+b)^2\\): o quadrado de uma soma não é a soma dos quadrados.';wr=['Calculou bem, \\(a^2+b^2=(a+b)^2\\).','Devia ter subtraído em vez de somar.','Trocou os catetos.'];steps=[{t:'Calcular cada quadrado separadamente e depois somar',m:[`${a}^2+${b}^2=${a*a}+${b*b}=${a*a+b*b}`]}]}
  else{stmt=`${a}^2+${c}^2=${a*a+c*c}\\ \\text{e}\\ ${b}^2=${b*b}\\ \\Rightarrow\\ \\text{o triângulo (lados ${a}, ${b}, ${c}) não é retângulo}`;diag='Não identificou a hipotenusa: deve comparar o quadrado do maior lado com a soma dos quadrados dos outros dois.';wr=['Errou o cálculo de \\(a^2\\).','O recíproco do Teorema de Pitágoras não permite concluir nada.','Devia ter somado os três quadrados.'];steps=[{t:'O maior lado é a hipotenusa',m:[`${a}^2+${b}^2=${a*a+b*b}=${c}^2`]},{t:'Conclusão',m:[],text:'O triângulo é retângulo.'}]}
  const opts=shuffle([[diag,true],...wr.map(w=>[w,false])]);
  return base({level,training:'recip',family:'concept-error-'+kind,familyLabel:'Análise de erros',prompt:'Um aluno resolveu assim. Identifica o erro cometido.',statementTex:stmt,inputKind:'choice',answer:'\\text{'+diag.replace(/\\\(|\\\)/g,'')+'}',answerText:diag,steps,helps:['Repete o raciocínio com cuidado e compara com o do aluno.'],mc:{options:opts.map(o=>o[0]),correct:opts.findIndex(o=>o[1]),text:true,html:true},tf:null})}

const generators={calc:l=>pick([qHyp,qLeg,qHyp,qLeg])(l),recip:l=>pick([qRecip,qRecip,qConceptTF,qError,qRecip])(l),geom:qFig,problems:qProblem};
const familyGenerators={hyp:qHyp,leg:qLeg,recip:qRecip,fig:qFig,figrect:l=>{let q;do{q=qFig(Math.max(l,1))}while(q.family!=='fig-rect');return q},grid:l=>{let q;do{q=qFig(l)}while(q.family!=='fig-grid');return q},iso:l=>{let q;do{q=qFig(Math.max(2,l))}while(!/iso|eq|square/.test(q.family));return q},concepts:qConceptTF,errors:qError,problems:qProblem};
function generate(training,level,family){const f=family?familyGenerators[family]:generators[training];return f(level)}
root.MathLabPitagoras={generate,generators,familyGenerators,triSVG,sqSVG,tx,tt,rd,radTex,isSq,simp};
if(typeof module!=='undefined')module.exports=root.MathLabPitagoras;
})(typeof window!=='undefined'?window:globalThis);
