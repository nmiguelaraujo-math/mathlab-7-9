/* MathLab 7–9 · Sequências e sucessões (7.º ano) · V1 · geradores (sem DOM; testáveis em Node) */
(function(root){'use strict';
const ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,pick=a=>a[ri(0,a.length-1)];
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=ri(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const par=v=>v<0?`(${v})`:String(v);
let uid=0;
function base(o){return Object.assign({id:'SEQ-'+(++uid)+'-'+Math.random().toString(36).slice(2,6),level:1,helps:[],steps:[],figure:null,solutionFigure:null},o)}
/* an + b em TeX */
function linTex(a,b,v='n'){let s='';if(a!==0)s+=(a<0?'-':'')+(Math.abs(a)===1?'':Math.abs(a))+v;if(b!==0)s+=(b<0?'-':(s?'+':''))+Math.abs(b);return s||'0'}
const gen=(a,b)=>`a_n=${linTex(a,b)}`;
const listTex=(arr,more=true)=>arr.join(',\\ ')+(more?',\\ \\ldots':'');
/* ───── opções ───── */
function numOptions(correct,cands,unit=''){
  const seen=new Set([correct]),out=[{v:correct,ok:true}];
  for(const v of shuffle(cands)){if(!Number.isInteger(v)||seen.has(v))continue;seen.add(v);out.push({v,ok:false});if(out.length>=4)break}
  let k=1;while(out.length<4){for(const v of [correct+k,correct-k]){if(!seen.has(v)&&out.length<4){seen.add(v);out.push({v,ok:false})}}k++}
  const sh=shuffle(out);return{options:sh.map(o=>`${o.v}${unit?' '+unit:''}`),correct:sh.findIndex(o=>o.ok),text:true}}
function choose(correctStr,wrongs){const seen=new Set([correctStr]),out=[{s:correctStr,ok:true}];
  for(const w of shuffle(wrongs)){if(seen.has(w))continue;seen.add(w);out.push({s:w,ok:false});if(out.length>=4)break}
  const sh=shuffle(out);return{options:sh.map(o=>o.s),correct:sh.findIndex(o=>o.ok),html:true}}
/* ───── parâmetros por nível ───── */
function pickAB(level){
  if(level===1)return{a:ri(2,6),b:ri(0,9)};
  if(level===2){const a=ri(2,9)*(Math.random()<.35?-1:1);return{a,b:a<0?ri(20,60):ri(-8,12)}}
  const a=ri(2,12)*(Math.random()<.45?-1:1);return{a,b:a<0?ri(40,120):ri(-15,20)}}
const kMax=l=>l===1?10:l===2?30:100;
const term=(a,b,n)=>a*n+b;

/* ───── termos e termo geral ───── */
function qTerm(level){
  const {a,b}=pickAB(level),k=ri(level===1?4:8,kMax(level)),v=term(a,b,k);
  const steps=[{t:'Substituir n pela ordem do termo',m:[gen(a,b),`a_{${k}}=${a<0?'-'+Math.abs(a):a}\\times ${k}${b<0?'-':'+'}${Math.abs(b)}`.replace(/\+0$/,'')]},{t:'Calcular',m:[`a_{${k}}=${a*k}${b<0?'-':'+'}${Math.abs(b)}=${v}`.replace('+-','-')]}];
  if(b===0)steps[0].m[1]=`a_{${k}}=${a}\\times ${k}`;if(b===0)steps[1].m=[`a_{${k}}=${v}`];
  return base({level,training:'terms',family:'t-term',familyLabel:'Termo de uma sucessão',prompt:`Considera a sucessão de termo geral \\(${gen(a,b)}\\). Qual é o termo de ordem ${k}, \\(a_{${k}}\\)?`,promptTex:true,
    inputKind:'number',expected:v,answer:`a_{${k}}=${v}`,steps,meta:{kind:'term',a,b,k,v},helps:['O termo de ordem k obtém-se substituindo n por k na expressão do termo geral.'],
    mc:numOptions(v,[a*k,a+k+b,a*(k+b),(a+b)*k,v+a,v-a,a*k-b]),fill:{prompt:`Considera \\(${gen(a,b)}\\). Qual é o valor de \\(a_{${k}}\\)?`,expected:v},
    tf:(()=>{const ok=Math.random()<.5,w=ok?v:pick([a*k,v+a,v-a,a*(k+b)].filter(x=>x!==v));return{prompt:`Verdadeiro ou falso: na sucessão \\(${gen(a,b)}\\), \\(a_{${k}}=${w}\\).`,truth:w===v,explain:null}})()})}
function qGen(level){
  const {a,b}=pickAB(level),a1=term(a,b,1),n=ri(4,5),terms=Array.from({length:n},(_,i)=>term(a,b,i+1));
  const correct=`\\(${gen(a,b)}\\)`;
  const alts=[[a,a1],[a1,a],[a,b+a],[a,b-a],[a+1,b],[-a,b],[a,a*2+b]].filter(([x,y])=>!(x===a&&y===b)&&x!==0).map(([x,y])=>`\\(${gen(x,y)}\\)`);
  const steps=[{t:'Calcular a diferença entre termos consecutivos (razão)',m:[`${terms[1]}-${par(terms[0])}=${a}`,`${terms[2]}-${par(terms[1])}=${a}`],text:'A diferença é constante: é uma sucessão em que cada termo se obtém do anterior somando sempre o mesmo número (a razão).'},
    {t:'O coeficiente de n é a razão',m:[`a_n=${a<0?'-':''}${Math.abs(a)===1?'':Math.abs(a)}n+b`]},
    {t:'Usar o 1.º termo para calcular b',m:[`a_1=${a}\\times 1+b=${a1}`,`b=${a1}-${par(a)}=${b}`]},
    {t:'Termo geral',m:[gen(a,b)]}];
  return base({level,training:'terms',family:'t-gen',familyLabel:'Determinar o termo geral',prompt:'Qual é o termo geral da sucessão cujos primeiros termos são os seguintes?',statementTex:listTex(terms),inputKind:'choice',answer:gen(a,b),steps,meta:{kind:'gen',a,b,terms},
    helps:['Calcula a diferença entre termos consecutivos: é o coeficiente de n.','Substitui n = 1 para encontrar o termo independente.'],mc:choose(correct,alts),
    tf:(()=>{const ok=Math.random()<.5,w=ok?[a,b]:pick([[a,a1],[a1,a],[a,b+a]].filter(([x,y])=>!(x===a&&y===b)));return{prompt:`Verdadeiro ou falso: o termo geral da sucessão \\(${listTex(terms)}\\) é \\(${gen(w[0],w[1])}\\).`,truth:w[0]===a&&w[1]===b,explain:null}})()})}
function qNext(level){
  const {a,b}=pickAB(level),n=ri(4,5),terms=Array.from({length:n},(_,i)=>term(a,b,i+1)),k=ri(n+2,level===1?10:level===2?15:25),v=term(a,b,k);
  const steps=[{t:'Determinar a razão',m:[`${terms[1]}-${par(terms[0])}=${a}`],text:`Cada termo obtém-se do anterior ${a>0?'somando':'subtraindo'} ${Math.abs(a)}.`},
    {t:'Determinar o termo geral',m:[gen(a,b)]},{t:`Calcular o termo de ordem ${k}`,m:[`a_{${k}}=${a}\\times ${k}${b<0?'-':'+'}${Math.abs(b)}=${v}`.replace(/\+0=/,'=').replace('+-','-')]}];
  if(b===0)steps[2].m=[`a_{${k}}=${a}\\times ${k}=${v}`];
  return base({level,training:'terms',family:'t-next',familyLabel:'Continuar a sucessão',prompt:`Os primeiros termos de uma sucessão são os seguintes. Qual é o termo de ordem ${k}?`,statementTex:listTex(terms),inputKind:'number',expected:v,answer:`a_{${k}}=${v}`,steps,meta:{kind:'next',a,b,terms,k,v},
    helps:['Descobre a razão (diferença entre termos consecutivos) e o termo geral.'],mc:numOptions(v,[v+a,v-a,terms[n-1]+a*(k-n)+a,a*k,term(a,b,k-1)+1,a*(k+1)+b]),fill:{prompt:`Os primeiros termos são ${terms.join(', ')}, …. Qual é o termo de ordem ${k}?`,expected:v},tf:null})}
function qPos(level){
  const {a,b}=pickAB(level),n=ri(level===1?3:5,level===1?15:level===2?40:80),v=term(a,b,n);
  const steps=[{t:'Escrever a equação aₙ = valor',m:[`${linTex(a,b)}=${v}`]},{t:'Isolar o termo com n',m:[`${linTex(a,0)}=${v}${b<0?'+':'-'}${par(Math.abs(b))}`.replace(/-\((\d+)\)/,'-$1').replace(/\+\((\d+)\)/,'+$1'),`${linTex(a,0)}=${v-b}`].slice(b===0?1:0)},{t:'Dividir pelo coeficiente de n',m:[`n=\\frac{${v-b}}{${par(a)}}=${n}`]},{t:'Conclusão',m:[],text:`\\(${v}\\) é o termo de ordem ${n}.`}];
  const wrong=[v-b,Math.round((v+b)/a)===n?n+2:Math.round((v+b)/a),Math.round(v/a),n+1,n-1,Math.abs(v-b)].filter(x=>Number.isInteger(x)&&x>0);
  return base({level,training:'terms',family:'t-pos',familyLabel:'Ordem de um termo',prompt:`Na sucessão de termo geral \\(${gen(a,b)}\\), qual é a ordem do termo igual a \\(${v}\\)?`,promptTex:true,inputKind:'number',expected:n,answer:`n=${n}`,steps,meta:{kind:'pos',a,b,n,v},
    helps:['Resolve a equação \\(a_n=\\text{valor}\\) em ordem a n.'],mc:numOptions(n,wrong),fill:{prompt:`Na sucessão \\(${gen(a,b)}\\), qual é a ordem do termo igual a ${v}?`,expected:n},
    tf:(()=>{const ok=Math.random()<.5,w=ok?n:pick([n+1,n-1,v-b].filter(x=>x>0&&x!==n));return{prompt:`Verdadeiro ou falso: na sucessão \\(${gen(a,b)}\\), o termo igual a \\(${v}\\) tem ordem ${w}.`,truth:w===n,explain:null}})()})}
function qIs(level){
  const {a,b}=pickAB(Math.max(level,2));let n=ri(3,40),yes=Math.random()<.5,v=term(a,b,n);
  if(!yes){v+=pick([1,2,-1,-2,3]);if(Number.isInteger((v-b)/a)&&(v-b)/a>=1)v+=1}
  const q=(v-b)/a,isTerm=Number.isInteger(q)&&q>=1;
  const frac=Number.isInteger(q)?String(q):`\\frac{${v-b}}{${par(a)}}`;
  const steps=[{t:'Verificar se existe n natural tal que aₙ = valor',m:[`${linTex(a,b)}=${v}`,`n=\\frac{${v-b}}{${par(a)}}${Number.isInteger(q)?'='+q:''}`]},
   {t:'Concluir',m:[],text:isTerm?`Como \\(n=${q}\\) é um número natural, \\(${v}\\) é termo da sucessão (é o termo de ordem ${q}).`:Number.isInteger(q)?`Como \\(n=${q}\\) não é um número natural (positivo), \\(${v}\\) não é termo da sucessão.`:`Como \\(n\\) não é um número inteiro, \\(${v}\\) não é termo da sucessão.`}];
  return base({level,training:'terms',family:'t-is',familyLabel:'Será termo da sucessão?',prompt:`O número \\(${v}\\) é termo da sucessão de termo geral \\(${gen(a,b)}\\)?`,promptTex:true,inputKind:'choice',answer:isTerm?'\\text{Sim}':'\\text{Não}',answerText:isTerm?'Sim':'Não',steps,meta:{kind:'is',a,b,v,isTerm},
    helps:['Um número é termo da sucessão se a equação \\(a_n=\\text{número}\\) tiver solução natural.'],mc:{options:['Sim, é termo da sucessão','Não é termo da sucessão'],correct:isTerm?0:1,text:true},
    tf:{prompt:`Verdadeiro ou falso: o número \\(${v}\\) é termo da sucessão \\(${gen(a,b)}\\).`,truth:isTerm,explain:null}})}

/* ───── padrões em figuras ───── */
const PAT={
 squares:{a:3,b:1,unit:'fósforos',what:'fósforos',draw:(n,u)=>{let s='',w=u;for(let i=0;i<n;i++){const x=i*w;s+=`<line class="m" x1="${x}" y1="0" x2="${x+w}" y2="0"/><line class="m" x1="${x}" y1="${w}" x2="${x+w}" y2="${w}"/><line class="m" x1="${x}" y1="0" x2="${x}" y2="${w}"/>`}s+=`<line class="m" x1="${n*w}" y1="0" x2="${n*w}" y2="${w}"/>`;return{s,w:n*w,h:w}},intro:'Com fósforos, constroem-se filas de quadrados.'},
 triangles:{a:2,b:1,unit:'fósforos',what:'fósforos',draw:(n,u)=>{let s='';const h=u*0.87,p=j=>[j*u/2,j%2===0?h:0];for(let j=0;j<=n;j++){const A=p(j),B=p(j+1);s+=`<line class="m" x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}"/>`}for(let i=1;i<=n;i++){const A=p(i-1),B=p(i+1);s+=`<line class="m" x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}"/>`}return{s,w:(n+1)*u/2,h}},intro:'Com fósforos, constroem-se filas de triângulos.'},
 L:{a:2,b:-1,unit:'quadrados',what:'quadrados',draw:(n,u)=>{let s='';const w=u*0.8;for(let i=0;i<n;i++)s+=`<rect class="m" x="${i*w}" y="${(n-1)*w}" width="${w-2}" height="${w-2}"/>`;for(let j=0;j<n-1;j++)s+=`<rect class="m" x="0" y="${j*w}" width="${w-2}" height="${w-2}"/>`;return{s,w:n*w,h:n*w}},intro:'Constroem-se figuras em L com quadrados.'},
 dots:{a:3,b:2,unit:'bolas',what:'bolas',draw:(n,u)=>{let s='';const d=u*0.6;for(let i=0;i<n;i++)for(let j=0;j<3;j++)s+=`<circle class="m" cx="${d+i*d}" cy="${j*d+d/2}" r="${d*0.32}"/>`;s+=`<circle class="m" cx="0" cy="${d*1.5}" r="${d*0.32}"/><circle class="m" cx="${d*(n+1)}" cy="${d*1.5}" r="${d*0.32}"/>`;return{s,w:d*(n+1),h:3*d}},intro:'Uma figura é formada por colunas de 3 bolas e ainda uma bola em cada extremo.'}};
function patSVG(type,figs=[1,2,3],showLabels=true){
  const P=PAT[type],u=30,gap=26;let x=12,body='',maxH=0;const drawn=figs.map(n=>({n,...P.draw(n,u)}));drawn.forEach(f=>{maxH=Math.max(maxH,f.h)});
  drawn.forEach(f=>{body+=`<g data-n="${f.n}" transform="translate(${x},${14+(maxH-f.h)})">${f.s}</g>`;if(showLabels)body+=`<text x="${x+f.w/2}" y="${maxH+38}" text-anchor="middle" font-size="12" font-weight="700" font-family="Arial,sans-serif" fill="#23364b">Figura ${f.n}</text>`;x+=f.w+gap});
  const W=Math.max(300,x+4),H=maxH+50;
  const css=`<style>.seqFig .m{stroke:#b4651e;stroke-width:4;stroke-linecap:round;fill:none}.seqFig circle.m{fill:#315ee7;stroke:none}.seqFig rect.m{fill:#d9e5ff;stroke:#315ee7;stroke-width:2}</style>`;
  return `<svg class="sysGraph seqFig" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Primeiras figuras de uma sequência">${css}${body}</svg>`}
function qPatGen(level){
  const type=pick(level===1?['squares','triangles']:['squares','triangles','L','dots']),P=PAT[type];
  const c=[1,2,3].map(n=>P.a*n+P.b);const correct=`\\(${gen(P.a,P.b)}\\)`;
  const alts=[[P.a,P.b+1],[P.a,P.b-1],[P.a+1,P.b],[P.b===0?P.a+2:c[0],P.a],[P.a*2,P.b],[1,c[0]-1]].filter(([x,y])=>!(x===P.a&&y===P.b)).map(([x,y])=>`\\(${gen(x,y)}\\)`);
  return base({level,training:'patterns',family:'p-gen:'+type,familyLabel:'Termo geral de um padrão',prompt:`Seja \\(a_n\\) o número de ${P.what} da figura n. Qual é o termo geral da sucessão?`,promptTex:true,statementHtml:P.intro,figure:patSVG(type),inputKind:'choice',answer:gen(P.a,P.b),
    steps:[{t:'Contar os elementos das primeiras figuras',m:[`a_1=${c[0]},\\ a_2=${c[1]},\\ a_3=${c[2]}`]},{t:'Calcular a diferença entre figuras consecutivas',m:[`${c[1]}-${c[0]}=${P.a},\\quad ${c[2]}-${c[1]}=${P.a}`],text:`Em cada figura acrescentam-se ${P.a} ${P.what}: a razão é ${P.a}.`},{t:'Determinar b com a₁',m:[`${P.a}\\times 1+b=${c[0]}\\ \\Rightarrow\\ b=${P.b}`]},{t:'Termo geral',m:[gen(P.a,P.b)]}],
    meta:{kind:'patgen',type,a:P.a,b:P.b},helps:['Conta os elementos das figuras 1, 2 e 3. Quantos se acrescentam de uma figura para a seguinte?'],mc:choose(correct,alts),tf:null,solutionFigure:null})}
function qPatVal(level){
  const type=pick(level===1?['squares','triangles']:['squares','triangles','L','dots']),P=PAT[type],mode=pick(level===1?['val','val','next']:['val','ord','next']);
  const c=[1,2,3].map(n=>P.a*n+P.b);
  if(mode==='ord'){const n=ri(8,40),v=P.a*n+P.b;
    return base({level,training:'patterns',family:'p-ord:'+type,familyLabel:'Ordem de uma figura',prompt:`Seguindo o padrão, qual é a ordem da figura que tem ${v} ${P.what}?`,statementHtml:P.intro,figure:patSVG(type),inputKind:'number',expected:n,answer:`n=${n}`,
      steps:[{t:'Determinar o termo geral',m:[gen(P.a,P.b)]},{t:'Resolver aₙ = valor',m:[`${linTex(P.a,P.b)}=${v}`,`${linTex(P.a,0)}=${v-P.b}`,`n=${n}`]}],meta:{kind:'patord',type,a:P.a,b:P.b,n,v},helps:['Determina primeiro o termo geral e depois resolve a equação.'],mc:numOptions(n,[v-P.b,n+1,n-1,Math.round(v/P.a)]),fill:{prompt:`Qual é a ordem da figura que tem ${v} ${P.what}? (padrão da figura)`,expected:n},tf:null})}
  const k=mode==='next'?4:ri(8,mode==='val'&&level>=3?60:30),v=P.a*k+P.b;
  return base({level,training:'patterns',family:'p-val:'+type,familyLabel:'Valor de um termo do padrão',prompt:`Seguindo o padrão, quantos ${P.what} tem a figura ${k}?`,statementHtml:P.intro,figure:patSVG(type),inputKind:'number',expected:v,answer:`a_{${k}}=${v}`,
    steps:[{t:'Contar as primeiras figuras',m:[`a_1=${c[0]},\\ a_2=${c[1]},\\ a_3=${c[2]}`]},{t:'Determinar o termo geral',m:[gen(P.a,P.b)]},{t:`Calcular a figura ${k}`,m:[`a_{${k}}=${P.a}\\times ${k}${P.b<0?'-':P.b?'+':''}${P.b?Math.abs(P.b):''}=${v}`]}],solutionFigure:mode==='next'?patSVG(type,[1,2,3,4]):null,
    meta:{kind:'patval',type,a:P.a,b:P.b,k,v},helps:['Descobre quantos elementos se acrescentam de figura para figura e escreve o termo geral.'],mc:numOptions(v,[v+P.a,v-P.a,P.a*k,c[2]+(k-3)*P.a+P.a,P.a*(k+P.b)]),fill:{prompt:`Seguindo o padrão (figuras 1, 2 e 3 desenhadas), quantos ${P.what} tem a figura ${k}?`,expected:v},tf:null})}

/* ───── problemas ───── */
function pq(level,fam,text,ans,unit,steps,wrong){return base({level,training:'problems',family:'problem-'+fam,familyLabel:'Problema',prompt:'Resolve o problema.',statementHtml:text,inputKind:'number',expected:ans,unit,answer:`\\text{${ans}${unit?' '+unit:''}}`,answerText:`${ans}${unit?' '+unit:''}`,
  steps:[...steps,{t:'Responder no contexto',m:[],text:`Resposta: ${ans}${unit?' '+unit:''}.`}],helps:['Escreve o termo geral da sucessão e depois usa-o para responder.'],meta:{kind:'problem',fam,ans},mc:numOptions(ans,wrong,unit),fill:{prompt:'Resolve o problema (só o número).',expected:ans},tf:null})}
const PR={
 save:l=>{const s=ri(10,60),w=ri(3,9),n=ri(8,30);const v=s+w*n;return pq(l,'poupanca',`A Marta tem ${s} € no mealheiro e passa a guardar ${w} € em cada semana. Seja \\(a_n\\) a quantia que tem ao fim de n semanas. Quanto dinheiro tem ao fim de ${n} semanas?`,v,'€',[{t:'Escrever o termo geral',m:[`a_n=${w}n+${s}`]},{t:'Calcular aₙ',m:[`a_{${n}}=${w}\\times ${n}+${s}=${v}`]}],[w*n,v-w,s+n,(s+w)*n])},
 cinema:l=>{const f=ri(8,16),d=ri(2,4),n=ri(10,25);const v=f+d*(n-1);return pq(l,'cinema',`Numa sala de cinema, a primeira fila tem ${f} lugares e cada fila tem mais ${d} lugares do que a anterior. Quantos lugares tem a fila ${n}?`,v,'lugares',[{t:'Razão e 1.º termo',m:[`r=${d},\\ a_1=${f}`]},{t:'Termo geral',m:[`a_n=${d}n+${f-d}`]},{t:'Calcular aₙ',m:[`a_{${n}}=${d}\\times ${n}+${f-d}=${v}`]}],[f+d*n,d*n,v-d,f*n])},
 plant:l=>{const h=ri(8,20),g=ri(2,5),n=ri(6,20);const v=h+g*n;return pq(l,'planta',`Uma planta tem ${h} cm de altura no início do estudo e cresce ${g} cm por semana. Qual é a altura da planta ao fim de ${n} semanas?`,v,'cm',[{t:'Termo geral',m:[`a_n=${g}n+${h}`]},{t:'Calcular aₙ',m:[`a_{${n}}=${g}\\times ${n}+${h}=${v}`]}],[g*n,v-g,h+n,(h+g)*n])},
 tables:l=>{const n=ri(6,25);const v=2*n+2;return pq(l,'mesas',`Num restaurante, juntam-se mesas retangulares em fila. Uma mesa tem 4 lugares, duas mesas juntas têm 6 lugares, três mesas juntas têm 8 lugares, e assim sucessivamente. Quantos lugares há com ${n} mesas juntas?`,v,'lugares',[{t:'Razão',m:[`6-4=2,\\ 8-6=2`]},{t:'Termo geral',m:['a_n=2n+2']},{t:'Calcular aₙ',m:[`a_{${n}}=2\\times ${n}+2=${v}`]}],[2*n,v+2,4*n,v-2])},
 stairs:l=>{const h=ri(15,20),n=ri(8,25);const v=h*n;return pq(l,'escada',`Numa escada, cada degrau tem ${h} cm de altura. A que altura do chão está o degrau ${n}? Responde em centímetros.`,v,'cm',[{t:'Termo geral',m:[`a_n=${h}n`]},{t:'Calcular aₙ',m:[`a_{${n}}=${h}\\times ${n}=${v}`]}],[v+h,v-h,h+n,h*(n-1)+n])},
 order:l=>{const s=ri(20,60),w=ri(5,12),n=ri(6,20);const v=s+w*n;return pq(l,'ordem',`Um ginásio cobra ${s} € de inscrição e ${w} € por mês. Quantos meses passaram quando o total pago é de ${v} €?`,n,'meses',[{t:'Termo geral',m:[`a_n=${w}n+${s}`]},{t:'Resolver aₙ = valor',m:[`${w}n+${s}=${v}`,`${w}n=${v-s}`,`n=${n}`]}],[v-s,n+1,n-1,Math.round(v/w)])},
 temp:l=>{const t0=ri(5,15),d=ri(2,4),n=ri(3,6);const v=t0-d*n;return pq(l,'temperatura',`A temperatura num congelador é de ${t0} °C quando se liga e desce ${d} °C por hora. Qual é a temperatura ao fim de ${n} horas?`,v,'°C',[{t:'Termo geral',m:[`a_n=-${d}n+${t0}`]},{t:'Calcular aₙ',m:[`a_{${n}}=-${d}\\times ${n}+${t0}=${v}`]}],[t0+d*n,d*n,-v,t0-d])}};
function qProblem(level){const pool=level===1?['save','plant','stairs','tables']:level===2?['save','cinema','tables','order','plant']:['cinema','order','temp','save','tables','order'];return PR[pick(pool)](level)}

/* ───── conceitos ───── */
const TF=[
 ['Numa sucessão de termo geral \\(a_n=4n+1\\), cada termo é igual ao anterior mais 4.',true,'A razão é o coeficiente de n: \\(a_{n+1}-a_n=4\\).'],
 ['A sucessão de termo geral \\(a_n=7-2n\\) é crescente.',false,'A razão é \\(-2<0\\): cada termo é menor do que o anterior, logo a sucessão é decrescente.'],
 ['A sucessão de termo geral \\(a_n=3n\\) é crescente.',true,'A razão é 3, positiva: os termos aumentam.'],
 ['O termo de ordem 1 da sucessão \\(a_n=5n-2\\) é 5.',false,'\\(a_1=5\\times1-2=3\\).'],
 ['Numa sucessão, a ordem de um termo pode ser um número negativo.',false,'A ordem é um número natural: 1, 2, 3, …'],
 ['Os termos de uma sucessão podem ser números negativos.',true,'Por exemplo, em \\(a_n=10-3n\\), \\(a_5=-5\\).'],
 ['Numa sucessão em que cada termo é o anterior mais 6, a razão é 6.',true,'A razão é a diferença constante entre termos consecutivos.'],
 ['A sucessão 2, 4, 8, 16, … tem razão constante (diferença constante).',false,'As diferenças são 2, 4, 8, …: não são constantes, logo não é do tipo \\(an+b\\).'],
 ['A sucessão 3, 3, 3, 3, … é um exemplo de sucessão constante.',true,'Todos os termos são iguais: razão 0, \\(a_n=3\\).'],
 ['O termo geral permite calcular qualquer termo sem conhecer os anteriores.',true,'Basta substituir n pela ordem do termo.']];
function qTF(level){const [s,t,e]=pick(TF);
  return base({level,training:'concepts',family:'concept-tf',familyLabel:'Verdadeiro ou falso',prompt:'Indica se a afirmação é verdadeira ou falsa.',statementHtml:s,inputKind:'choice',answer:t?'\\text{Verdadeira}':'\\text{Falsa}',answerText:t?'Verdadeira':'Falsa',steps:[{t:t?'Afirmação verdadeira':'Afirmação falsa',m:[],text:e}],helps:['Pensa na razão e no termo geral.'],mc:{options:['Verdadeira','Falsa'],correct:t?0:1,short:true},tf:{prompt:'Indica se a afirmação é verdadeira ou falsa.',truth:t,explain:e,statement:s,static:true}})}
function qMono(level){
  const {a,b}=pickAB(Math.max(2,level)),up=a>0,r=a;
  return base({level,training:'concepts',family:'c-mono',familyLabel:'Crescente ou decrescente',prompt:`A sucessão de termo geral \\(${gen(a,b)}\\) é crescente ou decrescente?`,promptTex:true,inputKind:'choice',answer:up?'\\text{Crescente}':'\\text{Decrescente}',answerText:up?'Crescente':'Decrescente',
    steps:[{t:'Observar a razão (o coeficiente de n)',m:[`r=${a}`],text:up?'A razão é positiva: cada termo é maior do que o anterior, logo a sucessão é crescente.':'A razão é negativa: cada termo é menor do que o anterior, logo a sucessão é decrescente.'},{t:'Confirmar com os primeiros termos',m:[`a_1=${term(a,b,1)},\\ a_2=${term(a,b,2)},\\ a_3=${term(a,b,3)}`]}],meta:{kind:'mono',a,b,up},
    helps:['Compara a_1, a_2 e a_3 ou analisa o sinal da razão.'],mc:{options:['Crescente','Decrescente','Constante'],correct:up?0:1,text:true},tf:null})}
function qError(level){
  const kind=pick(['par','gen','div','razao','ordem']);let stmt,diag,wr,steps;
  const a=ri(2,6),b=ri(1,9),k=ri(4,9);
  if(kind==='par'){stmt=`a_n=${a}n+${b}\\ \\Rightarrow\\ a_{${k}}=${a}\\times(${k}+${b})=${a*(k+b)}`;diag='Multiplicou o coeficiente por \\(k+b\\); deve substituir n por k e só depois somar b.';wr=['Esqueceu-se de somar b.','Trocou a por b.','Não há erro.'];steps=[{t:'Substituir n por k e somar b no fim',m:[`a_{${k}}=${a}\\times ${k}+${b}=${a*k+b}`]}]}
  else if(kind==='gen'){const t=[b+a,b+2*a,b+3*a];stmt=`${t.join(',\\ ')},\\ldots\\ \\Rightarrow\\ r=${a}\\ \\text{e}\\ a_n=${a}n+${t[0]}`;diag=`O termo independente não é o 1.º termo: \\(b=a_1-r=${t[0]}-${a}=${b}\\).`;wr=['A razão está errada.','Devia usar \\(a_n=n+r\\).','Não há erro.'];steps=[{t:'Calcular b = a₁ − r',m:[`b=${t[0]}-${a}=${b}`,`a_n=${a}n+${b}`]}]}
  else if(kind==='div'){const n=ri(4,12),v=a*n+b;stmt=`${a}n+${b}=${v}\\ \\Rightarrow\\ n=${v}-${b}=${v-b}`;diag='Depois de subtrair b, falta dividir pelo coeficiente de n.';wr=['Devia ter somado b.','O valor de v está errado.','Não há erro.'];steps=[{t:'Dividir por a',m:[`${a}n=${v-b}\\ \\Rightarrow\\ n=\\frac{${v-b}}{${a}}=${n}`]}]}
  else if(kind==='razao'){const t=[b+a,b+2*a,b+3*a];stmt=`${t.join(',\\ ')},\\ldots\\ \\Rightarrow\\ r=\\frac{${t[1]}}{${t[0]}}`;diag='Na sucessão com diferença constante a razão obtém-se por subtração, não por divisão.';wr=['Devia somar os termos.','Devia usar o último termo.','Não há erro.'];steps=[{t:'Subtrair termos consecutivos',m:[`r=${t[1]}-${t[0]}=${a}`]}]}
  else{stmt=`a_n=${a}n-${b}\\ \\Rightarrow\\ a_1=${a}-${b}=${a-b},\\ a_0=${-b}`;diag='A ordem dos termos começa em 1: \\(a_0\\) não existe.';wr=['Devia calcular a_2.','O termo a₁ está mal calculado.','Não há erro.'];steps=[{t:'Só existem termos de ordem 1, 2, 3, …',m:[`a_1=${a-b}`]}]}
  const opts=shuffle([[diag,true],...wr.map(w=>[w,false])]);
  return base({level,training:'concepts',family:'concept-error-'+kind,familyLabel:'Análise de erros',prompt:'Um aluno resolveu assim. Identifica o erro cometido.',statementTex:stmt,inputKind:'choice',answer:diag,answerText:diag,steps,helps:['Repete o cálculo com cuidado e compara com o do aluno.'],mc:{options:opts.map(o=>o[0]),correct:opts.findIndex(o=>o[1]),text:true,html:true},tf:null})}

const generators={terms:l=>pick([qTerm,qGen,qNext,qPos,qIs,qTerm,qPos])(l),patterns:l=>pick([qPatGen,qPatVal,qPatVal])(l),problems:qProblem,concepts:l=>pick([qTF,qMono,qError,qError])(l)};
const familyGenerators={term:qTerm,gen:qGen,next:qNext,pos:qPos,is:qIs,patgen:qPatGen,patval:qPatVal,problems:qProblem,concepts:qTF,mono:qMono,errors:qError};
function generate(training,level,family){return (family?familyGenerators[family]:generators[training])(level)}
root.MathLabSequencias={generate,generators,familyGenerators,patSVG,linTex,gen,term,PAT};
if(typeof module!=='undefined')module.exports=root.MathLabSequencias;
})(typeof window!=='undefined'?window:globalThis);
