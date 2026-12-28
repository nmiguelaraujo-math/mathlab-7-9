/* MathLab 7–9 · Equações do 1.º grau · motor original (Equacoes_1_grau_V1_engine.js, sem alterações) + adaptador para a Ficha global. Requer MathLab_sandbox_V1.js */
(function(root){'use strict';
const SB=root.MathLabSandbox.make();
/* ── original: Equacoes_1_grau_V1_engine.js ── */
(function(document,window){
(()=>{'use strict';
const $=id=>document.getElementById(id),ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,pick=a=>a[ri(0,a.length-1)];
const nz=(a,b)=>{let n=0;while(!n)n=ri(a,b);return n};
const sign=n=>n===0?'':n<0?`- ${Math.abs(n)}`:`+ ${n}`;
const coef=(a,v='x')=>a===1?v:a===-1?`-${v}`:`${a}${v}`;
const factor=a=>a===1?'':a===-1?'-':String(a);
const lin=(a,b)=>`${coef(a)} ${sign(b)}`;
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const frac=(n,d=1)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d);n/=g;d/=g;return d===1?String(n):`\\frac{${n}}{${d}}`};
const solution=(n,d=1)=>{const x=frac(n,d);return{x,value:n/d,answer:`x=${x}`,set:`\\left\\{${x}\\right\\}`}};
const normal=(question,steps,n,d=1,family='calculo',label='Resolver a equação')=>({question,steps,solution:solution(n,d),family,label});
const special=(question,steps,type,family='selecao',label='Classificar a equação')=>({question,steps,solution:type==='identity'?{answer:'\\text{Equação possível indeterminada}',set:'\\mathbb R'}:{answer:'\\text{Equação impossível}',set:'\\varnothing'},family,label});

function simple(year,level){
 const x=ri(-9,12);
 if(year===7&&level===1){
  const kind=ri(1,3),a=ri(2,7),b=nz(-12,12);
  if(kind===1)return normal(`x ${sign(b)}=${x+b}`,[`x=${x+b} ${sign(-b)}`,`x=${x}`],x,1,'isolar-adicao');
  if(kind===2)return normal(`${a}x=${a*x}`,[`x=\\frac{${a*x}}{${a}}`,`x=${x}`],x,1,'isolar-produto');
  const c=a*x+b;return normal(`${a}x ${sign(b)}=${c}`,[`${a}x=${c} ${sign(-b)}`,`${a}x=${a*x}`,`x=${x}`],x,1,'isolar');
 }
 const a=nz(-8,8),b=nz(-14,14),c=a*x+b;
 let r;do r=nz(-6,6);while(r===a);
 const s=c-r*x;
 return normal(`${lin(a,b)}=${lin(r,s)}`,[`${coef(a)} ${sign(-r)}x=${s} ${sign(-b)}`,`${coef(a-r)}=${(a-r)*x}`,`x=${x}`],x,1,'ambos-membros');
}
function parentheses(year,level){
 const x=ri(-8,10),positiveOnly=year===7||(year===8&&level===1),k=positiveOnly?ri(2,5):nz(-5,5),p=nz(-6,6),q=nz(-10,10);
 let r;do r=positiveOnly?ri(1,5):nz(-5,5);while(r===k);
 const leftA=k,leftB=k*p+q,s=(leftA-r)*x+leftB;
 if(level<3||Math.random()<.55)return normal(`${factor(k)}(x ${sign(p)}) ${sign(q)}=${lin(r,s)}`,[`${coef(k)} ${sign(k*p)} ${sign(q)}=${lin(r,s)}`,`${lin(k,k*p+q)}=${lin(r,s)}`,`${coef(k-r)}=${s-(k*p+q)}`,`x=${x}`],x,1,'parenteses');
 let h;do h=positiveOnly?ri(2,5):nz(-4,4);while(h===k);
 const t=nz(-5,5),u=nz(-8,8),rightA=h,rightB=h*t+u,s2=rightA*x+rightB-leftA*x-k*p;
 return normal(`${factor(k)}(x ${sign(p)}) ${sign(s2)}=${factor(h)}(x ${sign(t)}) ${sign(u)}`,[`${coef(k)} ${sign(k*p)} ${sign(s2)}=${coef(h)} ${sign(h*t)} ${sign(u)}`,`${lin(k,k*p+s2)}=${lin(h,h*t+u)}`,`${coef(k-h)}=${h*t+u-(k*p+s2)}`,`x=${x}`],x,1,'dois-parenteses');
}
function fractions(level){
 // Construção inversa: a solução é escolhida primeiro e ambos os membros são
 // calculados a partir dela. Nunca devolver uma identidade como solução única.
 const x=ri(-7,9),d1=pick([2,3,4,5]),d2=pick([2,3,4,5,6]);
 const m=d1*d2/gcd(d1,d2),f1=m/d1,f2=m/d2;
 let a=nz(-5,5),r=nz(-5,5);
 while(f1*a===f2*r)r=nz(-5,5);
 const p=nz(-7,7),numerator=(a*x+p)*f1-r*x*f2;
 // Equação (ax+p)/d1 = (rx+q)/d2, com q racional representado
 // sem introduzir identidades. Escolher q inteiro ajustando r e p.
 // Alternativa robusta: o segundo membro é (rx)/d2 + constante racional.
 const constant=frac(numerator,m);
 const question=`\\frac{${coef(a)} ${sign(p)}}{${d1}}=\\frac{${coef(r)}}{${d2}} ${numerator<0?'-':'+'} ${frac(Math.abs(numerator),m)}`;
 const lhsA=f1*a,rhsA=f2*r;
 return normal(question,[`${f1}(${coef(a)} ${sign(p)})=${coef(rhsA)} ${sign(numerator)}`,
  `${coef(lhsA)} ${sign(f1*p)}=${coef(rhsA)} ${sign(numerator)}`,
  `${coef(lhsA-rhsA)}=${numerator-f1*p}`,`x=${x}`],x,1,'fracoes');
}
function specialistPlain(){
 const x=ri(-8,10),a=nz(-7,7),b=nz(-6,6),c=nz(-6,6),d=nz(-6,6);
 const left=a+b,right=c+d;
 if(left===right)return specialistPlain();
 const p=nz(-12,12),q=(left-right)*x+p;
 return normal(`${coef(a)} ${sign(p)} ${sign(b)}x=${coef(c)} ${sign(q)} ${sign(d)}x`,
  [`${coef(left)} ${sign(p)}=${coef(right)} ${sign(q)}`,
   `${coef(left-right)}=${q-p}`,`x=${x}`],x,1,'varios-termos-ambos-membros');
}
function specialistParentheses(){
 const x=ri(-7,8),a=nz(-5,5),b=nz(-5,5),c=nz(-5,5);
 if(a+b===c)return specialistParentheses();
 const p=nz(-6,6),q=nz(-6,6),r=nz(-6,6);
 const t=(a+b-c)*x+a*p+b*q-c*r;
 return normal(`${factor(a)}(x ${sign(p)}) ${b<0?'-':'+'} ${factor(Math.abs(b))}(x ${sign(q)})=${factor(c)}(x ${sign(r)}) ${sign(t)}`,
 [`${coef(a)} ${sign(a*p)} ${sign(b)}x ${sign(b*q)}=${coef(c)} ${sign(c*r)} ${sign(t)}`,
  `${coef(a+b)} ${sign(a*p+b*q)}=${coef(c)} ${sign(c*r+t)}`,
  `${coef(a+b-c)}=${c*r+t-a*p-b*q}`,`x=${x}`],x,1,'tres-parenteses');
}
function minusFraction(){
 const x=ri(-6,8),d=pick([2,3,4,5]),a=nz(1,4),p=nz(-5,5),k=nz(-5,7),rightNum=k*d-(a*x+p);
 return normal(`${k}-\\frac{${coef(a)} ${sign(p)}}{${d}}=${frac(rightNum,d)}`,[`${k*d}-(${coef(a)} ${sign(p)})=${rightNum}`,`${k*d}-${coef(a)} ${sign(-p)}=${rightNum}`,`${coef(-a)}=${rightNum-k*d+p}`,`x=${x}`],x,1,'menos-fracao');
}
function nested(){
 const x=ri(-5,7),d=pick([2,3,4]),e=pick([2,3,5]),k=nz(-3,3),p=ri(-4,4),r=nz(-3,3),t=ri(-4,4),mm=d*e/gcd(d,e),A=mm/d*k,B=mm/e*r,C=A*(x+p)-B*(x+t);
 return normal(`\\frac{${factor(k)}(x ${sign(p)})}{${d}}-\\frac{${factor(r)}(x ${sign(t)})}{${e}}=${frac(C,mm)}`,[`${factor(A)}(x ${sign(p)}) ${B<0?'+':'-'} ${factor(Math.abs(B))}(x ${sign(t)})=${C}`,`${coef(A)} ${sign(A*p)} ${sign(-B)}x ${sign(-B*t)}=${C}`,`${coef(A-B)}=${C-A*p+B*t}`,`x=${x}`],x,1,'varias-operacoes');
}
function signedNested(doubleNegative=false){
 const x=ri(-5,7),d=pick([2,3,4,5]),e=pick([2,3,4,5]),a=ri(2,5),inner=doubleNegative?-a:a,p=nz(-5,5),q=nz(-5,5),mm=d*e/gcd(d,e),K=-(mm/d*inner);let b,B;do{b=ri(1,5);B=mm/e*b}while(B===-K);const C=K*(x+p)+B*(x+q);
 return normal(`-\\frac{${factor(inner)}(x ${sign(p)})}{${d}}+\\frac{${factor(b)}(x ${sign(q)})}{${e}}=${frac(C,mm)}`,[`${factor(K)}(x ${sign(p)})+${factor(B)}(x ${sign(q)})=${C}`,`${coef(K)} ${sign(K*p)} ${sign(B)}x ${sign(B*q)}=${C}`,`${coef(K+B)}=${C-K*p-B*q}`,`x=${x}`],x,1,doubleNegative?'parenteses-denominadores-duplo-sinal':'parenteses-denominadores-sinal');
}
const singleSignedNested=()=>signedNested(false),doubleSignedNested=()=>signedNested(true);
function rationalMixed(){
 let x,d,e,f,L,a,b,c,r,p,q,s,A,B,C,K,sgnA,sgnB,guard=0;
 do{
  x=ri(-5,6);d=pick([2,3,4,6]);e=pick([2,3,4,6]);f=pick([2,3,4,6]);L=d*e/gcd(d,e);L=L*f/gcd(L,f);
  do a=ri(1,4);while(gcd(a,d)!==1);do b=ri(1,4);while(gcd(b,e)!==1);do c=nz(-5,5);while(gcd(Math.abs(c),f)!==1);r=nz(-4,4);p=nz(-5,5);q=nz(-5,5);sgnA=Math.random()<.3?-1:1;sgnB=Math.random()<.5?-1:1;
  A=sgnA*a*L/d;B=sgnB*b*L/e;C=c*L/f;K=A+B-r;s=A*(x+p)+B*(x+q)+C-r*x;guard++;
 }while(guard<200&&(K===0||s===0||Math.abs(s)>45||gcd(gcd(Math.abs(r),Math.abs(s)),L)!==1));
 const first=`${sgnA<0?'-':''}\\frac{${factor(a)}(x ${sign(p)})}{${d}}`,constant=`${c<0?'-':'+'} \\frac{${Math.abs(c)}}{${f}}`,second=`${sgnB<0?'-':'+'} \\frac{${factor(b)}(x ${sign(q)})}{${e}}`;
 return normal(`${first} ${constant} ${second}=\\frac{${coef(r)} ${sign(s)}}{${L}}`,[`${factor(A)}(x ${sign(p)}) ${sign(C)} ${B<0?'-':'+'} ${factor(Math.abs(B))}(x ${sign(q)})=${coef(r)} ${sign(s)}`,`${coef(A)} ${sign(A*p)} ${sign(C)} ${sign(B)}x ${sign(B*q)}=${coef(r)} ${sign(s)}`,`${coef(K)}=${s-A*p-B*q-C}`,`x=${x}`],x,1,'racionais-entre-fracoes');
}
function classify(year=9,level=3){
 const identity=Math.random()<.5,b=nz(-10,10),positiveOnly=year===7||(year===8&&level===1),k=positiveOnly?ri(2,5):nz(-4,4),p=nz(-5,5),leftA=k,leftB=k*p+b,r=leftA,s=identity?leftB:leftB+nz(-5,5);
 const q=`${factor(k)}(x ${sign(p)}) ${sign(b)}=${lin(r,s)}`;
 const reduced=`${lin(leftA,leftB)}=${lin(r,s)}`;
 const ex=special(q,[reduced,identity?'0=0':`0=${s-leftB}`,identity?'\\text{Todos os números reais verificam a igualdade.}':'\\text{A igualdade é impossível.}'],identity?'identity':'impossible','classificacao');
 ex.task='Resolve a equação e classifica-a quanto ao número de soluções.';
 ex.classification=identity?'identity':'impossible';
 return ex;
}
function equivalentChoice(level=2){
 const a=ri(2,7),b=ri(2,9),x=ri(-5,9),c=a*x+b;
 const correct=`${a}x=${c-b}`;
 const wrongA=`${a}x=${c+b}`;
 const wrongC=`x=${x+ri(1,5)}`;
 const options=pick([[wrongA,correct,wrongC],[correct,wrongC,wrongA],[wrongC,wrongA,correct]]);
 const right=String.fromCharCode(65+options.indexOf(correct));
 const roots=options.map(eq=>eq===correct?frac(c-b,a):eq===wrongA?frac(c+b,a):String(Number(eq.slice(2))));
 const q=`\\text{Qual das seguintes equações é equivalente a }${a}x+${b}=${c}\\text{?}`;
 return {question:q,options:options.map((eq,i)=>`${String.fromCharCode(65+i)})\\;${eq}`),
 steps:[`${a}x+${b}=${c}`,`${a}x=${c-b}`,`x=${x}`,
 `S_A=\\left\\{${roots[0]}\\right\\},\\quad S_B=\\left\\{${roots[1]}\\right\\},\\quad S_C=\\left\\{${roots[2]}\\right\\}`,
 `\\text{Só a opção ${right} tem o mesmo conjunto-solução.}`],
 solution:{answer:`\\text{${right}}`,set:`\\left\\{${x}\\right\\}`},family:'equivalente-escolha',label:'Selecionar uma equação equivalente'};
}
function specialistEquivalentChoice(){
 const a=ri(2,5),d=pick([2,3,4,5]),x=ri(-5,7),b=ri(1,7),c=a*(x+b);
 const original=`\\frac{${a}(x+${b})}{${d}}=\\frac{${c}}{${d}}`;
 const correct=`${a}(x+${b})=${c}`;
 const wrong1=`${a}x+${b}=${c}`;
 const wrong2=`${a}(x+${b})=${d*c}`;
 const opts=pick([[correct,wrong1,wrong2],[wrong1,wrong2,correct],[wrong2,correct,wrong1]]);
 const right=String.fromCharCode(65+opts.indexOf(correct));
 const roots=opts.map(eq=>eq===correct?String(x):eq===wrong1?frac(c-b,a):frac(d*c-a*b,a));
 return {question:`\\text{Qual das seguintes equações é equivalente a }${original}\\text{?}`,
  options:opts.map((eq,i)=>`${String.fromCharCode(65+i)})\\;${eq}`),
  steps:[original,correct,`${a}x+${a*b}=${c}`,`x=${x}`,
   `S_A=\\left\\{${roots[0]}\\right\\},\\quad S_B=\\left\\{${roots[1]}\\right\\},\\quad S_C=\\left\\{${roots[2]}\\right\\}`,
   `\\text{Apenas a opção ${right} tem o mesmo conjunto-solução.}`],
  solution:{answer:`\\text{${right}}`,set:`\\left\\{${x}\\right\\}`},family:'equivalente-escolha-especialista',label:'Equações equivalentes com denominadores'};
}
function equivalentCheck(level=2){
 const a=ri(2,6),b=ri(2,9),x=ri(-5,8),c=a*x+b;
 const valid=Math.random()<.5;
 const kind=level>=3?pick(['transpor','multiplicar','parenteses']):pick(['transpor','multiplicar']);
 let proposed,root,first=`${a}x+${b}=${c}`,firstSteps=[first,`${a}x=${c-b}`,`x=${x}`],secondSteps=[];
 if(kind==='transpor'){
   const rhs=valid?c-b:c+b;
   proposed=`${a}x=${rhs}`;root=frac(rhs,a);
   secondSteps=[proposed,`x=${root}`];
 }else if(kind==='multiplicar'){
   const k=ri(2,4),rhs=valid?k*c:k*c+ri(1,5);
   proposed=`${k*a}x+${k*b}=${rhs}`;root=frac(rhs-k*b,k*a);
   secondSteps=[proposed,`${k*a}x=${rhs-k*b}`,`x=${root}`];
 }else{
   const d=ri(2,5),rhs=valid?a*(x+d):a*(x+d)+ri(1,5);
   proposed=`${a}(x+${d})=${rhs}`;root=frac(rhs-a*d,a);
   secondSteps=[proposed,`${a}x+${a*d}=${rhs}`,`${a}x=${rhs-a*d}`,`x=${root}`];
 }
 const equal=valid;
 return {question:`\\text{As equações }${first}\\text{ e }${proposed}\\text{ são equivalentes? Justifica.}`,
 steps:[...firstSteps,`S_1=\\left\\{${x}\\right\\}`,`\\text{Segunda equação:}`, ...secondSteps,`S_2=\\left\\{${root}\\right\\}`,
 equal?'\\text{Como }S_1=S_2\\text{, são equivalentes.}':'\\text{Como }S_1\\neq S_2\\text{, não são equivalentes.}'],
 solution:{answer:equal?'\\text{Sim}':'\\text{Não}',set:`\\left\\{${x}\\right\\}`},family:'equivalente-verificar',label:'Verificar equivalência',equivalenceTruth:equal};
}
function specialistAnalysis(){
 // Análises distintas: em cada caso comparam-se os conjuntos-solução.
 const kind=pick(['distributiva','denominadores','denominadores','passos','passos','sinal','distributiva','transposicao']);
 const a=ri(2,6),b=ri(2,7),d=pick([2,3,4,5]),x=ri(-4,7);
 const make=(question,first,second,steps1,steps2,r1,r2,family)=>({
  question,steps:[...steps1,`S_1=\\left\\{${r1}\\right\\}`,`\\text{Transformação proposta:}`,...steps2,`S_2=\\left\\{${r2}\\right\\}`,`\\text{Como }S_1\\neq S_2\\text{, a transformação não é equivalente.}`],
  solution:{answer:'\\text{Não}',set:`\\left\\{${r1}\\right\\}`},family,label:'Analisar transformações de equações'
 });
 if(kind==='distributiva'){
  const c=a*(x+b),badRoot=frac(c-b,a);
  return make(`\\text{Um aluno transforma }${a}(x+${b})=${c}\\text{ em }${a}x+${b}=${c}\\text{. As equações são equivalentes? Justifica.}`,null,null,
   [`${a}(x+${b})=${c}`,`${a}x+${a*b}=${c}`,`x=${x}`],
   [`${a}x+${b}=${c}`,`${a}x=${c-b}`,`x=${badRoot}`],x,badRoot,'erro-distributiva-complexa');
 }
 if(kind==='denominadores'){
  const c=a*x+b,badRoot=frac(d*c-b,a);
  return make(`\\text{Um aluno transforma }\\frac{${a}x+${b}}{${d}}=\\frac{${c}}{${d}}\\text{ em }${a}x+${b}=${d*c}\\text{. São equivalentes? Justifica.}`,null,null,
   [`\\frac{${a}x+${b}}{${d}}=\\frac{${c}}{${d}}`,`${a}x+${b}=${c}`,`x=${x}`],
   [`${a}x+${b}=${d*c}`,`${a}x=${d*c-b}`,`x=${badRoot}`],x,badRoot,'erro-denominador-complexo');
 }
 if(kind==='transposicao'){
  const c=a*x+b,badRoot=frac(c+b,a);
  return make(`\\text{De }${a}x+${b}=${c}\\text{ um aluno obtém }${a}x=${c+b}\\text{. Preserva o conjunto-solução? Justifica.}`,null,null,
   [`${a}x+${b}=${c}`,`${a}x=${c-b}`,`x=${x}`],
   [`${a}x=${c+b}`,`x=${badRoot}`],x,badRoot,'erro-transposicao-complexa');
 }
 if(kind==='passos'){
  const c=a*(x+b),badRhs=c-a*b+b,badRoot=frac(badRhs,a),correctRhs=c-a*b;
  return {
   question:`\\text{Um aluno escreveu }${a}(x+${b})=${c}\\Rightarrow ${a}x+${a*b}=${c}\\Rightarrow ${a}x=${badRhs}\\text{. Qual é o primeiro passo incorreto? Justifica.}`,
   steps:[`\\text{1.º passo: }${a}(x+${b})=${c}\\Leftrightarrow ${a}x+${a*b}=${c}`,
    `\\text{O primeiro passo está correto: aplicou-se a distributiva.}`,
    `\\text{2.º passo proposto: }${a}x+${a*b}=${c}\\Rightarrow ${a}x=${badRhs}`,
    `\\text{O primeiro passo incorreto é o 2.º: ao transpor }${a*b}\\text{ deve subtrair-se }${a*b}\\text{, não }${a*b-b}.`,
    `${a}x+${a*b}=${c}\\Leftrightarrow ${a}x=${correctRhs}\\Leftrightarrow x=${x}`,
    `S_1=\\left\\{${x}\\right\\},\\quad S_2=\\left\\{${badRoot}\\right\\}`,
    `\\text{Os conjuntos-solução são diferentes.}`],
   solution:{answer:'\\text{O 2.º passo é o primeiro incorreto.}',set:`\\left\\{${x}\\right\\}`},
   family:'erro-sequencia-passos',label:'Identificar o primeiro passo incorreto'
  };
 }
 const c=a*x-b,badRoot=frac(c-b,a);
 return make(`\\text{Um aluno transforma }${a}x-${b}=${c}\\text{ em }${a}x=${c-b}\\text{. A transformação é equivalente? Justifica.}`,null,null,
  [`${a}x-${b}=${c}`,`${a}x=${c+b}`,`x=${x}`],
  [`${a}x=${c-b}`,`x=${badRoot}`],x,badRoot,'erro-sinal-complexo');
}
function errorDivision(){
 const a=ri(2,6),b=ri(1,7),x=ri(2,8),c=a*x+b;
 return {question:`\\text{Um aluno passou de }${a}x+${b}=${c}\\text{ para }x+${b}=${c}\\text{ dividindo apenas o termo com }x\\text{ por }${a}\\text{. O procedimento é válido?}`,
 steps:[`${a}x+${b}=${c}`,`${a}x=${c-b}`,`x=${x}`],solution:{answer:'\\text{Não}',set:`\\left\\{${x}\\right\\}`},family:'erro-divisao-parcial',label:'Identificar erro na divisão'};
}
function selection(level,structure='misto'){
 if(level===3){const r=Math.random();if(r<.58)return specialistAnalysis();if(r<.78)return specialistEquivalentChoice();if(r<.94)return equivalentCheck(level);}
 const families=structure==='sem'?['transposicao','distributiva','equivalente','verificar','divisao']:structure==='com'?['produto','equivalente','verificar']:structure==='denom'?['denominador','sinal-fracao','verificar','equivalente']:structure==='ambos'?['sinal-fracao','produto-fracao','verificar','equivalente']:['produto','transposicao','distributiva','equivalente','verificar','divisao'],wrong=pick(families);
 if(wrong==='equivalente')return equivalentChoice(level);
 if(wrong==='verificar')return equivalentCheck(level);
 if(wrong==='divisao')return level===3?specialistAnalysis():errorDivision();
 if(wrong==='denominador'){const d=pick([2,3,4,5]),a=ri(2,6),b=ri(1,8);return{question:`\\text{Um aluno escreveu }\\frac{${a}x+${b}}{${d}}=${a}x+${b}.\\text{ Está correto?}`,steps:[`\\frac{${a}x+${b}}{${d}}\\neq ${a}x+${b}`,`\\text{Para eliminar o denominador é necessário multiplicar os dois membros por }${d}.`],solution:{answer:'\\text{Não}',set:'\\text{O denominador não pode ser simplesmente eliminado.}'},family:'erro-denominador',label:'Analisar e corrigir o erro'}}
 if(wrong==='sinal-fracao'){const a=ri(2,6),b=ri(1,8),d=pick([2,3,4,5]);return{question:`\\text{Um aluno escreveu }-\\frac{${a}x-${b}}{${d}}=\\frac{-${a}x-${b}}{${d}}.\\text{ Está correto?}`,steps:[`-\\frac{${a}x-${b}}{${d}}=\\frac{-(${a}x-${b})}{${d}}`,`-(${a}x-${b})=-${a}x+${b}`,`-\\frac{${a}x-${b}}{${d}}=\\frac{-${a}x+${b}}{${d}}`],solution:{answer:'\\text{Não}',set:`\\frac{-${a}x+${b}}{${d}}`},family:'erro-sinal-fracao',label:'Analisar o sinal antes da fração'}}
 if(wrong==='produto-fracao'){
  const a=ri(2,5),b=ri(1,6),d=pick([2,3,4,5].filter(v=>v!==a)),c=ri(1,5);
  return {
   question:`\\text{Ao eliminar denominadores em }\\frac{${a}(x+${b})}{${d}}=${c}\\text{, um aluno obtém }${a}x+${b}=${d*c}\\text{. Está correto? Justifica.}`,
   steps:[`\\frac{${a}(x+${b})}{${d}}=${c}`,
    `\\text{Multiplicam-se ambos os membros por }${d}\\text{:}`,
    `${a}(x+${b})=${d*c}`,
    `\\text{Aplica-se a propriedade distributiva:}`,
    `${a}x+${a*b}=${d*c}`,
    `\\text{O aluno não multiplicou }${b}\\text{ por }${a}\\text{.}`],
   solution:{answer:'\\text{Não}',set:`\\text{Correção: }${a}x+${a*b}=${d*c}`},
   family:'erro-produto-fracao',label:'Analisar denominadores e parênteses'
  };
 }
 if(wrong==='produto'){const a=ri(2,6),b=ri(2,5);return{question:`\\text{Um aluno escreveu }${a}(x+${b})=${a}x+${b}.\\text{ A igualdade está correta?}`,steps:[`${a}(x+${b})=${a}x+${a*b}`,`\\text{O fator exterior multiplica os dois termos.}`],solution:{answer:'\\text{Não}',set:`\\text{Correção: }${a}x+${a*b}`},family:'erro-distributiva',label:'Analisar e corrigir o erro'}}
 if(wrong==='transposicao'&&level===3)return specialistAnalysis();
 if(wrong==='transposicao'){const a=ri(2,7),b=ri(2,9),x=ri(1,8),c=a*x+b;return{question:`\\text{Na equação }${a}x+${b}=${c}\\text{, um aluno obteve }${a}x=${c}+${b}.\\text{ Está correto?}`,steps:[`${a}x+${b}=${c}`,`${a}x=${c}-${b}`,`x=${x}`],solution:{answer:'\\text{Não}',set:`\\left\\{${x}\\right\\}`},family:'erro-transposicao',label:'Analisar e corrigir o erro'}}
 if(level===3)return specialistAnalysis();
 const a=ri(2,6),b=ri(2,8),x=ri(1,7),c=a*x-b;return{question:`\\text{Qual é a operação inversa que permite passar de }${a}x-${b}=${c}\\text{ para }${a}x=\\,?`,steps:[`${a}x=${c}+${b}`,`${a}x=${a*x}`,`x=${x}`],solution:{answer:`${c}+${b}`,set:`\\left\\{${x}\\right\\}`},family:'operacao-inversa',label:'Selecionar o passo correto'};
}

// Geradores de problemas visuais: dados inteiros e figuras SVG vetoriais.
const pnames=['Leonor','Marta','Beatriz','Rita','Sofia','Tomás','Miguel','Diogo','Joana','Carolina'];
const person=()=>pick(pnames);
const psvg=(inner,w=300,h=165)=>`<svg class="mathlab-problem-figure" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="Figura geométrica com as medidas indicadas" style="display:block;width:100%;max-width:320px;height:auto;margin:10px auto 12px;overflow:visible">${inner}</svg>`;
const pt=(x,y,s)=>`<text x="${x}" y="${y}" font-family="Arial,sans-serif" font-size="14" fill="#17243b" text-anchor="middle">${s}</text>`;
const rectFig=(bottom,right)=>psvg(`<rect x="35" y="20" width="205" height="106" fill="#e6f1fa" stroke="#236da1" stroke-width="2"/>${pt(137,149,bottom)}${pt(268,78,right)}`);
const triFig=(a,b,c)=>psvg(`<polygon points="40,130 252,130 142,17" fill="#e7f2e9" stroke="#26774c" stroke-width="2"/>${pt(146,151,a)}${pt(68,68,b)}${pt(225,68,c)}`);
const pairFig=(a,b)=>psvg(`<rect x="22" y="28" width="132" height="104" fill="#e5f0fb" stroke="#246a9e" stroke-width="2"/><polygon points="194,132 282,132 238,28" fill="#e6f4e8" stroke="#327c57" stroke-width="2"/>${pt(87,154,a)}${pt(238,154,b)}`);
const composedFig=(a,b,c)=>psvg(`<rect x="28" y="26" width="136" height="122" fill="#e6f1fa" stroke="#246a9e" stroke-width="2"/><rect x="164" y="67" width="103" height="81" fill="#e6f3e9" stroke="#26774c" stroke-width="2"/>${pt(95,166,a)}${pt(216,166,b)}${pt(286,113,c)}`);
const problemEx=(family,question,eq,steps,x,fig=null,label='Resolve o problema')=>{
 const ex=normal(question,[eq,...steps,`x=${x}`],x,1,'problema-'+family,label);
 if(fig)ex.figure=fig;
 return ex;
};
function enrichedProblem(year,level){
 const hard=level===3, advanced=year>=8;
 const pool=level===1?['terreno','retangulo-area','compras','idades','bilhetes']:
 level===2?['terreno','retangulo-area','retangulo-perimetro','isosceles','equilateros','compras','idades','poupanca','bilhetes','flores']:
 ['terreno','retangulo-area','retangulo-perimetro','isosceles','equilateros','quadrados','triangulos-area','compras','idades','poupanca','bilhetes','flores','figuras-compostas','quadrado-retangulo'];
 const f=pick(pool),x=ri(3,hard?15:11),name=person();
 if(f==='terreno'){
  const extra=ri(3,16),price=pick([3,4,5,6]),P=2*(2*x+extra),cost=P*price;
  const q=`Um terreno retangular tem comprimento superior à largura em ${extra} m. A vedação custou ${cost} €, a ${price} € por metro. Seja x a largura. Determina a largura do terreno.`;
  return problemEx(f,q,`2(x+(x+${extra}))=${cost}/${price}`,[`4x+${2*extra}=${P}`,`4x=${4*x}`],x,rectFig(`x + ${extra}`,'x'));
 }
 if(f==='retangulo-area'){
  const h=ri(2,8),a=ri(2,5),b=ri(1,6),area=h*(a*x+b);
  return problemEx(f,`A área do retângulo representado é ${area} cm². Determina x.`,`${h}(${a}x+${b})=${area}`,[`${a*h}x+${h*b}=${area}`,`${a*h}x=${a*h*x}`],x,rectFig(`${a}x + ${b}`,String(h)));
 }
 if(f==='retangulo-perimetro'){
  const a=ri(2,5),b=ri(1,7),c=ri(1,4),d=ri(1,6),P=2*((a+c)*x+b+d);
  return problemEx(f,`O retângulo da figura tem perímetro ${P} cm. Determina x.`,`2((${a}x+${b})+(${c}x+${d}))=${P}`,[`${2*(a+c)}x+${2*(b+d)}=${P}`,`${2*(a+c)}x=${2*(a+c)*x}`],x,rectFig(`${a}x + ${b}`,`${c}x + ${d}`));
 }
 if(f==='isosceles'){
  const a=ri(1,3),b=ri(1,6),c=ri(1,4),d=ri(1,5),P=(2*a+c)*x+2*b+d;
  return problemEx(f,`O triângulo isósceles representado tem perímetro ${P} cm. Os lados iguais medem (${a}x + ${b}) cm cada um. Determina x.`,`2(${a}x+${b})+(${c}x+${d})=${P}`,[`${2*a+c}x+${2*b+d}=${P}`,`${2*a+c}x=${(2*a+c)*x}`],x,triFig(`${c}x + ${d}`,`${a}x + ${b}`,`${a}x + ${b}`));
 }
 if(f==='equilateros'){
  const a=ri(2,4),b=ri(1,5),c=ri(1,3),d=ri(1,5),side=2*(a*x+b),other=3*(c*x+d);
  // Construir igualdade de perímetros de duas figuras distintas: quadrado e triângulo equilátero.
  const k=ri(2,5),quad=3*k*(x+ri(1,4)),tri=4*k*(x+ri(1,4));
  // Versão com perímetro total conhecido, sem impor uma igualdade impossível.
  const total=4*(a*x+b)+3*(c*x+d);
  return problemEx(f,`Na figura estão representados um quadrado de lado (${a}x + ${b}) cm e um triângulo equilátero de lado (${c}x + ${d}) cm. A soma dos seus perímetros é ${total} cm. Determina x.`,`4(${a}x+${b})+3(${c}x+${d})=${total}`,[`${4*a+3*c}x+${4*b+3*d}=${total}`,`${4*a+3*c}x=${(4*a+3*c)*x}`],x,pairFig(`${a}x + ${b}`,`${c}x + ${d}`));
 }
 if(f==='quadrados'){
  const a=ri(2,5),b=ri(1,5),side=a*x+b,per=4*side;
  return problemEx(f,`Um quadrado tem perímetro ${per} cm. Na figura, o lado mede (${a}x + ${b}) cm. Determina x.`,`4(${a}x+${b})=${per}`,[`${4*a}x+${4*b}=${per}`,`${4*a}x=${4*a*x}`],x,psvg(`<rect x="72" y="17" width="130" height="130" fill="#e8f1fa" stroke="#236da1" stroke-width="2"/>${pt(137,162,`${a}x + ${b}`)}`));
 }
 if(f==='triangulos-area'){
  const base=ri(4,12),a=ri(2,4),b=ri(1,5),area=base*(a*x+b)/2;
  return problemEx(f,`O triângulo representado tem área ${area} cm². Determina x.`,`\\frac{${base}(${a}x+${b})}{2}=${area}`,[`${base}(${a}x+${b})=${2*area}`,`${base*a}x=${base*a*x}`],x,psvg(`<polygon points="35,135 260,135 145,22" fill="#e7f2e9" stroke="#26774c" stroke-width="2"/><path d="M145 22 V135" stroke="#444" stroke-dasharray="5 4"/>${pt(145,154,String(base))}${pt(178,78,`${a}x + ${b}`)}`));
 }
 if(f==='compras'){
  const k=ri(2,5),extra=ri(2,8),total=(k+1)*x+extra;
  return problemEx(f,`${name} comprou um livro e uma mochila. A mochila custou ${k} vezes o preço do livro, mais ${extra} €. No total pagou ${total} €. Quanto custou o livro?`,`x+(${k}x+${extra})=${total}`,[`${k+1}x+${extra}=${total}`,`${k+1}x=${(k+1)*x}`],x);
 }
 if(f==='idades'){
  const gap=ri(17,32),years=ri(2,8),ratio=pick([2,3]),mother=ratio*(x+years)-years;
  const ageGap=mother-x;
  return problemEx(f,`A mãe de ${name} tem mais ${ageGap} anos do que ${name}. Daqui a ${years} anos, a mãe terá ${ratio} vezes a idade de ${name}. Que idade tem atualmente ${name}?`,`x+${ageGap}+${years}=${ratio}(x+${years})`,[`${ageGap+years}=${ratio-1}x+${ratio*years}`,`${ratio-1}x=${(ratio-1)*x}`],x);
 }
 if(f==='poupanca'){
  const part=pick([2,3,4]),den=pick([4,5,6]),initial=den*ri(12,35),spent=initial/den*part,remaining=initial-spent;
  return problemEx(f,`${name} gastou ${part}/${den} das suas poupanças numa compra e ficou com ${remaining} €. Quanto dinheiro tinha inicialmente?`,`x-\\frac{${part}}{${den}}x=${remaining}`,[`\\frac{${den-part}}{${den}}x=${remaining}`,`x=${initial}`],initial);
 }
 if(f==='bilhetes'){
  const a=ri(10,18),c=ri(4,8),adults=ri(20,70),children=ri(15,60),total=a*adults+c*children;
  return problemEx(f,`Num espetáculo estiveram ${adults+children} pessoas. Cada bilhete de adulto custou ${a} € e cada bilhete de criança ${c} €. A receita total foi ${total} €. Quantas crianças assistiram ao espetáculo?`,`${c}x+${a}(${adults+children}-x)=${total}`,[`${c-a}x+${a*(adults+children)}=${total}`,`${c-a}x=${(c-a)*children}`],children);
 }
 if(f==='flores'){
  const price=pick([2,3,4]),qty=ri(5,10),bouquets=ri(2,5),discount=ri(1,4),paid=bouquets*qty*(price-discount);
  return problemEx(f,`Uma florista vendeu ${bouquets} ramos de ${qty} flores, a ${price} € cada flor antes do desconto. O cliente pagou ${paid} €. Qual foi o desconto, em euros, aplicado a cada flor?`,`${bouquets}\\cdot${qty}(${price}-x)=${paid}`,[`${bouquets*qty*price}-${bouquets*qty}x=${paid}`,`${bouquets*qty}x=${bouquets*qty*discount}`],discount);
 }
 if(f==='figuras-compostas'){
  const a=ri(2,5),b=ri(1,6),side=ri(3,7),P=2*(a*x+b+side)+4*side;
  return problemEx(f,`A figura mostra um retângulo de lados (${a}x + ${b}) cm e ${side} cm, ao lado de um quadrado de lado ${side} cm. A soma dos perímetros é ${P} cm. Determina x.`,`2((${a}x+${b})+${side})+4\\cdot${side}=${P}`,[`${2*a}x+${2*b+6*side}=${P}`,`${2*a}x=${2*a*x}`],x,composedFig(`${a}x + ${b}`,String(side),String(side)));
 }
 const a=ri(2,5),b=ri(1,5),w=ri(2,6),per=4*(a*x+b)+2*(w+a*x+b);
 return problemEx('quadrado-retangulo',`Um quadrado tem lado (${a}x + ${b}) cm. Um retângulo tem esse mesmo comprimento e largura ${w} cm. A soma dos seus perímetros é ${per} cm. Determina x.`,`4(${a}x+${b})+2((${a}x+${b})+${w})=${per}`,[`${6*a}x+${6*b+2*w}=${per}`,`${6*a}x=${6*a*x}`],x,pairFig(`${a}x + ${b}`,`${a}x + ${b}`));
}

function problem(year,level,structure='misto'){
 const byYear=year===7
  ?(level===1?['numero','compras']:level===2?['idade','perimetro','tarifa']:['idade','consecutivos','retangulo','tarifa'])
  :year===8
   ?(level===1?['idade','numero','perimetro','compras']:level===2?['idade','consecutivos','tarifa','retangulo']:['idade2','consecutivos','tarifa','retangulo','bilhetes','percurso','diferenca-quantidades','saldo-parenteses','perimetros-diferenca'])
   :(level===1?['tarifa','retangulo','consecutivos']:level===2?['idade2','bilhetes','percurso','retangulo']:['idade2','consecutivos','bilhetes','percurso','diferenca-quantidades','saldo-parenteses','perimetros-diferenca']);
 const without=byYear.filter(x=>['numero','compras','tarifa','percurso'].includes(x));
 const withParentheses=byYear.filter(x=>['idade','idade2','perimetro','consecutivos','retangulo','bilhetes','diferenca-quantidades','saldo-parenteses','perimetros-diferenca'].includes(x));
 const mixed=byYear;
 const families=structure==='sem'?without:structure==='com'?withParentheses:mixed;
 const f=pick(families.length?families:mixed);
 if(year>=8 && Math.random()<.82)return enrichedProblem(year,level);

 if(f==='diferenca-quantidades'){
  const x=ri(4,18),a=ri(3,6),b=ri(1,a-1),p=ri(2,7),q=ri(2,7),d=a*(x+p)-b*(x+q);
  return normal(`Uma associação organiza ${a} grupos de cartões, cada um com (x+${p}) cartões. Uma segunda associação organiza ${b} ${b===1?'grupo':'grupos'}, cada um com (x+${q}) cartões. A primeira tem mais ${d} cartões do que a segunda. Quantos cartões representa x?`,
   [`${a}(x+${p})-${b}(x+${q})=${d}`,`${a}x+${a*p}-${b}x-${b*q}=${d}`,`${a-b}x=${d-a*p+b*q}`,`x=${x}`],x,1,'problema-diferenca-quantidades','Traduz e resolve, atendendo aos sinais');
 }
 if(f==='saldo-parenteses'){
  const x=ri(5,18),a=ri(3,6),b=ri(1,a-1),p=ri(3,8),q=ri(2,7),rest=a*(x+p)-b*(x+q);
  return normal(`Uma papelaria recebe ${a} caixas com (x+${p}) cadernos em cada uma. Vende ${b} lotes com (x+${q}) cadernos em cada lote. No final ficam ${rest} cadernos. Determina x.`,
   [`${a}(x+${p})-${b}(x+${q})=${rest}`,`${a}x+${a*p}-${b}x-${b*q}=${rest}`,`${a-b}x=${rest-a*p+b*q}`,`x=${x}`],x,1,'problema-saldo-parenteses','Organiza os dados e resolve');
 }
 if(f==='perimetros-diferenca'){
  const x=ri(5,17),p=ri(3,8),q=ri(1,p-1),r=ri(2,6),t=ri(1,5);
  const P1=2*((x+p)+(x+r)),P2=2*((x+q)+t),diff=P1-P2;
  return normal(`O primeiro retângulo tem lados (x+${p}) cm e (x+${r}) cm. O segundo tem lados (x+${q}) cm e ${t} cm. A diferença entre os perímetros, primeiro menos segundo, é ${diff} cm. Determina x.`,
   [`2((x+${p})+(x+${r}))-2((x+${q})+${t})=${diff}`,`4x+${2*(p+r)}-2x-${2*(q+t)}=${diff}`,`2x=${diff-2*(p+r)+2*(q+t)}`,`x=${x}`],x,1,'problema-perimetros-diferenca','Subtrai os perímetros e resolve');
 }
 if(f==='numero'){const x=ri(4,25),a=ri(2,5),b=ri(3,12),total=a*x+b;return normal(`Um número é multiplicado por ${a} e ao resultado adicionam-se ${b}. Obtém-se ${total}. Qual é o número?`,[`${a}x+${b}=${total}`,`${a}x=${total-b}`,`x=${x}`],x,1,'problema-numero','Resolve o problema através de uma equação');}
 if(f==='idade'||f==='idade2'){const x=ri(8,18),gap=ri(3,12),years=f==='idade2'?ri(2,6):0,total=x+years+x+gap+years,model=years?`(x+${years})+(x+${gap}+${years})=${total}`:`x+(x+${gap})=${total}`;return normal(`A Inês tem menos ${gap} anos do que o irmão. ${years?`Daqui a ${years} anos,`: 'Atualmente,'} a soma das idades será ${total} anos. Que idade tem atualmente a Inês?`,[model,`2x+${gap+2*years}=${total}`,`2x=${2*x}`,`x=${x}`],x,1,'problema-idades','Define a incógnita e resolve');}
 if(f==='consecutivos'){const x=ri(3,30),count=level===3?4:3,total=count*x+count*(count-1)/2;const terms=Array.from({length:count},(_,i)=>i?`(x+${i})`:'x').join('+');return normal(`A soma de ${count} números inteiros consecutivos é ${total}. Qual é o menor desses números?`,[`${terms}=${total}`,`${count}x+${count*(count-1)/2}=${total}`,`${count}x=${count*x}`,`x=${x}`],x,1,'problema-consecutivos','Traduz a situação por uma equação');}
 if(f==='perimetro'||f==='retangulo'){const w=ri(3,12),extra=ri(2,8),l=w+extra,P=2*(w+l);return normal(`Um retângulo tem ${P} cm de perímetro. O comprimento excede a largura em ${extra} cm. Determina a largura.`,[`2x+2(x+${extra})=${P}`,`4x+${2*extra}=${P}`,`4x=${4*w}`,`x=${w}`],w,1,'problema-geometria','Constrói e resolve uma equação');}
 if(f==='tarifa'){const fixed=pick([3,5,7]),rate=pick([2,3,4]),units=ri(4,14),total=fixed+rate*units;return normal(`Um serviço cobra uma taxa fixa de ${fixed} € e mais ${rate} € por utilização. Uma fatura foi de ${total} €. Quantas utilizações foram feitas?`,[`${fixed}+${rate}x=${total}`,`${rate}x=${total-fixed}`,`x=${units}`],units,1,'problema-tarifa','Modela a situação');}
 if(f==='bilhetes'){const child=pick([4,5,6]),adult=child+pick([3,4,5]),n=ri(8,20),more=ri(2,8),total=child*n+adult*(n+more);return normal(`Num espetáculo venderam-se mais ${more} bilhetes de adulto do que de criança. Cada bilhete de criança custava ${child} € e cada bilhete de adulto ${adult} €. A receita foi ${total} €. Quantos bilhetes de criança foram vendidos?`,[`${child}x+${adult}(x+${more})=${total}`,`${child+adult}x+${adult*more}=${total}`,`${child+adult}x=${(child+adult)*n}`,`x=${n}`],n,1,'problema-bilhetes','Organiza a informação e resolve');}
 if(f==='percurso'){const v1=pick([3,4,5]),v2=v1+pick([2,3]),t=ri(3,8),extra=ri(6,20),total=(v1+v2)*t+extra;return normal(`Dois percursos totalizam ${total} km. No primeiro percorrem-se ${v1} km por etapa; no segundo, ${v2} km por etapa. Além disso, há um trajeto adicional de ${extra} km. Se ambos têm o mesmo número de etapas, quantas etapas tem cada percurso?`,[`${v1}x+${v2}x+${extra}=${total}`,`${v1+v2}x=${total-extra}`,`x=${t}`],t,1,'problema-percurso','Escolhe uma incógnita comum');}
 const packs=ri(3,10),each=ri(4,12),used=ri(5,Math.min(20,packs*each-1)),left=packs*each-used;return normal(`Foram compradas ${packs} embalagens com o mesmo número de unidades. Depois de se utilizarem ${used}, sobraram ${left}. Quantas unidades tinha cada embalagem?`,[`${packs}x-${used}=${left}`,`${packs}x=${left+used}`,`x=${each}`],each,1,'problema-compras','Resolve o problema através de uma equação');
}
// Equações com solução racional não inteira, construídas com aritmética exata.
function fractionalCalculation(structure='sem'){
 const den=pick([2,3,4,5,6]),num=nz(-11,11);
 if(num%den===0)return fractionalCalculation(structure);
 const xtex=frac(num,den),m=ri(1,3),a=den*m,b=nz(-8,8),rhs=m*num+b;
 if(structure==='sem')return normal(`${coef(a)} ${sign(b)}=${rhs}`,[`${coef(a)}=${rhs} ${sign(-b)}`,`${coef(a)}=${m*num}`,`x=${xtex}`],num,den,'ambos-membros');
 if(structure==='com'){
  const k=ri(2,5),c=den*m-k,p=nz(-4,4),R=m*num+k*p;
  if(!c)return fractionalCalculation(structure);
  return normal(`${factor(k)}(x ${sign(p)}) ${sign(c)}x=${R}`,[`${coef(k)} ${sign(k*p)} ${sign(c)}x=${R}`,`${coef(k+c)} ${sign(k*p)}=${R}`,`${coef(k+c)}=${m*num}`,`x=${xtex}`],num,den,'parenteses');
 }
 const d1=pick([2,3,4,5]),d2=pick([2,3,4,5,6].filter(d=>d!==d1));
 const k=ri(2,4),p=nz(-4,4),A=den*m*d1;
 // (Ax + p)/d1 = (Ax0+p)/d1; segundo membro racional exato.
 const R=frac(m*num*d1+p,d1);
 if(structure==='denom')return normal(`\\frac{${coef(A)} ${sign(p)}}{${d1}}=${R}`,[`${coef(A)} ${sign(p)}=${frac(m*num*d1+p,1)}`,`${coef(A)}=${m*num*d1}`,`x=${xtex}`],num,den,'fracoes');
 const B=den*m*d1,constant=k*d1;
 const target=frac(m*num*d1+k*d1+p,d1);
 return normal(`\\frac{${coef(B)} ${sign(p)}}{${d1}}+${k}=${target}`,[`${coef(B)} ${sign(p)}=${frac(m*num*d1+p,1)}`,`${coef(B)}=${m*num*d1}`,`x=${xtex}`],num,den,'varias-operacoes');
}
function tidyEquationText(t){
 let s=String(t).replace(/\((-?\d*)\(x\)\)/g,'$1x')
 .replace(/\b(\d+)\(x\)/g,'$1x').replace(/-\s*(\d+)\(x\)/g,'-$1x')
 .replace(/\\frac\{(-?\d+)\(x\)\}/g,'\\frac{$1x}')
 .replace(/\(x\)/g,'x').replace(/\+\s*-/g,'- ').replace(/-\s*-/g,'+ ')
 .replace(/\s+/g,' ').trim();
 // Rigor de apresentação: coeficiente 1 não se escreve; termos com coeficiente 0 desaparecem.
 s=s.replace(/(?<![\d.\w\\])1x(?!\w)/g,'x');
 s=s.replace(/\s*[+-]\s*(?<![\d.])0x(?![\w])/g,'');
 s=s.replace(/(^|=)\s*(?<![\d.])0x\s*\+\s*(?=[\d\\x(])/g,'$1');
 s=s.replace(/(^|=)\s*(?<![\d.])0x\s*-\s*(?=\d)/g,'$1-');
 return s.replace(/\s+/g,' ').trim();
}

function generate(year,level,type,structure='misto'){
 if(year===9)year=8;
 const requestedStructure=structure;
 const simpleY=()=>simple(year,level),parenthesesY=()=>parentheses(year,level),classifyY=()=>classify(year,level);
 let plain,withParentheses,withDenominators,withBoth;
 if(year===7){
  plain=[simpleY];
  withParentheses=level===1?[]:[parenthesesY];
  withDenominators=[];withBoth=[];
 }else if(year===8){
  plain=level===3?[specialistPlain,specialistPlain,simpleY]:[simpleY];
  withParentheses=level===3?[specialistParentheses,specialistParentheses,parenthesesY]:[parenthesesY];
  withDenominators=level===1?[fractions]:level===2?[fractions]:[fractions,minusFraction];
  withBoth=level===1?[]:level===2?[nested]:[singleSignedNested,singleSignedNested,nested,nested];
 }else{
  plain=level===3?[specialistPlain,specialistPlain,simpleY]:[simpleY];
  withParentheses=level===3?[specialistParentheses,specialistParentheses,parenthesesY]:[parenthesesY];
  withDenominators=level===1?[fractions]:[fractions,minusFraction];
  withBoth=level===1?[nested]:level===2?[nested]:[rationalMixed,rationalMixed,singleSignedNested,nested];
 }
 const pools={sem:plain,com:withParentheses,denom:withDenominators,ambos:withBoth};
 if(!pools[structure]?.length)structure='sem';
 const calculation=pools[structure]||plain;
 const selectionPool=[()=>selection(level,structure),()=>selection(level,structure),()=>selection(level,structure),classifyY];
 const map={calculo:calculation,selecao:selectionPool,problema:[()=>problem(year,level,requestedStructure)]};
 const choices=type==='misto'?[...calculation,...selectionPool,()=>problem(year,level,requestedStructure)]:map[type];
 const forbidden=s=>/(?:\+|-)\s*0(?![.,\d])|0x/.test(String(s||''));
 let result,guard=0;do{result=pick(choices)(level);guard++}while(guard<80&&forbidden(result.question));
 if(type==='calculo'&&year>=8&&Math.random()<.48){
  const candidate=fractionalCalculation(structure);
  if(candidate && !forbidden(candidate.question))result=candidate;
 }
 if(result && !String(result.family).startsWith('problema')){
  result.question=tidyEquationText(result.question);
  result.steps=result.steps.map(tidyEquationText);
 }else if(result){
  const one=t=>typeof t==='string'?t.replace(/(?<![\d.\w\\])1x(?!\w)/g,'x'):t;
  result.question=one(result.question);result.figure=one(result.figure);
  result.steps=result.steps.map(tidyEquationText);
 }
 return result;
}
function render(ex){
 dadosResolucao={passos:ex.steps.map((eq,i)=>({desc:ex.family.startsWith('problema')?(i===0?'Equação que traduz o problema:':'Simplificação:'):(ex.family==='classificacao'&&i===ex.steps.length-1?'Conclusão:':ex.family.startsWith('erro-')||ex.family==='operacao-inversa'?'Análise do procedimento:':i===0?'Simplificação:':'Transformação equivalente:'),eq,equivalent:!(ex.family.startsWith('erro-')||ex.family==='operacao-inversa'||ex.family.startsWith('equivalente-')||(ex.family==='classificacao'&&i===ex.steps.length-1))})),solucaoTexto:`A resposta é: $$${ex.solution.answer}$$`,conjuntoSolucao:ex.solution.set,tipo:'normal'};
 const box=$('equacaoTexto');box.innerHTML=`<span class="question-label">${ex.label}</span>${ex.family.startsWith('problema')?`<div class="problem-text">${ex.question}${ex.figure||''}</div>`:`$$${ex.question}$$`}`;
 $('passosBox').style.display='none';$('solucaoBox').style.display='none';$('btnPassos').textContent='Ver Passos da Resolução';$('btnSolucao').textContent='Ver Apenas Solução';$('resultado').style.display='block';$('btnPassos').style.display='block';$('btnSolucao').style.display='block';
 if(window.MathJax?.typesetPromise)MathJax.typesetPromise([box]);
 }
 window.gerarEquacao=()=>render(generate(+$('ano').value,+$('dificuldade').value,$('tipoExercicio').value,$('estrutura')?.value||'misto'));
 window.__equations={generate,simple,parentheses,fractions,minusFraction,nested,signedNested,singleSignedNested,doubleSignedNested,rationalMixed,classify,selection,problem};
})();

})(SB.document,SB.window);

const E=SB.window.__equations;
const ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=ri(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
let uid=0;
const FAM={'7-sem':{y:7,t:'calculo',s:'sem',label:'Equações simples (7.º)',types:['calc','mc']},'7-com':{y:7,t:'calculo',s:'com',label:'Equações com parênteses (7.º)',types:['calc','mc']},'7-selecao':{y:7,t:'selecao',s:'misto',label:'Seleção e análise de erros (7.º)',types:['err']},'7-problema':{y:7,t:'problema',s:'misto',label:'Problemas com equações (7.º)',types:['prob','mc']},
 '8-sem':{y:8,t:'calculo',s:'sem',label:'Equações simples (8.º)',types:['calc','mc']},'8-com':{y:8,t:'calculo',s:'com',label:'Equações com parênteses (8.º)',types:['calc','mc']},'8-denom':{y:8,t:'calculo',s:'denom',label:'Equações com denominadores (8.º)',types:['calc','mc']},'8-ambos':{y:8,t:'calculo',s:'ambos',label:'Equações com parênteses e denominadores (8.º)',types:['calc','mc']},'8-selecao':{y:8,t:'selecao',s:'misto',label:'Seleção e análise de erros (8.º)',types:['err']},'8-problema':{y:8,t:'problema',s:'misto',label:'Problemas com equações (8.º)',types:['prob','mc']}};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function conv(r,fid,want,level){const F=FAM[fid],q={id:'E1-'+(++uid),level,training:want,family:fid,familyLabel:F.label,prompt:r.label||'Resolve a equação.',answer:r.solution.answer,steps:(r.steps||[]).map(m=>({t:'',m:[m]})),helps:[],meta:{old:r.family}};
 if(String(r.family).startsWith('problema')){q.statementHtml=r.question;q.prompt=r.label||'Resolve o problema.';if(r.figure)q.figure=r.figure;if(r.steps&&r.steps.length)q.steps[0].t='Equação que traduz o problema.'}
 else q.statementTex=r.question;
 const v=r.solution.value;
 if(want==='mc'&&Number.isInteger(v)&&r.solution.x!==undefined){const cand=shuffle([-v,v+1,v-1,2*v,v+2,v-2,-v+1,-v-1].filter(x=>x!==v&&Number.isInteger(x))),w=[...new Set(cand)].slice(0,3);
  if(w.length===3){const all=shuffle([v,...w]);q.inputKind='choice';q.mc={options:all.map(x=>'\\(x='+x+'\\)'),correct:all.indexOf(v)};q.expected=q.mc.correct;return q}}
 q.inputKind='expr';return q}
const fg={};Object.keys(FAM).forEach(k=>{fg[k]=(level,want)=>{const F=FAM[k];want=F.types.includes(want)?want:F.types[0];let r,q,g=0;
 do{r=E.generate(F.y,level||2,F.t,F.s);q=conv(r,k,want,level||2);g++}while(want==='mc'&&q.inputKind!=='choice'&&g<60);return q}});
function generate(training,level,family,year,want){const ids=Object.keys(fg).filter(i=>!year||FAM[i].y===+year);const f=family&&fg[family]?family:ids[ri(0,ids.length-1)];return fg[f](level||2,want)}
root.MathLabEquacoes1={generate,generators:{},familyGenerators:fg,familyYears:f=>[FAM[f].y],familyTypes:f=>FAM[f].types,familyLabels:Object.fromEntries(Object.entries(FAM).map(([k,v])=>[k,v.label]))};

})(typeof window!=='undefined'?window:globalThis);
