/* MathLab 7–9 · Resumo · Função quadrática e proporcionalidade inversa (9.º ano) · V1 */
(function(){'use strict';
const T=String.raw,RS=window.MathLabResumo;if(!RS)return;const H=RS.h,S=RS.svg;
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[ri(0,a.length-1)];
const hyp=(k,c)=>[{f:x=>k/x,dom:[0.25,4],curve:1,c,label:'',at:.6},{f:x=>k/x,dom:[-4,-0.25],curve:1,c}];
const hy1=S.plot({w:180,h:170,xr:[-4,4],yr:[-4,4],alt:'Hipérbole no 1.º e 3.º quadrantes',lines:hyp(4,'#315ee7')});
const hy2=S.plot({w:180,h:170,xr:[-4,4],yr:[-4,4],alt:'Hipérbole no 2.º e 4.º quadrantes',lines:hyp(-4,'#d9480f')});
const pa=S.plot({w:180,h:170,xr:[-3,3],yr:[-1,6],alt:'Parábola com a concavidade para cima',lines:[{f:x=>x*x*0.6,curve:1,dom:[-3,3],c:'#315ee7'}],pts:[{x:0,y:0,label:'vértice',dx:8,dy:-8}]});
const pb=S.plot({w:180,h:170,xr:[-3,3],yr:[-6,1],alt:'Parábola com a concavidade para baixo',lines:[{f:x=>-x*x*0.6,curve:1,dom:[-3,3],c:'#d9480f'}],pts:[{x:0,y:0,label:'vértice',dx:8,dy:14}]});
const row=(a,b,ca,cb)=>`<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">${a}${b}</div><div class="cap" style="text-align:center;font-size:.84rem;color:#59697f">${ca}</div>`;
const dynInv=()=>{const k=pick([-24,-12,-8,6,8,12,24]),xs=[1,2,3,4,6].filter(x=>k%x===0).slice(0,4);
 return `<div>Função de proporcionalidade inversa, com \\(f(x)=\\dfrac{k}{x}\\) e \\(f(${xs[0]})=${k/xs[0]}\\).</div><ol><li>\\(k=x\\times y=${xs[0]}\\times(${k/xs[0]})=${k}\\)</li><li>\\(f(x)=\\dfrac{${k}}{x}\\)</li><li>${xs.slice(1).map(x=>`\\(f(${x})=${k/x}\\)`).join(' ; ')}</li></ol><div class="mlr-ans">Resposta: \\(f(x)=\\dfrac{${k}}{x}\\)</div>`};
const dynQ=()=>{const a=pick([-3,-2,-1,2,3,4]),t=ri(1,4);return `<div>Seja \\(f(x)=${a===1?'':a===-1?'-':a}x^2\\).</div><ol><li>\\(f(${t})=${a}\\times${t}^2=${a*t*t}\\)</li><li>\\(f(-${t})=${a}\\times(-${t})^2=${a*t*t}\\) (objetos simétricos têm a mesma imagem)</li><li>\\(f(x)=${a*t*t}\\ \\Leftrightarrow\\ x^2=${t*t}\\ \\Leftrightarrow\\ x=-${t}\\ \\vee\\ x=${t}\\)</li></ol><div class="mlr-ans">Resposta: \\(S=\\{-${t},${t}\\}\\)</div>`};
const cards=[
{id:'inv',ic:'🔁',t:'Proporcionalidade inversa: <i>f</i>(<i>x</i>) = <i>k</i>/<i>x</i>',short:'Proporcionalidade inversa',
 key:T`Duas grandezas são <b>inversamente proporcionais</b> quando o produto dos valores correspondentes é constante: <b>\(x\times y=k\)</b> (\(k\neq0\)). A função é \(f(x)=\dfrac{k}{x}\), com \(x\neq0\). Se \(x\) duplica, \(y\) fica reduzido a metade.`,
 formula:H.formula(T`\(y=\dfrac{k}{x}\ \Longleftrightarrow\ k=x\times y\)`),
 ex:H.ex(T`Um trabalho é feito por \(6\) operários em \(10\) dias. Em quantos dias o fariam \(15\) operários (mesmo ritmo)?`,[T`\(k=6\times10=60\)`,T`\(15\times y=60\)`,T`\(y=4\)`],T`Em \(4\) dias.`),
 warn:T`Na proporcionalidade <b>direta</b> o quociente \(y/x\) é constante; na <b>inversa</b> é o <b>produto</b> \(x\times y\).`,dyn:dynInv},
{id:'hip',ic:'📈',t:'Gráfico de <i>f</i>(<i>x</i>) = <i>k</i>/<i>x</i> (hipérbole)',short:'Gráfico e propriedades',
 key:T`O gráfico é uma <b>hipérbole</b> com dois ramos, que <b>não corta os eixos</b> (\(x\neq0\) e \(y\neq0\)). Se <b>\(k>0\)</b>, os ramos estão no 1.º e 3.º quadrantes e a função é decrescente em cada ramo; se <b>\(k<0\)</b>, estão no 2.º e 4.º quadrantes. O gráfico é simétrico em relação à origem.`,
 fig:H.fig(row(hy1,hy2,'\\(k>0\\) &nbsp;·&nbsp; \\(k<0\\)'),''),
 ex:H.ex(T`O ponto \((2,6)\) pertence ao gráfico de \(f\). Determina \(f(x)\) e \(f(3)\).`,[T`\(k=2\times6=12\), logo \(f(x)=\dfrac{12}{x}\)`,T`\(f(3)=\dfrac{12}{3}=4\)`],T`\(f(x)=\dfrac{12}{x}\) e \(f(3)=4\)`),
 warn:T`A hipérbole nunca toca os eixos: \(0\) não tem imagem e nenhum \(x\) tem imagem \(0\).`},
{id:'quad',ic:'🥣',t:'Função quadrática: <i>f</i>(<i>x</i>) = <i>ax</i>²',short:'Função ax²',
 key:T`O gráfico de \(f(x)=ax^2\) (\(a\neq0\)) é uma <b>parábola</b> com <b>vértice na origem</b> e eixo de simetria \(x=0\) (o eixo \(Oy\)). Se <b>\(a>0\)</b>, a concavidade é voltada para cima e \(0\) é o <b>mínimo</b>; se <b>\(a<0\)</b>, é voltada para baixo e \(0\) é o <b>máximo</b>. Quanto maior \(|a|\), mais «fechada» é a parábola.`,
 fig:H.fig(row(pa,pb,'\\(a>0\\) &nbsp;·&nbsp; \\(a<0\\)'),''),
 ex:H.ex(T`Dada \(f(x)=-2x^2\), indica o contradomínio e calcula \(f(3)\).`,[T`\(a=-2<0\): o máximo é \(0\), logo \(f(x)\le0\)`,T`\(f(3)=-2\times9=-18\)`],T`Contradomínio: \(]-\infty,0]\). \(f(3)=-18\).`),
 warn:T`\((-3)^2=9\), mas \(-3^2=-9\). Em \(f(-3)=a\times(-3)^2\) o quadrado aplica-se ao número negativo todo.`,dyn:dynQ},
{id:'img',ic:'🎯',t:'Imagens, objetos e problemas',short:'Imagens e objetos',
 key:T`Para calcular a <b>imagem</b> de um objeto, substitui \(x\) na expressão. Para encontrar <b>objetos</b> de uma imagem dada, resolve a equação \(f(x)=y\): em \(ax^2\) há, em geral, <b>dois objetos simétricos</b>; em \(\dfrac{k}{x}\) há um só. Num problema, identifica a função, usa os dados para determinar \(a\) ou \(k\) e responde.`,
 ex:H.ex(T`O ponto \((2,12)\) pertence ao gráfico de \(f(x)=ax^2\). Qual é o valor de \(a\)? Para que objetos \(f(x)=27\)?`,[T`\(12=a\times2^2\ \Rightarrow\ a=3\)`,T`\(3x^2=27\ \Rightarrow\ x^2=9\ \Rightarrow\ x=\pm3\)`],T`\(a=3\); os objetos são \(-3\) e \(3\).`),
 warn:T`Não existe \(x\) com \(ax^2<0\) quando \(a>0\): a equação \(x^2=-4\) é impossível em \(\mathbb{R}\).`}
];
RS.mount({title:'Função quadrática e proporcionalidade inversa',sub:'9.º ano · cartões de estudo',cards,bar:'.mode'});
})();
