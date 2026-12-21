/* MathLab 7–9 · Função quadrática f(x)=ax² e proporcionalidade inversa y=k/x (9.º ano) · V1 · geradores (sem DOM) */
(function(root){'use strict';
const ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,pick=a=>a[ri(0,a.length-1)];
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=ri(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const rd=v=>Math.round(v*1e6)/1e6;
const tx=v=>{v=rd(v);return Number.isInteger(v)?String(v):String(v).replace('.','{,}')};
const tt=v=>String(rd(v)).replace('.',',');
const par=v=>v<0?`(${tx(v)})`:tx(v);
let uid=0;
function base(o){return Object.assign({id:'FQI-'+(++uid)+'-'+Math.random().toString(36).slice(2,6),level:1,helps:[],steps:[],figure:null,solutionFigure:null},o)}
const C={c1:'#315ee7',c2:'#d9480f',pt:'#12805c',ink:'#23364b'};
/* ───── formatação de funções ───── */
function aTex(a){ // coeficiente de x² em TeX (a pode ser inteiro ou fração n/d com d∈{2,3,4,5})
  const f=frac(a);const s=f.n<0?'-':'';const n=Math.abs(f.n);
  if(f.d===1)return s+(n===1?'':n);return `${s}\\frac{${n}}{${f.d}}`}
function frac(a){for(const d of [1,2,3,4,5,10]){const n=rd(a*d);if(Number.isInteger(n))return{n,d}}return{n:a,d:1}}
const aMul=a=>a===1?'':a===-1?'-':aTex(a)+'\\times ';
const quadTex=(a,name='f')=>`${name}(x)=${aTex(a)}x^2`;
const kNum=k=>{const f=frac(k);return f.d===1?tx(k):tx(k)}; // k decimal com vírgula
const invTex=(k,name='g')=>`${name}(x)=${k<0?'-':''}\\frac{${tx(Math.abs(k))}}{x}`;
/* ───── gráfico ───── */
const sv=(w,h,body,label)=>`<svg class="sysGraph fqFig" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${body}</svg>`;
function niceTop(v){for(const n of [4,6,8,10,12,16,20,24,30,40,50,60,80,100]){if(v<=n)return n}return Math.ceil(v/10)*10}
function plot(o){
  const {xmin,xmax,ymin,ymax,curves=[],points=[],size=340,hlines=[]}=o;
  const pad=26,W=size,H=size,sx=(W-2*pad)/(xmax-xmin),sy=(H-2*pad)/(ymax-ymin),X=x=>pad+(x-xmin)*sx,Y=y=>H-pad-(y-ymin)*sy;
  const stx=o.stepX||((xmax-xmin)>14?2:1),sty=o.stepY||((ymax-ymin)>24?(ymax-ymin)>60?10:5:(ymax-ymin)>12?2:1);
  let g='';
  for(let x=Math.ceil(xmin);x<=xmax;x+=1)g+=`<line x1="${X(x)}" y1="${Y(ymin)}" x2="${X(x)}" y2="${Y(ymax)}" stroke="#e3e9f5" stroke-width=".7"/>`;
  for(let y=Math.ceil(ymin/sty)*sty;y<=ymax;y+=sty)g+=`<line x1="${X(xmin)}" y1="${Y(y)}" x2="${X(xmax)}" y2="${Y(y)}" stroke="#e3e9f5" stroke-width=".7"/>`;
  g+=`<line x1="${X(xmin)}" y1="${Y(0)}" x2="${X(xmax)+4}" y2="${Y(0)}" stroke="${C.ink}" stroke-width="1.4"/><line x1="${X(0)}" y1="${Y(ymin)}" x2="${X(0)}" y2="${Y(ymax)-4}" stroke="${C.ink}" stroke-width="1.4"/>`;
  const tk=(x,y,s,a,an)=>`<text x="${x}" y="${y}" text-anchor="${an}" font-size="9" fill="#53647d" font-family="Arial,sans-serif">${s}</text>`;
  for(let x=Math.ceil(xmin);x<=xmax;x++)if(x&&x%stx===0)g+=tk(X(x),Y(0)+12,x,0,'middle');
  for(let y=Math.ceil(ymin/sty)*sty;y<=ymax;y+=sty)if(y)g+=tk(X(0)-4,Y(y)+3,y,0,'end');
  g+=`<text x="${X(xmax)+2}" y="${Y(0)-7}" font-size="11" font-style="italic" fill="${C.ink}" font-family="Arial,sans-serif">x</text><text x="${X(0)+7}" y="${Y(ymax)+5}" font-size="11" font-style="italic" fill="${C.ink}" font-family="Arial,sans-serif">y</text>`;
  hlines.forEach(y=>g+=`<line x1="${X(xmin)}" y1="${Y(y)}" x2="${X(xmax)}" y2="${Y(y)}" stroke="#8a97ad" stroke-width="1.4" stroke-dasharray="5 4"/>`);
  curves.forEach((c,i)=>{const col=c.color||(i?C.c2:C.c1),N=900;let d='',pen=false;
    for(let k=0;k<=N;k++){const x=xmin+(xmax-xmin)*k/N;let y=c.f(x);if(!isFinite(y)||y>ymax||y<ymin||(c.hyper&&Math.abs(x)<1e-9)){pen=false;continue}
      d+=(pen?'L':'M')+X(x).toFixed(1)+' '+Y(y).toFixed(1);pen=true}
    g+=`<path d="${d}" fill="none" stroke="${col}" stroke-width="2.6" stroke-linejoin="round"/>`;
    if(c.label){const lx=c.lx!==undefined?c.lx:xmax*.78;let ly=c.f(lx);if(!isFinite(ly)||ly>ymax-1||ly<ymin+1){ly=Math.max(ymin+1,Math.min(ymax-1,ly))}
      g+=`<text x="${X(lx)+6}" y="${Y(ly)-6}" font-size="13" font-weight="700" fill="${col}" font-family="Arial,sans-serif">${c.label}</text>`}});
  points.forEach(p=>{g+=`<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="5" fill="${p.color||C.pt}" stroke="#fff" stroke-width="1.5"/>`;
    if(p.label)g+=`<text x="${X(p.x)+(p.dx===undefined?8:p.dx)}" y="${Y(p.y)+(p.dy===undefined?-8:p.dy)}" font-size="11.5" font-weight="700" fill="${p.color||C.pt}" font-family="Arial,sans-serif" text-anchor="${p.anchor||'start'}">${p.label}</text>`});
  return sv(W,H,g,'Gráfico de função')}
function parabolaWin(as,xs,X=3){const ys=xs.map(Math.abs);const top=niceTop(Math.max(...as.map(a=>Math.abs(a)*X*X),...ys)+0);return{xmin:-X,xmax:X,ymin:-top,ymax:top}}
const ptLab=(x,y)=>`(${tx(x)}; ${tx(y)})`;
function quadGraph(a,pts=[],opts={}){const X=opts.X||3,w=parabolaWin([a],pts.map(p=>p[1]),X);
  return plot({...w,curves:[{f:x=>a*x*x,label:opts.label===undefined?'f':opts.label,lx:X*.8}],points:pts.map(p=>({x:p[0],y:p[1],label:opts.noLabels?'':ptLab(p[0],p[1]),anchor:p[0]<0?'end':'start',dx:p[0]<0?-8:8})),hlines:opts.hlines||[]})}
function invWin(k,pts,minR=6){let R=minR;pts.forEach(p=>{R=Math.max(R,Math.abs(p[0])+1,Math.abs(p[1])+1)});R=Math.min(R,14);return{xmin:-R,xmax:R,ymin:-R,ymax:R}}
function invGraph(k,pts=[],opts={}){const w=invWin(k,pts);return plot({...w,curves:[{f:x=>k/x,hyper:true,label:opts.label===undefined?'g':opts.label,lx:k>0?w.xmax*.85:-w.xmax*.4}],points:pts.map(p=>({x:p[0],y:p[1],label:opts.noLabels?'':ptLab(p[0],p[1]),anchor:p[0]<0?'end':'start',dx:p[0]<0?-8:8,dy:p[1]<0?16:-8}))})}

/* ───── opções ───── */
function numOptions(correct,cands,u){
  const seen=new Set([rd(correct)]),out=[{v:correct,ok:true}];
  for(const v of shuffle(cands)){const r=Math.round(v*100)/100;if(!isFinite(r)||seen.has(r))continue;seen.add(r);out.push({v:r,ok:false});if(out.length>=4)break}
  let k=1;const st=Number.isInteger(correct)?1:0.5;while(out.length<4){for(const v of [correct+k*st,correct-k*st]){const r=rd(v);if(!seen.has(r)&&out.length<4){seen.add(r);out.push({v:r,ok:false})}}k++}
  const sh=shuffle(out);return{options:sh.map(o=>`${tt(o.v)}${u?' '+u:''}`),correct:sh.findIndex(o=>o.ok),text:true}}
function choose(correctStr,wrongs,html=true){const seen=new Set([correctStr]),out=[{s:correctStr,ok:true}];
  for(const w of shuffle(wrongs)){if(seen.has(w))continue;seen.add(w);out.push({s:w,ok:false});if(out.length>=4)break}
  const sh=shuffle(out);return{options:sh.map(o=>o.s),correct:sh.findIndex(o=>o.ok),html}}

/* ───── escolha de parâmetros ───── */
function pickA(level,allowNeg=true){
  if(level===1)return pick([1,2,3,4,5,1,2,3]);
  if(level===2)return pick([1,2,3,-1,-2,-3,0.5,-0.5,4,-4]);
  return pick([-5,-4,-3,-2,-1,1,2,3,4,5,0.5,-0.5,1.5,-1.5,0.25,-0.25,2.5,-2.5])}
function pickX(a,level){const f=frac(Math.abs(a)),step=f.d>1?(f.d===2?2:f.d===4?4:f.d):1;
  const range=level===1?[1,4]:[1,6];let m=ri(range[0],range[1]);let x=m*(f.d===4?2:f.d===2?(Math.random()<.5?2:1):1);
  if(level>=2&&Math.random()<.5)x=-x;return x}
const fval=(a,x)=>rd(a*x*x);

/* ───── função quadrática ───── */
function qImg(level){
  let a,x;do{a=pickA(level);x=pickX(a,level);}while(Math.abs(fval(a,x))>80||!Number.isInteger(rd(fval(a,x)*4)));
  const y=fval(a,x);
  const steps=[{t:'Escrever a expressão e substituir x',m:[`${quadTex(a)}`,`f(${tx(x)})=${aMul(a)}${par(x)}^2`]},
    {t:'Calcular primeiro a potência (o expoente aplica-se ao número entre parênteses)',m:[`${par(x)}^2=${tx(x*x)}`]},
    {t:'Multiplicar pelo coeficiente',m:[Math.abs(a)===1?`f(${tx(x)})=${tx(y)}`:`f(${tx(x)})=${aMul(a)}${tx(x*x)}=${tx(y)}`]}];
  const wrong=[rd(a*x),rd(-a*x*x),rd(a*x*2),rd((a*x)*(a*x)),rd(a*x*x+1)];
  return base({level,training:'quad',family:'q-img',familyLabel:'Imagem de um objeto',
    prompt:`Seja \\(${quadTex(a)}\\). Determina a imagem de \\(${tx(x)}\\), isto é, \\(f(${tx(x)})\\).`.replace(/^/,''),promptTex:true,
    inputKind:'number',expected:y,unit:'',answer:`f(${tx(x)})=${tx(y)}`,steps,helps:['Substitui x pelo valor dado. Cuidado: se x for negativo, usa parênteses e calcula primeiro o quadrado.','\\(f(x)=ax^2\\): primeiro eleva x ao quadrado, depois multiplica por a.'],
    mc:numOptions(y,wrong,''),fill:{prompt:`Determina \\(f(${tx(x)})\\) para \\(${quadTex(a)}\\).`,expected:y},
    tf:(()=>{const ok=Math.random()<.5,v=ok?y:pick(wrong.filter(w=>rd(w)!==y));return{prompt:`Verdadeiro ou falso: se \\(${quadTex(a)}\\), então \\(f(${tx(x)})=${tx(v)}\\).`,truth:rd(v)===y,explain:null}})(),
    solutionFigure:quadGraph(a,[[x,y]])})}
function qObj(level){
  const a=pickA(level>1?level:1),r=ri(1,level===1?5:7);let v=rd(a*r*r),kind=Math.random()<(level===1?.15:.2)?'none':'two';
  if(kind==='none'){v=rd(-Math.sign(a)*Math.abs(a)*r*r);}
  const f=quadTex(a),sol=kind==='none'?'\\emptyset':`\\{${-r},\\ ${r}\\}`;
  const steps=[{t:'Escrever a equação f(x) = valor',m:[`${aTex(a)}x^2=${tx(v)}`]},{t:'Isolar x²',m:[`x^2=${frac(a).d>1?`${tx(v)}\\div ${a<0?'\\left('+aTex(a)+'\\right)':aTex(a)}=`:`\\frac{${tx(v)}}{${tx(a)}}=`}${tx(rd(v/a))}`]}];
  if(kind==='none'){steps.push({t:'Concluir',m:[],text:`Um quadrado nunca é negativo, e \\(${tx(rd(v/a))}<0\\). A equação é impossível: não existe nenhum objeto com essa imagem.`})}
  else steps.push({t:'Extrair a raiz quadrada: há duas soluções simétricas',m:[`x=\\pm\\sqrt{${tx(r*r)}}`,`x=${-r}\\ \\lor\\ x=${r}`]},{t:'Conjunto-solução',m:[`S=${sol}`]});
  const wr=[`\\{${r}\\}`,`\\{${-r}\\}`,`\\{${-r*r},\\ ${r*r}\\}`,`\\{${r*r}\\}`,`\\emptyset`,`\\{${-r-1},\\ ${r+1}\\}`].map(s=>`\\(${s}\\)`);
  const co=`\\(${sol}\\)`;
  return base({level,training:'quad',family:'q-obj'+(kind==='none'?'-none':''),familyLabel:'Objetos de uma imagem',
    prompt:`Seja \\(${f}\\). Determina os objetos cuja imagem é \\(${tx(v)}\\).`,promptTex:true,inputKind:'choice',answer:`S=${sol}`,steps,
    helps:['Resolve a equação \\(f(x)=\\text{valor}\\). Isola \\(x^2\\) e extrai a raiz quadrada.','Lembra-te: \\(x^2=c\\) com \\(c>0\\) tem duas soluções, \\(\\pm\\sqrt{c}\\); com \\(c<0\\) não tem nenhuma.'],
    mc:choose(co,wr.filter(w=>w!==co)),fill:kind==='two'?{prompt:`Seja \\(${f}\\). Indica o objeto positivo cuja imagem é \\(${tx(v)}\\).`,expected:r}:null,tf:null,
    solutionFigure:kind==='none'?quadGraph(a,[],{hlines:[v]}):quadGraph(a,[[-r,v],[r,v]],{hlines:[v],X:Math.max(3,r)})});
}
function qDetA(level){
  let a,p;do{a=pickA(Math.max(level,1));p=ri(1,level===1?4:5)*(level>1&&Math.random()<.4?-1:1)}while(!Number.isInteger(rd(a*p*p*4))||Math.abs(a*p*p)>60);
  const q=rd(a*p*p);
  return base({level,training:'quad',family:'q-det-a',familyLabel:'Determinar o coeficiente a',
    prompt:`O ponto \\(P(${tx(p)};\\ ${tx(q)})\\) pertence ao gráfico de uma função \\(f(x)=ax^2\\). Determina o valor de \\(a\\).`,promptTex:true,inputKind:'number',expected:a,unit:'',answer:`a=${tx(a)}`,
    steps:[{t:'Se P pertence ao gráfico, então f(p) = q',m:[`f(${tx(p)})=${tx(q)}`]},{t:'Substituir na expressão',m:[`a\\times${par(p)}^2=${tx(q)}`,`${tx(p*p)}\\,a=${tx(q)}`]},{t:'Resolver em ordem a a',m:[`a=\\frac{${tx(q)}}{${tx(p*p)}}=${tx(a)}`]},{t:'Expressão da função',m:[quadTex(a)]}],
    helps:['Um ponto pertence ao gráfico quando as suas coordenadas verificam a expressão: substitui x pela abcissa e y pela ordenada.'],
    mc:numOptions(a,[rd(q/p),rd(q-p*p),rd(q*p*p),rd(-a),rd(a*2)],''),fill:{prompt:`Determina o valor de \\(a\\) (o ponto \\((${tx(p)};\\ ${tx(q)})\\) pertence ao gráfico de \\(f(x)=ax^2\\)).`,expected:a},
    tf:null,solutionFigure:quadGraph(a,[[p,q]],{X:Math.max(3,Math.abs(p))})})}
function qSym(level){
  let a=pickA(Math.max(level,1)),x=ri(1,level===1?4:6);const y=fval(a,x);if(Math.abs(y)>80||!Number.isInteger(rd(y*4)))return qSym(level);
  const f2=Math.random()<.5;const ask=f2?-x:x*2;// f(-x)
  return base({level,training:'quad',family:'q-sym',familyLabel:'Simetria do gráfico',
    prompt:`O gráfico de uma função \\(f(x)=ax^2\\) contém o ponto \\((${x};\\ ${tx(y)})\\). Qual é a ordenada do ponto do gráfico com abcissa \\(${-x}\\)?`,promptTex:true,inputKind:'number',expected:y,unit:'',answer:`f(${-x})=${tx(y)}`,
    steps:[{t:'O gráfico é simétrico em relação ao eixo Oy',m:[`f(-x)=a(-x)^2=ax^2=f(x)`]},{t:'Objetos simétricos têm a mesma imagem',m:[`f(${-x})=f(${x})=${tx(y)}`]}],
    helps:['O eixo Oy é o eixo de simetria da parábola \\(y=ax^2\\): objetos simétricos têm a mesma imagem.'],
    mc:numOptions(y,[-y,rd(y/2),rd(y*2),rd(x)],''),fill:{prompt:`Qual é a ordenada do ponto do gráfico com abcissa \\(${-x}\\)?`,expected:y},tf:null,solutionFigure:quadGraph(a,[[x,y],[-x,y]],{X:Math.max(3,x)})})}
function qFeat(level){
  const a=pick(level===1?[1,2,3,-1,-2]:[1,2,0.5,3,-1,-2,-0.5,-3,-4,4]),pos=a>0,f=quadTex(a);
  const kinds=['conc','ext','vert','mono','cod','eixo'];const k=pick(level===1?['conc','ext','vert','eixo']:kinds);
  let prompt,steps,mc,answer;
  if(k==='conc'){prompt=`O gráfico de \\(${f}\\) é uma parábola. Qual é a concavidade?`;mc=choose(pos?'Voltada para cima':'Voltada para baixo',[pos?'Voltada para baixo':'Voltada para cima','Voltada para a direita','Não tem concavidade']);answer=`\\text{${pos?'Voltada para cima':'Voltada para baixo'}}`;
    steps=[{t:'O sinal de a determina a concavidade',m:[`a=${tx(a)}${pos?'>0':'<0'}`],text:pos?'Se \\(a>0\\), a parábola tem a concavidade voltada para cima.':'Se \\(a<0\\), a parábola tem a concavidade voltada para baixo.'}]}
  else if(k==='ext'){prompt=`A função \\(${f}\\) tem um máximo ou um mínimo? Qual?`;const c=pos?'Mínimo, igual a 0':'Máximo, igual a 0';mc=choose(c,[pos?'Máximo, igual a 0':'Mínimo, igual a 0',pos?'Mínimo, igual a '+tx(a):'Máximo, igual a '+tx(a),'Não tem extremos']);answer=`\\text{${c}}`;
    steps=[{t:'Observar o sinal de a',m:[`a=${tx(a)}`],text:pos?'Como \\(a>0\\), a parábola está voltada para cima: tem mínimo no vértice.':'Como \\(a<0\\), a parábola está voltada para baixo: tem máximo no vértice.'},{t:'O vértice é a origem',m:[`f(0)=${aMul(a)}0^2=0`]}]}
  else if(k==='vert'){prompt=`Quais são as coordenadas do vértice da parábola \\(y=${aTex(a)}x^2\\)?`;mc=choose('\\((0,\\,0)\\)',['\\((0,\\,'+tx(a)+')\\)','\\(('+tx(a)+',\\,0)\\)','\\((1,\\,'+tx(a)+')\\)']);answer='(0,\\,0)';
    steps=[{t:'O vértice está no eixo de simetria (x = 0)',m:[`f(0)=${aMul(a)}0^2=0`],text:'Para \\(f(x)=ax^2\\), o vértice é sempre a origem do referencial.'}]}
  else if(k==='mono'){const inter=pos?'\\(]-\\infty,\\,0]\\)':'\\([0,\\,+\\infty[\\)';prompt=`Em que intervalo é a função \\(${f}\\) decrescente?`;mc=choose(inter,[pos?'\\([0,\\,+\\infty[\\)':'\\(]-\\infty,\\,0]\\)','\\(\\mathbb{R}\\)','\\(]0,\\,+\\infty[\\ \\text{e}\\ ]-\\infty,\\,0[\\)'.replace('\\ \\text{e}\\ ',',\\ ')]);answer=inter.slice(2,-2);
    steps=[{t:'Analisar o gráfico',m:[],text:pos?'Com \\(a>0\\), a função decresce quando x aumenta até 0 e cresce depois de 0.':'Com \\(a<0\\), a função cresce quando x aumenta até 0 e decresce depois de 0.'}]}
  else if(k==='cod'){const cod=pos?'\\([0,\\,+\\infty[\\)':'\\(]-\\infty,\\,0]\\)';prompt=`Qual é o contradomínio da função \\(${f}\\)?`;mc=choose(cod,[pos?'\\(]-\\infty,\\,0]\\)':'\\([0,\\,+\\infty[\\)','\\(\\mathbb{R}\\)','\\(]0,\\,+\\infty[\\)']);answer=cod.slice(2,-2);
    steps=[{t:'Relacionar com o extremo',m:[],text:pos?'O mínimo é 0 e as imagens crescem sem limite: contradomínio \\([0,+\\infty[\\).':'O máximo é 0 e as imagens decrescem sem limite: contradomínio \\(]-\\infty,0]\\).'}]}
  else {prompt=`Qual é a equação do eixo de simetria da parábola \\(y=${aTex(a)}x^2\\)?`;mc=choose('\\(x=0\\)',['\\(y=0\\)','\\(x=1\\)','\\(y=x\\)']);answer='x=0';steps=[{t:'O gráfico é simétrico em relação ao eixo Oy',m:['f(-x)=f(x)'],text:'O eixo de simetria é a reta vertical \\(x=0\\).'}]}
  return base({level,training:'quad',family:'q-feat-'+k,familyLabel:'Propriedades da parábola',prompt,promptTex:true,inputKind:'choice',answer,steps,helps:['Recorda: o sinal de \\(a\\) decide a concavidade, e o vértice de \\(y=ax^2\\) é a origem.'],mc,tf:null,solutionFigure:quadGraph(a,[[0,0]],{noLabels:true})})}

/* ───── proporcionalidade inversa ───── */
const KS=[[12,[1,2,3,4,6,12]],[24,[1,2,3,4,6,8,12,24]],[18,[1,2,3,6,9,18]],[20,[1,2,4,5,10,20]],[30,[1,2,3,5,6,10,15,30]],[36,[1,2,3,4,6,9,12,18,36]],[16,[1,2,4,8,16]],[10,[1,2,5,10]],[8,[1,2,4,8]],[15,[1,3,5,15]]];
function pickK(level){const [k,ds]=pick(KS);let kk=k,x=pick(ds);if(level>=2&&Math.random()<.4){kk=-k;}if(level>=2&&Math.random()<.4)x=-x;if(level===3&&Math.random()<.35){return{k:pick([0.5,1.5,2.5,3,4.5].map(v=>v*pick([2,4])),),x:pick([2,4])}}return{k:kk,x}}
function qInvImg(level){
  let {k,x}=pickK(level);const y=rd(k/x);if(!Number.isInteger(rd(y*4)))return qInvImg(level);
  return base({level,training:'inv',family:'i-img',familyLabel:'Imagem na proporcionalidade inversa',
    prompt:`Seja \\(${invTex(k)}\\). Determina \\(g(${tx(x)})\\).`,promptTex:true,inputKind:'number',expected:y,unit:'',answer:`g(${tx(x)})=${tx(y)}`,
    steps:[{t:'Substituir x',m:[`g(${tx(x)})=\\frac{${k<0?'-':''}${tx(Math.abs(k))}}{${par(x)}}`]},{t:'Dividir',m:[`g(${tx(x)})=${tx(k)}\\div ${par(x)}=${tx(y)}`]}],
    helps:['Em \\(y=\\dfrac{k}{x}\\) divide-se k pelo valor de x. Atenção aos sinais!'],
    mc:numOptions(y,[rd(k*x),rd(-y),rd(k-x),rd(x/k),rd(k+x)],''),fill:{prompt:`Determina \\(g(${tx(x)})\\) para \\(${invTex(k)}\\).`,expected:y},
    tf:(()=>{const ok=Math.random()<.5,v=ok?y:pick([rd(k*x),rd(-y),rd(k-x)].filter(w=>w!==y));return{prompt:`Verdadeiro ou falso: se \\(${invTex(k)}\\), então \\(g(${tx(x)})=${tx(v)}\\).`,truth:rd(v)===y,explain:null}})(),
    solutionFigure:invGraph(k,[[x,y]])})}
function qInvK(level){
  const {k,x}=pickK(Math.min(level,2));const y=rd(k/x);let x2=pick([1,2,3,4,5,6,8,10,12].filter(v=>v!==Math.abs(x)&&Number.isInteger(rd(k/v*4))));x2=x2*(Math.random()<.4&&level>1?-1:1);const y2=rd(k/x2);
  return base({level,training:'inv',family:'i-k',familyLabel:'Determinar k e a expressão',
    prompt:`O ponto \\((${tx(x)};\\ ${tx(y)})\\) pertence ao gráfico de uma função \\(y=\\dfrac{k}{x}\\). Determina \\(y\\) quando \\(x=${tx(x2)}\\).`,promptTex:true,inputKind:'number',expected:y2,unit:'',answer:`y=${tx(y2)}`,
    steps:[{t:'Determinar a constante k = x × y',m:[`k=${par(x)}\\times${par(y)}=${tx(k)}`]},{t:'Escrever a expressão',m:[`y=\\frac{${tx(k)}}{x}`]},{t:'Calcular a imagem pedida',m:[`y=\\frac{${tx(k)}}{${par(x2)}}=${tx(y2)}`]}],
    helps:['Na proporcionalidade inversa o produto \\(x\\times y\\) é constante e igual a k.'],
    mc:numOptions(y2,[rd(x+y+x2),rd(k*x2),rd(-y2),rd(y*x2),rd(x2/k)],''),fill:{prompt:`Determina y quando x = ${tt(x2)} (o ponto (${tt(x)}; ${tt(y)}) pertence ao gráfico de y = k/x).`,expected:y2},tf:null,solutionFigure:invGraph(k,[[x,y],[x2,y2]])})}
function qInvEq(level){
  const {k,x}=pickK(level);const y=rd(k/x);if(!Number.isInteger(rd(y*4))||y===0)return qInvEq(level);
  return base({level,training:'inv',family:'i-obj',familyLabel:'Objeto de uma imagem',
    prompt:`Seja \\(${invTex(k)}\\). Para que valor de x se tem \\(g(x)=${tx(y)}\\)?`,promptTex:true,inputKind:'number',expected:x,unit:'',answer:`x=${tx(x)}`,
    steps:[{t:'Escrever a equação',m:[`\\frac{${tx(k)}}{x}=${tx(y)}`]},{t:'Multiplicar ambos os membros por x (x ≠ 0)',m:[`${tx(k)}=${tx(y)}\\,x`]},{t:'Resolver em ordem a x',m:[`x=\\frac{${tx(k)}}{${par(y)}}=${tx(x)}`]}],
    helps:['Como \\(xy=k\\), tens \\(x=\\dfrac{k}{y}\\).'],mc:numOptions(x,[rd(k*y),rd(-x),rd(k-y),rd(y/k)],''),fill:{prompt:`Para que valor de x se tem g(x) = ${tt(y)}, sendo g(x) = ${tt(k)}/x?`,expected:x},tf:null,solutionFigure:invGraph(k,[[x,y]])})}
function qInvTab(level){
  const [k,ds]=pick(KS);const xs=ds.slice().sort((a,b)=>a-b);const picks=shuffle(xs).slice(0,4).sort((a,b)=>a-b);const ys=picks.map(x=>k/x);const hide=ri(0,3);
  const rows=(l,v)=>`${l}&${v.map((t,i)=>i===hide?'?':tx(t)).join('&')}`;
  const stat=`\\begin{array}{c|${'c'.repeat(4)}}x&${picks.map(tx).join('&')}\\\\\\hline y&${ys.map((t,i)=>i===hide?'?':tx(t)).join('&')}\\end{array}`;
  const known=(hide+1)%4;
  return base({level,training:'inv',family:'i-tab',familyLabel:'Tabela de proporcionalidade inversa',
    prompt:'As grandezas x e y são inversamente proporcionais. Qual é o valor que falta (?) na tabela?',statementTex:stat,inputKind:'number',expected:ys[hide],unit:'',answer:`?=${tx(ys[hide])}`,
    steps:[{t:'Calcular a constante de proporcionalidade inversa k = x × y',m:[`k=${tx(picks[known])}\\times ${tx(ys[known])}=${tx(k)}`]},{t:'Usar k para o valor em falta',m:[`${tx(picks[hide])}\\times y=${tx(k)}\\ \\Rightarrow\\ y=${tx(ys[hide])}`]}].map((s,i)=>i===1?{...s,m:[`${hide>=0?'':''}x\\times y=${tx(k)}`,`y=\\frac{${tx(k)}}{${tx(picks[hide])}}=${tx(ys[hide])}`]}:s),
    helps:['Nas grandezas inversamente proporcionais, o produto \\(x\\times y\\) é constante.'],mc:numOptions(ys[hide],[rd(ys[hide]+1),rd(k-picks[hide]),rd(k*picks[hide]),rd(ys[hide]*2)],''),fill:{prompt:'Qual é o valor que falta (?) na tabela?',expected:ys[hide]},tf:null})}
function qInvFeat(level){
  const k=pick([6,12,-6,-12,8,-8]),pos=k>0;const t=pick(['dobro','quad','x0','prod']);let prompt,mc,steps,answer;
  if(t==='dobro'){prompt=`Duas grandezas x e y são inversamente proporcionais. Se x passa para o dobro, o que acontece a y?`;mc=choose('y passa para metade',['y passa para o dobro','y aumenta 2 unidades','y não se altera']);answer='y passa para metade';steps=[{t:'Usar xy = k',m:['x\\times y=k\\ \\Rightarrow\\ (2x)\\times y\'=k\\ \\Rightarrow\\ y\'=\\frac{y}{2}']}]}
  else if(t==='quad'){prompt=`Em que quadrantes se situa o gráfico de \\(${invTex(k)}\\)?`;const c=pos?'1.º e 3.º quadrantes':'2.º e 4.º quadrantes';mc=choose(c,[pos?'2.º e 4.º quadrantes':'1.º e 3.º quadrantes','1.º e 2.º quadrantes','3.º e 4.º quadrantes']);answer=`\\text{${c}}`;steps=[{t:'Analisar o sinal de k',m:[`k=${tx(k)}`],text:pos?'Com \\(k>0\\), x e y têm o mesmo sinal: 1.º e 3.º quadrantes.':'Com \\(k<0\\), x e y têm sinais contrários: 2.º e 4.º quadrantes.'}]}
  else if(t==='x0'){prompt=`Qual é o domínio da função \\(${invTex(k)}\\)?`;mc=choose('\\(\\mathbb{R}\\setminus\\{0\\}\\)',['\\(\\mathbb{R}\\)','\\(\\mathbb{R}^+\\)','\\(\\mathbb{R}_0^+\\)']);answer='\\mathbb{R}\\setminus\\{0\\}';steps=[{t:'Não se pode dividir por zero',m:[],text:'A expressão \\(\\frac{k}{x}\\) não está definida para \\(x=0\\): o domínio é \\(\\mathbb{R}\\setminus\\{0\\}\\).'}]}
  else{prompt=`Qual é o gráfico de uma função de proporcionalidade inversa?`;mc=choose('Uma hipérbole com dois ramos',['Uma reta que passa na origem','Uma parábola com vértice na origem','Uma reta paralela ao eixo Ox']);answer='\\text{Uma hipérbole}';steps=[{t:'Recordar',m:[],text:'O gráfico de \\(y=\\dfrac{k}{x}\\) é uma hipérbole, com dois ramos (um em cada quadrante conforme o sinal de k).'}]}
  return base({level,training:'inv',family:'i-feat-'+t,familyLabel:'Propriedades da função',prompt,promptTex:true,inputKind:'choice',answer,steps,helps:['Lembra-te de \\(y=\\dfrac{k}{x}\\), isto é, \\(x\\times y=k\\).'],mc,tf:null,solutionFigure:t==='quad'||t==='x0'?invGraph(k,[],{noLabels:true}):null})}

/* ───── gráficos ───── */
function qGExpr(level){
  const quad=level===1?true:Math.random()<.5;
  if(quad){const a=pick(level===1?[1,2,-1,-2]:[1,2,3,-1,-2,-3,0.5,-0.5]),p=pick(frac(a).d>1?[2,4]:[1,2,3]),y=fval(a,p);
    const lab=n=>`\\(${quadTex(n)}\\)`;const correct=lab(a);
    const wr=[lab(-a),lab(a*2),lab(a/2),lab(a+1),lab(p===1?a:a*p),lab(-a*2)].filter(s=>s!==correct);
    const X=Math.max(3,p);
    return base({level,training:'graph',family:'g-expr-q',familyLabel:'Expressão a partir do gráfico',prompt:'A figura mostra o gráfico de uma função quadrática \\(f(x)=ax^2\\). Qual é a sua expressão algébrica?',promptTex:true,
      figure:quadGraph(a,[[p,y]],{X,label:'f'}),solutionFigure:quadGraph(a,[[p,y]],{X,label:'f'}),inputKind:'choice',answer:quadTex(a),
      steps:[{t:'Ler as coordenadas de um ponto do gráfico',m:[`P(${tx(p)};\\ ${tx(y)})`]},{t:'Substituir em y = ax²',m:[`${tx(y)}=a\\times ${tx(p)}^2`,`a=\\frac{${tx(y)}}{${tx(p*p)}}=${tx(a)}`]},{t:'Expressão',m:[quadTex(a)]}],
      helps:['Escolhe um ponto do gráfico, lê as suas coordenadas e substitui em \\(y=ax^2\\). Repara também na concavidade.'],mc:choose(correct,wr),tf:null})}
  const k=pick([4,6,8,12,-4,-6,-8,-12]),xs=[1,2,3,4,6].filter(v=>Math.abs(k)%v===0),p=pick(xs),y=rd(k/p);
  const lab=n=>`\\(${invTex(n,'g')}\\)`;const correct=lab(k);
  const wr=[lab(-k),lab(k*2),lab(k/2),lab(k+2),`\\(g(x)=${tx(k)}x\\)`].filter(s=>s!==correct);
  return base({level,training:'graph',family:'g-expr-i',familyLabel:'Expressão a partir do gráfico',prompt:'A figura mostra o gráfico de uma função de proporcionalidade inversa \\(g(x)=\\dfrac{k}{x}\\). Qual é a sua expressão algébrica?',promptTex:true,
    figure:invGraph(k,[[p,y]],{label:'g'}),solutionFigure:invGraph(k,[[p,y]],{label:'g'}),inputKind:'choice',answer:invTex(k),
    steps:[{t:'Ler as coordenadas de um ponto do gráfico',m:[`P(${tx(p)};\\ ${tx(y)})`]},{t:'Calcular k = x × y',m:[`k=${tx(p)}\\times${par(y)}=${tx(k)}`]},{t:'Expressão',m:[invTex(k)]}],
    helps:['Em \\(y=\\dfrac{k}{x}\\), tem-se \\(k=x\\times y\\) para qualquer ponto do gráfico.'],mc:choose(correct,wr),tf:null})}
function qGVal(level){
  const a=pick(level===1?[1,2,-1]:[1,2,-1,-2,0.5,-0.5]),xs=[-3,-2,-1,1,2,3].filter(x=>Number.isInteger(rd(a*x*x))),x=pick(xs),y=fval(a,x);
  const X=3,w=parabolaWin([a],[y],X);
  const fig=plot({...w,curves:[{f:t=>a*t*t,label:'f',lx:2.4}]});
  return base({level,training:'graph',family:'g-val',familyLabel:'Ler no gráfico',prompt:`A figura representa o gráfico de \\(${quadTex(a)}\\). Observa o gráfico e indica \\(f(${x})\\).`,promptTex:true,figure:fig,
    solutionFigure:quadGraph(a,[[x,y]],{X}),inputKind:'number',expected:y,unit:'',answer:`f(${x})=${tx(y)}`,
    steps:[{t:'Localizar o objeto no eixo Ox e subir/descer até ao gráfico',m:[`x=${x}`]},{t:'Ler a ordenada do ponto',m:[`f(${x})=${tx(y)}`]},{t:'Confirmar por cálculo',m:[`f(${x})=${aMul(a)}${par(x)}^2=${tx(y)}`]}],
    helps:['Marca x no eixo horizontal, vai até ao gráfico e lê a ordenada do ponto no eixo vertical.'],mc:numOptions(y,[-y,rd(a*x),rd(y+1),rd(y-1)],''),fill:{prompt:`Observa o gráfico e indica f(${x}).`,expected:y},tf:null})}

/* conceitos */
const TF=[
 ['O gráfico de \\(f(x)=ax^2\\) é sempre uma parábola com vértice na origem.',true,'Como \\(f(0)=0\\) e o gráfico é simétrico em relação a Oy, o vértice é \\((0,0)\\).'],
 ['Se \\(a<0\\), a função \\(f(x)=ax^2\\) tem um mínimo.',false,'Com \\(a<0\\) a concavidade está voltada para baixo: a função tem um máximo (igual a 0).'],
 ['Na função \\(f(x)=x^2\\), objetos simétricos têm a mesma imagem.',true,'\\(f(-x)=(-x)^2=x^2=f(x)\\).'],
 ['A equação \\(x^2=-4\\) tem duas soluções.',false,'Um quadrado nunca é negativo: a equação é impossível.'],
 ['A equação \\(x^2=9\\) tem duas soluções: \\(-3\\) e \\(3\\).',true,'\\(x=\\pm\\sqrt{9}=\\pm3\\).'],
 ['Se \\(y=\\dfrac{k}{x}\\), o produto \\(x\\times y\\) é constante.',true,'\\(x\\times y=k\\) para todos os pontos do gráfico (com \\(x\\neq0\\)).'],
 ['A função \\(y=\\dfrac{12}{x}\\) está definida em \\(x=0\\).',false,'Não se pode dividir por zero: o domínio é \\(\\mathbb{R}\\setminus\\{0\\}\\).'],
 ['O gráfico de uma função de proporcionalidade inversa é uma reta.',false,'É uma hipérbole, com dois ramos.'],
 ['Se \\(k>0\\), o gráfico de \\(y=\\dfrac{k}{x}\\) está no 1.º e no 3.º quadrantes.',true,'Com \\(k>0\\), x e y têm sempre o mesmo sinal.'],
 ['Se x duplica numa proporcionalidade inversa, y também duplica.',false,'Em \\(xy=k\\), se x duplica, y fica reduzido a metade.'],
 ['\\(f(-3)\\) é igual a \\(-f(3)\\) na função \\(f(x)=2x^2\\).',false,'\\(f(-3)=18=f(3)\\); não é igual a \\(-18\\).'],
 ['O ponto \\((2;\\ 12)\\) pertence ao gráfico de \\(f(x)=3x^2\\).',true,'\\(f(2)=3\\times4=12\\).']];
function qTF(level){const [s,t,e]=pick(TF);
  return base({level,training:'graph',family:'concept-tf',familyLabel:'Verdadeiro ou falso',prompt:'Indica se a afirmação é verdadeira ou falsa.',statementHtml:s,inputKind:'choice',answer:t?'\\text{Verdadeira}':'\\text{Falsa}',answerText:t?'Verdadeira':'Falsa',steps:[{t:t?'Afirmação verdadeira':'Afirmação falsa',m:[],text:e}],helps:['Pensa na forma do gráfico e na expressão algébrica.'],mc:{options:['Verdadeira','Falsa'],correct:t?0:1,short:true},tf:{prompt:'Indica se a afirmação é verdadeira ou falsa.',truth:t,explain:e,statement:s,static:true}})}
function qError(level){
  const kind=pick(['neg','par','mult','root','kdiff','conc']);let stmt,diag,wr,steps;
  const a=pick([2,3,4,5]),x=pick([2,3,4]),k=pick([12,24,18]),x1=pick([2,3,4]);
  if(kind==='neg'){stmt=`f(x)=${a}x^2\\ \\Rightarrow\\ f(${-x})=${a}\\times(${-x})^2=${a}\\times(${-x*x})=${-a*x*x}`;diag='Calculou \\((-x)^2\\) como \\(-x^2\\): o quadrado de um número negativo é positivo.';wr=['Esqueceu-se de multiplicar por a.','Substituiu x por 2x.','Trocou a ordem das operações, mas o resultado está certo.'];steps=[{t:'Calcular o quadrado primeiro',m:[`(${-x})^2=${x*x}`]},{t:'Multiplicar por a',m:[`f(${-x})=${a}\\times ${x*x}=${a*x*x}`]}]}
  else if(kind==='par'){stmt=`f(x)=${a}x^2\\ \\Rightarrow\\ f(${x})=(${a}\\times${x})^2=${(a*x)*(a*x)}`;diag='Elevou ao quadrado o produto \\(a\\times x\\); só x deve ser elevado ao quadrado.';wr=['Devia ter somado a e x.','Calculou bem, \\((ax)^2=ax^2\\).','Trocou a por x.'];steps=[{t:'Elevar apenas x ao quadrado',m:[`f(${x})=${a}\\times ${x}^2=${a}\\times ${x*x}=${a*x*x}`]}]}
  else if(kind==='mult'){const y=k/x1;stmt=`y=\\frac{${k}}{x}\\ \\Rightarrow\\ x=${x1*2}:\\ y=${k}\\times ${x1*2}=${k*x1*2}`;diag='Multiplicou k por x em vez de dividir: em \\(y=\\frac{k}{x}\\) divide-se k por x.';wr=['Devia ter somado k e x.','Esqueceu-se do sinal.','Trocou k por x.'];steps=[{t:'Dividir k por x',m:[`y=\\frac{${k}}{${x1*2}}=${rd(k/(x1*2))}`]}]}
  else if(kind==='root'){const r=pick([2,3,4,5]);stmt=`${a}x^2=${a*r*r}\\ \\Rightarrow\\ x^2=${r*r}\\ \\Rightarrow\\ x=${r}`;diag='Esqueceu-se da solução negativa: \\(x^2=c\\) (com \\(c>0\\)) tem duas soluções, \\(\\pm\\sqrt{c}\\).';wr=['Devia ter dividido por \\(a^2\\).','Calculou mal a divisão por a.','A equação não tem soluções.'];steps=[{t:'A equação x² = c tem duas soluções',m:[`x=\\pm\\sqrt{${r*r}}=\\pm ${r}`]}]}
  else if(kind==='kdiff'){const px=pick([2,3,4]),py=pick([6,8,12]);stmt=`(${px};\\ ${py})\\in y=\\frac{k}{x}\\ \\Rightarrow\\ k=${py}-${px}=${py-px}`;diag='Subtraiu as coordenadas: na proporcionalidade inversa, \\(k=x\\times y\\).';wr=['Somou as coordenadas, mas k = x + y.','Devia ter dividido y por x.','Calculou bem.'];steps=[{t:'k é o produto das coordenadas',m:[`k=${px}\\times ${py}=${px*py}`]}]}
  else{const na=pick([2,3,4]);stmt=`f(x)=-${na}x^2\\ \\Rightarrow\\ a=-${na}<0\\ \\Rightarrow\\ \\text{a função tem mínimo}`;diag='Com \\(a<0\\) a concavidade é voltada para baixo, logo a função tem um máximo, não um mínimo.';wr=['O valor de a está errado.','O vértice não é a origem.','A função não tem extremos.'];steps=[{t:'O sinal de a decide',m:[`a<0\\ \\Rightarrow\\ \\text{concavidade para baixo}\\ \\Rightarrow\\ \\text{máximo}`]}]}
  const opts=shuffle([[diag,true],...wr.map(w=>[w,false])]);
  return base({level,training:'graph',family:'concept-error-'+kind,familyLabel:'Análise de erros',prompt:'Um aluno resolveu assim. Identifica o erro cometido.',promptTex:true,statementTex:stmt,inputKind:'choice',answer:diag,answerText:diag,steps,helps:['Repete o raciocínio passo a passo e compara.'],mc:{options:opts.map(o=>o[0]),correct:opts.findIndex(o=>o[1]),text:true,html:true},tf:null})}

/* ───── problemas ───── */
function pq(level,fam,text,ans,unit,steps,wrong,figure){
  return base({level,training:'problems',family:'problem-'+fam,familyLabel:'Problema',prompt:'Resolve o problema.',statementHtml:text,inputKind:'number',expected:ans,unit,answer:`\\text{${tt(ans)}${unit?' '+unit:''}}`,answerText:`${tt(ans)}${unit?' '+unit:''}`,
    steps:[...steps,{t:'Responder no contexto',m:[],text:`Resposta: ${tt(ans)}${unit?' '+unit:''}.`}],helps:['Identifica o tipo de relação (quadrática ou de proporcionalidade inversa) e escreve a expressão.'],
    mc:numOptions(ans,wrong,unit),fill:{prompt:'Resolve o problema (só o número).',expected:ans},tf:null,solutionFigure:figure||null})}
const PR={
 fall:l=>{const t=pick([2,3,4,5]),d=5*t*t;return pq(l,'queda',`Um objeto cai de uma torre. A distância percorrida, em metros, é dada por \\(d(t)=5t^2\\), em que \\(t\\) é o tempo em segundos. Que distância percorre em ${t} segundos?`,d,'m',[{t:'Substituir t',m:[`d(${t})=5\\times ${t}^2`]},{t:'Calcular',m:[`d(${t})=5\\times ${t*t}=${d}`]}],[5*t,(5*t)*(5*t),d+5,10*t],quadGraph(5,[[t,d]],{X:Math.max(3,t)}))},
 fallT:l=>{const t=pick([2,3,4,5,6]),d=5*t*t;return pq(l,'queda2',`Um objeto cai de um edifício. A distância percorrida, em metros, é dada por \\(d(t)=5t^2\\), com \\(t\\) em segundos. Ao fim de quanto tempo percorreu ${d} m?`,t,'s',[{t:'Escrever a equação',m:[`5t^2=${d}`]},{t:'Isolar t²',m:[`t^2=\\frac{${d}}{5}=${t*t}`]},{t:'Extrair a raiz (t > 0)',m:[`t=\\sqrt{${t*t}}=${t}`]}],[t*t,d/5,t+1,d/10])},
 area:l=>{const x=pick([3,4,5,6,8,12]),a=pick([1]);return pq(l,'area',`A área de um quadrado é dada por \\(A(x)=x^2\\), em que \\(x\\) é a medida do lado, em cm. Um quadrado tem ${x*x} cm² de área. Qual é a medida do lado?`,x,'cm',[{t:'Escrever a equação',m:[`x^2=${x*x}`]},{t:'Extrair a raiz (x > 0)',m:[`x=\\sqrt{${x*x}}=${x}`]}],[x*x/2,x*2,x*x,x+1])},
 cost:l=>{const a=pick([2,3,4]),x=pick([3,4,5,6]);return pq(l,'custo',`O custo, em euros, de pavimentar um quadrado de lado \\(x\\) metros é dado por \\(C(x)=${a}x^2\\). Quanto custa pavimentar um quadrado de ${x} m de lado?`,a*x*x,'€',[{t:'Substituir x',m:[`C(${x})=${a}\\times ${x}^2`]},{t:'Calcular',m:[`C(${x})=${a}\\times ${x*x}=${a*x*x}`]}],[(a*x)*(a*x),a*x,a*x*2,a*x*x+a],quadGraph(a,[[x,a*x*x]],{X:Math.max(3,x)}))},
 workers:l=>{const [k,ds]=pick([[24,[2,3,4,6,8,12]],[36,[3,4,6,9,12]],[48,[4,6,8,12,16]],[60,[3,4,5,6,10,12,15]]]),n1=pick(ds),n2=pick(ds.filter(v=>v!==n1));
   return pq(l,'operarios',`${n1} operários fazem uma obra em ${k/n1} dias, ao mesmo ritmo. Quantos dias demorariam ${n2} operários a fazer a mesma obra?`,k/n2,'dias',[{t:'Identificar a relação',m:[],text:'O número de operários e o número de dias são inversamente proporcionais: o produto é constante.'},{t:'Calcular k',m:[`k=${n1}\\times ${k/n1}=${k}`]},{t:'Dias para o novo número de operários',m:[`d=\\frac{${k}}{${n2}}=${k/n2}`]}],[k/n1*n2,k/n1+n2,k/n1,k*n2/n1/n2+n1],invGraph(k,[[n1,k/n1],[n2,k/n2]]))},
 speed:l=>{const d=pick([120,180,240,360,60]),v1=pick([40,60,80,90,120].filter(v=>d%v===0)),v2=pick([20,30,40,45,60,90,120].filter(v=>d%v===0&&v!==v1));
   return pq(l,'velocidade',`Para percorrer uma distância fixa a ${v1} km/h, um carro demora ${d/v1} h. Quanto tempo demoraria a ${v2} km/h?`,d/v2,'h',[{t:'Identificar a relação',m:[],text:'Para uma distância fixa, a velocidade e o tempo são inversamente proporcionais.'},{t:'Calcular k (a distância)',m:[`k=${v1}\\times ${d/v1}=${d}`]},{t:'Calcular o tempo',m:[`t=\\frac{${d}}{${v2}}=${tt(d/v2)}`]}],[d/v1*v2,d/v1+v2,d/v1,d/v1*2])},
 share:l=>{const T=pick([120,240,360,600]),n1=pick([4,6,8,10,12]),n2=pick([3,5,6,12,15].filter(v=>T%v===0&&v!==n1));if(T%n1)return PR.share(l);
   return pq(l,'partilha',`Um grupo de ${n1} amigos paga uma viagem e cada um paga ${T/n1} €. Se fossem ${n2} amigos, quanto pagaria cada um? (o preço total é o mesmo)`,T/n2,'€',[{t:'Identificar a relação',m:[],text:'O número de pessoas e o valor pago por cada uma são inversamente proporcionais.'},{t:'Calcular o total',m:[`k=${n1}\\times ${T/n1}=${T}`]},{t:'Calcular a nova parcela',m:[`\\frac{${T}}{${n2}}=${T/n2}`]}],[T/n1*n2,T/n1+n2,T/n1,T-n2])}};
function qProblem(level){const pool=level===1?['fall','area','workers','share']:level===2?['fall','fallT','cost','workers','speed','share']:['fallT','cost','speed','workers','area','fall'];return PR[pick(pool)](level)}

const generators={quad:l=>pick([qImg,qImg,qObj,qDetA,qSym,qFeat,qObj])(l),inv:l=>pick([qInvImg,qInvK,qInvEq,qInvTab,qInvFeat,qInvTab])(l),graph:l=>pick([qGExpr,qGVal,qTF,qError,qGExpr,qError])(l),problems:qProblem};
const familyGenerators={img:qImg,obj:qObj,deta:qDetA,sym:qSym,feat:qFeat,invimg:qInvImg,invk:qInvK,inveq:qInvEq,invtab:qInvTab,invfeat:qInvFeat,gexpr:qGExpr,gval:qGVal,concepts:qTF,errors:qError,problems:qProblem};
function generate(training,level,family){return (family?familyGenerators[family]:generators[training])(level)}
root.MathLabFuncoes9={generate,generators,familyGenerators,plot,quadGraph,invGraph,tx,tt,rd,aTex,aMul,quadTex,invTex,frac};
if(typeof module!=='undefined')module.exports=root.MathLabFuncoes9;
})(typeof window!=='undefined'?window:globalThis);
