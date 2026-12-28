/* MathLab 7–9 · Funções — 7.º ano (proporcionalidade direta) · código original do módulo (MathLab_Funcoes_7ano_V19.html) extraído sem alterações (apenas acrescentada a linha de exportação) + adaptador para a Ficha global.
   Requer MathLab_sandbox_V1.js e MathLab_adaptador_V1.js */
(function(root){'use strict';
const SB=root.MathLabSandbox.make();const A=root.MathLabAdapt;
/* ── original: MathLab_Funcoes_7ano_V19.html (cortada antes do arranque da interface; acrescentada a exportação window.__fn) ── */
(function(document,window){

'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let level=2,mode='misto',tab='treino',current=null,history=[],sheet=[],test=[],ti=0,answers=[];
const modes={
 conceitos:['e_funcao','dominio','contradominio','imagem_diagrama','imagem','objeto','expressao_imagem','expressao_objeto'],
 graficos:['grafico','grafico_comparar','funcao_finita','leitura_grafico'],
 proporcao:['constante_tabela','tabela','proporcao','ponto','expressao','expr_tabela','comparar','contexto','reconhecer_contexto','semelhanca','geometria','geom_duas','geom_base','geom_inverso','desafio']};
modes.misto=[...modes.conceitos,...modes.graficos,...modes.proporcao];
const geomKinds=['geometria','geom_duas','geom_base','geom_inverso'];
const basicKinds=['e_funcao','dominio','contradominio','imagem_diagrama','imagem','expressao_imagem','grafico','funcao_finita','leitura_grafico','constante_tabela','tabela','proporcao','contexto','reconhecer_contexto','semelhanca'];
const specialistKinds=['e_funcao','contradominio','objeto','expressao_objeto','grafico_comparar','leitura_grafico','ponto','expr_tabela','comparar','proporcao','contexto','reconhecer_contexto','semelhanca',...geomKinds,'desafio'];
const kindLabels={e_funcao:'Conceito de função',dominio:'Domínio',contradominio:'Contradomínio e conjunto de chegada',imagem_diagrama:'Diagramas de setas',imagem:'Imagens',objeto:'Objetos',expressao_imagem:'Imagens a partir de uma expressão',expressao_objeto:'Objetos a partir de uma expressão',grafico:'Gráficos',grafico_comparar:'Gráficos',funcao_finita:'Gráficos',leitura_grafico:'Interpretação de gráficos',constante_tabela:'Constante de proporcionalidade',tabela:'Tabelas',proporcao:'Reconhecer proporcionalidade direta',ponto:'Constante de proporcionalidade',expressao:'Expressão algébrica',expr_tabela:'Expressão algébrica',comparar:'Comparar funções',contexto:'Problemas',reconhecer_contexto:'Reconhecer proporcionalidade direta',semelhanca:'Figuras semelhantes',geometria:'Funções e geometria',geom_duas:'Funções e geometria',geom_base:'Funções e geometria',geom_inverso:'Funções e geometria',desafio:'Desafio'};
const ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,pick=a=>a[ri(0,a.length-1)],fmt=n=>Number.isInteger(n)?String(n):String(+n.toFixed(5)).replace('.',','),num=v=>{let t=cleanInput(v).replace(',','.');if(/^[-+]?\d+(?:\.\d+)?\/[-+]?\d+(?:\.\d+)?$/.test(t)){let [a,b]=t.split('/').map(Number);return b?a/b:NaN}return Number(t)},eq=(a,b)=>Number.isFinite(a)&&Math.abs(a-b)<1e-4;
const levels=['','Principiante','Intermédio','Especialista'];
const math=x=>'\\('+x+'\\)',sg=n=>n<0?'-'+Math.abs(n):'+'+n;
const coef=()=>pick(level===1?[1,2,3,4]:level===2?[-4,-3,-2,2,3,4]:[-4,-3,-2,-1.5,-0.5,0.5,1.5,2,2.5,3,4]);
const nonzero=(a,b)=>{let n=ri(a,b);while(!n)n=ri(a,b);return n};
const differentFrom=(v,choices)=>pick(choices.filter(n=>n!==v));
const linearText=k=>k===1?'x':k===-1?'-x':fmt(k)+'x';
const nice=x=>String(x).replace('.',',');
function q(kind,prompt,answer,steps,opts={}){return {kind,prompt,answer,steps,...opts,key:kind+'|'+prompt.replace(/\s/g,'')+JSON.stringify([opts.table,opts.diagram,answer])}}
/* MathLab — utilitários de rigor e apresentação (comuns ao 7.º e 8.º anos) */
const shuffle=a=>{const r=a.slice();for(let i=r.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[r[i],r[j]]=[r[j],r[i]]}return r};
function tidyText(s){
 return String(s).split(/(\\\([\s\S]*?\\\)|<[^>]*>)/g).map((p,i)=>{
  if(i%2&&p[0]==='<')return p;
  if(i%2)p=p.replace(/(?<![\d{])(\d+)\/(\d+)(?![\d}])/g,'\\frac{$1}{$2}');
  p=p.replace(/(\d)\.(\d)/g,i%2?'$1{,}$2':'$1,$2');
  return p.replace(/(^|[=(+\-−×\s{;])1(?=[xht](?![\p{L}_]))/gu,'$1');
 }).join('');
}
function tidy(item){
 item.prompt=tidyText(item.prompt);item.steps=item.steps.map(tidyText);
 if(item.expressionText)item.expressionText=tidyText(item.expressionText);
 if(item.choices){item.choices=shuffle(item.choices.map(tidyText));if(typeof item.answer==='string')item.answer=tidyText(item.answer)}
 return item;
}
function cleanInput(v){return String(v).toLowerCase().replace(/\s/g,'').replace(/−/g,'-').replace(/€|euros?$/g,'').replace(/^[a-z](\([a-z0-9]\))?=/,'')}
function hintFor(item,v){
 if(item.answerType==='choice')return 'Lê de novo cada opção e confirma a definição envolvida.';
 if(!String(v).trim())return 'Escreve uma resposta antes de verificar.';
 if(typeof item.answer==='number'){
  const n=item.answerType==='expression'?parseExpression(v):item.answerType==='affine'?NaN:num(v);
  if(item.answer!==0&&eq(n,-item.answer))return 'Confirma o sinal.';
  if(item.answer!==0&&Math.abs(item.answer)!==1&&eq(n,1/item.answer))return 'Confirma a ordem do quociente.';
 }
 return '';
}
/* Referencial com janela ajustada: a ordenada na origem e o ponto pedido ficam sempre visíveis. */
function lineGraph(g){
 const a=g.a,b=g.b,W=520,H=400,pad=26;
 const ys=[0,b,a+b,-a+b,2*a+b];if(g.x!==undefined)ys.push(a*g.x+b);
 const xmin=Math.min(-5,(g.x??0)-1),xmax=Math.max(5,(g.x??0)+1);
 let ymin=Math.floor(Math.min(...ys))-1,ymax=Math.ceil(Math.max(...ys))+1;
 while(ymax-ymin<10){ymax++;ymin--}
 const X=v=>pad+(v-xmin)*(W-2*pad)/(xmax-xmin),Y=v=>H-pad-(v-ymin)*(H-2*pad)/(ymax-ymin);
 const stepY=ymax-ymin>24?5:ymax-ymin>14?2:1;
 let s=`<svg class="graph plot" viewBox="0 0 ${W} ${H}" role="img" aria-label="Referencial cartesiano com o gráfico de uma função">`;
 for(let i=xmin;i<=xmax;i++)s+=`<line x1="${X(i)}" y1="${pad}" x2="${X(i)}" y2="${H-pad}" stroke="#e4eaf3"/>`;
 for(let j=ymin;j<=ymax;j++)s+=`<line x1="${pad}" y1="${Y(j)}" x2="${W-pad}" y2="${Y(j)}" stroke="#e4eaf3"/>`;
 s+=`<line x1="${pad}" y1="${Y(0)}" x2="${W-pad+8}" y2="${Y(0)}" stroke="#334155" stroke-width="1.6"/><line x1="${X(0)}" y1="${H-pad}" x2="${X(0)}" y2="${pad-8}" stroke="#334155" stroke-width="1.6"/><text x="${W-14}" y="${Y(0)-8}">x</text><text x="${X(0)+8}" y="16">y</text><text x="${X(0)-7}" y="${Y(0)+15}" text-anchor="end" font-size="12">O</text>`;
 for(let i=xmin;i<=xmax;i++)if(i)s+=`<text x="${X(i)}" y="${Y(0)+15}" text-anchor="middle" font-size="12">${i}</text>`;
 for(let j=Math.ceil(ymin/stepY)*stepY;j<=ymax;j+=stepY)if(j)s+=`<text x="${X(0)-7}" y="${Y(j)+4}" text-anchor="end" font-size="12">${j}</text>`;
 const id='c'+Math.random().toString(36).slice(2,8);
 s+=`<defs><clipPath id="${id}"><rect x="${pad}" y="${pad}" width="${W-2*pad}" height="${H-2*pad}"/></clipPath></defs><line clip-path="url(#${id})" x1="${X(xmin)}" y1="${Y(a*xmin+b)}" x2="${X(xmax)}" y2="${Y(a*xmax+b)}" stroke="#315ee7" stroke-width="3"/></svg>`;
 return s;
}
/* Na ficha impressa, as perguntas de escolha múltipla levam as opções. */
function sheetOptions(v){
 if(v.answerType!=='choice'||v.choices.every(c=>/^(Sim|Não|Gráfico \d)$/.test(c)))return '';
 return `<div class="sheet-options">${v.choices.map((c,i)=>`<div>☐ ${String.fromCharCode(65+i)}) ${c}</div>`).join('')}</div>`;
}

function table(xs,ys,hide=[]){return {xs,ys,hide}}
function exactFraction(value){
 if(!Number.isFinite(value))return String(value);
 for(let den=1;den<=48;den++){
  const n=Math.round(value*den);
  if(Math.abs(n/den-value)<1e-9){
   const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
   const d=gcd(n,den);return den/d===1?String(n/d):`${n/d}/${den/d}`;
  }
 }
 return Number(value.toFixed(4)).toString().replace('.',',');
}
function exactMath(value){const t=exactFraction(value);return t.includes('/')?math('\\frac{'+t.replace('/','}{')+'}'):math(t);}
function geometryStep(value){return exactFraction(value).replace('.',',');}
function mapSvg(g){
 const h=Math.max(g.A.length,g.B.length)*52+60,ya=(n,i)=>h/2+14+(i-(n-1)/2)*52;
 let s=`<svg class="graph" viewBox="0 0 520 ${h+14}" role="img" aria-label="Diagrama de setas entre dois conjuntos"><ellipse cx="135" cy="${h/2+10}" rx="70" ry="${h/2-12}" fill="#edf3ff" stroke="#7192d4" stroke-width="2"/><ellipse cx="385" cy="${h/2+10}" rx="70" ry="${h/2-12}" fill="#f0f7ed" stroke="#70aa72" stroke-width="2"/><text x="135" y="16" text-anchor="middle" font-size="16">A</text><text x="385" y="16" text-anchor="middle" font-size="16">B</text>`;
 g.A.forEach((v,i)=>s+=`<text x="135" y="${ya(g.A.length,i)+6}" text-anchor="middle" font-size="18">${v}</text>`);
 g.B.forEach((v,i)=>s+=`<text x="385" y="${ya(g.B.length,i)+6}" text-anchor="middle" font-size="18">${v}</text>`);
 g.links.forEach(([i,j])=>{const y1=ya(g.A.length,i),y2=ya(g.B.length,j),dx=200,dy=y2-y1,l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l,x2=360,
  p=(d,w)=>`${x2-ux*d-uy*w},${y2-uy*d+ux*w}`;s+=`<line x1="160" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#34435b" stroke-width="1.7"/><polygon points="${x2},${y2} ${p(10,4)} ${p(10,-4)}" fill="#34435b"/>`});
 return s+'</svg>';
}
function contextSvg(g){
 const X=t=>60+t*42,Y=d=>250-d*.55;
 let s='<svg class="graph" viewBox="0 0 520 300" role="img" aria-label="Gráfico da distância a casa em função do tempo">';
 for(let t=0;t<=10;t++)s+=`<line x1="${X(t)}" y1="${Y(400)}" x2="${X(t)}" y2="250" stroke="#e4eaf3"/><text x="${X(t)}" y="267" text-anchor="middle" font-size="12">${t*5}</text>`;
 for(let d=0;d<=400;d+=50)s+=`<line x1="60" y1="${Y(d)}" x2="${X(10)}" y2="${Y(d)}" stroke="#e4eaf3"/><text x="52" y="${Y(d)+4}" text-anchor="end" font-size="12">${d}</text>`;
 s+=`<line x1="60" y1="250" x2="500" y2="250" stroke="#334155" stroke-width="1.6"/><line x1="60" y1="250" x2="60" y2="18" stroke="#334155" stroke-width="1.6"/><text x="66" y="18" font-size="13">distância a casa (m)</text><text x="490" y="290" text-anchor="end" font-size="13">tempo (min)</text><polyline fill="none" stroke="#315ee7" stroke-width="3" points="${g.pts.map(p=>X(p[0])+','+Y(p[1])).join(' ')}"/>`;
 return s+'</svg>';
}
function range(n,min,max){return shuffle(Array.from({length:max-min+1},(_,i)=>min+i)).slice(0,n).sort((a,b)=>a-b)}
const setTex=a=>'\\{'+a.join(';\\,')+'\\}';
const tx=n=>fmt(n).replace(',','{,}');
const par=n=>n<0?'('+fmt(n)+')':fmt(n);
/* 7.º ano: a constante de proporcionalidade direta é sempre positiva. */
const kpos=()=>pick(level===1?[2,3,4,5]:level===2?[2,3,4,5,6,7]:[0.5,1.5,2.5,3,4,0.25,1.2]);
const PD='função de proporcionalidade direta';
function getQ(kind){
 let a,b,x,y;
 const yesNo={answerType:'choice',choices:['Sim','Não']};
 const why=(correct,others)=>({answerType:'choice',choices:[correct,...others]});
 switch(kind){
 case 'e_funcao':{
  const n=level===1?3:4,A=range(n,1,9),B=range(n,10,30),ok=Math.random()<.5;
  let links=A.map((_,i)=>[i,ri(0,n-1)]),reason='Cada elemento de A tem uma e uma só imagem em B.';
  if(!ok){const bad=ri(0,n-1);
   if(Math.random()<.5){const other=(links[bad][1]+1)%n;links.push([bad,other]);reason=`Do elemento ${A[bad]} partem duas setas.`}
   else{links=links.filter((_,i)=>i!==bad);reason=`Do elemento ${A[bad]} não parte nenhuma seta.`}}
  return q(kind,'O diagrama representa uma correspondência de A para B. É uma função?',ok?'Sim':'Não',['Numa função de A para B, a cada elemento de A corresponde um e um só elemento de B.',reason],{...yesNo,diagram:{type:'map',A,B,links}});}
 case 'dominio':{
  const arr=range(ri(3,level===1?4:6),-7,9);
  return q(kind,`Uma função f tem domínio ${math('D_f='+setTex(arr))}. Quantos objetos tem a função?`,arr.length,['O domínio é o conjunto dos objetos.',`Há ${arr.length} elementos no domínio.`]);}
 case 'contradominio':{
  const n=level===1?3:4,A=range(n,1,9),B=range(n+1,10,30);
  const used=shuffle(B).slice(0,ri(2,n-1));
  const img=shuffle([...used,...Array.from({length:n-used.length},()=>pick(used))]);
  const links=img.map((v,i)=>[i,B.indexOf(v)]),cd=[...new Set(img)].sort((p,r)=>p-r),set=s=>math(setTex(s));
  const askCD=Math.random()<.65,correctSet=askCD?cd:B;
  const opts=[...new Set([set(correctSet),set(askCD?B:cd),set(A)])];
  return q(kind,`O diagrama representa uma função f de A em B. Qual é o ${askCD?'contradomínio':'conjunto de chegada'} de f?`,set(correctSet),['O conjunto de chegada é o conjunto B.','O contradomínio é formado apenas pelos elementos de B que são imagem de algum objeto.',`${askCD?'Contradomínio':'Conjunto de chegada'}: ${set(correctSet)}.`],{answerType:'choice',choices:opts,diagram:{type:'map',A,B,links}});}
 case 'imagem_diagrama':{
  const A=range(3,1,9),B=range(3,10,30),img=shuffle(B),links=img.map((v,i)=>[i,B.indexOf(v)]),i=ri(0,2),inv=level>1&&Math.random()<.5;
  return q(kind,inv?`No diagrama, qual é o objeto cuja imagem é ${img[i]}?`:`No diagrama, qual é a imagem do objeto ${A[i]}?`,inv?A[i]:img[i],[`A seta que parte de ${A[i]} termina em ${img[i]}.`,inv?`O objeto é ${A[i]}.`:`A imagem é ${img[i]}.`],{diagram:{type:'map',A,B,links}});}
 case 'imagem':{
  a=kpos();x=ri(level===1?1:-6,8)||2;
  return q(kind,`Uma ${PD} é definida por ${math('f(x)='+tx(a)+'x')}. Determina ${math('f('+x+')')}.`,a*x,[`Substituir x por ${x}.`,`f(${x}) = ${fmt(a)} × ${par(x)} = ${fmt(a*x)}.`]);}
 case 'objeto':{
  a=kpos();x=ri(-6,9)||3;
  return q(kind,`Na ${PD} ${math('f(x)='+tx(a)+'x')}, determina o objeto cuja imagem é ${fmt(a*x)}.`,x,[`Resolver a equação ${fmt(a)}x = ${fmt(a*x)}.`,`x = ${x}.`]);}
 case 'expressao_imagem':{
  a=nonzero(2,6)*pick(level===1?[1]:[1,-1]);b=nonzero(-9,9);x=ri(level===1?0:-5,6);
  return q(kind,`Uma função f é definida por ${math('f(x)='+a+'x'+sg(b))}. Qual é a imagem do objeto ${x}?`,a*x+b,[`Substituir x por ${x}.`,`f(${x}) = ${a} × ${par(x)} ${b<0?'−':'+'} ${Math.abs(b)} = ${a*x+b}.`]);}
 case 'expressao_objeto':{
  a=ri(2,6);b=nonzero(-9,9);x=ri(level===1?1:-6,8);
  return q(kind,`Uma função f é definida por ${math('f(x)='+a+'x'+sg(b))}. Determina o objeto cuja imagem é ${a*x+b}.`,x,[`Resolver a equação ${a}x ${b<0?'−':'+'} ${Math.abs(b)} = ${a*x+b}.`,`${a}x = ${a*x}.`,`x = ${x}.`]);}
 case 'constante_tabela':{
  a=kpos();const xs=range(4,2,10),ys=xs.map(v=>a*v);
  return q(kind,`A tabela representa uma ${PD}. Determina a constante de proporcionalidade.`,a,['A constante é o quociente entre uma imagem e o respetivo objeto (não nulo).',`k = ${fmt(ys[0])} ÷ ${xs[0]} = ${fmt(a)}.`],{table:table(xs,ys)});}
 case 'tabela':{
  a=kpos();const xs=range(4,1,10),ys=xs.map(v=>a*v),j=ri(1,3),i=j===0?1:0,askX=level>1&&Math.random()<.5;
  return q(kind,askX?`A tabela representa uma ${PD}. Qual é o objeto cuja imagem é ${fmt(ys[j])}?`:`A tabela representa uma ${PD}. Qual é o valor em falta?`,askX?xs[j]:ys[j],[`Constante de proporcionalidade: ${fmt(ys[i])} ÷ ${xs[i]} = ${fmt(a)}.`,askX?`Objeto: ${fmt(ys[j])} ÷ ${fmt(a)} = ${xs[j]}.`:`Imagem de ${xs[j]}: ${fmt(a)} × ${xs[j]} = ${fmt(ys[j])}.`],{table:table(xs,ys,askX?[]:[j])});}
 case 'proporcao':{
  a=kpos();const xs=range(4,1,9),ys=xs.map(v=>a*v),bad=Math.random()<.5;
  if(bad){if(Math.random()<.5)ys[3]+=pick([1,2,3]);else{const c=ri(1,5);for(let i=0;i<4;i++)ys[i]+=c}}
  return q(kind,'A tabela pode representar uma situação de proporcionalidade direta?',bad?'Não':'Sim',['Numa proporcionalidade direta, o quociente f(x) ÷ x é constante.',`Quocientes: ${ys.map((v,i)=>exactFraction(v/xs[i])).join('; ')}.`,bad?'Os quocientes não são todos iguais.':'Os quocientes são todos iguais.'],{table:table(xs,ys),...yesNo});}
 case 'ponto':{
  a=kpos();x=pick([2,4,6,8]);y=a*x;
  return q(kind,`O ponto ${math('A('+x+';\\,'+tx(y)+')')} pertence ao gráfico de uma ${PD}. Determina a constante de proporcionalidade.`,a,[`A imagem de ${x} é ${fmt(y)}.`,`k = ${fmt(y)} ÷ ${x} = ${fmt(a)}.`]);}
 case 'expressao':{
  a=kpos();x=pick([2,4,6,8]);y=a*x;
  return q(kind,`O gráfico de uma ${PD} f contém o ponto ${math('P('+x+';\\,'+tx(y)+')')}. Escreve a expressão algébrica de f.`,a,['Uma função de proporcionalidade direta é do tipo f(x) = kx.',`k = ${fmt(y)} ÷ ${x} = ${fmt(a)}.`,`Logo, f(x) = ${linearText(a)}.`],{answerType:'expression'});}
 case 'expr_tabela':{
  a=kpos();const xs=range(4,1,10),ys=xs.map(v=>a*v);
  return q(kind,`A tabela representa uma ${PD} f. Escreve a sua expressão algébrica.`,a,[`k = ${fmt(ys[0])} ÷ ${xs[0]} = ${fmt(a)}.`,`Logo, f(x) = ${linearText(a)}.`],{table:table(xs,ys),answerType:'expression'});}
 case 'comparar':{
  a=ri(2,9);do{b=ri(2,9)}while(a===b);x=ri(2,6);const u=ri(2,6);
  return q(kind,`Na loja A, ${x} kg de fruta custam ${a*x} €. Na loja B, ${u} kg da mesma fruta custam ${b*u} €. Em cada loja, o preço é diretamente proporcional à massa. Em que loja é mais barato o quilograma?`,a<b?'Loja A':'Loja B',[`Loja A: ${a*x} ÷ ${x} = ${a} € por kg.`,`Loja B: ${b*u} ÷ ${u} = ${b} € por kg.`],{answerType:'choice',choices:['Loja A','Loja B']});}
 case 'grafico':{
  a=pick(level===1?[1,2]:[0.5,1,2,3]);x=a===0.5?pick([2,4]):pick([2,3,4]);const v=ri(0,1);
  return q(kind,v?`O gráfico representa uma ${PD}. Determina a constante de proporcionalidade.`:`O gráfico representa uma ${PD}. Determina a imagem do objeto ${x}.`,v?a:a*x,['O gráfico é uma reta que passa na origem do referencial.',`Ao objeto ${x} corresponde a imagem ${fmt(a*x)}.`,v?`k = ${fmt(a*x)} ÷ ${x} = ${fmt(a)}.`:`f(${x}) = ${fmt(a*x)}.`],{diagram:{type:'line',a,b:0,x}});}
 case 'grafico_comparar':{
  const k=pick([0.5,1,1.5,2]),px=pick([2,4,6,8]),py=k*px,directIndex=ri(0,1),label=`Gráfico ${directIndex+1}`;
  return q(kind,`Os dois gráficos passam no ponto P(${px};${fmt(py)}). Qual deles representa uma ${PD}?`,label,['O gráfico de uma função de proporcionalidade direta é uma reta (ou pontos sobre uma reta) que contém a origem.',`O ${label.toLowerCase()} é o único que passa na origem.`],{diagram:{type:'compare-graphs',x:px,y:py,directIndex,intercept:py*0.4},answerType:'choice',choices:['Gráfico 1','Gráfico 2']});}
 case 'funcao_finita':{
  const k=pick([1,2,3]),xs=[0,1,2,3,4],ys=xs.map(v=>k*v),t=ri(1,4),v=ri(0,2),g={type:'discrete',xs,ys},dom=math('D_f='+setTex(xs));
  if(v===0)return q(kind,`O gráfico representa uma função f com ${dom}. Determina a imagem do objeto ${t}.`,k*t,[`Localizar o objeto ${t} no eixo das abcissas.`,`A ordenada do ponto é ${k*t}.`],{diagram:g});
  if(v===1)return q(kind,`O gráfico representa uma função f com ${dom}. Qual é o objeto cuja imagem é ${k*t}?`,t,[`Localizar ${k*t} no eixo das ordenadas.`,`O ponto correspondente tem abcissa ${t}.`],{diagram:g});
  return q(kind,`O gráfico representa uma ${PD} f com ${dom}. Determina a constante de proporcionalidade.`,k,[`O ponto (1;${k}) pertence ao gráfico.`,`k = ${k} ÷ 1 = ${k}.`],{diagram:g});}
 case 'leitura_grafico':{
  const d=pick([150,200,250,300,350]),t1=ri(2,3),t2=t1+ri(2,3),t3=t2+ri(2,3),pts=[[0,0],[t1,d],[t2,d],[t3,0]],g={type:'context',pts},v=ri(0,3);
  const intro='O gráfico mostra a distância da Ana a casa durante um passeio. ';
  if(v===0)return q(kind,intro+'A que distância máxima de casa esteve a Ana, em metros?',d,[`O valor mais alto do gráfico é ${d} m.`],{diagram:g});
  if(v===1)return q(kind,intro+'Durante quantos minutos esteve parada?',(t2-t1)*5,['Quando está parada, a distância a casa não se altera (segmento horizontal).',`Entre os ${t1*5} e os ${t2*5} minutos: ${(t2-t1)*5} minutos.`],{diagram:g});
  if(v===2)return q(kind,intro+'Ao fim de quantos minutos regressou a casa?',t3*5,['Em casa, a distância é 0 m.',`Volta a ser 0 aos ${t3*5} minutos.`],{diagram:g});
  return q(kind,intro+`O que aconteceu entre os ${t2*5} e os ${t3*5} minutos?`,'Aproximou-se de casa',['Neste intervalo, a distância a casa diminui.'],{diagram:g,...why('Aproximou-se de casa',['Afastou-se de casa','Esteve parada'])});}
 case 'contexto':{
  const unit=pick([2,3,4,5,6]),n=ri(3,9),total=unit*n,m=differentFrom(n,[2,3,4,5,6,7,8,9,10,12]),v=ri(0,4);
  if(v===0)return q(kind,`${n} cadernos iguais custam ${total} €. Mantendo o preço unitário, quanto custam ${m} cadernos, em euros?`,unit*m,[`Um caderno: ${total} ÷ ${n} = ${unit} €.`,`${m} cadernos: ${unit} × ${m} = ${unit*m} €.`]);
  if(v===1)return q(kind,`Um ciclista percorre ${total*3} km em ${n} horas, a velocidade constante. Quantos quilómetros percorre em ${m} horas?`,unit*3*m,[`Em 1 hora: ${total*3} ÷ ${n} = ${unit*3} km.`,`Em ${m} horas: ${unit*3} × ${m} = ${unit*3*m} km.`]);
  if(v===2)return q(kind,`Uma torneira, com caudal constante, debita ${total} litros em ${n} minutos. Quantos minutos demora a debitar ${unit*m} litros?`,m,[`Caudal: ${total} ÷ ${n} = ${unit} litros por minuto.`,`Tempo: ${unit*m} ÷ ${unit} = ${m} minutos.`]);
  if(v===3)return q(kind,`Uma receita para ${n} pessoas usa ${total*25} g de farinha. Mantendo as proporções, quantos gramas são necessários para ${m} pessoas?`,unit*25*m,[`Por pessoa: ${total*25} ÷ ${n} = ${unit*25} g.`,`Para ${m} pessoas: ${unit*25} × ${m} = ${unit*25*m} g.`]);
  return q(kind,`${n} metros de fita custam ${total} €, sendo o preço diretamente proporcional ao comprimento. Escreve a expressão da função p que dá o preço, em euros, de x metros.`,unit,[`Preço por metro: ${total} ÷ ${n} = ${unit} €.`,`p(x) = ${unit}x.`],{answerType:'expression',fn:'p'});}
 case 'reconhecer_contexto':{
  a=ri(2,6);b=ri(3,12);
  const yes=[[`Cada quilograma de maçãs custa ${a} €. O preço a pagar é diretamente proporcional à massa comprada?`,`o preço a dividir pela massa é sempre ${a}.`],
   [`Um carro circula à velocidade constante de ${a*20} km/h. A distância percorrida é diretamente proporcional ao tempo?`,`a distância a dividir pelo tempo é sempre ${a*20}.`],
   [`O perímetro de um quadrado é diretamente proporcional ao comprimento do lado?`,'o perímetro a dividir pelo lado é sempre 4.']];
  const no=[[`Um táxi cobra ${b} € fixos e mais ${a} € por quilómetro. O preço é diretamente proporcional à distância?`,`para 0 km o preço é ${b} € e o preço a dividir pela distância não é constante.`],
   [`Uma vela com ${b*3} cm diminui ${a} cm por hora. A altura é diretamente proporcional ao tempo?`,'a altura diminui com o tempo e o quociente entre as duas grandezas não é constante.'],
   [`A área de um quadrado é diretamente proporcional ao comprimento do lado?`,'a área a dividir pelo lado não é constante (dá o próprio lado).']];
  const ok=Math.random()<.5,[text,reason]=pick(ok?yes:no),right=(ok?'Sim, porque ':'Não, porque ')+reason;
  const wrong=ok?['Sim, porque sempre que uma grandeza aumenta a outra também aumenta.','Não, porque os valores das duas grandezas são diferentes.']:['Sim, porque sempre que uma grandeza varia a outra também varia.','Sim, porque se pode escrever uma expressão que relaciona as duas grandezas.'];
  return q(kind,text+' Escolhe a resposta corretamente justificada.',right,['Há proporcionalidade direta quando o quociente entre valores correspondentes é constante.',right],why(right,wrong));}
 case 'semelhanca':{
  const k=pick([3,4,5,6]),name={3:'um triângulo equilátero',4:'um quadrado',5:'um pentágono regular',6:'um hexágono regular'}[k],l=ri(4,12),v=ri(0,1);
  return q(kind,v?`O perímetro P de ${name} é função do comprimento ℓ do lado. Qual é a constante de proporcionalidade?`:`O perímetro de ${name} é diretamente proporcional ao lado. Qual é o perímetro, em cm, se o lado medir ${l} cm?`,v?k:k*l,['Todos os polígonos regulares com o mesmo número de lados são semelhantes.',`P = ${k} × ℓ.`,v?`A constante é ${k}.`:`P = ${k} × ${l} = ${k*l} cm.`]);}
 case 'desafio':{
  a=ri(2,7);const p=ri(3,6),r=p+ri(2,5);
  return q(kind,`Desafio: f é uma ${PD} e ${math('f('+p+')='+a*p)}. Determina ${math('f('+r+')+f('+(r-p)+')')}.`,a*(2*r-p),[`k = ${a*p} ÷ ${p} = ${a}.`,`f(${r}) = ${a*r} e f(${r-p}) = ${a*(r-p)}.`,`Soma: ${a*(2*r-p)}.`],{extra:true});}
 case 'geometria':{
  // Triângulo OAB retângulo em A, OA=h, AB=w, B=(w,h)
  let h=ri(2,6),w=ri(3,10),area=h*w/2,v=ri(0,2);
  if(v===0)return q(kind,`Na figura, ${math('OAB')} é um triângulo retângulo em A, com ${math('A(0;'+h+')')}. A sua área é ${geometryStep(area)} unidades quadradas e B pertence ao gráfico de uma função de proporcionalidade direta f. Determina o coeficiente de x em ${math('f(x)=kx')}.`,h/w,[`OA = ${h} e a área é ${geometryStep(area)}.`,`AB = 2 × ${geometryStep(area)} / ${h} = ${w}.`,`B = (${w};${h}) e k = ${h}/${w} = ${geometryStep(h/w)}.`],{diagram:{type:'triangle',h,w},advanced:true});
  if(v===1)return q(kind,`Na figura, ${math('OAB')} é um triângulo retângulo em A. Sabe-se que ${math('OA='+h)}, que ${math('AB='+w)} e que B pertence ao gráfico de uma função de proporcionalidade direta f. Determina a constante de proporcionalidade direta.`,h/w,[`B = (${w};${h}).`,`k = ${h}/${w} = ${geometryStep(h/w)}.`],{diagram:{type:'triangle',h,w},advanced:true});
  return q(kind,`Na figura, ${math('OAB')} é um triângulo retângulo em A, com ${math('A(0;'+h+')')} e B pertencente ao gráfico de ${math('f(x)='+geometryStep(h/w)+'x')}. Determina a área do triângulo.`,area,[`A ordenada de B é ${h}.`,`Da função, a abcissa de B é ${w}.`,`Área = (${h} × ${w})/2 = ${geometryStep(area)}.`],{diagram:{type:'triangle',h,w},advanced:true});}
 case 'geom_duas':{
  // O=(0,0); B=(xb,y) on g(x)=bg*x; A=(xa,y) on f(x)=af*x.
  let af=pick([0.5,1,1.5,2]),bg=pick([2,3,4]);while(bg<=af)bg=pick([2,3,4]);
  let xb=pick([2,3,4]),y=bg*xb,xa=y/af,area=(xa-xb)*y/2;
  let g={type:'two-lines',af,bg,xa,xb,y};
  let v=ri(0,2);
  if(v===0)return q(kind,`No referencial estão representadas as funções de proporcionalidade direta ${math('f(x)='+geometryStep(af)+'x')} e ${math('g(x)='+geometryStep(bg)+'x')}. O ponto B pertence ao gráfico de g e tem abcissa ${xb}. O ponto A pertence ao gráfico de f e tem a mesma ordenada de B. Determina a área do triângulo [OAB].`,area,[`A ordenada de B é g(${xb}) = ${geometryStep(y)}.`,`Como A pertence ao gráfico de f, ${geometryStep(af)} × x_A = ${geometryStep(y)}; logo, x_A = ${geometryStep(xa)}.`,`A base AB mede ${geometryStep(xa-xb)} e a altura é ${geometryStep(y)}.`,`Área = ${geometryStep(xa-xb)} × ${geometryStep(y)} / 2 = ${geometryStep(area)} unidades quadradas.`],{diagram:g,advanced:true});
  if(v===1)return q(kind,`No gráfico, ${math('f(x)='+geometryStep(af)+'x')} e ${math('g(x)='+geometryStep(bg)+'x')}. O ponto B, de abcissa ${xb}, pertence a g; o ponto A pertence a f e tem a mesma ordenada de B. Determina a abcissa de A.`,xa,[`g(${xb}) = ${geometryStep(y)}.`,`f(x_A) = ${geometryStep(y)}; ${geometryStep(af)} × x_A = ${geometryStep(y)}.`,`x_A = ${geometryStep(xa)}.`],{diagram:g,advanced:true});
  return q(kind,`Os pontos A e B pertencem aos gráficos de ${math('f(x)='+geometryStep(af)+'x')} e ${math('g(x)=kx')}, respetivamente, e têm a mesma ordenada. Sabe-se que B tem abcissa ${xb} e ordenada ${geometryStep(y)}. Determina a área do triângulo [OAB].`,area,[`Como B pertence a g, k = ${geometryStep(y)} / ${xb} = ${geometryStep(bg)}.`,`A pertence a f e tem ordenada ${geometryStep(y)}; a sua abcissa é ${geometryStep(y)} / ${geometryStep(af)} = ${geometryStep(xa)}.`,`A base AB mede ${geometryStep(xa-xb)} e a altura mede ${geometryStep(y)}.`,`A área é ${geometryStep(xa-xb)} × ${geometryStep(y)} / 2 = ${geometryStep(area)} unidades quadradas.`],{diagram:g,advanced:true});
 }
 case 'geom_base':{
  // A and B on x-axis, C=(xc,yc) on f(x)=k*x. B-A=base.
  let xa=pick([1,2,3]),base=pick([2,3,4,5]),xb=xa+base,xc=xb+pick([1,2,3]),k=pick([0.5,1,1.5,2,3]),yc=k*xc,area=base*yc/2;
  let g={type:'base-triangle',xa,xb,xc,yc};let v=ri(0,2);
  if(v===0)return q(kind,`No referencial, A(${xa};0), B(${xb};0) e C pertence ao gráfico de uma função de proporcionalidade direta f, tendo abcissa ${xc}. A área do triângulo [ABC] é ${geometryStep(area)} unidades quadradas. Determina a expressão algébrica de f.`,k,[`AB = ${base}.`,`A altura relativa à base AB é ${geometryStep(area)} × 2 / ${base} = ${fmt(yc)}.`,`C = (${xc};${fmt(yc)}).`,`Como f(x)=kx, k = ${fmt(yc)} / ${xc} = ${geometryStep(k)}.`,`Logo, f(x) = ${linearText(k)}.`],{diagram:g,answerType:'expression',advanced:true});
  if(v===1)return q(kind,`Na figura, A(${xa};0), B(${xb};0) e C pertence ao gráfico de ${math('f(x)='+geometryStep(k)+'x')}, com abcissa ${xc}. Determina a área do triângulo [ABC].`,area,[`AB = ${base}.`,`A ordenada de C é f(${xc}) = ${fmt(yc)}.`,`Área = ${base} × ${fmt(yc)} / 2 = ${geometryStep(area)}.`],{diagram:g,advanced:true});
  return q(kind,`No referencial, A(${xa};0), B(${xb};0) e C(${xc};${fmt(yc)}). A função f é de proporcionalidade direta e o seu gráfico passa por O e C. Determina a área do triângulo [ABC].`,area,[`A base AB mede ${base} unidades.`,`A altura relativa a AB é a ordenada de C: ${fmt(yc)}.`,`A área é ${base} × ${fmt(yc)} / 2 = ${geometryStep(area)} unidades quadradas.`],{diagram:g,advanced:true});
 }
 case 'geom_inverso':{
  let h=pick([2,3,4,5,6]),w=pick([4,6,8,10]),area=h*w/2,k=h/w;
  let v=ri(0,1);
  if(v===0)return q(kind,`No referencial, o triângulo [OAB] é retângulo em A, com A(0;${h}) e B pertencente ao gráfico da função de proporcionalidade direta ${math('f(x)='+geometryStep(k)+'x')}. Determina a área do triângulo.`,area,[`A ordenada de B é ${h}.`,`Resolver ${geometryStep(k)} × x_B = ${h}, obtendo x_B = ${w}.`,`A área é ${h} × ${w} / 2 = ${geometryStep(area)}.`],{diagram:{type:'triangle',h,w},advanced:true});
  return q(kind,`O triângulo [OAB] é retângulo em A, com A(0;${h}), área ${geometryStep(area)} e B pertencente ao gráfico de uma função de proporcionalidade direta f. Determina a constante de proporcionalidade direta de f.`,k,[`Área = OA × AB / 2; ${geometryStep(area)} = ${h} × AB / 2.`,`AB = ${w}, logo B = (${w};${h}).`,`k = ${h} / ${w} = ${geometryStep(k)}.`],{diagram:{type:'triangle',h,w},advanced:true});
 }

 }
}
function eligible(){
 let k=modes[mode].filter(k=>k!=='desafio'||(level===3&&$('#extra').checked));
 const pool=level===1?basicKinds:level===3?specialistKinds:null;
 if(pool){const f=k.filter(v=>pool.includes(v));if(f.length)k=f}
 else k=k.filter(v=>!geomKinds.includes(v));
 return k;
}
function validQuestion(item,lvl){
 return !!(item&&item.prompt&&item.steps?.length&&!(typeof item.answer==='number'&&!Number.isFinite(item.answer)));
}
function generateOne(kind){for(let i=0;i<100;i++){const item=getQ(kind);if(validQuestion(item,level))return tidy(item);}throw Error('Não foi possível gerar uma questão válida: '+kind)}
function batch(n){
 const kinds=eligible(),out=[],seen=new Set(),counts={};
 for(let i=0;i<n;i++){
  let sorted=[...kinds].sort((a,b)=>(counts[a]||0)-(counts[b]||0));
  let low=counts[sorted[0]]||0,candidates=sorted.filter(k=>(counts[k]||0)===low);
  let item,kind;
  for(let attempt=0;attempt<100;attempt++){kind=pick(candidates);item=generateOne(kind);if(!seen.has(item.key)&&!history.includes(item.key))break}
  counts[kind]=(counts[kind]||0)+1;seen.add(item.key);out.push(item);
 }
 history.push(...out.map(v=>v.key));history=history.slice(-90);
 return out;
}
function graphSvg(g){
 const width=520,height=300,cx=245,cy=250,scale=23;
 if(g.type==='triangle'){
  const X=62,Y=252,unit=Math.min(340/g.w,175/g.h),base=g.w*unit,top=g.h*unit,xx=X+base,yy=Y-top;
  return `<svg class="graph" viewBox="0 0 520 310" role="img" aria-label="Triângulo OAB retângulo em A e reta de uma função linear">
  <defs><marker id="arrowaxis" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6" fill="none" stroke="#334155"/></marker></defs>
  <line x1="35" y1="${Y}" x2="485" y2="${Y}" stroke="#334155" stroke-width="1.5" marker-end="url(#arrowaxis)"/><line x1="${X}" y1="275" x2="${X}" y2="30" stroke="#334155" stroke-width="1.5" marker-end="url(#arrowaxis)"/>
  <polygon points="${X},${Y} ${X},${yy} ${xx},${yy}" fill="#dcebd2" opacity=".85"/><line x1="${X}" y1="${yy}" x2="${xx}" y2="${yy}" stroke="#4caf67" stroke-width="2"/><line x1="${X}" y1="${Y}" x2="${Math.min(470,X+base*(Y-35)/top)}" y2="${Y-(Math.min(470,X+base*(Y-35)/top)-X)*top/base}" stroke="#4caf67" stroke-width="2.5"/><line x1="${xx}" y1="${yy}" x2="${xx}" y2="${Y}" stroke="#aab4c4" stroke-dasharray="5 4"/><path d="M${X+13},${yy} v13 h-13" fill="none" stroke="#65758b"/>
  <text x="${X-15}" y="${Y+16}" font-size="15">O</text><text x="${X-16}" y="${yy-7}" font-size="15">A</text><text x="${xx+7}" y="${yy-7}" font-size="15">B</text><text x="480" y="${Y+16}" font-size="14">x</text><text x="${X-17}" y="26" font-size="14">y</text><text x="456" y="${Y-(456-X)*top/base-12}" fill="#399451" font-size="15">f</text></svg>`;
 }
 if(['two-lines','base-triangle','compare-graphs','discrete'].includes(g.type)){
  const W=520,H=315,top=27,right=492;let ox=64,oy=265;
  let xmax=10,ymax=10;
  if(g.type==='two-lines'){xmax=Math.max(g.xa,g.xb)*1.17;ymax=g.y*1.35}
  if(g.type==='base-triangle'){xmax=g.xc*1.2;ymax=g.yc*1.4}
  if(g.type==='compare-graphs'){
    let pieces='';
    for(let i=0;i<2;i++){
      const dx=i*255+12,ox2=dx+44,oy2=239;
      const scaleX=144/(g.x*1.2),scaleY=140/(Math.max(1,g.y)*1.35);
      const xx=v=>ox2+v*scaleX,yy=v=>oy2-v*scaleY;
      const intercept=i===g.directIndex?0:g.intercept;
      const slope=(g.y-intercept)/g.x;
      pieces+=`<line x1="${dx+15}" y1="${oy2}" x2="${dx+233}" y2="${oy2}" stroke="#344054"/><line x1="${ox2}" y1="${oy2+12}" x2="${ox2}" y2="34" stroke="#344054"/><path d="M${xx(0)},${yy(intercept)} L${xx(g.x*1.2)},${yy(intercept+slope*g.x*1.2)}" stroke="#315ee7" stroke-width="2.6"/><circle cx="${xx(g.x)}" cy="${yy(g.y)}" r="4" fill="#c13e58"/><text x="${xx(g.x)+5}" y="${yy(g.y)-7}">P</text><text x="${dx+90}" y="282" font-size="15">Gráfico ${i+1}</text>`;
    }
    return `<svg class="graph" viewBox="0 0 520 300" role="img" aria-label="Comparação de dois gráficos, um passa pela origem">${pieces}</svg>`;
  }
  if(g.type==='discrete'){ox=260;xmax=4;ymax=Math.max(4,...g.ys.map(Math.abs))*1.3}
  let sx=(right-ox)/xmax,sy=(oy-top)/ymax;
  if(g.type==='discrete'){ox=260; sx=43; sy=Math.min(29,103/Math.max(1,...g.ys.map(Math.abs)));}
  if(g.type==='discrete')oy=156;
  const X=v=>ox+v*sx,Y=v=>oy-v*sy;
  let s=`<svg class="graph" viewBox="0 0 ${W} ${H}" role="img" aria-label="Representação gráfica de funções e geometria"><defs><marker id="matharrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#334155"/></marker></defs>`;
  if(g.type==='discrete'){
    for(let i=-3;i<=3;i++)s+=`<line x1="${X(i)}" y1="${Y(-ymax)}" x2="${X(i)}" y2="${Y(ymax)}" stroke="#e0e7ef"/>`;
    for(let j=-Math.ceil(ymax);j<=Math.ceil(ymax);j++)s+=`<line x1="${X(-4)}" y1="${Y(j)}" x2="${X(4)}" y2="${Y(j)}" stroke="#e0e7ef"/>`;
  }
  s+=`<line x1="${g.type==='discrete'?X(-4):32}" y1="${Y(0)}" x2="${right}" y2="${Y(0)}" stroke="#344054" stroke-width="1.8" marker-end="url(#matharrow)"/><line x1="${ox}" y1="${g.type==='discrete'?286:286}" x2="${ox}" y2="20" stroke="#344054" stroke-width="1.8" marker-end="url(#matharrow)"/><text x="${right-8}" y="${Y(0)+18}">x</text><text x="${ox-18}" y="20">y</text><text x="${ox-16}" y="${oy+17}">O</text>`;
  if(g.type==='two-lines'){
    const {af,bg,xa,xb,y}=g;
    s+=`<polygon points="${X(0)},${Y(0)} ${X(xb)},${Y(y)} ${X(xa)},${Y(y)}" fill="#9c90da" fill-opacity=".42" stroke="#6155ac" stroke-width="1.4"/>`;
    s+=`<path d="M${X(0)},${Y(0)} L${X(Math.min(xmax,ymax/af))},${Y(Math.min(af*xmax,ymax))}" stroke="#d64d50" stroke-width="2.5"/><path d="M${X(0)},${Y(0)} L${X(Math.min(xmax,ymax/bg))},${Y(Math.min(bg*xmax,ymax))}" stroke="#29936a" stroke-width="2.5"/>`;
    s+=`<line x1="${X(xb)}" y1="${Y(y)}" x2="${X(xb)}" y2="${Y(0)}" stroke="#64748b" stroke-dasharray="4 4"/><text x="${X(xb)+3}" y="${Y(y)-9}">B</text><text x="${X(xa)+5}" y="${Y(y)+6}">A</text><text x="${X(xb)-5}" y="${Y(0)+18}">${xb}</text><text x="${X(Math.min(xmax*.9,ymax/af*.9))-12}" y="${Y(af*Math.min(xmax*.9,ymax/af*.9))-8}" fill="#d64d50">f</text><text x="${X(Math.min(xmax*.9,ymax/bg*.9))-12}" y="${Y(bg*Math.min(xmax*.9,ymax/bg*.9))-8}" fill="#29936a">g</text>`;
  }
  if(g.type==='base-triangle'){
    const {xa,xb,xc,yc}=g;
    s+=`<polygon points="${X(xa)},${Y(0)} ${X(xb)},${Y(0)} ${X(xc)},${Y(yc)}" fill="#ffb66c" fill-opacity=".55" stroke="#d97706" stroke-width="2"/><line x1="${X(0)}" y1="${Y(0)}" x2="${X(xmax)}" y2="${Y(yc/xc*xmax)}" stroke="#3264d6" stroke-width="2.5"/><line x1="${X(xc)}" y1="${Y(yc)}" x2="${X(xc)}" y2="${Y(0)}" stroke="#64748b" stroke-dasharray="4 4"/><text x="${X(xa)-7}" y="${Y(0)+18}">A</text><text x="${X(xb)-7}" y="${Y(0)+18}">B</text><text x="${X(xc)-5}" y="${Y(yc)-9}">C</text><text x="${X(xmax)-18}" y="${Y(yc/xc*xmax)-8}">f</text>`;
  }
  if(g.type==='compare-graphs'){
    // two separate mini-graphs: same marked point, different y-intercept
    let pieces='';for(let i=0;i<2;i++){
      let dx=i*255+30,ox2=dx+36,oy2=230,scaleX=165/(g.x*1.4),scaleY=140/(g.y*1.5),yy=v=>oy2-v*scaleY,xx=v=>ox2+v*scaleX;
      let intercept=i===0?Math.max(1,g.y/3):0;
      pieces+=`<line x1="${dx}" y1="${oy2}" x2="${dx+220}" y2="${oy2}" stroke="#344054"/><line x1="${ox2}" y1="${oy2+15}" x2="${ox2}" y2="45" stroke="#344054"/><path d="M${xx(0)},${yy(intercept)} L${xx(g.x*1.25)},${yy(g.y+(g.y-intercept)*.25)}" stroke="#315ee7" stroke-width="2.6"/><circle cx="${xx(g.x)}" cy="${yy(g.y)}" r="4" fill="#c13e58"/><text x="${xx(g.x)+5}" y="${yy(g.y)-7}">P</text><text x="${dx+80}" y="275" font-size="15">Gráfico ${i+1}</text>`;
    }return `<svg class="graph" viewBox="0 0 520 300" role="img" aria-label="Comparação de dois gráficos, um passa pela origem">${pieces}</svg>`;
  }
  if(g.type==='discrete'){
    g.xs.forEach((v,i)=>s+=`<circle cx="${X(v)}" cy="${Y(g.ys[i])}" r="4.7" fill="#2449b0"/>`);
    for(let j=-Math.floor(ymax);j<=Math.floor(ymax);j+=2){if(j!==0)s+=`<text x="${ox-9}" y="${Y(j)+4}" text-anchor="end" font-size="10">${j}</text>`;}
    for(let i=-3;i<=3;i++)if(i)s+=`<text x="${X(i)}" y="${Y(0)+17}" text-anchor="middle" font-size="11">${i}</text>`;
  }
  return s+'</svg>';
 }
 if(g.type==='arrows'){
  let s='<svg class="graph" viewBox="0 0 520 245" role="img" aria-label="Diagrama de setas de uma função"><ellipse cx="135" cy="122" rx="85" ry="110" fill="#edf3ff" stroke="#7192d4" stroke-width="2"/><ellipse cx="390" cy="122" rx="85" ry="110" fill="#f0f7ed" stroke="#70aa72" stroke-width="2"/>';
  let uniq=[...new Set(g.ys)],yy=v=>45+uniq.indexOf(v)*Math.min(62,155/Math.max(1,uniq.length-1));
  g.xs.forEach((v,i)=>{let y=45+i*75;s+=`<text x="130" y="${y+5}" font-size="18" text-anchor="middle">${v}</text><path d="M155,${y} Q255,${y} 370,${yy(g.ys[i])}" fill="none" stroke="#34435b" stroke-width="1.7"/><path d="M363,${yy(g.ys[i])-4} L370,${yy(g.ys[i])} L362,${yy(g.ys[i])+4}" fill="none" stroke="#34435b"/>`});
  uniq.forEach(v=>s+=`<text x="400" y="${yy(v)+5}" font-size="18" text-anchor="middle">${v}</text>`);return s+'</svg>';
 }
 return lineGraph(g);
}
function tableHtml(t,print=false){return `<table class="function-table"><tr><th>x</th>${t.xs.map(v=>`<td>${fmt(v)}</td>`).join('')}</tr><tr><th>f(x)</th>${t.ys.map((v,i)=>`<td class="${t.hide?.includes(i)?'missing':''}">${t.hide?.includes(i)?(print?'________':'?'):fmt(v)}</td>`).join('')}</tr></table>`}
function visual(item,print=false){const g=item.diagram;return (g?(g.type==='map'?mapSvg(g):g.type==='context'?contextSvg(g):graphSvg(g)):'')+(item.table?tableHtml(item.table,print):'')}
function typeset(el){if(window.MathJax?.typesetPromise)window.MathJax.typesetPromise([el]).catch(()=>{});}
function inputHtml(item,id){if(item.answerType==='choice')return `<div class="options">${item.choices.map((v,i)=>`<label class="test-choice"><input type="radio" name="${id}" value="${v}" class="visually-hidden"><span class="letter">${String.fromCharCode(65+i)}</span><span>${v}</span></label>`).join('')}</div>`;return `<label for="${id}">${['expression','affine'].includes(item.answerType)?'Expressão algébrica:':'Resposta numérica:'} <input id="${id}" type="text" autocomplete="off" placeholder="${['expression','affine'].includes(item.answerType)?'Ex.: p(h)=3h+5':'Escreve a resposta'}"></label>`}
function response(item,id){if(item.answerType==='choice')return document.querySelector(`input[name="${id}"]:checked`)?.value||'';return $('#'+id)?.value?.trim()||''}
function parseExpression(v){let s=cleanInput(v).replace(/,/g,'.');s=s.replace(/^(?:f\(x\)|p\(x\))=/,'').replace(/^y=/,'').replace(/\\frac\{(-?\d+)\}\{(\d+)\}x$/,'$1/$2x');if(!s.endsWith('x'))return NaN;s=s.slice(0,-1);if(s===''||s==='+')return 1;if(s==='-')return -1;if(s.includes('/')){let [a,b]=s.split('/').map(Number);return b? a/b:NaN}return Number(s)}
function correct(item,v){if(item.answerType==='affine'){let t=String(v).toLowerCase().replace(/\s/g,'').replace(/,/g,'.').replace(/^p\(h\)=/,'').replace(/^y=/,'');return t===`${item.rate}h+${item.fixed}`||t===`${item.fixed}+${item.rate}h`;}if(item.answerType==='choice')return v.toLowerCase()===item.answer.toLowerCase();if(!v)return false;return eq(item.answerType==='expression'?parseExpression(v):num(v),item.answer)}
function nextQ(){current=batch(1)[0];$('#qtag').textContent='Treino · '+levels[level];$('#familytag').textContent=kindLabels[current.kind]+(current.extra?' · Aprofundamento':'');$('#question').innerHTML=current.prompt;$('#graphbox').innerHTML=visual(current);$('#response').innerHTML=inputHtml(current,'ans');$('#feedback').className='hidden feedback';$('#feedback').innerHTML='';typeset($('#train'))}
function showSolution(){let e=$('#feedback');e.className='feedback';e.innerHTML='<span>Resolução</span><ol>'+current.steps.map(x=>'<li>'+x+'</li>').join('')+'</ol>';typeset(e)}
$('#check').onclick=()=>{let v=response(current,'ans'),ok=correct(current,v),e=$('#feedback');e.className='feedback'+(ok?'':' bad');e.textContent=ok?'Correto! Muito bem.':'Ainda não está correto. '+(hintFor(current,v)||'Revê o raciocínio ou consulta a resolução.')};
$('#solution').onclick=showSolution;$('#next').onclick=nextQ;
$$('#levels .choice').forEach(b=>b.onclick=()=>{level=+b.dataset.level;$$('#levels .choice').forEach(x=>x.classList.toggle('active',x===b));$('#extra').disabled=level!==3;if(level!==3)$('#extra').checked=false;nextQ()});
$$('#families .choice').forEach(b=>b.onclick=()=>{mode=b.dataset.family;$$('#families .choice').forEach(x=>x.classList.toggle('active',x===b));nextQ()});
$('#extra').disabled=true;$('#extra').onchange=nextQ;
$$('.tabs button').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;$$('.tabs button').forEach(x=>x.classList.toggle('active',x===b));$('#config').classList.toggle('hidden',tab!=='treino');$('#train').classList.toggle('hidden',tab!=='treino');$('#test').classList.toggle('hidden',tab!=='teste');$('#sheet').classList.toggle('hidden',tab!=='ficha');$('#worksheet').classList.toggle('hidden',tab!=='ficha'||$('#sheetpreview').classList.contains('hidden'))});

const sheetGroups=[
 {id:'calculo',name:'Conceito de função',desc:'Correspondências, domínio, contradomínio, imagens e objetos.',items:[
 ['conceito','Conceito, domínio e contradomínio',['e_funcao','dominio','contradominio']],
 ['imagens','Imagens e objetos',['imagem_diagrama','imagem','objeto','expressao_imagem','expressao_objeto']]
 ]},
 {id:'representacoes',name:'Gráficos e representações',desc:'Gráficos, tabelas e expressões.',items:[
 ['graficos','Leitura e interpretação de gráficos',['grafico','grafico_comparar','funcao_finita','leitura_grafico']],
 ['expressoes','Tabelas e expressões algébricas',['constante_tabela','tabela','ponto','expressao','expr_tabela']]
 ]},
 {id:'aplicacoes',name:'Proporcionalidade direta',desc:'Reconhecimento, problemas e geometria.',items:[
 ['reconhecer','Reconhecer e justificar',['proporcao','reconhecer_contexto']],
 ['problemas','Problemas e figuras semelhantes',['contexto','comparar','semelhanca']],
 ['geometria','Funções e geometria',['geometria','geom_duas','geom_base','geom_inverso']]
 ]}
];
let activeGroups=new Set(['calculo','representacoes','aplicacoes']),sheetCounts={conceito:0,imagens:0,graficos:0,expressoes:0,reconhecer:0,problemas:0,geometria:0},showSheetSolutions=false;
function sheetEligible(topic){return topic!=='geometria'||+$('#sheetlevel').value===3}
function sheetTotal(){return sheetGroups.reduce((n,g)=>n+(activeGroups.has(g.id)?g.items.reduce((z,it)=>z+(sheetEligible(it[0])?(sheetCounts[it[0]]||0):0),0):0),0)}
function renderSheetConfig(){
 $('#sheetgroups').innerHTML=sheetGroups.map(g=>`<label class="sheet-group ${activeGroups.has(g.id)?'active':''}"><input type="checkbox" data-group="${g.id}" ${activeGroups.has(g.id)?'checked':''}><span>${g.name}<small>${g.desc}</small></span></label>`).join('');
 $('#sheetgroups').querySelectorAll('input').forEach(i=>i.onchange=()=>{if(i.checked)activeGroups.add(i.dataset.group);else activeGroups.delete(i.dataset.group);renderSheetConfig()});
 $('#sheetcounts').innerHTML=sheetGroups.filter(g=>activeGroups.has(g.id)).map(g=>`<div><h3>${g.name}</h3>${g.items.filter(it=>sheetEligible(it[0])).map(it=>`<div class="sheet-count-row"><span>${it[1]}</span><div class="counter"><button data-minus="${it[0]}" aria-label="Diminuir">−</button><input type="number" min="0" max="30" value="${sheetCounts[it[0]]||0}" data-number="${it[0]}" aria-label="Número de questões: ${it[1]}"><button data-plus="${it[0]}" aria-label="Aumentar">+</button></div></div>`).join('')}</div>`).join('');
 $('#sheetcounts').querySelectorAll('[data-minus]').forEach(b=>b.onclick=()=>{sheetCounts[b.dataset.minus]=Math.max(0,(sheetCounts[b.dataset.minus]||0)-1);renderSheetConfig()});
 $('#sheetcounts').querySelectorAll('[data-plus]').forEach(b=>b.onclick=()=>{sheetCounts[b.dataset.plus]=Math.min(30,(sheetCounts[b.dataset.plus]||0)+1);renderSheetConfig()});
 $('#sheetcounts').querySelectorAll('[data-number]').forEach(i=>i.onchange=()=>{sheetCounts[i.dataset.number]=Math.max(0,Math.min(30,Number(i.value)||0));renderSheetConfig()});
 $('#sheettotal').textContent='Total: '+sheetTotal()+' questões';
 $('#make').disabled=sheetTotal()===0;
}
$('#sheetlevel').onchange=renderSheetConfig;
// V13: selection by mathematical family, question structure and exact content.
// Each topic has at most three visible options; diversity is enforced across the whole sheet.
function structureKey(item){
 const text=item.prompt.replace(/<[^>]*>/g,' ').replace(/\\\([^)]*\\\)/g,' MATH ')
  .replace(/[-+]?\d+(?:[.,]\d+)?/g,'#').replace(/\s+/g,' ').trim().toLowerCase();
 return item.skill||item.kind+'|'+text.slice(0,220);
}
function normalizedQuestion(item){
 return item.prompt.replace(/\s+/g,' ').trim()+'|'+JSON.stringify(item.table||{})+'|'+JSON.stringify(item.diagram||{})+'|'+item.answer;
}
function structureCountLimit(fingerprint,structures,levelNow){return (structures.get(fingerprint)||0)>=(levelNow===3?2:2)}
function selectBalancedQuestion(kinds,used,structures,families,recent,levelNow){
 const allowed=levelNow===1?basicKinds:levelNow===3?specialistKinds:null;
 let pool=allowed?kinds.filter(k=>allowed.includes(k)):kinds.filter(k=>!geomKinds.includes(k));
 if(!pool.length)pool=kinds;
 let best=null,score=-Infinity;
 for(const family of pool){
  for(let attempt=0;attempt<65;attempt++){
   const item=generateOne(family);
   const signature=normalizedQuestion(item),fingerprint=structureKey(item);
   if(used.has(signature))continue;
   /* Variar primeiro; nunca deixar de entregar uma questão pedida. */
   const candidateScore=-((families.get(family)||0)*1900+(structures.get(fingerprint)||0)*3600+(recent.slice(-3).includes(family)?1400:0))+Math.random()*8;
   if(candidateScore>score){best={item,family,fingerprint,signature};score=candidateScore}
  }
 }
 return best;
}
function generateSheet(){
 const oldLevel=level;level=+$('#sheetlevel').value;
 const groups=sheetGroups.filter(g=>activeGroups.has(g.id)),arr=[];
 const used=new Set(),structures=new Map(),globalFamily=new Map(),recentFamilies=[];
 // Round-robin topics within each section: avoid blocks of near-identical questions.
 for(const g of groups){
  const tasks=g.items.filter(([topic])=>sheetEligible(topic)).map(([topic,,kinds])=>({kinds,left:sheetCounts[topic]||0}));
  while(tasks.some(t=>t.left>0)){
   for(const task of tasks){
    if(task.left<=0)continue;
    task.left--;
    const best=selectBalancedQuestion(task.kinds,used,structures,globalFamily,recentFamilies,level);
    if(!best)continue;
    globalFamily.set(best.family,(globalFamily.get(best.family)||0)+1);
    structures.set(best.fingerprint,(structures.get(best.fingerprint)||0)+1);
    used.add(best.signature);recentFamilies.push(best.family);
    arr.push({...best.item,group:g.name});
   }
  }
 }
 level=oldLevel;
 if($('#sheetorder').value==='mix'){for(let i=arr.length-1;i>0;i--){let j=ri(0,i);[arr[i],arr[j]]=[arr[j],arr[i]]}}
 const asked=sheetTotal();if(arr.length<asked)alert(`Foram geradas ${arr.length} de ${asked} questões: não há mais variantes diferentes para os tipos escolhidos.`);
 sheet=arr;showSheetSolutions=$('#withanswers').checked;renderWorksheet();$('#sheetconfig').classList.add('hidden');$('#sheetpreview').classList.remove('hidden');$('#worksheet').classList.remove('hidden');$('#togglesolutions').textContent=showSheetSolutions?'Ocultar soluções':'Ver soluções';$('#worksheet').scrollIntoView({behavior:'smooth'});
}
function formatSolutionStep(step){
 const esc=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 let t=esc(step);
 // MathJax converts these explicitly marked expressions; never delete f or g.
 t=t.replace(/\b([fg])\(([-+]?\d+(?:[.,]\d+)?)\)\s*=\s*([-+]?\d+(?:[.,]\d+)?)/g,
  (_,fn,x,y)=>math(fn+'('+x.replace(',','{,}')+')='+y.replace(',','{,}')));
 t=t.replace(/\b([fg])\(x\)\s*=\s*([-+]?\d+(?:[.,]\d+)?)x\b/g,
  (_,fn,k)=>math(fn+'(x)='+k.replace(',','{,}')+'x'));
 t=t.replace(/\b([fg])\(x\)\s*=\s*kx\b/g,(_,fn)=>math(fn+'(x)=kx'));
 t=t.replace(/\bk_([fg])\b/g,(_,fn)=>math('k_'+fn));
 return t;
}
function renderWorksheet(){
 let grouped=$('#sheetorder').value==='group',last='';
 let sections=sheet.map((v,i)=>{let heading=grouped&&v.group!==last?`<div class="section-title">${v.group}</div>`:'';last=v.group;return `${heading}<div class="item"><span class="itemnum">${i+1}.</span>${v.prompt}${visual(v,true)}${sheetOptions(v)}<div class="blank"></div></div>`}).join('');
 let solutions=`<div class="sheet-solutions ${showSheetSolutions?'':'hidden-print'}"><h2>Soluções</h2>${sheet.map((v,i)=>`<div class="solution-item"><p>${i+1}. ${v.answerType==='affine'?math(v.expressionText):v.answerType==='expression'?math((v.fn||'f')+'(x)='+linearText(v.answer)):typeof v.answer==='number'?exactMath(v.answer):v.answer}</p><ol>${v.steps.map(step=>`<li>${formatSolutionStep(step)}</li>`).join('')}</ol></div>`).join('')}</div>`;
 $('#worksheet').innerHTML=`<header><h2>Ficha de trabalho — Funções</h2><p>7.º ano · ${levels[+$('#sheetlevel').value]}</p></header><div class="meta"><span>Nome: __________________________</span><span>Turma: ______</span><span>Data: ____ / ____ / ______</span></div>${sections}${solutions}<footer>© 2026 — Nuno Araújo · MathLab 7–9</footer>`;
 typeset($('#worksheet'));
}
$('#make').onclick=generateSheet;$('#regenerate').onclick=generateSheet;
$('#reconfigure').onclick=()=>{$('#sheetconfig').classList.remove('hidden');$('#sheetpreview').classList.add('hidden');$('#worksheet').classList.add('hidden')};
$('#togglesolutions').onclick=()=>{showSheetSolutions=!showSheetSolutions;$('#togglesolutions').textContent=showSheetSolutions?'Ocultar soluções':'Ver soluções';renderWorksheet()};
$('#print').onclick=()=>{window.print()};
let testState='intro',errorPractice=[],testLevel=2,testMode='misto';
 $('#testlevel').onchange=()=>{$('#testextra').disabled=$('#testlevel').value!=='3';if($('#testextra').disabled)$('#testextra').value='no'};
function renderTest(){
 if(testState==='intro'){$('#testintro').classList.remove('hidden');$('#testarea').innerHTML='';return}
 $('#testintro').classList.add('hidden');
 if(testState==='result'){
  const score=test.filter((v,i)=>correct(v,answers[i]||'')).length;
  $('#testarea').innerHTML=`<h2>Resultado do teste</h2><div class="result"><div class="score">${score}/10</div><p>${score===10?'Excelente trabalho!':'Revê os procedimentos e treina os erros identificados.'}</p></div><div class="result-buttons"><button id="review">Rever respostas</button><button id="errors">Treinar os meus erros</button><button id="restart">Novo teste</button></div>`;
  $('#review').onclick=()=>{testState='review';renderTest()};
  $('#errors').onclick=()=>{errorPractice=test.filter((v,i)=>!correct(v,answers[i]||''));if(!errorPractice.length){alert('Não há respostas erradas para treinar.');return}testState='errors';ti=0;renderTest()};
  $('#restart').onclick=startTest;return;
 }
 if(testState==='review'){
  $('#testarea').innerHTML=`<h2>Revisão das respostas</h2>`+test.map((v,i)=>{let ok=correct(v,answers[i]||'');return `<div class="review-card ${ok?'ok':''}"><div>Questão ${i+1} · ${kindLabels[v.kind]}</div><div class="statement">${v.prompt}</div>${visual(v)}<div class="review-answer">A tua resposta: ${answers[i]||'Sem resposta'}</div><div>${ok?'Resposta correta.':'Confirma os procedimentos e verifica o resultado.'}</div><div class="review-correct">Resposta correta: ${v.expressionText|| (v.answerType==='expression'?(v.fn||'f')+'(x)='+exactFraction(v.answer)+'x':typeof v.answer==='number'?exactFraction(v.answer):v.answer)}</div><ol class="review-steps">${v.steps.map(x=>`<li>${x}</li>`).join('')}</ol></div>`}).join('')+`<div class="actions"><button id="backresult">Voltar ao resultado</button></div>`;
  $('#backresult').onclick=()=>{testState='result';renderTest()};typeset($('#testarea'));return;
 }
 if(testState==='errors'){
  let v=errorPractice[ti];
  $('#testarea').innerHTML=`<div class="test-head"><span class="pill">Treinar os meus erros</span><span>Exercício ${ti+1} de ${errorPractice.length}</span></div><div class="test-body"><p class="statement">${v.prompt}</p>${visual(v)}${inputHtml(v,'errorans')}</div><div id="errorfeedback"></div><div class="test-actions"><button id="errorcheck">Verificar</button><button id="errorsolution">Ver resolução</button><button id="errornext" class="primary">${ti===errorPractice.length-1?'Concluir':'Seguinte'}</button></div>`;
  $('#errorcheck').onclick=()=>{$('#errorfeedback').textContent=correct(v,response(v,'errorans'))?'Correto!':'Ainda não está correto.'};
  $('#errorsolution').onclick=()=>{$('#errorfeedback').innerHTML='<ol>'+v.steps.map(x=>'<li>'+x+'</li>').join('')+'</ol>'};
  $('#errornext').onclick=()=>{ti++;if(ti>=errorPractice.length)testState='result';renderTest()};typeset($('#testarea'));return;
 }
 let v=test[ti],answered=answers.filter(x=>String(x||'').trim()).length;
 $('#testarea').innerHTML=`<div class="test-head"><span class="pill">7.º ano · ${levels[testLevel]} · ${testMode==='misto'?'Todos os conteúdos':testMode==='conceitos'?'Conceito de função':testMode==='graficos'?'Gráficos':'Proporcionalidade direta'}</span><span>Questão ${ti+1} de 10</span></div><div class="progress"><div style="width:${(ti+1)*10}%"></div></div><div class="test-body"><p class="statement">${v.prompt}</p>${visual(v)}${inputHtml(v,'testans')}</div><div class="test-nav">${test.map((x,i)=>`<button class="${i===ti?'active':''} ${answers[i]?'answered':''}" data-jump="${i}" aria-label="Ir para a questão ${i+1}">${i+1}</button>`).join('')}</div><div class="test-actions"><button id="testprev" ${ti===0?'disabled':''}>Anterior</button><button id="testnext" ${ti===9?'disabled':''}>Seguinte</button><button class="primary" id="testfinish">Terminar teste</button></div>`;
 if(v.answerType==='choice'){let selected=answers[ti]||'';$$('#testarea input[name=testans]').forEach(el=>{el.checked=el.value===selected;el.closest('label').classList.toggle('selected',el.checked);el.onchange=()=>{$$('#testarea input[name=testans]').forEach(x=>x.closest('label').classList.toggle('selected',x.checked))}})}
 else $('#testans').value=answers[ti]||'';
 const save=()=>{answers[ti]=response(v,'testans')};
 $('#testprev').onclick=()=>{save();ti--;renderTest()};
 $('#testnext').onclick=()=>{save();ti++;renderTest()};
 $$('[data-jump]').forEach(b=>b.onclick=()=>{save();ti=+b.dataset.jump;renderTest()});
 $('#testfinish').onclick=()=>{save();let empty=answers.filter(v=>!String(v||'').trim()).length;if(empty&&!confirm(`Tens ${empty} questão(ões) sem resposta. Queres terminar o teste?`))return;testState='result';renderTest()};
 typeset($('#testarea'));
}
function startTest(){
 testLevel=+$('#testlevel').value;testMode=$('#testmode').value;
 const savedLevel=level,savedMode=mode,savedExtra=$('#extra').checked;
 level=testLevel;mode=testMode;$('#extra').checked=testLevel===3&&$('#testextra').value==='yes';
 test=batch(10);
 level=savedLevel;mode=savedMode;$('#extra').checked=savedExtra;
 ti=0;answers=Array(10).fill('');testState='running';renderTest();
}
$('#teststart').onclick=startTest;
window.__fn={setLevel:v=>{level=v},generateOne,visual,formatSolutionStep,exactFraction,exactMath,math,linearText,sheetGroups};

})(SB.document,SB.window);
/* ── fim do original ── */

const FN=SB.window.__fn;
const ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const tex=s=>String(s).replace(/(\d),(\d)/g,'$1{,}$2');
const num=v=>{const t=FN.exactFraction(v),m=String(t).match(/^(-?)(\d+)\/(\d+)$/);return m?m[1]+'\\frac{'+m[2]+'}{'+m[3]+'}':tex(t)};
const run=(kinds,flag)=>(level,year)=>{FN.setLevel(level);
 const pool=kinds.filter(k=>!k.startsWith('triangulo_')||level===3),ks=pool.length?pool:kinds,kind=ks[ri(0,ks.length-1)];
 const it=FN.generateOne(kind);
 const o={prompt:String(it.prompt),keepPrompt:true,steps:(it.steps||[]).map(s=>({t:'',m:[],text:FN.formatSolutionStep(s)})),family:flag==='err'||kind==='erro_afim'?'erro-'+kind:(flag==='prob'?'problema-'+kind:kind)};
 const fig=FN.visual(it,true);if(fig)o.visual=fig;
 if(it.answerType==='choice'){
  if(it.choices.length===2&&/^(Sim|Não)$/.test(String(it.answer))){o.type='tf';o.tfOptions=['Sim','Não'];o.correct=it.answer==='Sim'?0:1;o.answer=it.answer}
  else{o.type='mc';o.choices=it.choices.map(String);o.correct=o.choices.indexOf(String(it.answer));o.answer=String(it.answer)}
 }else{
  if(it.answerType==='affine')o.answer=tex(it.expressionText);
  else if(it.answerType==='expression')o.answer=(it.fn||'f')+'(x)='+tex(FN.linearText(it.answer));
  else o.answer=num(it.answer);
  if(flag==='prob')o.type='prob';else if(kind==='erro_afim')o.type='err';
 }
 return o};
const fams={};

FN.sheetGroups.forEach(g=>g.items.forEach(it=>{fams[it[0]]={years:[7],label:it[1]+' (7.º)',run:run(it[2],['problemas','geometria'].includes(it[0])?'prob':'')}}));
root.MathLabFuncoes7=A.make({prefix:'F7',fams});
})(typeof window!=='undefined'?window:globalThis);
