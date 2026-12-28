/* MathLab 7–9 · Resumo · Equações do 2.º grau (9.º ano) · V1
   Requer MathLab_resumo_V1.js. Os «Outros exemplos» vêm do próprio motor do módulo (window.__ml). */
(function(){'use strict';
const T=String.raw,RS=window.MathLabResumo,H=RS.h,S=RS.svg;
/* ── exemplos gerados pelo motor do módulo ── */
const norm=s=>String(s).replace(/^\\Longleftrightarrow\\;\s*/,'').replace(/\s+/g,'');
const unitTex=a=>/^S=/.test(a)?a:String(a).replace(/[A-Za-zÀ-ÿ²³][A-Za-zÀ-ÿ²³.]*(?:\s+[A-Za-zÀ-ÿ²³.]+)*/g,m=>'\\text{ '+m+' }').replace(/\s+/g,' ').trim();
function gen(kind,id,pred,tries){const M=window.__ml;if(!M)return null;let z=null;const lev=1+Math.floor(Math.random()*3);
 for(let i=0;i<(tries||120);i++){let c;try{c=M.example(kind,lev,id)}catch(e){continue}if(!c)continue;if(id!=='problems'&&id!=='errors'&&!M.valid(c))continue;if(pred&&!pred(c))continue;z=c;break}
 return z}
function show(z){if(!z)return '';const M=window.__ml;let prev=norm(z.statement);const steps=[];
 (z.steps||[]).forEach(s=>{const c=M.clean(s),n=norm(c);if(n===prev)return;prev=n;steps.push(c)});
 const txt=z.isText;const isTF=/^\\text\{(Verdadeira|Falsa)\}$/.test(z.answer);
 const ans=isTF?'Resposta: '+(/Verdadeira/.test(z.answer)?'a resolução está correta.':'a resolução está errada.'):'Resposta: \\('+(/^S=/.test(z.answer)?z.answer:unitTex(z.answer))+'\\)';
 return `<div>${z.prompt?z.prompt+' ':''}${txt?z.statement:'\\['+z.statement+'\\]'}</div>${z.diagram||''}<ol>${steps.map(s=>'<li>\\('+s+'\\)</li>').join('')}</ol><div class="mlr-ans">${ans}</div>`}
const dynKind=(id,pred)=>()=>show(gen(Math.random()<.5?'incomplete':'complete',id,pred));
const inc=(id,pred)=>()=>show(gen('incomplete',id,pred));
const comp=(id,pred)=>()=>show(gen('complete',id,pred));

/* ── gráficos: o número de soluções = pontos de interseção com Ox ── */
const par=(f,l,c)=>({f,curve:1,c,label:l,at:.18,dx:0,dy:-6});
const nsol=H.fig(
 `<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">`+
 S.plot({w:170,h:150,xr:[-3,3],yr:[-2,5],alt:'Parábola que corta o eixo Ox em dois pontos',lines:[par(x=>x*x-1,'','#315ee7')],pts:[{x:-1,y:0,c:'#d9480f'},{x:1,y:0,c:'#d9480f'}]})+
 S.plot({w:170,h:150,xr:[-3,3],yr:[-2,5],alt:'Parábola que toca o eixo Ox num ponto',lines:[par(x=>x*x,'','#315ee7')],pts:[{x:0,y:0,c:'#d9480f'}]})+
 S.plot({w:170,h:150,xr:[-3,3],yr:[-2,5],alt:'Parábola que não corta o eixo Ox',lines:[par(x=>x*x+1,'','#315ee7')]})+`</div>`,
 T`Duas soluções \(\;\;\) · \(\;\;\) uma solução \(\;\;\) · \(\;\;\) nenhuma solução (reais)`);

const cards=[
{id:'tipos',ic:'🧭',t:'Que tipo de equação é? Que método usar?',short:'Tipos e métodos',
 key:T`Uma equação do 2.º grau reduz-se à forma <b>\(ax^2+bx+c=0\)</b>, com \(a\neq0\). É <b>completa</b> se \(b\neq0\) e \(c\neq0\); é <b>incompleta</b> se \(b=0\) ou \(c=0\). Em \(\mathbb{R}\) tem no máximo <b>duas soluções</b>.`,
 formula:H.formula(T`\(ax^2+bx+c=0\quad(a\neq0)\)`),
 fig:H.table([
  [T`\(ax^2+c=0\)`,'isolar \\(x^2\\) e extrair a raiz quadrada'],
  [T`\(ax^2+bx=0\)`,'pôr \\(x\\) em evidência e usar o anulamento do produto'],
  [T`produto de fatores \(=0\)`,'lei do anulamento do produto'],
  [T`quadrado perfeito ou \(a^2-b^2\)`,'casos notáveis'],
  [T`completa, sem padrão`,'completar o quadrado ou fórmula resolvente']],['Se vês…','Usa…'])+nsol,
 warn:T`A equação tem de estar na forma «\(\ldots=0\)» antes de aplicar a lei do anulamento do produto ou a fórmula resolvente.`},
{id:'incc',ic:'1️⃣',t:'Incompletas: <i>ax</i>² + <i>c</i> = 0 (sem termo em <i>x</i>)',short:'Sem termo em x',
 key:T`Isola-se \(x^2\): \(ax^2+c=0\Leftrightarrow x^2=-\dfrac{c}{a}\). Se \(-\frac{c}{a}>0\) há <b>duas soluções simétricas</b>; se é \(0\), a solução é \(x=0\); se é negativo, a equação é <b>impossível</b> em \(\mathbb{R}\).`,
 formula:H.formula(T`\(x^2=k\;\Rightarrow\;\)\(k>0:\;x=-\sqrt{k}\ \text{ou}\ x=\sqrt{k}\)\(\quad k=0:\;x=0\quad k<0:\;S=\varnothing\)`),
 ex:H.ex(T`Resolve \(3x^2-48=0\).`,[T`\(3x^2=48\)`,T`\(x^2=16\)`,T`\(x=-4\ \text{ou}\ x=4\)`],T`\(S=\{-4,4\}\)`)+H.ex(T`Resolve \(x^2+9=0\).`,[T`\(x^2=-9\)`,T`Um quadrado nunca é negativo em \(\mathbb{R}\).`],T`\(S=\varnothing\)`),
 warn:T`\(x^2=16\) tem <b>duas</b> soluções, \(-4\) e \(4\). Não te esqueças da negativa.`,
 dyn:inc('direct',z=>z.canonical&&z.canonical.b===0&&z.canonical.c!==0)},
{id:'incbx',ic:'2️⃣',t:'Incompletas: <i>ax</i>² + <i>bx</i> = 0 (sem termo independente)',short:'Sem termo independente',
 key:T`Põe-se \(x\) em evidência e aplica-se a lei do anulamento do produto: \(ax^2+bx=0\Leftrightarrow x(ax+b)=0\). Tem <b>sempre duas soluções</b>: \(0\) e \(-\frac{b}{a}\).`,
 formula:H.formula(T`\(ax^2+bx=0\;\Leftrightarrow\;x(ax+b)=0\;\Leftrightarrow\;x=0\ \text{ou}\ x=-\dfrac{b}{a}\)`),
 ex:H.ex(T`Resolve \(2x^2-6x=0\).`,[T`\(x(2x-6)=0\)`,T`\(x=0\ \text{ou}\ 2x-6=0\)`,T`\(x=0\ \text{ou}\ x=3\)`],T`\(S=\{0,3\}\)`),
 warn:T`Não dividas os dois membros por \(x\)! Perdes a solução \(x=0\). Põe \(x\) em evidência.`,
 dyn:inc('direct',z=>z.canonical&&z.canonical.c===0&&z.canonical.b!==0)},
{id:'anul',ic:'✖️',t:'Lei do anulamento do produto',short:'Anulamento do produto',
 key:T`Um produto é nulo se e só se algum dos fatores é nulo. Por isso, se a equação já está fatorizada e o 2.º membro é <b>zero</b>, igualas cada fator a zero.`,
 formula:H.formula(T`\(A\times B=0\;\Leftrightarrow\;A=0\ \text{ou}\ B=0\)`),
 ex:H.ex(T`Resolve \((x+5)(4x-2)=0\).`,[T`\(x+5=0\ \text{ou}\ 4x-2=0\)`,T`\(x=-5\ \text{ou}\ x=\tfrac{1}{2}\)`],T`\(S=\left\{-5,\tfrac{1}{2}\right\}\)`),
 warn:T`Só funciona quando o produto é igual a <b>0</b>. De \((x-2)(x+3)=6\) <u>não</u> se conclui que \(x-2=6\) ou \(x+3=6\): desenvolve e reduz a \(\ldots=0\) primeiro.`,
 dyn:comp('productzero')},
{id:'notaveis',ic:'🔷',t:'Casos notáveis',short:'Casos notáveis',
 key:T`Reconhecer um <b>quadrado perfeito</b> ou uma <b>diferença de quadrados</b> permite fatorizar e resolver depressa.`,
 formula:H.formula(T`\((a+b)^2=a^2+2ab+b^2\)`,T`\((a-b)^2=a^2-2ab+b^2\)`,T`\((a+b)(a-b)=a^2-b^2\)`),
 ex:H.ex(T`Resolve \(x^2+6x+9=0\).`,[T`\((x+3)^2=0\)`,T`\(x+3=0\)`],T`\(S=\{-3\}\)`)+H.ex(T`Resolve \((x-7)^2=25\).`,[T`\(x-7=5\ \text{ou}\ x-7=-5\)`,T`\(x=12\ \text{ou}\ x=2\)`],T`\(S=\{2,12\}\)`)+H.ex(T`Resolve \(x^2-49=0\).`,[T`\((x-7)(x+7)=0\)`,T`\(x=7\ \text{ou}\ x=-7\)`],T`\(S=\{-7,7\}\)`),
 warn:T`\((a+b)^2\) <u>não é</u> \(a^2+b^2\): falta o termo \(2ab\). Por exemplo, \((x+3)^2=x^2+6x+9\).`,
 dyn:comp('notable')},
{id:'quadrado',ic:'🧩',t:'Completar o quadrado',short:'Completar o quadrado',
 key:T`Numa equação completa sem padrão evidente: divide por \(a\), passa o termo independente para o 2.º membro, <b>soma \(\left(\frac{b}{2}\right)^2\) aos dois membros</b>, escreve o quadrado perfeito e extrai a raiz.`,
 formula:H.formula(T`\(x^2+bx=-c\;\Rightarrow\;x^2+bx+\left(\tfrac{b}{2}\right)^2=-c+\left(\tfrac{b}{2}\right)^2\;\Rightarrow\;\left(x+\tfrac{b}{2}\right)^2=\ldots\)`),
 ex:H.ex(T`Resolve \(x^2+6x-7=0\).`,[T`\(x^2+6x=7\)`,T`\(x^2+6x+9=7+9\)`,T`\((x+3)^2=16\)`,T`\(x+3=4\ \text{ou}\ x+3=-4\)`,T`\(x=1\ \text{ou}\ x=-7\)`],T`\(S=\{-7,1\}\)`),
 warn:T`O número que somas (\(9\), no exemplo) tem de ser somado <b>aos dois membros</b>.`,
 dyn:()=>show(gen('complete','mixed',z=>/completamento|canonica/i.test(z.family||''),500))},
{id:'resolvente',ic:'🧮',t:'Fórmula resolvente',short:'Fórmula resolvente',
 key:T`Dá as soluções de qualquer equação \(ax^2+bx+c=0\). O <b>binómio discriminante</b> \(\Delta=b^2-4ac\) diz quantas soluções existem. (A fórmula resulta de completar o quadrado na forma geral.)`,
 formula:H.formula(T`\(x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}\)`,T`\(\Delta>0:\) duas soluções \(\quad\Delta=0:\) uma solução \(\quad\Delta<0:\) nenhuma`),
 ex:H.ex(T`Resolve \(2x^2-3x-2=0\).`,[T`\(a=2,\ b=-3,\ c=-2\)`,T`\(\Delta=(-3)^2-4\times2\times(-2)=9+16=25\)`,T`\(x=\dfrac{3\pm5}{4}\)`,T`\(x=2\ \text{ou}\ x=-\tfrac{1}{2}\)`],T`\(S=\left\{-\tfrac{1}{2},2\right\}\)`),
 warn:T`Atenção aos sinais: se \(b=-3\), então \(-b=3\) e \(b^2=9\) (nunca \(-9\)). Escreve \(a\), \(b\) e \(c\) antes de substituir.`},
{id:'reduzir',ic:'🔧',t:'Reduzir à forma <i>ax</i>² + <i>bx</i> + <i>c</i> = 0',short:'Reduzir a equação',
 key:T`Antes de escolher o método: <b>desembaraça parênteses</b> (usa os casos notáveis), <b>elimina denominadores</b> multiplicando tudo pelo m.m.c. e <b>passa tudo para o 1.º membro</b>.`,
 ex:H.ex(T`Resolve \((x+2)(x-3)=x-6\).`,[T`\(x^2-x-6=x-6\)`,T`\(x^2-2x=0\)`,T`\(x(x-2)=0\)`,T`\(x=0\ \text{ou}\ x=2\)`],T`\(S=\{0,2\}\)`)+H.ex(T`Resolve \(\dfrac{x^2-1}{3}=5\).`,[T`\(x^2-1=15\)`,T`\(x^2=16\)`],T`\(S=\{-4,4\}\)`),
 warn:T`Ao multiplicar pelo m.m.c., multiplica <b>todos</b> os termos, incluindo os que não têm denominador e o 2.º membro.`,
 dyn:inc('parentheses')},
{id:'problemas',ic:'📐',t:'Resolver problemas',short:'Problemas',
 key:T`<b>1.</b> Escolhe a incógnita. <b>2.</b> Traduz o enunciado numa equação. <b>3.</b> Resolve-a. <b>4.</b> <b>Rejeita</b> as soluções que não servem (por exemplo, comprimentos negativos). <b>5.</b> Responde com a unidade.`,
 ex:H.ex(T`Um retângulo tem \(48\ \text{cm}^2\) de área e o comprimento excede a largura em \(2\ \text{cm}\). Quais são as dimensões?`,[T`Largura \(x\) (com \(x>0\)): \(x(x+2)=48\)`,T`\(x^2+2x-48=0\;\Leftrightarrow\;(x-6)(x+8)=0\)`,T`\(x=6\ \text{ou}\ x=-8\) — rejeita-se \(-8\), pois \(x>0\)`],T`Largura \(6\ \text{cm}\) e comprimento \(8\ \text{cm}\). (Verificação: \(6\times8=48\).)`),
 warn:T`Esquecer de rejeitar a solução negativa quando a incógnita é um comprimento, uma idade ou um número de objetos.`,
 dyn:()=>show(gen(Math.random()<.5?'incomplete':'complete','problems',null,30))},
{id:'erros',ic:'🔍',t:'Como analisar uma resolução (erros típicos)',short:'Análise de erros',
 key:T`Verifica a resolução <b>linha a linha</b> e testa a solução na equação inicial. Os erros mais comuns:`,
 fig:H.ul([T`Perder uma solução: de \(x^2=9\) concluir só \(x=3\).`,T`Dividir por \(x\) em \(x^2=4x\) (perde-se \(x=0\)).`,T`Escrever \((a+b)^2=a^2+b^2\).`,T`Aplicar o anulamento do produto quando o produto não é \(0\).`,T`Errar sinais em \(-b\) ou em \(b^2-4ac\).`]),
 ex:H.ex(T`«Resolve \(x^2-4x=0\): \(x^2=4x\Rightarrow x=4\), logo \(S=\{4\}\).» Está correto?`,[T`Dividiu-se por \(x\), mas \(x\) pode ser \(0\).`,T`Correto: \(x(x-4)=0\Rightarrow x=0\) ou \(x=4\).`],T`Falsa: \(S=\{0,4\}\).`),
 dyn:dynKind('errors')}
];
/* qual é o cartão do exercício atual? */
function topicOf(){const M=window.__ml;if(!M)return 'tipos';const c=M.current()||{},st=M.state()||{},f=String(c.family||''),cn=c.canonical||{};
 if(st.training==='errors'||/erro|analise|correto|impossivel/i.test(f))return 'erros';
 if(st.training==='problems'||c.isText||/problema/i.test(f))return 'problemas';
 if(/produto/i.test(f))return 'anul';if(/notavel|notable/i.test(f))return 'notaveis';if(/completamento|canonica/i.test(f))return 'quadrado';
 if(/parentheses|fraction/i.test(f))return 'reduzir';
 if(cn&&cn.a!==undefined){if(st.kind==='incomplete'){if(cn.c===0&&cn.b!==0)return 'incbx';return 'incc'}}
 return st.kind==='incomplete'?'incc':'tipos'}
RS.mount({title:'Equações do 2.º grau',sub:'9.º ano · cartões de estudo',cards,topicOf,bar:'.mode',theory:['#exercise .actions']});
})();
