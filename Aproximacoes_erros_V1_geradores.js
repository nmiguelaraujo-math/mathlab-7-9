/* MathLab 7–9 · Aproximações e erros (9.º ano) · V1 · geradores (sem DOM; testáveis em Node) */
(function(root){'use strict';
const ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,pick=a=>a[ri(0,a.length-1)];
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=ri(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const f2=v=>Math.round(v*100)/100;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const fmt=v=>String(Math.round(v*1e6)/1e6).replace('.',',');
const fmtTex=v=>fmt(v).replace(',','{,}');
let uid=0;
const fixLt=s=>typeof s==='string'?s.replace(/</g,'\\lt ').replace(/>/g,'\\gt '):s;
function base(o){if(o.steps)o.steps=o.steps.map(s=>Object.assign({},s,{m:(s.m||[]).map(fixLt)}));if(o.statementTex)o.statementTex=fixLt(o.statementTex);if(typeof o.answer==='string'&&o.inputKind!=='choice')o.answer=fixLt(o.answer);return Object.assign({id:'AP-'+(++uid)+'-'+Math.random().toString(36).slice(2,6),level:1,helps:[],steps:[],figure:null,solutionFigure:null,unit:''},o)}
/* ───── opções ───── */
function optsN(correct,cands,o={}){
  const unit=o.unit||'',step=o.step||1,max=o.max===undefined?Infinity:o.max,f=v=>fmt(v)+(unit?(unit==='°'?'':' ')+unit:''),ok=v=>Number.isFinite(v)&&v>=0&&v<=max+1e-9;
  const seen=new Set([f(correct)]),out=[{s:f(correct),ok:true}];
  for(const v of shuffle(cands.map(x=>Math.round(x*1e6)/1e6))){if(!ok(v))continue;const s=f(v);if(seen.has(s))continue;seen.add(s);out.push({s,ok:false});if(out.length>=4)break}
  for(let k=1;out.length<4&&k<400;k++){for(const v0 of [correct+k*step,correct-k*step]){const v=Math.round(v0*1e6)/1e6,s=f(v);if(ok(v)&&!seen.has(s)&&out.length<4){seen.add(s);out.push({s,ok:false})}}}
  const sh=shuffle(out);return{options:sh.map(x=>x.s),correct:sh.findIndex(x=>x.ok),text:true}}
function chooseText(correct,wrongs,n=4){const seen=new Set([correct]),out=[{s:correct,ok:true}];for(const w of shuffle(wrongs)){if(seen.has(w))continue;seen.add(w);out.push({s:w,ok:false});if(out.length>=n)break}const sh=shuffle(out);return{options:sh.map(x=>x.s),correct:sh.findIndex(x=>x.ok),text:true}}
function tfNum(make,v,wrongs,unit=''){const ok=Math.random()<.5,cl=wrongs.filter(x=>x>=0&&Math.abs(x-v)>1e-9),w=ok||!cl.length?v:pick(cl);return{prompt:make(fmt(w)+(unit?(unit==='°'?'':' ')+unit:'')),truth:Math.abs(w-v)<1e-9,explain:null}}
function numQ(o){
  const mc=optsN(o.expected,o.wrongs||[],{unit:o.unit,step:o.step,max:o.max});
  const ans=o.answerTex||fmtTex(o.expected)+(o.unit?`\\text{ ${o.unit.replace('%','\\%')}}`:'');
  const q=Object.assign({},o);delete q.wrongs;delete q.tfMake;delete q.step;delete q.max;delete q.fillPrompt;delete q.answerTex;
  return base(Object.assign(q,{inputKind:'number',answer:ans,mc,fill:{prompt:o.fillPrompt||o.prompt,expected:o.expected},tf:o.tfMake?tfNum(o.tfMake,o.expected,o.wrongs||[],o.unit):null}))}
function choiceQ(o){return base(Object.assign({inputKind:'choice',tf:null},o))}
const frTex=(p,q)=>{const g=gcd(p,q);p/=g;q/=g;return q===1?String(p):`\\frac{${p}}{${q}}`};
const frOpt=(p,q)=>`\\(${frTex(p,q)}\\)`;
const terminating=q=>{while(q%2===0)q/=2;while(q%5===0)q/=5;return q===1};
/* ═════════ FIGURAS ═════════ */
const COL={ink:'#23364b',given:'#315ee7',unk:'#d9480f',fill:'#eef3ff',fill2:'#fff1e6',grid:'#d5dde8'};
const px=v=>f2(v),FF='font-family="Arial,sans-serif"';
const line=(x1,y1,x2,y2,w=2,col=COL.ink,dash='')=>`<line x1="${px(x1)}" y1="${px(y1)}" x2="${px(x2)}" y2="${px(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dash?` stroke-dasharray="${dash}"`:''}/>`;
const HALO='stroke="#fff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round"';
const txt=(x,y,s,o={})=>`<text${o.cls?` class="${o.cls}"`:''}${o.data||''} x="${px(x)}" y="${px(y)}" text-anchor="${o.a||'middle'}" font-size="${o.fs||12}" ${o.b?'font-weight="700" ':''}${FF} fill="${o.c||COL.ink}"${o.halo?' '+HALO:''}${o.rot?` transform="rotate(${o.rot} ${px(x)} ${px(y)})"`:''}>${s}</text>`;
const wrapSvg=(W,H,body,label)=>`<svg class="sysGraph estFig" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label||'Representação gráfica'}">${body}</svg>`;
/* ═════════ NÚMEROS E ARREDONDAMENTOS ═════════ */
const P10=k=>Math.pow(10,k),R=(x,k)=>+x.toFixed(k);
const dfl=(v,k)=>R(Math.floor(v*P10(k)+1e-9)/P10(k),k);          // por defeito
const dce=(v,k)=>R(dfl(v,k)+1/P10(k),k);                          // por excesso
const drd=(v,k)=>R(Math.floor(v*P10(k)+.5+1e-9)/P10(k),k);        // arredondamento (5 sobe)
const frac=(v,k)=>{const t=v*P10(k);return t-Math.floor(t)};
const safe=(v,k)=>{const f=frac(v,k);return f>1e-5&&f<1-1e-5&&Math.abs(f-.5)>1e-5};
const dstr=(x,k)=>x.toFixed(k).replace('.',',');                  // mantém zeros finais
const dtex=(x,k)=>x.toFixed(k).replace('.','{,}');
const digs=(v,n=7)=>(Math.floor(v*P10(n)+1e-9)/P10(n)).toFixed(n).replace('.','{,}');
const PREC=['','às décimas','às centésimas','às milésimas','às décimas de milésima'];
const prec=k=>PREC[k];
const SQ=[2,3,5,6,7,10,11,12,13,14,15,17,19,20,21,22,23,24,26,28,29,30],CB=[2,3,4,5,6,7,9,10,11,12,13,14];
const BANK=[];
SQ.forEach(n=>BANK.push({kind:'sq',n,tex:`\\sqrt{${n}}`,txt:`√${n}`,v:Math.sqrt(n),lvl:1}));
BANK.push({kind:'pi',tex:'\\pi',txt:'π',v:Math.PI,lvl:2});
CB.forEach(n=>BANK.push({kind:'cb',n,tex:`\\sqrt[3]{${n}}`,txt:`∛${n}`,v:Math.cbrt(n),lvl:2}));
[[2,3],[5,6],[1,7],[2,7],[4,9],[5,11],[3,13],[7,12]].forEach(([p,q])=>BANK.push({kind:'fr',p,q,tex:`\\frac{${p}}{${q}}`,txt:`${p}/${q}`,v:p/q,lvl:3}));
function pickNum(level,k,not){const pool=BANK.filter(b=>b.lvl<=level&&safe(b.v,k)&&(!not||b.txt!==not.txt));return pick(pool)}
const levelK=l=>l===1?pick([1,2]):l===2?pick([1,2,3]):pick([2,3,4]);
const T=(training,family,familyLabel,level)=>({level,training,family,familyLabel});
/* ───── reta numérica ───── */
function nlFig(a,b,v,o={}){const W=460,H=104,x0=45,x1=415,X=t=>x0+(t-a)/(b-a)*(x1-x0),k=o.k||1,y=56;
  let s=line(x0-20,y,x1+20,y,2.5)+line(x0,y-11,x0,y+11,2.5)+line(x1,y-11,x1,y+11,2.5);
  if(o.mid){const m=(a+b)/2;s+=line(X(m),y-7,X(m),y+7,1.5,COL.grid,'3 3')+txt(X(m),y+30,fmt(R(m,k+1)),{fs:11,c:'#7b8794'})}
  s+=txt(x0,y+30,fmt(a),{fs:13,b:1})+txt(x1,y+30,fmt(b),{fs:13,b:1});
  if(o.hl!==undefined){const h=o.hl;s+=`<circle cx="${px(X(h))}" cy="${y}" r="9" fill="none" stroke="${COL.given}" stroke-width="2.5"/>`}
  s+=`<circle cx="${px(X(v))}" cy="${y}" r="5.5" fill="${COL.unk}"/>`+txt(X(v),y-17,o.name||'',{fs:14,b:1,c:COL.unk,halo:1});
  return wrapSvg(W,H,s,'Reta numérica com os valores aproximados')}
/* ───── passos de comparação ───── */
function bound(b,a,k){ // passos: a < N < a+u
  const u=1/P10(k),c=R(a+u,k);
  if(b.kind==='sq'){return [`${dtex(a,k)}^2=${dtex(R(a*a,2*k),2*k)}\\lt ${b.n}\\lt ${dtex(R(c*c,2*k),2*k)}=${dtex(c,k)}^2`,`${dtex(a,k)}\\lt\\sqrt{${b.n}}\\lt ${dtex(c,k)}`]}
  if(b.kind==='cb'){return [`${dtex(a,k)}^3=${dtex(R(a*a*a,3*k),3*k)}\\lt ${b.n}\\lt ${dtex(R(c*c*c,3*k),3*k)}=${dtex(c,k)}^3`,`${dtex(a,k)}\\lt\\sqrt[3]{${b.n}}\\lt ${dtex(c,k)}`]}
  return [`${b.tex}=${digs(b.v)}\\ldots`,`${dtex(a,k)}\\lt ${b.tex}\\lt ${dtex(c,k)}`]}
/* ───── arredondar ───── */
function qArr(level){const k=levelK(level);
  if(Math.random()<(level===1?.45:.25)){ // decimal dado
    const m=k+ri(1,level===3?3:2);let xi,x;
    do{xi=ri(P10(m-1)*2,P10(m)*9-1);x=xi/P10(m)}while(xi%10===0);
    const dg=Math.floor(xi/P10(m-k-1))%10,exp=drd(x,k),lo=dfl(x,k);
    return numQ(Object.assign(T('aprox','arr','Arredondar',level),{prompt:`Arredonda o número ${prec(k)}.`,statementTex:dtex(x,m),expected:exp,
      wrongs:[lo,dce(x,k),drd(x,k-1),drd(x,k+1)].filter(w=>Math.abs(w-exp)>1e-12),answerTex:dtex(exp,k),step:1/P10(k),
      solutionFigure:nlFig(lo,dce(x,k),x,{mid:true,hl:exp,name:fmt(x),k}),
      steps:[{t:`Identificar o algarismo da ${k===1?'1.ª':k+'.ª'} casa decimal e o seguinte`,m:[`${dtex(x,m)}`]},{t:dg>=5?`O algarismo seguinte é ${dg} (5 ou mais): o último algarismo conservado aumenta uma unidade`:`O algarismo seguinte é ${dg} (menos de 5): o último algarismo conservado mantém-se`,m:[`${dtex(x,m)}\\approx ${dtex(exp,k)}`]}],
      helps:['Olha para o algarismo logo a seguir à casa pedida: 5 ou mais, sobe; menos de 5, fica.'],tfMake:t=>`O arredondamento ${prec(k)} é ${t}.`,meta:{kind:'arr',x,k,exp}}))}
  const b=pickNum(level,k),exp=drd(b.v,k),lo=dfl(b.v,k),d=Math.floor(b.v*P10(k+1))%10;
  return numQ(Object.assign(T('aprox','arr','Arredondar',level),{prompt:`Usa o valor dado para arredondar o número ${prec(k)}.`,statementTex:`${b.tex}=${digs(b.v)}\\ldots`,expected:exp,
    wrongs:[lo,dce(b.v,k),drd(b.v,k-1),drd(b.v,k+1)].filter(w=>Math.abs(w-exp)>1e-12),answerTex:dtex(exp,k),step:1/P10(k),
    solutionFigure:nlFig(lo,dce(b.v,k),b.v,{mid:true,hl:exp,name:b.txt,k}),
    steps:[{t:`Conservar ${k} casa${k>1?'s':''} decimal${k>1?'is':''} e observar o algarismo seguinte`,m:[`${b.tex}=${digs(b.v)}\\ldots`]},{t:d>=5?`O algarismo seguinte é ${d} (5 ou mais): sobe uma unidade`:`O algarismo seguinte é ${d} (menos de 5): mantém-se`,m:[`${b.tex}\\approx ${dtex(exp,k)}`]}],
    helps:['Olha para o algarismo logo a seguir à casa pedida.'],tfMake:t=>`O arredondamento ${prec(k)} é ${t}.`,meta:{kind:'arr-b',txt:b.txt,k,exp,v:b.v}}))}
/* ───── por defeito / por excesso ───── */
function qDefExc(level){const k=levelK(level),def=Math.random()<.5,b=pickNum(level,k),exp=def?dfl(b.v,k):dce(b.v,k);
  return numQ(Object.assign(T('aprox','defexc','Por defeito e por excesso',level),{prompt:`Determina a aproximação por ${def?'defeito':'excesso'} ${prec(k)} do número.`,statementTex:`${b.tex}=${digs(b.v)}\\ldots`,expected:exp,
    wrongs:[def?dce(b.v,k):dfl(b.v,k),drd(b.v,k),dfl(b.v,k-1),dce(b.v,k-1)].filter(w=>Math.abs(w-exp)>1e-12),answerTex:dtex(exp,k),step:1/P10(k),
    solutionFigure:nlFig(dfl(b.v,k),dce(b.v,k),b.v,{hl:exp,name:b.txt,k}),
    steps:[{t:`O número está entre dois valores consecutivos com ${k} casa${k>1?'s':''} decimal${k>1?'is':''}`,m:[`${dtex(dfl(b.v,k),k)}\\lt ${b.tex}\\lt ${dtex(dce(b.v,k),k)}`]},{t:def?'Por defeito: o valor menor':'Por excesso: o valor maior',m:[`${def?dtex(dfl(b.v,k),k):dtex(dce(b.v,k),k)}`]}],
    helps:['Por defeito é menor que o número; por excesso é maior.'],tfMake:t=>`A aproximação por ${def?'defeito':'excesso'} ${prec(k)} é ${t}.`,meta:{kind:'defexc',txt:b.txt,k,def,exp,v:b.v}}))}
function qCls(level){const k=levelK(level),b=pickNum(level,k),def=Math.random()<.5,a=def?dfl(b.v,k):dce(b.v,k);
  let st;if(b.kind==='sq'){const a2=R(a*a,2*k);st=[`${dtex(a,k)}^2=${dtex(a2,2*k)}`,def?`${dtex(a2,2*k)}\\lt ${b.n}\\ \\Rightarrow\\ ${dtex(a,k)}\\lt\\sqrt{${b.n}}`:`${dtex(a2,2*k)}\\gt ${b.n}\\ \\Rightarrow\\ ${dtex(a,k)}\\gt\\sqrt{${b.n}}`]}
  else if(b.kind==='cb'){const a3=R(a*a*a,3*k);st=[`${dtex(a,k)}^3=${dtex(a3,3*k)}`,def?`${dtex(a3,3*k)}\\lt ${b.n}\\ \\Rightarrow\\ ${dtex(a,k)}\\lt\\sqrt[3]{${b.n}}`:`${dtex(a3,3*k)}\\gt ${b.n}\\ \\Rightarrow\\ ${dtex(a,k)}\\gt\\sqrt[3]{${b.n}}`]}
  else st=[`${b.tex}=${digs(b.v)}\\ldots`,def?`${dtex(a,k)}\\lt ${b.tex}`:`${dtex(a,k)}\\gt ${b.tex}`];
  return choiceQ(Object.assign(T('aprox','cls','Defeito ou excesso?',level),{prompt:`O valor ${dstr(a,k)} é uma aproximação de ${b.txt}. É por defeito ou por excesso?`,statementTex:`${dtex(a,k)}\\ \\text{ e }\\ ${b.tex}`,answer:def?'\\text{Por defeito}':'\\text{Por excesso}',answerText:def?'Por defeito':'Por excesso',
    mc:{options:['Por defeito','Por excesso'],correct:def?0:1,short:true,text:true},steps:[{t:'Comparar o valor com o número',m:st.slice(0,1)},{t:def?'O valor é menor que o número: aproximação por defeito':'O valor é maior que o número: aproximação por excesso',m:st.slice(1)}],
    helps:['Eleva o valor ao quadrado (ou ao cubo) e compara com o radicando.'],meta:{kind:'cls',txt:b.txt,k,a,def}}))}
/* ───── entre que valores ───── */
function qInterv(level){const k=levelK(level),b=pickNum(level,k),a=dfl(b.v,k),c=dce(b.v,k),u=1/P10(k),
  O=(x,y)=>`\\(${dtex(x,k)}\\lt ${b.tex}\\lt ${dtex(y,k)}\\)`,corr=O(a,c);
  const wr=[O(R(a-u,k),a),O(c,R(c+u,k)),O(R(a-u,k),c),O(a,R(c+u,k))].filter(w=>w!==corr),ch=chooseText(corr,wr,4);
  return choiceQ(Object.assign(T('aprox','interv','Entre dois valores consecutivos',level),{prompt:`Entre que dois valores consecutivos, com ${k} casa${k>1?'s':''} decimal${k>1?'is':''}, está o número?`,statementTex:b.tex,answer:`${dtex(a,k)}\\lt ${b.tex}\\lt ${dtex(c,k)}`,
    mc:{options:ch.options,correct:ch.correct},solutionFigure:nlFig(a,c,b.v,{name:b.txt,k}),
    steps:[{t:'Comparar o número com valores consecutivos',m:bound(b,a,k).slice(0,1)},{t:'Concluir',m:bound(b,a,k).slice(1)}],helps:['Experimenta valores com o número de casas pedido e compara.'],meta:{kind:'interv',txt:b.txt,k,a,c,v:b.v}}))}
/* ═════════ ERRO ═════════ */
const FRQ=[[3,8],[5,8],[7,8],[3,16],[7,16],[9,16],[11,16],[1,20],[7,20],[13,20],[3,25],[9,25],[17,25],[11,40],[27,40],[7,32],[13,50]];
function qEAbs(level){
  const useFr=level===3&&Math.random()<.5;let x,m,xt,xs;
  if(useFr){const [p,q]=pick(FRQ);x=p/q;m=String(R(x,6)).split('.')[1].length;xt=`\\frac{${p}}{${q}}`;xs=`${xt}=${dtex(x,m)}`}
  else{const kk=ri(1,level===1?2:3);m=kk+ri(1,2);let xi;do{xi=ri(P10(m-1)*2,P10(m)*9-1)}while(xi%10===0);x=xi/P10(m);xt=dtex(x,m);xs=xt}
  const k=Math.max(1,Math.min(m-1,ri(1,3))),mode=pick(['arr','def']),a=mode==='arr'?drd(x,k):dfl(x,k),err=R(Math.abs(x-a),m),sg=x>=a?`${dtex(x,m)}-${dtex(a,k)}`:`${dtex(x,m)}-${dtex(a,k)}`;
  if(err===0)return qEAbs(level);
  const other=mode==='arr'?dfl(x,k):drd(x,k),wrongs=[R(Math.abs(x-other),m),R(err*10,m+1),R(err/10,m+1),R(x+a,m)].filter(w=>w>0);
  return numQ(Object.assign(T('erro','eabs','Erro absoluto',level),{prompt:`Considera ${mode==='arr'?'o arredondamento':'a aproximação por defeito'} ${prec(k)} do número. Determina o erro absoluto dessa aproximação.`,statementTex:xt,expected:err,wrongs,answerTex:dtex(err,m),step:1/P10(m),
    steps:[...(useFr?[{t:'Escrever o número na forma decimal',m:[xs]}]:[]),{t:`Aproximação ${mode==='arr'?'(arredondamento)':'(por defeito)'} ${prec(k)}`,m:[`a=${dtex(a,k)}`]},{t:'Erro absoluto = |valor exato − valor aproximado|',m:[`|${dtex(x,m)}-${dtex(a,k)}|=${dtex(err,m)}`]}],
    helps:['Erro absoluto = |valor exato − valor aproximado|.'],tfMake:t=>`O erro absoluto é ${t}.`,meta:{kind:'eabs',x,a,k,err,m}}))}
function qEMaj(level){const k=ri(1,Math.min(4,1+level)),arr=Math.random()<.55,exp=arr?R(.5/P10(k),k+1):R(1/P10(k),k);
  const wr=[R(1/P10(k),k),R(.5/P10(k-1),k),R(.5/P10(k+1),k+2),R(.1/P10(k),k+1),R(1/P10(k+1),k+1),R(.5/P10(k),k+1)].filter(w=>Math.abs(w-exp)>1e-12);
  return numQ(Object.assign(T('erro','emaj','Majorante do erro',level),{prompt:arr?`Ao arredondar um número ${prec(k)}, o erro absoluto é, no máximo, igual a quanto?`:`Ao aproximar um número por defeito (ou por excesso) ${prec(k)}, o erro absoluto é inferior a quanto?`,expected:exp,wrongs:wr,answerTex:dtex(exp,arr?k+1:k),step:exp,
    steps:arr?[{t:`Os valores consecutivos ${prec(k)} distam 1 unidade dessa ordem`,m:[`${fmtTex(1/P10(k))}`]},{t:'Arredondando, o número fica a menos de meia unidade do valor aproximado',m:[`\\frac{${fmtTex(1/P10(k))}}{2}=${fmtTex(exp)}`]}]:[{t:`Os valores consecutivos ${prec(k)} distam 1 unidade dessa ordem`,m:[`${fmtTex(1/P10(k))}`]},{t:'Por defeito ou por excesso, o número está entre dois valores consecutivos: o erro é inferior à distância entre eles',m:[`\\lt ${fmtTex(exp)}`]}],
    helps:['Pensa na distância entre dois valores consecutivos.'],tfMake:t=>`O majorante do erro é ${t}.`,meta:{kind:'emaj',k,arr,exp}}))}
function qEInt(level){const k=ri(1,2+(level>1?1:0)),mode=pick(['arr','def','exc']),a=R(ri(P10(k)*2,P10(k)*9)/P10(k),k)+0,u=1/P10(k),h=u/2;
  const L=mode==='arr'?R(a-h,k+1):mode==='def'?a:R(a-u,k),H=mode==='arr'?R(a+h,k+1):mode==='def'?R(a+u,k):a,dd=mode==='arr'?k+1:k;
  const op=mode==='arr'?['\\le','\\lt']:mode==='def'?['\\le','\\lt']:['\\lt','\\le'],O=(l,r,o1,o2,d)=>`\\(${dtex(l,d)}${o1} x${o2} ${dtex(r,d)}\\)`.replace('x ',`x `);
  const corr=O(L,H,op[0],op[1],dd);
  const wr=mode==='arr'?[O(R(a-u,k),a,'\\le','\\lt',k),O(a,R(a+u,k),'\\le','\\lt',k),O(R(a-u,k),R(a+u,k),'\\le','\\lt',k),O(R(a-h,k+1),R(a+h,k+1),'\\lt','\\lt',k+1)]:
    [O(R(a-h,k+1),R(a+h,k+1),'\\le','\\lt',k+1),O(R(a-u,k),R(a+u,k),'\\le','\\lt',k),mode==='def'?O(R(a-u,k),a,'\\lt','\\le',k):O(a,R(a+u,k),'\\le','\\lt',k),mode==='def'?O(R(a-u,k),a,'\\le','\\lt',k):O(R(a+u,k),R(a+2*u,k),'\\lt','\\le',k)];
  const ch=chooseText(corr,wr.filter(w=>w!==corr),4),what=mode==='arr'?`o arredondamento ${prec(k)} de um número x`:mode==='def'?`uma aproximação por defeito ${prec(k)} de um número x`:`uma aproximação por excesso ${prec(k)} de um número x`;
  return choiceQ(Object.assign(T('erro','eint','Intervalo do valor exato',level),{prompt:`O valor ${dstr(a,k)} é ${what}. Qual das condições seguintes é válida para x?`,statementTex:`a=${dtex(a,k)}`,answer:corr.replace(/\\\(|\\\)/g,''),
    mc:{options:ch.options,correct:ch.correct},
    steps:mode==='arr'?[{t:`Arredondar ${prec(k)} significa que x está a menos de meia unidade (${fmtTex(h)}) de a`,m:[`${dtex(a,k)}-${fmtTex(h)}\\le x\\lt ${dtex(a,k)}+${fmtTex(h)}`]},{t:'Concluir',m:[corr.replace(/\\\(|\\\)/g,'')]}]:mode==='def'?[{t:`Por defeito: a ≤ x e x está a menos de uma unidade (${fmtTex(u)}) de a`,m:[`${dtex(a,k)}\\le x\\lt ${dtex(a,k)}+${fmtTex(u)}`]},{t:'Concluir',m:[corr.replace(/\\\(|\\\)/g,'')]}]:[{t:`Por excesso: a > x e x está a menos de uma unidade (${fmtTex(u)}) de a`,m:[`${dtex(a,k)}-${fmtTex(u)}\\lt x\\le ${dtex(a,k)}`]},{t:'Concluir',m:[corr.replace(/\\\(|\\\)/g,'')]}],
    helps:['Pensa nos valores consecutivos entre os quais x pode estar.'],meta:{kind:'eint',a,k,mode,L,H}}))}
function qBest(level){const m=ri(2,3),k=1;let xi,x;do{xi=ri(P10(m-1)*2,P10(m)*9-1)}while(xi%10===0||xi%10===5);x=xi/P10(m);
  const a1=drd(x,k),a2=pick([dfl(x,k),dce(x,k)].filter(v=>v!==a1)||[a1]);if(a1===a2||Math.abs(Math.abs(x-a1)-Math.abs(x-a2))<1e-9)return qBest(level);
  const e1=R(Math.abs(x-a1),m),e2=R(Math.abs(x-a2),m),best=e1<e2?a1:a2,opts=shuffle([a1,a2]);
  return choiceQ(Object.assign(T('erro','best','Melhor aproximação',level),{prompt:`Qual das aproximações é a melhor aproximação do número (isto é, a que tem menor erro absoluto)?`,statementTex:`x=${dtex(x,m)}`,answer:dtex(best,k),answerText:dstr(best,k),mc:{options:opts.map(v=>dstr(v,k)),correct:opts.indexOf(best),text:true,short:true},
    steps:[{t:'Calcular o erro absoluto de cada aproximação',m:[`|${dtex(x,m)}-${dtex(a1,k)}|=${dtex(e1,m)}`,`|${dtex(x,m)}-${dtex(a2,k)}|=${dtex(e2,m)}`]},{t:'A melhor aproximação é a de menor erro',m:[`${dtex(best,k)}`]}],helps:['Compara os erros absolutos.'],meta:{kind:'best',x,a1,a2,best,m}}))}
/* ═════════ OPERAR COM APROXIMAÇÕES ═════════ */
function twoNums(level,k){const a=pickNum(level===1?1:Math.min(level,2),k),b=pickNum(level===1?1:Math.min(level,2),k,a);return [a,b]}
function intervalLine(b,k){return `${dtex(dfl(b.v,k),k)}\\lt ${b.tex}\\lt ${dtex(dce(b.v,k),k)}`}
function mkOp(op){return level=>{const k=level===3?2:1,useLetters=Math.random()<.4;let A,B,al,ah,bl,bh,ta,tb;
  if(useLetters){const mk=()=>{const lo=R(ri(P10(k)*(op==='mul'?12:15),P10(k)*(op==='mul'?60:90))/P10(k),k);return [lo,R(lo+1/P10(k),k)]};[al,ah]=mk();[bl,bh]=mk();ta='a';tb='b';
    A={tex:'a'};B={tex:'b'}}
  else{[A,B]=twoNums(level,k);al=dfl(A.v,k);ah=dce(A.v,k);bl=dfl(B.v,k);bh=dce(B.v,k);ta=A.tex;tb=B.tex}
  const def=Math.random()<.5,sym=op==='add'?'+':'\\times ',lo=op==='add'?R(al+bl,k):R(al*bl,2*k),hi=op==='add'?R(ah+bh,k):R(ah*bh,2*k),dd=op==='add'?k:2*k,exp=def?lo:hi,
    expr=`${ta}${sym}${tb}`,word=op==='add'?'soma':'produto';
  const givenTex=useLetters?`${dtex(al,k)}\\lt a\\lt ${dtex(ah,k)}\\quad\\text{e}\\quad ${dtex(bl,k)}\\lt b\\lt ${dtex(bh,k)}`:`${intervalLine(A,k)}\\quad\\text{e}\\quad ${intervalLine(B,k)}`;
  const wr=op==='add'?[def?hi:lo,R(al+bh,k),R(ah+bl,k),R(exp+1/P10(k),k)]:[def?hi:lo,R(al*bh,2*k),R(ah*bl,2*k),R(al+bl,k),R(ah+bh,k)];
  return numQ(Object.assign(T('oper',op==='add'?'opsum':'opprod',op==='add'?'Soma de aproximações':'Produto de aproximações',level),{prompt:`Determina uma aproximação por ${def?'defeito':'excesso'} do ${word} ${useLetters?'a':''}${useLetters?(op==='add'?' + b':' × b'):''}${useLetters?'':' dos dois números'}, usando estes valores.`,statementTex:givenTex,expected:exp,wrongs:wr.filter(w=>Math.abs(w-exp)>1e-12),answerTex:dtex(exp,dd),step:1/P10(dd),
    steps:[{t:op==='add'?'Somar os valores por defeito entre si e os valores por excesso entre si':'Com números positivos, multiplicar os valores por defeito entre si e os valores por excesso entre si',m:[`${dtex(al,k)}${op==='add'?'+':'\\times '}${dtex(bl,k)}\\lt ${expr}\\lt ${dtex(ah,k)}${op==='add'?'+':'\\times '}${dtex(bh,k)}`]},{t:'Calcular',m:[`${dtex(lo,dd)}\\lt ${expr}\\lt ${dtex(hi,dd)}`]},{t:def?'Aproximação por defeito: o extremo inferior':'Aproximação por excesso: o extremo superior',m:[dtex(exp,dd)]}],
    helps:[op==='add'?'Soma os extremos correspondentes.':'Multiplica os extremos correspondentes (números positivos).'],tfMake:t=>`A aproximação por ${def?'defeito':'excesso'} do ${word} é ${t}.`,meta:{kind:op,k,al,ah,bl,bh,def,exp,letters:useLetters,A:useLetters?null:A.txt,B:useLetters?null:B.txt}}))}}
function qOpApp(level){const k=1,la=ri(25,95)/10,lb=ri(20,60)/10,a=R(la,1),b=R(lb,1),h=.05,
  area=ri(0,1)===0,Lo=area?R((a-h)*(b-h),4):R(2*((a-h)+(b-h)),2),Hi=area?R((a+h)*(b+h),4):R(2*((a+h)+(b+h)),2),dd=area?4:2,sym=area?'A':'P';
  const O=(l,r,d)=>`\\(${dtex(l,d)}\\le ${sym}\\lt ${dtex(r,d)}\\)`,corr=O(Lo,Hi,dd);
  const nl=area?R((a-.1)*(b-.1),4):R(2*((a-.1)+(b-.1)),2),nh=area?R((a+.1)*(b+.1),4):R(2*((a+.1)+(b+.1)),2),nom=area?R(a*b,4):R(2*(a+b),2);
  const wr=[O(nl,nh,dd),O(R(nom-h,dd),R(nom+h,dd),dd),O(R(nom-.1,dd),R(nom+.1,dd),dd),O(R(nom-.5,dd),R(nom+.5,dd),dd),O(nom,R(nom+(Hi-Lo),dd),dd)].filter(w=>w!==corr),ch=chooseText(corr,wr,4);
  return choiceQ(Object.assign(T('oper','opapp','Medições aproximadas',level),{prompt:`O comprimento e a largura de um retângulo foram medidos e arredondados às décimas de centímetro: ${dstr(a,1)} cm e ${dstr(b,1)} cm. Entre que valores pode estar ${area?'a área':'o perímetro'}?`,answer:corr.replace(/\\\(|\\\)/g,''),
    mc:{options:ch.options,correct:ch.correct},
    steps:[{t:'Arredondamento às décimas: cada medida varia meia décima (0,05) para cada lado',m:[`${dtex(a-h,2)}\\le c\\lt ${dtex(a+h,2)}\\quad\\text{e}\\quad ${dtex(b-h,2)}\\le l\\lt ${dtex(b+h,2)}`]},{t:area?'A área mínima usa os valores mínimos, a máxima os máximos':'O perímetro mínimo usa os valores mínimos, o máximo os máximos',m:area?[`${dtex(a-h,2)}\\times ${dtex(b-h,2)}\\le A\\lt ${dtex(a+h,2)}\\times ${dtex(b+h,2)}`]:[`2(${dtex(a-h,2)}+${dtex(b-h,2)})\\le P\\lt 2(${dtex(a+h,2)}+${dtex(b+h,2)})`]},{t:'Calcular',m:[corr.replace(/\\\(|\\\)/g,'')]}],
    helps:['O arredondamento às décimas dá um erro de, no máximo, 0,05 em cada medida.'],meta:{kind:'opapp',a,b,area,Lo,Hi,dd}}))}
/* ═════════ PROBLEMAS E CONCEITOS ═════════ */
const TFB=[
 ['Arredondando 2,45 às décimas obtém-se 2,5.',true,'O algarismo seguinte é 5, por isso o último algarismo conservado aumenta uma unidade.'],
 ['Arredondando 3,14159 às centésimas obtém-se 3,15.',false,'O algarismo seguinte é 1 (menos de 5): fica 3,14.'],
 ['Uma aproximação por defeito de um número é menor ou igual a esse número.',true,'É essa a definição de aproximação por defeito.'],
 ['O valor 1,4 é uma aproximação de √2 por excesso.',false,'1,4² = 1,96 < 2, logo 1,4 < √2: é uma aproximação por defeito.'],
 ['O valor 1,5 é uma aproximação de √2 por excesso.',true,'1,5² = 2,25 > 2, logo 1,5 > √2.'],
 ['O erro absoluto de uma aproximação nunca é negativo.',true,'É o valor absoluto da diferença entre o valor exato e o aproximado.'],
 ['Ao arredondar às centésimas, o erro absoluto é, no máximo, 0,005.',true,'Meia centésima, isto é, 0,005.'],
 ['Ao arredondar às décimas, o erro absoluto é, no máximo, 0,1.',false,'É, no máximo, meia décima: 0,05.'],
 ['Truncar e arredondar dão sempre o mesmo resultado.',false,'Por exemplo, 2,78 truncado às décimas é 2,7, mas arredondado é 2,8.'],
 ['O valor 3,14 é uma aproximação por defeito de π às centésimas.',true,'3,14 < π = 3,14159…'],
 ['O valor 3,142 é uma aproximação por defeito de π às milésimas.',false,'3,142 > π: é uma aproximação por excesso.'],
 ['Se 2,3 < a < 2,4 e 1,7 < b < 1,8, então 4,0 < a + b < 4,2.',true,'2,3 + 1,7 = 4,0 e 2,4 + 1,8 = 4,2.'],
 ['Se 2,3 < a < 2,4 e 1,7 < b < 1,8, então 3,91 < a × b < 4,32.',true,'2,3 × 1,7 = 3,91 e 2,4 × 1,8 = 4,32.'],
 ['Se 2,3 < a < 2,4 e 1,7 < b < 1,8, então 0,6 < a − b < 0,7.',false,'Para a diferença: 2,3 − 1,8 = 0,5 e 2,4 − 1,7 = 0,7, logo 0,5 < a − b < 0,7.'],
 ['Em cálculos com vários passos, convém arredondar apenas no fim.',true,'Arredondar nos passos intermédios acumula erros.'],
 ['O arredondamento de 0,996 às centésimas é 1,00.',true,'O algarismo seguinte é 6, logo 0,99 sobe para 1,00.'],
 ['Quanto mais casas decimais se conservam, menor é o majorante do erro.',true,'O majorante diminui 10 vezes por cada casa decimal adicional.']];
function qTF(level){const [s,t,e]=pick(TFB);return choiceQ({level,training:'problems',family:'tf',familyLabel:'Verdadeiro ou falso',prompt:'Indica se a afirmação é verdadeira ou falsa.',statementHtml:s,answer:t?'\\text{Verdadeira}':'\\text{Falsa}',answerText:t?'Verdadeira':'Falsa',steps:[{t:t?'Afirmação verdadeira':'Afirmação falsa',m:[],text:e}],helps:['Confirma com um exemplo ou com contas.'],mc:{options:['Verdadeira','Falsa'],correct:t?0:1,short:true,text:true},tf:{prompt:'A afirmação seguinte é verdadeira.',truth:t,explain:e,static:true,statement:s},meta:{kind:'tf'}})}
function qError(level){
  /* gerador simples e robusto por modelos */
  const M=[
   ()=>{let x,right,wrong,d;do{x=ri(1100,9899)/1000;d=Math.floor(x*1000)%10;right=drd(x,2);wrong=dfl(x,2)}while(d<5||right===wrong);
     return {stmt:`\\text{Arredondar }${dtex(x,3)}\\text{ às centésimas: }${dtex(wrong,2)}`,diag:'Truncou em vez de arredondar: o algarismo seguinte é 5 ou mais, pelo que devia subir uma unidade.',w:['Devia ter conservado mais casas decimais.','Devia ter arredondado às décimas.'],st:[['O algarismo seguinte à centésima é '+d+' (5 ou mais): sobe',`${dtex(x,3)}\\approx ${dtex(right,2)}`]]}},
   ()=>{const b=pick(BANK.filter(q=>q.kind==='sq'&&safe(q.v,2)&&frac(q.v,2)>.5)),k=2,wrongA=dfl(b.v,k);
     // aluno diz que valor por excesso é o arredondado? usar: arredondou 'por excesso' com valor por defeito
     const a=dfl(b.v,k);return {stmt:`\\text{O aluno afirma que }${dtex(a,k)}\\text{ é aproximação de }\\sqrt{${b.n}}\\text{ por excesso.}`,diag:`Não comparou corretamente: ${dtex(a,k)}² = ${dtex(R(a*a,4),4)} < ${b.n}, logo ${dtex(a,k)} < √${b.n}: é por defeito.`,w:['Devia ter comparado os cubos.','O valor é por excesso porque tem 2 casas decimais.'],st:[[`Comparar o quadrado com ${b.n}`,`${dtex(a,k)}^2=${dtex(R(a*a,4),4)}\\lt ${b.n}`],['Logo a aproximação é por defeito',`${dtex(a,k)}\\lt\\sqrt{${b.n}}`]]}},
   ()=>{let x,a;do{x=ri(2000,9899)/1000;a=drd(x,1)}while(a<=x);const e=R(a-x,3);
     return {stmt:`\\text{Erro absoluto de }${dtex(a,1)}\\text{ para }${dtex(x,3)}:\\ ${dtex(x,3)}-${dtex(a,1)}=-${dtex(e,3)}`,diag:'O erro absoluto é um valor absoluto: nunca é negativo. O resultado correto é '+dstr(e,3)+'.',w:['Devia ter somado os dois valores.','O erro absoluto devia dar 0.'],st:[['Erro absoluto = |valor exato − valor aproximado|',`|${dtex(x,3)}-${dtex(a,1)}|=${dtex(e,3)}`]]}},
   ()=>{const al=R(ri(15,40)/10,1),bl=R(ri(12,30)/10,1),ah=R(al+.1,1),bh=R(bl+.1,1);
     return {stmt:`${dtex(al,1)}\\lt a\\lt ${dtex(ah,1)},\\ ${dtex(bl,1)}\\lt b\\lt ${dtex(bh,1)}.\\ \\text{O aluno escreveu: }${dtex(R(al-bh,1),1)}\\lt a\\times b\\lt ${dtex(R(ah-bl,1),1)}`,diag:'Usou diferenças em vez de produtos: para limitar a × b multiplicam-se os extremos correspondentes.',w:['Devia ter somado os extremos.','Devia ter dividido os extremos.'],st:[['Multiplicar os extremos correspondentes',`${dtex(al,1)}\\times ${dtex(bl,1)}\\lt a\\times b\\lt ${dtex(ah,1)}\\times ${dtex(bh,1)}`],['Calcular',`${dtex(R(al*bl,2),2)}\\lt a\\times b\\lt ${dtex(R(ah*bh,2),2)}`]]}},
   ()=>{const al=R(ri(25,45)/10,1),bl=R(ri(10,20)/10,1),ah=R(al+.1,1),bh=R(bl+.1,1);
     return {stmt:`${dtex(al,1)}\\lt a\\lt ${dtex(ah,1)},\\ ${dtex(bl,1)}\\lt b\\lt ${dtex(bh,1)}.\\ \\text{O aluno escreveu: }${dtex(R(al-bl,1),1)}\\lt a-b\\lt ${dtex(R(ah-bh,1),1)}`,diag:'Para a diferença, o mínimo obtém-se com o menor valor de a menos o maior de b (e o máximo ao contrário).',w:['Devia ter multiplicado os extremos.','Está certo: os extremos correspondem-se sempre.'],st:[['Mínimo: menor a menos maior b; máximo: maior a menos menor b',`${dtex(al,1)}-${dtex(bh,1)}\\lt a-b\\lt ${dtex(ah,1)}-${dtex(bl,1)}`],['Calcular',`${dtex(R(al-bh,1),1)}\\lt a-b\\lt ${dtex(R(ah-bl,1),1)}`]]}},
   ()=>{let x;do{x=ri(20,90)/100+ri(1,3)}while(false);const k=1,a=drd(R(x,2),k),mj='0,1';
     return {stmt:`\\text{Ao arredondar às décimas, o erro absoluto pode chegar a }0{,}1.`,diag:'Ao arredondar às décimas, o erro é, no máximo, meia décima: 0,05 (0,1 seria o majorante para aproximações por defeito ou por excesso).',w:['O erro máximo é 0,5.','O erro máximo é 0,01.'],st:[['Meia unidade da ordem de arredondamento','\\frac{0{,}1}{2}=0{,}05']]}}];
  const o=pick(M)(),opts=shuffle([[o.diag,true],...o.w.map(w=>[w,false])]);
  return choiceQ({level,training:'problems',family:'errors',familyLabel:'Análise de erros',prompt:'Um aluno resolveu como se vê abaixo. Identifica o erro cometido.',statementTex:o.stmt,answer:o.diag,answerText:o.diag,steps:o.st.map(([a,m])=>({t:a,m:[m]})),helps:['Refaz a resolução e compara com a do aluno.'],mc:{options:opts.map(x=>x[0]),correct:opts.findIndex(x=>x[1]),text:true},tf:null,meta:{kind:'err'}})}
/* ═════════ LABORATÓRIO ═════════ */
function labNumbers(){return BANK.map((b,i)=>({id:i,tex:b.tex,txt:b.txt,v:b.v}))}
function labCalc(id,k){const b=BANK[id],v=b.v,lo=dfl(v,k),hi=dce(v,k),rd=drd(v,k);return{txt:b.txt,tex:b.tex,v,k,lo,hi,rd,tr:lo,eLo:Math.abs(v-lo),eHi:Math.abs(hi-v),eRd:Math.abs(v-rd),ok:lo<=v&&v<hi&&Math.abs(rd-v)<=.5/P10(k)+1e-12}}
function labOps(ia,ib,k){const a=labCalc(ia,k),b=labCalc(ib,k),sum=[R(a.lo+b.lo,k),R(a.hi+b.hi,k)],prod=[R(a.lo*b.lo,2*k),R(a.hi*b.hi,2*k)];
  return{a,b,sum,prod,sumV:a.v+b.v,prodV:a.v*b.v,ok:sum[0]<=a.v+b.v&&a.v+b.v<=sum[1]&&prod[0]<=a.v*b.v&&a.v*b.v<=prod[1]}}
const generators={aprox:l=>pick([qArr,qDefExc,qCls,qInterv])(l),erro:l=>pick([qEAbs,qEMaj,qEInt,qBest])(l),oper:l=>pick([mkOp('add'),mkOp('mul'),qOpApp])(l),problems:l=>pick([qTF,qError])(l)};
const familyGenerators={arr:qArr,defexc:qDefExc,cls:qCls,interv:qInterv,eabs:qEAbs,emaj:qEMaj,eint:qEInt,best:qBest,opsum:mkOp('add'),opprod:mkOp('mul'),opapp:qOpApp,tf:qTF,errors:qError};
function generate(training,level,family){return (family?familyGenerators[family]:generators[training])(level)}
root.MathLabAproximacoes={generate,generators,familyGenerators,BANK,labNumbers,labCalc,labOps,nlFig,dfl,dce,drd,fmt};
if(typeof module!=='undefined')module.exports=root.MathLabAproximacoes;
})(typeof window!=='undefined'?window:globalThis);
