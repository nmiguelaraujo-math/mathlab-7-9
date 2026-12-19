(()=>{'use strict';
const T=window.__rationalsTest;if(!T||!window.MathLabFicha)return;
const nomes={equivalent:['Frações equivalentes','Escolher a fração equivalente.',1],properties:['Verdadeiro ou falso','Propriedades dos números racionais.',1],complete:['Completar','Completar igualdades de frações.',1],compare:['Comparar','Escolher o sinal <, = ou >.',1],order:['Ordenar','Ordenar racionais por ordem crescente.',1],representation:['Representações equivalentes','Fração, decimal e percentagem.',1],membership:['Pertença a conjuntos','ℕ, ℤ e ℚ.',1],numeric:['Calcular','Adição e subtração de racionais.',2],operation:['Operações com estratégia','Multiplicação e divisão com simplificação.',1],problem:['Problemas','Situações do dia a dia.',2]};
window.MathLabFicha.init({titulo:'Números racionais',anos:[{v:7,l:'7.º ano'},{v:8,l:'8.º ano'}],
 tipos:T.keys.map(k=>({k,l:nomes[k]?nomes[k][0]:k,d:nomes[k]?nomes[k][1]:'',n:nomes[k]?nomes[k][2]:1})),
 gerar:(k,y,l)=>T.generate(k,y,l)});
})();
