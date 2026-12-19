(()=>{'use strict';
const T=window.__ncTest;if(!T||!window.MathLabFicha)return;
const L={conversion:['Conversão para notação científica','Escolher a escrita correta.',1],property:['Verdadeiro ou falso','Propriedades e operações.',1],missing:['Expoente em falta','Completar igualdades.',1],compare:['Comparar','Escolher o sinal <, = ou >.',1],order:['Ordenar','Ordenar por ordem crescente.',1],mult:['Multiplicação','Resultado normalizado.',1],div:['Divisão','Resultado normalizado.',1],add:['Adição','Expoentes iguais ou diferentes.',1],subtract:['Subtração','Expoentes iguais ou diferentes.',1],problem:['Problemas','Situações com grandezas muito grandes ou muito pequenas.',1],chain:['Prioridade das operações','Expressões com parênteses.',0],mixed:['Multiplicar ou dividir por um número','Resultado normalizado.',0]};
window.MathLabFicha.init({titulo:'Notação científica',statementEsc:true,anos:[{v:7,l:'7.º ano'},{v:8,l:'8.º ano'}],
 tipos:T.keys.map(k=>({k,l:L[k][0],d:L[k][1],n:L[k][2]})),
 gerar:(k,y,l)=>T.generate(k,l,y)});
})();
