/* MathLab 7–9 · Resumo · Equações do 1.º grau · V1 (requer MathLab_resumo_V1.js) */
(function(){'use strict';
const T=String.raw,RS=window.MathLabResumo;if(!RS)return;const H=RS.h;
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const fr=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;n/=g;d/=g;return d===1?String(n):'\\frac{'+n+'}{'+d+'}'};
const sg=(n)=>n<0?'-'+(-n):'+'+n;
const dyn1=()=>{let a,b,c,d;do{a=ri(2,8);c=ri(1,a-1);b=ri(-9,9);d=ri(-9,9)}while(b===d||a===c);const n=d-b,m=a-c;
 return `<div>\\(${a}x${sg(b)}=${c}x${sg(d)}\\)</div><ol><li>Termos com \\(x\\) para a esquerda e números para a direita: \\(${a}x-${c}x=${d}${b<0?'+':'-'}${Math.abs(b)}\\)</li><li>Reduzir: \\(${m}x=${n}\\)</li><li>Dividir por \\(${m}\\): \\(x=${fr(n,m)}\\)</li></ol><div class="mlr-ans">Resposta: \\(S=\\left\\{${fr(n,m)}\\right\\}\\)</div>`};
const dyn2=()=>{const a=ri(2,5),b=ri(1,6),c=ri(2,4),d=ri(1,6);const x=ri(-3,5);/* a(x+b)=c x + d  com solução escolhida: ajustar d */const dd=a*(x+b)-c*x;if(a===c)return dyn2();
 return `<div>\\(${a}(x+${b})=${c}x${sg(dd)}\\)</div><ol><li>Propriedade distributiva: \\(${a}x+${a*b}=${c}x${sg(dd)}\\)</li><li>\\(${a}x-${c}x=${dd}-${a*b}\\)</li><li>\\(${a-c}x=${dd-a*b}\\)</li><li>\\(x=${fr(dd-a*b,a-c)}\\)</li></ol><div class="mlr-ans">Resposta: \\(S=\\left\\{${fr(dd-a*b,a-c)}\\right\\}\\)</div>`};
const cards=[
{id:'passos',ic:'🪜',t:'Resolver uma equação do 1.º grau',short:'Resolver',
 key:T`Uma equação do 1.º grau reduz-se à forma <b>\(ax=b\)</b> (com \(a\neq0\)). Para a resolver, usamos os <b>princípios de equivalência</b>: somar (ou subtrair) o mesmo número aos dois membros e multiplicar (ou dividir) os dois membros pelo mesmo número <b>diferente de zero</b>.`,
 formula:H.formula(T`\(ax+b=cx+d\ \Longleftrightarrow\ (a-c)x=d-b\ \Longleftrightarrow\ x=\dfrac{d-b}{a-c}\)`),
 ex:H.ex(T`Resolve \(3x+5=x-7\).`,[T`\(3x-x=-7-5\)`,T`\(2x=-12\)`,T`\(x=-6\)`],T`\(S=\{-6\}\)`),
 warn:T`Quando um termo passa para o outro membro, <b>troca de sinal</b>. Verifica a solução substituindo-a na equação inicial.`,dyn:dyn1},
{id:'parent',ic:'🧮',t:'Parênteses e denominadores',short:'Parênteses e frações',
 key:T`Com <b>parênteses</b>, aplica-se a propriedade distributiva (atenção ao sinal \(-\) antes do parêntese). Com <b>denominadores</b>, multiplicam-se os dois membros pelo <b>mínimo múltiplo comum</b> dos denominadores.`,
 formula:H.formula(T`\(-(x-3)=-x+3\)`,T`\(\dfrac{x}{2}+\dfrac{1}{3}=1\ \Longleftrightarrow\ 3x+2=6\)`),
 ex:H.ex(T`Resolve \(\dfrac{x+1}{2}-\dfrac{x}{3}=2\).`,[T`m.m.c.\((2,3)=6\): \(3(x+1)-2x=12\)`,T`\(3x+3-2x=12\)`,T`\(x=9\)`],T`\(S=\{9\}\)`),
 warn:T`Ao multiplicar por \(6\), multiplica <b>todos</b> os termos, incluindo os que não têm denominador.`,dyn:dyn2},
{id:'casos',ic:'🔍',t:'Equação impossível e equação possível indeterminada',short:'Impossível / indeterminada',
 key:T`Depois de simplificar, podemos obter: <b>\(0x=b\) com \(b\neq0\)</b> — equação <b>impossível</b> (\(S=\varnothing\)); ou <b>\(0x=0\)</b> — equação <b>possível indeterminada</b> (\(S=\mathbb{R}\)).`,
 ex:H.ex(T`Resolve \(2(x+1)=2x+5\) e \(3x+6=3(x+2)\).`,[T`\(2x+2=2x+5\ \Rightarrow\ 0x=3\): impossível`,T`\(3x+6=3x+6\ \Rightarrow\ 0x=0\): qualquer número é solução`],T`\(S=\varnothing\) e \(S=\mathbb{R}\)`)},
{id:'prob',ic:'📝',t:'Resolver problemas com equações',short:'Problemas',
 key:T`1) Escolhe a <b>incógnita</b> e diz o que representa. 2) Traduz o enunciado para uma equação. 3) Resolve. 4) Responde ao problema, com unidades, e verifica se a solução faz sentido.`,
 ex:H.ex(T`O Rui tem o triplo da idade da irmã. Daqui a \(4\) anos, a soma das idades será \(40\). Que idades têm hoje?`,[T`Idade da irmã: \(x\); idade do Rui: \(3x\)`,T`\((x+4)+(3x+4)=40\)`,T`\(4x=32\ \Rightarrow\ x=8\)`],T`A irmã tem \(8\) anos e o Rui tem \(24\).`),
 warn:T`Escreve sempre a resposta em palavras. Uma idade ou um comprimento não pode ser negativo.`}
];
RS.mount({title:'Equações do 1.º grau',sub:'cartões de estudo',subFor:y=>y+'.º ano · cartões de estudo',cards,bar:'.mode-switch'});
})();
