/* MathLab 7–9 · Resumo · Funções (7.º ano) · V1
   Requer MathLab_resumo_V1.js. Os «Outros exemplos» vêm do próprio motor da página (generateOne, visual…). */
(function(){'use strict';
const T=String.raw,RS=window.MathLabResumo,H=RS.h,S=RS.svg;
/* exemplo gerado pelo motor da página: sorteia um tipo de questão da lista */
const pol=x=>typeof polishMathSpacing==='function'?polishMathSpacing(x):x;
function fnEx(kinds,lv){
 const old=level;level=lv||(1+Math.floor(Math.random()*2));
 try{const k=kinds[Math.floor(Math.random()*kinds.length)],it=generateOne(k),fig=visual(it,true);
  const ans=it.answerType==='affine'?math(it.expressionText):it.answerType==='expression'?math((it.fn||'f')+'(x)='+linearText(it.answer)):typeof it.answer==='number'?exactMath(it.answer):it.answer;
  const opts=it.choices&&it.choices.length?`<div>${it.choices.map((c,i)=>'<span style="margin-right:.9rem">'+String.fromCharCode(65+i)+') '+c+'</span>').join('')}</div>`:'';
  return `<div>${it.prompt}</div>${fig}${opts}<ol>${it.steps.map(s=>'<li>'+pol(formatSolutionStep(s))+'</li>').join('')}</ol><div class="mlr-ans">Resposta: ${ans}</div>`}
 finally{level=old}}
const dy=(kinds,lv)=>()=>fnEx(kinds,lv);
const dFunc=S.arrows({id:1,A:['1','2','3'],B:['4','6','8'],pairs:[[0,0],[1,1],[2,1]],alt:'Diagrama de uma função'});
const dNot=S.arrows({id:2,A:['1','2','3'],B:['4','6','8'],pairs:[[0,0],[0,1],[1,1],[2,2]],bad:[[0,0],[0,1]],alt:'Diagrama que não é uma função'});
const dDom=S.arrows({id:3,A:['1','2','3'],B:['4','6','8','10'],pairs:[[0,0],[1,1],[2,1]],alt:'Domínio e conjunto de chegada'});
const dRep=S.arrows({id:4,A:['1','2','3'],B:['2','4','6'],pairs:[[0,0],[1,1],[2,2]],alt:'Diagrama de f(x)=2x'});
const pRep=S.plot({w:210,h:190,xr:[0,4],yr:[0,7],alt:'Gráfico de pontos de f(x)=2x',pts:[{x:1,y:2,label:'(1;2)'},{x:2,y:4,label:'(2;4)'},{x:3,y:6,label:'(3;6)',dx:-8,dy:14}]});
const pLer=S.plot({w:250,h:190,xr:[0,7],yr:[0,5],alt:'Gráfico da distância de uma pessoa a casa em função do tempo',lines:[{f:x=>2*x,dom:[0,2],c:'#315ee7'},{f:()=>4,dom:[2,4],c:'#315ee7'},{f:x=>4-2*(x-4),dom:[4,6],c:'#315ee7'}],pts:[{x:2,y:4},{x:4,y:4},{x:6,y:0}]});
const pPD=S.plot({w:230,h:200,xr:[-1,4],yr:[-2,7],alt:'Gráficos de proporcionalidade direta',lines:[{f:x=>2*x,c:'#315ee7',label:'y=2x',at:.8,dx:-14,dy:-6},{f:x=>x/2,c:'#2b8a3e',label:'y=x/2',at:.9,dy:14,dx:-10}],pts:[{x:0,y:0}]});
const pNao=S.plot({w:230,h:200,xr:[-1,4],yr:[-2,7],alt:'Gráfico de y=2x+1, que não passa na origem',lines:[{f:x=>2*x+1,c:'#d9480f',label:'y=2x+1',at:.75,dx:-26,dy:-4}],pts:[{x:0,y:1}]});
const two=(a,b,c)=>`<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">${a}${b}</div>${c?`<div class="cap" style="font-size:.84rem;color:#59697f;text-align:center">${c}</div>`:''}`;

const cards=[
{id:'funcao',ic:'🔗',t:'O que é uma função?',short:'O que é uma função',
 key:T`Uma <b>função</b> \(f\) de \(A\) em \(B\) é uma correspondência em que <b>cada elemento de \(A\) (objeto) corresponde a um e um só elemento de \(B\) (imagem)</b>.`,
 formula:H.formula(T`\(f:A\to B\qquad x\mapsto f(x)\)`),
 fig:H.fig(two(dFunc,dNot),'À esquerda: é função (2 e 3 têm a mesma imagem, e pode ser). À direita: não é função (o objeto 1 tem duas imagens).'),
 ex:H.ex(T`No diagrama da esquerda, \(1\to4\), \(2\to6\) e \(3\to6\). É uma função?`,[T`Cada elemento de \(A\) tem exatamente uma seta a partir dele.`,T`Dois objetos (\(2\) e \(3\)) com a mesma imagem não é problema.`],'Sim, é uma função.'),
 warn:T`Dois objetos <b>podem</b> ter a mesma imagem. O que não pode acontecer é um objeto ter <b>duas</b> imagens (ou nenhuma).`,
 dyn:dy(['e_funcao','imagem_diagrama'])},
{id:'dominio',ic:'🗂️',t:'Domínio, conjunto de chegada e contradomínio',short:'Domínio e contradomínio',
 key:T`O <b>domínio</b> \(D_f\) é o conjunto dos objetos; o <b>conjunto de chegada</b> é \(B\); o <b>contradomínio</b> \(D'_f\) é o conjunto das imagens, isto é, só os elementos de \(B\) que são imagem de algum objeto.`,
 formula:H.formula(T`\(D'_f\subseteq B\)`),
 fig:H.fig(dDom,'Domínio \\(\\{1,2,3\\}\\) · conjunto de chegada \\(\\{4,6,8,10\\}\\) · contradomínio \\(\\{4,6\\}\\)'),
 ex:H.ex(T`Com \(f\) dada pelo diagrama (\(1\to4\), \(2\to6\), \(3\to6\)), indica \(D_f\), o conjunto de chegada e \(D'_f\).`,[T`\(D_f=\{1,2,3\}\) (os objetos)`,T`Conjunto de chegada: \(\{4,6,8,10\}\)`,T`\(D'_f=\{4,6\}\): \(8\) e \(10\) não são imagem de nenhum objeto`],''),
 warn:T`O contradomínio <u>não é</u> o conjunto de chegada: só inclui os valores que realmente são imagens.`,
 dyn:dy(['dominio','contradominio'])},
{id:'imagem',ic:'🎯',t:'Imagens e objetos',short:'Imagens e objetos',
 key:T`A <b>imagem</b> do objeto \(a\) é \(f(a)\): substitui \(x\) por \(a\). Para achar o <b>objeto</b> cuja imagem é \(b\), resolve a equação \(f(x)=b\).`,
 formula:H.formula(T`imagem de \(a\): \(f(a)\)\qquad objeto com imagem \(b\): \(f(x)=b\)`),
 ex:H.ex(T`Seja \(f(x)=3x-2\). Determina a imagem de \(4\) e o objeto cuja imagem é \(7\).`,[T`\(f(4)=3\times4-2=10\)`,T`\(3x-2=7\;\Leftrightarrow\;3x=9\;\Leftrightarrow\;x=3\)`],T`A imagem de \(4\) é \(10\); o objeto é \(3\).`),
 warn:T`\(f(4)=10\) quer dizer que \(4\) é o <b>objeto</b> e \(10\) é a <b>imagem</b>. Não os troques.`,
 dyn:dy(['imagem','objeto','expressao_imagem','expressao_objeto','imagem_diagrama'])},
{id:'repr',ic:'🔄',t:'Quatro maneiras de representar uma função',short:'Representações',
 key:T`A mesma função pode ser dada por <b>diagrama de setas</b>, <b>tabela</b>, <b>gráfico cartesiano</b> ou <b>expressão algébrica</b>. No gráfico, cada ponto é \((x;\,f(x))\): a <b>abcissa</b> é o objeto e a <b>ordenada</b> é a imagem.`,
 fig:H.table([[T`\(x\)`,'1','2','3'],[T`\(f(x)\)`,'2','4','6']])+H.fig(two(dRep,pRep),T`Expressão: \(f(x)=2x\) com \(D_f=\{1,2,3\}\)`),
 warn:T`No ponto \((3;6)\): \(3\) é a abcissa (objeto) e \(6\) é a ordenada (imagem).`,
 dyn:dy(['tabela','ponto','grafico','expr_tabela'])},
{id:'graficos',ic:'📈',t:'Ler e interpretar gráficos',short:'Ler gráficos',
 key:T`Primeiro identifica o que representam os eixos. Para uma <b>imagem</b>, parte do objeto no eixo horizontal e vai até ao gráfico; para um <b>objeto</b>, parte do valor no eixo vertical. Um troço horizontal significa que o valor <b>não muda</b>.`,
 fig:H.fig(pLer,T`\(x\): tempo (h) · \(y\): distância a casa (km)`),
 ex:H.ex(T`Pelo gráfico, o que aconteceu entre as \(2\) h e as \(4\) h? E a que horas regressou a casa?`,[T`Entre \(2\) h e \(4\) h o gráfico é horizontal: a distância é sempre \(4\) km.`,T`Regressou a casa quando a distância é \(0\), isto é, às \(6\) h.`],T`Esteve parado a \(4\) km de casa; regressou às \(6\) h.`),
 warn:T`Não confundas os eixos: o objeto lê-se no eixo horizontal e a imagem no eixo vertical.`,
 dyn:dy(['leitura_grafico','grafico_comparar','funcao_finita','grafico'])},
{id:'prop',ic:'⚖️',t:'Proporcionalidade direta',short:'Proporcionalidade direta',
 key:T`Duas grandezas são <b>diretamente proporcionais</b> se o quociente entre valores correspondentes é constante: \(\frac{y}{x}=k\). A função é \(f(x)=kx\) (\(k\neq0\)) e \(k\) é a <b>constante de proporcionalidade</b>. O gráfico é (parte de) uma <b>reta que passa na origem</b>.`,
 formula:H.formula(T`\(f(x)=kx\qquad k=\dfrac{f(x)}{x}\ (x\neq0)\)`),
 fig:H.fig(two(pPD,pNao),T`À esquerda: proporcionalidade direta. À direita: \(y=2x+1\) não é (não passa na origem).`),
 ex:H.ex(T`A tabela representa uma proporcionalidade direta? \(x:\ 2,\ 4,\ 6\) e \(y:\ 5,\ 10,\ 15\).`,[T`\(\frac{5}{2}=\frac{10}{4}=\frac{15}{6}=2{,}5\)`,T`Os quocientes são todos iguais: \(k=2{,}5\).`],T`Sim, \(f(x)=2{,}5x\).`),
 warn:T`Não basta «quando uma aumenta a outra também aumenta»: tem de haver quociente constante. Em \(f(x)=2x+1\), os quocientes \(\frac{3}{1},\frac{5}{2},\ldots\) são diferentes.`,
 dyn:dy(['proporcao','constante_tabela','ponto','expressao','expr_tabela','reconhecer_contexto'])},
{id:'problemas',ic:'🛒',t:'Problemas de proporcionalidade direta',short:'Problemas',
 key:T`<b>1.</b> Verifica que há proporcionalidade direta. <b>2.</b> Calcula a constante \(k=\frac{y}{x}\). <b>3.</b> Escreve \(f(x)=kx\). <b>4.</b> Calcula o que é pedido e responde com a unidade.`,
 ex:H.ex(T`Uma receita para \(4\) pessoas usa \(300\ \text{g}\) de farinha. Quantos gramas para \(10\) pessoas?`,[T`\(k=\dfrac{300}{4}=75\) g por pessoa`,T`\(f(x)=75x\)`,T`\(f(10)=75\times10=750\)`],T`Para \(10\) pessoas são precisos \(750\ \text{g}\).`),
 warn:T`Para comparar preços, calcula o preço <b>por unidade</b> (\(k\)) em cada caso: o menor \(k\) é o mais barato.`,
 dyn:dy(['contexto','comparar','semelhanca'])},
{id:'geom',ic:'📐',t:'Funções e geometria (aprofundamento)',short:'Funções e geometria',
 key:T`Se o ponto \(B(a;b)\) pertence ao gráfico de \(f(x)=kx\), então \(k=\frac{b}{a}\). Para a área de um triângulo retângulo usa \(\dfrac{\text{cateto}\times\text{cateto}}{2}\), lendo as medidas nas coordenadas.`,
 ex:H.ex(T`\(OAB\) é retângulo em \(A\), com \(A(0;3)\) e área \(\frac{9}{2}\). \(B\) pertence ao gráfico de \(f(x)=kx\). Determina \(k\).`,[T`\(OA=3\) e a área é \(\frac{OA\times AB}{2}=\frac{9}{2}\;\Rightarrow\;AB=3\)`,T`\(B=(3;3)\) e \(k=\dfrac{3}{3}=1\)`],T`\(k=1\)`),
 warn:T`Atenção a qual é a base e qual é a altura: num triângulo retângulo, os dois catetos fazem de base e altura.`,
 dyn:dy(['geometria','geom_duas','geom_base','geom_inverso'],3)}
];
/* cartão do exercício atual */
const MAP={e_funcao:'funcao',imagem_diagrama:'imagem',dominio:'dominio',contradominio:'dominio',imagem:'imagem',objeto:'imagem',expressao_imagem:'imagem',expressao_objeto:'imagem',tabela:'repr',ponto:'repr',grafico:'graficos',grafico_comparar:'graficos',funcao_finita:'graficos',leitura_grafico:'graficos',constante_tabela:'prop',proporcao:'prop',expressao:'prop',expr_tabela:'prop',reconhecer_contexto:'prop',contexto:'problemas',comparar:'problemas',semelhanca:'problemas',geometria:'geom',geom_duas:'geom',geom_base:'geom',geom_inverso:'geom'};
function topicOf(){try{return MAP[current.kind]||'funcao'}catch(e){return 'funcao'}}
RS.mount({title:'Funções',sub:'7.º ano · cartões de estudo',cards,topicOf,bar:'.tabs',theory:['#train .actions']});
})();
