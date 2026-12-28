/* MathLab 7–9 · Operações com números reais · código original do módulo (Operacoes_reais_V3.html) extraído sem alterações (apenas acrescentada a linha de exportação) + adaptador para a Ficha global.
   Requer MathLab_sandbox_V1.js e MathLab_adaptador_V1.js */
(function(root){'use strict';
const SB=root.MathLabSandbox.make();const A=root.MathLabAdapt;
/* ── original: script da página Operacoes_reais_V3.html (cortado antes do arranque da interface; acrescentada a exportação window.__reais) ── */
(function(document,window){

(()=>{'use strict';
const ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,pick=a=>a[ri(0,a.length-1)],shuffle=a=>{const b=[...a];for(let i=b.length-1;i;i--){const j=ri(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1};
const fmt=n=>{if(Object.is(n,-0)||Math.abs(n)<1e-11)return'0';return String(Number(n.toFixed(10))).replace('.',',')};
const S=(math,reason='',warning=false)=>({math,reason,warning});
function E(prompt,statement,answer,steps,o={}){return{prompt,statement,answer,steps,visual:o.visual||'',choices:o.choices||null,correct:o.correct??null,family:o.family||'',calculator:o.calculator||false}}
function MC(prompt,statement,correct,wrong,steps,family,visual=''){let opts=[...new Set([correct,...wrong])];while(opts.length<4){const x=String(ri(-9,20));if(!opts.includes(x))opts.push(x)}opts=shuffle(opts.slice(0,4));return E(prompt,statement,correct,steps,{family,choices:opts,correct:opts.indexOf(correct),visual})}
function simpSquare(n){let s=1,r=n;for(let k=2;k*k<=r;k++){while(r%(k*k)===0){s*=k;r/=k*k}}return{s,r}}
function simpCube(n){const sign=n<0?-1:1;let r=Math.abs(n),s=1;for(let k=2;k*k*k<=r;k++){while(r%(k*k*k)===0){s*=k;r/=k*k*k}}return{s:s*sign,r}}
const cs=(c,r)=>c===1?`\\sqrt{${r}}`:`${c}\\sqrt{${r}}`;
function rootTerm(c,r,index=2){if(c===0)return'0';if(r===1)return String(c);const root=index===2?`\\sqrt{${r}}`:`\\sqrt[3]{${r}}`;if(c===1)return root;if(c===-1)return`-${root}`;return`${c}${root}`}
function sumTerms(terms,constant=0){const pieces=[];if(constant!==0)pieces.push(String(constant));for(const [c,r,index=2] of terms){if(!c)continue;const abs=rootTerm(Math.abs(c),r,index);if(!pieces.length)pieces.push(c<0?`-${abs}`:abs);else pieces.push(c<0?`-${abs}`:`+${abs}`)}return pieces.join('')||'0'}
function signed(n){return n<0?`(${n})`:String(n)}
const sfBases=[2,3,5,6,7,10,11,13];

function rootForm(level){
  const cube=level===3&&Math.random()<.28;
  if(cube){const s=ri(2,level===3?6:4),r=pick([2,3,4,5,6,7,10]),n=s**3*r,ans=rootTerm(s,r,3);return E('Escreve na forma \\(a\\sqrt[3]{b}\\), com \\(b\\) tão pequeno quanto possível.',`\\sqrt[3]{${n}}`,ans,[S(`\\sqrt[3]{${n}}=\\sqrt[3]{${s**3}\\times${r}}`,'Decompõe-se o radicando, procurando um cubo perfeito.'),S(`=\\sqrt[3]{${s**3}}\\sqrt[3]{${r}}`,'Aplica-se a propriedade do produto.'),S(`=${ans}`)],{family:'forma-cubica'})}
  const r=pick(sfBases),s=ri(2,level===1?7:level===2?10:15),n=s*s*r,ans=rootTerm(s,r);return E('Escreve na forma \\(a\\sqrt b\\), com \\(a\\) e \\(b\\) inteiros e \\(b\\) tão pequeno quanto possível.',`\\sqrt{${n}}`,ans,[S(`\\sqrt{${n}}=\\sqrt{${s*s}\\times${r}}`,'Procura-se o maior fator quadrado perfeito.'),S(`=\\sqrt{${s*s}}\\sqrt{${r}}`,'Aplica-se a propriedade do produto.'),S(`=${ans}`)],{family:`forma-quadratica-${r}`})
}

function rootOps(level){
  const type=pick(level===1?['product2','quotient2']:level===2?['product2','quotient2','coeff2','product3']:['coeff2','quotient2','product3','quotient3','mixedPower']);
  if(type==='product2'){const a=pick(sfBases.slice(0,5)),k=ri(2,level===1?6:10),b=a*k*k,ans=a*k;return E('Calcula, utilizando as propriedades das raízes.',`\\sqrt{${a}}\\times\\sqrt{${b}}`,String(ans),[S(`=\\sqrt{${a}\\times${b}}`,'Produto de raízes quadradas.'),S(`=\\sqrt{${ans*ans}}`),S(`=${ans}`)],{family:'produto-raizes-quadradas'})}
  if(type==='quotient2'){const q=pick([2,3,5,6,7]),k=ri(2,level===1?8:12),num=q*k*k,ans=k;return E('Calcula, utilizando as propriedades das raízes.',`\\frac{\\sqrt{${num}}}{\\sqrt{${q}}}`,String(ans),[S(`=\\sqrt{\\frac{${num}}{${q}}}`,'Quociente de raízes quadradas.'),S(`=\\sqrt{${k*k}}`),S(`=${ans}`)],{family:'quociente-raizes-quadradas'})}
  if(type==='coeff2'){const a=ri(2,7),b=pick(sfBases.slice(0,6)),c=ri(2,9),d=b*c*c,ans=a*b*c;return E('Calcula e apresenta o resultado simplificado.',`${cs(a,b)}\\times\\sqrt{${d}}`,String(ans),[S(`=${a}\\sqrt{${b}\\times${d}}`),S(`=${a}\\sqrt{${(b*c)**2}}`),S(`=${ans}`)],{family:'produto-com-coeficiente'})}
  if(type==='product3'){const a=pick([2,3,4,5,7]),k=ri(2,7),b=a*a*k**3,ans=a*k;return E('Calcula, utilizando as propriedades das raízes cúbicas.',`\\sqrt[3]{${a}}\\times\\sqrt[3]{${b}}`,String(ans),[S(`=\\sqrt[3]{${a}\\times${b}}`),S(`=\\sqrt[3]{${ans**3}}`),S(`=${ans}`)],{family:'produto-raizes-cubicas'})}
  if(type==='quotient3'){const q=pick([2,3,5]),k=ri(2,7),num=q*k**3;return E('Calcula, utilizando as propriedades das raízes cúbicas.',`\\frac{\\sqrt[3]{${num}}}{\\sqrt[3]{${q}}}`,String(k),[S(`=\\sqrt[3]{\\frac{${num}}{${q}}}`),S(`=\\sqrt[3]{${k**3}}`),S(`=${k}`)],{family:'quociente-raizes-cubicas'})}
  const a=pick([2,3,5]),p=ri(2,4),ans=a**p;return E('Calcula sem utilizar calculadora.',`(\\sqrt{${a}})^{${2*p}}`,String(ans),[S(`=(\\sqrt{${a}}^2)^{${p}}`,'Agrupam-se os fatores dois a dois.'),S(`=${a}^{${p}}`),S(`=${ans}`)],{family:'potencia-de-raiz'})
}

function expressions(level){
  if(level===1){const r=pick(sfBases.slice(0,6)),a=ri(2,7),b=ri(1,6),c=ri(1,5),coef=a-b+c,statement=`${cs(a,r)}-${cs(b,r)}+${cs(c,r)}`;return E('Calcula e simplifica.',statement,rootTerm(coef,r),[S(`=(${a}-${b}+${c})\\sqrt{${r}}`,'Reduzem-se os termos semelhantes.'),S(`=${rootTerm(coef,r)}`)],{family:'termos-semelhantes'})}
  const type=pick(level===2?['hiddenLike','distribute','conjugate','pi']:['multiRadical','nested','fraction','cubeMix','piPower','cancellation']);
  if(type==='hiddenLike'){const r=pick(sfBases.slice(0,5)),s1=ri(2,6),s2=ri(2,7),a=ri(1,4),b=ri(1,4),n1=s1*s1*r,n2=s2*s2*r,coef=a*s1-b*s2;return E('Calcula e apresenta o resultado simplificado.',`${cs(a,n1)}-${cs(b,n2)}`,rootTerm(coef,r),[S(`=${rootTerm(a*s1,r)}-${rootTerm(b*s2,r)}`,'Simplificam-se primeiro os radicais.'),S(`=${rootTerm(coef,r)}`,'Reduzem-se os termos semelhantes.')],{family:'termos-ocultos'})}
  if(type==='distribute'){const r=pick(sfBases.slice(0,6)),a=ri(2,6),b=ri(1,7),sign=Math.random()<.5?-1:1,constant=a*r,coef=a*sign*b,inside=sign<0?`\\sqrt{${r}}-${b}`:`\\sqrt{${r}}+${b}`;return E('Calcula e simplifica.',`${cs(a,r)}(${inside})`,sumTerms([[coef,r]],constant),[S(`=${cs(a,r)}\\times\\sqrt{${r}}${sign<0?'-':'+'}${a*b}\\sqrt{${r}}`,'Aplica-se a propriedade distributiva.'),S(`=${constant}${coef<0?'-':'+'}${rootTerm(Math.abs(coef),r)}`)],{family:'distributiva'})}
  if(type==='conjugate'){const r=pick([2,3,5,6,7,10,11]),a=ri(1,5),ans=r-a*a;return E('Calcula e simplifica.',`(\\sqrt{${r}}-${a})(\\sqrt{${r}}+${a})`,String(ans),[S(`=(\\sqrt{${r}})^2-${a}^2`,'Aplica-se o produto da diferença pela soma.'),S(`=${r}-${a*a}`),S(`=${ans}`)],{family:'conjugados'})}
  if(type==='pi'){const a=ri(2,8),b=ri(1,6),c=ri(-5,5),coef=a-b,statement=`${a}\\pi-(${c}+${b}\\pi)`,piPart=coef===0?'':coef===1?'\\pi':coef===-1?'-\\pi':`${coef}\\pi`,constant=-c,answer=piPart?(constant===0?piPart:`${piPart}${constant>0?'+':''}${constant}`):String(constant);return E('Calcula e simplifica.',statement,answer,[S(`=${a}\\pi-${c}-${b}\\pi`,'Retiram-se os parênteses, alterando os sinais.'),S(`=${answer}`,'Reduzem-se os termos semelhantes.')],{family:'expressoes-pi'})}
  if(type==='multiRadical'){const r=pick(sfBases.slice(0,5)),s1=ri(2,6),s2=ri(2,6),a=ri(1,4),b=ri(1,4),c=ri(1,5),n1=s1*s1*r,n2=s2*s2*r,coef=a*s1-b*s2+c;return E('Calcula e simplifica completamente.',`${cs(a,n1)}-${cs(b,n2)}+${cs(c,r)}`,rootTerm(coef,r),[S(`=${rootTerm(a*s1,r)}-${rootTerm(b*s2,r)}+${rootTerm(c,r)}`,'Simplificam-se todas as raízes.'),S(`=(${a*s1}-${b*s2}+${c})\\sqrt{${r}}`),S(`=${rootTerm(coef,r)}`)],{family:'varios-radicais'})}
  if(type==='nested'){const r=pick([2,3,5,6,7]),a=ri(1,4),b=ri(1,5),extra=a*b,constant=r,statement=`\\sqrt{${r}}(\\sqrt{${r}}-${a})+${cs(extra,r)}`;return E('Calcula e simplifica completamente.',statement,sumTerms([[extra-a,r]],constant),[S(`=${r}-${cs(a,r)}+${cs(extra,r)}`,'Aplica-se a propriedade distributiva.'),S(`=${sumTerms([[extra-a,r]],constant)}`,'Reduzem-se os termos semelhantes.')],{family:'distributiva-e-reducao'})}
  if(type==='fraction'){const r=pick([2,3,5,6,7]),a=ri(2,6),b=ri(2,6),constant=a*b,statement=`\\frac{${a}}{\\sqrt{${r}}}\\times${cs(b,r)}`;return E('Calcula e simplifica.',statement,String(constant),[S(`=${a*b}\\times\\frac{\\sqrt{${r}}}{\\sqrt{${r}}}`,'Associam-se os fatores racionais e os fatores com a mesma raiz.'),S(`=${a*b}\\times1`),S(`=${constant}`)],{family:'cancelamento-com-raiz'})}
  if(type==='cubeMix'){const r=pick([2,3,4,5]),s=ri(2,5),n=s**3*r,a=ri(1,4),b=ri(1,4),coef=a*s-b;return E('Calcula e simplifica completamente.',`${a}\\sqrt[3]{${n}}-${b}\\sqrt[3]{${r}}`,rootTerm(coef,r,3),[S(`=${rootTerm(a*s,r,3)}-${rootTerm(b,r,3)}`,'Extrai-se o cubo perfeito do primeiro radical.'),S(`=${rootTerm(coef,r,3)}`)],{family:'radicais-cubicos-semelhantes'})}
  if(type==='piPower'){const a=ri(1,4),b=ri(1,4),c=ri(1,4),coef=a-b,constant=c+1,statement=`${a}\\pi-(${b}\\pi-${c})+(\\sqrt{${pick([4,9,16])}})^0`,piPart=coef===0?'':coef===1?'\\pi':coef===-1?'-\\pi':`${coef}\\pi`,answer=piPart?`${piPart}+${constant}`:String(constant);return E('Calcula e simplifica.',statement,answer,[S(`=${a}\\pi-${b}\\pi+${c}+1`,'Retiram-se os parênteses e calcula-se a potência de expoente zero.'),S(`=${answer}`)],{family:'pi-e-potencias'})}
  const r=pick([2,3,5,6,7]),a=ri(2,5),statement=`${cs(a,r)}(\\sqrt{${r}}-1)+${cs(a,r)}`;return E('Calcula e simplifica. Procura uma estratégia eficiente.',statement,String(a*r),[S(`=${cs(a,r)}\\times\\sqrt{${r}}-${cs(a,r)}+${cs(a,r)}`),S(`=${a*r}`,'Os dois termos irracionais são simétricos e anulam-se.')],{family:'anulacao-inteligente'})
}

function approx(level){
  const n=pick([2,3,5,6,7,10,11,13,17,19]),digits=level===1?1:level===2?2:pick([2,3]),v=Math.sqrt(n);
  if(level===1){const ans=Number(v.toFixed(digits));return E(`Determina uma aproximação de \\(\\sqrt{${n}}\\) às décimas.`,`\\sqrt{${n}}`,fmt(ans),[S(`${Math.floor(v)}<\\sqrt{${n}}<${Math.ceil(v)}`,'Faz-se primeiro uma estimativa.'),S(`\\sqrt{${n}}\\approx${fmt(ans)}`,'Arredonda-se apenas no final.')],{family:'aproximacao-direta',calculator:true})}
  if(level===2){const a=ri(2,6),value=a*v,ans=Number(value.toFixed(digits));return E(`Determina uma aproximação às centésimas.`,`${cs(a,n)}`,fmt(ans),[S(`\\sqrt{${n}}\\approx${fmt(Number(v.toFixed(4)))}`),S(`${cs(a,n)}\\approx${a}\\times${fmt(Number(v.toFixed(4)))}`),S(`\\approx${fmt(ans)}`,'Arredonda-se o resultado final às centésimas.')],{family:'aproximacao-expressao',calculator:true})}
  const a=ri(2,5),low=Number((v-0.0005).toFixed(3)),high=Number((v+0.0005).toFixed(3)),L=Number((3-a*high).toFixed(4)),H=Number((3-a*low).toFixed(4));return E(`Sabendo que \\(${fmt(low)}<\\sqrt{${n}}<${fmt(high)}\\), enquadra o valor da expressão.`,`3-${cs(a,n)}`,`\(${fmt(L)}<3-${cs(a,n)}<${fmt(H)}\)`,[S(`${fmt(-a*high)}<-${cs(a,n)}<${fmt(-a*low)}`,'Ao multiplicar por um número negativo, invertem-se as desigualdades.'),S(`${fmt(L)}<3-${cs(a,n)}<${fmt(H)}`)],{family:'enquadramento-negativo'})
}

function svgMath(value){return String(value).replace(/\\sqrt\[3\]\{([^{}]+)\}/g,'∛$1').replace(/\\sqrt\{([^{}]+)\}/g,'√$1').replace(/\\pi/g,'π').replace(/\\text\{([^{}]*)\}/g,' $1').replace(/\\,/g,' ')}
function squarePairSVG(big,small){big=svgMath(big);small=svgMath(small);return`<svg viewBox="0 0 560 300" role="img" aria-label="Dois quadrados unidos"><rect x="70" y="35" width="220" height="220" fill="#b9dcff" stroke="#2459d3" stroke-width="4"/><rect x="290" y="135" width="120" height="120" fill="#f8b7c5" stroke="#c43b62" stroke-width="4"/><text x="180" y="140" text-anchor="middle" font-size="20">lado: ${big}</text><text x="350" y="205" text-anchor="middle" font-size="18">lado: ${small}</text></svg>`}
function triangleSVG(side,height){side=svgMath(side);height=svgMath(height);return`<svg viewBox="0 0 560 310" role="img" aria-label="Triângulo"><polygon points="280,35 75,260 485,260" fill="#ffd77c" stroke="#c17a00" stroke-width="4"/><line x1="280" y1="35" x2="280" y2="260" stroke="#617086" stroke-width="2" stroke-dasharray="8 7"/><text x="165" y="145" font-size="19">${side}</text><text x="385" y="145" font-size="19">${side}</text><text x="300" y="155" font-size="19">h = ${height}</text></svg>`}
function ringSVG(R,r){R=svgMath(R);r=svgMath(r);return`<svg viewBox="0 0 520 330" role="img" aria-label="Coroa circular"><circle cx="260" cy="165" r="135" fill="#9ed6ff" stroke="#2459d3" stroke-width="4"/><circle cx="260" cy="165" r="62" fill="#fff" stroke="#2459d3" stroke-width="4"/><line x1="260" y1="165" x2="395" y2="165" stroke="#17243b" stroke-width="3"/><line x1="260" y1="165" x2="260" y2="103" stroke="#17243b" stroke-width="3"/><text x="325" y="153" font-size="18">R = ${R}</text><text x="270" y="128" font-size="18">r = ${r}</text></svg>`}
function trapezoidSVG(B,b,h){B=svgMath(B);b=svgMath(b);h=svgMath(h);return`<svg viewBox="0 0 620 300" role="img" aria-label="Trapézio retângulo"><polygon points="70,245 510,245 510,65 230,65" fill="#c9b6f6" stroke="#6947b8" stroke-width="4"/><line x1="400" y1="65" x2="400" y2="245" stroke="#617086" stroke-width="2" stroke-dasharray="8 7"/><text x="290" y="275" font-size="19">${B}</text><text x="300" y="52" font-size="19">${b}</text><text x="412" y="160" font-size="19">${h}</text></svg>`}
function problems(level){
  const types=level===1?['squares','triangle']:level===2?['squares','triangle','ring','trapezoid']:['squares','triangle','ring','trapezoid','comparison'];const type=pick(types);
  if(type==='squares'){const r=pick([2,3,5]),a=ri(2,5),b=ri(1,a-1),big=rootTerm(a,r),small=rootTerm(b,r),area=(a*a+b*b)*r,per=4*a*Math.sqrt(r)+2*b*Math.sqrt(r),coef=4*a+2*b;return E(`A figura é formada por dois quadrados unidos ao longo de um lado completo do quadrado menor. Os lados medem, respetivamente, \\(${big}\\) cm e \\(${small}\\) cm. Determina o perímetro da figura, na forma simplificada.`,'',`${rootTerm(coef,r)}\\text{ cm}`,[S(`P=4(${big})+4(${small})-2(${small})`,'Somam-se os perímetros e retiram-se as duas ocorrências do lado comum.'),S(`P=${rootTerm(4*a,r)}+${rootTerm(2*b,r)}`),S(`P=${rootTerm(coef,r)}\\text{ cm}`)],{family:'problema-quadrados',visual:squarePairSVG(big,small)})}
  if(type==='triangle'){const r=pick([2,3,5]),H=ri(2,5),h=rootTerm(H,r),base=ri(3,8),areaTex=`\\frac{${base}\\times${h}}2`,coef=H*base,answer=coef%2===0?`${rootTerm(coef/2,r)}\\text{ cm}^2`:`\\frac{${rootTerm(coef,r)}}2\\text{ cm}^2`;return E(`Um triângulo tem base ${base} cm e altura \\(${h}\\) cm. Determina a sua área em valor exato.`,'',answer,[S(`A=\\frac{b\\times h}{2}`),S(`A=${areaTex}`),S(`A=${answer}`)],{family:'problema-triangulo',visual:triangleSVG('lados iguais',`${h} cm`)})}
  if(type==='ring'){const r=pick([2,3,5]),A=ri(2,5),B=ri(1,A-1),R=rootTerm(A,r),inner=rootTerm(B,r),coef=(A*A-B*B)*r;return E(`Uma coroa circular tem raio exterior \\(${R}\\) cm e raio interior \\(${inner}\\) cm. Determina a sua área exata.`,'',`${coef}\\pi\\text{ cm}^2`,[S(`A=\\pi R^2-\\pi r^2`),S(`A=\\pi(${R})^2-\\pi(${inner})^2`),S(`A=${A*A*r}\\pi-${B*B*r}\\pi`),S(`A=${coef}\\pi\\text{ cm}^2`)],{family:'problema-coroa',visual:ringSVG(`${R} cm`,`${inner} cm`)})}
  if(type==='trapezoid'){const r=pick([2,3,5]),A=ri(3,7),B=ri(1,A-1),H=ri(2,5),big=rootTerm(A,r),small=rootTerm(B,r),h=rootTerm(H,r),sum=A+B,area=sum*H*r/2,ans=Number.isInteger(area)?`${area}\\text{ cm}^2`:`${fmt(area)}\\text{ cm}^2`;return E(`O trapézio retângulo tem bases \\(${big}\\) cm e \\(${small}\\) cm e altura \\(${h}\\) cm. Determina a sua área.`,'',ans,[S(`A=\\frac{(B+b)h}{2}`),S(`A=\\frac{(${big}+${small})${h}}2`),S(`A=\\frac{${cs(sum,r)}\\times${cs(H,r)}}{2}`),S(`A=${ans}`)],{family:'problema-trapezio',visual:trapezoidSVG(`${big} cm`,`${small} cm`,`${h} cm`)})}
  const n=pick([2,3,5,6,7]),a=ri(2,5),b=ri(1,5),exact=a*Math.sqrt(n)+b,approx=Number(exact.toFixed(2)),proposalB=Number((approx+pick([-.15,-.12,.12,.15])).toFixed(2)),answer=exact>proposalB?'Proposta A':'Proposta B';return E(`Uma empresa dispõe de duas propostas para uma peça. Na proposta A, o comprimento é \\(${cs(a,n)}+${b}\\) cm. Na proposta B, o comprimento indicado é ${fmt(proposalB)} cm. Determina qual é maior, apresentando os cálculos necessários.`,'',answer,[S(`${cs(a,n)}+${b}\\approx${fmt(approx)}\\text{ cm}`,'Calcula-se uma aproximação apenas para efetuar a comparação.'),S(`${fmt(approx)}${exact>proposalB?'>':'<'}${fmt(proposalB)}`),S(`\\text{A ${answer} apresenta o maior comprimento.}`)],{family:'problema-comparacao',calculator:true})
}

function selection(level){
  const type=pick(level===1?['equivalent','rule','simpleError']:level===2?['equivalent','rational','error','geometry']:['rational','error','bounds','twoTrue','geometryHard','efficient']);
  if(type==='equivalent'){const r=pick([2,3,5,6,7]),a=ri(1,4),correct=String(r+a*a-2*a*Math.sqrt(r));const ctex=`${r+a*a}-${rootTerm(2*a,r)}`;return MC(`Seleciona a expressão equivalente a \\((\\sqrt{${r}}-${a})^2\\).`,'',ctex,[`${r+a*a}+${rootTerm(2*a,r)}`,`${r-a*a}`,`${r+a*a}-${rootTerm(a,r)}`],[S(`(\\sqrt{${r}}-${a})^2=${r}-${rootTerm(2*a,r)}+${a*a}`),S(`=${ctex}`)],'selecao-caso-notavel')}
  if(type==='rule')return MC('Seleciona a igualdade verdadeira.','',`\\sqrt{12}\\times\\sqrt3=6`,[`\\sqrt{12}+\\sqrt3=\\sqrt{15}`,`\\sqrt{12}\\times\\sqrt3=\\sqrt{15}`,`\\sqrt{12}-\\sqrt3=\\sqrt9`],[S(`\\sqrt{12}\\times\\sqrt3=\\sqrt{36}=6`)],'selecao-propriedade');
  if(type==='simpleError')return MC('Um aluno escreveu \\(\\sqrt{18}=9\\sqrt2\\). Qual foi o erro?','',`confundiu a raiz quadrada de 9 com o número 9`,['somou os fatores do radicando','trocou uma raiz quadrada por uma cúbica','não existe qualquer erro'],[S(`\\sqrt{18}=\\sqrt{9\\times2}=3\\sqrt2`,'A raiz quadrada de 9 é 3.')],'selecao-erro-simples');
  if(type==='rational'){const correct=`(\\sqrt5-2)(\\sqrt5+2)`;return MC('Qual das expressões representa um número racional?', '',correct,[`\\sqrt2+\\sqrt8`,`\\sqrt{12}-\\sqrt3`,`\\pi-\\sqrt2`],[S(`${correct}=5-4=1`),S(`\\sqrt2+\\sqrt8=3\\sqrt2`),S(`\\sqrt{12}-\\sqrt3=\\sqrt3`)],'selecao-racional')}
  if(type==='error'){const correct='Passagem 2';return MC('Em que passagem foi cometido o primeiro erro?',`\\begin{aligned}\\sqrt{12}+\\sqrt{27}&=2\\sqrt3+3\\sqrt3&&\\text{(1)}\\\\&=5\\sqrt6&&\\text{(2)}\\\\&\\approx12,25&&\\text{(3)}\\end{aligned}`,correct,['Passagem 1','Passagem 3','Não existe erro'],[S(`2\\sqrt3+3\\sqrt3=5\\sqrt3`,'Na passagem 2, somaram-se incorretamente os radicandos.',true)],'selecao-primeiro-erro')}
  if(type==='geometry'){const r=pick([2,3,5]),a=ri(2,5),side=rootTerm(a,r),correct=`${a*a*r}\\text{ cm}^2`;return MC(`Um quadrado tem lado \\(${side}\\) cm. Qual é a sua área?`,'',correct,[`${2*a*r}\\text{ cm}^2`,`${a*a}\\sqrt{${r}}\\text{ cm}^2`,`${4*a}\\sqrt{${r}}\\text{ cm}^2`],[S(`A=(${side})^2=${a*a*r}\\text{ cm}^2`)],'selecao-geometria')}
  if(type==='bounds'){const n=2,a=2,correct=`0,17<3-2\\sqrt2<0,172`;return MC('Sabendo que \\(1,414<\\sqrt2<1,415\\), qual é o enquadramento correto?','',correct,[`0,172<3-2\\sqrt2<0,17`,`0,17<3-2\\sqrt2<0,17`,`0,17<3-\\sqrt2<0,172`],[S(`-2,83<-2\\sqrt2<-2,828`,'Multiplica-se por -2 e invertem-se as desigualdades.'),S(`0,17<3-2\\sqrt2<0,172`)],'selecao-enquadramento')}
  if(type==='twoTrue'){const opts=shuffle([`\\sqrt2+\\sqrt8=3\\sqrt2`,`(\\sqrt3)^4=9`,`\\sqrt5+\\sqrt5=\\sqrt{10}`,`\\sqrt{18}\div\\sqrt2=9`]);const correct='São verdadeiras as igualdades \\(\\sqrt2+\\sqrt8=3\\sqrt2\\) e \\((\\sqrt3)^4=9\\).';return E('Seleciona as duas afirmações verdadeiras.','',correct,[S(`\\sqrt2+\\sqrt8=\\sqrt2+2\\sqrt2=3\\sqrt2`),S(`(\\sqrt3)^4=((\\sqrt3)^2)^2=9`),S(`\\sqrt5+\\sqrt5=2\\sqrt5\\neq\\sqrt{10}`),S(`\\sqrt{18}\div\\sqrt2=\\sqrt9=3\\neq9`)],{family:'selecao-duas-verdadeiras',choices:opts,correct:opts.map((v,i)=>[String.raw`\sqrt2+\sqrt8=3\sqrt2`,String.raw`(\sqrt3)^4=9`].includes(v)?i:-1).filter(i=>i>=0)})}
  if(type==='geometryHard'){const correct=`\\frac{13}{4}\\pi`;return MC('Uma coroa circular tem diâmetro exterior 4 cm e raio interior \\(\\frac{\\sqrt3}{2}\\) cm. Qual é a sua área?','',correct,[`\\frac54\\pi`,`\\frac{13}{2}\\pi`,`4\\pi-\\frac{\\sqrt3}{2}`],[S(`R=2,\\quad r=\\frac{\\sqrt3}{2}`),S(`A=\\pi(2^2)-\\pi(\\frac{\\sqrt3}{2})^2`),S(`A=4\\pi-\\frac34\\pi=\\frac{13}{4}\\pi`)],'selecao-geometria-dificil')}
  return MC('Qual é a forma mais eficiente de calcular a expressão?',`7\\sqrt3-2(\\sqrt3+4)-5\\sqrt3+8`,'aplicar a distributiva e reduzir termos semelhantes',['aproximar primeiro \\(\\sqrt3\\)','somar os radicandos','elevar toda a expressão ao quadrado'],[S(`7\\sqrt3-2\\sqrt3-8-5\\sqrt3+8=0`)],'selecao-estrategia')
}

function sanitize(e){const fields=['statement','answer'];for(const f of fields)e[f]=String(e[f]??'').replace(/--/g,'+').replace(/\+\-/g,'-');e.steps=e.steps.filter(Boolean).map(s=>({...s,math:String(s.math).replace(/--/g,'+').replace(/\+\-/g,'-')}));return e}
const generators={rootForm,rootOps,expressions,approx,problems,selection};
const names={rootForm:'Escrever na forma a√b',rootOps:'Produto e quociente de raízes',expressions:'Calcular e simplificar',approx:'Valores aproximados',problems:'Problemas',selection:'Seleção e análise de erros'};
let recent=[];
function generate(category,level){
 const pools={mixed:level===1?['rootForm','rootOps','expressions','problems','selection']:level===2?['rootForm','rootOps','expressions','expressions','approx','problems','selection']:['rootForm','rootOps','expressions','expressions','expressions','approx','problems','problems','selection','selection']};
 let key=category==='mixed'?pick(pools.mixed):category;
 let e=sanitize(generators[key](level)),tries=0;
 while(recent.includes(e.family)&&tries++<12){key=category==='mixed'?pick(pools.mixed):category;e=sanitize(generators[key](level))}
 recent=[e.family,...recent].slice(0,4);
 return {...e,level,category:key};
}
const rules=`<ul><li>Se \\(a\\geq0\\), então \\((\\sqrt a)^2=a\\) e \\(\\sqrt{a^2}=|a|\\).</li><li>Para \\(a,b\\geq0\\), \\(\\sqrt a\\sqrt b=\\sqrt{ab}\\).</li><li>Para \\(a\\geq0\\) e \\(b>0\\), \\(\dfrac{\\sqrt a}{\\sqrt b}=\\sqrt{\dfrac ab}\\).</li><li>Para quaisquer números reais \\(a\\) e \\(b\\), \\(\\sqrt[3]a\\sqrt[3]b=\\sqrt[3]{ab}\\).</li><li>Só se adicionam ou subtraem diretamente radicais semelhantes: \\(a\\sqrt n+b\\sqrt n=(a+b)\\sqrt n\\).</li><li>Antes de reduzir termos semelhantes, simplificam-se os radicais.</li><li>As propriedades comutativa, associativa e distributiva mantêm-se em \\(\\mathbb R\\).</li><li>Num cálculo aproximado, deve conservar-se precisão suficiente e arredondar apenas no final.</li></ul><p class="note">O valor exato mantém raízes e \\(\\pi\\). Só se usa uma aproximação decimal quando ela é pedida ou necessária para comparar valores.</p>`;

const groups={radicals:{title:'Radicais e propriedades',desc:'Simplificação, produtos, quocientes e potências',keys:['rootForm','rootOps']},expressions:{title:'Expressões e aproximações',desc:'Cálculo, simplificação e valores aproximados',keys:['expressions','approx']},applications:{title:'Análise e aplicações',desc:'Seleção, erros e problemas',keys:['selection','problems']}};
const levels=['','Principiante','Intermédio','Especialista'];let mode='train',group='mixed',level=1,testGroup='mixed',testSelected=['radicals','expressions','applications'],testLevel=1,current=null,hint=0,sheet=[],showSolutions=false,order='group',test=null;
const $=s=>document.querySelector(s);const $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const latex=s=>String.raw`\(${s}\)`;
let mathRenderQueue=Promise.resolve();
function renderMath(){
  mathRenderQueue=mathRenderQueue.catch(()=>{}).then(async()=>{
    if(!window.MathJax?.typesetPromise){
      for(let i=0;i<60&&!window.MathJax?.typesetPromise;i++)await new Promise(r=>setTimeout(r,100));
    }
    if(window.MathJax?.startup?.promise)await window.MathJax.startup.promise;
    if(window.MathJax?.typesetPromise)await window.MathJax.typesetPromise();
  });return mathRenderQueue;
}
function chosenGroup(g,l){return generate(g==='mixed'?'mixed':pick(groups[g].keys),l)}
function option(target,items,value,onSelect){$(target).innerHTML=items.map(i=>`<button type="button" class="option ${i.key===value?'selected':''}" data-value="${i.key}"><b>${i.title}</b><small>${i.desc||''}</small></button>`).join('');$$(target+' button').forEach(b=>b.onclick=()=>onSelect(b.dataset.value));}
const groupOptions=[{key:'mixed',title:'Treino misto',desc:'Exercícios variados de todos os grupos'},...Object.entries(groups).map(([key,g])=>({key,title:g.title,desc:g.desc}))];
const levelOptions=[1,2,3].map(n=>({key:String(n),title:levels[n],desc:['','Reconhecer e aplicar diretamente.','Combinar propriedades e reduzir.','Situações mais exigentes e completas.'][n]}));
function renderTestGroups(){const box=$('#testGroupChoices');if(!box)return;box.innerHTML=Object.entries(groups).map(([key,g])=>`<label class="ml-test-group ${testSelected.includes(key)?'active':''}"><input type="checkbox" data-test-group="${key}" ${testSelected.includes(key)?'checked':''}><span><strong>${g.title}</strong><small>${g.desc}</small></span></label>`).join('')+'<div class="ml-test-groups-note" style="grid-column:1/-1">'+testSelected.length+' de 3 grupos selecionados · 10 questões</div>';$$('[data-test-group]').forEach(el=>el.onchange=()=>{const k=el.dataset.testGroup;if(el.checked&&!testSelected.includes(k))testSelected.push(k);if(!el.checked)testSelected=testSelected.filter(x=>x!==k);$('#startTest').disabled=!testSelected.length;renderTestGroups()})}
function refresh(){option('#trainGroups',groupOptions,group,v=>{group=v;errorTraining=null;refresh();draw()});option('#levels',levelOptions,String(level),v=>{level=+v;errorTraining=null;refresh();draw()});option('#sheetLevels',levelOptions,String(sheetLevel),v=>{sheetLevel=+v;refresh()});option('#testLevels',levelOptions,String(testLevel),v=>{testLevel=+v;refresh()});renderTestGroups();}
function content(e){return `<div><span class="tag">9.º ano</span><span class="tag">${levels[e.level]}</span><span class="tag">${names[e.category]}</span>${e.calculator?'<span class="tag">Com calculadora</span>':''}</div><p>${e.prompt}</p>${e.statement?`<div class="matharea">\\[${cleanMathNotation(e.statement)}\\]</div>`:''}${e.visual?`<div class="visual">${e.visual}</div>`:''}${e.choices?`<div>${e.choices.map((v,i)=>`<div class="choice">${String.fromCharCode(65+i)}. ${formatAnswer(v)}</div>`).join('')}</div>`:''}`}
function formatAnswer(s){const v=String(s??'');return /\\(?:sqrt|pi|frac|begin|text|times|div|neq|approx)|[{}^]/.test(v)?latex(v):esc(v)}
function steps(e){return e.steps.map(s=>`<div class="step"><div>${latex(s.math)}</div>${s.reason?`<div class="reason">${esc(s.reason)}</div>`:''}</div>`).join('')}
function draw(){if(!errorTraining)$('#new').textContent='Novo exercício';if(errorTraining?.categories?.length){const category=errorTraining.categories[errorTraining.index++%errorTraining.categories.length];current=generate(category,errorTraining.level);level=errorTraining.level;}else{current=chosenGroup(group,level)}hint=0;['#answerPanel','#helpPanel','#stepsPanel','#rulesPanel'].forEach(s=>$(s).classList.add('hidden'));$('#tags').innerHTML=`<span class="tag">9.º ano</span><span class="tag">${levels[level]}</span><span class="tag">${names[current.category]}</span>${current.calculator?'<span class="tag">Com calculadora</span>':''}`;$('#prompt').innerHTML=current.prompt;$('#statement').innerHTML=current.statement?`\\[${current.statement}\\]`:'';$('#visual').innerHTML=current.visual;$('#choices').innerHTML=current.choices?current.choices.map((v,i)=>`<div class="choice">${String.fromCharCode(65+i)}. ${formatAnswer(v)}</div>`).join(''):'';$('#answer').innerHTML=formatAnswer(current.answer);$('#steps').innerHTML=steps(current);$('#rules').innerHTML=rules;renderMath()}
function toggle(id){$(id).classList.toggle('hidden');renderMath()}
$('#new').onclick=draw;$('#answerBtn').onclick=()=>toggle('#answerPanel');$('#stepsBtn').onclick=()=>toggle('#stepsPanel');$('#rulesBtn').onclick=()=>toggle('#rulesPanel');$('#helpBtn').onclick=()=>{hint=0;$('#helpPanel').classList.remove('hidden');nextHint()};
function nextHint(){const hints=['Recorda as propriedades das raízes e a diferença entre valor exato e aproximado.',current.steps[0]?.reason||'Identifica a primeira operação a realizar.',current.steps[1]?.reason||'Confirma os sinais, os fatores e os radicandos.', 'Compara o teu procedimento com a resolução completa.'];$('#help').innerHTML=`<p><b>Pista ${Math.min(hint+1,4)} de 4.</b> ${esc(hints[Math.min(hint,3)])}</p>`;hint=Math.min(hint+1,4);$('#nextHint').disabled=hint===4;renderMath()}
$('#nextHint').onclick=nextHint;
function setMode(m){if(m!=='train')errorTraining=null;mode=m;$$('[data-mode]').forEach(b=>b.classList.toggle('active',b.dataset.mode===m));$('#trainconfig').classList.toggle('hidden',m!=='train');$('#sheetconfig').classList.toggle('hidden',m!=='sheet');$('#testconfig').classList.toggle('hidden',m!=='test');$('#training').classList.toggle('hidden',m!=='train');$('#sheetview').classList.add('hidden');$('#testview').classList.add('hidden');$('#config').classList.remove('hidden');if(m==='test')showResume()}
$$('[data-mode]').forEach(b=>b.onclick=()=>setMode(b.dataset.mode));
let errorTraining=null;
let sheetLevel=1;const worksheetTopics={
 rootForm:{title:'Escrever na forma a√b',group:'radicals'},
 rootOps:{title:'Produtos, quocientes e potências de raízes',group:'radicals'},
 expressions:{title:'Calcular e simplificar expressões',group:'expressions'},
 approx:{title:'Valores aproximados e enquadramentos',group:'expressions'},
 selection:{title:'Seleção e análise de erros',group:'applications'},
 problems:{title:'Problemas e aplicações',group:'applications'}
};
const quantities={rootForm:2,rootOps:2,expressions:2,approx:1,selection:1,problems:2};
function renderCounts(){
 const total=Object.values(quantities).reduce((a,b)=>a+b,0);
 $('#counts').innerHTML=Object.entries(groups).map(([g,info])=>
 `<div class="ws-topic-group"><h3>${info.title}</h3>${info.keys.map(key=>
 `<div class="countrow"><div><b>${worksheetTopics[key].title}</b></div><div class="ws-stepper"><button type="button" aria-label="Retirar exercício de ${worksheetTopics[key].title}" data-key="${key}" data-d="-1">−</button><strong>${quantities[key]}</strong><button type="button" aria-label="Adicionar exercício de ${worksheetTopics[key].title}" data-key="${key}" data-d="1">+</button></div></div>`).join('')}</div>`).join('');
 $('#total').textContent=`Total: ${total} ${total===1?'questão':'questões'}`;
 $('#limit').textContent=total>20?'Recomendamos até 20 questões.':'';
 $('#generateSheet').disabled=total<1||total>30;
 $$('#counts button').forEach(b=>b.onclick=()=>{const k=b.dataset.key;quantities[k]=Math.max(0,Math.min(15,quantities[k]+Number(b.dataset.d)));renderCounts()});
}
function createSheet(){
 order='group';sheet=[];
 for(const [key,n] of Object.entries(quantities)){
  for(let i=0;i<n;i++){
   const e=generate(key,sheetLevel);
   sheet.push({...e,group:worksheetTopics[key].group,topic:key});
  }
 }
 /* Ordem contínua, sem títulos de secção. */
 showSolutions=false;renderSheet();$('#config').classList.add('hidden');$('#sheetview').classList.remove('hidden');
}
function formatSheetChoice(v){
 const raw=String(v??'');
 // As opções podem ser frases com pequenos segmentos TeX, não fórmulas inteiras.
 if(raw.includes('\\(')){
  return raw.split(/(\\\\\([\\s\\S]*?\\\\\))/g).map(part=>part.startsWith('\\(')?part:esc(part)).join('');
 }
 if(/\\(?:sqrt|frac|pi|times|div|cdot)/.test(raw) && /[a-záàâãçéêíóôõú ]{4,}/i.test(raw.replace(/\\[a-z]+/g,''))){
  return esc(raw).replace(/\\\\sqrt\\\\?\\{(\\d+)\\}/g,(_,n)=>latex('\\sqrt{'+n+'}'));
 }
 return formatAnswer(raw);
}
function renderSheet(){
 const sections=sheet.map((e,i)=>`<div class="question"><b>${i+1}.</b> ${e.prompt}${e.statement?`<div class="matharea">\\[${cleanMathNotation(e.statement)}\\]</div>`:''}${e.visual?`<div class="visual">${e.visual}</div>`:''}${e.choices?`<div class="sheet-choices">${e.choices.map((v,j)=>`<div>${String.fromCharCode(65+j)}. ${formatSheetChoice(v)}</div>`).join('')}</div>`:''}${showSolutions?`<div><b>Solução:</b> ${formatAnswer(e.answer)}${steps(e)}</div>`:'<div class="sheet-answer-space"></div>'}</div>`).join('');
 $('#paper').innerHTML=`<div style="font-weight:bold">MathLab 7–9</div><h2>${showSolutions?'Soluções — ':'Ficha de trabalho — '}Operações com números reais</h2><p>9.º ano · ${levels[sheetLevel]}</p><p>Nome: __________________________ Turma: ______ Data: ____ / ____ / ______</p>${sections}<footer>MathLab 7–9 · nmiguelaraujo-math.github.io/mathlab-7-9 · © 2026 Nuno Araújo</footer>`;
 $('#toggleSolutions').textContent=showSolutions?'Ver ficha do aluno':'Ver soluções';renderMath();
}
$('#generateSheet').onclick=createSheet;$('#anotherSheet').onclick=createSheet;$('#editSheet').onclick=()=>{$('#sheetview').classList.add('hidden');$('#config').classList.remove('hidden')};$('#toggleSolutions').onclick=()=>{showSolutions=!showSolutions;renderSheet()};
function normalizeTestAnswer(s){return String(s??'').replace(/\\text\{[^}]*\}/g,'').replace(/\\,/g,'').trim()}
function isSimpleNumericAnswer(e){const a=normalizeTestAnswer(e.answer);return Number.isFinite(numeric(a))&&!e.choices}
function cleanMathNotation(s){return String(s??'').replace(/(^|[^\\\w\d])1\\sqrt/g,'$1\\sqrt').replace(/(^|[^\\\w\d])-1\\sqrt/g,'$1-\\sqrt')}
function makeMultipleChoice(e){if(e.choices)return e;
 const original=normalizeTestAnswer(e.answer),opts=[original];
 const add=v=>{v=String(v);if(v&&!opts.includes(v))opts.push(v)};
 const n=numeric(original);
 if(Number.isFinite(n)){
  add(String(n+1));add(String(n-1));add(String(-n));add(String(n*2));
 }else if(/Proposta [AB]/.test(original)){
  add(original==='Proposta A'?'Proposta B':'Proposta A');add('As duas propostas têm o mesmo comprimento');add('Não é possível comparar');
 }else{
  // Alterações simbólicas distintas, construídas a partir da resposta exata.
  add(`-(${original})`);add(`2(${original})`);add(`(${original})+1`);add(`(${original})-1`);
 }
 if(opts.length<4){add(`(${original})+2`);add(`(${original})-2`);add(`3(${original})`)}
 const final=shuffle(opts.slice(0,4));return {...e,choices:final,correct:final.indexOf(original)};
}
function prepareTestQuestion(e){e={...e,statement:cleanMathNotation(e.statement),answer:cleanMathNotation(e.answer)};
 // Respostas exatas irracionais, com pi, unidades ou texto são sempre de escolha múltipla.
 if(!e.choices&&!isSimpleNumericAnswer(e))e=makeMultipleChoice(e);
 return e;
}
function testQuestions(){const selected=testSelected.length?testSelected:['radicals','expressions','applications'];const sequence=shuffle(Array.from({length:10},(_,i)=>selected[i%selected.length]));return sequence.map(g=>prepareTestQuestion(generate(pick(groups[g].keys),testLevel)))}
function saveTest(){try{localStorage.setItem('mathlab-reals-test',JSON.stringify(test))}catch(e){}}
function showResume(){try{$('#resumeTest').classList.toggle('hidden',!localStorage.getItem('mathlab-reals-test'))}catch(e){}}
function startTest(){test={questions:testQuestions(),answers:Array(10).fill(null),index:0,level:testLevel,group:testGroup,selectedGroups:[...testSelected]};saveTest();renderTest()}
 function renderTest(){setMode('test');$('#config').classList.add('hidden');$('#testview').classList.remove('hidden');const e=test.questions[test.index],i=test.index,ans=test.answers[i];const choices=e.choices?`<div class="ml-answer-options">${e.choices.map((v,j)=>`<button type="button" class="ml-answer-choice ${Array.isArray(ans)?ans.includes(j)?'selected':'':ans===j?'selected':''}" data-choice="${j}" aria-pressed="${Array.isArray(ans)?ans.includes(j):ans===j}"><span class="ml-answer-key">${String.fromCharCode(65+j)}</span><span>${formatAnswer(v)}</span></button>`).join('')}</div>`:`<input id="numericAnswer" class="ml-test-input" aria-label="Resposta" placeholder="Escreve a tua resposta" value="${esc(ans??'')}"><p class="ml-test-hint">Podes usar vírgula ou ponto decimal e frações, por exemplo 3/2.</p>`;$('#testview').innerHTML=`<div class="ml-test-head"><span class="ml-test-badge">9.º ano · ${levels[test.level]}</span><span>Questão ${i+1} de 10</span></div><div class="ml-progress"><div style="width:${(i+1)*10}%"></div></div><div class="ml-test-prompt">${e.prompt}</div>${e.statement?`<div class="ml-test-statement">\\[${cleanMathNotation(e.statement)}\\]</div>`:''}${e.visual?`<div class="ml-test-visual">${e.visual}</div>`:''}${choices}<div class="testdots">${test.questions.map((q,j)=>`<button type="button" data-j="${j}" aria-label="Questão ${j+1}" class="${test.answers[j]!==null?'done':''} ${i===j?'current':''}">${j+1}</button>`).join('')}</div><div class="ml-test-nav"><button id="prev" ${i===0?'disabled':''}>Anterior</button><button id="next" ${i===9?'disabled':''}>Seguinte</button><button class="primary" id="finish">Terminar teste</button></div>`;$$('[data-choice]').forEach(x=>x.onclick=()=>{const j=+x.dataset.choice;if(Array.isArray(e.correct)){const a=Array.isArray(test.answers[i])?[...test.answers[i]]:[];test.answers[i]=a.includes(j)?a.filter(k=>k!==j):[...a,j]}else test.answers[i]=j;saveTest();$$('[data-choice]').forEach(y=>{const active=Array.isArray(test.answers[i])?test.answers[i].includes(+y.dataset.choice):test.answers[i]===+y.dataset.choice;y.classList.toggle('selected',active);y.setAttribute('aria-pressed',String(active))});$$('.testdots button')[i].classList.add('done')});if(!e.choices)$('#numericAnswer').oninput=x=>{test.answers[i]=x.target.value||null;saveTest();$$('.testdots button')[i].classList.toggle('done',test.answers[i]!==null)};$$('.testdots button').forEach(b=>b.onclick=()=>{test.index=+b.dataset.j;saveTest();renderTest()});$('#prev').onclick=()=>{test.index--;saveTest();renderTest()};$('#next').onclick=()=>{test.index++;saveTest();renderTest()};$('#finish').onclick=finishTest;renderMath()}
function normalize(s){return String(s??'').trim().replace(/\\\(|\\\)/g,'').replace(/\\text\{([^}]*)\}/g,'$1').replace(/\s/g,'').replace(/,/g,'.')}
function numeric(s){const v=normalize(s);if(/^[-+]?\d+(?:\.\d+)?\/[-+]?\d+(?:\.\d+)?$/.test(v)){const [a,b]=v.split('/').map(Number);return b!==0?a/b:NaN}return /^[-+]?\d+(?:\.\d+)?$/.test(v)?Number(v):NaN}
function normalizeExpression(s){return normalize(s).replace(/sqrt\(([^()]*)\)/gi,'\\sqrt{$1}').replace(/√([0-9]+)/g,'\\sqrt{$1}').replace(/\bpi\b/gi,'\\pi').replace(/\*/g,'').replace(/\\,/g,'').replace(/\\dfrac/g,'\\frac')}
function correct(e,a){if(a===null)return false;if(e.choices){if(Array.isArray(e.correct))return Array.isArray(a)&&a.length===e.correct.length&&a.every(v=>e.correct.includes(v));return a===e.correct}const x=numeric(a),y=numeric(e.answer);if(Number.isFinite(x)&&Number.isFinite(y))return Math.abs(x-y)<1e-8;return normalizeExpression(a)===normalizeExpression(e.answer)}
 function finishTest(){const blanks=test.answers.filter(v=>v===null||(Array.isArray(v)&&v.length===0)).length;if(blanks&&!confirm(`Existem ${blanks} questões sem resposta. Queres terminar?`))return;const score=test.questions.filter((q,i)=>correct(q,test.answers[i])).length;const completed=test;test=null;try{localStorage.removeItem('mathlab-reals-test')}catch(e){}$('#testview').innerHTML=`<h2>Resultado do teste</h2><div class="ml-result-score">${score}/10</div><p class="ml-result-message">${score>=8?'Muito bom trabalho!':score>=5?'Continua a praticar.':'Revê as resoluções e volta a tentar.'}</p><div class="ml-result-actions"><button id="review" class="primary">Rever respostas</button><button id="errors">Treinar os meus erros</button><button id="newTest">Novo teste</button></div><div id="reviewArea"></div>`;$('#review').onclick=()=>{$('#reviewArea').innerHTML=`<h2>Revisão das respostas</h2>`+completed.questions.map((q,i)=>{const ok=correct(q,completed.answers[i]),a=completed.answers[i],answer=a===null?'Sem resposta':Array.isArray(a)?a.map(j=>String.fromCharCode(65+j)).join(', '):q.choices?String.fromCharCode(65+a):esc(a);return `<div class="ml-review-card ${ok?'':'wrong'}"><strong>Questão ${i+1} · ${esc(names[q.category]||'Exercício')}</strong><p>${q.prompt}</p>${q.statement?`<div class="ml-review-math">\\[${q.statement}\\]</div>`:''}${q.visual?`<div class="ml-test-visual">${q.visual}</div>`:''}<div class="ml-review-answer"><b>A tua resposta:</b> ${answer}</div>${ok?'<p class="feedback">Resposta correta.</p>':'<p class="ml-review-feedback">Revê a resolução e identifica o passo a corrigir.</p>'}<div class="ml-review-answer correct"><b>Resposta correta:</b> ${formatAnswer(q.answer)}</div><div class="ml-review-steps">${steps(q)}</div></div>`}).join('')+`<button id="closeReview">Voltar ao resultado</button>`;$('#closeReview').onclick=()=>{$('#reviewArea').innerHTML=''};renderMath();$('#reviewArea').scrollIntoView({behavior:'smooth',block:'start'})};$('#errors').onclick=()=>{const bad=completed.questions.filter((q,i)=>!correct(q,completed.answers[i]));if(!bad.length){$('#reviewArea').textContent='Não existem erros para treinar. Excelente!';return}group='mixed';level=completed.level;setMode('train');errorTraining={categories:bad.map(q=>q.category),level:completed.level,index:0};refresh();draw();$('#new').textContent='Outro exercício dos meus erros';$('#training').scrollIntoView({behavior:'smooth',block:'start'})};$('#newTest').onclick=()=>{setMode('test');startTest()}}
function drawSpecific(e){current=e;$('#tags').innerHTML=`<span class="tag">9.º ano</span><span class="tag">${levels[e.level]}</span><span class="tag">${names[e.category]}</span>`;$('#prompt').innerHTML=e.prompt;$('#statement').innerHTML=e.statement?`\\[${cleanMathNotation(e.statement)}\\]`:'';$('#visual').innerHTML=e.visual;$('#choices').innerHTML=e.choices?e.choices.map((v,i)=>`<div class="choice">${String.fromCharCode(65+i)}. ${formatAnswer(v)}</div>`).join(''):'';$('#answer').innerHTML=formatAnswer(e.answer);$('#steps').innerHTML=steps(e);renderMath()}
$('#startTest').onclick=startTest;$('#resumeTest').onclick=()=>{try{test=JSON.parse(localStorage.getItem('mathlab-reals-test'));if(test?.questions?.length===10)renderTest()}catch(e){}};
window.__reais={generate,generators,makeMultipleChoice,cleanMathNotation};
})();
})(SB.document,SB.window);
/* ── fim do original ── */

const R=SB.window.__reais;
const fx=x=>x==null||x===''?x:fixDiv(R.cleanMathNotation(String(x)));
const fixDiv=x=>String(x).replace(/([}\d)])div(?=\\|\d|\()/g,'$1\\div ');
const run=cat=>(level,year)=>{const e=R.generate(cat,level);let p=String(e.prompt||'');if(e.calculator&&!/calculadora/i.test(p))p+=' (Com calculadora.)';
 let ch=e.choices,co=e.correct;
 if(Array.isArray(co)){/* escolha de duas afirmações → opções em pares */
  const cl=ch.map(x=>fixDiv(R.cleanMathNotation(String(x)))),pairs=[];for(let i=0;i<cl.length;i++)for(let j=i+1;j<cl.length;j++)pairs.push([i,j]);
  const key=co.slice().sort().join(),right=pairs.find(p=>p.join()===key),wrong=pairs.filter(p=>p.join()!==key).sort(()=>Math.random()-.5).slice(0,3),all=[right,...wrong].sort(()=>Math.random()-.5);
  ch=all.map(p=>'\\('+cl[p[0]]+'\\) e \\('+cl[p[1]]+'\\)');co=all.indexOf(right)}
 else if(ch)ch=ch.map(x=>fixDiv(R.cleanMathNotation(String(x))));
 return {prompt:p,statement:fx(e.statement),answer:Array.isArray(e.correct)?ch[co]:fx(e.answer),steps:(e.steps||[]).map(s=>({t:s.reason,m:Array.isArray(s.math)?s.math.map(fx):[fx(s.math)]})),visual:e.visual,choices:ch,correct:co,family:e.family||cat}};
const L={rootForm:'Raízes: forma e simplificação',rootOps:'Operações com radicais',expressions:'Expressões com números reais',approx:'Aproximações e valores exatos',problems:'Problemas com números reais',selection:'Seleção e análise de erros'};
const fams={};Object.keys(L).forEach(c=>{fams['9-'+c]={years:[9],label:L[c]+' (9.º)',run:run(c)}});
root.MathLabOperacoesReais=A.make({prefix:'OR',fams});
})(typeof window!=='undefined'?window:globalThis);
