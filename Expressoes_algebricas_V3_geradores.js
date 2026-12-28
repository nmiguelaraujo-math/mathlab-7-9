/* MathLab 7–9 · Expressões algébricas · adaptador para a Ficha global.
   Usa o motor original (Expressoes_algebricas_V3_engine.js) sem o alterar: devolve as perguntas no modelo comum. */
(function(root){'use strict';
const E=root.MathLabExpressions;if(!E)return;
const ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=ri(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const norm=s=>String(s).replace(/\s+/g,'');
let uid=0;
function conv(r,want,fid,label){
 const q={id:'EX-'+(++uid),level:r.level,training:want,family:fid,familyLabel:label,prompt:r.prompt,answer:r.answerTex,steps:(r.steps||[]).map(([t,m])=>({t,m:[m]})),helps:r.helps||[],meta:{old:r.family,year:r.year}};
 if(r.visualHtml)q.figure=r.visualHtml;else if(r.isText)q.statementHtml=r.statement;else q.statementTex=r.statement;
 const wrong=[...new Set((r.wrong||[]).filter(x=>x&&norm(x)!==norm(r.answerTex)))];
 if(want==='mc'&&wrong.length>=3){const w3=shuffle(wrong).slice(0,3),all=shuffle([r.answerTex,...w3]);q.inputKind='choice';q.mc={options:all.map(x=>'\\('+x+'\\)'),correct:all.indexOf(r.answerTex)};q.expected=q.mc.correct}
 else q.inputKind='expr';
 return q}
const fg={},YEARS={},TYPES={},LABEL={};
[7,8,9].forEach(y=>Object.keys(E.maps[y]).forEach(k=>{const id=y+'-'+k;YEARS[id]=[y];LABEL[id]=E.categoryLabels[y][k]+' ('+y+'.º)';
 const prob=/problemas|demonstracoes/.test(k);
 let mcOk=0,n=30;for(let i=0;i<n;i++){try{if((E.generate(y,2,k).wrong||[]).filter(Boolean).length>=3)mcOk++}catch(e){}}
 const base=k==='demonstracoes'?['prob']:prob?['prob']:['calc'];TYPES[id]=mcOk>=n*.4?[...base,'mc']:base;
 fg[id]=(level,want)=>{let r,g=0;want=TYPES[id].includes(want)?want:TYPES[id][0];
  do{r=E.generate(y,level,k);g++}while(want==='mc'&&(r.wrong||[]).filter(Boolean).length<3&&g<60);
  return conv(r,want,id,LABEL[id])}}));
function generate(training,level,family,year,want){const f=family&&fg[family]?family:Object.keys(fg).filter(i=>!year||YEARS[i].includes(+year))[ri(0,0)];const q=fg[f](level||2,want);return q}
root.MathLabExpressoes={generate,generators:{},familyGenerators:fg,familyYears:f=>YEARS[f]||[],familyTypes:f=>TYPES[f]||['calc'],familyLabels:LABEL};
})(typeof window!=='undefined'?window:globalThis);
