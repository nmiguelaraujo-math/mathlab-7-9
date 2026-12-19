(()=>{'use strict';
const T=window.__rootsTest;if(!T||!window.MathLabFicha)return;
const L={direct:['Calcular raízes','Quadrados e cubos perfeitos.'],property:['Verdadeiro ou falso','Propriedades das raízes.'],complete:['Completar','Completar igualdades.'],sign:['Comparar','Escolher o sinal <, = ou >.'],order:['Ordenar','Ordenar por ordem crescente.'],representation:['Representações equivalentes','Radical e potência.'],membership:['Pertença a conjuntos','ℕ, ℤ, ℚ e números irracionais.'],expression:['Expressões com raízes','Calcular e simplificar.'],approximate:['Aproximações','Valores aproximados de raízes.'],error:['Análise de erros','Identificar procedimentos corretos e incorretos.'],problem:['Problemas','Situações do dia a dia.']};
window.MathLabFicha.init({titulo:'Raízes quadradas e cúbicas',statementEsc:true,anos:[{v:8,l:'8.º ano'}],
 tipos:T.keys.map(k=>({k,l:L[k][0],d:L[k][1],n:1})),
 gerar:(k,y,l)=>T.generate(k,l,null)});
})();
