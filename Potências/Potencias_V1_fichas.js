(()=>{'use strict';
const T=window.__powersTest;if(!T||!window.MathLabFicha)return;
const L={meaning:['Significado de potência','Escrever um produto como potência.'],value:['Calcular potências','Valor de uma potência.'],product:['Produto de potências','Com a mesma base.'],quotient:['Quociente de potências','Com a mesma base.'],power:['Potência de potência','Propriedade (aᵐ)ⁿ.'],sameexp:['Mesmo expoente','Produto e quociente com expoentes iguais.'],missing:['Expoente em falta','Completar igualdades.'],strategy:['Simplificação estratégica','Calcular sem desenvolver as potências.'],error:['Análise de erros','Identificar procedimentos corretos e incorretos.'],order:['Ordenação','Ordenar potências.'],problem:['Problemas','Situações com potências.'],mixed:['Expressões com várias propriedades','Combinar propriedades.'],zero:['Expoente zero','Potências de expoente 0.'],negative:['Expoente negativo','Forma equivalente com expoente positivo.'],rational:['Base racional','Potências de frações.'],sign:['Sinal e parênteses','−aⁿ ou (−a)ⁿ.'],compare:['Comparação','Comparar potências com expoentes negativos.']};
const y7=['meaning','value','product','quotient','power','sameexp','missing','strategy','error','order','problem','mixed'];
const y8=['value','zero','negative','rational','sign','product','quotient','power','missing','compare','error','problem','mixed'];
window.MathLabFicha.init({titulo:'Potências',statementTex:true,anos:[{v:7,l:'7.º ano'},{v:8,l:'8.º ano'}],
 tipos:y=>(y===7?y7:y8).map(k=>({k,l:L[k][0],d:L[k][1],n:['problem','value','product','error'].includes(k)?1:(k==='mixed'||k==='strategy'?0:1)})),
 gerar:(k,y,l)=>T.gerar(k,y,l)});
})();
