(()=>{'use strict';
const ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,pick=a=>a[ri(0,a.length-1)],shuffle=a=>{const b=[...a];for(let i=b.length-1;i;i--){const j=ri(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const nz=(a,b)=>{let n=0;while(!n)n=ri(a,b);return n},sg=n=>n<0?`-${Math.abs(n)}`:`+${n}`,coef=(a,v='x')=>a===0?'0':a===1?v:a===-1?`-${v}`:`${a}${v}`;
function poly(c){let s='';for(let p=c.length-1;p>=0;p--){const a=c[p];if(!a)continue;const abs=Math.abs(a),core=p===0?String(abs):p===1?(abs===1?'x':`${abs}x`):(abs===1?`x^{${p}}`:`${abs}x^{${p}}`);s+=!s?(a<0?`-${core}`:core):(a<0?`-${core}`:`+${core}`)}return s||'0'}
const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0)+(b[i]||0)),sub=(a,b)=>add(a,b.map(x=>-x)),mul=(a,b)=>{const c=Array(a.length+b.length-1).fill(0);a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]+=x*y));return c};
const val=(c,x)=>c.reduce((s,a,i)=>s+a*x**i,0),wrap=s=>s.startsWith('-')?`(${s})`:s;
const svg=(body,label)=>`<svg class="problem-svg" viewBox="0 0 560 300" role="img" aria-label="${label}">${body}</svg>`;

// V12: resolução algébrica com produtos efetivamente desenvolvidos.
// A análise é restrita a polinómios com coeficientes inteiros e variáveis x/y.
// Se não for possível validar a expansão, preservam-se os passos originais.
function expandedPolynomialSteps(statement,answer){
 try{
  const input=String(statement).replace(/\s+/g,'').replace(/\\left|\\right/g,'').replace(/\^\{(\d+)\}/g,'^$1');
  if(!/^[0-9xy()+*\-^]+$/.test(input)||input.length>180)return null;
  const tokens=input.match(/\d+|[xy]|[()+*\-^]/g)||[];
  if(tokens.join('')!==input)return null;
  let i=0;
  const atom=()=>{
   let t=tokens[i++];if(t==='('){const e=sum();if(tokens[i++]!==')')throw Error('paren');return e}
   if(/^\d+$/.test(t))return [[+t,0,0]];
   if(t==='x')return [[1,1,0]];
   if(t==='y')return [[1,0,1]];
   throw Error('atom');
  };
  const pow=()=>{let e=atom();if(tokens[i]==='^'){i++;const n=+tokens[i++];if(!Number.isInteger(n)||n>5)throw Error('power');let a=[[1,0,0]];for(let j=0;j<n;j++)a=product(a,e);e=a}return e};
  const product=(a,b)=>a.flatMap(u=>b.map(v=>[u[0]*v[0],u[1]+v[1],u[2]+v[2]]));
  const term=()=>{let sign=1;if(tokens[i]==='+'||tokens[i]==='-')sign=tokens[i++]==='-'?-1:1;let a=pow();while(i<tokens.length&&(tokens[i]==='*'||tokens[i]==='('||tokens[i]==='x'||tokens[i]==='y'||/^\d+$/.test(tokens[i]))){if(tokens[i]==='*')i++;a=product(a,pow())}return a.map(v=>[sign*v[0],v[1],v[2]])};
  const sum=()=>{let a=term();while(tokens[i]==='+'||tokens[i]==='-'){let sign=tokens[i++]==='+'?1:-1;const b=term();a=a.concat(b.map(v=>[sign*v[0],v[1],v[2]]))}return a};
  const terms=sum();if(i!==tokens.length||terms.length<2||terms.length>60)return null;
  const format=(items)=>{let str='';for(const [v,x,y] of items){if(!v)continue;const varpart=(x?`x${x>1?'^{'+x+'}':''}`:'')+(y?`y${y>1?'^{'+y+'}':''}`:'');const part=(Math.abs(v)===1&&varpart?'':Math.abs(v))+varpart;str+=!str?(v<0?'-':'')+part:(v<0?'-':'+')+part}return str||'0'};
  const map=new Map();for(const [v,x,y] of terms){const k=`${x},${y}`;map.set(k,(map.get(k)||0)+v)}
  const reduced=[...map.entries()].map(([k,v])=>{const [x,y]=k.split(',').map(Number);return[v,x,y]}).sort((a,b)=>(b[1]+b[2])-(a[1]+a[2])||b[1]-a[1]);
  const reducedTex=format(reduced);
  const normalize=x=>String(x).replace(/\s+/g,'').replace(/\^\{(\d+)\}/g,'^$1').replace(/\^([0-9]+)/g,'^$1');
  if(normalize(reducedTex)!==normalize(answer))return null;
  const expanded=format(terms);
  if(expanded===input||expanded===reducedTex)return null;
  return [['Aplica-se a propriedade distributiva e escrevem-se todos os produtos.',expanded],['Agrupam-se e reduzem-se os termos semelhantes.',reducedTex]];
 }catch{return null}
}

function ex(topic,prompt,statement,answer,steps,o={}){if(!o.isText){statement=String(statement).replace(/\b1([xyz])\b/g,'$1').replace(/\b-1([xyz])\b/g,'-$1').replace(/\b([xyz])\^\{1\}/g,'$1')} if(((o.year===8&&/(?:Multiplicação|Operações com polinómios)/i.test(topic))||(o.year===7&&/(?:Redução|Propriedade distributiva|Expressões equivalentes|Expressões e propriedades)/i.test(topic)))&&/(?:Desenvolve|Efetua|Reduz|Simplifica)/i.test(prompt)){const improved=expandedPolynomialSteps(statement,answer);if(improved)steps=improved} const family=o.family||topic.toLowerCase().replace(/\s+/g,'-'),squareFamilies=['reconhecer-trinomio-quadrado-perfeito','fatorizar-trinomio-quadrado-perfeito','reconhecer-trinomio-racional','reconhecer-trinomio-irracional'];let answerTex=o.answerTex||answer;if(squareFamilies.includes(family)){const m=String(answer).match(/^\((.+)-(.+)\)\^2$/);if(m)answerTex=`${answer}\\quad\\text{ou}\\quad(${m[2]}-${m[1]})^2`}const wrong=[...new Set(o.wrong||[])].filter(x=>x&&x!==answer&&x!==answerTex),isText=o.isText??(!/^(?:P\(x\)|[+\-\d\\(])/.test(statement)&&/[A-Za-zÀ-ÿ]{3,}\s/.test(statement));return{topic,prompt,statement,answer,answerTex,steps,rule:o.rule||'',helps:o.helps||[],family,visualHtml:o.visualHtml||'',isText,numeric:o.numeric,wrong,level:o.level||1,year:o.year||7}}
function helps(rule,example,hint){return[hint,rule,`\\[${example}\\]`,'Consulta a resolução passo a passo depois de tentares novamente.']}

function language7(level){const n=ri(2,7),m=ri(2,6),k=ri(1,8),kind=pick(['sum-product','difference','half','square']);let prompt,answer,wrong;
 if(kind==='sum-product'){prompt=`O produto de ${n} pela soma de um número com ${k}.`;answer=`${n}(x+${k})`;wrong=[`${n}x+${k}`,`${n}(x-${k})`,`x+${n*k}`]}
 else if(kind==='difference'){prompt=`A diferença entre o triplo de um número e ${k}.`;answer=`3x-${k}`;wrong=[`3(x-${k})`,`${k}-3x`,`3x+${k}`]}
 else if(kind==='half'){prompt=`A metade da diferença entre um número e ${m}.`;answer=`\\frac{x-${m}}{2}`;wrong=[`x-\\frac{${m}}2`,`2(x-${m})`,`\\frac{x}{2}-${m}`]}
 else{prompt=`O quadrado da soma de um número com ${k}.`;answer=`(x+${k})^2`;wrong=[`x^2+${k}`,`x+${k}^2`,`2(x+${k})`]}
 return ex('Linguagem algébrica','Escreve uma expressão que traduza a frase.',prompt,answer,[['Escolhe-se uma variável para representar o número.','x'],['Respeita-se a ordem das operações indicada pelas palavras.',answer]],{year:7,level,family:`linguagem-${kind}`,wrong,rule:'Os parênteses indicam que uma soma ou diferença deve ser considerada como um todo.',helps:helps('Identifica primeiro a operação principal da frase.',`«O dobro da soma de x com 4» escreve-se 2(x+4).`,'Sublinha mentalmente palavras como soma, diferença, produto, metade ou quadrado.')});
}
function value7(level){const a=nz(-6,6),b=nz(-8,8),x=level===1?ri(1,5):nz(-5,5),p=[b,a],ans=val(p,x),statement=`P(x)=${poly(p)},  x=${x}`;return ex('Valor numérico','Calcula o valor numérico da expressão.',statement,String(ans),[[`Substitui-se x por ${wrap(String(x))}.`,`P(${x})=${a}\\times${wrap(String(x))}${b<0?'':'+'}${b}`],['Respeita-se a prioridade das operações.',`P(${x})=${ans}`]],{year:7,level,family:'valor-numerico',numeric:ans,wrong:[String(ans+a),String(-ans),String(ans+b)],rule:'Ao substituir um valor negativo, escreve-o entre parênteses.',helps:helps('Substitui cada x pelo valor indicado antes de efetuares as operações.',`Em 2x-3, para x=-4: 2(-4)-3.`,'Começa por copiar a expressão e colocar o valor de x entre parênteses.')});}
function reduce7(level){const target=nz(-7,7),constant=ri(-9,9),parts=level===1?[ri(-5,5),0]:[nz(-6,6),nz(-5,5)],last=target-parts[0]-parts[1],terms=shuffle([`${coef(parts[0])}`,String(constant),`${coef(parts[1])}`,`${coef(last)}`].filter(x=>x!=='0')),statement=terms.join('+').replace(/\+-/g,'-'),answer=poly([constant,target]);return ex('Redução','Reduz a expressão.',statement,answer,[['Agrupam-se os termos semelhantes.',`(${parts[0]}${sg(parts[1])}${sg(last)})x${constant?sg(constant):''}`],['Somam-se os coeficientes.',answer]],{year:7,level,family:'termos-semelhantes',wrong:[poly([constant,-target]),poly([-constant,target]),poly([0,target+constant])],rule:'Só se podem reduzir termos com a mesma parte literal.',helps:helps('Procura os termos que têm exatamente a mesma variável.',`3x-5+2x=5x-5.`,'Agrupa os termos com x e, separadamente, os números.')});}
function distributive7(level){const a=ri(2,6),b=nz(-6,6);let c=0;if(level>1)do c=nz(-5,5);while(Math.abs(c)===1);const d=level===1?0:nz(-8,8),result=[a*b+d,a+c],statement=`${a}(${poly([b,1])})${c?sg(c)+'x':''}${d?sg(d):''}`,answer=poly(result);return ex('Propriedade distributiva','Desenvolve e reduz a expressão.',statement,answer,[['Multiplica-se o fator exterior positivo por cada termo do parêntesis.',`${coef(a)}${sg(a*b)}${c?sg(c)+'x':''}${d?sg(d):''}`],['Reduzem-se os termos semelhantes.',answer]],{year:7,level,family:'distributiva-positiva',wrong:[poly([b+d,a+c]),poly([a*b+d,a-c]),poly([a*b-d,a+c])],rule:'a(b+c)=ab+ac, com fator exterior positivo.',helps:helps('O fator exterior positivo multiplica todos os termos do parêntesis.',`2(x-3)=2x-6.`,'Desenha mentalmente duas setas a partir do fator exterior.')});}
function equivalent7(level){
 const factor=n=>n===1?'':n===-1?'-':String(n),join=(u,v)=>u+(v.startsWith('-')?v:`+${v}`);
 let original,expanded,result,family;
 if(level===1){
  const a=nz(2,6),b=nz(-6,6),c=nz(-5,5);
  original=`${factor(a)}(${poly([b,1])})${sg(c)}`;
  expanded=join(poly([a*b,a]),String(c));
  result=[a*b+c,a];family='equivalencia-uma-distributiva';
 }else if(level===2){
  const a=ri(2,6),p=nz(1,3),b=nz(-6,6);let q;do q=nz(-5,5);while(Math.abs(q)===1);const d=nz(-6,6);
  original=`${factor(a)}(${poly([b,p])})${sg(q)}x${sg(d)}`;
  expanded=join(poly([a*b,a*p]),poly([d,q]));
  result=[a*b+d,a*p+q];family='equivalencia-distributiva-reducao';
 }else{
  let a,p,b,c,q,d;
  do{a=ri(2,5);p=nz(-3,3);b=nz(-6,6);c=ri(2,5);do q=nz(-3,3);while(Math.abs(q)===1);d=nz(-6,6);result=[a*b+c*d,a*p+c*q]}while(!result[0]||!result[1]);
  const first=`${factor(a)}(${poly([b,p])})`,second=`${factor(Math.abs(c))}(${poly([d,q])})`;
  original=`${first}+${second}`;
  expanded=join(poly([a*b,a*p]),poly([c*d,c*q]));
  family='equivalencia-dupla-distributiva';
 }
 const answer=poly(result),wrong=[poly([result[0],-result[1]]),poly([-result[0],result[1]]),poly([result[0]+1,result[1]])];
 return ex('Expressões equivalentes','Desenvolve e reduz a expressão.',original,answer,[['Aplica-se a propriedade distributiva a todos os termos dos parênteses.',expanded],['Reduzem-se os termos semelhantes.',answer]],{year:7,level,family,wrong,rule:'No 7.º ano, os fatores exteriores aos parênteses são sempre positivos.',helps:helps('Cada fator exterior positivo multiplica todos os termos do respetivo parêntesis.',`2(3x-4)+x=6x-8+x=7x-8.`,'Começa por eliminar os parênteses e só depois reúne os termos semelhantes.')});
}
function problem7(level){const kind=pick(['rectangle','shared','cost']);if(kind==='cost'){const fixed=ri(4,15),unit=ri(2,7),answer=`${unit}x+${fixed}`;return ex('Problemas','Escreve uma expressão simplificada para o custo total de x unidades.',`Existe uma taxa fixa de ${fixed} € e cada unidade custa ${unit} €.`,answer,[['O custo variável é o preço por unidade vezes a quantidade.',`${unit}x`],['Adiciona-se a taxa fixa.',answer]],{year:7,level,family:'problema-custo',wrong:[`${fixed}x+${unit}`,`${unit}(x+${fixed})`,`${unit+fixed}x`],rule:'Custo total = custo fixo + custo variável.',helps:helps('Distingue a parte que não depende de x da parte que varia.',`3 € por bilhete e 5 € fixos dão 3x+5.`,'Qual é o custo de x unidades? Depois acrescenta a taxa fixa.')})}
 if(kind==='shared'){const n=ri(3,7),answer=`${2*n+2}x`,visual=svg(`<g fill="#dce9ff" stroke="#315ee7" stroke-width="3">${Array.from({length:n},(_,i)=>`<rect x="${45+i*78}" y="80" width="78" height="78"/>`).join('')}</g><text x="280" y="200" text-anchor="middle" font-size="19">lado de cada quadrado: x</text>`,'Fila de quadrados unidos por lados');return ex('Problemas','Os quadrados iguais estão unidos lado a lado. Escreve o perímetro da figura.',visual,answer,[['Os lados comuns ficam no interior e não pertencem ao contorno.',`${n}x+${n}x+x+x`],['Reduz-se a expressão.',answer]],{year:7,level,family:'problema-lados-partilhados',visualHtml:visual,wrong:[`${4*n}x`,`${2*n}x`,`${3*n}x`],rule:'Num perímetro conta-se apenas o contorno exterior.',helps:helps('Não contes duas vezes os lados partilhados.',`Dois quadrados unidos têm perímetro 6x, não 8x.`,'Conta separadamente a parte superior, inferior e os dois lados exteriores.')})}
 const a=ri(1,5),b=ri(2,7),answer=poly([2*(a+b),4]),visual=svg(`<rect x="100" y="55" width="330" height="175" rx="4" fill="#e8f7ef" stroke="#168763" stroke-width="4"/><text x="265" y="260" text-anchor="middle" font-size="20">2x+${a}</text><text x="445" y="145" font-size="20">x+${b}</text>`,'Retângulo com dimensões algébricas');return ex('Problemas','Escreve e reduz uma expressão para o perímetro do retângulo.',visual,answer,[['O perímetro é duas vezes a soma do comprimento com a largura.',`2(2x+${a})+2(x+${b})`],['Aplica-se a distributiva e reduz-se.',answer]],{year:7,level,family:'problema-perimetro',visualHtml:visual,wrong:[poly([a+b,3]),poly([a*b,2]),poly([2*(a+b),3])],rule:'P=2c+2l.',helps:helps('Num retângulo há dois comprimentos e duas larguras.',`Lados 2x+1 e x+3 dão P=2(2x+1)+2(x+3).`,'Escreve primeiro a fórmula do perímetro sem simplificar.')});}

function monomial8(level){const a=nz(-7,7),p=ri(1,level===3?5:3),q=level===1?0:ri(0,3),statement=`${coef(a,'x')}^{${p}}${q?`y^{${q}}`:''}`,degree=p+q,kind=pick(['coefficient','degree','opposite']);if(kind==='coefficient')return ex('Monómios','Indica o coeficiente do monómio.',statement,String(a),[['O coeficiente é o fator numérico.',`\\text{coeficiente}=${a}`]],{year:8,level,family:'monomio-coeficiente',numeric:a,wrong:[String(-a),String(degree),String(p)],rule:'O coeficiente é a parte numérica do monómio.',helps:helps('Separa a parte numérica da parte literal.',`Em -3x^2y, o coeficiente é -3.`,'Observa o número que multiplica as letras.')});if(kind==='degree')return ex('Monómios','Determina o grau do monómio.',statement,String(degree),[['Somam-se os expoentes das variáveis.',`${p}${q?`+${q}`:''}=${degree}`]],{year:8,level,family:'monomio-grau',numeric:degree,wrong:[String(p),String(q),String(Math.abs(a))],rule:'O grau de um monómio não nulo é a soma dos expoentes da sua parte literal.',helps:helps('Não uses o coeficiente no cálculo do grau.',`O grau de 4x^2y^3 é 5.`,'Soma apenas os expoentes das letras.')});const answer=`${coef(-a,'x')}^{${p}}${q?`y^{${q}}`:''}`;return ex('Monómios','Escreve o monómio simétrico.',statement,answer,[['Mantém-se a parte literal e troca-se o sinal do coeficiente.',answer]],{year:8,level,family:'monomio-simetrico',wrong:[statement.replace(/x/g,'-x'),String(-degree),statement],rule:'Monómios simétricos têm a mesma parte literal e coeficientes simétricos.',helps:helps('A parte literal não muda.',`O simétrico de -5x^2 é 5x^2.`,'Troca apenas o sinal do coeficiente.')});}
function polyAdd8(level){const A=[ri(-6,6),nz(-5,5),level===1?0:nz(-3,3)],B=[ri(-6,6),nz(-5,5),level===1?0:nz(-3,3)],minus=Math.random()<.5,result=minus?sub(A,B):add(A,B),statement=`(${poly(A)})${minus?'-':'+'}(${poly(B)})`,answer=poly(result);return ex('Adição e subtração','Efetua a operação e reduz o polinómio.',statement,answer,[['Eliminam-se os parênteses, atendendo ao sinal que os precede.',minus?`${poly(A)}-${poly(B)}`:`${poly(A)}+${poly(B)}`],['Agrupam-se os termos do mesmo grau.',answer]],{year:8,level,family:minus?'subtracao-polinomios':'adicao-polinomios',wrong:[poly(minus?add(A,B):sub(A,B)),poly(result.map((x,i)=>i?x:-x)),poly(result.map(x=>-x))],rule:'Ao subtrair um polinómio, trocam-se os sinais de todos os seus termos.',helps:helps('Se houver um sinal menos, começa por mudar todos os sinais do segundo polinómio.',`(3x+2)-(x-4)=2x+6.`,'Elimina os parênteses antes de reduzir termos semelhantes.')});}
function multiply8(level){const kind=level===1?'mono':pick(['mono','poly']),A=[ri(-5,5),nz(-4,4)],B=kind==='mono'?[0,level===1?ri(2,4):nz(-4,4)]:[ri(-4,4),nz(-3,3)],result=mul(A,B),statement=`(${poly(A)})(${poly(B)})`,answer=poly(result);return ex('Multiplicação','Desenvolve e reduz.',statement,answer,[['Cada termo do primeiro fator multiplica cada termo do segundo.',kind==='mono'?`${coef(B[1])}(${poly(A)})`:`${A.map((a,i)=>a?`${i?coef(a):a}(${poly(B)})`:'' ).filter(Boolean).join('+').replace(/\+-/g,'-')}`],['Aplicam-se as regras das potências e reduzem-se os termos semelhantes.',answer]],{year:8,level,family:kind==='mono'?'monomio-vez-polinomio':'polinomio-vez-polinomio',wrong:[poly(result.map((x,i)=>i===1?-x:x)),poly(add(A,B)),poly(result.map((x,i)=>i===0?0:x))],rule:'Na multiplicação de polinómios, todos os termos de um fator multiplicam todos os termos do outro.',helps:helps('Confirma que nenhum produto termo a termo ficou por fazer.',`(x+2)(x+3)=x^2+5x+6.`,'Usa setas ou uma grelha para organizar os produtos.')});}
function hidden8(level){const A=[ri(-5,5),nz(-5,5),level===3?nz(-2,2):0],B=[ri(-5,5),nz(-5,5),level===3?nz(-2,2):0],C=add(A,B),answer=poly(B);return ex('Expressões escondidas','Determina o polinómio em falta.',`(${poly(A)})+\\square=${poly(C)}`,answer,[['O polinómio em falta obtém-se subtraindo o conhecido ao resultado.',`\\square=(${poly(C)})-(${poly(A)})`],['Eliminam-se os parênteses e reduz-se.',answer]],{year:8,level,family:'polinomio-escondido',wrong:[poly(A),poly(C),poly(sub(A,C))],rule:'Se A+B=C, então B=C-A.',helps:helps('Pensa na operação inversa da adição.',`Se (2x+1)+P=5x-3, então P=(5x-3)-(2x+1).`,'Passa o polinómio conhecido para o outro membro, trocando os sinais.')});}
function proof8(level){const kind=pick(['even','odd','consecutive']),statement=kind==='even'?'Mostra que a soma de dois números pares é par.':kind==='odd'?'Mostra que a soma de dois números ímpares é par.':'Mostra que a soma de dois números inteiros consecutivos é ímpar.',answer=kind==='even'?`2a+2b=2(a+b)`:kind==='odd'?`(2a+1)+(2b+1)=2(a+b+1)`:`n+(n+1)=2n+1`;return ex('Demonstrações','Representa algebricamente e justifica.',statement,answer,[[`Representam-se os números na forma adequada.`,kind==='even'?`2a\\text{ e }2b`:kind==='odd'?`2a+1\\text{ e }2b+1`:`n\\text{ e }n+1`],['Simplifica-se e interpreta-se a forma obtida.',answer]],{year:8,level,family:`demonstracao-${kind}`,wrong:[],rule:'Um número par escreve-se 2k; um número ímpar escreve-se 2k+1.',helps:helps('Começa por representar genericamente cada número.',`Dois pares podem escrever-se 2a e 2b.`,'Usa 2k para pares e 2k+1 para ímpares.')});}
function problem8(level){const kind=pick(['area','frame']);if(kind==='frame'){const a=ri(1,4),b=ri(1,5),A=mul([a,1],[b,1]),inner=mul([a-1,1],[b-1,1]),answer=poly(sub(A,inner)),visual=svg(`<rect x="85" y="45" width="390" height="210" fill="#dce9ff" stroke="#315ee7" stroke-width="4"/><rect x="130" y="82" width="300" height="136" fill="white" stroke="#315ee7" stroke-width="3"/><text x="280" y="282" text-anchor="middle" font-size="19">exterior: (x+${a}) por (x+${b})</text><text x="280" y="155" text-anchor="middle" font-size="17">interior: (x+${a-1}) por (x+${b-1})</text>`,'Moldura retangular');return ex('Problemas','Determina uma expressão reduzida para a área da moldura.',visual,answer,[['Subtrai-se a área interior à área exterior.',`(x+${a})(x+${b})-(x+${a-1})(x+${b-1})`],['Desenvolvem-se os produtos e reduz-se.',answer]],{year:8,level,family:'problema-moldura',visualHtml:visual,wrong:[poly(A),poly(inner),poly(add(A,inner))],rule:'Área da moldura = área exterior − área interior.',helps:helps('A região colorida é a diferença entre duas áreas.',`Uma moldura retangular calcula-se por A_exterior-A_interior.`,'Escreve primeiro os dois produtos, sem os desenvolver.')})}
 const a=ri(1,5),b=ri(2,6),answer=poly(mul([a,1],[b,1])),visual=svg(`<rect x="90" y="55" width="380" height="190" fill="#fff0d8" stroke="#d66a14" stroke-width="4"/><text x="280" y="278" text-anchor="middle" font-size="20">x+${a}</text><text x="482" y="153" font-size="20">x+${b}</text>`,'Retângulo com dimensões algébricas');return ex('Problemas','Escreve a área na forma de polinómio reduzido.',visual,answer,[['A área é o produto das dimensões.',`(x+${a})(x+${b})`],['Multiplicam-se os polinómios e reduzem-se os termos semelhantes.',answer]],{year:8,level,family:'problema-area-produto',visualHtml:visual,wrong:[poly([a+b,2]),poly([a*b,a+b]),poly([a*b,2])],rule:'A área do retângulo é comprimento × largura.',helps:helps('As duas dimensões são fatores da expressão da área.',`Lados x+2 e x+3 dão área (x+2)(x+3).`,'Escreve o produto das dimensões antes de desenvolver.')});}

const root9=()=>pick([2,3,5,6,7,10,11,13]),gcd9=(a,b)=>b?gcd9(b,a%b):Math.abs(a),fracX9=(n,d)=>{const g=gcd9(n,d);n/=g;d/=g;return d===1?(n===1?'x':`${n}x`):(n===1?`\\frac{x}{${d}}`:`\\frac{${n}x}{${d}}`)};
const fq=(n,d=1)=>{if(d<0){n=-n;d=-d}const g=gcd9(Math.abs(n),d);return[n/g,d/g]},fadd=(a,b)=>fq(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),fsub=(a,b)=>fq(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),fmul=(a,b)=>fq(a[0]*b[0],a[1]*b[1]),fneg=a=>[-a[0],a[1]];
const ftex=(a,variable='')=>{const[n,d]=a;if(n===0)return'0';const abs=Math.abs(n),body=d===1?String(abs):`\\frac{${abs}}{${d}}`,signed=n<0?`-${body}`:body;if(!variable)return signed;if(abs===1&&d===1)return n<0?`-${variable}`:variable;return`${signed}${variable}`},flin=(a,b)=>a[0]===0?ftex(b):b[0]===0?ftex(a,'x'):`${ftex(a,'x')}${b[0]<0?'':'+'}${ftex(b)}`;
const randFrac=(allowNegative=true)=>{let r;do{const d=pick([2,3,4,5,6]),n=ri(1,d*2-1)*(allowNegative&&Math.random()<.4?-1:1);r=fq(n,d)}while(r[1]===1);return r};

function rationalMonomial8(level){const a=randFrac(true),p=ri(1,level===3?5:3),q=level===1?0:ri(0,3),literal=`x^{${p}}${q?`y^{${q}}`:''}`,statement=`${ftex(a,literal)}`,degree=p+q,kind=pick(['coefficient','degree','opposite']);if(kind==='coefficient')return ex('Monómios','Indica o coeficiente do monómio.',statement,ftex(a),[['O coeficiente é o fator numérico.',`\\text{coeficiente}=${ftex(a)}`]],{year:8,level,family:'monomio-coeficiente-racional',wrong:[ftex(fneg(a)),String(degree),String(p)],rule:'O coeficiente é a parte numérica do monómio.',helps:helps('Separa a parte numérica da parte literal.',`Em \\frac{3}{5}x^2, o coeficiente é \\frac35.`,'Observa o número que multiplica as letras.')});if(kind==='degree')return ex('Monómios','Determina o grau do monómio.',statement,String(degree),[['O coeficiente racional não altera o grau. Somam-se os expoentes das variáveis.',`${p}${q?`+${q}`:''}=${degree}`]],{year:8,level,family:'monomio-grau-racional',numeric:degree,wrong:[String(p),String(q),ftex(a)],rule:'O grau de um monómio não nulo é a soma dos expoentes da parte literal.',helps:helps('Não uses o numerador nem o denominador no cálculo do grau.',`O grau de \\frac23x^2y^3 é 5.`,'Soma apenas os expoentes das letras.')});const answer=ftex(fneg(a),literal);return ex('Monómios','Escreve o monómio simétrico.',statement,answer,[['Mantém-se a parte literal e troca-se o sinal do coeficiente.',answer]],{year:8,level,family:'monomio-simetrico-racional',wrong:[statement,ftex(a),ftex(fneg(a))],rule:'Monómios simétricos têm a mesma parte literal e coeficientes simétricos.',helps:helps('A parte literal não muda.',`O simétrico de -\\frac35x^2 é \\frac35x^2.`,'Troca apenas o sinal do coeficiente.')})}
function rationalAdd8(level){const a=randFrac(true),b=randFrac(true),c=randFrac(true),d=randFrac(true),minus=Math.random()<.5,r1=minus?fsub(a,c):fadd(a,c),r0=minus?fsub(b,d):fadd(b,d),statement=`(${flin(a,b)})${minus?'-':'+'}(${flin(c,d)})`,answer=flin(r1,r0);return ex('Adição e subtração','Efetua a operação e reduz o polinómio, mantendo os coeficientes na forma de fração irredutível.',statement,answer,[['Eliminam-se os parênteses, atendendo ao sinal que os precede.',minus?`${flin(a,b)}-(${flin(c,d)})`:`${flin(a,b)}+${flin(c,d)}`],['Calculam-se separadamente os coeficientes de x e os termos independentes.',answer]],{year:8,level,family:minus?'subtracao-polinomios-racionais':'adicao-polinomios-racionais',wrong:[flin(fadd(a,c),fadd(b,d)),flin(fneg(r1),r0),ftex(r1,'x')],rule:'Somam-se ou subtraem-se apenas os coeficientes dos termos semelhantes.',helps:helps('Trata os coeficientes como números racionais.',`\\frac12x+\\frac34x=\\frac54x.`,'Calcula primeiro os termos com x; depois, os termos independentes.')})}
function rationalMultiply8(level){const k=level===1?randFrac(false):randFrac(true),a=randFrac(true),b=randFrac(true),r1=fmul(k,a),r0=fmul(k,b),statement=`${ftex(k)}(${ftex(a,'x')}${b[0]<0?'':'+'}${ftex(b)})`,answer=`${ftex(r1,'x')}${r0[0]<0?'':'+'}${ftex(r0)}`;return ex('Multiplicação','Aplica a propriedade distributiva e reduz. Apresenta frações irredutíveis.',statement,answer,[['O fator racional multiplica cada termo do polinómio.',`${ftex(k)}\\times${ftex(a,'x')}+${ftex(k)}\\times(${ftex(b)})`],['Simplificam-se os produtos.',answer]],{year:8,level,family:'racional-vez-polinomio',wrong:[`${ftex(r1,'x')}${b[0]<0?'':'+'}${ftex(b)}`,`${ftex(a,'x')}${r0[0]<0?'':'+'}${ftex(r0)}`,`${ftex(fadd(r1,r0),'x')}`],rule:'Na distributiva, o fator exterior multiplica todos os termos do parêntesis.',helps:helps('Simplifica os fatores antes de multiplicar numeradores grandes.',`\\frac23(\\frac34x-\\frac12)=\\frac12x-\\frac13.`,'Faz dois produtos separados.')})}
function rationalHidden8(level){const a=randFrac(true),b=randFrac(true),c=randFrac(true),d=randFrac(true),s1=fadd(a,c),s0=fadd(b,d),A=flin(a,b),B=flin(c,d),C=flin(s1,s0);return ex('Expressões escondidas','Determina o polinómio em falta e apresenta os coeficientes como frações irredutíveis.',`(${A})+\\square=${C}`,B,[['O polinómio em falta é a diferença entre o resultado e o polinómio conhecido.',`\\square=(${C})-(${A})`],['Subtraem-se os coeficientes dos termos semelhantes.',B]],{year:8,level,family:'polinomio-escondido-racional',wrong:[A,C,`-(${B})`],rule:'Se A+B=C, então B=C−A.',helps:helps('Usa a operação inversa da adição.',`P+(\\frac12x+1)=\\frac34x+2.`,'Subtrai o polinómio conhecido termo a termo.')})}
function develop9(level){
 const sign=Math.random()<.5?'+':'-',sgn=sign==='+'?1:-1;
 if(level===3&&Math.random()<.55){const r=root9(),a=ri(1,3),kind=pick(['root-square','root-product','fraction']);
  if(kind==='root-square'){const x2=a===1?'x^2':`${a*a}x^2`,statement=`(${a===1?'':a}x${sign}\\sqrt{${r}})^2`,answer=`${x2}${sign}${2*a}\\sqrt{${r}}x+${r}`;return ex('Casos notáveis','Desenvolve e apresenta a expressão reduzida.',statement,answer,[['Aplica-se o quadrado de um binómio.',`A^2${sign}2AB+B^2`],['Calculam-se os quadrados e o dobro do produto.',answer]],{year:9,level,family:'desenvolver-com-raiz',wrong:[`${x2}+${r}`,`${x2}${sign}${a}\\sqrt{${r}}x+${r}`,`${x2}-${r}`],rule:'(A±B)²=A²±2AB+B².',helps:helps('A raiz também faz parte do termo B.',`(x+\\sqrt3)^2=x^2+2\\sqrt3x+3.`,'Calcula separadamente A², 2AB e B².')})}
  if(kind==='root-product'){const x2=a===1?'x^2':`${a*a}x^2`,ax=a===1?'x':`${a}x`,statement=`(${ax}-\\sqrt{${r}})(${ax}+\\sqrt{${r}})`,answer=`${x2}-${r}`;return ex('Casos notáveis','Desenvolve e reduz.',statement,answer,[['Reconhece-se o produto da diferença pela soma.',`(A-B)(A+B)=A^2-B^2`],['Calculam-se os quadrados.',answer]],{year:9,level,family:'produto-conjugados-com-raiz',wrong:[`${x2}+${r}`,`${x2}-\\sqrt{${r}}`,`(${ax}-${r})^2`],rule:'Os termos mistos anulam-se no produto da soma pela diferença.',helps:helps('Os dois fatores são conjugados.',`(x-\\sqrt5)(x+\\sqrt5)=x^2-5.`,'Usa A²−B².')})}
  const d=pick([2,3,4]),b=ri(1,4),middle=fracX9(2*b,d),halfMiddle=b===1?`\\frac{x}{${d}}`:`\\frac{${b}x}{${d}}`,statement=`(\\frac{x}{${d}}${sign}${b})^2`,answer=`\\frac{x^2}{${d*d}}${sign}${middle}+${b*b}`;return ex('Casos notáveis','Desenvolve sem converter as frações em valores decimais.',statement,answer,[['Aplica-se (A±B)²=A²±2AB+B².',`(\\frac{x}{${d}})^2${sign}2\\times\\frac{x}{${d}}\\times${b}+${b}^2`],['Simplifica-se cada termo.',answer]],{year:9,level,family:'desenvolver-com-fracao',wrong:[`\\frac{x^2}{${d*d}}+${b*b}`,`\\frac{x^2}{${d}}${sign}${b*b}`,`\\frac{x^2}{${d*d}}${sign}${halfMiddle}+${b*b}`],rule:'Elevar uma fração ao quadrado implica elevar o numerador e o denominador.',helps:helps('Mantém os valores na forma exata.',`(\\frac{x}{2}+3)^2=\\frac{x^2}{4}+3x+9.`,'Identifica A=x/d e B=b.')})}
 const a=level===1?1:ri(1,4),ax=a===1?'x':`${a}x`,x2=a===1?'x^2':`${a*a}x^2`,b=ri(2,8),kind=pick(['square','square','product']);if(kind==='product'){const statement=`(${ax}-${b})(${ax}+${b})`,answer=`${x2}-${b*b}`;return ex('Casos notáveis','Desenvolve utilizando o caso notável adequado.',statement,answer,[['Reconhecem-se fatores conjugados.',`(A-B)(A+B)=A^2-B^2`],['Calculam-se os quadrados.',answer]],{year:9,level,family:'produto-soma-diferenca',wrong:[`${x2}+${b*b}`,`${x2}-${2*b}`,`(${ax}-${b})^2`],rule:'(A−B)(A+B)=A²−B².',helps:helps('Os termos são iguais e os sinais centrais são opostos.',`(x-4)(x+4)=x^2-16.`,'Aplica a diferença de quadrados.')})}const A=[sgn*b,a],answer=poly(mul(A,A)),statement=`(${poly(A)})^2`;return ex('Casos notáveis','Desenvolve e reduz.',statement,answer,[['Identifica-se o quadrado de uma soma ou de uma diferença.',`(A${sign}B)^2=A^2${sign}2AB+B^2`],['Substituem-se os termos.',answer]],{year:9,level,family:sign==='+'?'quadrado-soma':'quadrado-diferenca',wrong:[`${x2}+${b*b}`,poly([b*b,-2*a*sgn*b,a*a]),`${x2}${sign}${a*b}x+${b*b}`],rule:'O termo do meio é o dobro do produto dos dois termos.',helps:helps('O último termo é sempre positivo.',`(2x-3)^2=4x^2-12x+9.`,'Calcula A², 2AB e B².')});}
function identify9(level){const a=ri(1,4),ax=a===1?'x':`${a}x`,x2=a===1?'x^2':`${a*a}x^2`,b=ri(2,8),sign=Math.random()<.5?'+':'-',mid=2*a*b,kind=pick(['middle','last','recognise']);if(kind==='middle'){const statement=`${x2}+\\square+${b*b}=(${ax}${sign}${b})^2`,answer=`${sign==='+'?'':'-'}${mid}x`;return ex('Identificação e completamento','Determina o monómio que deve substituir o quadrado.',statement,answer,[['Compara-se com A²±2AB+B².',`2AB=2\\times ${ax}\\times ${b}=${mid}x`],['Escolhe-se o sinal do binómio.',answer]],{year:9,level,family:'completar-termo-meio',wrong:[`${mid}x^2`,`${b*b}x`,`${sign==='+'?'-':''}${mid}x`],rule:'O termo do meio de um trinómio quadrado perfeito é ±2AB.',helps:helps('Observa o sinal dentro do binómio.',`x^2+\\square+9=(x-3)^2 implica \\square=-6x.`,'Calcula duas vezes o produto das raízes dos extremos.')})}if(kind==='last'){const statement=`${x2}${sign}${mid}x+\\square=(${ax}${sign}${b})^2`,answer=String(b*b);return ex('Identificação e completamento','Determina o número que deve substituir o quadrado.',statement,answer,[['O termo independente é B².',`${b}^2=${b*b}`]],{year:9,level,family:'completar-termo-independente',numeric:b*b,wrong:[String(b),String(2*b),String(mid)],rule:'Num quadrado de binómio, o último termo é o quadrado do segundo termo.',helps:helps('Extrai a informação do termo médio.',`x^2+8x+\\square=(x+4)^2.`,'Eleva B ao quadrado.')})}const statement=`${x2}${sign}${mid}x+${b*b}`,answer=`(${ax}${sign}${b})^2`;return ex('Identificação e completamento','Reconhece e fatoriza o trinómio quadrado perfeito.',statement,answer,[['Os extremos são quadrados perfeitos.',`${x2}=(${ax})^2,\\;${b*b}=${b}^2`],['O termo médio confirma ±2AB.',answer]],{year:9,level,family:'reconhecer-trinomio-quadrado-perfeito',wrong:[`(${ax}${sign}${b*b})^2`,`(${ax}${sign==='+'?'-':'+'}${b})^2`,`(${ax}-${b})(${ax}+${b})`],rule:'A²±2AB+B²=(A±B)².',helps:helps('Verifica primeiro os extremos e depois o termo médio.',`x^2-10x+25=(x-5)^2.`,'Extrai a raiz quadrada do primeiro e do último termo.')});}
function commonFactor9(level){if(level===3)return commonThenNotable9(level);const g=ri(2,6),a=ri(1,5);let b;do b=nz(-7,7);while(gcd9(a,b)!==1);if(level===3&&Math.random()<.5){const r=pick([2,3,5,7]),statement=`${g}x^2-${g*r}`,answer=`${g}(x-\\sqrt{${r}})(x+\\sqrt{${r}})`;return ex('Fator comum','Fatoriza completamente.',statement,answer,[['Coloca-se o fator comum em evidência.',`${g}(x^2-${r})`],['Fatoriza-se a diferença de quadrados.',answer]],{year:9,level,family:'fatorizacao-dois-passos-raiz',wrong:[`${g}(x^2-${r})`,`(${g}x-\\sqrt{${r}})(${g}x+\\sqrt{${r}})`,`${g}(x-${r})(x+${r})`],rule:'Depois de colocar o fator comum em evidência, verifica se ainda é possível fatorizar.',helps:helps('Não pares necessariamente depois do primeiro passo.',`3x^2-15=3(x^2-5)=3(x-\\sqrt5)(x+\\sqrt5).`,'Começa pelo máximo fator comum.')})}const statement=poly([g*b,g*a]),answer=`${g}(${poly([b,a])})`;return ex('Fator comum','Coloca o máximo fator comum em evidência.',statement,answer,[['Divide-se cada termo pelo máximo fator comum.',`${g*b}\\div${g}=${b},\\;${g*a}\\div${g}=${a}`],['Escreve-se o produto.',answer]],{year:9,level,family:'fator-comum',wrong:[`${g}(${poly([g*b,a])})`,poly([b,a]),`${g+1}(${poly([b,a])})`],rule:'Colocar um fator comum em evidência é aplicar a distributiva no sentido inverso.',helps:helps('Procura o máximo fator comum a todos os termos.',`6x+12=6(x+2).`,'Divide todos os termos pelo mesmo fator.')});}
function factorCases9(level){const kind=pick(['difference','square','difference']);if(kind==='difference'){const a=ri(1,4),ax=a===1?'x':`${a}x`,x2=a===1?'x^2':`${a*a}x^2`,root=level===3&&Math.random()<.55?`\\sqrt{${root9()}}`:String(ri(2,9)),r=/sqrt/.test(root)?Number(root.match(/\d+/)[0]):Number(root),constant=/sqrt/.test(root)?r:r*r,statement=`${x2}-${constant}`,answer=`(${ax}-${root})(${ax}+${root})`;return ex('Fatorização por casos notáveis','Fatoriza completamente.',statement,answer,[['Reconhece-se uma diferença de quadrados.',`${statement}=(${ax})^2-(${root})^2`],['Aplica-se A²−B²=(A−B)(A+B).',answer]],{year:9,level,family:/sqrt/.test(root)?'diferenca-quadrados-irracional':'diferenca-quadrados',wrong:[`(${ax}-${constant})(${ax}+${constant})`,`(${ax}-${root})^2`,`(${ax}+${root})^2`],rule:'Uma diferença de quadrados fatoriza-se no produto da diferença pela soma.',helps:helps('Escreve cada termo como um quadrado.',`x^2-7=(x-\\sqrt7)(x+\\sqrt7).`,'Determina A e B em A²−B².')})}const a=ri(1,3),ax=a===1?'x':`${a}x`,x2=a===1?'x^2':`${a*a}x^2`,b=ri(1,8),sign=Math.random()<.5?'+':'-',mid=2*a*b,statement=`${x2}${sign}${mid}x+${b*b}`,answer=`(${ax}${sign}${b})^2`;return ex('Fatorização por casos notáveis','Fatoriza o trinómio quadrado perfeito.',statement,answer,[['Extraem-se as raízes quadradas dos extremos.',`${ax}\\;\\text{ e }\\;${b}`],['Confirma-se o termo médio e fatoriza-se.',answer]],{year:9,level,family:'fatorizar-trinomio-quadrado-perfeito',wrong:[`(${ax}${sign}${b*b})^2`,`(${ax}${sign==='+'?'-':'+'}${b})^2`,`(${ax}-${b})(${ax}+${b})`],rule:'A²±2AB+B²=(A±B)².',helps:helps('O sinal do binómio é o sinal do termo médio.',`4x^2-12x+9=(2x-3)^2.`,'Verifica se o termo médio é duas vezes o produto.')});}
function equivalent9(level){const a=ri(1,4),ax=a===1?'x':`${a}x`,a2=a*a===1?'x^2':`${a*a}x^2`,b=ri(1,7),sign=Math.random()<.5?'+':'-',sgn=sign==='+'?1:-1;if(level===3&&Math.random()<.5){const r=root9(),statement=`(x${sign}\\sqrt{${r}})^2-x^2`,answer=`${sign==='+'?'':'-'}2\\sqrt{${r}}x+${r}`;return ex('Expressões equivalentes','Desenvolve e reduz a expressão.',statement,answer,[['Desenvolve-se o quadrado do binómio.',`x^2${sign}2\\sqrt{${r}}x+${r}-x^2`],['Reduzem-se os termos semelhantes.',answer]],{year:9,level,family:'equivalencia-com-irracional',wrong:[`${sign==='+'?'':'-'}\\sqrt{${r}}x+${r}`,`${sign==='+'?'':'-'}2\\sqrt{${r}}x`,`x^2+${r}`],rule:'Desenvolve primeiro; reduz apenas depois.',helps:helps('Os termos x² anulam-se.',`(x+\\sqrt3)^2-x^2=2\\sqrt3x+3.`,'Aplica o quadrado do binómio.')})}const statement=`(${ax}${sign}${b})^2-(${a2}+${b*b})`,answer=`${sgn<0?'-':''}${2*a*b}x`;return ex('Expressões equivalentes','Simplifica a expressão.',statement,answer,[['Desenvolve-se o quadrado do binómio.',`${a2}${sign}${2*a*b}x+${b*b}-${a2}-${b*b}`],['Anulam-se os termos simétricos.',answer]],{year:9,level,family:'equivalencia-por-cancelamento',wrong:[`${2*a*b}x+${b*b}`,`${a2}${sign}${2*a*b}x`,String(b*b)],rule:'Só se reduzem termos semelhantes.',helps:helps('Desenvolve antes de retirar os parênteses.',`(x+2)^2-(x^2+4)=4x.`,'Procura termos simétricos no fim.')});}

function rationalCase9(level,mode='develop'){const a=randFrac(false),b=randFrac(false),sign=Math.random()<.5?'+':'-',signedB=sign==='+'?b:fneg(b),a2=fmul(a,a),b2=fmul(b,b),mid=fmul([2,1],fmul(a,signedB)),A=ftex(a,'x'),B=ftex(b),expanded=`${ftex(a2,'x^2')}${mid[0]<0?'':'+'}${ftex(mid,'x')}${b2[0]<0?'':'+'}${ftex(b2)}`,binomial=`(${A}${sign}${B})^2`;
 if(mode==='develop')return ex('Casos notáveis','Desenvolve e apresenta todos os coeficientes na forma de fração irredutível.',binomial,expanded,[['Aplica-se o quadrado de um binómio.',`A^2${sign}2AB+B^2`],['Calculam-se e simplificam-se os três coeficientes.',expanded]],{year:9,level,family:'quadrado-binomio-racional',wrong:[`${ftex(a2,'x^2')}+${ftex(b2)}`,`${ftex(a,'x^2')}${mid[0]<0?'':'+'}${ftex(mid,'x')}+${ftex(b2)}`,`${ftex(a2,'x^2')}${sign}${ftex(fmul(a,b),'x')}+${ftex(b2)}`],rule:'(A±B)²=A²±2AB+B²; cada produto de frações deve ficar irredutível.',helps:helps('Considera cada fração como um termo completo.',`(\\frac12x+\\frac35)^2=\\frac14x^2+\\frac35x+\\frac9{25}.`,'Calcula A², 2AB e B² separadamente.')});
 if(mode==='identify')return ex('Identificação e completamento','Reconhece e fatoriza o trinómio quadrado perfeito.',expanded,binomial,[['Extraem-se as raízes quadradas do primeiro e do último termo.',`${ftex(a,'x')}\\;\\text{ e }\\;${ftex(b)}`],['O termo médio confirma o dobro do produto.',binomial]],{year:9,level,family:'reconhecer-trinomio-racional',wrong:[`(${A}${sign}${ftex(b2)})^2`,`(${A}${sign==='+'?'-':'+'}${B})^2`,`(${A}-${B})(${A}+${B})`],rule:'A²±2AB+B²=(A±B)², também quando A e B são frações.',helps:helps('Começa pelos termos extremos.',`\\frac14x^2+\\frac35x+\\frac9{25}=(\\frac12x+\\frac35)^2.`,'Verifica o sinal do termo médio.')});
 return ex('Expressões equivalentes','Simplifica a expressão.',`${binomial}-(${ftex(a2,'x^2')}+${ftex(b2)})`,ftex(mid,'x'),[['Desenvolve-se o quadrado do binómio.',`${expanded}-${ftex(a2,'x^2')}-${ftex(b2)}`],['Anulam-se os termos simétricos.',ftex(mid,'x')]],{year:9,level,family:'equivalencia-racional-cancelamento',wrong:[expanded,ftex(fmul(a,signedB),'x'),ftex(b2)],rule:'Mantém as frações exatas e reduz apenas termos semelhantes.',helps:helps('O primeiro e o último termos anulam-se.',`(\\frac12x+\\frac35)^2-(\\frac14x^2+\\frac9{25})=\\frac35x.`,'Desenvolve antes de simplificar.')})}
function rationalProduct9(level,mode='develop'){const a=randFrac(false),b=randFrac(false),a2=fmul(a,a),b2=fmul(b,b),A=ftex(a,'x'),B=ftex(b),factors=`(${A}-${B})(${A}+${B})`,difference=`${ftex(a2,'x^2')}-${ftex(b2)}`;if(mode==='develop')return ex('Casos notáveis','Desenvolve utilizando o produto da soma pela diferença.',factors,difference,[['Os fatores são conjugados.',`(A-B)(A+B)=A^2-B^2`],['Elevam-se as duas frações ao quadrado e simplifica-se.',difference]],{year:9,level,family:'produto-conjugados-racional',wrong:[`${ftex(a2,'x^2')}+${ftex(b2)}`,`(${A}-${B})^2`,`${ftex(a,'x^2')}-${ftex(b)}`],rule:'(A−B)(A+B)=A²−B², também quando A e B são frações.',helps:helps('Os termos mistos anulam-se.',`(\\frac12x-\\frac35)(\\frac12x+\\frac35)=\\frac14x^2-\\frac9{25}.`,'Calcula apenas A²−B².')});return ex('Fatorização por casos notáveis','Fatoriza a diferença de quadrados.',difference,factors,[['Escreve-se cada termo como um quadrado.',`${ftex(a2,'x^2')}=(${A})^2,\\quad ${ftex(b2)}=(${B})^2`],['Aplica-se A²−B²=(A−B)(A+B).',factors]],{year:9,level,family:'diferenca-quadrados-racional',wrong:[`(${A}-${B})^2`,`(${A}+${B})^2`,`${A}-${B}`],rule:'Uma diferença de quadrados fatoriza-se no produto da diferença pela soma.',helps:helps('Extrai a raiz quadrada de cada termo.',`\\frac14x^2-\\frac9{25}=(\\frac12x-\\frac35)(\\frac12x+\\frac35).`,'Procura dois fatores conjugados.')})}
function irrationalCase9(level,mode='develop'){const [p,q]=pick([[2,3],[2,5],[3,5],[3,7],[5,7]]),sign=Math.random()<.5?'+':'-',mid=`${sign==='+'?'':'-'}2\\sqrt{${p*q}}x`,binomial=`(\\sqrt{${p}}${sign}\\sqrt{${q}}x)^2`,expanded=`${q}x^2${sign}2\\sqrt{${p*q}}x+${p}`;
 if(mode==='develop')return ex('Casos notáveis','Desenvolve e apresenta o resultado na forma exata.',binomial,expanded,[['Identificam-se os dois termos do binómio.',`A=\\sqrt{${p}},\\quad B=\\sqrt{${q}}x`],['Aplica-se A²±2AB+B².',expanded]],{year:9,level,family:'quadrado-binomio-dois-irracionais',wrong:[`${p}+${q}x^2`,`${q}x^2${sign}\\sqrt{${p*q}}x+${p}`,`${p}x^2${sign}2\\sqrt{${p*q}}x+${q}`],rule:'O quadrado de √a é a; o termo médio é o dobro do produto dos dois termos.',helps:helps('Não somes os radicandos de termos diferentes.',`(\\sqrt2-\\sqrt3x)^2=3x^2-2\\sqrt6x+2.`,'Calcula A², 2AB e B².')});
 if(mode==='identify')return ex('Identificação e completamento','Reconhece e fatoriza o trinómio quadrado perfeito.',expanded,binomial,[['Os extremos são quadrados de termos irracionais.',`${q}x^2=(\\sqrt{${q}}x)^2,\\quad ${p}=(\\sqrt{${p}})^2`],['O termo médio confirma o caso notável.',binomial]],{year:9,level,family:'reconhecer-trinomio-irracional',wrong:[`(\\sqrt{${q}}x${sign}\\sqrt{${p*q}})^2`,`(\\sqrt{${p}}${sign==='+'?'-':'+'}\\sqrt{${q}}x)^2`,`(${q}x${sign}${p})^2`],rule:'A²±2AB+B²=(A±B)² é válido para quaisquer números reais.',helps:helps('Extrai as raízes quadradas dos extremos.',`3x^2-2\\sqrt6x+2=(\\sqrt2-\\sqrt3x)^2.`,'Confirma o sinal do termo médio.')});
 return ex('Expressões equivalentes','Simplifica a expressão.',`${binomial}-(${q}x^2+${p})`,mid,[['Desenvolve-se o quadrado do binómio.',`${expanded}-${q}x^2-${p}`],['Anulam-se os termos semelhantes.',mid]],{year:9,level,family:'equivalencia-dois-irracionais',wrong:[expanded,`${sign==='+'?'':'-'}\\sqrt{${p*q}}x`,`${q}x^2+${p}`],rule:'Os termos irracionais obedecem às mesmas propriedades algébricas.',helps:helps('Depois de desenvolver, procura termos simétricos.',`(\\sqrt2-\\sqrt3x)^2-(3x^2+2)=-2\\sqrt6x.`,'Mantém o resultado exato.')})}
function rationalCommon9(level){const g=randFrac(false),a=ri(1,4);let b;do b=nz(-6,6);while(gcd9(a,Math.abs(b))!==1);const gx=fmul(g,[a,1]),gc=fmul(g,[b,1]),statement=`${ftex(gx,'x')}${gc[0]<0?'':'+'}${ftex(gc)}`,answer=`${ftex(g)}(${a===1?'x':`${a}x`}${b<0?'':'+'}${b})`;return ex('Fatorizar','Fatoriza completamente a expressão.',statement,answer,[['Identifica-se o máximo fator racional comum.',ftex(g)],['Divide-se cada termo por esse fator e confirma-se que o polinómio restante é primitivo.',answer]],{year:9,level,family:'fator-comum-racional',wrong:[`${ftex(g)}(${a===1?'x':`${a}x`}${gc[0]<0?'':'+'}${ftex(gc)})`,`${a===1?'x':`${a}x`}${b<0?'':'+'}${b}`,`${ftex(fmul(g,[2,1]))}(${a===1?'x':`${a}x`}${b<0?'':'+'}${b})`],rule:'A fatorização só termina quando o fator comum é máximo e o polinómio restante já não tem fator numérico comum.',helps:helps('Procura o maior fator racional que divide todos os coeficientes.',`\\frac{11}{3}x+\\frac{11}{3}=\\frac{11}{3}(x+1).`,'Confirma se os coeficientes dentro dos parênteses ainda têm divisor comum.')})}

function commonThenNotable9(level){
 const b=ri(2,6),kind=pick(['x-square','x-difference','x2-square','x2-difference']);
 if(kind==='x-square'){
  const sign=Math.random()<.5?1:-1,mid=2*b*sign,statement=poly([0,b*b,mid,1]),inside=`x^2${mid<0?'':'+'}${mid}x+${b*b}`,answer=`x(x${sign<0?'-':'+'}${b})^2`;
  return ex('Fatorizar','Fatoriza completamente a expressão.',statement,answer,[['Coloca-se x em evidência.',`x(${inside})`],['O trinómio é um quadrado perfeito.',answer]],{year:9,level,family:'fator-comum-x-seguido-quadrado',wrong:[`x(${inside})`,`x(x${sign<0?'-':'+'}${b*b})^2`,`(x${sign<0?'-':'+'}${b})^2`],rule:'Depois de colocar x em evidência, verifica se o fator restante é um caso notável.',helps:helps('A fatorização não termina necessariamente no primeiro passo.',`x^3+6x^2+9x=x(x+3)^2.`,'Começa por colocar x em evidência.')});
 }
 if(kind==='x-difference'){
  const statement=`x^3-${b*b}x`,answer=`x(x-${b})(x+${b})`;
  return ex('Fatorizar','Fatoriza completamente a expressão.',statement,answer,[['Coloca-se x em evidência.',`x(x^2-${b*b})`],['Fatoriza-se a diferença de quadrados.',answer]],{year:9,level,family:'fator-comum-x-seguido-diferenca',wrong:[`x(x^2-${b*b})`,`x(x-${b})^2`,`(x-${b})(x+${b})`],rule:'x²−a²=(x−a)(x+a).',helps:helps('Depois do fator comum surge uma diferença de quadrados.',`x^3-16x=x(x-4)(x+4).`,'Coloca primeiro x em evidência.')});
 }
 if(kind==='x2-square'){
  const sign=Math.random()<.5?1:-1,mid=2*b*sign,statement=poly([0,0,b*b,mid,1]),inside=`x^2${mid<0?'':'+'}${mid}x+${b*b}`,answer=`x^2(x${sign<0?'-':'+'}${b})^2`;
  return ex('Fatorizar','Fatoriza completamente a expressão.',statement,answer,[['Coloca-se x² em evidência.',`x^2(${inside})`],['O trinómio é um quadrado perfeito.',answer]],{year:9,level,family:'fator-comum-x2-seguido-quadrado',wrong:[`x^2(${inside})`,`x(x${sign<0?'-':'+'}${b})^2`,`x^2(x${sign<0?'-':'+'}${b*b})^2`],rule:'Depois de colocar x² em evidência, continua a fatorizar.',helps:helps('Observa os três termos que ficam dentro dos parênteses.',`x^4-10x^3+25x^2=x^2(x-5)^2.`,'Começa pelo fator comum x².')});
 }
 let a;do a=ri(1,3);while(gcd9(a,b)!==1);const lead=a===1?'x^4':`${a*a}x^4`,statement=`${lead}-${b*b}x^2`,answer=`x^2(${a===1?'x':`${a}x`}-${b})(${a===1?'x':`${a}x`}+${b})`;
 return ex('Fatorizar','Fatoriza completamente a expressão.',statement,answer,[['Coloca-se x² em evidência.',`x^2(${a*a}x^2-${b*b})`],['Fatoriza-se a diferença de quadrados.',answer]],{year:9,level,family:'fator-comum-x2-seguido-diferenca',wrong:[`x^2(${a*a}x^2-${b*b})`,`x^2(${a===1?'x':`${a}x`}-${b})^2`,`(${a===1?'x':`${a}x`}-${b})(${a===1?'x':`${a}x`}+${b})`],rule:'Retira primeiro x² e aplica depois A²−B²=(A−B)(A+B).',helps:helps('Há duas fatorizações sucessivas.',`4x^4-9x^2=x^2(2x-3)(2x+3).`,'Começa pelo máximo fator comum x².')});
}

function polynomialCommon9(level){
 const a=nz(-5,5),b=nz(-6,6),c=nz(-6,6),m=ri(2,6);
 if(a+b===0||a-b===0||a===1||b+c===0||m-b===0)return polynomialCommon9(level);
 const P=`(x${a<0?'':'+'}${a})`;
 const family=ri(1,5);
 if(family===1){
  const statement=`${P}^2+${P}(x${b<0?'':'+'}${b})`,answer=`${P}(2x${a+b<0?'':'+'}${a+b})`;
  return ex('Fatorizar','Fatoriza completamente a expressão.',statement,answer,[['O polinómio comum é colocado em evidência.',`${P}[${P}+(x${b<0?'':'+'}${b})]`],['Reduz-se o segundo fator.',answer]],{year:9,level,family:'fator-comum-polinomial-quadrado-soma',wrong:[`${P}^2(x${b<0?'':'+'}${b})`,`${P}(x${a+b<0?'':'+'}${a+b})`],rule:'P²+PQ=P(P+Q).',helps:helps('O mesmo binómio aparece nos dois termos.',`(x+1)^2+(x+1)(x-2)=(x+1)(2x-1).`,'Considera o binómio repetido como um único fator P.')});
 }
 if(family===2){
  const Q=`(2x${b<0?'':'+'}${b})`,innerA=-1,innerB=a-b,answer=`${P}(-x${innerB<0?'':'+'}${innerB})`;
  return ex('Fatorizar','Fatoriza completamente a expressão.',`${P}^2-${P}${Q}`,answer,[['Coloca-se o binómio comum em evidência.',`${P}[${P}-${Q}]`],['Reduz-se cuidadosamente o segundo fator.',answer]],{year:9,level,family:'fator-comum-polinomial-quadrado-diferenca',wrong:[`${P}(x${innerB<0?'':'+'}${innerB})`,`${P}(${Q}-${P})`],rule:'P²−PQ=P(P−Q); o sinal menos afeta todo o segundo polinómio.',helps:helps('Mantém parênteses ao efetuar a diferença.',`(x+2)^2-(x+2)(2x-1)=(x+2)(3-x).`,'Retira primeiro o fator comum P.')});
 }
 if(family===3){
  const answer=`-${P}(x${a-1<0?'':'+'}${a-1})`;
  return ex('Fatorizar','Fatoriza completamente a expressão.',`${P}-${P}^2`,answer,[['Escreve-se P como P×1 e coloca-se P em evidência.',`${P}[1-${P}]`],['Simplifica-se e apresenta-se o sinal de forma clara.',answer]],{year:9,level,family:'fator-comum-polinomial-simples-quadrado',wrong:[`${P}(1-x${a<0?'':'+'}${a})`,`${P}^2`],rule:'P−P²=P(1−P).',helps:helps('O primeiro termo também contém o fator P.',`(x+3)-(x+3)^2=-(x+3)(x+2).`,'Substitui mentalmente o binómio repetido por P.')});
 }
 if(family===4){
  const Q=`(x${b<0?'':'+'}${b})`,R=`(2x${c<0?'':'+'}${c})`,answer=`${P}(3x${b+c<0?'':'+'}${b+c})`;
  return ex('Fatorizar','Fatoriza completamente a expressão.',`${P}${Q}+${R}${P}`,answer,[['Reconhece-se o mesmo fator apesar de mudar de posição.',`${P}[${Q}+${R}]`],['Reduz-se o segundo fator.',answer]],{year:9,level,family:'fator-comum-polinomial-dois-produtos-soma',wrong:[`${P}(${Q}${R})`,`${P}(2x${b+c<0?'':'+'}${b+c})`],rule:'PQ+RP=P(Q+R).',helps:helps('A ordem dos fatores não altera o produto.',`(x+2)(x-1)+(2x+3)(x+2)=(x+2)(3x+2).`,'Coloca o fator repetido na mesma posição nos dois termos.')});
 }
 const Q=`(x${b<0?'':'+'}${b})`,answer=`${P}(-x${m-b<0?'':'+'}${m-b})`;
 return ex('Fatorizar','Fatoriza completamente a expressão.',`${m}${P}-${P}${Q}`,answer,[['Coloca-se o polinómio comum em evidência.',`${P}[${m}-${Q}]`],['Reduz-se o segundo fator, respeitando a subtração.',answer]],{year:9,level,family:'fator-comum-polinomial-numero-produto',wrong:[`${P}(x${m-b<0?'':'+'}${m-b})`,`${P}(${m}-x${b<0?'':'+'}${b})`],rule:'aP−PQ=P(a−Q).',helps:helps('O número multiplica o mesmo polinómio que aparece no segundo produto.',`4(x-1)-(x-1)(2x+3)=(x-1)(1-2x).`,'Coloca o polinómio repetido em evidência.')});
}
const choose8=(base,rational,level)=>Math.random()<(level===1?.35:level===2?.55:.72)?rational(level):base(level);
const monomial8Mixed=l=>choose8(monomial8,rationalMonomial8,l),polyAdd8Mixed=l=>choose8(polyAdd8,rationalAdd8,l),multiply8Mixed=l=>choose8(multiply8,rationalMultiply8,l),hidden8Mixed=l=>choose8(hidden8,rationalHidden8,l);
const choose9=(base,mode,level)=>{const chance=level===1?.25:level===2?.55:.82;if(Math.random()>=chance)return base(level);if(level===3&&Math.random()<.5)return irrationalCase9(level,mode);if(mode!=='equivalent'&&Math.random()<.4)return rationalProduct9(level,mode);return rationalCase9(level,mode)};
const develop9Mixed=l=>choose9(develop9,'develop',l),identify9Mixed=l=>choose9(identify9,'identify',l),equivalent9Mixed=l=>choose9(equivalent9,'equivalent',l),commonFactor9Mixed=l=>Math.random()<(l===1?.2:l===2?.5:.72)?rationalCommon9(l):commonFactor9(l),factorCases9Mixed=l=>choose9(factorCases9,'identify',l);
const factorize9Mixed=l=>{const r=l===3?pick([commonFactor9Mixed,factorCases9Mixed,commonThenNotable9,commonThenNotable9,polynomialCommon9,polynomialCommon9])(l):pick([commonFactor9Mixed,factorCases9Mixed])(l);r.topic='Fatorizar';r.prompt='Fatoriza completamente a expressão.';return r};

function journey7(level){const outward=ri(2,6),back=ri(2,6),extra=ri(1,9),answer=poly([extra,outward+back]);return ex('Problemas','Escreve uma expressão reduzida para a distância total percorrida.',`Na ida são percorridos ${outward}x km. No regresso são percorridos ${back}x km e ainda um desvio de ${extra} km.`,answer,[['Somam-se todos os troços do percurso.',`${outward}x+${back}x+${extra}`],['Reduzem-se os termos semelhantes.',answer]],{year:7,level,family:'problema-percurso',wrong:[poly([extra,outward-back]),poly([0,outward+back+extra]),poly([extra,outward*back])],rule:'A distância total é a soma dos comprimentos de todos os troços.',helps:helps('Separa a ida, o regresso e o desvio.',`3x+2x+4=5x+4.`,'Escreve uma parcela para cada parte do percurso.')})}
function ages7(level){const d=ri(3,12),answer=`3x+${d}`,prompt=`A Ana tem x anos. O pai tem mais ${d} anos do que o triplo da idade da Ana. Escreve a idade do pai.`;return ex('Problemas','Traduz a situação por uma expressão algébrica.',prompt,answer,[['O triplo da idade da Ana é 3x.','3x'],[`Acrescentam-se ${d} anos.`,answer]],{year:7,level,family:'problema-idades',wrong:[`3(x+${d})`,`x+${3*d}`,`${d}x+3`],rule:'«Mais d do que o triplo» traduz-se por 3x+d.',helps:helps('Calcula primeiro o triplo e só depois acrescenta a diferença.',`Mais 5 do que o dobro de x é 2x+5.`,'Qual é o triplo de x?')})}
function problem7Variety(level){return pick([problem7,problem7,journey7,ages7])(level)}
function changedRectangle8(level){const a=ri(1,5),b=ri(1,5),c=ri(1,4),initial=mul([a,1],[b,1]),changed=mul([a+c,1],[b,1]),answer=poly(sub(changed,initial));return ex('Problemas',`O comprimento de um retângulo aumenta ${c} unidades. Determina a expressão reduzida para o aumento da área.`,`Dimensões iniciais: \\(x+${a}\\) e \\(x+${b}\\).`,answer,[['Escreve-se a nova área e subtrai-se a área inicial.',`(x+${a+c})(x+${b})-(x+${a})(x+${b})`],['Pode colocar-se o fator comum em evidência.',`${c}(x+${b})`],['Reduz-se.',answer]],{year:8,level,family:'problema-alteracao-area',wrong:[poly(changed),poly(initial),poly(add(changed,initial))],rule:'Variação da área = área final − área inicial.',helps:helps('Compara as duas áreas em vez de calcular apenas a nova.',`A_f-A_i.`,'Escreve os dois produtos e subtrai-os.')})}
function problem8Variety(level){return pick([problem8,problem8,changedRectangle8])(level)}
function squareRegion9(level){const r=level===3?root9():null,a=r?`\\sqrt{${r}}`:String(ri(2,7)),constant=r?r: Number(a)**2,middle=r?`2\\sqrt{${r}}x`:`${2*Number(a)}x`,answer=`${middle}+${constant}`;return ex('Problemas e figuras','Um quadrado maior contém um quadrado de lado \\(x\\). Determina a área da região restante e apresenta-a na forma reduzida.',`O lado do quadrado maior mede \\(x+${a}\\).`,answer,[['Subtrai-se a área do quadrado interior à área do quadrado exterior.',`(x+${a})^2-x^2`],['Desenvolve-se e reduzem-se os termos semelhantes.',answer]],{year:9,level,family:r?'problema-moldura-irracional':'problema-moldura',wrong:[`x^2+${constant}`,middle,`${middle}-${constant}`],rule:'Área restante = área exterior − área interior.',helps:helps('Começa por escrever a diferença entre as duas áreas.',`(x+\\sqrt3)^2-x^2=2\\sqrt3x+3.`,'Não desenvolvas mentalmente: escreve primeiro os dois quadrados.')})}
function circularCrown9(level){const numerator=level===3?pick([1,3,5]):null,a=numerator?`\\frac{${numerator}}{2}`:String(ri(1,5)),n=numerator||Number(a),lead=n===1?'\\pi x':`${n}\\pi x`,constant=n===1?'\\pi':`${n*n}\\pi`,answer=numerator?`${lead}+\\frac{${n*n}}{4}\\pi`:`${2*n}\\pi x+${constant}`;return ex('Problemas e figuras','Uma coroa circular tem raio interior \\(x\\) e a espessura indicada. Determina e reduz a expressão da sua área.',`A espessura mede \\(${a}\\) unidades.`,answer,[['O raio exterior é a soma do raio interior com a espessura.',`R=x+${a}`],['Subtrai-se a área do círculo interior à do exterior.',`\\pi(x+${a})^2-\\pi x^2`],['Desenvolve-se e reduz-se.',answer]],{year:9,level,family:'problema-coroa-circular',wrong:[`\\pi(x+${a})^2`,`2\\pi(x+${a})`,`${answer}+\\pi x^2`],rule:'A área de uma coroa circular é πR²−πr².',helps:helps('Há duas áreas circulares.',`A=\\pi R^2-\\pi r^2.`,'Determina primeiro o raio exterior.')})}
function rectangleChange9(level){const a=ri(2,7),b=ri(1,5),bx=b===1?'x':`${b}x`,answer=`${bx}+${a*b}`;return ex('Problemas',`O comprimento de um retângulo mede \\(x+${a}\\). A largura aumenta ${b} unidades, mantendo-se o comprimento. Determina a expressão reduzida do aumento da área.`,'',answer,[['A área acrescentada é um retângulo com o mesmo comprimento e largura igual ao aumento.',`(x+${a})\\times${b}`],['Aplica-se a propriedade distributiva.',answer]],{year:9,level,family:'problema-aumento-area',wrong:[`x+${a+b}`,`${bx}+${a}`,`(x+${a+b})^2`],rule:'Aumento da área = área final − área inicial.',helps:helps('Podes imaginar apenas a faixa acrescentada.',`Se a largura aumenta 3, a faixa tem área 3(x+a).`,'Qual é uma dimensão da faixa nova?')})}
function triangle9(level){const a=ri(2,7),answer=`\\frac{x^2-${a*a}}{2}`;return ex('Problemas e figuras',`Um triângulo tem base \\(x+${a}\\) e altura \\(x-${a}\\). Determina a expressão reduzida da sua área.`,'',answer,[['Aplica-se a fórmula da área do triângulo.',`A=\\frac{(x+${a})(x-${a})}{2}`],['Usa-se o produto da soma pela diferença.',answer]],{year:9,level,family:'problema-area-triangulo',wrong:[`x^2-${a*a}`,`\\frac{x^2+${a*a}}2`,`\\frac{x^2-${2*a}x+${a*a}}2`],rule:'A área do triângulo é metade do produto da base pela altura.',helps:helps('A base e a altura são fatores conjugados.',`(x+a)(x-a)=x^2-a^2.`,'Escreve primeiro base × altura ÷ 2.')})}
function tileBorder9(level){const a=ri(1,5),b=ri(a+1,a+5),d=b-a,dx=d===1?'x':`${d}x`,answer=`${2*d}x+${b*b-a*a}`;return ex('Problemas e figuras',`Um mosaico quadrado de lado \\(x+${a}\\) é ampliado para um quadrado de lado \\(x+${b}\\). Determina a área acrescentada.`,'',answer,[['A área acrescentada é a diferença das áreas.',`(x+${b})^2-(x+${a})^2`],['Pode usar-se uma diferença de quadrados.',`(${d})(2x+${a+b})`],['Desenvolve-se e reduz-se.',answer]],{year:9,level,family:'problema-ampliacao-quadrado',wrong:[`${2*b}x+${b*b}`,`${2*d}x+${d}`,`${dx}+${b*b-a*a}`],rule:'Compara sempre a área final com a área inicial.',helps:helps('Não calcules apenas a área do quadrado maior.',`A_acrescentada=A_final-A_inicial.`,'Escreve a diferença dos dois quadrados.')})}
function program9(level){const r=level===3?root9():null,a=r?`\\sqrt{${r}}`:String(ri(2,8)),answer=String(r||Number(a)**2);return ex('Problemas',`Escolhe um número \\(x\\), adiciona-lhe \\(${a}\\), eleva o resultado ao quadrado e subtrai \\(x^2+2\\times${a}\\times x\\). Mostra que o resultado não depende de \\(x\\).`,'',answer,[['Traduz-se o programa por uma única expressão.',`(x+${a})^2-(x^2+2\\times${a}\\times x)`],['Desenvolve-se o quadrado da soma.',`x^2+2\\times${a}\\times x+${answer}-x^2-2\\times${a}\\times x`],['Anulam-se os termos simétricos.',answer]],{year:9,level,family:r?'problema-programa-irracional':'problema-programa-calculo',numeric:r||Number(a)**2,wrong:[a,`2${a}`,`${answer}x`],rule:'Se todos os termos com x se anularem, o resultado é constante.',helps:helps('Traduz todas as instruções antes de simplificar.',`(x+3)^2-(x^2+6x)=9.`,'Mantém os parênteses até escreveres a expressão completa.')})}
function diagonalSquares9(level){const r=pick([2,3,5,6,7]),answer=`2x^2+2\\sqrt{${r}}x+${r}`;return ex('Problemas e figuras',`Dois quadrados têm lados \\(x\\) e \\(x+\\sqrt{${r}}\\). Determina a soma das suas áreas na forma reduzida.`,'',answer,[['Somam-se as áreas dos dois quadrados.',`x^2+(x+\\sqrt{${r}})^2`],['Desenvolve-se o quadrado do binómio e reduz-se.',answer]],{year:9,level,family:'problema-soma-areas-irracional',wrong:[`2x^2+${r}`,`x^2+2\\sqrt{${r}}x+${r}`,`2x^2+\\sqrt{${r}}x+${r}`],rule:'A soma das áreas não é o quadrado da soma dos lados.',helps:helps('Calcula separadamente a área de cada quadrado.',`x^2+(x+\\sqrt2)^2.`,'Não confundas A²+B² com (A+B)².')})}
function problem9Variety(level){const pool=level===1?[squareRegion9,rectangleChange9,triangle9,tileBorder9]:level===2?[squareRegion9,circularCrown9,rectangleChange9,triangle9,tileBorder9,program9]:[squareRegion9,circularCrown9,triangle9,tileBorder9,program9,diagonalSquares9];return pick(pool)(level)}

// Novas famílias: simplificação com cancelamento, distributiva e produtos conjugados.
function equivalent9Product(level){
 const a=ri(1,4),b=ri(2,8),c=ri(1,5),ax=a===1?'x':`${a}x`,base=a*a===1?'x^2':`${a*a}x^2`,d=b*b;
 const statement=`(${ax}-${b})(${ax}+${b})-(${base}-${d}+${c}x)`;
 const answer=`-${c}x`;
 return ex('Expressões equivalentes','Simplifica a expressão.',statement,answer,[['Aplica-se o produto da soma pela diferença.',`(${ax}-${b})(${ax}+${b})=${base}-${d}`],['Eliminam-se os parênteses e reduzem-se os termos semelhantes.',answer]],{year:9,level,family:'equivalencia-produto-conjugados-subtracao',wrong:[`${c}x`,`${base}-${d}-${c}x`,`-${c}`],rule:'Ao subtrair um polinómio, mudam-se os sinais de todos os seus termos.',helps:helps('Começa pelo produto conjugado.',`(x-3)(x+3)-(x^2-9+2x)=-2x.`,'Aplica A²−B² e só depois elimina os parênteses.')});
}
function equivalent9TwoSquares(level){
 const a=ri(2,6),b=ri(1,4),c=ri(1,4),k=a+b;
 const statement=`(x+${a})^2-(x-${b})^2-${2*k}x`;
 const answer=String(a*a-b*b);
 return ex('Expressões equivalentes','Desenvolve e reduz a expressão.',statement,answer,[['Desenvolvem-se os dois quadrados.',`x^2+${2*a}x+${a*a}-(x^2-${2*b}x+${b*b})-${2*k}x`],['Eliminam-se os parênteses e reduzem-se os termos semelhantes.',answer]],{year:9,level,family:'equivalencia-diferenca-dois-quadrados',wrong:[`${2*k}x+${answer}`,String(a*a+b*b),`${2*k}x`],rule:'Na subtração de um quadrado, todos os sinais do polinómio desenvolvido mudam.',helps:helps('Desenvolve os dois quadrados separadamente.',`(x+3)^2-(x-2)^2-10x=5.`,'Tem atenção ao sinal menos antes do segundo quadrado.')});
}
function equivalent9Distributive(level){
 const a=ri(2,5),b=ri(2,7),c=ri(1,4),k=ri(2,5),d=ri(1,4),x2=a*k;
 const statement=`${x2}x(x+${b})-${k}x(${a}x-${c})+${d}(x-${b})`;
 const coef=x2*b+k*c+d,constant=-d*b;
 const answer=`${coef}x-${d*b}`;
 return ex('Expressões equivalentes','Aplica a propriedade distributiva e reduz.',statement,answer,[['Aplicam-se as propriedades distributivas.',`${x2}x^2+${x2*b}x-${x2}x^2+${k*c}x+${d}x-${d*b}`],['Reduzem-se os termos semelhantes.',answer]],{year:9,level,family:'equivalencia-dupla-distributiva',wrong:[`${x2}x^2+${coef}x-${d*b}`,`${coef}x+${d*b}`,`${coef-k*c}x-${d*b}`],rule:'É necessário aplicar a distributiva antes de reduzir os termos semelhantes.',helps:helps('Desenvolve os três produtos, sem omitir sinais.',`6x(x+3)-3x(2x-1)+2(x-3)=23x-6.`,'Os termos de grau dois anulam-se.')});
}
function equivalent9MixedVariety(level){
 const pool=level===3?[equivalent9, equivalent9, equivalent9Product,equivalent9TwoSquares,equivalent9Distributive]:[equivalent9,equivalent9,equivalent9Product,equivalent9TwoSquares,equivalent9Distributive];
 return pick(pool)(level);
}

// V8: famílias adicionais, diferenciação estrutural e rigor das representações.
function value7Advanced(level){
 const a=ri(2,5),b=ri(1,6),c=ri(1,5),x=level===3?nz(-4,4):ri(1,5);
 const statement=level===3?`P(x)=${a}(x-${b})+${c}x,\\quad x=${x}`:`P(x)=${a}x+${b},\\quad x=${x}`;
 const result=level===3?a*(x-b)+c*x:a*x+b;
 const first=level===3?`${a}(${wrap(String(x))}-${b})+${c}\\times${wrap(String(x))}`:`${a}\\times${wrap(String(x))}+${b}`;
 return ex('Valor numérico','Calcula o valor numérico da expressão.',statement,String(result),[['Substitui-se a variável pelo valor indicado.',first],['Efetuam-se as operações pela ordem correta.',String(result)]],{year:7,level,family:level===3?'valor-numerico-parenteses':'valor-numerico-linear',numeric:result,wrong:[String(result+a),String(-result),String(result-b)]});
}
function reduce7Advanced(level){
 if(level===1)return reduce7(level);
 const a=nz(-6,6),b=nz(-5,5),c=nz(-6,6),d=nz(-5,5),k=nz(-7,7);
 const result=poly([k,a+b+c+d]);
 const statement=level===3?`${a}x${sg(k)}${sg(b)}x${sg(c)}x${sg(d)}x`:`${a}x${sg(k)}${sg(b)}x${sg(c)}x`;
 const answer=level===3?result:poly([k,a+b+c]);
 return ex('Redução','Reduz a expressão.',statement,answer,[['Identificam-se os termos semelhantes.',level===3?`(${a}${sg(b)}${sg(c)}${sg(d)})x${sg(k)}`:`(${a}${sg(b)}${sg(c)})x${sg(k)}`],['Somam-se os coeficientes.',answer]],{year:7,level,family:level===3?'reducao-cinco-termos':'reducao-quatro-termos',wrong:[poly([k,-a-b-c-d]),poly([-k,a+b+c+d])]});
}
function distributive7Advanced(level){
 if(level===1)return distributive7(level);
 const a=ri(2,6),b=ri(1,5),c=ri(2,6),d=ri(1,6),e=ri(1,5);
 let statement,answer,first,family;
 if(level===3){statement=`${a}(${b}x-${c})+${d}(${e}x+${b})-${c}x`;answer=poly([-a*c+d*b,a*b+d*e-c]);first=`${a*b}x-${a*c}+${d*e}x+${d*b}-${c}x`;family='distributiva-duas-expressoes'}
 else{statement=`${a}(${b}x-${c})+${d}x-${e}`;answer=poly([-a*c-e,a*b+d]);first=`${a*b}x-${a*c}+${d}x-${e}`;family='distributiva-com-reducao'}
 return ex('Propriedade distributiva','Desenvolve e reduz a expressão.',statement,answer,[['Aplica-se a distributiva, respeitando os sinais.',first],['Reduzem-se os termos semelhantes.',answer]],{year:7,level,family,wrong:[poly([a*c+d*b,a*b+d*e-c]),poly([-a*c-d*b,a*b+d*e-c])]});
}
function proof8Variety(level){
 const kinds=level===1?['even','odd','consecutive','difference-odd']:level===2?['difference-odd','sum-three','consecutive','even-times','odd']:['sum-three','difference-odd','even-times','odd-square','consecutive-product'];
 const kind=pick(kinds);if(['even','odd','consecutive'].includes(kind))return proof8(level);
 const variants={
 'difference-odd':['Mostra que a diferença entre dois números ímpares é par.',`(2a+1)-(2b+1)=2(a-b)`,`2a+1\\text{ e }2b+1`],
 'sum-three':['Mostra que a soma de três números inteiros consecutivos é múltipla de 3.',`n+(n+1)+(n+2)=3(n+1)`,`n,\\ n+1,\\ n+2`],
 'even-times':['Mostra que o produto de um número par por qualquer número inteiro é par.',`(2a)b=2(ab)`,`2a\\text{ e }b`],
 'odd-square':['Mostra que o quadrado de um número ímpar é ímpar.',`(2n+1)^2=2(2n^2+2n)+1`,`2n+1`],
 'consecutive-product':['Mostra que o produto de dois números inteiros consecutivos é par.',`n(n+1)=2k\\text{ para algum inteiro }k`,`n\\text{ e }n+1`]
 };
 const [statement,answer,representation]=variants[kind];
 const steps=kind==='consecutive-product'?[['Entre dois inteiros consecutivos, um é par.',`n\\text{ ou }n+1\\text{ é par}`],['O produto tem um fator par e, portanto, é par.',answer]]:[['Representam-se os números por expressões algébricas.',representation],['Desenvolve-se e coloca-se o fator adequado em evidência.',answer]];
 return ex('Demonstrações','Representa algebricamente e justifica.',statement,answer,steps,{year:8,level,family:'demonstracao-'+kind,isText:true,wrong:[]});
}
function monomial8Advanced(level){
 if(level===1)return monomial8(level);
 const a=nz(-8,8),b=ri(1,4),c=ri(1,4),d=level===3?ri(1,3):0;
 const statement=`${coef(a)}^{${b}}y^{${c}}${d?`z^{${d}}`:''}`,degree=b+c+d;
 const kind=pick(['degree','coefficient','opposite']);
 if(kind==='degree')return ex('Monómios','Determina o grau do monómio.',statement,String(degree),[['Somam-se os expoentes de todas as variáveis.',`${b}+${c}${d?`+${d}`:''}=${degree}`]],{year:8,level,family:'monomio-grau-multivariavel',numeric:degree,wrong:[String(b),String(c),String(Math.abs(a))]});
 if(kind==='coefficient')return ex('Monómios','Indica o coeficiente do monómio.',statement,String(a),[['O coeficiente é o fator numérico.',String(a)]],{year:8,level,family:'monomio-coeficiente-multivariavel',numeric:a,wrong:[String(-a),String(degree)]});
 const answer=`${coef(-a)}^{${b}}y^{${c}}${d?`z^{${d}}`:''}`;
 return ex('Monómios','Escreve o monómio simétrico.',statement,answer,[['Troca-se apenas o sinal do coeficiente.',answer]],{year:8,level,family:'monomio-simetrico-multivariavel',wrong:[statement]});
}
function multiply8Advanced(level){
 if(level===1)return multiply8Mixed(level);
 const a=nz(-5,5),b=nz(-4,4),c=nz(-4,4),d=nz(-4,4);
 const statement=level===3?`(${a}x+${b}y)(${c}x+${d}y)`:`(${a}x+${b})(${c}x+${d})`;
 const answer=level===3?`${a*c}x^2${sg(a*d+b*c)}xy${sg(b*d)}y^2`:poly([b*d,a*d+b*c,a*c]);
 const expansion=level===3?`${a*c}x^2${sg(a*d)}xy${sg(b*c)}xy${sg(b*d)}y^2`:`${a*c}x^2${sg(a*d)}x${sg(b*c)}x${sg(b*d)}`;
 return ex('Multiplicação','Desenvolve e reduz.',statement,answer,[['Multiplicam-se todos os termos do primeiro fator pelos do segundo.',expansion],['Reduzem-se os termos semelhantes.',answer]],{year:8,level,family:level===3?'produto-dois-binomios-duas-variaveis':'produto-dois-binomios',wrong:[]});
}
function problem8Advanced(level){
 if(level<3)return problem8Variety(level);
 const a=ri(2,5),b=ri(1,5),c=ri(2,5),d=ri(1,5);
 const outer=mul([a,1],[b,1]),inner=mul([c,1],[d,1]);
 const answer=poly(sub(outer,inner));
 const visual=svg(`<rect x="70" y="42" width="420" height="204" fill="#dce9ff" stroke="#315ee7" stroke-width="3"/><rect x="130" y="82" width="300" height="124" fill="white" stroke="#315ee7" stroke-width="3"/><text x="280" y="273" text-anchor="middle" font-size="17">exterior: (x+${a}) por (x+${b})</text><text x="280" y="150" text-anchor="middle" font-size="16">interior: (x+${c}) por (x+${d})</text>`,'Moldura com dimensões algébricas');
 // As dimensões exteriores devem ser maiores para x>=0; garantir os parâmetros.
 if(a<=c||b<=d)return problem8Variety(level);
 return ex('Problemas','Determina e reduz a expressão da área da região colorida.',visual,answer,[['Calculam-se as duas áreas.',`(x+${a})(x+${b})-(x+${c})(x+${d})`],['Desenvolvem-se os produtos e reduzem-se os termos semelhantes.',answer]],{year:8,level,family:'problema-moldura-diferenca-produtos',visualHtml:visual,wrong:[]});
}
function problem7Safe(level){const r=problem7Variety(level);if(r.family!=='problema-lados-partilhados')return r;const svgText=r.visualHtml;const n=(svgText.match(/<rect /g)||[]).length;const count=Math.max(3,Math.min(7,n));const side=58,start=40,width=side*count;const graphic=svg(`<g fill="#dce9ff" stroke="#315ee7" stroke-width="2.5">${Array.from({length:count},(_,i)=>`<rect x="${start+i*side}" y="90" width="${side}" height="${side}"/>`).join('')}</g><text x="280" y="195" text-anchor="middle" font-size="18">lado de cada quadrado: x</text>`,'Fila de quadrados iguais unidos lado a lado');r.visualHtml=graphic;r.statement=graphic;return r}


// V9 — novas famílias genuínas; dificuldade definida pela estrutura, não só pelos coeficientes.
const V9={
 number:n=>n<0?`(${n})`:String(n),
 signed:(n,v='x')=>n===1?v:n===-1?`-${v}`:`${n}${v}`,
 make:(topic,prompt,statement,answer,steps,year,level,family,other={})=>ex(topic,prompt,statement,String(answer),steps,{year,level,family,...other}),
};
function v9value7(l){
 const kind=pick(l===1?['linear','constant','parenthesis']:l===2?['linear','parenthesis','two-values','difference']:['parenthesis','two-values','difference','nested']);
 const a=ri(2,6),b=ri(1,7),c=ri(1,5),x=ri(1,5),z=x+ri(1,3);
 let f,answer,steps,prompt='Calcula o valor numérico da expressão.',statement;
 if(kind==='constant'){f=`${a}x+${b}`;answer=a*x+b;steps=[['Substitui-se x pelo valor indicado.',`${a}\\times${V9.number(x)}+${b}`]]}
 else if(kind==='linear'){f=`${a}x-${b}`;answer=a*x-b;steps=[['Substitui-se x pelo valor indicado.',`${a}\\times${V9.number(x)}-${b}`]]}
 else if(kind==='parenthesis'){f=`${a}(x+${b})`;answer=a*(x+b);steps=[['Calcula-se primeiro o valor do parêntesis.',`${a}(${V9.number(x)}+${b})`]]}
 else if(kind==='difference'){f=`${a}(x-${b})+${c}x`;answer=a*(x-b)+c*x;steps=[['Substitui-se e aplica-se a distributiva.',`${a}(${V9.number(x)}-${b})+${c}\\times${V9.number(x)}`]]}
 else if(kind==='nested'){f=`${a}(x-${b})+${c}(x+${b})`;answer=a*(x-b)+c*(x+b);steps=[['Substitui-se em cada parêntesis.',`${a}(${V9.number(x)}-${b})+${c}(${V9.number(x)}+${b})`]]}
 else{f=`${a}(x+${b})`;answer=a*(x+b)-a*(z+b);prompt='Calcula a diferença entre os valores da expressão para os dois valores indicados.';statement=`P(x)=${f},\\quad x=${x}\\text{ e }x=${z}`;steps=[['Calculam-se separadamente os dois valores.',`P(${x})=${a}(${V9.number(x)}+${b}),\\quad P(${z})=${a}(${z}+${b})`]]}
 statement??=`P(x)=${f},\\quad x=${x}`;
 return V9.make('Valor numérico',prompt,statement,answer,[...steps,['Efetuam-se as operações e reduz-se.',String(answer)]],7,l,'v9-valor-'+kind,{numeric:answer,isText:false,wrong:[String(-answer),String(answer+1),String(answer-1)]});
}
function v9reduce7(l){
 const kind=pick(l===1?['terms','terms','ordered']:l===2?['terms','ordered','two-variables']:['two-variables','parenthesis','three-groups','ordered']);
 const a=ri(2,6),b=ri(1,5),c=ri(2,6),d=ri(1,5);
 let statement,answer;
 if(kind==='terms'){statement=`${a}x+${b}-${c}x+${d}`;answer=poly([b+d,a-c])}
 if(kind==='ordered'){statement=`${a}x-${b}+${c}-${d}x+${b}x`;answer=poly([c-b,a-d+b])}
 if(kind==='two-variables'){statement=`${a}x+${b}y-${c}x+${d}y`;answer=(a===c?'':V9.signed(a-c))+(a===c?`${b+d}y`:`+${b+d}y`)}
 if(kind==='parenthesis'){statement=`${a}(x+${b})+${c}x-${d}`;answer=poly([a*b-d,a+c])}
 if(kind==='three-groups'){statement=`${a}(x-${b})+${c}(x+${d})-${b}x`;answer=poly([-a*b+c*d,a+c-b])}
 return V9.make('Redução','Reduz a expressão.',statement,answer,[['Agrupam-se os termos semelhantes, depois de eliminar os parênteses, se existirem.',statement],['Somam-se os coeficientes da mesma parte literal.',answer]],7,l,'v9-reducao-'+kind,{wrong:[]});
}
function v9distributive7(l){
 const kind=pick(l===1?['single','with-constant']:l===2?['with-constant','with-x','two-parentheses']:['two-parentheses','three-parts','opposite-signs','with-x']);
 const a=ri(2,6),b=ri(1,5),c=ri(2,5),d=ri(1,6),e=ri(1,5);
 let statement,result;
 if(kind==='single'){statement=`${a}(x+${b})`;result=[a*b,a]}
 if(kind==='with-constant'){statement=`${a}(x-${b})+${d}`;result=[-a*b+d,a]}
 if(kind==='with-x'){statement=`${a}(${b}x-${c})+${d}x-${e}`;result=[-a*c-e,a*b+d]}
 if(kind==='two-parentheses'){statement=`${a}(x-${b})+${c}(x+${d})`;result=[-a*b+c*d,a+c]}
 if(kind==='three-parts'){statement=`${a}(${b}x-${c})+${d}(x+${e})-${b}x`;result=[-a*c+d*e,a*b+d-b]}
 if(kind==='opposite-signs'){statement=`${a}(${b}x-${c})+${d}(${e}-${b}x)`;result=[-a*c+d*e,a*b-d*b]}
 const answer=poly(result);
 return V9.make('Propriedade distributiva','Desenvolve e reduz a expressão.',statement,answer,[['Aplica-se a propriedade distributiva a todos os parênteses.',statement],['Reduzem-se os termos semelhantes.',answer]],7,l,'v9-distributiva-'+kind,{wrong:[]});
}
function v9equivalent7(l){
 if(l===1)return equivalent7(l);
 const kind=pick(l===2?['compare','missing','double']:['compare','missing','double','two-routes']);
 const a=ri(2,5),b=ri(1,5),c=ri(1,5),d=ri(1,5);
 let statement,answer,prompt='Desenvolve e reduz a expressão.';
 if(kind==='compare'){statement=`${a}(x+${b})+${c}x-${a*b}`;answer=`${a+c}x`;prompt='Simplifica a expressão e indica uma expressão equivalente.'}
 if(kind==='missing'){statement=`${a}(x+${b})+\\square=${a+c}x+${a*b+d}`;answer=`${c}x+${d}`;prompt='Determina a expressão que deve substituir o quadrado.'}
 if(kind==='double'){statement=`${a}(x+${b})+${c}(x-${d})`;answer=poly([a*b-c*d,a+c])}
 if(kind==='two-routes'){statement=`${a}(x+${b})+${c}(x+${d})-${b}x`;answer=poly([a*b+c*d,a+c-b]);prompt='Reduz a expressão por dois processos diferentes.'}
 return V9.make('Expressões equivalentes',prompt,statement,answer,[['Eliminam-se os parênteses e identificam-se os termos semelhantes.',statement],['Obtém-se a expressão reduzida.',answer]],7,l,'v9-equivalencia-'+kind,{wrong:[]});
}
function v9monomial8(l){
 const kind=pick(l===1?['degree','coefficient','opposite']:['degree','coefficient','opposite','product','quotient']);
 const a=nz(-7,7),b=nz(-5,5),p=ri(1,l===3?4:2),q=l===1?0:ri(1,3),r=l===3?ri(1,2):0;
 const variable=`x${p===1?'':`^{${p}}`}${q?`y${q===1?'':`^{${q}}`}`:''}${r?`z${r===1?'':`^{${r}}`}`:''}`;
 const statement=V9.signed(a,variable),degree=p+q+r;
 if(kind==='degree')return V9.make('Monómios','Determina o grau do monómio.',statement,degree,[['Somam-se os expoentes das variáveis.',`${p}${q?'+'+q:''}${r?'+'+r:''}=${degree}`]],8,l,'v9-monomio-grau',{numeric:degree,wrong:[String(p),String(q),String(Math.abs(a))]});
 if(kind==='coefficient')return V9.make('Monómios','Indica o coeficiente do monómio.',statement,a,[['Identifica-se o fator numérico.',String(a)]],8,l,'v9-monomio-coeficiente',{numeric:a,wrong:[String(-a),String(degree)]});
 if(kind==='opposite')return V9.make('Monómios','Escreve o monómio simétrico.',statement,V9.signed(-a,variable),[['Mantém-se a parte literal e troca-se o sinal do coeficiente.',V9.signed(-a,variable)]],8,l,'v9-monomio-simetrico');
 const s=`${V9.signed(a,variable)}\\cdot ${V9.signed(b,'x')}`,ans=V9.signed(a*b,`x^{${p+1}}${q?`y${q===1?'':`^{${q}}`}`:''}${r?`z${r===1?'':`^{${r}}`}`:''}`);
 if(kind==='product')return V9.make('Monómios','Multiplica os monómios e simplifica.',s,ans,[['Multiplicam-se os coeficientes e somam-se os expoentes das mesmas variáveis.',ans]],8,l,'v9-monomio-produto');
 const den=nz(2,5),num=a*den,statement2=`\\frac{${V9.signed(num,`x^{${p+1}}${q?`y${q===1?'':`^{${q}}`}`:''}`)}}{${den}x}`;
 return V9.make('Monómios','Simplifica o quociente de monómios.',statement2,V9.signed(a,`x${p===1?'':`^{${p}}`}${q?`y${q===1?'':`^{${q}}`}`:''}`),[['Dividem-se os coeficientes e subtraem-se os expoentes das variáveis iguais.',V9.signed(a,`x${p===1?'':`^{${p}}`}${q?`y${q===1?'':`^{${q}}`}`:''}`)]],8,l,'v9-monomio-quociente');
}
function v9proof8(l){
 const kinds=l===1?['even-sum','odd-sum','consecutive-sum','odd-difference']:l===2?['odd-difference','consecutive-sum','even-product','three-consecutive','odd-sum']:['three-consecutive','consecutive-product','odd-square','even-product','odd-difference'];
 const kind=pick(kinds);
 const data={
 'even-sum':['Mostra que a soma de dois números pares é par.',`2a+2b=2(a+b)`],
 'odd-sum':['Mostra que a soma de dois números ímpares é par.',`(2a+1)+(2b+1)=2(a+b+1)`],
 'consecutive-sum':['Mostra que a soma de dois números inteiros consecutivos é ímpar.',`n+(n+1)=2n+1`],
 'odd-difference':['Mostra que a diferença entre dois números ímpares é par.',`(2a+1)-(2b+1)=2(a-b)`],
 'even-product':['Mostra que o produto de um número par por um inteiro é par.',`(2a)b=2(ab)`],
 'three-consecutive':['Mostra que a soma de três números inteiros consecutivos é múltipla de 3.',`n+(n+1)+(n+2)=3(n+1)`],
 'odd-square':['Mostra que o quadrado de um número ímpar é ímpar.',`(2n+1)^2=2(2n^2+2n)+1`],
 'consecutive-product':['Mostra que o produto de dois números inteiros consecutivos é par.',`n(n+1)=2k\\text{, para algum inteiro }k`]
 };
 const [statement,answer]=data[kind];
 const steps=kind==='consecutive-product'?[['De dois inteiros consecutivos, um é par.',`n\\text{ ou }n+1\\text{ é par}`],['Logo, o produto tem um fator 2.',answer]]:[['Representam-se genericamente os inteiros envolvidos.',kind==='three-consecutive'?`n,\\ n+1,\\ n+2`:`2a,\\ 2b,\\ 2n+1\\text{ (conforme o caso)}`],['Reduz-se e interpreta-se a forma final.',answer]];
 return V9.make('Demonstrações','Representa algebricamente e justifica.',statement,answer,steps,8,l,'v9-demonstracao-'+kind,{isText:true});
}
function v9multiplication8(l){
 if(l===1)return multiply8(l);
 const kind=pick(l===2?['binomial','mono','difference']:['two-variables','binomial','difference','three-terms']);
 const a=ri(2,5),b=ri(1,5),c=ri(2,5),d=ri(1,5);
 let statement,answer;
 if(kind==='mono'){statement=`${a}x(${b}x-${c})`;answer=poly([0,-a*c,a*b])}
 if(kind==='binomial'){statement=`(${a}x+${b})(${c}x-${d})`;answer=poly([-b*d,b*c-a*d,a*c])}
 if(kind==='difference'){statement=`(${a}x-${b})(${c}x+${d})`;answer=poly([-b*d,a*d-b*c,a*c])}
 if(kind==='two-variables'){statement=`(${a}x+${b}y)(${c}x-${d}y)`;answer=`${a*c}x^2${sg(b*c-a*d)}xy-${b*d}y^2`;if(b*c===a*d)answer=`${a*c}x^2-${b*d}y^2`}
 if(kind==='three-terms'){statement=`(${a}x+${b})(${c}x^2+${d}x-${b})`;answer=poly([-b*b,b*d-a*b,a*d+b*c,a*c])}
 return V9.make('Multiplicação','Desenvolve e reduz.',statement,answer,[['Aplica-se a propriedade distributiva, multiplicando cada termo pelos restantes.',statement],['Reduzem-se os termos do mesmo grau.',answer]],8,l,'v9-multiplicacao-'+kind);
}
function v9problem8(l){
 if(l===1)return problem8Variety(l);
 const kind=pick(l===2?['area','change','frame']:['frame','change','difference','area']);
 const a=ri(2,6),b=ri(1,5),c=ri(1,4);
 if(kind==='change'){const answer=poly([a*c,c]);return V9.make('Problemas',`A largura de um retângulo mede ${c} unidades e o comprimento mede x+${a}. Se a largura aumentar uma unidade, determina a expressão reduzida do aumento da área.`, '',poly([a,1]),[['A área aumenta uma faixa de largura 1.',`1(x+${a})`],['Reduz-se a expressão.',poly([a,1])]],8,l,'v9-problema-aumento-area',{isText:true})}
 if(kind==='difference'){const answer=poly([a*b-b*c,a-c]);return V9.make('Problemas','Dois retângulos têm a mesma largura, x+'+b+', e comprimentos x+'+a+' e x+'+c+'. Determina a diferença entre as suas áreas.','',answer,[['Subtraem-se as áreas.',`(x+${b})(x+${a})-(x+${b})(x+${c})`],['Coloca-se o fator comum em evidência e reduz-se.',answer]],8,l,'v9-problema-diferenca-areas',{isText:true})}
 return problem8Variety(l);
}


// V10 — famílias adicionais, mantendo os geradores e as resoluções existentes.
function v10challenge7(l){
 // 7.º ano: apenas fatores positivos imediatamente antes dos parênteses.
 const a=ri(2,6),b=ri(1,5),c=ri(2,5),d=ri(1,5),e=ri(1,4);
 const kind=pick(['dois-grupos','tres-grupos','distributiva-dupla','comparar-caminhos']);
 let statement,answer,prompt='Desenvolve e reduz a expressão.';
 if(kind==='dois-grupos'){
  statement=`${a}(x+${b})+${c}(x-${d})+${e}x`;
  answer=poly([a*b-c*d,a+c+e]);
 }else if(kind==='tres-grupos'){
  statement=`${a}(x+${b})+${c}(x-${d})+${e}(x+${b})`;
  answer=poly([a*b-c*d+e*b,a+c+e]);
 }else if(kind==='distributiva-dupla'){
  statement=`${a}(${b}x-${c})+${d}(x-${e})+${c}x`;
  answer=poly([-a*c-d*e,a*b+d+c]);
 }else{
  statement=`${a}(x+${b})+${c}(x-${d})+${e}x-${b}`;
  answer=poly([a*b-c*d-b,a+c+e]);
  prompt='Simplifica a expressão por dois processos diferentes.';
 }
 return V9.make('Expressões e propriedades',prompt,statement,answer,[
  ['Aplica-se a distributiva usando apenas fatores positivos.',statement],
  ['Agrupam-se os termos semelhantes e reduz-se a expressão.',answer]
 ],7,l,'v11-7-'+kind);
}
function v10problems7(l){
 const kind=pick(l===3?['bilhetes','sequencia','perimetro','custo-com-desconto','original']:['bilhetes','sequencia','perimetro','original','original']);
 const a=ri(2,6),b=ri(1,5),c=ri(2,5);
 if(kind==='original')return problem7Safe(l);
 if(kind==='bilhetes'){
  const answer=poly([b*c,a*c]);
  return V9.make('Problemas','Escreve e reduz a expressão para a receita total.',`Um bilhete custa \\(${a}x+${b}\\) euros. Foram vendidos ${c} bilhetes.`,answer,[['Multiplica-se o preço de cada bilhete pelo número de bilhetes.',`${c}(${a}x+${b})`],['Aplica-se a distributiva.',answer]],7,l,'v10-7-problema-bilhetes',{isText:true});
 }
 if(kind==='sequencia'){
  return V9.make('Problemas','Determina uma expressão para o termo indicado.',`Uma sequência começa em \\(${a}\\) e aumenta \\(${b}\\) unidades de um termo para o seguinte. Determina uma expressão para o termo de ordem \\(n\\), contando a partir de 1.`,`${b}n${a-b===0?'':a-b<0?'-'+Math.abs(a-b):'+'+(a-b)}`,[['O termo de ordem n é o primeiro termo mais (n−1) vezes a razão.',`${a}+${b}(n-1)`],['Reduz-se a expressão do termo geral.',`${b}n${a-b===0?'':a-b<0?'-'+Math.abs(a-b):'+'+(a-b)}`]],7,l,'v10-7-problema-sequencia',{isText:true});
 }
 if(kind==='perimetro'){
  const answer=poly([2*b+2*c,2*a+2]);
  return V9.make('Problemas','Escreve uma expressão reduzida para o perímetro.',`Um retângulo tem lados \\(${a}x+${b}\\) e \\(x+${c}\\).`,answer,[['O perímetro é o dobro da soma dos comprimentos dos lados.',`2(${a}x+${b})+2(x+${c})`],['Aplica-se a distributiva e reduz-se.',answer]],7,l,'v10-7-problema-perimetro',{isText:true});
 }
 const answer=poly([a*b-c,a]);
 return V9.make('Problemas','Determina uma expressão reduzida para o preço final.',`Compram-se ${a} objetos a \\(x+${b}\\) euros cada. No total, aplica-se um desconto de ${c} euros.`,answer,[['Calcula-se o custo dos objetos e subtrai-se o desconto.',`${a}(x+${b})-${c}`],['Reduz-se a expressão.',answer]],7,l,'v10-7-problema-desconto',{isText:true});
}
function v10multiplication8(l){
 if(l!==3)return v9multiplication8(l);
 const kind=pick(['duplo-produto','produto-e-termos','produto-trinomio','original']);
 if(kind==='original')return v9multiplication8(l);
 const a=ri(2,4),b=ri(1,5),c=ri(2,4),d=ri(1,4),e=ri(1,4);
 let statement,coeff;
 if(kind==='duplo-produto'){
  statement=`(${a}x+${b})(${c}x-${d})+(${e}x-${b})(x+${d})`;
  coeff=[-b*d-b*d,b*c-a*d+e*d-b,a*c+e];
 }else if(kind==='produto-e-termos'){
  statement=`(${a}x-${b})(${c}x+${d})-${e}x(x-${b})`;
  coeff=[-b*d,a*d-b*c+e*b,a*c-e];
 }else{
  statement=`(${a}x+${b})(${c}x^2-${d}x+${e})`;
  coeff=[b*e,a*e-b*d,b*c-a*d,a*c];
 }
 const answer=poly(coeff);
 return V9.make('Multiplicação','Desenvolve e reduz a expressão.',statement,answer,[
 ['Efetuam-se os produtos aplicando a propriedade distributiva.',statement],
 ['Agrupam-se os termos semelhantes e escreve-se o polinómio reduzido.',answer]
 ],8,l,'v10-8-multiplicacao-'+kind);
}
function v10proof8(l){
 if(l!==3)return v9proof8(l);
 const kind=pick(['tres-impares','consecutivos-quadrados','pares-produto','original']);
 if(kind==='original')return v9proof8(l);
 const data={
 'tres-impares':['Mostra que a soma de três números ímpares é ímpar.',`(2a+1)+(2b+1)+(2c+1)=2(a+b+c+1)+1`],
 'consecutivos-quadrados':['Mostra que a diferença entre os quadrados de dois inteiros consecutivos é ímpar.',`(n+1)^2-n^2=2n+1`],
 'pares-produto':['Mostra que o produto de dois números pares é múltiplo de 4.',`(2a)(2b)=4ab`]
 };
 const [statement,answer]=data[kind];
 return V9.make('Demonstrações','Representa algebricamente e justifica.',statement,answer,[
 ['Representam-se os inteiros com variáveis inteiras e desenvolve-se a expressão.',answer],
 ['A forma final demonstra a propriedade pretendida.',answer]
 ],8,l,'v10-8-demonstracao-'+kind,{isText:true});
}

const maps={7:{linguagem:language7,valor:v9value7,reducao:(l)=>l===3&&Math.random()<0.65?v10challenge7(l):v9reduce7(l),distributiva:(l)=>l===3&&Math.random()<0.55?v10challenge7(l):v9distributive7(l),equivalencia:(l)=>l===3&&Math.random()<0.55?v10challenge7(l):v9equivalent7(l),problemas:v10problems7},8:{monomios:v9monomial8,adicao:polyAdd8Mixed,multiplicacao:v10multiplication8,escondidas:hidden8Mixed,demonstracoes:v10proof8,problemas:(l)=>{let r;for(let i=0;i<40;i++){r=v9problem8(l);if(!/demonstr|justifica|mostra que/i.test([r.topic,r.prompt,r.statement].join(' ')))return r}return r}},9:{desenvolver:develop9Mixed,identificar:identify9Mixed,fatorizar:factorize9Mixed,equivalencia:equivalent9MixedVariety}};
const categoryLabels={7:{misto:'Treino misto',linguagem:'Linguagem algébrica',valor:'Valor numérico',reducao:'Redução de termos semelhantes',distributiva:'Propriedade distributiva',equivalencia:'Expressões equivalentes',problemas:'Problemas e figuras'},8:{misto:'Treino misto',monomios:'Monómios',adicao:'Adição e subtração',multiplicacao:'Multiplicação',escondidas:'Expressões escondidas',demonstracoes:'Demonstrações simples',problemas:'Problemas e figuras'},9:{misto:'Treino misto',desenvolver:'Desenvolver e reduzir',identificar:'Completar e reconhecer',fatorizar:'Fatorizar',equivalencia:'Seleção e análise de erros'}};
const forbiddenZero=s=>/(?:\+|-)0(?![.,\d])|0x/.test(String(s||''));
function generate(year,level,category='misto'){const m=maps[year],keys=Object.keys(m),key=category==='misto'?pick(keys):category,fn=m[key]||m[keys[0]];let r,guard=0;do{r=fn(level);guard++}while(guard<200&&([r.statement,r.answerTex,...(r.wrong||[])].some(forbiddenZero)||(year===7&&/(?:^|[^\w])-(?:\s*\d+)?\s*\(/.test(String(r.statement)))));r.category=key;r.categoryLabel=categoryLabels[year][key];return r}
window.MathLabExpressions={generate,maps,categoryLabels,poly,add,sub,mul,val,shuffle};
})();
