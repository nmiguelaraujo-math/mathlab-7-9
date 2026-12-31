/* MathLab 7–9 · Resumo · Sistemas de equações (8.º ano) · V1 */
(function(){'use strict';
const T=String.raw,RS=window.MathLabResumo;if(!RS)return;const H=RS.h,S=RS.svg;
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[ri(0,a.length-1)];
const sg=(n)=>n<0?'-'+(-n):'+'+n;
const dynSub=()=>{const x=ri(-4,5),y=ri(-4,5),m=pick([2,3,-2,-1]),s=x+y,c=m*x-y;
 return `<div>\\(\\begin{cases}x+y=${s}\\\\${m}x-y=${c}\\end{cases}\\)</div><ol><li>Isolar: \\(y=${s}-x\\)</li><li>Substituir: \\(${m}x-(${s}-x)=${c}\\Leftrightarrow ${m+1}x=${c+s}\\)</li><li>\\(x=${x}\\) e \\(y=${s}-${x<0?'('+x+')':x}=${y}\\)</li></ol><div class="mlr-ans">Resposta: \\(S=\\{(${x},${y})\\}\\)</div>`};
const graf=(k)=>{const W=240,H2=150;let s=`<svg viewBox="0 0 ${W} ${H2}" width="${W}" height="${H2}" role="img" aria-label="Retas" xmlns="http://www.w3.org/2000/svg"><rect width="${W}" height="${H2}" fill="#fff" rx="8"/>`;
 s+=S.ln(15,125,225,125,1.5)+S.ln(40,140,40,10,1.5);
 const L=(x1,y1,x2,y2,c)=>S.ln(x1,y1,x2,y2,3,c);
 if(k===0){s+=L(50,115,220,35,'#315ee7')+L(50,40,220,120,'#d9480f')+`<circle cx="135" cy="75" r="5" fill="#23364b"/>`}
 else if(k===1){s+=L(50,110,220,50,'#315ee7')+L(50,90,220,30,'#d9480f')}
 else{s+=L(50,110,220,50,'#315ee7')+L(60,116,210,63,'#d9480f')}
 return s+'</svg>'};
const cards=[
{id:'def',ic:'🔗',t:'O que é um sistema de equações',short:'Sistemas',
 key:T`Um <b>sistema</b> de duas equações com duas incógnitas pede os pares \((x,y)\) que verificam <b>as duas equações ao mesmo tempo</b>. A <b>solução</b> é um <b>par ordenado</b>.`,
 formula:H.formula(T`\(\begin{cases}x+y=5\\2x-y=1\end{cases}\)`),
 ex:H.ex(T`Verifica se \((2,3)\) é solução do sistema acima.`,[T`\(2+3=5\) ✔`,T`\(2\times2-3=1\) ✔`],T`Sim, \((2,3)\) é solução.`),
 warn:T`Um par que verifica só uma das equações <b>não</b> é solução do sistema.`},
{id:'sub',ic:'🔁',t:'Método de substituição',short:'Substituição',
 key:T`1) Isola uma incógnita numa equação. 2) Substitui essa expressão na outra equação. 3) Resolve a equação com uma só incógnita. 4) Calcula a outra incógnita. 5) Escreve a solução como par ordenado e verifica.`,
 ex:H.ex(T`Resolve \(\begin{cases}x+y=5\\2x-y=1\end{cases}\)`,[T`\(y=5-x\)`,T`\(2x-(5-x)=1\Leftrightarrow3x=6\Leftrightarrow x=2\)`,T`\(y=5-2=3\)`],T`\(S=\{(2,3)\}\)`),
 warn:T`Ao substituir uma expressão com mais do que um termo, usa <b>parênteses</b>: \(-(5-x)=-5+x\).`,dyn:dynSub},
{id:'graf',ic:'📉',t:'Interpretação gráfica',short:'Gráfico',
 key:T`Cada equação do tipo \(ax+by=c\) representa uma <b>reta</b>. A solução do sistema é o <b>ponto de interseção</b>. Retas concorrentes: <b>1 solução</b> (possível determinado). Retas paralelas: <b>nenhuma</b> (impossível). Retas coincidentes: <b>infinitas</b> (possível indeterminado).`,
 fig:H.fig(`<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">${graf(0)}${graf(1)}${graf(2)}</div>`,T`concorrentes · paralelas · coincidentes`),
 ex:H.ex(T`Quantas soluções tem \(\begin{cases}y=2x+1\\y=2x-3\end{cases}\)?`,[T`Declives iguais (\(2\)) e ordenadas na origem diferentes`],T`Retas paralelas: sistema impossível, sem solução.`)},
{id:'prob',ic:'📝',t:'Problemas com sistemas',short:'Problemas',
 key:T`Define as <b>duas incógnitas</b>, escreve <b>duas equações</b> a partir do enunciado, resolve o sistema e <b>responde no contexto</b>, verificando se os valores fazem sentido.`,
 ex:H.ex(T`Numa papelaria, \(2\) cadernos e \(1\) caneta custam \(7\) €; \(1\) caderno e \(1\) caneta custam \(4\) €. Preço de cada um?`,[T`\(c\): caderno; \(p\): caneta`,T`\(\begin{cases}2c+p=7\\c+p=4\end{cases}\Rightarrow c=3,\ p=1\)`],T`Caderno \(3\) €, caneta \(1\) €.`)}
];
RS.mount({title:'Sistemas de equações',sub:'8.º ano · cartões de estudo',cards,bar:'.mode'});
})();
