(()=>{'use strict';
const T=window.__decimalsTest;if(!T||!window.MathLabFicha)return;
const L={conversion:['Dízima para fração','Converter dízimas infinitas periódicas.',1],property:['Verdadeiro ou falso','Propriedades das dízimas.',1],complete:['Completar','Completar conversões.',1],compare:['Comparar','Escolher o sinal <, = ou >.',1],order:['Ordenar','Ordenar por ordem crescente.',1],representation:['Representações equivalentes','Fração, dízima e período.',1],exact:['Valor exato','Usar a fração em vez do valor aproximado.',1],error:['Análise de erros','Identificar procedimentos corretos e incorretos.',1],calculate:['Cálculo com dízimas','Multiplicar por um número inteiro.',1],problem:['Problemas','Situações do dia a dia.',1]};
window.MathLabFicha.init({titulo:'Dízimas',statementEsc:true,anos:[{v:8,l:'8.º ano'}],
 tipos:T.keys.map(k=>({k,l:L[k][0],d:L[k][1],n:L[k][2]})),
 gerar:(k,y,l)=>T.generate(k,l,null)});
})();
