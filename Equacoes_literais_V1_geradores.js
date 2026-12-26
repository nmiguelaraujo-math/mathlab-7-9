/* MathLab 7–9 · Equações literais (8.º ano) · V1 · geradores (sem DOM; testáveis em Node) */
(function(root){'use strict';
const ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,pick=a=>a[ri(0,a.length-1)];
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=ri(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const f2=v=>Math.round(v*100)/100;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const fmt=v=>String(Math.round(v*1e6)/1e6).replace('.',',');
const fmtTex=v=>fmt(v).replace(',','{,}');
let uid=0;
const fixLt=s=>typeof s==='string'?s.replace(/</g,'\\lt ').replace(/>/g,'\\gt '):s;
function base(o){if(o.steps)o.steps=o.steps.map(s=>Object.assign({},s,{m:(s.m||[]).map(fixLt)}));if(o.statementTex)o.statementTex=fixLt(o.statementTex);if(typeof o.answer==='string'&&o.inputKind!=='choice')o.answer=fixLt(o.answer);return Object.assign({id:'EL-'+(++uid)+'-'+Math.random().toString(36).slice(2,6),level:1,helps:[],steps:[],figure:null,solutionFigure:null,unit:''},o)}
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
/* ═════════ AVALIADOR DE TeX (para verificar e para o laboratório) ═════════ */
function evalTex(src,vars){const t=[];let s=src.replace(/\\left|\\right/g,'').replace(/\\!|\\,|\\ /g,'');
  for(let i=0;i<s.length;){const c=s[i];if(/\s/.test(c)){i++;continue}if(/[0-9.]/.test(c)){let j=i;while(j<s.length&&/[0-9.]/.test(s[j]))j++;t.push({n:parseFloat(s.slice(i,j))});i=j;continue}
    if(c==='\\'){let j=i+1;while(j<s.length&&/[a-zA-Z]/.test(s[j]))j++;t.push({c:s.slice(i+1,j)});i=j;continue}
    if(/[a-zA-Z]/.test(c)){t.push({v:c});i++;continue}t.push({s:c});i++}
  let p=0;const peek=()=>t[p],isS=x=>peek()&&peek().s===x;
  const startsAtom=k=>k&&(k.n!==undefined||k.v||k.c==='frac'||k.c==='sqrt'||k.c==='pi'||k.s==='('||k.s==='{');
  function expr(){let v=term();while(isS('+')||isS('-')){const o=t[p++].s,r=term();v=o==='+'?v+r:v-r}return v}
  function term(){let neg=false;if(isS('-')){p++;neg=true}else if(isS('+'))p++;let v=factor();
    for(;;){const k=peek();if(!k)break;if(k.c==='times'||k.c==='cdot'){p++;v*=factor()}else if(startsAtom(k)){v*=factor()}else break}return neg?-v:v}
  function factor(){let b=atom();if(isS('^')){p++;let e;if(isS('{')){p++;e=expr();p++}else e=atom();b=Math.pow(b,e)}return b}
  function atom(){const k=t[p++];if(!k)throw new Error('eof');if(k.n!==undefined)return k.n;if(k.v){if(!(k.v in vars))throw new Error('var '+k.v);return vars[k.v]}
    if(k.c==='pi')return Math.PI;if(k.c==='frac'){p++;const a=expr();p++;p++;const b=expr();p++;return a/b}if(k.c==='sqrt'){p++;const a=expr();p++;return Math.sqrt(a)}
    if(k.s==='('){const v=expr();p++;return v}if(k.s==='{'){const v=expr();p++;return v}throw new Error('tok '+JSON.stringify(k))}
  const v=expr();if(p<t.length)throw new Error('resto '+JSON.stringify(t[p]));return v}
function relResidual(rel,vars){const [l,r]=rel.split('=');return evalTex(l,vars)-evalTex(r,vars)}
/* ═════════ FÓRMULAS ═════════ */
const TRI=[[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17],[12,16,20]];
const S2=(t,m)=>[t,m];
const FORMS=[
 {id:'perim',grp:'geo',lvl:1,title:'perímetro do retângulo',rel:'P=2(a+b)',subj:'P',names:{P:'o perímetro',a:'o comprimento',b:'a largura'},unit:{P:'cm',a:'cm',b:'cm'},
  mk:()=>{const a=ri(3,15),b=ri(2,12);return{a,b,P:2*(a+b)}},
  tg:{a:{sol:'\\frac{P}{2}-b',wr:['P-2\\times b','\\frac{P-b}{2}','\\frac{P}{2}+b','2\\times P-b'],st:[S2('Dividir os dois membros por 2','\\frac{P}{2}=a+b'),S2('Subtrair b aos dois membros','a=\\frac{P}{2}-b')]},
      b:{sol:'\\frac{P}{2}-a',wr:['P-2\\times a','\\frac{P-a}{2}','\\frac{P}{2}+a','2\\times P-a'],st:[S2('Dividir os dois membros por 2','\\frac{P}{2}=a+b'),S2('Subtrair a aos dois membros','b=\\frac{P}{2}-a')]}}},
 {id:'tri',grp:'geo',lvl:1,title:'área do triângulo',rel:'A=\\frac{b\\times h}{2}',subj:'A',names:{A:'a área',b:'a base',h:'a altura'},unit:{A:'cm²',b:'cm',h:'cm'},
  mk:()=>{let b,h;do{b=ri(2,14);h=ri(2,12)}while((b*h)%2);return{b,h,A:b*h/2}},
  tg:{b:{sol:'\\frac{2\\times A}{h}',wr:['\\frac{A}{2\\times h}','\\frac{2\\times h}{A}','2\\times A-h','\\frac{A}{h}'],st:[S2('Multiplicar os dois membros por 2','2\\times A=b\\times h'),S2('Dividir os dois membros por h','b=\\frac{2\\times A}{h}')]},
      h:{sol:'\\frac{2\\times A}{b}',wr:['\\frac{A}{2\\times b}','\\frac{2\\times b}{A}','2\\times A-b','\\frac{A}{b}'],st:[S2('Multiplicar os dois membros por 2','2\\times A=b\\times h'),S2('Dividir os dois membros por b','h=\\frac{2\\times A}{b}')]}}},
 {id:'losango',grp:'geo',lvl:2,title:'área do losango',rel:'A=\\frac{D\\times d}{2}',subj:'A',names:{A:'a área',D:'a diagonal maior',d:'a diagonal menor'},unit:{A:'cm²',D:'cm',d:'cm'},
  mk:()=>{let D,d;do{D=ri(4,20);d=ri(2,D-1)}while((D*d)%2);return{D,d,A:D*d/2}},
  tg:{D:{sol:'\\frac{2\\times A}{d}',wr:['\\frac{A}{2\\times d}','\\frac{2\\times d}{A}','2\\times A-d','\\frac{A}{d}'],st:[S2('Multiplicar os dois membros por 2','2\\times A=D\\times d'),S2('Dividir os dois membros por d','D=\\frac{2\\times A}{d}')]},
      d:{sol:'\\frac{2\\times A}{D}',wr:['\\frac{A}{2\\times D}','\\frac{2\\times D}{A}','2\\times A-D','\\frac{A}{D}'],st:[S2('Multiplicar os dois membros por 2','2\\times A=D\\times d'),S2('Dividir os dois membros por D','d=\\frac{2\\times A}{D}')]}}},
 {id:'piramide',grp:'geo',lvl:2,title:'volume da pirâmide',rel:'V=\\frac{b\\times h}{3}',subj:'V',names:{V:'o volume',b:'a área da base',h:'a altura'},unit:{V:'cm³',b:'cm²',h:'cm'},
  mk:()=>{let b,h;do{b=ri(3,30);h=ri(2,12)}while((b*h)%3);return{b,h,V:b*h/3}},
  tg:{h:{sol:'\\frac{3\\times V}{b}',wr:['\\frac{V}{3\\times b}','\\frac{3\\times b}{V}','3\\times V-b','\\frac{V}{b}'],st:[S2('Multiplicar os dois membros por 3','3\\times V=b\\times h'),S2('Dividir os dois membros por b','h=\\frac{3\\times V}{b}')]},
      b:{sol:'\\frac{3\\times V}{h}',wr:['\\frac{V}{3\\times h}','\\frac{3\\times h}{V}','3\\times V-h','\\frac{V}{h}'],st:[S2('Multiplicar os dois membros por 3','3\\times V=b\\times h'),S2('Dividir os dois membros por h','b=\\frac{3\\times V}{h}')]}}},
 {id:'trapezio',grp:'geo',lvl:3,title:'área do trapézio',rel:'A=\\frac{(B+b)\\times h}{2}',subj:'A',names:{A:'a área',B:'a base maior',b:'a base menor',h:'a altura'},unit:{A:'cm²',B:'cm',b:'cm',h:'cm'},
  mk:()=>{let B,b,h;do{B=ri(5,16);b=ri(2,B-1);h=ri(2,10)}while(((B+b)*h)%2);return{B,b,h,A:(B+b)*h/2}},
  tg:{h:{sol:'\\frac{2\\times A}{B+b}',wr:['\\frac{2\\times A}{B}+b','\\frac{A}{B+b}','2\\times A-B-b','\\frac{2\\times A}{B}-b'],st:[S2('Multiplicar os dois membros por 2','2\\times A=(B+b)\\times h'),S2('Dividir os dois membros por (B + b)','h=\\frac{2\\times A}{B+b}')]},
      B:{sol:'\\frac{2\\times A}{h}-b',wr:['\\frac{2\\times A}{h}+b','\\frac{2\\times A-b}{h}','\\frac{A}{h}-b','\\frac{2\\times A}{h-b}'],st:[S2('Multiplicar por 2','2\\times A=(B+b)\\times h'),S2('Dividir por h','\\frac{2\\times A}{h}=B+b'),S2('Subtrair b','B=\\frac{2\\times A}{h}-b')]},
      b:{sol:'\\frac{2\\times A}{h}-B',wr:['\\frac{2\\times A}{h}+B','\\frac{2\\times A-B}{h}','\\frac{A}{h}-B','\\frac{2\\times A}{h-B}'],st:[S2('Multiplicar por 2','2\\times A=(B+b)\\times h'),S2('Dividir por h','\\frac{2\\times A}{h}=B+b'),S2('Subtrair B','b=\\frac{2\\times A}{h}-B')]}}},
 {id:'pitag',grp:'geo',lvl:3,title:'teorema de Pitágoras',rel:'c^2=a^2+b^2',subj:'c',names:{c:'a hipotenusa',a:'um cateto',b:'o outro cateto'},unit:{c:'cm',a:'cm',b:'cm'},
  mk:()=>{const t=pick(TRI),sw=Math.random()<.5;return sw?{a:t[1],b:t[0],c:t[2]}:{a:t[0],b:t[1],c:t[2]}},
  tg:{a:{sol:'\\sqrt{c^2-b^2}',wr:['c-b','\\sqrt{c^2+b^2}','\\sqrt{c-b}','c^2-b^2'],st:[S2('Isolar a²: subtrair b² aos dois membros','a^2=c^2-b^2'),S2('Extrair a raiz quadrada (a é positivo)','a=\\sqrt{c^2-b^2}')]},
      c:{sol:'\\sqrt{a^2+b^2}',wr:['a+b','\\sqrt{a+b}','a^2+b^2','\\sqrt{a^2-b^2}'],st:[S2('Extrair a raiz quadrada (c é positivo)','c=\\sqrt{a^2+b^2}')]}}},
 {id:'circ',grp:'geo',lvl:2,title:'perímetro do círculo',rel:'P=2\\times\\pi\\times r',subj:'P',noNum:true,names:{P:'o perímetro',r:'o raio'},
  tg:{r:{sol:'\\frac{P}{2\\times\\pi}',wr:['\\frac{P}{\\pi}','\\frac{2\\times P}{\\pi}','\\frac{P}{2}-\\pi','P-2\\times\\pi'],st:[S2('Dividir os dois membros por 2π','\\frac{P}{2\\times\\pi}=r')]}}},
 {id:'cilindro',grp:'geo',lvl:3,title:'volume do cilindro',rel:'V=\\pi\\times r^2\\times h',subj:'V',noNum:true,names:{V:'o volume',r:'o raio',h:'a altura'},
  tg:{h:{sol:'\\frac{V}{\\pi\\times r^2}',wr:['\\frac{V}{\\pi\\times r}','\\frac{V\\times\\pi}{r^2}','V-\\pi\\times r^2','\\frac{\\pi\\times r^2}{V}'],st:[S2('Dividir os dois membros por π r²','h=\\frac{V}{\\pi\\times r^2}')]},
      r:{sol:'\\sqrt{\\frac{V}{\\pi\\times h}}',wr:['\\frac{V}{\\pi\\times h}','\\sqrt{V-\\pi\\times h}','\\frac{\\sqrt{V}}{\\pi\\times h}','\\frac{V}{\\sqrt{\\pi\\times h}}'],st:[S2('Dividir por π h','r^2=\\frac{V}{\\pi\\times h}'),S2('Extrair a raiz quadrada','r=\\sqrt{\\frac{V}{\\pi\\times h}}')]}}},
 {id:'vel',grp:'fis',lvl:1,title:'velocidade média',rel:'v=\\frac{d}{t}',subj:'v',names:{v:'a velocidade',d:'a distância',t:'o tempo'},unit:{v:'km/h',d:'km',t:'h'},
  mk:()=>{const t=ri(2,9),v=ri(20,110);return{d:v*t,t,v}},
  tg:{d:{sol:'v\\times t',wr:['\\frac{v}{t}','\\frac{t}{v}','v+t','v-t'],st:[S2('Multiplicar os dois membros por t','v\\times t=d')]},
      t:{sol:'\\frac{d}{v}',wr:['d\\times v','\\frac{v}{d}','d-v','\\frac{d}{t}'],st:[S2('Multiplicar os dois membros por t','v\\times t=d'),S2('Dividir os dois membros por v','t=\\frac{d}{v}')]}}},
 {id:'forca',grp:'fis',lvl:1,title:'segunda lei de Newton',rel:'F=m\\times a',subj:'F',names:{F:'a força',m:'a massa',a:'a aceleração'},unit:{F:'N',m:'kg',a:'m/s²'},
  mk:()=>{const m=ri(2,40),a=ri(2,12);return{m,a,F:m*a}},
  tg:{m:{sol:'\\frac{F}{a}',wr:['F\\times a','\\frac{a}{F}','F-a','F+a'],st:[S2('Dividir os dois membros por a','m=\\frac{F}{a}')]},
      a:{sol:'\\frac{F}{m}',wr:['F\\times m','\\frac{m}{F}','F-m','F+m'],st:[S2('Dividir os dois membros por m','a=\\frac{F}{m}')]}}},
 {id:'dens',grp:'fis',lvl:1,title:'massa volúmica',rel:'D=\\frac{m}{V}',subj:'D',names:{D:'a massa volúmica',m:'a massa',V:'o volume'},unit:{D:'g/cm³',m:'g',V:'cm³'},
  mk:()=>{const V=ri(2,20),D=ri(1,9);return{V,D,m:D*V}},
  tg:{m:{sol:'D\\times V',wr:['\\frac{D}{V}','\\frac{V}{D}','D+V','D-V'],st:[S2('Multiplicar os dois membros por V','D\\times V=m')]},
      V:{sol:'\\frac{m}{D}',wr:['m\\times D','\\frac{D}{m}','m-D','\\frac{m}{V}'],st:[S2('Multiplicar por V','D\\times V=m'),S2('Dividir por D','V=\\frac{m}{D}')]}}},
 {id:'mu',grp:'fis',lvl:2,title:'movimento uniforme',rel:'s=p+v\\times t',subj:'s',names:{s:'a posição final',p:'a posição inicial',v:'a velocidade',t:'o tempo'},unit:{s:'m',p:'m',v:'m/s',t:'s'},
  mk:()=>{const p=ri(0,50),v=ri(2,15),t=ri(2,12);return{p,v,t,s:p+v*t}},
  tg:{p:{sol:'s-v\\times t',wr:['s+v\\times t','\\frac{s}{v\\times t}','s-v-t','\\frac{s-v}{t}'],st:[S2('Subtrair v t aos dois membros','p=s-v\\times t')]},
      v:{sol:'\\frac{s-p}{t}',wr:['s-\\frac{p}{t}','\\frac{s+p}{t}','\\frac{s}{t}-p','\\frac{t}{s-p}'],st:[S2('Subtrair p aos dois membros','s-p=v\\times t'),S2('Dividir os dois membros por t','v=\\frac{s-p}{t}')]},
      t:{sol:'\\frac{s-p}{v}',wr:['s-\\frac{p}{v}','\\frac{s+p}{v}','\\frac{s}{v}-p','\\frac{v}{s-p}'],st:[S2('Subtrair p aos dois membros','s-p=v\\times t'),S2('Dividir os dois membros por v','t=\\frac{s-p}{v}')]}}},
 {id:'media',grp:'fis',lvl:2,title:'média de três números',rel:'M=\\frac{x+y+z}{3}',subj:'M',names:{M:'a média',x:'o 1.º valor',y:'o 2.º valor',z:'o 3.º valor'},unit:{},
  mk:()=>{let x,y,z;do{x=ri(5,20);y=ri(5,20);z=ri(5,20)}while((x+y+z)%3);return{x,y,z,M:(x+y+z)/3}},
  tg:{z:{sol:'3\\times M-x-y',wr:['\\frac{M}{3}-x-y','3\\times M+x+y','3\\times(M-x-y)','M-x-y'],st:[S2('Multiplicar os dois membros por 3','3\\times M=x+y+z'),S2('Subtrair x e y','z=3\\times M-x-y')]},
      x:{sol:'3\\times M-y-z',wr:['\\frac{M}{3}-y-z','3\\times M+y+z','3\\times(M-y-z)','M-y-z'],st:[S2('Multiplicar os dois membros por 3','3\\times M=x+y+z'),S2('Subtrair y e z','x=3\\times M-y-z')]}}},
 {id:'juros',grp:'fis',lvl:3,title:'juro simples',rel:'J=\\frac{C\\times r\\times t}{100}',subj:'J',names:{J:'o juro',C:'o capital',r:'a taxa (%)',t:'o tempo (anos)'},unit:{J:'€',C:'€',r:'%',t:'anos'},
  mk:()=>{const C=ri(2,20)*100,r=ri(1,8),t=ri(1,6);return{C,r,t,J:C*r*t/100}},
  tg:{C:{sol:'\\frac{100\\times J}{r\\times t}',wr:['\\frac{J}{100\\times r\\times t}','\\frac{100\\times J}{r}+t','\\frac{J}{r\\times t}','\\frac{r\\times t}{100\\times J}'],st:[S2('Multiplicar os dois membros por 100','100\\times J=C\\times r\\times t'),S2('Dividir os dois membros por r t','C=\\frac{100\\times J}{r\\times t}')]},
      r:{sol:'\\frac{100\\times J}{C\\times t}',wr:['\\frac{J}{100\\times C\\times t}','\\frac{100\\times J}{C}+t','\\frac{J}{C\\times t}','\\frac{C\\times t}{100\\times J}'],st:[S2('Multiplicar os dois membros por 100','100\\times J=C\\times r\\times t'),S2('Dividir os dois membros por C t','r=\\frac{100\\times J}{C\\times t}')]},
      t:{sol:'\\frac{100\\times J}{C\\times r}',wr:['\\frac{J}{100\\times C\\times r}','\\frac{100\\times J}{C}+r','\\frac{J}{C\\times r}','\\frac{C\\times r}{100\\times J}'],st:[S2('Multiplicar os dois membros por 100','100\\times J=C\\times r\\times t'),S2('Dividir os dois membros por C r','t=\\frac{100\\times J}{C\\times r}')]}}},
 {id:'temp',grp:'fis',lvl:3,title:'conversão de temperaturas',rel:'F=\\frac{9\\times C}{5}+32',subj:'F',names:{F:'a temperatura em °F',C:'a temperatura em °C'},unit:{F:'°F',C:'°C'},
  mk:()=>{const C=ri(-4,24)*5;return{C,F:9*C/5+32}},
  tg:{C:{sol:'\\frac{5\\times(F-32)}{9}',wr:['\\frac{5\\times F-32}{9}','\\frac{9\\times(F-32)}{5}','\\frac{5\\times F}{9}-32','\\frac{5\\times(F+32)}{9}'],st:[S2('Subtrair 32 aos dois membros','F-32=\\frac{9\\times C}{5}'),S2('Multiplicar por 5 e dividir por 9','C=\\frac{5\\times(F-32)}{9}')]}}},
 {id:'lin1',grp:'eq',lvl:1,title:'equação a x + b = c',rel:'ax+b=c',subj:'c',names:{x:'x',a:'a',b:'b',c:'c'},unit:{},
  mk:()=>{const a=ri(2,9),x=ri(1,12),b=ri(1,15);return{a,x,b,c:a*x+b}},
  tg:{x:{sol:'\\frac{c-b}{a}',wr:['\\frac{c+b}{a}','c-\\frac{b}{a}','\\frac{c}{a}-b','\\frac{c-a}{b}'],st:[S2('Subtrair b aos dois membros','a\\times x=c-b'),S2('Dividir os dois membros por a','x=\\frac{c-b}{a}')]},
      a:{sol:'\\frac{c-b}{x}',wr:['\\frac{c+b}{x}','\\frac{c}{x}-b','c-b-x','\\frac{x}{c-b}'],st:[S2('Subtrair b aos dois membros','a\\times x=c-b'),S2('Dividir os dois membros por x','a=\\frac{c-b}{x}')]},
      b:{sol:'c-a\\times x',wr:['c+a\\times x','\\frac{c}{a\\times x}','c-a+x','a\\times x-c'],st:[S2('Subtrair a x aos dois membros','b=c-a\\times x')]}}},
 {id:'lin2',grp:'eq',lvl:2,title:'equação x/a + b = c',rel:'\\frac{x}{a}+b=c',subj:'c',names:{x:'x',a:'a',b:'b',c:'c'},unit:{},
  mk:()=>{const a=ri(2,8),k=ri(1,10),b=ri(1,12);return{a,x:a*k,b,c:k+b}},
  tg:{x:{sol:'a\\times(c-b)',wr:['\\frac{c-b}{a}','a\\times c-b','a\\times(c+b)','\\frac{a}{c-b}'],st:[S2('Subtrair b aos dois membros','\\frac{x}{a}=c-b'),S2('Multiplicar os dois membros por a','x=a\\times(c-b)')]},
      a:{sol:'\\frac{x}{c-b}',wr:['\\frac{c-b}{x}','x\\times(c-b)','\\frac{x}{c}-b','\\frac{x}{c+b}'],st:[S2('Subtrair b aos dois membros','\\frac{x}{a}=c-b'),S2('Trocar os termos: a = x ÷ (c − b)','a=\\frac{x}{c-b}')]}}},
 {id:'lin3',grp:'eq',lvl:2,title:'equação a(x − b) = c',rel:'a(x-b)=c',subj:'c',names:{x:'x',a:'a',b:'b',c:'c'},unit:{},
  mk:()=>{const a=ri(2,8),b=ri(1,9),x=b+ri(1,10);return{a,b,x,c:a*(x-b)}},
  tg:{x:{sol:'\\frac{c}{a}+b',wr:['\\frac{c}{a}-b','\\frac{c+b}{a}','c-a\\times b','\\frac{c-b}{a}'],st:[S2('Dividir os dois membros por a','x-b=\\frac{c}{a}'),S2('Somar b aos dois membros','x=\\frac{c}{a}+b')]},
      b:{sol:'x-\\frac{c}{a}',wr:['\\frac{c}{a}-x','x+\\frac{c}{a}','\\frac{x-c}{a}','x-c\\times a'],st:[S2('Dividir os dois membros por a','x-b=\\frac{c}{a}'),S2('Isolar b','b=x-\\frac{c}{a}')]}}},
 {id:'lin4',grp:'eq',lvl:2,title:'proporção a / x = b',rel:'\\frac{a}{x}=b',subj:'a',names:{x:'x',a:'a',b:'b'},unit:{},
  mk:()=>{const x=ri(2,12),b=ri(2,9);return{x,b,a:b*x}},
  tg:{x:{sol:'\\frac{a}{b}',wr:['a\\times b','\\frac{b}{a}','a-b','\\frac{a}{b}+1'],st:[S2('Multiplicar os dois membros por x','a=b\\times x'),S2('Dividir os dois membros por b','x=\\frac{a}{b}')]},
      a:{sol:'b\\times x',wr:['\\frac{b}{x}','\\frac{x}{b}','b+x','b-x'],st:[S2('Multiplicar os dois membros por x','a=b\\times x')]}}},
 {id:'lin5',grp:'eq',lvl:3,title:'x nos dois membros: a x − b = c x',rel:'ax-b=cx',subj:'b',names:{x:'x',a:'a',b:'b',c:'c'},unit:{},
  mk:()=>{const c=ri(1,6),a=c+ri(1,6),x=ri(1,10);return{a,c,x,b:(a-c)*x}},
  tg:{x:{sol:'\\frac{b}{a-c}',wr:['\\frac{b}{a+c}','\\frac{a-c}{b}','\\frac{-b}{a-c}','\\frac{b}{c-a}'],st:[S2('Passar os termos em x para o 1.º membro','a\\times x-c\\times x=b'),S2('Pôr x em evidência','(a-c)\\times x=b'),S2('Dividir por (a − c)','x=\\frac{b}{a-c}')]},
      b:{sol:'(a-c)\\times x',wr:['(a+c)\\times x','\\frac{a-c}{x}','a-c\\times x','(c-a)\\times x'],st:[S2('Passar b para o 2.º membro e c x para o 1.º','a\\times x-c\\times x=b'),S2('Pôr x em evidência','b=(a-c)\\times x')]}}},
 {id:'afim',grp:'eq',lvl:2,title:'reta y = m x + b',rel:'y=mx+b',subj:'y',names:{y:'y',m:'m',x:'x',b:'b'},unit:{},
  mk:()=>{const m=ri(2,7),x=ri(1,10),b=ri(1,12);return{m,x,b,y:m*x+b}},
  tg:{x:{sol:'\\frac{y-b}{m}',wr:['\\frac{y}{m}-b','\\frac{y+b}{m}','y-b-m','\\frac{m}{y-b}'],st:[S2('Subtrair b aos dois membros','y-b=m\\times x'),S2('Dividir os dois membros por m','x=\\frac{y-b}{m}')]},
      m:{sol:'\\frac{y-b}{x}',wr:['\\frac{y}{x}-b','\\frac{y+b}{x}','y-b-x','\\frac{x}{y-b}'],st:[S2('Subtrair b aos dois membros','y-b=m\\times x'),S2('Dividir os dois membros por x','m=\\frac{y-b}{x}')]},
      b:{sol:'y-m\\times x',wr:['y+m\\times x','\\frac{y}{m\\times x}','y-m-x','m\\times x-y'],st:[S2('Subtrair m x aos dois membros','b=y-m\\times x')]}}}
];
/* ═════════ EXERCÍCIOS ═════════ */
const T=(training,family,familyLabel,level)=>({level,training,family,familyLabel});
function numC(v,q){return numQ(Object.assign({},q,{expected:v,unit:q.unit||'',answerTex:q.answerTex||fmtTex(v)+(q.unit?`\\text{ ${q.unit}}`:''),step:q.step||1}))}
const isLetter=c=>/[a-zA-Z]/.test(c);
function subst(tex,vals){return tex.split(/(\\[a-zA-Z]+)/).map(seg=>seg.startsWith('\\')?seg:seg.replace(/[a-zA-Z]/g,c=>c in vals?(vals[c]<0?`(${fmtTex(vals[c])})`:fmtTex(vals[c])):c)).join('')}
const sym=s=>s.replace(/\\times/g,'\\times');
function pool(grp,level){let p=FORMS.filter(f=>f.grp===grp&&f.lvl<=level);const hi=p.filter(f=>f.lvl===level);return hi.length&&Math.random()<.6?hi:p}
const stepsOf=(f,t)=>f.tg[t].st.map(([a,m])=>({t:a,m:[m]}));
function optsTex(t,f){const tg=f.tg[t],corr=`\\(${t}=${tg.sol}\\)`,wr=tg.wr.map(w=>`\\(${t}=${w}\\)`);const c=chooseText(corr,wr,4);return{options:c.options,correct:c.correct}}
/* ───── isolar (simbólico) ───── */
function qIso(grp,fam,label){return level=>{const f=pick(pool(grp,level)),t=pick(Object.keys(f.tg)),tg=f.tg[t],N=f.names[t];
  return choiceQ(Object.assign(T(grp,fam,label,level),{prompt:`Resolve a ${grp==='eq'?'equação':'fórmula'} em ordem a ${t}${f.names[t]&&grp!=='eq'?' ('+N+')':''}.`,statementTex:f.rel,answer:`${t}=${tg.sol}`,mc:optsTex(t,f),
    steps:[{t:`Objetivo: deixar ${t} sozinho num dos membros`,m:[f.rel]},...stepsOf(f,t)],helps:['Aplica as operações inversas, as mesmas nos dois membros.'],tf:null,meta:{kind:'iso',f:f.id,t}}))}}
/* ───── isolar e calcular ───── */
function qNum(grp,fam,label){return level=>{let f,t,v;do{f=pick(pool(grp,level).filter(x=>!x.noNum));t=pick(Object.keys(f.tg));v=f.mk()}while(false);
  const vars=Object.keys(v),given=vars.filter(k=>k!==t),ans=v[t],tg=f.tg[t],ug=k=>(f.unit&&f.unit[k]?(f.unit[k]==='°C'||f.unit[k]==='°F'?'':' ')+f.unit[k]:''),
    list=given.map(k=>`${k} = ${fmt(v[k])}${ug(k)}`).join(', ').replace(/, ([^,]*)$/,' e $1');
  const sub=subst(tg.sol,v);
  return numC(ans,Object.assign(T(grp,fam,label,level),{prompt:`Na ${grp==='eq'?'equação':'fórmula'} apresentada, sabe-se que ${list}. Determina o valor de ${t}.`,statementTex:f.rel,unit:f.unit&&f.unit[t]&&!/²|³/.test(f.unit[t])?f.unit[t]:'',answerTex:`${t}=${fmtTex(ans)}${f.unit&&f.unit[t]?'\\text{ '+f.unit[t].replace('%','\\%')+'}':''}`,
    wrongs:[ans+1,ans-1,ans*2,ans/2,ans+2,v[given[0]]].filter(x=>x!==ans&&x>=-1000),
    steps:[{t:`Resolver a fórmula em ordem a ${t}`,m:[f.rel]},...stepsOf(f,t),{t:'Substituir pelos valores dados e calcular',m:[`${t}=${sub}=${fmtTex(ans)}`]}],helps:[`Primeiro isola ${t}; depois substitui.`],tfMake:x=>`${t} = ${x}.`,meta:{kind:'num',f:f.id,t,v,ans:'num'}}))}}
/* ───── problemas contextualizados ───── */
function qApp(grp,fam,label){const T0=l=>T(grp,fam,label,l);
  const geo=[
   level=>{const v=FORMS.find(f=>f.id==='trapezio').mk(),t=pick(['h','B','b']),f=FORMS.find(f=>f.id==='trapezio'),ans=v[t],given=['A','B','b','h'].filter(k=>k!==t);
     const txt={A:`a área é ${v.A} cm²`,B:`a base maior mede ${v.B} cm`,b:`a base menor mede ${v.b} cm`,h:`a altura é ${v.h} cm`};
     return numC(ans,Object.assign(T0(level),{prompt:`Um terreno tem a forma de um trapézio: ${given.map(k=>txt[k]).join(', ').replace(/, ([^,]*)$/,' e $1')}. ${t==='h'?'Qual é a altura do terreno?':t==='B'?'Quanto mede a base maior?':'Quanto mede a base menor?'} (em cm; usa A = (B + b) × h ÷ 2)`,unit:'cm',statementTex:f.rel,wrongs:[ans+1,ans-1,ans*2,ans+2],steps:[{t:`Isolar ${t}`,m:[f.rel]},...stepsOf(f,t),{t:'Substituir e calcular',m:[`${t}=${subst(f.tg[t].sol,v)}=${ans}`]}],helps:['Resolve primeiro em ordem à variável pedida.'],tfMake:x=>`A resposta é ${x} cm.`,meta:{kind:'app-trap',v,t,ans:'num'}}))},
   level=>{const f=FORMS.find(f=>f.id==='perim'),v=f.mk(),t=pick(['a','b']),ans=v[t],o=t==='a'?'b':'a';
     return numC(ans,Object.assign(T0(level),{prompt:`Um jardim retangular tem ${v.P} m de perímetro e ${o==='a'?'comprimento':'largura'} ${v[o]} m. Qual é ${t==='a'?'o comprimento':'a largura'}, em metros?`,unit:'m',statementTex:f.rel,wrongs:[ans+1,ans-1,v.P/2,ans+2],steps:[{t:`Isolar ${t}`,m:[f.rel]},...stepsOf(f,t),{t:'Substituir e calcular',m:[`${t}=${subst(f.tg[t].sol,v)}=${ans}\\text{ m}`]}],helps:['P = 2(a + b)'],tfMake:x=>`A resposta é ${x} m.`,meta:{kind:'app-perim',v,t,ans:'num'}}))},
   level=>{const f=FORMS.find(f=>f.id==='pitag'),v=f.mk(),t=pick(['a','b','c']),ans=v[t];const f2=t==='b'?{...f}:f;
     const txt={a:`um cateto mede ${v.a} cm`,b:`um cateto mede ${v.b} cm`,c:`a hipotenusa mede ${v.c} cm`},given=['a','b','c'].filter(k=>k!==t);
     const sol=t==='b'?'\\sqrt{c^2-a^2}':f.tg[t].sol;
     return numC(ans,Object.assign(T0(level),{prompt:`Num triângulo retângulo, ${given.map(k=>txt[k]).join(' e ')}. Quanto mede ${t==='c'?'a hipotenusa':'o outro cateto'}?`,unit:'cm',statementTex:f.rel,wrongs:[ans+1,ans-1,v.a+v.b,ans+2],steps:[{t:`Isolar ${t}`,m:[f.rel]},...(t==='b'?[{t:'Isolar b²: subtrair a² aos dois membros e extrair a raiz quadrada',m:['b^2=c^2-a^2','b=\\sqrt{c^2-a^2}']}]:stepsOf(f,t)),{t:'Substituir e calcular',m:[`${t}=${subst(sol,v)}=${ans}\\text{ cm}`]}],helps:['Pitágoras: c² = a² + b².'],tfMake:x=>`A resposta é ${x} cm.`,meta:{kind:'app-pitag',v,t,ans:'num'}}))}];
  const fis=[
   level=>{const f=FORMS.find(f=>f.id==='vel'),v=f.mk(),t=pick(['d','t','v']);const ans=v[t];
     const q={d:`Um automóvel viaja a ${v.v} km/h durante ${v.t} h. Que distância percorre?`,t:`Um automóvel percorre ${v.d} km a ${v.v} km/h. Quanto tempo demora?`,v:`Um automóvel percorre ${v.d} km em ${v.t} h. Qual é a sua velocidade média?`}[t],un={d:'km',t:'h',v:'km/h'}[t];
     const sol=t==='v'?'\\frac{d}{t}':f.tg[t].sol;
     return numC(ans,Object.assign(T0(level),{prompt:q,unit:un,statementTex:f.rel,wrongs:[ans+1,ans-1,ans*2,v.d+v.t],steps:[{t:`Resolver a fórmula em ordem a ${t}`,m:[f.rel]},...(t==='v'?[]:stepsOf(f,t)),{t:'Substituir e calcular',m:[`${t}=${subst(sol,v)}=${ans}\\text{ ${un}}`]}],helps:['v = d ÷ t'],tfMake:x=>`A resposta é ${x} ${un}.`,meta:{kind:'app-vel',v,t,ans:'num'}}))},
   level=>{const f=FORMS.find(f=>f.id==='forca'),v=f.mk(),t=pick(['F','m','a']),ans=v[t];
     const q={F:`Um corpo de ${v.m} kg adquire uma aceleração de ${v.a} m/s². Qual é a força resultante?`,m:`Uma força de ${v.F} N provoca uma aceleração de ${v.a} m/s². Qual é a massa do corpo?`,a:`Uma força de ${v.F} N atua num corpo de ${v.m} kg. Qual é a aceleração?`}[t],un={F:'N',m:'kg',a:'m/s²'}[t],sol=t==='F'?'m\\times a':f.tg[t].sol;
     return numC(ans,Object.assign(T0(level),{prompt:q,unit:un,statementTex:f.rel,wrongs:[ans+1,ans-1,ans*2,v.F+v.m],steps:[{t:`Resolver a fórmula em ordem a ${t}`,m:[f.rel]},...(t==='F'?[]:stepsOf(f,t)),{t:'Substituir e calcular',m:[`${t}=${subst(sol,v)}=${ans}\\text{ ${un}}`]}],helps:['F = m × a'],tfMake:x=>`A resposta é ${x} ${un}.`,meta:{kind:'app-forca',v,t,ans:'num'}}))},
   level=>{const f=FORMS.find(f=>f.id==='juros'),v=f.mk(),t=pick(['J','C','r','t']),ans=v[t];
     const q={J:`Aplicam-se ${v.C} € a juro simples, à taxa de ${v.r}% ao ano, durante ${v.t} anos. Qual é o juro obtido?`,C:`Um depósito rendeu ${v.J} € de juro simples à taxa de ${v.r}% ao ano durante ${v.t} anos. Qual era o capital?`,r:`Um capital de ${v.C} € rendeu ${v.J} € de juro simples em ${v.t} anos. Qual foi a taxa anual (em %)?`,t:`Um capital de ${v.C} € rendeu ${v.J} € de juro simples à taxa de ${v.r}% ao ano. Durante quantos anos esteve aplicado?`}[t],un={J:'€',C:'€',r:'%',t:'anos'}[t],sol=t==='J'?'\\frac{C\\times r\\times t}{100}':f.tg[t].sol;
     return numC(ans,Object.assign(T0(level),{prompt:q,unit:un,statementTex:f.rel,wrongs:[ans+1,ans-1,ans*2,ans+10],steps:[{t:`Resolver a fórmula em ordem a ${t}`,m:[f.rel]},...(t==='J'?[]:stepsOf(f,t)),{t:'Substituir e calcular',m:[`${t}=${subst(sol,v)}=${fmtTex(ans)}\\text{ ${un.replace('%','\\%')}}`]}],helps:['J = C × r × t ÷ 100'],tfMake:x=>`A resposta é ${x} ${un}.`,meta:{kind:'app-juros',v,t,ans:'num'}}))},
   level=>{const f=FORMS.find(f=>f.id==='temp'),v=f.mk(),t=pick(['F','C']),ans=v[t];
     const q=t==='F'?`Uma sala está a ${v.C} °C. Qual é a temperatura em graus Fahrenheit?`:`Um termómetro marca ${v.F} °F. Qual é a temperatura em graus Celsius?`,sol=t==='F'?'\\frac{9\\times C}{5}+32':f.tg.C.sol;
     return numC(ans,Object.assign(T0(level),{prompt:q,unit:'',answerTex:`${fmtTex(ans)}\\,^\\circ\\text{${t}}`,statementTex:f.rel,wrongs:[ans+1,ans-1,ans+5,-ans,ans+9],steps:[{t:`Resolver a fórmula em ordem a ${t}`,m:[f.rel]},...(t==='F'?[]:stepsOf(f,'C')),{t:'Substituir e calcular',m:[`${t}=${subst(sol,v)}=${fmtTex(ans)}`]}],helps:['Usa F = 9C/5 + 32.'],tfMake:x=>`A resposta é ${x}.`,meta:{kind:'app-temp',v,t,ans:'num'}}))}];
  const set=grp==='geo'?geo:grp==='fis'?fis:null;if(!set)throw new Error('app grp');
  return level=>{const i=Math.floor(Math.random()*(set.length));return set[i](level)}}
/* ───── V/F e erros ───── */
const TFB=[
 ['Da fórmula d = v × t, obtém-se t = d ÷ v.',true,'Divide-se os dois membros por v.'],
 ['Da fórmula d = v × t, obtém-se t = v ÷ d.',false,'t = d ÷ v: divide-se por v, e não o contrário.'],
 ['Da fórmula F = m × a, obtém-se m = F ÷ a.',true,'Divide-se os dois membros por a.'],
 ['De a x + b = c resulta x = (c + b) ÷ a.',false,'Ao passar b para o outro membro muda o sinal: x = (c − b) ÷ a.'],
 ['De a x + b = c resulta x = (c − b) ÷ a.',true,'Subtrai-se b e depois divide-se por a.'],
 ['Da fórmula A = (B + b) × h ÷ 2 resulta h = 2A ÷ (B + b).',true,'Multiplica-se por 2 e divide-se por (B + b).'],
 ['Da fórmula A = (B + b) × h ÷ 2 resulta h = 2A ÷ B + b.',false,'Falta dividir por toda a soma: h = 2A ÷ (B + b).'],
 ['De c² = a² + b², com a, b e c positivos, resulta a = c − b.',false,'a = √(c² − b²).'],
 ['De c² = a² + b², com a, b e c positivos, resulta a = √(c² − b²).',true,'Subtrai-se b² e extrai-se a raiz quadrada.'],
 ['Numa equação literal, a mesma operação deve ser aplicada aos dois membros.',true,'É o princípio de equivalência de equações.'],
 ['De P = 2(a + b) resulta a = P ÷ 2 − b.',true,'Divide-se por 2 e subtrai-se b.'],
 ['De P = 2(a + b) resulta a = P − 2b.',false,'Dividindo por 2 obtém-se P ÷ 2 − b.'],
 ['Isolar uma variável numa fórmula é o mesmo que resolver a fórmula em ordem a essa variável.',true,'São expressões equivalentes.'],
 ['De V = b × h ÷ 3 resulta h = 3V ÷ b.',true,'Multiplica-se por 3 e divide-se por b.'],
 ['De y = m x + b resulta x = (y − b) ÷ m.',true,'Subtrai-se b e divide-se por m.'],
 ['De y = m x + b resulta x = y ÷ m − b.',false,'Falta dividir (y − b) todo por m.']
];
function qTF(level){const [s,t,e]=pick(TFB);return choiceQ({level,training:'problems',family:'tf',familyLabel:'Verdadeiro ou falso',prompt:'Indica se a afirmação é verdadeira ou falsa.',statementHtml:s,answer:t?'\\text{Verdadeira}':'\\text{Falsa}',answerText:t?'Verdadeira':'Falsa',steps:[{t:t?'Afirmação verdadeira':'Afirmação falsa',m:[],text:e}],helps:['Aplica as operações inversas nos dois membros.'],mc:{options:['Verdadeira','Falsa'],correct:t?0:1,short:true},tf:{prompt:'A afirmação seguinte é verdadeira.',truth:t,explain:e,static:true,statement:s},meta:{kind:'tf'}})}
function qError(level){const E=[
 ['ax+b=c\\ \\Rightarrow\\ x=\\dfrac{c+b}{a}','Ao passar b para o outro membro devia mudar de sinal: x = (c − b) ÷ a.',['Devia multiplicar por a em vez de dividir.','Os dois membros deviam ser somados.'],[['Subtrair b aos dois membros','a\\times x=c-b'],['Dividir por a','x=\\frac{c-b}{a}']]],
 ['A=\\dfrac{(B+b)\\times h}{2}\\ \\Rightarrow\\ h=\\dfrac{2A}{B}+b','Falta dividir por toda a soma (B + b): h = 2A ÷ (B + b).',['Devia dividir A por 2 e não multiplicar.','O 2 devia ficar no denominador.'],[['Multiplicar por 2','2A=(B+b)\\times h'],['Dividir por (B + b)','h=\\dfrac{2A}{B+b}']]],
 ['v=\\dfrac{d}{t}\\ \\Rightarrow\\ t=\\dfrac{v}{d}','Multiplicando por t e dividindo por v obtém-se t = d ÷ v.',['Devia usar t = d × v.','t = d − v.'],[['Multiplicar por t','v\\times t=d'],['Dividir por v','t=\\dfrac{d}{v}']]],
 ['F=m\\times a\\ \\Rightarrow\\ m=F\\times a','Para isolar m divide-se por a (operação inversa): m = F ÷ a.',['Devia somar a aos dois membros.','m = a ÷ F.'],[['Dividir por a','m=\\dfrac{F}{a}']]],
 ['c^2=a^2+b^2\\ \\Rightarrow\\ a=c-b','Subtraía-se b², não b, e é preciso extrair a raiz quadrada: a = √(c² − b²).',['Devia somar b².','a = c² − b².'],[['Subtrair b²','a^2=c^2-b^2'],['Raiz quadrada','a=\\sqrt{c^2-b^2}']]],
 ['\\dfrac{x}{a}+b=c\\ \\Rightarrow\\ x=\\dfrac{c-b}{a}','Para anular a divisão por a multiplica-se por a: x = a(c − b).',['Devia somar b.','x = a(c + b).'],[['Subtrair b','\\dfrac{x}{a}=c-b'],['Multiplicar por a','x=a\\times(c-b)']]],
 ['P=2(a+b)\\ \\Rightarrow\\ a=P-2b','Dividindo por 2 (e não subtraindo 2b): a = P ÷ 2 − b.',['Devia multiplicar por 2.','a = P ÷ 2 + b.'],[['Dividir por 2','\\dfrac{P}{2}=a+b'],['Subtrair b','a=\\dfrac{P}{2}-b']]],
 ['ax-b=cx\\ \\Rightarrow\\ x=\\dfrac{b}{a+c}','Passando c x para o 1.º membro fica a x − c x = (a − c) x: x = b ÷ (a − c).',['Devia dividir por b.','x = b × (a − c).'],[['Passar c x para o 1.º membro','a\\times x-c\\times x=b'],['Pôr x em evidência','(a-c)\\times x=b'],['Dividir por (a − c)','x=\\dfrac{b}{a-c}']]]];
  const [stmt,diag,wr,st]=pick(E),opts=shuffle([[diag,true],...wr.map(w=>[w,false])]);
  return choiceQ({level,training:'problems',family:'errors',familyLabel:'Análise de erros',prompt:'Um aluno resolveu assim. Identifica o erro cometido.',statementTex:stmt,answer:diag,answerText:diag,steps:st.map(([a,m])=>({t:a,m:[m]})),helps:['Repete a resolução e compara com a do aluno.'],mc:{options:opts.map(o=>o[0]),correct:opts.findIndex(o=>o[1]),text:true},tf:null,meta:{kind:'err'}})}
/* ═════════ LABORATÓRIO ═════════ */
function labFormulas(){return FORMS.filter(f=>!f.noNum).map(f=>({id:f.id,title:f.title,rel:f.rel,vars:Object.keys(f.mk()),targets:Object.keys(f.tg),mk:f.mk}))}
function labSolve(id,t,vals){const f=FORMS.find(x=>x.id===id);try{const v=evalTex(f.tg[t].sol,vals);return{v,sol:f.tg[t].sol,rel:f.rel,ok:Number.isFinite(v)}}catch(e){return{ok:false,sol:f.tg[t].sol,rel:f.rel}}}
const generators={geo:l=>pick([qIso('geo','geoiso','Isolar uma variável'),qNum('geo','geonum','Isolar e calcular'),qApp('geo','geoapp','Problemas de geometria')])(l),fis:l=>pick([qIso('fis','fisiso','Isolar uma variável'),qNum('fis','fisnum','Isolar e calcular'),qApp('fis','fisapp','Problemas de ciências')])(l),eq:l=>pick([qIso('eq','eqiso','Isolar uma variável'),qNum('eq','eqnum','Isolar e calcular')])(l),problems:l=>pick([qTF,qError])(l)};
const familyGenerators={geoiso:qIso('geo','geoiso','Isolar uma variável'),geonum:qNum('geo','geonum','Isolar e calcular'),geoapp:qApp('geo','geoapp','Problemas de geometria'),fisiso:qIso('fis','fisiso','Isolar uma variável'),fisnum:qNum('fis','fisnum','Isolar e calcular'),fisapp:qApp('fis','fisapp','Problemas de ciências'),eqiso:qIso('eq','eqiso','Isolar uma variável'),eqnum:qNum('eq','eqnum','Isolar e calcular'),tf:qTF,errors:qError};
function generate(training,level,family){return (family?familyGenerators[family]:generators[training])(level)}
root.MathLabLiterais={generate,generators,familyGenerators,FORMS,evalTex,relResidual,labFormulas,labSolve,fmt};
if(typeof module!=='undefined')module.exports=root.MathLabLiterais;
})(typeof window!=='undefined'?window:globalThis);
