/* MathLab 7–9 · Estatística e Probabilidades (7.º, 8.º e 9.º anos) · V1 · geradores (sem DOM; testáveis em Node) */
(function(root){'use strict';
const ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,pick=a=>a[ri(0,a.length-1)];
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=ri(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const f2=v=>Math.round(v*100)/100;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const fmt=v=>String(Math.round(v*1e6)/1e6).replace('.',',');
const fmtTex=v=>fmt(v).replace(',','{,}');
const list=a=>a.map(fmt).join('; ');
const texList=a=>a.map(fmtTex).join(',\\ ');
const sorted=a=>[...a].sort((x,y)=>x-y);
const sum=a=>a.reduce((s,x)=>s+x,0),mean=a=>sum(a)/a.length;
function median(a){const s=sorted(a),n=s.length;return n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2}
function quart(a){const s=sorted(a),n=s.length,h=Math.floor(n/2);return{min:s[0],q1:median(s.slice(0,h)),q2:median(s),q3:median(s.slice(n-h)),max:s[n-1],lower:s.slice(0,h),upper:s.slice(n-h)}}
const YEARS=[7,8,9];
let uid=0;
function base(o){return Object.assign({id:'EST-'+(++uid)+'-'+Math.random().toString(36).slice(2,6),level:1,helps:[],steps:[],figure:null,solutionFigure:null,unit:''},o)}
/* ───── opções ───── */
function optsN(correct,cands,o={}){
  const unit=o.unit||'',step=o.step||1,max=o.max===undefined?Infinity:o.max,f=v=>fmt(v)+(unit?' '+unit:''),ok=v=>Number.isFinite(v)&&v>=0&&v<=max+1e-9;
  const seen=new Set([f(correct)]),out=[{s:f(correct),ok:true}];
  for(const v of shuffle(cands.map(x=>Math.round(x*1e6)/1e6))){if(!ok(v))continue;const s=f(v);if(seen.has(s))continue;seen.add(s);out.push({s,ok:false});if(out.length>=4)break}
  for(let k=1;out.length<4&&k<400;k++){for(const v0 of [correct+k*step,correct-k*step]){const v=Math.round(v0*1e6)/1e6,s=f(v);if(ok(v)&&!seen.has(s)&&out.length<4){seen.add(s);out.push({s,ok:false})}}}
  const sh=shuffle(out);return{options:sh.map(x=>x.s),correct:sh.findIndex(x=>x.ok),text:true}}
function chooseText(correct,wrongs,n=4){const seen=new Set([correct]),out=[{s:correct,ok:true}];for(const w of shuffle(wrongs)){if(seen.has(w))continue;seen.add(w);out.push({s:w,ok:false});if(out.length>=n)break}const sh=shuffle(out);return{options:sh.map(x=>x.s),correct:sh.findIndex(x=>x.ok),text:true}}
function tfNum(make,v,wrongs,unit=''){const ok=Math.random()<.5,cl=wrongs.filter(x=>x>=0&&Math.abs(x-v)>1e-9),w=ok||!cl.length?v:pick(cl);return{prompt:make(fmt(w)+(unit?' '+unit:'')),truth:Math.abs(w-v)<1e-9,explain:null}}
function numQ(o){
  const mc=optsN(o.expected,o.wrongs||[],{unit:o.unit,step:o.step,max:o.max});
  const ans=o.answerTex||fmtTex(o.expected)+(o.unit?`\\text{ ${o.unit.replace('%','\\%')}}`:'');
  const q=Object.assign({},o);delete q.wrongs;delete q.tfMake;delete q.step;delete q.max;delete q.fillPrompt;delete q.answerTex;
  return base(Object.assign(q,{inputKind:'number',answer:ans,mc,fill:{prompt:o.fillPrompt||o.prompt,expected:o.expected},tf:o.tfMake?tfNum(o.tfMake,o.expected,o.wrongs||[],o.unit):null}))}
function choiceQ(o){return base(Object.assign({inputKind:'choice',tf:null},o))}
const frTex=(p,q)=>{const g=gcd(p,q);p/=g;q/=g;return q===1?String(p):`\\frac{${p}}{${q}}`};
const frOpt=(p,q)=>`\\(${frTex(p,q)}\\)`;
const terminating=q=>{while(q%2===0)q/=2;while(q%5===0)q/=5;return q===1};
/* pergunta de probabilidade: dízima se a fração for finita, senão escolha de fração */
function probQ(o){
  const {fav,tot}=o,g=gcd(fav,tot),p=fav/g,q=tot/g,dec=terminating(q)&&!o.forceFrac,v=fav/tot;
  const pre=o.steps||[],lawStep={t:'Calcular a probabilidade',m:[`P=\\frac{\\text{casos favoráveis}}{\\text{casos possíveis}}=\\frac{${fav}}{${tot}}${g>1||q===1?'='+frTex(p,q):''}${dec&&q!==1?'='+fmtTex(v):''}`]};
  const common={level:o.level,training:'prob',family:o.family,familyLabel:o.familyLabel,statementTex:o.statementTex,statementHtml:o.statementHtml,figure:o.figure,solutionFigure:o.solutionFigure,helps:o.helps||['Probabilidade = número de casos favoráveis ÷ número de casos possíveis.'],steps:pre.concat([lawStep]),meta:Object.assign({fav,tot},o.meta||{})};
  if(dec){const wrongs=[1-v,(tot-fav)/Math.max(1,fav),fav/Math.max(1,tot-fav),(fav+1)/tot,(fav-1)/tot,fav/(tot+1),fav/100,Math.min(1,2*v)].filter(x=>Math.abs(x*1000-Math.round(x*1000))<1e-6);
    return numQ(Object.assign(common,{prompt:o.prompt+' Responde com um número decimal.',expected:v,wrongs,step:.05,max:1,tfMake:s=>`${o.tfText||'A probabilidade pedida'} é ${s}.`,fillPrompt:o.prompt+' Responde com um número decimal.'}))}
  const wr=[[tot-fav,tot],[fav,tot-fav],[fav+1,tot],[fav,tot+1],[Math.max(1,fav-1),tot],[1,tot],[fav,tot+2]].filter(([a,b])=>b>0&&a>0&&a<=b&&a*q!==p*b);
  const seen=new Set([frTex(p,q)]),opts=[[frOpt(p,q),true]];for(const [a,b] of shuffle(wr)){const k=frTex(a,b);if(seen.has(k))continue;seen.add(k);opts.push([frOpt(a,b),false]);if(opts.length>=4)break}
  for(let k=2;opts.length<4;k++){const kk=frTex(p+k,q+k);if(!seen.has(kk)&&p+k<=q+k){seen.add(kk);opts.push([frOpt(p+k,q+k),false])}}
  const sh=shuffle(opts),wf=shuffle(wr.filter(([a,b])=>a*q!==p*b))[0]||[tot-fav,tot],truth=Math.random()<.5,[ta,tb]=truth?[p,q]:wf;
  return choiceQ(Object.assign(common,{prompt:o.prompt+' Escolhe a fração irredutível.',answer:frTex(p,q),mc:{options:sh.map(x=>x[0]),correct:sh.findIndex(x=>x[1])},tf:{prompt:`${o.tfText||'A probabilidade pedida'} é ${frTex(ta,tb).replace(/\\frac\{(\d+)\}\{(\d+)\}/,'$1/$2')}.`,truth,explain:null},fill:null,expected:v}))}

/* ═════════ FIGURAS ═════════ */
const COL={ink:'#23364b',given:'#315ee7',unk:'#d9480f',fill:'#eef3ff',fill2:'#fff1e6',grid:'#d5dde8'};
const px=v=>f2(v),FF='font-family="Arial,sans-serif"';
const line=(x1,y1,x2,y2,w=2,col=COL.ink,dash='')=>`<line x1="${px(x1)}" y1="${px(y1)}" x2="${px(x2)}" y2="${px(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dash?` stroke-dasharray="${dash}"`:''}/>`;
const HALO='stroke="#fff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round"';
const txt=(x,y,s,o={})=>`<text${o.cls?` class="${o.cls}"`:''}${o.data||''} x="${px(x)}" y="${px(y)}" text-anchor="${o.a||'middle'}" font-size="${o.fs||12}" ${o.b?'font-weight="700" ':''}${FF} fill="${o.c||COL.ink}"${o.halo?' '+HALO:''}${o.rot?` transform="rotate(${o.rot} ${px(x)} ${px(y)})"`:''}>${s}</text>`;
const wrapSvg=(W,H,body,label)=>`<svg class="sysGraph estFig" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label||'Representação gráfica'}">${body}</svg>`;
function niceStep(max,ticks=5){const raw=max/ticks,mag=Math.pow(10,Math.floor(Math.log10(raw))),m=raw/mag;return (m<=1?1:m<=2?2:m<=5?5:10)*mag}
function yAxis(L,T,ih,W,R,ymax,step,ylab){let g='';for(let v=0;v<=ymax+1e-9;v+=step){const y=T+ih-v/ymax*ih;g+=line(L,y,W-R,y,1,COL.grid)+txt(L-6,y+4,fmt(v),{a:'end',fs:11})}
  g+=line(L,T,L,T+ih,1.6)+line(L,T+ih,W-R,T+ih,1.6);if(ylab)g+=txt(12,T+ih/2,ylab,{fs:11,rot:-90});return g}
function barFig(cats,vals,o={}){const W=420,H=o.H||250,L=48,R=14,T=o.title?34:20,B=36,step=o.step||niceStep(Math.max(...vals)),ymax=Math.ceil(Math.max(...vals)/step)*step,iw=W-L-R,ih=H-T-B,bw=iw/cats.length,Y=v=>T+ih-v/ymax*ih;
  let g=yAxis(L,T,ih,W,R,ymax,step,o.ylab);if(o.title)g+=txt(W/2,16,o.title,{b:1,fs:13});
  cats.forEach((c,i)=>{const x=L+i*bw+bw*.2,w=bw*.6,y=Y(vals[i]);g+=`<rect class="bar" data-lab="${c}" data-v="${vals[i]}" x="${px(x)}" y="${px(y)}" width="${px(w)}" height="${px(T+ih-y)}" fill="${COL.given}" fill-opacity=".85" stroke="${COL.given}" stroke-width="1.5"/>`;
    if(o.showVals)g+=txt(x+w/2,y-5,fmt(vals[i]),{b:1,fs:12,c:COL.given});g+=txt(x+w/2,T+ih+16,c,{fs:o.fs||11})});
  return wrapSvg(W,H,g,o.title||'Gráfico de barras')}
function lineFig(labs,vals,o={}){const W=420,H=o.H||250,L=48,R=16,T=o.title?34:20,B=44,step=o.step||niceStep(Math.max(...vals)),ymax=Math.ceil(Math.max(...vals)/step)*step,iw=W-L-R,ih=H-T-B,bw=iw/labs.length,Y=v=>T+ih-v/ymax*ih,X=i=>L+(i+.5)*bw;
  let g=yAxis(L,T,ih,W,R,ymax,step,o.ylab);if(o.title)g+=txt(W/2,16,o.title,{b:1,fs:13});
  g+=`<polyline points="${vals.map((v,i)=>px(X(i))+','+px(Y(v))).join(' ')}" fill="none" stroke="${COL.given}" stroke-width="2.4" stroke-linejoin="round"/>`;
  vals.forEach((v,i)=>{g+=`<circle class="pt" data-lab="${labs[i]}" data-v="${v}" cx="${px(X(i))}" cy="${px(Y(v))}" r="4.2" fill="#fff" stroke="${COL.given}" stroke-width="2.4"/>`;if(o.showVals)g+=txt(X(i),Y(v)-9,fmt(v),{b:1,fs:11,c:COL.given,halo:1});g+=txt(X(i),T+ih+16,labs[i],{fs:11})});
  if(o.xlab)g+=txt(L+iw/2,H-6,o.xlab,{fs:11});
  return wrapSvg(W,H,g,o.title||'Gráfico de linhas')}
function histFig(edges,freqs,o={}){const W=420,H=o.H||250,L=48,R=16,T=o.title?34:20,B=44,step=o.step||niceStep(Math.max(...freqs)),ymax=Math.ceil(Math.max(...freqs)/step)*step,iw=W-L-R,ih=H-T-B,e0=edges[0],eN=edges[edges.length-1],X=e=>L+(e-e0)/(eN-e0)*iw,Y=v=>T+ih-v/ymax*ih;
  let g=yAxis(L,T,ih,W,R,ymax,step,o.ylab||'Frequência absoluta');if(o.title)g+=txt(W/2,16,o.title,{b:1,fs:13});
  freqs.forEach((f,i)=>{const x=X(edges[i]),w=X(edges[i+1])-x;g+=`<rect class="hbar" data-lo="${edges[i]}" data-hi="${edges[i+1]}" data-v="${f}" x="${px(x)}" y="${px(Y(f))}" width="${px(w)}" height="${px(T+ih-Y(f))}" fill="${COL.given}" fill-opacity=".8" stroke="#fff" stroke-width="1.5"/>`;if(o.showVals)g+=txt(x+w/2,Y(f)-5,String(f),{b:1,fs:12,c:COL.given})});
  edges.forEach(e=>{g+=txt(X(e),T+ih+16,fmt(e),{fs:11})});g+=txt(L+iw/2,H-6,o.xlab||'',{fs:11});
  return wrapSvg(W,H,g,o.title||'Histograma')}
function boxFig(items,o){const W=420,L=o.nolab?24:74,R=22,rowH=items.length>1?54:62,T=14,H=T+items.length*rowH+34,iw=W-L-R,X=v=>L+(v-o.lo)/(o.hi-o.lo)*iw,ax=T+items.length*rowH;let g='';
  for(let v=o.lo;v<=o.hi+1e-9;v+=o.step){g+=line(X(v),T-4,X(v),ax,1,COL.grid)+line(X(v),ax,X(v),ax+4,1.4)+txt(X(v),ax+17,fmt(v),{fs:11})}
  g+=line(L,ax,W-R,ax,1.6);if(o.unit)g+=txt(W-R,ax+31,o.unit,{a:'end',fs:11});
  items.forEach((it,k)=>{const cy=T+k*rowH+rowH/2,h=rowH*.48;
    g+=`<g class="box" data-lab="${it.lab||''}" data-min="${it.min}" data-q1="${it.q1}" data-med="${it.med}" data-q3="${it.q3}" data-max="${it.max}">`+
     line(X(it.min),cy,X(it.q1),cy,2,COL.ink)+line(X(it.q3),cy,X(it.max),cy,2,COL.ink)+line(X(it.min),cy-h/3,X(it.min),cy+h/3,2,COL.ink)+line(X(it.max),cy-h/3,X(it.max),cy+h/3,2,COL.ink)+
     `<rect x="${px(X(it.q1))}" y="${px(cy-h/2)}" width="${px(X(it.q3)-X(it.q1))}" height="${px(h)}" fill="${COL.fill}" stroke="${COL.given}" stroke-width="2"/>`+line(X(it.med),cy-h/2,X(it.med),cy+h/2,3,COL.unk)+`</g>`;
    if(!o.nolab)g+=txt(L-8,cy+4,it.lab||'',{a:'end',fs:12,b:1})});
  return wrapSvg(W,H,g,'Diagrama de extremos e quartis')}
function vennFig(a,ab,b,out,nA,nB){const W=420,H=236,c1=165,c2=255,cy=130,r=72;let g=`<rect x="8" y="30" width="404" height="196" rx="6" fill="#fff" stroke="${COL.ink}" stroke-width="1.6"/>`+txt(22,48,'U',{a:'start',b:1,fs:13});
  g+=`<circle cx="${c1}" cy="${cy}" r="${r}" fill="${COL.given}" fill-opacity=".14" stroke="${COL.given}" stroke-width="2.2"/><circle cx="${c2}" cy="${cy}" r="${r}" fill="${COL.unk}" fill-opacity=".14" stroke="${COL.unk}" stroke-width="2.2"/>`;
  g+=txt(c1-48,22,nA,{b:1,c:COL.given,fs:13})+txt(c2+48,22,nB,{b:1,c:COL.unk,fs:13});
  const vt=(x,y,v,r_)=>txt(x,y,String(v),{cls:'vc',data:` data-r="${r_}"`,b:1,fs:17});
  g+=vt(c1-38,cy+6,a,'a')+vt((c1+c2)/2,cy+6,ab,'ab')+vt(c2+38,cy+6,b,'b')+vt(380,212,out,'o');
  return `<svg class="sysGraph estFig" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama de Venn"><g class="venn" data-a="${a}" data-ab="${ab}" data-b="${b}" data-o="${out}">${g}</g></svg>`}
function treeFig(levels){const k=levels.length,leavesOf=(L)=>{let l=[[]];L.forEach(x=>{const nl=[];l.forEach(p=>x.forEach(y=>nl.push(p.concat([y]))));l=nl});return l},leaves=leavesOf(levels),nL=leaves.length,rowH=k===3?25:nL>6?27:34,W=420,H=Math.max(150,nL*rowH+16),X0=22,colW=(W-X0-96)/k,leafY=i=>8+(i+.5)*((H-16)/nL),sizes=levels.map((_,d)=>levels.slice(d+1).reduce((p,L)=>p*L.length,1));
  let g='';const rootY=leafY((nL-1)/2);g+=`<circle cx="${X0}" cy="${px(rootY)}" r="4" fill="${COL.ink}"/>`;
  (function rec(d,start,pxx,pyy){levels[d].forEach((lab,j)=>{const s=start+j*sizes[d],cy=leafY(s+(sizes[d]-1)/2),cx=X0+(d+1)*colW;g+=line(pxx,pyy,cx,cy,1.8,COL.ink);
    g+=txt((pxx+cx)/2,(pyy+cy)/2-(cy<pyy?5:cy>pyy?-12:6),lab,{b:1,fs:12,c:COL.given,halo:1});if(d<k-1){g+=`<circle cx="${px(cx)}" cy="${px(cy)}" r="3.5" fill="${COL.ink}"/>`;rec(d+1,s,cx,cy)}})})(0,0,X0,rootY);
  leaves.forEach((lf,i)=>{g+=txt(X0+k*colW+10,leafY(i)+4,'('+lf.join(', ')+')',{a:'start',cls:'leaf',data:` data-seq="${lf.join('|')}"`,fs:12,b:1})});
  return wrapSvg(W,H,g,'Diagrama de árvore')}
function tableFig(v1,v2,opLab,fn,fav){const W=420,cs=v1.length>6?30:v2.length>4?38:44,x0=64,y0=34,H=y0+v1.length*cs+14;let g='';
  g+=txt(6,y0-9,opLab,{a:'start',fs:12,b:1,c:COL.ink});
  v2.forEach((c,j)=>{g+=txt(x0+j*cs+cs/2,y0-9,String(c),{b:1,fs:12,c:COL.unk})});
  v1.forEach((r,i)=>{g+=txt(x0-12,y0+i*cs+cs/2+4,String(r),{a:'end',b:1,fs:12,c:COL.given});
    v2.forEach((c,j)=>{const v=fn(r,c),isF=fav&&fav(r,c);g+=`<rect class="cell" data-r="${r}" data-c="${c}" data-v="${v}" data-fav="${isF?1:0}" x="${x0+j*cs}" y="${y0+i*cs}" width="${cs}" height="${cs}" fill="${isF?COL.fill2:'#fff'}" stroke="${isF?COL.unk:'#9fb0c6'}" stroke-width="${isF?2:1}"/>`+txt(x0+j*cs+cs/2,y0+i*cs+cs/2+4,String(v),{fs:12,b:isF})})});
  return wrapSvg(W,H,g,'Tabela de dupla entrada')}

/* ═════════ DADOS E MEDIDAS ═════════ */
const CTX=[
 {t:n=>`As notas de ${n} alunos num teste (numa escala de 0 a 20) foram:`,lo:7,hi:19,unit:'',w:'das notas'},
 {t:n=>`O número de irmãos de ${n} alunos de uma turma é:`,lo:0,hi:5,unit:'',w:'do número de irmãos'},
 {t:n=>`As idades, em anos, de ${n} participantes numa atividade são:`,lo:11,hi:17,unit:'anos',w:'das idades'},
 {t:n=>`Os tempos, em minutos, que ${n} alunos demoram a chegar à escola são:`,lo:5,hi:35,unit:'min',w:'dos tempos'},
 {t:n=>`Os números de golos marcados por uma equipa em ${n} jogos foram:`,lo:0,hi:6,unit:'golos',w:'dos golos'},
 {t:n=>`As temperaturas máximas, em °C, registadas em ${n} dias foram:`,lo:9,hi:24,unit:'°C',w:'das temperaturas'},
 {t:n=>`As alturas, em cm, de ${n} jogadores de uma equipa são:`,lo:158,hi:186,unit:'cm',w:'das alturas'}];
function dataset(n,lo,hi,o={}){
  for(let t=0;t<3000;t++){const a=Array.from({length:n},()=>ri(lo,hi)),s=sorted(a);if(s[0]===s[n-1])continue;
    if(o.meanInt&&sum(a)%n!==0)continue;
    if(o.meanTerm&&(sum(a)*100)%n!==0)continue;
    if(o.uniqueMode){const c={};a.forEach(x=>c[x]=(c[x]||0)+1);const m=Math.max(...Object.values(c));if(m<2||Object.values(c).filter(v=>v===m).length!==1)continue}
    if(o.distinct&&new Set(a).size!==n)continue;
    if(o.noMode){const c={};a.forEach(x=>c[x]=(c[x]||0)+1);if(Math.max(...Object.values(c))>1)continue}
    if(o.span&&s[n-1]-s[0]<o.span)continue;
    return a}
  return Array.from({length:n},(_,i)=>lo+i)}
const modeOf=a=>{const c={};a.forEach(x=>c[x]=(c[x]||0)+1);const m=Math.max(...Object.values(c));return Object.keys(c).filter(k=>c[k]===m).map(Number)};
const dataStmt=a=>`Dados: ${list(a)}`;
function qMean(level){const c=pick(CTX),n=[5,6,8][level-1],a=dataset(n,c.lo,c.hi,level<3?{meanInt:1}:{meanTerm:1}),s=sum(a),m=s/n;
  return numQ({level,training:'measures',family:'mean',familyLabel:'Média',prompt:c.t(n)+' Calcula a média.',statementHtml:dataStmt(a),expected:m,unit:c.unit,
   wrongs:[median(a),s,s/(n+1),s/(n-1),m+1,m-1,Math.max(...a)-Math.min(...a)],step:1,
   steps:[{t:'Somar todos os valores',m:[`${a.map(fmtTex).join('+')}=${s}`]},{t:'Contar os valores',m:[`n=${n}`]},{t:'Dividir a soma pelo número de valores',m:[`\\bar{x}=\\frac{${s}}{${n}}=${fmtTex(m)}`]}],
   helps:['Soma todos os valores.','Divide a soma pelo número de valores.'],tfMake:v=>`A média ${c.w} é ${v}.`,meta:{kind:'mean'}})}
function qMode(level){const c=pick(CTX);
  if(level===3){const k=ri(4,6),xs=[],base0=c.lo+ri(0,2);for(let i=0;i<k;i++)xs.push(base0+i*(c.hi-c.lo>12?2:1));let fs;for(let t=0;t<200;t++){fs=xs.map(()=>ri(1,9));const m=Math.max(...fs);if(fs.filter(f=>f===m).length===1&&m>=3)break}
    const m=Math.max(...fs),mode=xs[fs.indexOf(m)];
    return numQ({level,training:'measures',family:'mode',familyLabel:'Moda',prompt:'A tabela mostra as frequências absolutas de cada valor observado. Indica a moda.',statementTex:`\\begin{array}{c|${'c'.repeat(k)}}x_i&${xs.map(fmtTex).join('&')}\\\\\\hline f_i&${fs.join('&')}\\end{array}`,expected:mode,unit:'',
     wrongs:[m,...xs.filter(x=>x!==mode),median(xs)],step:1,steps:[{t:'Procurar a maior frequência',m:[`f_{\\max}=${m}`]},{t:'A moda é o valor com maior frequência',m:[`\\text{Moda}=${fmtTex(mode)}`]}],helps:['A moda é o valor que aparece mais vezes, não a frequência.'],tfMake:v=>`A moda é ${v}.`,meta:{kind:'mode-table'}})}
  const n=level===1?7:10,a=dataset(n,c.lo,Math.min(c.hi,c.lo+8),{uniqueMode:1}),mo=modeOf(a)[0],cnt=a.filter(x=>x===mo).length;
  return numQ({level,training:'measures',family:'mode',familyLabel:'Moda',prompt:c.t(n)+' Indica a moda.',statementHtml:dataStmt(a),expected:mo,unit:c.unit,
   wrongs:[median(a),Math.round(mean(a)),cnt,Math.max(...a),Math.min(...a),mo+1],step:1,
   steps:[{t:'Contar quantas vezes aparece cada valor',m:[`\\text{${fmt(mo)} aparece ${cnt} vezes}`]},{t:'A moda é o valor mais frequente',m:[`\\text{Moda}=${fmtTex(mo)}`]}],helps:['Procura o valor que se repete mais vezes.'],tfMake:v=>`A moda ${c.w} é ${v}.`,meta:{kind:'mode'}})}
function qMedian(level){const c=pick(CTX),n=level===1?7:level===2?8:ri(0,1)?11:12,a=dataset(n,c.lo,c.hi,{span:4}),s=sorted(a),m=median(a);
  const stp=[{t:'Ordenar os dados por ordem crescente',m:[texList(s)]},{t:'Contar os dados',m:[`n=${n}\\ (${n%2?'ímpar':'par'})`]}];
  stp.push(n%2?{t:'Escolher o valor central',m:[`\\text{Posição }${(n+1)/2}:\\ ${fmtTex(m)}`]}:{t:'Média dos dois valores centrais',m:[`\\frac{${fmtTex(s[n/2-1])}+${fmtTex(s[n/2])}}{2}=${fmtTex(m)}`]});
  const wr=[mean(a),a[Math.floor(n/2)],s[0],s[n-1],n%2?s[(n-1)/2+1]:s[n/2-1]];
  return numQ({level,training:'measures',family:'median',familyLabel:'Mediana',prompt:c.t(n)+' Determina a mediana.',statementHtml:dataStmt(a),expected:m,unit:c.unit,wrongs:wr,step:n%2?1:.5,steps:stp,helps:['Começa por ordenar os dados.','Se n é par, a mediana é a média dos dois valores centrais.'],tfMake:v=>`A mediana ${c.w} é ${v}.`,meta:{kind:'median'}})}
function qRange(level){const c=pick(CTX),n=level===1?6:level===2?8:10,a=dataset(n,c.lo,c.hi,{span:5}),mx=Math.max(...a),mn=Math.min(...a);
  return numQ({level,training:'measures',family:'range',familyLabel:'Amplitude',prompt:c.t(n)+' Calcula a amplitude.',statementHtml:dataStmt(a),expected:mx-mn,unit:c.unit,wrongs:[mx+mn,mx,mn,Math.round(mean(a)),mx-mn+1,mx-mn-1],step:1,
   steps:[{t:'Identificar o máximo e o mínimo',m:[`\\max=${fmtTex(mx)},\\quad \\min=${fmtTex(mn)}`]},{t:'Subtrair',m:[`\\text{Amplitude}=${fmtTex(mx)}-${fmtTex(mn)}=${fmtTex(mx-mn)}`]}],helps:['Amplitude = máximo − mínimo.'],tfMake:v=>`A amplitude ${c.w} é ${v}.`,meta:{kind:'range'}})}
function freqTable(xs,fs,labx='x_i',laby='f_i'){return `\\begin{array}{c|${'c'.repeat(xs.length)}}${labx}&${xs.map(fmtTex).join('&')}\\\\\\hline ${laby}&${fs.join('&')}\\end{array}`}
function qMeanFreq(level){const k=level===1?4:5,start=ri(0,3)*(level===3?2:1)+(level===3?10:1),stp=level===3?2:1,xs=Array.from({length:k},(_,i)=>start+i*stp),N=pick(level===1?[10,20]:[20,25,40,50]);
  let fs;do{fs=xs.map(()=>ri(1,Math.round(N/2.5)));const s=sum(fs);fs[0]+=N-s}while(fs[0]<1||sum(fs)!==N||fs.some(f=>f<1));
  const S=xs.reduce((s,x,i)=>s+x*fs[i],0),m=S/N,unit=pick(['','pontos']);
  return numQ({level,training:'measures',family:'meanfreq',familyLabel:'Média (tabela de frequências)',prompt:'A tabela mostra a distribuição de um conjunto de dados. Calcula a média.',statementTex:freqTable(xs,fs),expected:m,unit:'',
   wrongs:[mean(xs),S,m+1,m-1,S/k,xs[fs.indexOf(Math.max(...fs))]],step:Math.max(.5,stp/2),
   steps:[{t:'Calcular o número total de dados',m:[`n=${fs.join('+')}=${N}`]},{t:'Somar os produtos valor × frequência',m:[`${xs.map((x,i)=>`${fmtTex(x)}\\times${fs[i]}`).join('+')}=${S}`]},{t:'Dividir pelo total',m:[`\\bar{x}=\\frac{${S}}{${N}}=${fmtTex(m)}`]}],helps:['Multiplica cada valor pela sua frequência e soma.','Divide pelo número total de dados.'],tfMake:v=>`A média é ${v}.`,meta:{kind:'meanfreq'}})}
function qFreq(level){const c=pick(CTX.filter(x=>x.hi-x.lo<=8)),n=level===1?12:level===2?16:20,vals=Array.from({length:Math.min(5,c.hi-c.lo+1)},(_,i)=>c.lo+i),a=Array.from({length:n},()=>pick(vals)),v=pick([...new Set(a)]),cnt=a.filter(x=>x===v).length;
  if(level<3)return numQ({level,training:'data',family:'freq',familyLabel:'Frequência absoluta',prompt:c.t(n)+` Quantas vezes aparece o valor ${fmt(v)}? (frequência absoluta)`,statementHtml:dataStmt(a),expected:cnt,unit:'',wrongs:[cnt+1,cnt-1,cnt+2,n-cnt,cnt/n*100],step:1,
    steps:[{t:'Contar as ocorrências do valor',m:[`f(${fmtTex(v)})=${cnt}`]}],helps:['Conta, um a um, os valores iguais ao pedido.'],tfMake:s=>`A frequência absoluta do valor ${fmt(v)} é ${s}.`,meta:{kind:'freq',v}});
  const ge=pick(vals.slice(1,-1)),k=a.filter(x=>x>=ge).length;
  return numQ({level,training:'data',family:'freq',familyLabel:'Frequência absoluta',prompt:c.t(n)+` Quantos dos dados são iguais ou superiores a ${fmt(ge)}?`,statementHtml:dataStmt(a),expected:k,unit:'',wrongs:[k+1,k-1,n-k,a.filter(x=>x>ge).length,a.filter(x=>x===ge).length],step:1,
    steps:[{t:'Contar a frequência de cada valor pedido',m:vals.filter(x=>x>=ge).map(x=>`f(${fmtTex(x)})=${a.filter(y=>y===x).length}`)},{t:'Somar',m:[`${vals.filter(x=>x>=ge).map(x=>a.filter(y=>y===x).length).join('+')}=${k}`]}],helps:['Soma as frequências de todos os valores pedidos.'],tfMake:s=>`Há ${s} dados iguais ou superiores a ${fmt(ge)}.`,meta:{kind:'freqge',ge}})}
function qRelFreq(level){const N=pick([10,20,25,50]),k=level===1?3:4,st0=ri(0,3),xs=Array.from({length:k},(_,i)=>i+st0);
  let fs;do{fs=xs.map(()=>ri(1,Math.round(N/2)));fs[0]+=N-sum(fs)}while(fs[0]<1||sum(fs)!==N);
  const i=ri(0,k-1),p=fs[i]/N*100,cum=level===3,idx=cum?ri(1,k-2):i,fp=cum?sum(fs.slice(0,idx+1))/N*100:p;
  const prompt=cum?`A tabela mostra o número de irmãos de ${N} alunos. Qual é a percentagem de alunos com ${fmt(xs[idx])} irmãos ou menos?`:`A tabela mostra o número de irmãos de ${N} alunos. Qual é a frequência relativa, em percentagem, do valor ${fmt(xs[i])}?`;
  const st=cum?[{t:'Somar as frequências absolutas pedidas',m:[`${fs.slice(0,idx+1).join('+')}=${sum(fs.slice(0,idx+1))}`]},{t:'Dividir pelo total e converter em percentagem',m:[`\\frac{${sum(fs.slice(0,idx+1))}}{${N}}\\times100=${fmtTex(fp)}\\%`]}]:[{t:'Dividir a frequência absoluta pelo total',m:[`f_r=\\frac{${fs[i]}}{${N}}=${fmtTex(fs[i]/N)}`]},{t:'Converter em percentagem',m:[`${fmtTex(fs[i]/N)}\\times100=${fmtTex(p)}\\%`]}];
  return numQ({level,training:'data',family:'relfreq',familyLabel:'Frequência relativa',prompt,statementTex:freqTable(xs,fs,'\\text{Irmãos}','f_i'),expected:fp,unit:'%',wrongs:[fs[cum?idx:i],fp+5,fp-5,fp+10,100-fp,fs[cum?idx:i]/N],step:5,max:100,steps:st,helps:['Frequência relativa = frequência absoluta ÷ total.','Multiplica por 100 para obter a percentagem.'],tfMake:s=>`A resposta correta é ${s}.`,meta:{kind:cum?'relcum':'rel',N,idx:cum?idx:i}})}
const BARSETS=[
 {t:'Desporto preferido dos alunos',cats:['Futebol','Natação','Ténis','Basquete','Ginástica'],w:'alunos'},
 {t:'Meio de transporte usado para ir à escola',cats:['A pé','Autocarro','Carro','Bicicleta','Metro'],w:'alunos'},
 {t:'Animal de estimação',cats:['Cão','Gato','Peixe','Pássaro','Coelho'],w:'alunos'},
 {t:'Livros requisitados na biblioteca (por género)',cats:['Aventura','Poesia','Ciência','Banda des.','Policial'],w:'livros'},
 {t:'Fruta preferida',cats:['Maçã','Banana','Laranja','Uva','Morango'],w:'alunos'}];
function qBar(level){const S=pick(BARSETS),k=level===1?4:5,cats=S.cats.slice(0,k),tot=level===1?pick([20,30,40]):level===2?pick([30,40,50]):100,step=level===1?2:level===2?2:5;
  const unit=level===1?1:level===2?2:5;let vals;do{vals=[];let rest=tot/unit;for(let q=0;q<k-1;q++){const v=ri(1,Math.max(1,rest-(k-1-q)));vals.push(v);rest-=v}vals.push(rest)}while(vals.some(v=>v<1)||new Set(vals).size<k||Math.max(...vals)>tot/unit*.5);vals=vals.map(v=>v*unit);
  const fig=barFig(cats,vals,{title:S.t,ylab:S.w==='alunos'?'N.º de alunos':'N.º de livros',showVals:level===1,step:level===1?5:level===2?2:5});
  const i=ri(0,k-1);let j;do j=ri(0,k-1);while(j===i);
  const kinds=level===1?['read','read','total']:level===2?['read','diff','total']:['pct','diff','total','pct'],kind=pick(kinds),u=S.w;
  if(kind==='read')return numQ({level,training:'data',family:'bar',familyLabel:'Gráfico de barras',prompt:`Observa o gráfico. Quantos ${u} correspondem a “${cats[i]}”?`,figure:fig,expected:vals[i],unit:'',wrongs:[vals[i]+step,vals[i]-step,vals[j],tot,vals[i]+1],step,steps:[{t:'Ler a altura da barra',m:[`\\text{${cats[i]}}:\\ ${vals[i]}`]}],helps:['Segue a altura da barra até ao eixo vertical.'],tfMake:s=>`A categoria “${cats[i]}” tem ${s} ${u}.`,meta:{kind:'read',cat:cats[i]}});
  if(kind==='total')return numQ({level,training:'data',family:'bar',familyLabel:'Gráfico de barras',prompt:`Observa o gráfico. Quantos ${u} foram considerados ao todo?`,figure:fig,expected:tot,unit:'',wrongs:[tot+step,tot-step,Math.max(...vals),tot+1,tot-1],step,steps:[{t:'Ler o valor de cada barra',m:[cats.map((c,x)=>`\\text{${c}}=${vals[x]}`).join(',\\ ')]},{t:'Somar',m:[`${vals.join('+')}=${tot}`]}],helps:['Soma a altura de todas as barras.'],tfMake:s=>`No total foram considerados ${s} ${u}.`,meta:{kind:'total'}});
  if(kind==='diff'){const hi=Math.max(vals[i],vals[j]),lo=Math.min(vals[i],vals[j]),A=vals[i]>=vals[j]?i:j,B=A===i?j:i;return numQ({level,training:'data',family:'bar',familyLabel:'Gráfico de barras',prompt:`Observa o gráfico. Quantos ${u} mais escolheram “${cats[A]}” do que “${cats[B]}”?`,figure:fig,expected:hi-lo,unit:'',wrongs:[hi+lo,hi,lo,hi-lo+step,Math.abs(hi-lo-step)],step,steps:[{t:'Ler as duas barras',m:[`${vals[A]}\\ \\text{e}\\ ${vals[B]}`]},{t:'Subtrair',m:[`${vals[A]}-${vals[B]}=${hi-lo}`]}],helps:['Subtrai o valor da barra menor ao da barra maior.'],tfMake:s=>`Há mais ${s} em “${cats[A]}” do que em “${cats[B]}”.`,meta:{kind:'diff',a:cats[A],b:cats[B]}})}
  const pct=vals[i]/tot*100;return numQ({level,training:'data',family:'bar',familyLabel:'Gráfico de barras',prompt:`Observa o gráfico. Que percentagem do total corresponde a “${cats[i]}”?`,figure:fig,expected:pct,unit:'%',wrongs:[vals[i],pct+5,pct-5,pct+10,100-pct],step:5,max:100,steps:[{t:'Calcular o total',m:[`${vals.join('+')}=${tot}`]},{t:'Dividir o valor da barra pelo total',m:[`\\frac{${vals[i]}}{${tot}}\\times100=${fmtTex(pct)}\\%`]}],helps:['Percentagem = valor ÷ total × 100.'],tfMake:s=>`A categoria “${cats[i]}” corresponde a ${s} do total.`,meta:{kind:'pct',cat:cats[i],tot}})}
const LINESETS=[
 {t:'Temperatura média mensal (°C)',labs:['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago'],lo:8,hi:26,y:'°C',u:'°C'},
 {t:'Visitantes de um museu (centenas)',labs:['2018','2019','2020','2021','2022','2023','2024'],lo:4,hi:30,y:'Centenas',u:'centenas'},
 {t:'Preço de um bilhete (€)',labs:['Jan','Fev','Mar','Abr','Mai','Jun','Jul'],lo:6,hi:20,y:'Euros',u:'€'}];
function qLine(level){const S=pick(LINESETS),n=level===1?5:S.labs.length,labs=S.labs.slice(0,n);let vals;do{vals=Array.from({length:n},()=>ri(S.lo,S.hi))}while(vals.some((v,i)=>i&&v===vals[i-1])||Math.max(...vals)-Math.min(...vals)<6);
  const fig=lineFig(labs,vals,{title:S.t,ylab:S.y,showVals:true,step:5,H:250}),kind=pick(level===1?['read','read','diff']:level===2?['read','diff','jump']:['diff','jump','count']),i=ri(0,n-1);let j;do j=ri(0,n-1);while(j===i);
  const mk=(prompt,expected,wrongs,steps,helps,tf,meta)=>numQ({level,training:'data',family:'line',familyLabel:'Gráfico de linhas',prompt,figure:fig,expected,unit:'',wrongs,step:1,steps,helps,tfMake:tf,meta});
  if(kind==='read')return mk(`Observa o gráfico de linhas. Qual é o valor registado em ${labs[i]}? (${S.u})`,vals[i],[vals[i]+1,vals[i]-1,vals[j],vals[i]+5,vals[i]-5],[{t:'Localizar o ponto',m:[`\\text{${labs[i]}}:\\ ${vals[i]}`]}],['Sobe a partir do mês/ano até ao ponto da linha e lê o valor no eixo vertical.'],s=>`O valor registado em ${labs[i]} foi ${s}.`,{kind:'read',lab:labs[i]});
  if(kind==='diff'){const a=Math.min(i,j),b=Math.max(i,j),d=vals[b]-vals[a],ad=Math.abs(d);return mk(`Observa o gráfico de linhas. De ${labs[a]} para ${labs[b]}, qual foi a variação ${d>=0?'(aumento)':'(diminuição)'} do valor? Responde com o valor absoluto.`,ad,[vals[a]+vals[b],ad+1,ad-1,vals[b],vals[a]],[{t:'Ler os dois valores',m:[`${vals[a]}\\ \\text{e}\\ ${vals[b]}`]},{t:'Calcular a diferença',m:[`\\left|${vals[b]}-${vals[a]}\\right|=${ad}`]}],['Lê os dois valores e subtrai.'],s=>`A variação entre ${labs[a]} e ${labs[b]} foi ${s}.`,{kind:'diff',a:labs[a],b:labs[b]})}
  if(kind==='jump'){const ds=vals.slice(1).map((v,t)=>v-vals[t]),mx=Math.max(...ds),t=ds.indexOf(mx);return mk('Observa o gráfico de linhas. Qual foi o maior aumento entre dois períodos consecutivos?',mx,[mx+1,mx-1,Math.max(...vals)-Math.min(...vals),Math.abs(Math.min(...ds)),mx+2],[{t:'Calcular as variações entre períodos consecutivos',m:[ds.map(d=>fmtTex(d)).join(',\\ ')]},{t:'Escolher a maior (positiva)',m:[`\\max=${mx}\\ (\\text{${labs[t]} → ${labs[t+1]}})`]}],['Calcula as diferenças entre pontos seguidos e procura a maior positiva.'],s=>`O maior aumento entre períodos consecutivos foi ${s}.`,{kind:'jump'})}
  const th=Math.round(mean(vals)),cnt=vals.filter(v=>v>th).length;return mk(`Observa o gráfico de linhas. Em quantos períodos o valor foi superior a ${th}?`,cnt,[cnt+1,cnt-1,n-cnt,cnt+2],[{t:'Comparar cada ponto com '+th,m:[vals.map(v=>`${v}${v>th?'>':'\\le'}${th}`).join(',\\ ')]},{t:'Contar',m:[`${cnt}`]}],['Traça mentalmente uma linha horizontal no valor pedido.'],s=>`Em ${s} períodos o valor foi superior a ${th}.`,{kind:'count',th})}
function qClasses(level){
  if(level<3){const amp=pick([2,5,10]),k=ri(3,6),lo=pick([0,10,20]),hi=lo+amp*k,ask=ri(0,1);
    if(level===1||ask===0)return numQ({level,training:'data',family:'classes',familyLabel:'Classes de igual amplitude',prompt:`Os dados contínuos variam entre ${lo} e ${hi}. Vão ser agrupados em ${k} classes de igual amplitude. Qual é a amplitude de cada classe?`,expected:amp,unit:'',wrongs:[hi-lo,k,amp+1,amp*2,Math.max(1,amp-1)],step:1,
      steps:[{t:'Calcular a amplitude total dos dados',m:[`${hi}-${lo}=${hi-lo}`]},{t:'Dividir pelo número de classes',m:[`\\frac{${hi-lo}}{${k}}=${amp}`]}],helps:['Amplitude da classe = (máximo − mínimo) ÷ número de classes.'],tfMake:s=>`A amplitude de cada classe é ${s}.`,meta:{kind:'amp',lo,hi,k,amp}});
    return numQ({level,training:'data',family:'classes',familyLabel:'Classes de igual amplitude',prompt:`Os dados variam entre ${lo} e ${hi} e vão ser agrupados em classes de amplitude ${amp}. Quantas classes são necessárias?`,expected:k,unit:'',wrongs:[hi-lo,k+1,k-1,amp,k+2],step:1,
      steps:[{t:'Calcular a amplitude total dos dados',m:[`${hi}-${lo}=${hi-lo}`]},{t:'Dividir pela amplitude da classe',m:[`\\frac{${hi-lo}}{${amp}}=${k}`]}],helps:['Número de classes = amplitude total ÷ amplitude da classe.'],tfMake:s=>`São necessárias ${s} classes.`,meta:{kind:'nclass',lo,hi,k,amp}})}
  const amp=pick([5,10]),lo=pick([0,10,20]),k=4,n=20,vals=Array.from({length:n},()=>ri(lo,lo+amp*k-1)),ci=ri(0,k-1),a0=lo+ci*amp,b0=a0+amp,cnt=vals.filter(v=>v>=a0&&v<b0).length;
  return numQ({level,training:'data',family:'classes',familyLabel:'Contar dados numa classe',prompt:`${n} medições foram agrupadas em classes de amplitude ${amp}. Quantos dados pertencem à classe [${a0}, ${b0}[ ?`,statementHtml:dataStmt(vals),expected:cnt,unit:'',wrongs:[cnt+1,cnt-1,cnt+2,vals.filter(v=>v>=a0&&v<=b0).length,n-cnt],step:1,
   steps:[{t:'A classe [a, b[ inclui a e exclui b',m:[`${a0}\\le x<${b0}`]},{t:'Contar os dados que pertencem à classe',m:[`\\text{${vals.filter(v=>v>=a0&&v<b0).map(fmt).join(', ')}}`,`${cnt}\\ \\text{dados}`]}],helps:['Lembra-te: o limite superior da classe não pertence a essa classe.'],tfMake:s=>`A classe [${a0}, ${b0}[ tem ${s} dados.`,meta:{kind:'count-class',a0,b0}})}
function qHist(level){const amp=pick([5,10]),k=level===1?4:5,lo=pick([0,10,20]),edges=Array.from({length:k+1},(_,i)=>lo+i*amp),N=pick([20,25,40,50]);
  let fs;do{fs=Array.from({length:k},()=>ri(1,Math.round(N/2.5)));fs[ri(0,k-1)]+=N-sum(fs)}while(fs.some(f=>f<1)||sum(fs)!==N);
  const fig=histFig(edges,fs,{title:'Distribuição dos dados em classes',xlab:pick(['Tempo (min)','Altura (cm)','Massa (kg)']),showVals:true,step:5}),i=ri(0,k-1),kind=pick(level===1?['cls','total']:level===2?['cls','below','total']:['below','pct','cls']);
  const mk=(prompt,expected,wrongs,steps,helps,tf,meta,unit='')=>numQ({level,training:'data',family:'hist',familyLabel:'Histograma',prompt,figure:fig,expected,unit,wrongs,step:unit==='%'?5:1,max:unit==='%'?100:undefined,steps,helps,tfMake:tf,meta});
  if(kind==='cls')return mk(`Observa o histograma. Quantos dados pertencem à classe [${edges[i]}, ${edges[i+1]}[ ?`,fs[i],[fs[i]+1,fs[i]-1,fs[i]+5,N,fs[(i+1)%k]],[{t:'Ler a altura da barra da classe',m:[`f=${fs[i]}`]}],['A altura de cada barra é a frequência absoluta da classe.'],s=>`A classe [${edges[i]}, ${edges[i+1]}[ tem ${s} dados.`,{kind:'cls',lo:edges[i]});
  if(kind==='total')return mk('Observa o histograma. Quantos dados foram recolhidos ao todo?',N,[N+5,N-5,Math.max(...fs),N+1],[{t:'Ler a altura de cada barra',m:[fs.join(',\\ ')]},{t:'Somar as frequências',m:[`${fs.join('+')}=${N}`]}],['Soma as frequências de todas as classes.'],s=>`Foram recolhidos ${s} dados.`,{kind:'total'});
  const j=ri(1,k-1),below=sum(fs.slice(0,j));
  if(kind==='below')return mk(`Observa o histograma. Quantos dados são inferiores a ${edges[j]}?`,below,[below+fs[j],below-fs[0],N-below,below+1,below-1],[{t:`Somar as classes anteriores a ${edges[j]}`,m:[`${fs.slice(0,j).join('+')}=${below}`]}],['Soma as frequências das classes à esquerda do valor pedido.'],s=>`Há ${s} dados inferiores a ${edges[j]}.`,{kind:'below',x:edges[j]});
  const pct=fs[i]/N*100;return mk(`Observa o histograma. Que percentagem dos dados pertence à classe [${edges[i]}, ${edges[i+1]}[ ?`,pct,[fs[i],pct+5,pct-5,pct+10,100-pct],[{t:'Calcular o total de dados',m:[`${fs.join('+')}=${N}`]},{t:'Dividir a frequência da classe pelo total',m:[`\\frac{${fs[i]}}{${N}}\\times100=${fmtTex(pct)}\\%`]}],['Percentagem = frequência da classe ÷ total × 100.'],s=>`A classe tem ${s} dos dados.`,{kind:'pct',lo:edges[i],N},'%')}
const VARS=[['a cor dos olhos','nom'],['o clube preferido','nom'],['a nacionalidade','nom'],['o desporto praticado','nom'],['o nível de satisfação (Nada, Pouco, Muito)','ord'],['a classificação (Insuficiente, Suficiente, Bom, Muito Bom)','ord'],['o tamanho de uma t-shirt (S, M, L, XL)','ord'],['o número de irmãos','dis'],['o número de golos por jogo','dis'],['o número de livros lidos num mês','dis'],['o número de alunos de cada turma','dis'],['a altura','con'],['a massa corporal','con'],['o tempo que se demora a chegar à escola','con'],['a temperatura ambiente','con'],['a distância entre a casa e a escola','con']];
const VT={nom:'Qualitativa nominal',ord:'Qualitativa ordinal',dis:'Quantitativa discreta',con:'Quantitativa contínua'};
function qVarType(level){const pool=level===1?VARS.filter(v=>v[1]!=='ord'):VARS,[w,t]=pick(pool);
  const expl={nom:'Os valores são categorias sem ordem natural.',ord:'Os valores são categorias que se podem ordenar.',dis:'Os valores resultam de uma contagem (só valores isolados).',con:'Os valores resultam de uma medição e podem tomar qualquer valor num intervalo.'};
  return choiceQ({level,training:'data',family:'vartype',familyLabel:'Tipos de variáveis',prompt:`Classifica a variável estatística: ${w}.`,answer:`\\text{${VT[t]}}`,answerText:VT[t],steps:[{t:'Qualitativa ou quantitativa?',m:[],text:(t==='nom'||t==='ord')?'A variável não é numérica: é qualitativa.':'A variável é numérica: é quantitativa.'},{t:'Classificação final',m:[],text:VT[t]+'. '+expl[t]}],helps:['Pergunta: os valores são números? Se são, resultam de contagem ou de medição?'],mc:chooseText(VT[t],Object.values(VT).filter(x=>x!==VT[t])),tf:(()=>{const t2=Math.random()<.5?t:pick(Object.keys(VT).filter(x=>x!==t));return{prompt:`A variável “${w}” é ${VT[t2].toLowerCase()}.`,truth:t2===t,explain:null}})(),meta:{kind:'vartype',t}})}

/* ═════════ QUARTIS, DIAGRAMAS E CONCEITOS ═════════ */
function quartSteps(a,which){const Q=quart(a),s=Q.lower.length,n=a.length,S=sorted(a),st=[{t:'Ordenar os dados',m:[texList(S)]},{t:'Mediana (Q₂)',m:[`Q_2=${fmtTex(Q.q2)}`],text:n%2?'n é ímpar: a mediana é o valor central e não entra nas metades.':'n é par: a mediana é a média dos dois valores centrais.'}];
  if(which!=='q3')st.push({t:'Q₁ = mediana da metade inferior',m:[`${texList(Q.lower)}\\ \\Rightarrow\\ Q_1=${fmtTex(Q.q1)}`]});
  if(which!=='q1')st.push({t:'Q₃ = mediana da metade superior',m:[`${texList(Q.upper)}\\ \\Rightarrow\\ Q_3=${fmtTex(Q.q3)}`]});return st}
function qQuart(level){const c=pick(CTX.filter(x=>x.hi-x.lo>=8)),n=level===1?7:level===2?8:pick([9,11,12]),a=dataset(n,c.lo,c.hi,{span:6}),Q=quart(a),w=pick(['q1','q3','q2']),nm={q1:'primeiro quartil (Q₁)',q2:'segundo quartil (Q₂)',q3:'terceiro quartil (Q₃)'}[w],v=Q[w];
  return numQ({level,training:'measures',family:'quart',familyLabel:'Quartis',prompt:c.t(n)+` Determina o ${nm}.`,statementHtml:dataStmt(a),expected:v,unit:c.unit,wrongs:[Q.q1,Q.q2,Q.q3,Q.min,Q.max,v+1,v-1,mean(a)].filter(x=>x!==v),step:.5,steps:quartSteps(a,w),
   helps:['Ordena os dados. Q₂ é a mediana.','Q₁ é a mediana da metade inferior; Q₃ é a mediana da metade superior.'],tfMake:s=>`O ${nm} é ${s}.`,meta:{kind:'quart',w}})}
function qAIQ(level){const c=pick(CTX.filter(x=>x.hi-x.lo>=8)),n=level===1?7:level===2?8:pick([9,10,11,12]),a=dataset(n,c.lo,c.hi,{span:6}),Q=quart(a),v=Q.q3-Q.q1;
  const mk=(vv)=>vv;
  return numQ({level,training:'measures',family:'aiq',familyLabel:'Amplitude interquartil',prompt:c.t(n)+' Calcula a amplitude interquartil.',statementHtml:dataStmt(a),expected:v,unit:c.unit,wrongs:[Q.q3+Q.q1,Q.max-Q.min,Q.q3-Q.q2,Q.q2-Q.q1,v+1,v-1,Q.q3],step:.5,
   steps:quartSteps(a,'all').concat([{t:'Amplitude interquartil = Q₃ − Q₁',m:[`AIQ=${fmtTex(Q.q3)}-${fmtTex(Q.q1)}=${fmtTex(v)}`]}]),helps:['Determina Q₁ e Q₃.','AIQ = Q₃ − Q₁.'],tfMake:s=>`A amplitude interquartil é ${s}.`,meta:{kind:'aiq'}})}
function fiveNum(level){ /* valores de leitura fácil num eixo graduado */
  const unit=pick([['',0,20,2],['min',0,60,5],['cm',150,190,5]]),[u,lo,hi,st]=unit,span=Math.round((hi-lo)/st),g=()=>lo+ri(0,span)*st;
  for(let t=0;t<500;t++){const v=[g(),g(),g(),g(),g()].sort((x,y)=>x-y);if(new Set(v).size===5&&v[0]>=lo&&v[4]<=hi)return{min:v[0],q1:v[1],med:v[2],q3:v[3],max:v[4],u,lo,hi,st}}
  return{min:lo,q1:lo+st,med:lo+2*st,q3:lo+3*st,max:lo+4*st,u,lo,hi,st}}
function qBox(level){const F=fiveNum(level),fig=boxFig([{lab:pick(['Turma A','Dados','Amostra']).replace(/^/,''),min:F.min,q1:F.q1,med:F.med,q3:F.q3,max:F.max}],{lo:F.lo,hi:F.hi,step:F.st*(F.hi-F.lo)/F.st>20*F.st?F.st*2:F.st,unit:F.u,nolab:true});
  const kind=pick(level===1?['med','q1','q3','min','max']:level===2?['aiq','rng','med','q3','q1']:['aiq','rng','half','pct','aiq']),u=F.u;
  const mk=(prompt,expected,wrongs,steps,helps,tf,meta,unit=u)=>numQ({level,training:'measures',family:'box',familyLabel:'Diagrama de extremos e quartis',prompt:'Observa o diagrama de extremos e quartis. '+prompt,figure:fig,expected,unit,wrongs,step:F.st,steps,helps,tfMake:tf,meta:Object.assign({F},meta)});
  const nm={med:'a mediana',q1:'o primeiro quartil (Q₁)',q3:'o terceiro quartil (Q₃)',min:'o mínimo',max:'o máximo'};
  if(nm[kind]){const v=F[kind];return mk(`Qual é ${nm[kind]}?`,v,[F.q1,F.med,F.q3,F.min,F.max,v+F.st,v-F.st].filter(x=>x!==v),[{t:'Identificar no diagrama',m:[],text:{med:'A mediana é o traço dentro da caixa.',q1:'Q₁ é o extremo esquerdo da caixa.',q3:'Q₃ é o extremo direito da caixa.',min:'O mínimo é a extremidade esquerda do bigode.',max:'O máximo é a extremidade direita do bigode.'}[kind]},{t:'Ler o valor no eixo',m:[`${fmtTex(v)}`]}],['Lê o valor no eixo por baixo do ponto pedido.'],s=>`Segundo o diagrama, ${nm[kind]} é ${s}.`,{kind})}
  if(kind==='aiq'){const v=F.q3-F.q1;return mk('Qual é a amplitude interquartil?',v,[F.max-F.min,F.q3-F.med,F.med-F.q1,F.q3+F.q1,v+F.st,v-F.st],[{t:'Ler Q₁ e Q₃',m:[`Q_1=${fmtTex(F.q1)},\\quad Q_3=${fmtTex(F.q3)}`]},{t:'Subtrair',m:[`AIQ=${fmtTex(F.q3)}-${fmtTex(F.q1)}=${fmtTex(v)}`]}],['AIQ = Q₃ − Q₁ (comprimento da caixa).'],s=>`A amplitude interquartil é ${s}.`,{kind})}
  if(kind==='rng'){const v=F.max-F.min;return mk('Qual é a amplitude dos dados?',v,[F.q3-F.q1,F.max,F.max+F.min,v+F.st,v-F.st],[{t:'Ler o máximo e o mínimo',m:[`${fmtTex(F.max)}\\ \\text{e}\\ ${fmtTex(F.min)}`]},{t:'Subtrair',m:[`${fmtTex(F.max)}-${fmtTex(F.min)}=${fmtTex(v)}`]}],['Amplitude = máximo − mínimo (comprimento total do diagrama).'],s=>`A amplitude dos dados é ${s}.`,{kind})}
  if(kind==='half'){const N=pick([20,40,60]);return mk(`O conjunto tem ${N} dados. Quantos são, no máximo, iguais à mediana (${fmt(F.med)})? Responde com o número aproximado de dados menores ou iguais à mediana.`,N/2,[N/4,N*3/4,N,N/2+1],[{t:'A mediana divide os dados ao meio',m:[`\\frac{${N}}{2}=${N/2}`]}],['Metade dos dados é menor ou igual à mediana.'],s=>`Cerca de ${s} dados são menores ou iguais à mediana.`,{kind,N},'')}
  const N=pick([20,40,60,80]);return mk(`O conjunto tem ${N} dados. Quantos, aproximadamente, estão entre Q₁ e Q₃?`,N/2,[N/4,N*3/4,N,N/2+2],[{t:'Entre Q₁ e Q₃ está metade dos dados (50 %)',m:[`50\\%\\times ${N}=${N/2}`]}],['Cada quarto dos dados fica entre dois quartis consecutivos; entre Q₁ e Q₃ há dois quartos.'],s=>`Aproximadamente ${s} dados estão entre Q₁ e Q₃.`,{kind,N},'')}
function qBoxCmp(level){let A,B;for(let t=0;t<200;t++){A=fiveNum(level);B=fiveNum(level);if(A.u!==B.u){B=Object.assign({},A);}
  const sh=x=>Object.assign({},x);if(A.u===B.u&&A.q3-A.q1!==B.q3-B.q1&&A.med!==B.med&&A.max-A.min!==B.max-B.min)break}
  const aiq=x=>x.q3-x.q1,rng=x=>x.max-x.min,kinds=[['med','mediana',x=>x.med],['aiq','amplitude interquartil',aiq],['rng','amplitude',rng]],[k,nm,fn]=pick(kinds),ans=fn(A)>fn(B)?'Turma A':'Turma B';
  const fig=boxFig([{lab:'Turma A',min:A.min,q1:A.q1,med:A.med,q3:A.q3,max:A.max},{lab:'Turma B',min:B.min,q1:B.q1,med:B.med,q3:B.q3,max:B.max}],{lo:A.lo,hi:A.hi,step:A.st*((A.hi-A.lo)/A.st>20?2:1),unit:A.u});
  const other=ans==='Turma A'?'Turma B':'Turma A';
  return choiceQ({level,training:'measures',family:'boxcmp',familyLabel:'Comparar diagramas',prompt:`Os diagramas mostram as notas de duas turmas. Qual das turmas tem maior ${nm}?`,figure:fig,answer:`\\text{${ans}}`,answerText:ans,
   steps:[{t:'Ler os valores relevantes em cada diagrama',m:[k==='med'?`\\text{Mediana A}=${fmtTex(A.med)},\\ \\text{Mediana B}=${fmtTex(B.med)}`:k==='aiq'?`AIQ_A=${fmtTex(aiq(A))},\\ AIQ_B=${fmtTex(aiq(B))}`:`\\text{Amplitude A}=${fmtTex(rng(A))},\\ \\text{Amplitude B}=${fmtTex(rng(B))}`]},{t:'Comparar',m:[],text:`A ${ans} tem maior ${nm}.`}],
   helps:[k==='med'?'A mediana é o traço dentro da caixa.':k==='aiq'?'A AIQ é o comprimento da caixa.':'A amplitude é o comprimento total (de bigode a bigode).'],mc:{options:['Turma A','Turma B','São iguais','Não é possível saber'],correct:ans==='Turma A'?0:1,short:true},tf:{prompt:`A ${ans} tem maior ${nm}.`,truth:true,explain:null},meta:{kind:'boxcmp',k,A:{min:A.min,q1:A.q1,med:A.med,q3:A.q3,max:A.max},B:{min:B.min,q1:B.q1,med:B.med,q3:B.q3,max:B.max}}})}
function qOutlier(level){const c=pick(CTX.filter(x=>x.hi-x.lo>=8)),n=level===1?5:7,a=dataset(n,c.lo,c.hi,{span:4}),mx=Math.max(...a),which=pick(['mean','median']);
  let X=mx+ri(3,6)*Math.round((c.hi-c.lo)/3);if(which==='mean'){let t=0;while((sum(a)+X)%(n+1)!==0&&t++<200)X++}
  const b=a.concat([X]),nm=which==='mean'?mean(b):median(b),old=which==='mean'?mean(a):median(a);
  return numQ({level,training:'concepts',family:'outlier',familyLabel:'Valores atípicos',prompt:c.t(n)+` Acrescenta-se o valor ${fmt(X)} aos dados. Qual é ${which==='mean'?'a nova média':'a nova mediana'}?`,statementHtml:dataStmt(a),expected:nm,unit:c.unit,wrongs:[old,which==='mean'?median(b):mean(b),nm+1,nm-1,X],step:.5,
   steps:which==='mean'?[{t:'Somar os dados todos (incluindo o novo)',m:[`${sum(a)}+${fmtTex(X)}=${sum(b)}`]},{t:`Dividir por ${n+1}`,m:[`\\frac{${sum(b)}}{${n+1}}=${fmtTex(nm)}`]},{t:'Comparar com a média inicial',m:[`\\bar x_{\\text{inicial}}=${fmtTex(old)}`],text:'Um valor extremo altera muito a média.'}]:[{t:'Ordenar os novos dados',m:[texList(sorted(b))]},{t:'A mediana dos novos dados (n par)',m:[`\\frac{${fmtTex(sorted(b)[n/2-.5+0])}+${fmtTex(sorted(b)[n/2+.5])}}{2}=${fmtTex(nm)}`].slice(0,n%2?1:0).concat(n%2?[]:[`${fmtTex(nm)}`])},{t:'Comparar com a mediana inicial',m:[`\\text{Mediana inicial}=${fmtTex(old)}`],text:'A mediana quase não é afetada por um valor extremo.'}],
   helps:['Acrescenta o novo valor à lista antes de calcular.',which==='mean'?'Soma tudo e divide por n+1.':'Ordena a nova lista.'],tfMake:s=>`${which==='mean'?'A nova média':'A nova mediana'} é ${s}.`,meta:{kind:'outlier',which,X}})}
function qMeanMiss(level){const n=level===1?4:level===2?5:6,m=ri(10,16),a=Array.from({length:n-1},()=>ri(m-4,m+4)),x=m*n-sum(a);if(x<0||x>20)return qMeanMiss(level);
  return numQ({level,training:'concepts',family:'meanmiss',familyLabel:'Valor em falta',prompt:`A Inês fez ${n} testes e a média das notas foi ${m}. As notas de ${n-1} testes foram as indicadas. Qual foi a nota do outro teste?`,statementHtml:dataStmt(a),expected:x,unit:'',wrongs:[m,x+1,x-1,m*n,sum(a)/(n-1)],step:1,
   steps:[{t:'Soma de todas as notas',m:[`${m}\\times${n}=${m*n}`]},{t:'Soma das notas conhecidas',m:[`${a.map(fmtTex).join('+')}=${sum(a)}`]},{t:'Valor em falta',m:[`${m*n}-${sum(a)}=${x}`]}],helps:['Soma total = média × número de valores.'],tfMake:s=>`A nota em falta é ${s}.`,meta:{kind:'meanmiss',n,m}})}
const POP=[
 {mk:(N,n)=>`Para estudar os hábitos de leitura dos alunos de uma escola com ${N} alunos, inquiriram-se ${n} alunos escolhidos ao acaso.`,pop:N=>`Os ${N} alunos da escola`,smp:(N,n)=>`Os ${n} alunos inquiridos`},
 {mk:(N,n)=>`Uma câmara municipal quer saber a opinião dos ${N} moradores de um bairro sobre um novo jardim. Foram ouvidos ${n} moradores.`,pop:N=>`Os ${N} moradores do bairro`,smp:(N,n)=>`Os ${n} moradores ouvidos`},
 {mk:(N,n)=>`Num lote de ${N} lâmpadas, testaram-se ${n} para saber quanto tempo duram.`,pop:N=>`As ${N} lâmpadas do lote`,smp:(N,n)=>`As ${n} lâmpadas testadas`},
 {mk:(N,n)=>`Para estimar a altura dos ${N} jogadores de um torneio, mediram-se ${n} jogadores.`,pop:N=>`Os ${N} jogadores do torneio`,smp:(N,n)=>`Os ${n} jogadores medidos`}];
function qPopAmostra(level){const N=pick([240,300,450,600,800,1200]),n=pick([30,40,50,60,80]),S=pick(POP),kind=level===1?pick(['pop','smp']):pick(['pop','smp','dim','prim']),text=S.mk(N,n);
  if(kind==='pop'||kind==='smp'){const ok=kind==='pop'?S.pop(N):S.smp(N,n),wr=[kind==='pop'?S.smp(N,n):S.pop(N),`Os ${Math.round(N/2)} elementos mais pequenos`,`Um único elemento escolhido`];
    return choiceQ({level,training:'concepts',family:'popamostra',familyLabel:'População e amostra',prompt:text+(kind==='pop'?' Qual é a população?':' Qual é a amostra?'),answer:`\\text{${ok}}`,answerText:ok,steps:[{t:kind==='pop'?'População':'Amostra',m:[],text:kind==='pop'?'A população é o conjunto de todos os elementos que se quer estudar.':'A amostra é o subconjunto da população que foi efetivamente observado.'}],helps:['População: todos. Amostra: os que foram observados.'],mc:chooseText(ok,wr),tf:null,meta:{kind}})}
  if(kind==='dim')return numQ({level,training:'concepts',family:'popamostra',familyLabel:'População e amostra',prompt:text+' Qual é a dimensão da amostra?',expected:n,unit:'',wrongs:[N,N-n,n+10,n-10,N/n],step:10,steps:[{t:'A dimensão da amostra é o número de elementos observados',m:[`n=${n}`]}],helps:['Conta apenas os elementos observados.'],tfMake:s=>`A dimensão da amostra é ${s}.`,meta:{kind:'dim'}});
  const prim=Math.random()<.5,ex=prim?['Os alunos preencheram um questionário feito pelo professor para recolher dados.','Fonte primária']:['O professor usou dados estatísticos já publicados pelo Instituto Nacional de Estatística.','Fonte secundária'];
  return choiceQ({level,training:'concepts',family:'popamostra',familyLabel:'Fontes de dados',prompt:ex[0]+' Que tipo de fonte de dados foi usada?',answer:`\\text{${ex[1]}}`,answerText:ex[1],steps:[{t:'Fonte primária ou secundária?',m:[],text:'Fonte primária: os dados são recolhidos por quem faz o estudo. Fonte secundária: os dados já foram recolhidos por outros.'}],helps:['Quem recolheu os dados: tu ou outra pessoa?'],mc:chooseText(ex[1],['Fonte primária','Fonte secundária'].filter(x=>x!==ex[1]).concat(['Amostra aleatória','População']),4),tf:null,meta:{kind:'fonte'}})}
const CRIT=[
 {y:[7,8,9],q:'Um gráfico de barras tem o eixo vertical a começar em 50 em vez de 0, o que faz diferenças pequenas parecerem enormes. Qual é o problema?',a:'A escala truncada exagera as diferenças',w:['Os dados estão errados','O gráfico devia ser circular','Faltam as cores']},
 {y:[7,8,9],q:'Que tipo de gráfico é mais adequado para mostrar a evolução da temperatura ao longo dos meses de um ano?',a:'Gráfico de linhas',w:['Gráfico circular','Pictograma','Diagrama de caule-e-folhas']},
 {y:[7,8,9],q:'Que tipo de gráfico é mais adequado para comparar o número de alunos que preferem cada desporto?',a:'Gráfico de barras',w:['Gráfico de linhas','Histograma','Diagrama de extremos e quartis']},
 {y:[7,8,9],q:'Num gráfico, o título não indica o que está a ser medido e os eixos não têm legendas. Qual é a consequência?',a:'Não é possível interpretar corretamente os dados',w:['O gráfico fica mais rigoroso','Os valores ficam mais pequenos','A média muda']},
 {y:[8,9],q:'Que representação resume cinco valores (mínimo, Q₁, mediana, Q₃ e máximo) de um conjunto de dados?',a:'Diagrama de extremos e quartis',w:['Gráfico de barras','Gráfico de linhas','Pictograma']},
 {y:[9],q:'Que representação é a mais adequada para dados contínuos agrupados em classes?',a:'Histograma',w:['Gráfico de barras com espaços','Gráfico de linhas','Diagrama de Venn']},
 {y:[8,9],q:'Dois diagramas de extremos e quartis paralelos mostram que a caixa da turma B é mais comprida do que a da turma A. O que indica?',a:'Maior amplitude interquartil na turma B',w:['Maior mediana na turma B','Mais alunos na turma B','Média mais alta na turma B']},
 {y:[7,8,9],q:'Um jornal conclui que “os jovens preferem futebol” ouvindo apenas 5 amigos do repórter. Que crítica se pode fazer?',a:'A amostra é pequena e pouco representativa',w:['A população é demasiado pequena','A amostra é demasiado grande','Os dados são qualitativos']}];
function qCritGraf(level){const it=pick(CRIT.filter(c=>c.y.includes(CURYEAR)));return choiceQ({level,training:'concepts',family:'critgraf',familyLabel:'Análise crítica de gráficos',prompt:it.q,answer:`\\text{${it.a}}`,answerText:it.a,steps:[{t:'Resposta',m:[],text:it.a+'.'}],helps:['Pensa no tipo de dados e no que o gráfico pretende mostrar.'],mc:chooseText(it.a,it.w),tf:null,meta:{kind:'crit'}})}
const TFB=[
 [[7,8,9],'A média é sempre um dos valores do conjunto de dados.',false,'Por exemplo, a média de 2 e 3 é 2,5, que não pertence ao conjunto.'],
 [[7,8,9],'A mediana de um conjunto com número par de dados é a média dos dois valores centrais.',true,'É assim que se define a mediana quando n é par.'],
 [[7,8,9],'Um valor atípico muito grande altera a média mas pouco altera a mediana.',true,'A média usa todos os valores; a mediana depende apenas da posição central.'],
 [[7,8,9],'A amplitude de um conjunto de dados é a diferença entre o máximo e o mínimo.',true,'Amplitude = máximo − mínimo.'],
 [[7,8,9],'A moda é o valor que ocorre mais vezes, pode existir mais do que uma.',true,'Um conjunto pode ser bimodal.'],
 [[7,8,9],'A altura de uma pessoa é uma variável quantitativa discreta.',false,'A altura resulta de uma medição: é contínua.'],
 [[7,8,9],'A cor dos olhos é uma variável qualitativa.',true,'Os valores são categorias.'],
 [[8,9],'Entre Q₁ e Q₃ está, aproximadamente, 50 % dos dados.',true,'Cada quarto dos dados fica entre quartis consecutivos.'],
 [[8,9],'O segundo quartil coincide com a média.',false,'Q₂ coincide com a mediana, não com a média.'],
 [[8,9],'A amplitude interquartil é Q₃ + Q₁.',false,'AIQ = Q₃ − Q₁.'],
 [[8,9],'Num diagrama de extremos e quartis, a caixa vai de Q₁ a Q₃.',true,'A caixa tem comprimento igual à amplitude interquartil.'],
 [[7,8,9],'A probabilidade de um acontecimento pode ser igual a 1,2.',false,'Uma probabilidade está sempre entre 0 e 1.'],
 [[7,8,9],'A probabilidade de um acontecimento impossível é 0.',true,'Nunca ocorre.'],
 [[7,8,9],'A soma das probabilidades de todos os resultados possíveis é 1.',true,'Algum resultado tem de ocorrer: probabilidade total 1 (100 %).'],
 [[8,9],'A probabilidade frequencista de um acontecimento é a frequência relativa observada em muitas repetições da experiência.',true,'Com muitas repetições, a frequência relativa aproxima-se da probabilidade.'],
 [[8,9],'Se P(A) = 0,3, então P(contrário de A) = 0,7.',true,'P(não A) = 1 − P(A).'],
 [[9],'Se A e B são acontecimentos disjuntos, então P(A ∪ B) = P(A) + P(B).',true,'Sem interseção, as probabilidades somam-se.'],
 [[9],'Se A e B têm elementos comuns, P(A ∪ B) = P(A) + P(B).',false,'É preciso subtrair P(A ∩ B).'],
 [[9],'Na regra de Laplace, os casos possíveis têm de ser equiprováveis.',true,'A regra só se aplica se todos os resultados tiverem a mesma probabilidade.']];
function qTF(level){const [,s,t,e]=pick(TFB.filter(x=>x[0].includes(CURYEAR)));return choiceQ({level,training:'concepts',family:'tf',familyLabel:'Verdadeiro ou falso',prompt:'Indica se a afirmação é verdadeira ou falsa.',statementHtml:s,answer:t?'\\text{Verdadeira}':'\\text{Falsa}',answerText:t?'Verdadeira':'Falsa',steps:[{t:t?'Afirmação verdadeira':'Afirmação falsa',m:[],text:e}],helps:['Recorda as definições.'],mc:{options:['Verdadeira','Falsa'],correct:t?0:1,short:true},tf:{prompt:'A afirmação seguinte é verdadeira.',truth:t,explain:e,static:true,statement:s},meta:{kind:'tf'}})}
function qError(level){
  const kinds=['mean','median','range','mode'].concat(CURYEAR>=8?['aiq']:[]).concat(['prob']);const kind=pick(kinds);let stmt,diag,wr,steps,meta={kind:'err-'+kind};
  if(kind==='mean'){const a=dataset(5,4,18,{meanInt:1}),s=sum(a),m=s/5;stmt=`\\text{Dados: }${texList(a)}\\qquad \\bar{x}=\\frac{${s}}{${a.length+1}}`;diag=`A soma ${s} deve ser dividida por n = ${a.length} (número de dados), e não por ${a.length+1}: a média é ${fmt(m)}.`;wr=['A soma devia ser dividida por 2.','Devia calcular-se a mediana em vez da média.','Não há erro.'];steps=[{t:'Dividir pelo número de dados',m:[`\\bar x=\\frac{${s}}{${a.length}}=${fmtTex(m)}`]}];meta.data=a}
  else if(kind==='median'){const a=dataset(7,5,19,{distinct:1}),s=sorted(a);stmt=`\\text{Dados: }${texList(a)}\\qquad \\text{Mediana}=${fmtTex(a[3])}`;diag=`Antes de escolher o valor central é preciso ordenar os dados. Ordenados: ${list(s)}; a mediana é ${fmt(s[3])}.`;wr=['A mediana é a média dos dados.','A mediana é o valor que mais se repete.','Não há erro.'];steps=[{t:'Ordenar e escolher o valor central',m:[texList(s),`\\text{Mediana}=${fmtTex(s[3])}`]}];if(s[3]===a[3])return qError(level);meta.data=a}
  else if(kind==='range'){const a=dataset(6,3,19,{span:6});stmt=`\\text{Dados: }${texList(a)}\\qquad \\text{Amplitude}=${fmtTex(Math.max(...a))}+${fmtTex(Math.min(...a))}=${fmtTex(Math.max(...a)+Math.min(...a))}`;diag=`A amplitude é a diferença: ${fmt(Math.max(...a))} − ${fmt(Math.min(...a))} = ${fmt(Math.max(...a)-Math.min(...a))}.`;wr=['A amplitude é o valor central.','A amplitude é a soma de todos os dados.','Não há erro.'];steps=[{t:'Amplitude = máximo − mínimo',m:[`${fmtTex(Math.max(...a))}-${fmtTex(Math.min(...a))}=${fmtTex(Math.max(...a)-Math.min(...a))}`]}];meta.data=a}
  else if(kind==='mode'){const a=dataset(9,2,9,{uniqueMode:1}),mo=modeOf(a)[0],c=a.filter(x=>x===mo).length;stmt=`\\text{Dados: }${texList(a)}\\qquad \\text{Moda}=${c}`;diag=`A moda é o valor mais frequente (${fmt(mo)}), e não o número de vezes que aparece (${c}).`;wr=['A moda é a média dos dados.','A moda é o valor do meio.','Não há erro.'];steps=[{t:'A moda é o valor, não a frequência',m:[`\\text{Moda}=${fmtTex(mo)}`]}];meta.data=a}
  else if(kind==='aiq'){const a=dataset(8,4,20,{span:7}),Q=quart(a);stmt=`\\text{Dados: }${texList(a)}\\qquad Q_1=${fmtTex(Q.q1)},\\ Q_3=${fmtTex(Q.q3)},\\ AIQ=${fmtTex(Q.q3)}+${fmtTex(Q.q1)}=${fmtTex(Q.q3+Q.q1)}`;diag=`A amplitude interquartil é Q₃ − Q₁ = ${fmt(Q.q3)} − ${fmt(Q.q1)} = ${fmt(Q.q3-Q.q1)}.`;wr=['A AIQ é Q₂ − Q₁.','A AIQ é o máximo menos o mínimo.','Não há erro.'];steps=[{t:'AIQ = Q₃ − Q₁',m:[`${fmtTex(Q.q3)}-${fmtTex(Q.q1)}=${fmtTex(Q.q3-Q.q1)}`]}];meta.data=a}
  else{const k2=ri(1,4),n=ri(k2+3,k2+8);stmt=`\\text{Urna com ${n} bolas, ${k2} são vermelhas.}\\ P(\\text{vermelha})=\\frac{${k2}}{${n-k2}}`;diag=`Nos casos possíveis contam-se todas as ${n} bolas: P = ${k2}/${n}.`;wr=['Devia dividir os casos possíveis pelos favoráveis.','Devia somar os casos favoráveis e os possíveis.','Não há erro.'];steps=[{t:'Casos possíveis = todas as bolas',m:[`P=\\frac{${k2}}{${n}}`]}];meta.k=k2;meta.n=n}
  const opts=shuffle([[diag,true],...wr.map(w=>[w,false])]);
  return choiceQ({level,training:'concepts',family:'errors',familyLabel:'Análise de erros',prompt:'Um aluno resolveu assim. Identifica o erro cometido.',statementTex:stmt,answer:diag,answerText:diag,steps,helps:['Repete o cálculo com cuidado e compara com o do aluno.'],mc:{options:opts.map(o=>o[0]),correct:opts.findIndex(o=>o[1]),text:true},tf:null,meta})}

/* ═════════ PROBABILIDADES ═════════ */
let CURYEAR=8;
const isPrime=x=>x>1&&Array.from({length:x-2},(_,i)=>i+2).every(d=>x%d);
function eventPool(N,lvl){const k=ri(1,N-2),m=pick([2,3,4,5].filter(x=>x<N)),d=pick([6,8,10,12,20].filter(x=>x<=N)||[N]);
  const ev=[['sair um número par',x=>x%2===0,'x%2===0'],['sair um número ímpar',x=>x%2===1,'x%2===1'],[`sair um número maior do que ${k}`,x=>x>k,`x>${k}`],[`sair um número menor ou igual a ${k}`,x=>x<=k,`x<=${k}`]];
  if(lvl>=2)ev.push([`sair um múltiplo de ${m}`,x=>x%m===0,`x%${m}===0`],[`sair um divisor de ${d}`,x=>d%x===0,`${d}%x===0`]);
  if(lvl>=3&&N>=10)ev.push(['sair um número primo',isPrime,'isPrime(x)'],[`sair um número maior do que ${k} e menor do que ${Math.min(N,k+ri(3,5))}`,null,null]);
  return ev.filter(e=>e[1]).map(e=>{const n=Array.from({length:N},(_,i)=>i+1).filter(e[1]).length;return{txt:e[0],fn:e[1],src:e[2],fav:n}}).filter(e=>e.fav>0&&e.fav<N)}
function expText(N){return N===6?'Lança-se um dado equilibrado, com as faces numeradas de 1 a 6.':pick([`Faz-se rodar uma roleta com ${N} setores iguais, numerados de 1 a ${N}.`,`Retira-se, ao acaso, um cartão de uma caixa com ${N} cartões numerados de 1 a ${N}.`])}
function qPdie(level){const N=level===1?6:level===2?pick([8,10,12]):pick([12,20,20]),ev=pick(eventPool(N,level)),all=Array.from({length:N},(_,i)=>i+1),fav=all.filter(ev.fn);
  const steps=[{t:'Casos possíveis',m:[`\\{${all.join(',')}\\}\\ \\Rightarrow\\ ${N}\\ \\text{casos}`]},{t:'Casos favoráveis',m:[`\\{${fav.join(',')}\\}\\ \\Rightarrow\\ ${fav.length}\\ \\text{casos}`]}];
  if(CURYEAR===7)steps.push({t:'Soma das probabilidades dos resultados',m:[`P=${fav.map(()=>`\\frac{1}{${N}}`).join('+')}=\\frac{${fav.length}}{${N}}`],text:'Cada resultado tem probabilidade 1/'+N+'; a probabilidade do acontecimento é a soma das probabilidades dos resultados que o compõem.'});
  return probQ({level,family:'pdie',familyLabel:'Probabilidade (casos favoráveis)',prompt:`${expText(N)} Qual é a probabilidade de ${ev.txt}?`,fav:fav.length,tot:N,steps,tfText:`A probabilidade de ${ev.txt}`,meta:{kind:'die',N,pred:ev.src}})}
const PM_OUT=[[1,2,3,4],[1,2,3,4,5],[1,2,3,4,5,6]];
function pmodelTable(level){const k=level===1?4:level===2?5:6,xs=Array.from({length:k},(_,i)=>i+1);let h;do{h=xs.map(()=>ri(1,Math.round(60/k)));const s=sum(h);h=h.map(x=>Math.max(1,Math.round(x*100/s)));h[ri(0,k-1)]+=100-sum(h)}while(sum(h)!==100||h.some(x=>x<3));return{xs,h}}
const hundred=v=>`${fmtTex(v/100)}`;
function qPmodel(level){const {xs,h}=pmodelTable(level),k=xs.length,evs=[['sair um número par',x=>x%2===0],['sair um número ímpar',x=>x%2===1],[`sair um número maior do que ${xs[1]}`,x=>x>xs[1]],[`sair um número menor ou igual a ${xs[k-2]}`,x=>x<=xs[k-2]]],ev=pick(evs),idx=xs.filter(ev[1]),pr=idx.map(x=>h[x-1]),S=sum(pr),pc=level===3&&Math.random()<.5;
  const fn=pc?100-S:S,text=pc?`Qual é a probabilidade de NÃO ${ev[0].replace('sair um','sair um').replace(/^sair/,'sair')}?`.replace('NÃO sair','não sair'):`Qual é a probabilidade de ${ev[0]}?`;
  const st=pc?[{t:'Probabilidade do acontecimento',m:[`P=${pr.map(v=>hundred(v)).join('+')}=${hundred(S)}`]},{t:'Probabilidade do acontecimento contrário',m:[`1-${hundred(S)}=${hundred(fn)}`]}]:[{t:'Somar as probabilidades dos resultados favoráveis',m:[`P=${pr.map(v=>hundred(v)).join('+')}=${hundred(S)}`]}];
  return numQ({level,training:'prob',family:'pmodel',familyLabel:'Modelo de probabilidade',prompt:`Uma roleta tem o seguinte modelo de probabilidade. ${text} Responde com um número decimal.`,statementTex:`\\begin{array}{c|${'c'.repeat(k)}}x&${xs.join('&')}\\\\\\hline P(x)&${h.map(hundred).join('&')}\\end{array}`,expected:fn/100,unit:'',wrongs:[S/100,(100-fn)/100,Math.max(...pr)/100,pr.length/k,(fn+10)/100,(fn-10)/100].filter(x=>x<=1),step:.05,max:1,steps:st,helps:['A probabilidade de um acontecimento é a soma das probabilidades dos resultados que o compõem.'],tfMake:s=>`A probabilidade pedida é ${s}.`,meta:{kind:'pmodel',h,xs,fn}})}
function qPmiss(level){const {xs,h}=pmodelTable(level),k=xs.length,i=ri(0,k-1),miss=h[i];
  return numQ({level,training:'prob',family:'pmiss',familyLabel:'Probabilidade em falta',prompt:'A tabela mostra o modelo de probabilidade de uma experiência aleatória. Qual é o valor de p? Responde com um número decimal.',statementTex:`\\begin{array}{c|${'c'.repeat(k)}}x&${xs.join('&')}\\\\\\hline P(x)&${h.map((v,j)=>j===i?'p':hundred(v)).join('&')}\\end{array}`,expected:miss/100,unit:'',wrongs:[(100-miss)/100,(miss+10)/100,(miss-10)/100,sum(h.filter((_,j)=>j!==i))/100].filter(x=>x<=1),step:.05,max:1,
   steps:[{t:'A soma das probabilidades de todos os resultados é 1',m:[`${h.map((v,j)=>j===i?'p':hundred(v)).join('+')}=1`]},{t:'Resolver em ordem a p',m:[`p=1-(${h.filter((_,j)=>j!==i).map(hundred).join('+')})=${hundred(miss)}`]}],helps:['Soma as probabilidades conhecidas e subtrai a 1.'],tfMake:s=>`O valor de p é ${s}.`,meta:{kind:'pmiss',h,i}})}
const COLS=['vermelhas','azuis','verdes','amarelas'],SING={vermelhas:'vermelha',azuis:'azul',verdes:'verde',amarelas:'amarela'};
function qPurn(level){const N=pick([10,20,25,50]),k=level===1?2:3;let c;do{c=Array.from({length:k},()=>ri(1,Math.round(N/2)));c[k-1]=N-sum(c.slice(0,k-1))}while(c[k-1]<1||c.some((x,i,a)=>a.indexOf(x)!==i));
  const i=ri(0,k-1),names=COLS.slice(0,k),kind=level===1?'one':pick(level===2?['one','not','two']:['not','two','pct']);
  const tot=`Uma caixa tem ${N} bolas, indistinguíveis ao tato: ${names.map((n,j)=>`${c[j]} ${n}`).join(', ')}. Tira-se uma bola ao acaso.`;let fav,txtE,st;
  if(kind==='one'||kind==='pct'){fav=c[i];txtE=`a bola ser ${SING[names[i]]}`;st=[{t:'Casos favoráveis e possíveis',m:[`${c[i]}\\ \\text{e}\\ ${N}`]}]}
  else if(kind==='not'){fav=N-c[i];txtE=`a bola não ser ${SING[names[i]]}`;st=[{t:'Casos favoráveis (todas exceto as '+names[i]+')',m:[`${N}-${c[i]}=${fav}`]}]}
  else{let j;do j=ri(0,k-1);while(j===i);fav=c[i]+c[j];txtE=`a bola ser ${SING[names[i]]} ou ${SING[names[j]]}`;st=[{t:'Casos favoráveis',m:[`${c[i]}+${c[j]}=${fav}`]}]}
  if(kind==='pct'){const p=fav/N*100;return numQ({level,training:'prob',family:'purn',familyLabel:'Urna com bolas',prompt:`${tot} Qual é a probabilidade, em percentagem, de ${txtE}?`,expected:p,unit:'%',wrongs:[fav,100-p,p+5,p-5,p+10],step:5,max:100,steps:st.concat([{t:'Calcular a probabilidade em percentagem',m:[`\\frac{${fav}}{${N}}\\times100=${fmtTex(p)}\\%`]}]),helps:['P = casos favoráveis ÷ casos possíveis; multiplica por 100.'],tfMake:s=>`A probabilidade de ${txtE} é ${s}.`,meta:{kind:'urn',fav,tot:N,c}})}
  return probQ({level,family:'purn',familyLabel:'Urna com bolas',prompt:`${tot} Qual é a probabilidade de ${txtE}?`,fav,tot:N,steps:st,tfText:`A probabilidade de ${txtE}`,meta:{kind:'urn',c}})}
function qPcompl(level){const kind=level===3?pick(['pct','cases']):pick(['dec','pct']);
  if(kind==='cases'){const N=pick([20,25,40,50]),u=ri(3,N-3);return numQ({level,training:'prob',family:'pcompl',familyLabel:'Acontecimento contrário',prompt:`Numa tômbola com ${N} rifas, ${u} não têm prémio. Qual é a probabilidade de uma rifa tirada ao acaso ter prémio? Responde com um número decimal.`,expected:(N-u)/N,unit:'',wrongs:[u/N,(N-u)/u,1-(N-u)/N+.1,(N-u+1)/N].filter(x=>x<=1),step:.05,max:1,steps:[{t:'Rifas com prémio',m:[`${N}-${u}=${N-u}`]},{t:'Probabilidade',m:[`P=\\frac{${N-u}}{${N}}=${fmtTex((N-u)/N)}`]}],helps:['Casos favoráveis = rifas com prémio.'],tfMake:s=>`A probabilidade pedida é ${s}.`,meta:{kind:'pcompl-cases',N,u}})}
  if(kind==='dec'){const p=ri(1,19)*5/100;return numQ({level,training:'prob',family:'pcompl',familyLabel:'Acontecimento contrário',prompt:`A probabilidade de um acontecimento A é ${fmt(p)}. Qual é a probabilidade do acontecimento contrário de A? Responde com um número decimal.`,expected:Math.round((1-p)*100)/100,unit:'',wrongs:[p,p+.1,1+p,Math.max(0,p-.1)].filter(x=>x<=1),step:.05,max:1,steps:[{t:'P(contrário) = 1 − P(A)',m:[`1-${fmtTex(p)}=${fmtTex(Math.round((1-p)*100)/100)}`]}],helps:['A soma das probabilidades de A e do seu contrário é 1.'],tfMake:s=>`A probabilidade do contrário de A é ${s}.`,meta:{kind:'pcompl',p}})}
  const p=ri(2,18)*5,ctx=pick(['chover amanhã','um aluno chegar atrasado','um jogador marcar um penálti']);return numQ({level,training:'prob',family:'pcompl',familyLabel:'Acontecimento contrário',prompt:`A probabilidade de ${ctx} é ${p} %. Qual é a probabilidade de isso não acontecer?`,expected:100-p,unit:'%',wrongs:[p,100-p+5,100-p-5,p+10],step:5,max:100,steps:[{t:'P(não A) = 100 % − P(A)',m:[`100\\%-${p}\\%=${100-p}\\%`]}],helps:['O acontecimento e o seu contrário somam 100 %.'],tfMake:s=>`A probabilidade pedida é ${s}.`,meta:{kind:'pcompl-pct',p}})}
const TBL=[
 {nm:'dois dados',act:'Lançam-se dois dados equilibrados',v1:[1,2,3,4,5,6],v2:[1,2,3,4,5,6],op:'+',lab:'Soma',fn:(a,b)=>a+b},
 {nm:'dois dados',act:'Lançam-se dois dados equilibrados',v1:[1,2,3,4,5,6],v2:[1,2,3,4,5,6],op:'×',lab:'Produto',fn:(a,b)=>a*b},
 {nm:'duas roletas numeradas de 1 a 4',act:'Fazem-se rodar duas roletas equilibradas, numeradas de 1 a 4',v1:[1,2,3,4],v2:[1,2,3,4],op:'+',lab:'Soma',fn:(a,b)=>a+b},
 {nm:'duas roletas numeradas de 1 a 4',act:'Fazem-se rodar duas roletas equilibradas, numeradas de 1 a 4',v1:[1,2,3,4],v2:[1,2,3,4],op:'×',lab:'Produto',fn:(a,b)=>a*b}];
function qPtable(level){const T=pick(TBL),n1=T.v1.length,tot=n1*T.v2.length;let cond,src;const vs=T.v1.flatMap(a=>T.v2.map(b=>T.fn(a,b))),mx=Math.max(...vs);
  const opt=[];if(T.op==='+'){const k=ri(4,mx-2);opt.push([`a soma ser igual a ${k}`,(a,b)=>a+b===k,`v===${k}`],[`a soma ser maior do que ${k}`,(a,b)=>a+b>k,`v>${k}`],['os dois números serem iguais',(a,b)=>a===b,'r===c'],['a soma ser um número par',(a,b)=>(a+b)%2===0,'v%2===0'])}
  else{const k=pick([4,6,8,12].filter(x=>x<=mx));opt.push([`o produto ser igual a ${k}`,(a,b)=>a*b===k,`v===${k}`],['o produto ser um número par',(a,b)=>(a*b)%2===0,'v%2===0'],['o produto ser um número ímpar',(a,b)=>(a*b)%2===1,'v%2===1'],[`o produto ser maior do que ${k}`,(a,b)=>a*b>k,`v>${k}`])}
  const good=opt.filter(o=>{const f=T.v1.flatMap(a=>T.v2.map(b=>o[1](a,b))).filter(Boolean).length;return f>0&&f<tot});const [txtE,fn,src2]=pick(good),fav=T.v1.flatMap(a=>T.v2.map(b=>fn(a,b))).filter(Boolean).length;
  const fig=tableFig(T.v1,T.v2,T.lab,T.fn,null),sfig=tableFig(T.v1,T.v2,T.lab,T.fn,fn);
  return probQ({level,family:'ptable',familyLabel:'Tabela de dupla entrada',prompt:`${T.act} e calcula-se ${T.op==='+'?'a soma':'o produto'} dos dois números. A tabela mostra todos os resultados possíveis. Qual é a probabilidade de ${txtE}?`,fav,tot,figure:fig,solutionFigure:sfig,
   steps:[{t:'Casos possíveis (células da tabela)',m:[`${n1}\\times${T.v2.length}=${tot}`]},{t:'Casos favoráveis (células destacadas na figura de apoio)',m:[`${fav}`]}],tfText:`A probabilidade de ${txtE}`,meta:{kind:'table',op:T.op,pred:src2}})}
const SYM=[['C','E'],['1','2','3']];
function qPtree(level){let levels,desc;if(level===1){const n=2;levels=Array.from({length:n},()=>['C','E']);desc='Lança-se duas vezes uma moeda equilibrada (C — cara, E — escudo).'}
  else if(level===2){levels=Array.from({length:3},()=>['C','E']);desc='Lança-se três vezes uma moeda equilibrada (C — cara, E — escudo).'}
  else{levels=[['C','E'],['1','2','3']];desc='Lança-se uma moeda equilibrada (C — cara, E — escudo) e faz-se rodar uma roleta com três setores iguais, numerados de 1 a 3.'}
  let leaves=[[]];levels.forEach(L=>{const nl=[];leaves.forEach(p=>L.forEach(y=>nl.push(p.concat([y]))));leaves=nl});const tot=leaves.length;
  let evs;if(level<3){const n=levels.length;evs=[['sair exatamente uma cara',s=>s.filter(v=>v==='C').length===1,"s.filter(v=>v==='C').length===1"],['sair pelo menos uma cara',s=>s.includes('C'),"s.includes('C')"],['saírem faces todas iguais',s=>s.every(v=>v===s[0]),'s.every(v=>v===s[0])']];if(n===3)evs.push(['sair exatamente duas caras',s=>s.filter(v=>v==='C').length===2,"s.filter(v=>v==='C').length===2"])}
  else evs=[['sair cara e um número par',s=>s[0]==='C'&&+s[1]%2===0,"s[0]==='C'&&+s[1]%2===0"],['sair um número maior do que 1',s=>+s[1]>1,'+s[1]>1'],['sair cara ou o número 3',s=>s[0]==='C'||s[1]==='3',"s[0]==='C'||s[1]==='3'"]];
  const fig=treeFig(levels);
  if(Math.random()<.3)return numQ({level,training:'prob',family:'ptree',familyLabel:'Diagrama de árvore',prompt:desc+' Quantos resultados tem o espaço de resultados?',figure:fig,expected:tot,unit:'',wrongs:[tot+1,tot-1,tot*2,levels.length*2,tot/2].filter(x=>x>0),step:1,steps:[{t:'Contar as folhas da árvore (ramos completos)',m:[levels.map(L=>L.length).join('\\times')+`=${tot}`]}],helps:['Cada ramo completo da árvore é um resultado possível.'],tfMake:s=>`O espaço de resultados tem ${s} elementos.`,meta:{kind:'tree-count',tot}});
  const [txtE,fn,src]=pick(evs.filter(e=>{const f=leaves.filter(e[1]).length;return f>0&&f<tot})),fav=leaves.filter(fn).length;
  return probQ({level,family:'ptree',familyLabel:'Diagrama de árvore',prompt:desc+` Na árvore estão representados todos os resultados possíveis. Qual é a probabilidade de ${txtE}?`,fav,tot,figure:fig,steps:[{t:'Casos possíveis (ramos completos da árvore)',m:[`${tot}`]},{t:'Casos favoráveis',m:[leaves.filter(fn).map(l=>`(${l.join(',')})`).join(',\\ ')+`\\ \\Rightarrow\\ ${fav}`]}],tfText:`A probabilidade de ${txtE}`,meta:{kind:'tree',pred:src}})}
function qVenn(level){const N=pick([20,25,40,50]);let a,ab,b,o;do{ab=ri(1,Math.round(N/5));a=ri(1,Math.round(N/3));b=ri(1,Math.round(N/3));o=N-a-ab-b}while(o<1);
  const fig=vennFig(a,ab,b,o,'A','B'),ctx=pick([['pratica futebol','pratica natação'],['tem animal de estimação','pratica música'],['usa óculos','usa aparelho dentário']]);
  const kinds=level===1?['A','AB']:CURYEAR===8?['A','AB','AuB','B']:['AuB','AB','nA','nAB','A'],kind=pick(kinds);
  const cnt={A:a+ab,B:b+ab,AB:ab,AuB:a+ab+b,nA:b+o,nAB:o}[kind],lab={A:'o aluno pertencer a A',B:'o aluno pertencer a B',AB:'o aluno pertencer a A e a B (A ∩ B)',AuB:'o aluno pertencer a A ou a B (A ∪ B)',nA:'o aluno não pertencer a A',nAB:'o aluno não pertencer nem a A nem a B'}[kind];
  const stp={A:[{t:'Elementos de A',m:[`${a}+${ab}=${a+ab}`]}],B:[{t:'Elementos de B',m:[`${b}+${ab}=${b+ab}`]}],AB:[{t:'Elementos comuns a A e B',m:[`${ab}`]}],AuB:[{t:'Elementos de A ∪ B',m:[`${a}+${ab}+${b}=${a+ab+b}`]}],nA:[{t:'Elementos fora de A',m:[`${b}+${o}=${b+o}`]}],nAB:[{t:'Elementos fora de A e de B',m:[`${o}`]}]}[kind];
  return probQ({level,family:'venn',familyLabel:'Diagrama de Venn',prompt:`Numa turma de ${N} alunos, seja A o conjunto dos que ${ctx[0]} e B o conjunto dos que ${ctx[1]}. O diagrama de Venn mostra o número de alunos em cada região. Escolhe-se um aluno ao acaso. Qual é a probabilidade de ${lab}?`,fav:cnt,tot:N,figure:fig,steps:stp,tfText:`A probabilidade de ${lab}`,meta:{kind:'venn',vk:kind,a,ab,b,o}})}
function qPdisj(level){const kind=pick(['disj','union','inter']);let pa=ri(2,9)*5,pb=ri(2,9)*5,pi=0;
  if(kind==='disj'){while(pa+pb>95)pb=ri(2,9)*5;return numQ({level,training:'prob',family:'pdisj',familyLabel:'União de acontecimentos',prompt:`Os acontecimentos A e B são disjuntos, com P(A) = ${fmt(pa/100)} e P(B) = ${fmt(pb/100)}. Qual é P(A ∪ B)? Responde com um número decimal.`,expected:(pa+pb)/100,unit:'',wrongs:[Math.abs(pa-pb)/100,pa*pb/10000,(pa+pb+10)/100,pa/100].filter(x=>x<=1),step:.05,max:1,steps:[{t:'A e B são disjuntos: A ∩ B = ∅',m:[`P(A\\cup B)=P(A)+P(B)`]},{t:'Calcular',m:[`${fmtTex(pa/100)}+${fmtTex(pb/100)}=${fmtTex((pa+pb)/100)}`]}],helps:['Se A e B não têm elementos comuns, as probabilidades somam-se.'],tfMake:s=>`P(A ∪ B) = ${s}.`,meta:{kind:'disj',pa,pb}})}
  pi=ri(1,Math.min(pa,pb)/5-1||1)*5;if(pi>=Math.min(pa,pb))pi=Math.min(pa,pb)-5;if(pi<5){return qPdisj(level)}
  const un=pa+pb-pi;if(un>100)return qPdisj(level);
  if(kind==='union')return numQ({level,training:'prob',family:'pdisj',familyLabel:'União de acontecimentos',prompt:`Sabe-se que P(A) = ${fmt(pa/100)}, P(B) = ${fmt(pb/100)} e P(A ∩ B) = ${fmt(pi/100)}. Qual é P(A ∪ B)? Responde com um número decimal.`,expected:un/100,unit:'',wrongs:[(pa+pb)/100,(pa+pb+pi)/100,(un+10)/100,pi/100].filter(x=>x<=1),step:.05,max:1,steps:[{t:'Fórmula da união',m:[`P(A\\cup B)=P(A)+P(B)-P(A\\cap B)`]},{t:'Calcular',m:[`${fmtTex(pa/100)}+${fmtTex(pb/100)}-${fmtTex(pi/100)}=${fmtTex(un/100)}`]}],helps:['Os elementos comuns foram contados duas vezes: subtrai P(A ∩ B).'],tfMake:s=>`P(A ∪ B) = ${s}.`,meta:{kind:'union',pa,pb,pi}});
  return numQ({level,training:'prob',family:'pdisj',familyLabel:'União de acontecimentos',prompt:`Sabe-se que P(A) = ${fmt(pa/100)}, P(B) = ${fmt(pb/100)} e P(A ∪ B) = ${fmt(un/100)}. Qual é P(A ∩ B)? Responde com um número decimal.`,expected:pi/100,unit:'',wrongs:[(pa+pb)/100,(un-pa)/100,(pa+pb+un)/100,(pi+10)/100].filter(x=>x<=1&&x>=0),step:.05,max:1,steps:[{t:'Fórmula da união',m:[`P(A\\cup B)=P(A)+P(B)-P(A\\cap B)`]},{t:'Resolver em ordem a P(A ∩ B)',m:[`P(A\\cap B)=${fmtTex(pa/100)}+${fmtTex(pb/100)}-${fmtTex(un/100)}=${fmtTex(pi/100)}`]}],helps:['P(A ∩ B) = P(A) + P(B) − P(A ∪ B).'],tfMake:s=>`P(A ∩ B) = ${s}.`,meta:{kind:'inter',pa,pb,un}})}
function qPfreq(level){const n=pick([20,25,40,50,100,200]),k=ri(2,Math.round(n*.6)),what=pick(['uma moeda de 1 euro caiu com a face europeia para cima','um berlinde saiu verde de um saco','um dardo acertou no alvo']);
  if(level<3)return numQ({level,training:'prob',family:'pfreq',familyLabel:'Probabilidade frequencista',prompt:`Repetiu-se uma experiência ${n} vezes e, em ${k} delas, ${what}. Usa a frequência relativa para estimar a probabilidade desse acontecimento. Responde com um número decimal.`,expected:k/n,unit:'',wrongs:[1-k/n,k/100,n/k/10,(k+1)/n,(k-1)/n].filter(x=>x<=1&&x>=0),step:.05,max:1,steps:[{t:'Frequência relativa = frequência absoluta ÷ número de repetições',m:[`f_r=\\frac{${k}}{${n}}=${fmtTex(k/n)}`]}],helps:['Divide o número de vezes que ocorreu pelo número de repetições.'],tfMake:s=>`A estimativa da probabilidade é ${s}.`,meta:{kind:'freq',n,k}});
  const N2=pick([500,1000]),nn=pick([20,25,50,100]),kk=ri(2,Math.round(nn*.6)),pred=kk*N2/nn;
  return numQ({level,training:'prob',family:'pfreq',familyLabel:'Probabilidade frequencista',prompt:`Em ${nn} repetições de uma experiência, um acontecimento ocorreu ${kk} vezes. Com base nesta estimativa, quantas vezes se espera que ocorra em ${N2} repetições?`,expected:pred,unit:'',wrongs:[kk*2,N2/nn,pred+N2/nn,pred-N2/nn,kk/nn*10].filter(x=>x>0),step:N2/nn,steps:[{t:'Frequência relativa',m:[`f_r=\\frac{${kk}}{${nn}}=${fmtTex(kk/nn)}`]},{t:'Multiplicar pelo número de repetições',m:[`${fmtTex(kk/nn)}\\times${N2}=${fmtTex(pred)}`]}],helps:['Estima a probabilidade e multiplica pelo novo número de repetições.'],tfMake:s=>`Espera-se que ocorra ${s} vezes.`,meta:{kind:'freq-pred',nn,kk,N2}})}
const PT=[
 ['Lança-se um dado equilibrado com faces numeradas de 1 a 6. Sair um número menor do que 7.','Certo','O acontecimento ocorre sempre: probabilidade 1.'],
 ['Lança-se um dado equilibrado com faces numeradas de 1 a 6. Sair o número 7.','Impossível','Nunca ocorre: probabilidade 0.'],
 ['Lança-se um dado equilibrado com faces numeradas de 1 a 6. Sair o número 4.','Elementar','Tem um único resultado.'],
 ['Lança-se um dado equilibrado com faces numeradas de 1 a 6. Sair um número par.','Composto','Tem três resultados (2, 4 e 6), mas não é certo.'],
 ['Retira-se uma bola de um saco com bolas todas azuis. Sair uma bola vermelha.','Impossível','Não há bolas vermelhas.'],
 ['Retira-se uma bola de um saco com bolas todas azuis. Sair uma bola azul.','Certo','Todas as bolas são azuis.'],
 ['Lança-se uma moeda. Sair cara.','Elementar','Tem um único resultado do espaço {cara, coroa}.'],
 ['Retira-se um cartão de uma caixa com cartões numerados de 1 a 10. Sair um número maior do que 8.','Composto','Resultados favoráveis: 9 e 10, mas não é certo.']];
function qPtype(level){const [q,a,e]=pick(PT);return choiceQ({level,training:'prob',family:'ptype',familyLabel:'Tipos de acontecimentos',prompt:'Classifica o acontecimento.',statementHtml:q,answer:`\\text{${a}}`,answerText:a,steps:[{t:'Classificação',m:[],text:a+': '+e}],helps:['Certo: ocorre sempre. Impossível: nunca ocorre. Elementar: um só resultado. Composto: mais do que um resultado (e não certo).'],mc:{options:['Certo','Impossível','Elementar','Composto'],correct:['Certo','Impossível','Elementar','Composto'].indexOf(a),short:true},tf:{prompt:'O acontecimento é '+a.toLowerCase()+'.',truth:true,explain:e},meta:{kind:'ptype'}})}
function qPlap(level){const [lo,hi]=pick([[1,50],[10,99],[1,100],[1,30]]),N=hi-lo+1,all=Array.from({length:N},(_,i)=>lo+i),m=pick([3,4,5,6,7,9]),d=pick([2,3,5]);
  const evs=[[`múltiplo de ${m}`,x=>x%m===0,`x%${m}===0`],['quadrado perfeito',x=>Number.isInteger(Math.sqrt(x)),'Number.isInteger(Math.sqrt(x))'],[`terminado em ${d}`,x=>x%10===d,`x%10===${d}`],['número primo',isPrime,'isPrime(x)'],['número ímpar',x=>x%2===1,'x%2===1']].filter(e=>{const f=all.filter(e[1]).length;return f>0&&f<N});
  const [txtE,fn,src]=pick(evs),fav=all.filter(fn).length;
  return probQ({level,family:'plap',familyLabel:'Regra de Laplace',prompt:`Escolhe-se, ao acaso, um número inteiro entre ${lo} e ${hi} (inclusive). Qual é a probabilidade de ser ${txtE}? (Os números são equiprováveis.)`,fav,tot:N,steps:[{t:'Casos possíveis',m:[`${hi}-${lo}+1=${N}`]},{t:'Casos favoráveis (números '+txtE+')',m:[`${all.filter(fn).slice(0,12).join(',')}${fav>12?',\\dots':''}\\ \\Rightarrow\\ ${fav}`]}],helps:['Regra de Laplace: P = casos favoráveis ÷ casos possíveis, com casos equiprováveis.'],tfText:`A probabilidade de ser ${txtE}`,meta:{kind:'plap',lo,hi,pred:src}})}

/* ═════════ LABORATÓRIOS ═════════ */
function labFigM(vals,showBox){const W=420,H=showBox?170:130,L=24,R=24,lo=0,hi=Math.max(20,Math.ceil(Math.max(...vals)/5)*5),X=v=>L+(v-lo)/(hi-lo)*(W-L-R),ay=showBox?132:92;let g='';
  for(let v=lo;v<=hi;v+=hi>40?10:5){g+=line(X(v),22,X(v),ay,1,COL.grid)+line(X(v),ay,X(v),ay+4,1.4)+txt(X(v),ay+17,String(v),{fs:11})}
  g+=line(L,ay,W-R,ay,1.6);const S=sorted(vals),m=mean(vals),md=median(vals),stack={};
  S.forEach(v=>{stack[v]=(stack[v]||0)+1;g+=`<circle cx="${px(X(v))}" cy="${px(ay-10-(stack[v]-1)*13)}" r="5.5" fill="${COL.given}" fill-opacity=".85"/>`});
  g+=`<polygon points="${px(X(m))},${ay+1} ${px(X(m)-7)},${ay+13} ${px(X(m)+7)},${ay+13}" fill="${COL.unk}"/>`+txt(X(m),14,'média '+fmt(Math.round(m*100)/100),{c:COL.unk,b:1,fs:12});
  g+=line(X(md),24,X(md),ay,2,COL.ink,'4 3')+txt(X(md)+4,36,'mediana',{a:'start',fs:11,b:1});
  if(showBox){const Q=quart(vals),cy=ay-30;g+=line(X(Q.min),cy,X(Q.max),cy,2)+`<rect x="${px(X(Q.q1))}" y="${cy-9}" width="${px(X(Q.q3)-X(Q.q1))}" height="18" fill="${COL.fill}" fill-opacity=".8" stroke="${COL.given}" stroke-width="2"/>`+line(X(Q.q2),cy-9,X(Q.q2),cy+9,3,COL.unk)}
  return wrapSvg(W,H,g,'Pontos, média e mediana')}
function labFigP(pts,pT,nmax){const W=420,H=230,L=40,R=14,T=16,B=34,iw=W-L-R,ih=H-T-B,X=n=>L+Math.log10(n)/Math.log10(Math.max(10,nmax))*iw,Y=p=>T+ih-p*ih;let g='';
  for(let v=0;v<=1.0001;v+=.25){g+=line(L,Y(v),W-R,Y(v),1,COL.grid)+txt(L-5,Y(v)+4,fmt(v),{a:'end',fs:11})}
  g+=line(L,T,L,T+ih,1.6)+line(L,T+ih,W-R,T+ih,1.6);[1,10,100,1000].filter(v=>v<=Math.max(10,nmax)).forEach(v=>{g+=txt(X(v),T+ih+16,String(v),{fs:11})});g+=txt(L+iw/2,H-4,'número de repetições (escala logarítmica)',{fs:11});
  g+=line(L,Y(pT),W-R,Y(pT),2,COL.unk,'6 4')+txt(W-R,Y(pT)-6,'P = '+fmt(Math.round(pT*1000)/1000),{a:'end',c:COL.unk,b:1,fs:11});
  if(pts.length)g+=`<polyline points="${pts.map(p=>px(X(p[0]))+','+px(Y(p[1]))).join(' ')}" fill="none" stroke="${COL.given}" stroke-width="2.2" stroke-linejoin="round"/>`;
  return wrapSvg(W,H,g,'Frequência relativa e probabilidade')}

/* ═════════ REGISTO ═════════ */
const FAM={ /* id: [gerador, anos, grupo] */
 vartype:[qVarType,[7,8,9],'data'],freq:[qFreq,[7,8,9],'data'],relfreq:[qRelFreq,[7,8,9],'data'],bar:[qBar,[7,8,9],'data'],line:[qLine,[7],'data'],classes:[qClasses,[7,8,9],'data'],hist:[qHist,[9],'data'],
 mean:[qMean,[7,8,9],'measures'],mode:[qMode,[7,8,9],'measures'],median:[qMedian,[7,8,9],'measures'],range:[qRange,[7,8,9],'measures'],meanfreq:[qMeanFreq,[8,9],'measures'],quart:[qQuart,[8,9],'measures'],aiq:[qAIQ,[8,9],'measures'],box:[qBox,[8,9],'measures'],boxcmp:[qBoxCmp,[9],'measures'],
 pdie:[qPdie,[7,8,9],'prob'],pmodel:[qPmodel,[7,8,9],'prob'],pmiss:[qPmiss,[7,8,9],'prob'],purn:[qPurn,[8,9],'prob'],pcompl:[qPcompl,[8,9],'prob'],ptable:[qPtable,[8,9],'prob'],ptree:[qPtree,[8,9],'prob'],venn:[qVenn,[8,9],'prob'],pfreq:[qPfreq,[8,9],'prob'],ptype:[qPtype,[8,9],'prob'],pdisj:[qPdisj,[9],'prob'],plap:[qPlap,[9],'prob'],
 popamostra:[qPopAmostra,[7,8,9],'concepts'],critgraf:[qCritGraf,[7,8,9],'concepts'],tf:[qTF,[7,8,9],'concepts'],errors:[qError,[7,8,9],'concepts'],meanmiss:[qMeanMiss,[7,8,9],'concepts'],outlier:[qOutlier,[7,8,9],'concepts']};
const familyGenerators={};Object.keys(FAM).forEach(k=>familyGenerators[k]=FAM[k][0]);
const familiesOf=(training,year)=>Object.keys(FAM).filter(k=>FAM[k][2]===training&&FAM[k][1].includes(year));
const familyYears=id=>FAM[id][1],familyGroup=id=>FAM[id][2];
function generate(training,level,family,year){CURYEAR=[7,8,9].includes(+year)?+year:8;
  if(family&&FAM[family]&&FAM[family][1].includes(CURYEAR)){const q=FAM[family][0](level);q.training=FAM[family][2];q.year=CURYEAR;return q}
  const fs=familiesOf(training||'data',CURYEAR),id=pick(fs),q=FAM[id][0](level);q.training=FAM[id][2];q.year=CURYEAR;return q}
root.MathLabEstatistica={generate,familyGenerators,familiesOf,familyYears,familyGroup,labFigM,labFigP,quart,median,mean,fmt};
if(typeof module!=='undefined')module.exports=root.MathLabEstatistica;
})(typeof window!=='undefined'?window:globalThis);
