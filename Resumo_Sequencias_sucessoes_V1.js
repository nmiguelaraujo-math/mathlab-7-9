/* MathLab 7–9 · Resumo · Sequências e sucessões (7.º ano) · V1 */
(function(){'use strict';
const T=String.raw,RS=window.MathLabResumo;if(!RS)return;const H=RS.h,S=RS.svg;
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[ri(0,a.length-1)];
const sg=(n)=>n<0?'-'+(-n):'+'+n;
const dynTG=()=>{const r=pick([2,3,4,5,-2,-3]),b=ri(-5,8),n=ri(8,20),a=k=>r*k+b,t=[1,2,3,4].map(a);
 return `<div>Sucessão: \\(${t.join(',\\ ')},\\ldots\\)</div><ol><li>Razão: \\(${t[1]}-(${t[0]})=${r}\\)</li><li>\\(a_n=${r}n${b===0?'':sg(b)}\\) (confirma: \\(a_1=${t[0]}\\))</li><li>\\(a_{${n}}=${r}\\times${n}${sg(b)}=${a(n)}\\)</li></ol><div class="mlr-ans">Resposta: \\(a_n=${r}n${b===0?'':sg(b)}\\) e \\(a_{${n}}=${a(n)}\\)</div>`};
const dynOrd=()=>{const r=ri(2,6),b=ri(-3,7),n=ri(10,40),v=r*n+b;
 return `<div>Numa sucessão \\(a_n=${r}n${sg(b)}\\), qual é a ordem do termo \\(${v}\\)?</div><ol><li>\\(${r}n${sg(b)}=${v}\\)</li><li>\\(${r}n=${v-b}\\)</li><li>\\(n=${n}\\)</li></ol><div class="mlr-ans">Resposta: é o termo de ordem \\(${n}\\).</div>`};
const sq=(n)=>{let s='<svg viewBox="0 0 250 70" width="250" height="70" role="img" aria-label="Figuras com quadrados" xmlns="http://www.w3.org/2000/svg"><rect width="250" height="70" fill="#fff" rx="8"/>';let x=10;
 for(let k=1;k<=n;k++){for(let i=0;i<k;i++)s+=`<rect x="${x+i*14}" y="26" width="13" height="13" fill="#315ee7"/>`;s+=S.tx(x+(k*14)/2-1,58,'Fig. '+k,{fs:11});x+=k*14+16}return s+'</svg>'};
const cards=[
{id:'def',ic:'🔢',t:'Sequência, sucessão e termos',short:'Termos',
 key:T`Uma <b>sucessão</b> é uma lista ordenada de números: \(a_1,a_2,a_3,\ldots\). O número \(a_n\) é o <b>termo de ordem \(n\)</b>. A <b>razão</b> de uma sucessão em que a diferença entre termos consecutivos é constante é \(r=a_{n+1}-a_n\).`,
 formula:H.formula(T`\(r=a_{n+1}-a_n\)`),
 ex:H.ex(T`Na sucessão \(5,\ 8,\ 11,\ 14,\ldots\) indica \(a_3\) e a razão.`,[T`\(a_3\) é o terceiro termo: \(11\)`,T`\(r=8-5=3\)`],T`\(a_3=11\) e \(r=3\)`)},
{id:'tg',ic:'🧩',t:'Termo geral',short:'Termo geral',
 key:T`O <b>termo geral</b> é a expressão que dá qualquer termo a partir da ordem \(n\). Quando a razão é \(r\), o termo geral é da forma \(a_n=r\,n+b\), em que \(b=a_1-r\).`,
 formula:H.formula(T`\(a_n=r\,n+b\), com \(b=a_1-r\)`),
 ex:H.ex(T`Determina o termo geral de \(4,\ 7,\ 10,\ldots\) e calcula \(a_{20}\).`,[T`\(r=3\) e \(b=4-3=1\)`,T`\(a_n=3n+1\)`,T`\(a_{20}=3\times20+1=61\)`],T`\(a_n=3n+1\); \(a_{20}=61\)`),
 warn:T`Confirma sempre o termo geral com \(a_1\): se não der o 1.º termo, falta acertar o termo independente.`,dyn:dynTG},
{id:'ord',ic:'🔍',t:'Que termo é? Ordem de um termo',short:'Ordem',
 key:T`Para saber a <b>ordem</b> de um valor, iguala o termo geral a esse valor e resolve a equação em \(n\). A ordem tem de ser um <b>número natural</b>; se não for, o valor não é termo da sucessão.`,
 ex:H.ex(T`Será \(50\) termo de \(a_n=3n+1\)?`,[T`\(3n+1=50\)`,T`\(3n=49\Rightarrow n=\frac{49}{3}\)`],T`Não é natural, logo \(50\) não é termo.`),dyn:dynOrd},
{id:'pad',ic:'🟦',t:'Padrões em figuras',short:'Padrões',
 key:T`Conta os elementos de cada figura, descobre o que <b>aumenta</b> de uma figura para a seguinte e escreve a <b>sucessão numérica</b>. Depois determina o termo geral para prever qualquer figura.`,
 fig:H.fig(sq(3),T`\(1,\ 2,\ 3,\ldots\) quadrados na base: usa o padrão para generalizar`),
 ex:H.ex(T`Cada figura tem mais \(4\) fósforos do que a anterior e a figura 1 tem \(5\). Quantos fósforos tem a figura 10?`,[T`\(a_n=4n+1\)`,T`\(a_{10}=4\times10+1=41\)`],T`\(41\) fósforos`)},
{id:'cres',ic:'📈',t:'Crescente ou decrescente?',short:'Variação',
 key:T`Se a razão é <b>positiva</b>, a sucessão é <b>crescente</b>; se é <b>negativa</b>, é <b>decrescente</b>; se é nula, é <b>constante</b>. Os pontos \((n,a_n)\) ficam sempre alinhados.`,
 ex:H.ex(T`Classifica \(a_n=-2n+9\).`,[T`A razão é \(-2\), negativa`],T`Decrescente`)}
];
RS.mount({title:'Sequências e sucessões',sub:'7.º ano · cartões de estudo',cards,bar:'.mode'});
})();
