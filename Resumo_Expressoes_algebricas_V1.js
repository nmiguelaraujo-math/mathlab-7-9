/* MathLab 7–9 · Resumo · Expressões algébricas · V1 (requer MathLab_resumo_V1.js)
   Casos notáveis e fatorização: apenas 9.º ano. */
(function(){'use strict';
const T=String.raw,RS=window.MathLabResumo;if(!RS)return;const H=RS.h;
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[ri(0,a.length-1)];
const cf=(c,v)=>c===1?v:c===-1?'-'+v:c+v;
const dynCN=()=>{const t=pick([0,1,2]),a=ri(1,4),b=ri(1,6);
 if(t===0)return `<div>\\((${cf(a,'x')}+${b})^2\\)</div><ol><li>Quadrado do 1.º termo: \\(${a*a===1?'':a*a}x^2\\)</li><li>Dobro do produto: \\(2\\times${a}x\\times${b}=${2*a*b}x\\)</li><li>Quadrado do 2.º termo: \\(${b*b}\\)</li></ol><div class="mlr-ans">Resposta: \\(${a*a===1?'':a*a}x^2+${2*a*b}x+${b*b}\\)</div>`;
 if(t===1)return `<div>\\((${cf(a,'x')}-${b})^2\\)</div><ol><li>\\((${cf(a,'x')})^2=${a*a===1?'':a*a}x^2\\)</li><li>\\(-2\\times${a}x\\times${b}=-${2*a*b}x\\)</li><li>\\(${b}^2=${b*b}\\)</li></ol><div class="mlr-ans">Resposta: \\(${a*a===1?'':a*a}x^2-${2*a*b}x+${b*b}\\)</div>`;
 return `<div>\\((${cf(a,'x')}-${b})(${cf(a,'x')}+${b})\\)</div><ol><li>Diferença de quadrados: \\((${cf(a,'x')})^2-${b}^2\\)</li></ol><div class="mlr-ans">Resposta: \\(${a*a===1?'':a*a}x^2-${b*b}\\)</div>`};
const dynFat=()=>{const t=pick([0,1,2]),a=ri(2,6),b=ri(1,5);
 if(t===0){const g=ri(2,5);return `<div>Fatoriza \\(${g*a}x^2+${g*b}x\\).</div><ol><li>Fator comum: \\(${g}x\\)</li><li>\\(${g*a}x^2+${g*b}x=${g}x(${a}x+${b})\\)</li></ol><div class="mlr-ans">Resposta: \\(${g}x(${a}x+${b})\\)</div>`}
 if(t===1)return `<div>Fatoriza \\(x^2-${a*a}\\).</div><ol><li>Diferença de quadrados: \\(x^2-${a}^2\\)</li></ol><div class="mlr-ans">Resposta: \\((x-${a})(x+${a})\\)</div>`;
 return `<div>Fatoriza \\(x^2+${2*b}x+${b*b}\\).</div><ol><li>\\(x^2\\) e \\(${b*b}=${b}^2\\) são quadrados; o termo central é \\(2\\times x\\times${b}\\)</li></ol><div class="mlr-ans">Resposta: \\((x+${b})^2\\)</div>`};
const dynPol=()=>{const a=ri(1,4),b=ri(-5,5)||2,c=ri(1,4),d=ri(-5,5)||3;const s=n=>n<0?'-'+(-n):'+'+n;
 return `<div>\\((${cf(a,'x')}${s(b)})(${cf(c,'x')}${s(d)})\\)</div><ol><li>Propriedade distributiva: \\(${a*c}x^2${s(a*d)}x${s(b*c)}x${s(b*d)}\\)</li><li>Termos semelhantes: \\(${a*c}x^2${s(a*d+b*c)}x${s(b*d)}\\)</li></ol><div class="mlr-ans">Resposta: \\(${a*c}x^2${s(a*d+b*c)}x${s(b*d)}\\)</div>`};
const cards=[
{id:'ling',ic:'🔤',t:'Linguagem algébrica, monómios e polinómios',short:'Monómios e polinómios',
 by:{7:{t:'Linguagem algébrica, valor numérico e termos semelhantes',short:'Linguagem algébrica',key:T`Uma <b>expressão algébrica</b> usa números e letras (variáveis). O <b>valor numérico</b> obtém-se substituindo as letras por números. <b>Termos semelhantes</b> têm a mesma parte literal e podem ser reduzidos somando os coeficientes.`,formula:H.formula(T`\(3x+5x=8x\)`),ex:H.ex(T`Reduz \(2x+3-x+4\) e calcula o valor numérico para \(x=5\).`,[T`\(2x-x=x\) e \(3+4=7\)`,T`\(x+7\); com \(x=5\): \(5+7=12\)`],T`\(x+7\); valor numérico \(12\).`)}},
 key:T`Um <b>monómio</b> é um produto de um número (<b>coeficiente</b>) por variáveis (<b>parte literal</b>), como \(-3x^2y\). Um <b>polinómio</b> é uma soma de monómios. <b>Termos semelhantes</b> têm a mesma parte literal e podem ser reduzidos somando os coeficientes. O <b>grau</b> de um monómio é a soma dos expoentes da parte literal; o do polinómio é o maior dos graus dos termos.`,
 formula:H.formula(T`\(3x^2-5x^2+x^2=-x^2\)`),
 ex:H.ex(T`Reduz \(2x^2-3x+5-x^2+4x-1\) e indica o grau.`,[T`Termos em \(x^2\): \(2x^2-x^2=x^2\)`,T`Termos em \(x\): \(-3x+4x=x\)`,T`Termos independentes: \(5-1=4\)`],T`\(x^2+x+4\), de grau \(2\).`),
 warn:T`Só se somam termos <b>semelhantes</b>: \(3x+2x^2\) não se reduz.`},
{id:'dist',ic:'✖️',t:'Propriedade distributiva e produto de polinómios',short:'Distributiva',
 by:{7:{t:'Propriedade distributiva',key:T`Multiplica-se o fator por <b>cada termo</b> da soma (ou da diferença) e reduzem-se os termos semelhantes. O sinal \(-\) antes de um parêntese troca o sinal de todos os termos do seu interior.`,formula:H.formula(T`\(a(b+c)=ab+ac\)`),ex:H.ex(T`Desenvolve \(3(x+4)\) e \(-(x-2)\).`,[T`\(3x+12\)`,T`\(-x+2\)`],T`\(3x+12\) e \(-x+2\).`),dyn:null}},
 key:T`Multiplica-se <b>cada termo</b> de um polinómio por <b>cada termo</b> do outro e reduzem-se os termos semelhantes. O sinal \(-\) antes de um parêntese troca o sinal de todos os termos do seu interior.`,
 formula:H.formula(T`\((a+b)(c+d)=ac+ad+bc+bd\)`),
 ex:H.ex(T`Desenvolve \((x+3)(2x-1)\).`,[T`\(2x^2-x+6x-3\)`,T`\(2x^2+5x-3\)`],T`\(2x^2+5x-3\)`),
 warn:T`\(-(x-3)=-x+3\), e não \(-x-3\).`,dyn:dynPol},
{id:'notaveis',ic:'⭐',t:'Casos notáveis da multiplicação',short:'Casos notáveis',y:[9],
 key:T`<b>Quadrado de uma soma</b>, <b>quadrado de uma diferença</b> e <b>diferença de quadrados</b>. São atalhos para desenvolver produtos que aparecem muitas vezes.`,
 formula:H.formula(T`\((a+b)^2=a^2+2ab+b^2\)`,T`\((a-b)^2=a^2-2ab+b^2\)`,T`\((a-b)(a+b)=a^2-b^2\)`),
 ex:H.ex(T`Desenvolve \((2x+3)^2\) e \((x-4)(x+4)\).`,[T`\((2x)^2+2\times2x\times3+3^2=4x^2+12x+9\)`,T`\(x^2-4^2=x^2-16\)`],T`\(4x^2+12x+9\) e \(x^2-16\).`),
 warn:T`\((a+b)^2\neq a^2+b^2\): falta o termo \(2ab\).`,dyn:dynCN},
{id:'fat',ic:'🧩',t:'Fatorização',short:'Fatorização',y:[9],
 key:T`<b>Fatorizar</b> é escrever uma expressão como produto. Procura-se, por esta ordem: 1) <b>fator comum</b> (colocar em evidência); 2) <b>casos notáveis</b>, lidos ao contrário; 3) agrupamento de termos. Podes sempre confirmar desenvolvendo o produto.`,
 formula:H.formula(T`\(ax+ay=a(x+y)\)`,T`\(a^2-b^2=(a-b)(a+b)\)`,T`\(a^2\pm2ab+b^2=(a\pm b)^2\)`),
 ex:H.ex(T`Fatoriza \(4x^2-9\) e \(6x^2+9x\).`,[T`\(4x^2-9=(2x)^2-3^2=(2x-3)(2x+3)\)`,T`\(6x^2+9x=3x(2x+3)\)`],T`\((2x-3)(2x+3)\) e \(3x(2x+3)\).`),
 warn:T`A soma de quadrados \(x^2+9\) <b>não</b> se fatoriza em \(\mathbb{R}\) com estes processos.`,dyn:dynFat}
];
RS.mount({title:'Expressões algébricas',sub:'cartões de estudo',subFor:y=>y+'.º ano · cartões de estudo',cards,bar:'.mode-switch'});
})();
