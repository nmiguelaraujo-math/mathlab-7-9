/* MathLab 7–9 · Resumo · Inequações do 1.º grau (9.º ano) · V1 */
(function(){'use strict';
const T=String.raw,RS=window.MathLabResumo;if(!RS)return;const H=RS.h,S=RS.svg;
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[ri(0,a.length-1)],gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const fr=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;n/=g;d/=g;return d===1?String(n):'\\frac{'+n+'}{'+d+'}'};
/* reta numérica: ponto em p (0..6 posição), fechado/aberto, sentido */
function line(label,closed,dir){const W=240,H2=64,x0=14,x1=226,px=x0+(x1-x0)*(dir>0?.45:.55);let s=`<svg viewBox="0 0 ${W} ${H2}" width="${W}" height="${H2}" role="img" aria-label="Reta numérica" xmlns="http://www.w3.org/2000/svg"><rect width="${W}" height="${H2}" fill="#fff" rx="8"/>`+S.ln(x0,38,x1,38,2)+`<path d="M${x1},38 l-7,-4 v8 z" fill="#23364b"/>`;
 const xa=dir>0?px:x0,xb=dir>0?x1-6:px;s+=S.ln(xa,38,xb,38,6,'#315ee7');s+=`<circle cx="${px}" cy="38" r="6" fill="${closed?'#315ee7':'#fff'}" stroke="#315ee7" stroke-width="2.5"/>`+S.tx(px,60,label,{fs:13,b:1});return s+'</svg>'}
const row=(...a)=>`<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${a.join('')}</div>`;
const dynI=()=>{const a=pick([-4,-3,-2,2,3,4,5]),b=ri(-8,8),c=ri(-12,12),op=pick(['<','\\leq','>','\\geq']),flip={'<':'>','\\leq':'\\geq','>':'<','\\geq':'\\leq'};
 const n=c-b,o2=a<0?flip[op]:op,v=fr(n,a),closed=/eq/.test(o2),rightward=/^(>|\\geq)$/.test(o2),sgn=b<0?'-'+(-b):'+'+b;
 const sol=rightward?(closed?'\\left[':']')+v+',+\\infty\\left[':']-\\infty,'+v+(closed?'\\right]':'\\left[');
 return `<div>\\(${a}x${sgn}${op==='<'?'<':op==='>'?'>':op}${c}\\)</div><ol><li>\\(${a}x${op==='<'?'<':op==='>'?'>':op}${n}\\)</li><li>Dividir por \\(${a}\\)${a<0?' (<b>número negativo</b>: o sentido inverte-se)':''}: \\(x${o2==='<'?'<':o2==='>'?'>':o2}${v}\\)</li></ol><div class="mlr-ans">Resposta: \\(S=${sol.replace('\\left[','[').replace('\\right]',']')}\\)</div>`};
const cards=[
{id:'def',ic:'⚖️',t:'O que é uma inequação do 1.º grau',short:'Inequações',
 key:T`Uma <b>inequação</b> compara duas expressões com <b>\(\lt\)</b>, <b>\(\leq\)</b>, <b>\(\gt\)</b> ou <b>\(\geq\)</b>. Reduz-se à forma \(ax\lt b\) (ou com outro sinal). A sua solução é um <b>conjunto de números</b>, normalmente um <b>intervalo</b>, e não um só número.`,
 ex:H.ex(T`Resolve \(2x-3<5\).`,[T`\(2x<8\)`,T`\(x<4\)`],T`\(S=]-\infty,4[\)`)},
{id:'princ',ic:'🔄',t:'Princípios de equivalência: o sinal inverte-se?',short:'Princípios',
 key:T`Somar ou subtrair o mesmo número aos dois membros <b>mantém</b> o sentido. Multiplicar ou dividir por um número <b>positivo</b> <b>mantém</b> o sentido. Multiplicar ou dividir por um número <b>negativo</b> <b>inverte</b> o sentido da desigualdade.`,
 formula:H.formula(T`\(-2x<6\ \Longleftrightarrow\ x>-3\)`),
 ex:H.ex(T`Resolve \(-3x+1\geq10\).`,[T`\(-3x\geq9\)`,T`Dividir por \(-3\): inverte-se o sentido, \(x\leq-3\)`],T`\(S=]-\infty,-3]\)`),
 warn:T`O erro mais comum: dividir por um número negativo e <b>esquecer</b> de inverter o sinal.`,dyn:dynI},
{id:'reta',ic:'📏',t:'Intervalos e representação na reta',short:'Intervalos',
 key:T`Extremo <b>incluído</b> (\(\leq\),\(\geq\)): bolinha <b>cheia</b> e parêntese reto <b>\([\ ]\)</b>. Extremo <b>excluído</b> (\(\lt\),\(\gt\)): bolinha <b>vazia</b> e parêntese <b>\(]\ [\)</b>. O símbolo \(\infty\) fica sempre com parêntese aberto.`,
 fig:H.fig(row(line('x ≥ 2',true,1),line('x < 2',false,-1)),'\\(x\\geq2\\Rightarrow[2,+\\infty[\\) &nbsp;·&nbsp; \\(x<2\\Rightarrow]-\\infty,2[\\)'),
 ex:H.ex(T`Escreve em forma de intervalo: \(-1\leq x<5\).`,[T`\(-1\) está incluído e \(5\) está excluído`],T`\([-1,5[\)`),
 warn:T`\(\infty\) nunca é «incluído»: escreve \(]-\infty,3]\), e não \([-\infty,3]\).`},
{id:'prob',ic:'📝',t:'Problemas com inequações',short:'Problemas',
 key:T`Traduz expressões como «no máximo» (\(\leq\)), «pelo menos» (\(\geq\)), «mais de» (\(\gt\)) e «menos de» (\(\lt\)). Resolve e interpreta: a resposta tem de fazer sentido no contexto (por exemplo, o número de pessoas é um inteiro não negativo).`,
 ex:H.ex(T`Uma entrada custa \(4\) € e há uma taxa fixa de \(10\) €. Com \(50\) €, quantas entradas se podem comprar, no máximo?`,[T`\(4n+10\leq50\)`,T`\(4n\leq40\ \Rightarrow\ n\leq10\)`],T`No máximo \(10\) entradas.`)}
];
RS.mount({title:'Inequações do 1.º grau',sub:'9.º ano · cartões de estudo',cards,bar:'.mode-switch'});
})();
