/* MathLab 7–9 · Resumo · Equações literais (8.º ano) · V1 */
(function(){'use strict';
const T=String.raw,RS=window.MathLabResumo;if(!RS)return;const H=RS.h;
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[ri(0,a.length-1)];
const dynF=()=>{const f=pick([
 ['d=v\\times t','t','\\dfrac{d}{v}','d','v'],
 ['A=\\dfrac{b\\times h}{2}','h','\\dfrac{2A}{b}','A','b'],
 ['P=2(c+l)','c','\\dfrac{P}{2}-l','P','l'],
 ['V=\\dfrac{A_b\\times h}{3}','h','\\dfrac{3V}{A_b}','V','A_b'],
 ['F=m\\times a','a','\\dfrac{F}{m}','F','m']]);
 return `<div>Isola \\(${f[1]}\\) em \\(${f[0]}\\).</div><ol><li>Trata as outras letras como números.</li><li>Aplica as operações inversas, nos dois membros.</li></ol><div class="mlr-ans">Resposta: \\(${f[1]}=${f[2]}\\)</div>`};
const cards=[
{id:'def',ic:'🔤',t:'O que é uma equação literal',short:'Literais',
 key:T`Uma <b>equação literal</b> tem, além das incógnitas, <b>letras que representam números conhecidos</b> (parâmetros ou variáveis de uma fórmula). <b>Resolver em ordem a \(x\)</b> é isolar \(x\) num dos membros, deixando as outras letras como se fossem números.`,
 ex:H.ex(T`Resolve \(ax+b=c\) em ordem a \(x\), com \(a\neq0\).`,[T`\(ax=c-b\)`,T`\(x=\dfrac{c-b}{a}\)`],T`\(x=\dfrac{c-b}{a}\)`)},
{id:'met',ic:'🪜',t:'Como isolar uma variável',short:'Método',
 key:T`Usa os <b>princípios de equivalência</b>: soma ou subtrai a mesma expressão aos dois membros, multiplica ou divide os dois membros pela mesma expressão <b>diferente de zero</b>. Desfaz as operações pela ordem inversa: primeiro somas e subtrações, depois produtos e quocientes.`,
 ex:H.ex(T`Isola \(h\) em \(A=\dfrac{(B+b)\times h}{2}\).`,[T`\(2A=(B+b)\,h\)`,T`\(h=\dfrac{2A}{B+b}\)`],T`\(h=\dfrac{2A}{B+b}\)`),
 warn:T`Ao dividir, divide o <b>membro inteiro</b>: \(\dfrac{2A}{B+b}\), e não \(\dfrac{2A}{B}+b\).`,dyn:dynF},
{id:'form',ic:'📐',t:'Fórmulas de geometria e de ciências',short:'Fórmulas',
 key:T`Muitas fórmulas são equações literais: \(d=v\,t\), \(P=2(c+l)\), \(V=\dfrac{A_b\,h}{3}\), \(A=\dfrac{(B+b)h}{2}\). Isolar a variável permite calcular qualquer grandeza a partir das outras.`,
 ex:H.ex(T`Um carro percorre \(150\) km a \(75\) km/h. Quanto tempo demora?`,[T`\(t=\dfrac{d}{v}\)`,T`\(t=\dfrac{150}{75}=2\)`],T`\(2\) horas`)},
{id:'ver',ic:'✅',t:'Verificar e substituir',short:'Verificar',
 key:T`Podes substituir os valores <b>antes</b> ou <b>depois</b> de isolar. Confirma o resultado substituindo na fórmula original. Atenção às unidades.`,
 ex:H.ex(T`Em \(P=2(c+l)\), com \(P=30\) e \(l=6\), calcula \(c\).`,[T`\(c=\dfrac{P}{2}-l=15-6\)`],T`\(c=9\)`)}
];
RS.mount({title:'Equações literais',sub:'8.º ano · cartões de estudo',cards,bar:'.mode'});
})();
