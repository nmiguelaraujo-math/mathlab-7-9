/* MathLab 7–9 · Notação científica · código original do módulo (Notacao_cientifica_V4.html) extraído sem alterações + adaptador para a Ficha global.
   Requer MathLab_sandbox_V1.js e MathLab_adaptador_V1.js */
(function(root){'use strict';
const SB=root.MathLabSandbox.make();const A=root.MathLabAdapt;
/* ── original: script da página Notacao_cientifica_V4.html ── */
SB.el('#level').value='2';SB.el('#year').value='8';SB.el('#mode').value='extended';SB.el('#category').value='convert';
(function(document,window){

(() => {
  'use strict';
  const $=s=>document.querySelector(s), ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a, pick=a=>a[ri(0,a.length-1)];
  const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=ri(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
  const comma=s=>String(s).replace('.',','), trim=s=>{let t=String(s);if(t.includes('.'))t=t.replace(/0+$/,'').replace(/\.$/,'');return t};
  function coefficient(level){
    if(level===1)return ri(1,9);
    if(level===2)return ri(11,99)/10;
    return pick([ri(101,999)/100,ri(11,99)/10,ri(1,9)]);
  }
  function fmt(n,max=6){const x=Math.abs(n)<1e-12?0:n;return comma(trim(x.toFixed(max)))}
  function norm(c,e){if(c===0)return {c:0,e:0};while(Math.abs(c)>=10){c/=10;e++}while(Math.abs(c)<1){c*=10;e--}return {c:+c.toPrecision(12),e}}
  const sci=(c,e)=>`${fmt(c)}\\times10^{${e}}`;
  function plain(c,e){
    const raw=trim(Number(c).toFixed(6)),neg=raw.startsWith('-'),s=neg?raw.slice(1):raw,[i,f='']=s.split('.'),digits=(i+f).replace(/^0+/,'')||'0',point=i.length+e;
    let out;if(point<=0)out='0,'+'0'.repeat(-point)+digits;else if(point>=digits.length)out=digits+'0'.repeat(point-digits.length);else out=digits.slice(0,point)+','+digits.slice(point);
    if(out.includes(','))out=out.replace(/0+$/,'').replace(/,$/,'');
    return (neg?'-':'')+out;
  }
  function E(prompt,statement,answer,steps,choices=null,correct=null,family=''){return {prompt,statement,answer,steps,choices,correct,family}}
  const S=(math,reason='')=>({math,reason});
  function exponent(year,level){if(year===7)return ri(level===1?2:1,level===3?12:8);const pool=level===1?[-6,-5,-4,-3,-2,2,3,4,5,6]:level===2?[-12,-10,-8,-7,-5,-3,-1,0,2,4,7,9]:[-18,-15,-12,-9,-6,-3,-1,0,3,6,10,14,18];return pick(pool)}
  function decimalToSci(year,level){const c=coefficient(level),e=exponent(year,level),p=plain(c,e);return E('Escreve o número em notação científica.',p,sci(c,e),[S(p),S(sci(c,e),`Desloca-se a vírgula até ficar apenas um algarismo não nulo à sua esquerda. O expoente indica ${e>=0?'quantas casas a vírgula se deslocou para a esquerda':'quantas casas se deslocou para a direita'}.`)],null,null,'decimal-sci')}
  function sciToDecimal(year,level){const c=coefficient(level),e=exponent(year,level);return E('Escreve o número na forma decimal.',sci(c,e),plain(c,e),[S(sci(c,e)),S(plain(c,e),e>=0?`Desloca-se a vírgula ${e} casa${e===1?'':'s'} para a direita.`:`Desloca-se a vírgula ${-e} casa${e===-1?'':'s'} para a esquerda.`)],null,null,'sci-decimal')}
  function normalise(year,level){let c=pick([ri(12,98),ri(11,99)/100,ri(100,900)/10]),e=exponent(year,level);if(year===7&&c<1)c=ri(12,98);const n=norm(c,e);return E('Escreve corretamente em notação científica.',sci(c,e),sci(n.c,n.e),[S(sci(c,e)),S(sci(n.c,n.e),'O primeiro fator deve ser maior ou igual a 1 e menor do que 10; compensa-se a deslocação da vírgula alterando o expoente.')],null,null,'normalizar')}
  function missingExponent(year,level){const c=coefficient(level),e=exponent(year,level),p=plain(c,e);return E('Determina o expoente em falta.',`${p}=${fmt(c)}\\times10^{\\square}`,String(e),[S(`${p}=${fmt(c)}\\times10^{\\square}`),S(`${p}=${sci(c,e)}`,'Conta-se o número de casas deslocadas pela vírgula.'),S(`\\square=${e}`)],null,null,'expoente-falta')}
  function identify(year,level){const c=coefficient(Math.max(2,level)),e=exponent(year,level),n=norm(c*10,e-1),good=sci(c,e),equiv=sci(c*10,e-1),bad=sci(c,e+1),other=sci(norm(c/10,e).c,norm(c/10,e).e);let opts=shuffle([good,equiv,bad,other]);const correct=opts.indexOf(good);return E('Qual das opções representa o número indicado e está corretamente escrita em notação científica?',plain(c,e),good,[S(plain(c,e)),S(good,'Apenas esta opção representa o número e tem o primeiro fator no intervalo [1,10[.')],opts,correct,'identificar')}
  function convert(year,level){return pick(level===1?[decimalToSci,sciToDecimal,missingExponent]:level===2?[decimalToSci,sciToDecimal,normalise,missingExponent,identify]:[decimalToSci,sciToDecimal,normalise,missingExponent,identify])(year,level)}
  function comparePair(year,level){let e1=exponent(year,level),e2=exponent(year,level),c1=coefficient(level),c2=coefficient(level);if(e1===e2&&c1===c2)c2=norm(c2+1,e2).c;const log1=Math.log10(c1)+e1,log2=Math.log10(c2)+e2,rel=log1>log2?'>':'<';return E('Substitui o espaço pelo sinal < ou >.',`${sci(c1,e1)}\\quad\\square\\quad${sci(c2,e2)}`,rel,[S(`${sci(c1,e1)}\\quad\\square\\quad${sci(c2,e2)}`),S(e1===e2?`${fmt(c1)}${rel}${fmt(c2)}`:`10^{${e1}}${e1>e2?'>':'<'}10^{${e2}}`,e1===e2?'Os expoentes são iguais; comparam-se os primeiros fatores.':'Comparam-se primeiro os expoentes das potências de base 10.'),S(`${sci(c1,e1)}${rel}${sci(c2,e2)}`)],null,null,'comparar')}
  function orderSet(year,level){const count=level===1?3:level===2?4:5,arr=[];while(arr.length<count){const x={c:coefficient(level),e:exponent(year,level)};if(!arr.some(y=>Math.abs(Math.log10(y.c)+y.e-Math.log10(x.c)-x.e)<1e-10))arr.push(x)}const sorted=[...arr].sort((a,b)=>Math.log10(a.c)+a.e-Math.log10(b.c)-b.e);return E('Ordena os números por ordem crescente.',arr.map(x=>sci(x.c,x.e)).join(',\\quad'),sorted.map(x=>sci(x.c,x.e)).join('<'),[S(arr.map(x=>sci(x.c,x.e)).join(',\\quad')),S(sorted.map(x=>sci(x.c,x.e)).join('<'),'Ordenam-se primeiro os expoentes; quando são iguais, comparam-se os primeiros fatores.')],null,null,'ordenar')}
  function between(year,level){let c=coefficient(level);if(Number.isInteger(c))c+=pick([.2,.4,.5,.7]);const e=exponent(year,level),low=Math.floor(c),high=Math.ceil(c);return E('Indica um número que se encontra entre os dois limites.',`${sci(low,e)}<\\square<${sci(high,e)}`,sci(c,e),[S(`${sci(low,e)}<${sci(c,e)}<${sci(high,e)}`,'Como os expoentes são iguais, basta comparar os primeiros fatores.')],null,null,'enquadrar')}
  function compare(year,level){return pick(level===1?[comparePair,comparePair,orderSet]:level===2?[comparePair,orderSet,between]:[comparePair,orderSet,between,orderSet])(year,level)}
  function essentialCalc(year,level){const c=coefficient(level);let e=exponent(year,level);const kind=pick(level===1?['double','half','triple']:['double','half','triple','percent']);let factor,label;if(kind==='double'){factor=2;label='o dobro'}else if(kind==='triple'){factor=3;label='o triplo'}else if(kind==='half'){factor=.5;label='a metade'}else{factor=pick([.1,.2,.25,.05]);label=`${fmt(factor*100)}%`};while(year===7&&norm(c*factor,e).e<1)e++;const n=norm(c*factor,e);return E(`Calcula ${label} do número e apresenta o resultado em notação científica.`,sci(c,e),sci(n.c,n.e),[S(kind==='percent'?`${fmt(factor*100)}\\%\\times${sci(c,e)}`:`${fmt(factor)}\\times${sci(c,e)}`),S(`${fmt(c*factor)}\\times10^{${e}}`,'Calcula-se o fator pedido.'),...(Math.abs(c*factor)>=1&&Math.abs(c*factor)<10?[]:[S(sci(n.c,n.e),'O resultado é normalizado.')])],null,null,kind)}
  function multiplyCalc(year,level){const c1=coefficient(level),c2=coefficient(level),e1=exponent(year,level),e2=exponent(year,level),n=norm(c1*c2,e1+e2);return E('Calcula e apresenta o resultado em notação científica.',`(${sci(c1,e1)})\\times(${sci(c2,e2)})`,sci(n.c,n.e),[S(`(${sci(c1,e1)})\\times(${sci(c2,e2)})`),S(`${fmt(c1*c2)}\\times10^{${e1+e2}}`,'Multiplicam-se os primeiros fatores e adicionam-se os expoentes.'),S(sci(n.c,n.e),'Normaliza-se o resultado, se necessário.')],null,null,'multiplicar')}
  function divideCalc(year,level){const c2=pick([1,2,4,5]),q=pick([1.2,1.5,2.5,3,4.5,6]),c1=c2*q,e1=exponent(year,level),e2=exponent(year,level),n=norm(c1/c2,e1-e2);return E('Calcula e apresenta o resultado em notação científica.',`\\frac{${sci(c1,e1)}}{${sci(c2,e2)}}`,sci(n.c,n.e),[S(`\\frac{${sci(c1,e1)}}{${sci(c2,e2)}}`),S(`${fmt(c1/c2)}\\times10^{${e1-e2}}`,'Dividem-se os primeiros fatores e subtraem-se os expoentes.'),S(sci(n.c,n.e),'Normaliza-se o resultado, se necessário.')],null,null,'dividir')}
  function addCalc(year,level){const e=exponent(year,level),c1=coefficient(level),c2=coefficient(level),shift=pick([0,1,2]),e2=e-shift,converted=c2/10**shift,n=norm(c1+converted,e);return E('Calcula e apresenta o resultado em notação científica.',`${sci(c1,e)}+${sci(c2,e2)}`,sci(n.c,n.e),[S(`${sci(c1,e)}+${sci(c2,e2)}`),...(shift?[S(`${sci(c1,e)}+${fmt(converted)}\\times10^{${e}}`,'Escrevem-se os dois números com a mesma potência de base 10.')]:[]),S(`${fmt(c1+converted)}\\times10^{${e}}`,'Adicionam-se os primeiros fatores.'),S(sci(n.c,n.e),'Normaliza-se o resultado, se necessário.')],null,null,'adicionar')}
  function calculate(year,level,mode){if(mode==='essential'||level===1)return essentialCalc(year,level);return pick(level===2?[essentialCalc,multiplyCalc,divideCalc]:[essentialCalc,multiplyCalc,divideCalc,addCalc,addCalc])(year,level)}
  const contexts7=[
    ['A distância aproximada de um planeta ao Sol é','km','distância'],['Uma plataforma recebeu','visualizações','visualizações'],['Uma região tem uma área aproximada de','m²','área'],['Um arquivo contém','bytes','dados'],['Uma população de microrganismos atingiu','células','células']
  ];
  const contexts8=[
    ['O comprimento aproximado de uma bactéria é','m','comprimento'],['A massa de uma partícula é aproximadamente','g','massa'],['A espessura de uma membrana é','m','espessura'],['A probabilidade estimada de um acontecimento é','','probabilidade'],['O diâmetro de um vírus é aproximadamente','mm','diâmetro']
  ];
  function problem(year,level,mode){const [intro,unit]=pick(year===7?contexts7:contexts8),c=coefficient(Math.max(2,level)),e=exponent(year,level),kind=pick(level===1?['read','double']:level===2?['half','percent','compare']:['percent','compare','scale']);
    if(kind==='read')return E(`${intro} ${plain(c,e)} ${unit}. Escreve esta medida em notação científica.`,`${plain(c,e)}\\;${unit}`,`${sci(c,e)}\\;${unit}`,[S(`${plain(c,e)}\\;${unit}`),S(`${sci(c,e)}\\;${unit}`,'Desloca-se a vírgula e regista-se o número de casas no expoente.')],null,null,'problema-conversão');
    if(kind==='compare'){const factor=pick([2,5,10,100]),n=norm(c*factor,e);return E(`${intro} \\(${sci(c,e)}\\) ${unit}. Uma segunda grandeza é ${factor} vezes maior. Determina-a em notação científica.`,`${factor}\\times(${sci(c,e)})`,`${sci(n.c,n.e)}\\;${unit}`,[S(`${factor}\\times(${sci(c,e)})`),S(`${fmt(c*factor)}\\times10^{${e}}`),S(`${sci(n.c,n.e)}\\;${unit}`,'Normaliza-se o resultado.')],null,null,'problema-escala')}
    if(kind==='scale'){const factor=pick([10,100,1000]);let adjusted=e;while(year===7&&norm(c/factor,adjusted).e<1)adjusted++;const n=norm(c/factor,adjusted);return E(`${intro} \\(${sci(c,adjusted)}\\) ${unit}. Outra grandeza mede a ${factor}ª parte desse valor. Determina-a.`,`\\frac{${sci(c,adjusted)}}{${factor}}`,`${sci(n.c,n.e)}\\;${unit}`,[S(`\\frac{${sci(c,adjusted)}}{${factor}}`),S(`${sci(n.c,n.e)}\\;${unit}`,'Dividir por uma potência de 10 diminui o expoente.')],null,null,'problema-escala')}
    const factor=kind==='half'?.5:pick([.1,.2,.25,.05]),label=kind==='half'?'metade':`${fmt(factor*100)}%`;let adjusted=e;while(year===7&&norm(c*factor,adjusted).e<1)adjusted++;const n=norm(c*factor,adjusted);return E(`${intro} \\(${sci(c,adjusted)}\\) ${unit}. Determina ${label} desse valor.`,`${fmt(factor)}\\times(${sci(c,adjusted)})`,`${sci(n.c,n.e)}\\;${unit}`,[S(`${fmt(factor)}\\times(${sci(c,adjusted)})`),S(`${fmt(c*factor)}\\times10^{${adjusted}}`),S(`${sci(n.c,n.e)}\\;${unit}`,'Apresenta-se o resultado normalizado.')],null,null,'problema-percentagem')
  }
  const names={convert:'Converter',compare:'Comparar e ordenar',calculate:'Calcular',problem:'Problemas'};
  function make(){const year=+$('#year').value,level=+$('#level').value,mode=$('#mode').value;let category=$('#category').value;if(category==='mixed')category=pick(['convert','convert','compare','calculate','problem']);const e=category==='convert'?convert(year,level):category==='compare'?compare(year,level):category==='calculate'?calculate(year,level,mode):problem(year,level,mode);return {...e,year,level,mode,category}}
  const rules={7:`<ul><li>Um número em notação científica escreve-se \(a\\times10^n\), com \(1\\leq a<10\).</li><li>No 7.º ano, o expoente é um inteiro positivo.</li><li>Para números grandes, desloca-se a vírgula para a esquerda; o número de casas dá o expoente.</li><li>Com expoentes diferentes, compara-se primeiro a potência de base 10.</li></ul>`,8:`<ul><li>Um número positivo em notação científica escreve-se \(a\\times10^n\), com \(1\\leq a<10\) e \(n\\in\\mathbb Z\).</li><li>Um expoente negativo representa um número entre 0 e 1.</li><li>O resultado deve ficar normalizado: o primeiro fator pertence a \([1,10[\).</li><li>No modo curricular, as operações limitam-se a casos simples; o treino alargado inclui operações gerais.</li></ul>`};
  let current;
  function typeset(){if(window.MathJax?.typesetPromise)window.MathJax.typesetPromise()}
  function updateMode(){const y=+$('#year').value;$('#mode').disabled=y===7;if(y===7)$('#mode').value='essential';$('#modeNote').textContent=y===7?'7.º ano: expoentes inteiros positivos e operações simples.':$('#mode').value==='essential'?'8.º ano — curricular essencial: dobro, triplo, metade e percentagens simples.':'8.º ano — treino alargado: inclui também multiplicação, divisão, adição e subtração.'}
  function draw(){updateMode();current=make();document.querySelectorAll('.panel').forEach(p=>p.classList.remove('show'));$('#tags').innerHTML=`<span class="tag">${current.year}.º ano</span><span class="tag">${['','Principiante','Intermédio','Especialista'][current.level]}</span><span class="tag">${names[current.category]}</span>${current.year===8?`<span class="tag">${current.mode==='essential'?'Curricular essencial':'Treino alargado'}</span>`:''}`;$('#prompt').innerHTML=current.prompt;const isProblem=current.family.startsWith('problema-');$('#statement').classList.toggle('hidden',isProblem);$('#statement').innerHTML=isProblem?'':`\\[${current.statement}\\]`;$('#answer').innerHTML=`\\[${current.answer}\\]`;$('#choices').innerHTML=current.choices?current.choices.map((o,i)=>`<div class="choice"><span class="letter">${String.fromCharCode(65+i)}</span><span>\\(${o}\\)</span></div>`).join(''):'';$('#steps').innerHTML=current.steps.map(s=>`<div class="step"><div class="math">\\[${s.math}\\]</div>${s.reason?`<div class="reason">${s.reason}</div>`:''}</div>`).join('');$('#rules').innerHTML=rules[current.year];typeset()}
  function toggle(id){$(id).classList.toggle('show');typeset()}
  $('#new').onclick=draw;$('#answerBtn').onclick=()=>toggle('#answerPanel');$('#stepsBtn').onclick=()=>toggle('#stepsPanel');$('#rulesBtn').onclick=()=>toggle('#rulesPanel');['#year','#level','#category','#mode'].forEach(id=>$(id).onchange=draw);
  window.__nc={make,convert,compare,calculate,problem,norm,plain,sci};draw();
})();

})(SB.document,SB.window);
/* ── fim do original ── */

const NC=SB.window.__nc;
const run=(cat,mode)=>(level,year)=>{SB.el('#year').value=String(year);SB.el('#level').value=String(level);SB.el('#mode').value=mode;SB.el('#category').value=cat;return NC.make()};
const L={convert:'Converter e normalizar',compare:'Comparar e ordenar',calculate:'Calcular',problem:'Problemas'};
const fams={};
[7,8].forEach(y=>['convert','compare','calculate','problem'].forEach(c=>{fams[y+'-'+c]={years:[y],label:L[c]+' ('+y+'.º)',run:run(c,'essential')}}));
fams['8-calculate-ext']={years:[8],label:'Calcular — treino alargado (8.º)',run:run('calculate','extended')};
root.MathLabNotacao=A.make({prefix:'NC',fams});
})(typeof window!=='undefined'?window:globalThis);
