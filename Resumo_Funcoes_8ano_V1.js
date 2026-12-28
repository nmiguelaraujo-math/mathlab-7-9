/* MathLab 7–9 · Resumo · Funções (8.º ano: constante, linear e afim) · V1
   Requer MathLab_resumo_V1.js. Os «Outros exemplos» vêm do próprio motor da página (generateOne, visual…). */
(function(){'use strict';
const T=String.raw,RS=window.MathLabResumo,H=RS.h,S=RS.svg;
const pol=x=>typeof polishMathSpacing==='function'?polishMathSpacing(x):x;
function fnEx(kinds,lv){
 const old=level;level=lv||(1+Math.floor(Math.random()*2));
 try{const k=kinds[Math.floor(Math.random()*kinds.length)],it=generateOne(k),fig=visual(it,true);
  const ans=it.answerType==='affine'?math(it.expressionText):it.answerType==='expression'?math((it.fn||(it.kind==='contexto'?'p':'f'))+'(x)='+linearText(it.answer)):typeof it.answer==='number'?exactMath(it.answer):it.answer;
  const pr=typeof polishMathSpacing==='function'?polishMathSpacing(it.prompt):it.prompt;
  const opts=it.choices&&it.choices.length?`<div>${it.choices.map((c,i)=>'<span style="margin-right:.9rem">'+String.fromCharCode(65+i)+') '+c+'</span>').join('')}</div>`:'';
  return `<div>${pr}</div>${fig}${opts}<ol>${it.steps.map(s=>'<li>'+pol(formatSolutionStep(s))+'</li>').join('')}</ol><div class="mlr-ans">Resposta: ${ans}</div>`}
 finally{level=old}}
const dy=(kinds,lv)=>()=>fnEx(kinds,lv);
const B='#315ee7',O='#d9480f',G='#2b8a3e';
const pCons=S.plot({w:210,h:180,xr:[-3,4],yr:[-1,5],alt:'Gráfico de f(x)=2: reta horizontal',lines:[{f:()=>2,c:G,label:'f(x)=2',at:.8,dy:-8}],pts:[{x:0,y:2,label:'(0;2)',dy:-9}]});
const pLin=S.plot({w:230,h:200,xr:[-3,3],yr:[-4,4],alt:'Gráficos de funções lineares',lines:[{f:x=>2*x,c:B,label:'y=2x',at:.78,dx:-18,dy:-4},{f:x=>x/2,c:G,label:'y=x/2',at:.9,dy:14,dx:-12},{f:x=>-x,c:O,label:'y=−x',at:.15,dx:20,dy:-6}],pts:[{x:0,y:0,label:''}]});
const pAfim=S.plot({w:240,h:210,xr:[-3,4],yr:[-3,5],alt:'Três retas: constante, linear e afim',lines:[{f:()=>2,c:G,label:'constante',at:.1,dy:-7,dx:16},{f:x=>x,c:B,label:'linear',at:.78,dx:-16,dy:14},{f:x=>-x+3,c:O,label:'afim',at:.12,dx:20,dy:-4}]});
const pDecl=S.plot({w:240,h:210,xr:[-2,4],yr:[-3,6],alt:'Reta de declive 2 e ordenada na origem −1',lines:[{f:x=>2*x-1,c:B,label:'y=2x−1',at:.84,dx:-26,dy:-4}],pts:[{x:0,y:-1,label:'(0;b)=(0;−1)',dx:8,dy:14},{x:1,y:1,label:'(1;1)',dx:8,dy:10},{x:2,y:3,label:'(2;3)'}]});
const pPar=S.plot({w:230,h:200,xr:[-3,4],yr:[-3,6],alt:'Retas paralelas e retas concorrentes',lines:[{f:x=>-2*x+4,c:B,label:'r',at:.2,dx:12,dy:-4},{f:x=>-2*x+1,c:O,label:'s',at:.22,dx:12,dy:-4,dash:'6 4'},{f:x=>x+1,c:G,label:'t',at:.9,dx:-8,dy:12}],pts:[{x:1,y:2,c:G,label:'P',dx:6,dy:-8}]});
const two=(a,b,c)=>`<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">${a}${b}</div>${c?`<div style="font-size:.84rem;color:#59697f;text-align:center">${c}</div>`:''}`;

const cards=[
{id:'recorda',ic:'↩️',t:'Recordar: função e proporcionalidade direta (7.º ano)',short:'Recordar o 7.º ano',
 key:T`Uma função faz corresponder a cada <b>objeto</b> uma só <b>imagem</b>. A proporcionalidade direta é \(f(x)=kx\), com gráfico numa reta que passa na origem. Se precisares, abre a página «Funções do 7.º ano».`,
 formula:H.formula(T`\(f(a)\) = imagem de \(a\)\qquad objeto com imagem \(b\): \(f(x)=b\)`),
 warn:T`Num ponto \((x;y)\) do gráfico, \(x\) é o objeto e \(y\) é a imagem.`},
{id:'cons',ic:'➖',t:'Função constante',short:'Função constante',
 key:T`\(f(x)=b\): <b>todos os objetos têm a mesma imagem</b>. O gráfico é uma <b>reta horizontal</b> (paralela ao eixo \(Ox\)) que passa em \((0;b)\).`,
 formula:H.formula(T`\(f(x)=b\)`),
 fig:H.fig(pCons,T`\(f(x)=2\): a imagem é sempre \(2\)`),
 ex:H.ex(T`A função \(f\) é constante e \(f(1)=4\). Determina \(f(4)\).`,[T`Numa função constante, todas as imagens são iguais.`,T`\(f(x)=4\) para qualquer \(x\).`],T`\(f(4)=4\)`),
 warn:T`Uma reta <b>vertical</b> (\(x=3\)) <u>não</u> é o gráfico de uma função: o objeto \(3\) teria infinitas imagens.`,
 dyn:dy(['const_identificar','const_valor','const_grafico','const_tabela','const_problema'])},
{id:'lin',ic:'↗️',t:'Função linear',short:'Função linear',
 key:T`\(f(x)=ax\) (\(a\neq0\)): é a função de proporcionalidade direta; \(a\) é a <b>constante de proporcionalidade</b>. O gráfico é uma reta que <b>passa na origem</b>. Se \(a>0\) a função é crescente; se \(a<0\) é decrescente.`,
 formula:H.formula(T`\(f(x)=ax\qquad a=\dfrac{f(x)}{x}\ (x\neq0)\)`),
 fig:H.fig(pLin,T`\(a=2\), \(a=\tfrac12\) (crescentes) e \(a=-1\) (decrescente)`),
 ex:H.ex(T`A função linear \(f\) verifica \(f(2)=6\). Escreve a expressão de \(f\).`,[T`\(f(x)=ax\) e \(f(2)=6\;\Rightarrow\;2a=6\)`,T`\(a=3\)`],T`\(f(x)=3x\)`),
 warn:T`\(f(x)=3x+1\) <u>não</u> é linear (nem de proporcionalidade direta): \(f(0)=1\neq0\).`,
 dyn:dy(['linear_identificar','linear_coeficiente','linear_expressao','linear_imagens','linear_grafico','linear_problema'])},
{id:'afim',ic:'📏',t:'Função afim',short:'Função afim',
 key:T`\(f(x)=ax+b\) com \(a,b\in\mathbb{R}\). O gráfico é uma <b>reta</b>. A função constante (\(a=0\)) e a função linear (\(b=0\)) são <b>casos particulares</b> da função afim.`,
 formula:H.formula(T`\(f(x)=ax+b\)`),
 fig:H.table([[T`constante`,T`\(f(x)=b\)`,'\\(a=0\\)','reta horizontal'],[T`linear`,T`\(f(x)=ax\)`,'\\(b=0\\)','reta pela origem'],[T`afim`,T`\(f(x)=ax+b\)`,T`\(a\neq0,\ b\neq0\)`,'reta qualquer não vertical']],['Tipo','Expressão','Condição','Gráfico'])+H.fig(pAfim),
 ex:H.ex(T`A função constante \(f(x)=5\) é um caso particular de função afim?`,[T`Função afim: \(f(x)=ax+b\).`,T`Com \(a=0\) e \(b=5\) obtém-se \(f(x)=5\).`],'Sim.'),
 warn:T`Não confundas «afim» com «linear»: toda a função linear é afim, mas nem toda a afim é linear.`,
 dyn:dy(['classificar','afim_associar'])},
{id:'declive',ic:'⛰️',t:'Declive e ordenada na origem',short:'Declive e ordenada',
 key:T`O <b>declive</b> \(a\) mede a variação de \(y\) por cada unidade que \(x\) aumenta. A <b>ordenada na origem</b> \(b=f(0)\) é a ordenada do ponto onde a reta corta o eixo \(Oy\), \((0;b)\).`,
 formula:H.formula(T`\(a=\dfrac{y_2-y_1}{x_2-x_1}\qquad b=f(0)\)`,T`\(a>0\): crescente \(\quad a<0\): decrescente`),
 fig:H.fig(pDecl,T`Cada unidade que \(x\) aumenta, \(y\) aumenta \(2\): \(a=2\), \(b=-1\)`),
 ex:H.ex(T`A reta passa em \(A(1;3)\) e \(B(3;7)\). Determina o declive.`,[T`\(a=\dfrac{7-3}{3-1}=\dfrac{4}{2}\)`],T`\(a=2\)`),
 warn:T`Na fórmula do declive, mantém a <b>mesma ordem</b> em cima e em baixo: \(\frac{y_2-y_1}{x_2-x_1}\), nunca \(\frac{y_2-y_1}{x_1-x_2}\).`,
 dyn:dy(['afim_declive','afim_ordenada','afim_ambos','linear_grafico'])},
{id:'expr',ic:'✍️',t:'Determinar a expressão algébrica',short:'Expressão algébrica',
 key:T`Com o <b>declive</b> e a <b>ordenada na origem</b>: \(f(x)=ax+b\). Com <b>dois pontos</b>: calcula \(a\); depois substitui um dos pontos em \(f(x)=ax+b\) para achar \(b\). Numa <b>tabela</b>, vê a variação de \(y\) por cada unidade de \(x\) e o valor em \(x=0\).`,
 ex:H.ex(T`Uma função afim passa em \(A(1;3)\) e \(B(3;7)\). Determina \(f(x)\).`,[T`\(a=\dfrac{7-3}{3-1}=2\)`,T`\(f(1)=3\;\Rightarrow\;2\times1+b=3\;\Rightarrow\;b=1\)`,T`Verificação com \(B\): \(2\times3+1=7\) ✓`],T`\(f(x)=2x+1\)`),
 warn:T`Depois de achar \(f(x)\), confirma com o outro ponto: se não der certo, errou-se em \(a\) ou em \(b\).`,
 dyn:dy(['afim_pontos','afim_expressao_nova','afim_tabela','linear_expressao','afim_grafico'])},
{id:'rel',ic:'⚔️',t:'Retas paralelas e interseção de retas',short:'Paralelas e interseção',
 key:T`Duas retas não verticais são <b>paralelas</b> se e só se têm o <b>mesmo declive</b>. As coordenadas do ponto onde se <b>intersetam</b> obtêm-se resolvendo \(f(x)=g(x)\) e calculando depois a imagem.`,
 formula:H.formula(T`paralelas: \(a_f=a_g\)\qquad interseção: \(f(x)=g(x)\)`),
 fig:H.fig(pPar,T`\(r\) e \(s\) são paralelas (declive \(-2\)); \(t\) interseta \(r\) em \(P\).`),
 ex:H.ex(T`As retas \(f(x)=-3x+3\) e \(g(x)=-x+5\) intersetam-se em \(P\). Determina \(P\).`,[T`\(-3x+3=-x+5\;\Leftrightarrow\;-2x=2\;\Leftrightarrow\;x=-1\)`,T`\(f(-1)=-3\times(-1)+3=6\)`],T`\(P=(-1;6)\)`),
 warn:T`Retas paralelas têm o mesmo declive, mas <b>ordenadas na origem diferentes</b>; se também forem iguais, as retas são coincidentes.`,
 dyn:dy(['paralelas_afim','intersecao_afim'])},
{id:'prob',ic:'🛠️',t:'Problemas e modelação',short:'Problemas',
 key:T`Muitas situações têm <b>taxa fixa</b> (\(b\)) e <b>custo por unidade</b> (\(a\)): \(f(x)=ax+b\). O declive \(a\) é a variação por unidade; a ordenada na origem \(b\) é o valor inicial.`,
 formula:H.formula(T`\(\text{custo}=a\times\text{quantidade}+b\)`),
 ex:H.ex(T`Uma oficina cobra 8 € de taxa fixa e 2 € por hora. Qual é o custo de \(5\) horas?`,[T`\(f(h)=2h+8\)`,T`\(f(5)=2\times5+8=18\)`],T`\(18\text{ €}\)`),
 warn:T`Com taxa fixa, <b>duplicar</b> o tempo <u>não</u> duplica o preço: não há proporcionalidade direta (\(b\neq0\)).`,
 dyn:dy(['modelacao','comparar_custos','afim_problema_novo','const_problema','linear_problema','justificar_afim','erro_afim'])},
{id:'geo',ic:'🔺',t:'Geometria no referencial (aprofundamento)',short:'Áreas no referencial',
 key:T`Para calcular áreas de figuras limitadas por retas: <b>1.</b> acha os vértices (zeros \(f(x)=0\), ponto \((0;b)\), interseções \(f(x)=g(x)\)); <b>2.</b> lê a <b>base</b> e a <b>altura</b>; <b>3.</b> aplica \(A=\dfrac{\text{base}\times\text{altura}}{2}\) (ou decompõe a figura).`,
 ex:H.ex(T`A reta \(f(x)=-3x+9\) interseta \(Ox\) em \(A\) e \(Oy\) em \(B\). Determina a área de \([OAB]\).`,[T`\(B=(0;9)\), pois \(f(0)=9\)`,T`\(f(x)=0\;\Leftrightarrow\;x=3\), logo \(A=(3;0)\)`,T`\(A_{[OAB]}=\dfrac{3\times9}{2}=13{,}5\)`],T`\(13{,}5\) unidades quadradas`),
 warn:T`Usa sempre as <b>coordenadas</b> para obter as medidas dos lados: \(OA=3\) e \(OB=9\), não «contados» ao olho.`,
 dyn:dy(['triangulo_eixos','triangulo_afim','triangulo_eixo_x','triangulo_tres_retas','triangulo_composta','triangulo_area_parametro','triangulo_trapezio','triangulo_paralelogramo','triangulo_quadrilatero','triangulo_comparacao'],3)}
];
const MAP={const_identificar:'cons',const_valor:'cons',const_grafico:'cons',const_tabela:'cons',const_problema:'prob',linear_identificar:'lin',linear_coeficiente:'lin',linear_expressao:'lin',linear_imagens:'lin',linear_grafico:'lin',linear_problema:'prob',afim_declive:'declive',afim_ordenada:'declive',afim_ambos:'declive',afim_pontos:'expr',afim_tabela:'expr',afim_expressao_nova:'expr',afim_grafico:'expr',afim_associar:'afim',classificar:'afim',modelacao:'prob',comparar_custos:'prob',afim_problema_novo:'prob',paralelas_afim:'rel',intersecao_afim:'rel',justificar_afim:'prob',erro_afim:'prob'};
function topicOf(){try{const k=current.kind;return MAP[k]||(/^triangulo_|trapezio|paralelogramo|quadrilatero|regiao/.test(k)?'geo':'afim')}catch(e){return 'afim'}}
RS.mount({title:'Funções',sub:'8.º ano · constante, linear e afim · cartões de estudo',cards,topicOf,bar:'.tabs',theory:['#train .actions']});
})();
