/* MathLab 7–9 · adaptador comum (lote 2 da migração).
   Converte os resultados dos motores originais (prompt, statement, answer, steps, choices…) para o modelo de questão da Ficha global,
   deteta o tipo de cada exercício (cálculo, escolha múltipla, verdadeiro/falso, problema, análise de erros) e,
   quando a Ficha pede escolha múltipla e o motor original não a traz, constrói as opções erradas a partir da resposta certa. */
(function(root){'use strict';
const ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=ri(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const strip=s=>String(s).replace(/\s+/g,'');
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
/* ── distratores numéricos ── */
function distractors0(ans){
 const a=String(ans).trim();let m,out=[];
 let core=a,suffix='';
 const u=a.match(/^(.*?[0-9}])((?:\\;|\\,|\s)*\\text\{[^{}]*\})$/);if(u){core=u[1];suffix=u[2]}
 const pct=core.match(/^(-?\d+(?:,\d+)?)\\%$/);if(pct){core=pct[1];suffix='\\%'}
 const num=s=>Number(String(s).replace(',','.')),fmt=n=>String(Math.round(n*1e6)/1e6).replace('.',',');
 const done=list=>{const seen=new Set([strip(a)]),r=[];list.forEach(x=>{const t=x+suffix;if(!seen.has(strip(t))){seen.add(strip(t));r.push(t)}});return r};
 if((m=core.match(/^(\\square=)?(-?\d+)$/))){const pre=m[1]||'',v=+m[2];out=[-v,v+1,v-1,v+2,v-2,2*v,v*10,Math.abs(v)===1?v+3:Math.trunc(v/2)].filter(x=>Number.isFinite(x)).map(x=>pre+x);return done(out)}
 if((m=core.match(/^(-?\d+),(\d+)$/))){const v=num(core),d=m[2].length;const step=Math.pow(10,-d);out=[v*10,v/10,v+step,v-step,-v,v+10*step,v+1,v-1].map(fmt);return done(out)}
 if((m=core.match(/^(-?)\\frac\{(\d+)\}\{(\d+)\}$/))){const s=m[1],n=+m[2],d=+m[3];const eq=(n2,d2)=>n2*d===n*d2;const cand=[[n+1,d],[Math.max(1,n-1),d],[n,d+1],[n,Math.max(1,d-1)],[d,n],[n+d,d],[n*2,d+1],[Math.max(1,n-d),d],[n+2,d]];
  const fr=(n2,d2,sg)=>`${sg}\\frac{${n2}}{${d2}}`;const list=cand.filter(([n2,d2])=>d2>0&&n2>0&&!eq(n2,d2)).map(([n2,d2])=>fr(n2,d2,s));list.push(fr(n,d,s?'':'-'));return done(list)}
 if((m=core.match(/^(-?\d+(?:,\d+)?)\\times10\^\{(-?\d+)\}$/))){const c=num(m[1]),e=+m[2];out=[`${fmt(c)}\\times10^{${e+1}}`,`${fmt(c)}\\times10^{${e-1}}`,`${fmt(c)}\\times10^{${-e}}`,`${fmt(c*10)}\\times10^{${e-1}}`,`${fmt(c/10)}\\times10^{${e+1}}`,`${fmt(c*10)}\\times10^{${e}}`];return done(out)}
 if((m=core.match(/^S=\\left\\\{(.*)\\right\\\}$/))||core==='S=\\varnothing'){const toks=m?m[1].split(',').map(t=>t.trim()).filter(Boolean):[];
  const neg=t=>{const fm=t.match(/^\\frac\{(-?)(\d+)\}\{(\d+)\}$/);if(fm)return '\\frac{'+(fm[1]?'':'-')+fm[2]+'}{'+fm[3]+'}';return t.startsWith('-')?t.slice(1):'-'+t},isInt=t=>/^-?\d+$/.test(t),mk=ts=>ts.length?'S=\\left\\{'+ts.join(',')+'\\right\\}':'S=\\varnothing';
  const key=ts=>ts.slice().sort().join('|');let cand;
  if(!toks.length)cand=[['0'],['1'],['-1','1'],['2'],['-2','2'],['0','1']];
  else cand=[toks.map(neg),[toks[0]],[toks[toks.length-1]],[],toks.map(t=>isInt(t)?String(+t+1):t),toks.map(t=>isInt(t)?String(+t-1):t),toks.length===1?[neg(toks[0]),toks[0]]:[...toks,'0'],toks.map(t=>t==='0'?'1':t.startsWith('\\frac')?t.replace(/\\frac\{(\d+)\}\{(\d+)\}/,'\\frac{$2}{$1}'):t)];
  return done(cand.filter(ts=>key(ts)!==key(toks)).map(mk))}
 if((m=core.match(/^([a-z])\(x\)=(-?)(\d*(?:,\d+)?)x(?:([+-])(\d+(?:,\d+)?))?$/))){const fn=m[1],a=(m[3]===''?1:num(m[3]))*(m[2]?-1:1),b=m[4]?num(m[5])*(m[4]==='-'?-1:1):0;
  const lin=(a2,b2)=>fn+'(x)='+(a2===1?'':a2===-1?'-':fmt(a2))+'x'+(b2?(b2>0?'+':'-')+fmt(Math.abs(b2)):'');
  const cand=b?[[-a,b],[a,-b],[b,a],[a+1,b],[a,b+1],[-a,-b],[a-1,b],[a,b-1]]:[[-a,0],[a+1,0],[a-1,0],[a,1],[a,-1],[1,a],[2*a,0]];
  return done(cand.filter(([x,y])=>x!==0&&!(x===a&&y===b)).map(([x,y])=>lin(x,y)))}
 if((m=core.match(/^(\d+),?(\d*)$/))&&/^\d{3,}$/.test(core)){const v=+core;out=[v*10,v/10,v+1,v-1,v*100].filter(x=>Number.isInteger(x));return done(out.map(String))}
 if((m=core.match(/^(-?\d+)\^\{(-?\d+)\}$/))){const b=+m[1],e=+m[2];out=[`${b}^{${e+1}}`,`${b}^{${e-1}}`,`${b}^{${-e}}`,`${b}^{${e*2}}`,`${-b}^{${e}}`.replace(/^--/,''),`${b+1}^{${e}}`];return done(out)}
 if((m=core.match(/^\(?(-?\d+)\^\{(-?\d+)\}\)?$/))){return []}
 return [];
}
function distractors(ans){const a=String(ans),brace=/\d\{,\}\d/.test(a);let l=distractors0(brace?a.replace(/(\d)\{,\}(\d)/g,'$1,$2'):a);
 if(brace)l=l.map(x=>x.replace(/(\d),(\d)/g,'$1{,}$2'));return l}
const mcWorthy=r=>distractors(r.answer).length>=3;
/* ── formatos ── */
function parseStatement(st){st=String(st==null?'':st).trim();if(!st)return {};
 if(st.includes('<svg'))return {figure:st};
 const m=st.match(/^\\\[([\s\S]*)\\\]$/);if(m&&!/\\\[|\\\]/.test(m[1]))return {tex:m[1].trim()};
 if(/\\\(|\\\[/.test(st))return {html:st};
 const plain=st.replace(/\\[a-zA-Z]+/g,'').replace(/\\text\{[^{}]*\}/g,'');
 if(/[A-Za-zÀ-ÿ]{4,}\s+[A-Za-zÀ-ÿ]{2,}/.test(plain))return {html:st};
 return {tex:st}}
const wordy=s=>/[A-Za-zÀ-ÿ]{3,}/.test(String(s).replace(/\\[a-zA-Z]+/g,'').replace(/\\text\{[^{}]*\}/g,'').replace(/\\\(|\\\)/g,''));
const optFmt=o=>{o=String(o);return /\\\(|\\\[/.test(o)?{t:o,text:true}:wordy(o)?{t:o,text:true}:{t:'\\('+o+'\\)',text:false}};
const verbal=a=>{a=String(a).trim();return /\\\(|\\\[/.test(a)||(/^[A-Za-zÀ-ÿ]/.test(a)&&!a.includes('\\'))};
const TFW=/^(verdadeir[ao]|fals[ao])\b/i;
const stepArr=st=>(st||[]).map(s=>{if(Array.isArray(s))return {t:s[0]||'',m:[s[1]]};const m=s.math!=null?s.math:s.m;const q={t:String(s.reason||s.t||'').replace(/^\s+|\s+$/g,''),m:Array.isArray(m)?m:(m==null||m===''?[]:[m])};if(s.text)q.text=s.text;return q});
/* tipo de um resultado bruto */
function typeOf(r,cfg){if(r.type)return r.type;const a=String(r.answer||'').trim(),f=String(r.family||'');
 if(cfg&&cfg.tfTest&&cfg.tfTest(r))return 'tf';
 if(TFW.test(a.replace(/^\\text\{/,'')))return 'tf';
 if(/verdadeiro-falso|vf$|true-false/i.test(f))return 'tf';
 if(r.choices&&r.choices.length>=2)return 'mc';
 if(/erro/i.test(f)||(cfg&&cfg.errTest&&cfg.errTest(r)))return 'err';
 if(/^problema/i.test(f)||(cfg&&cfg.probTest&&cfg.probTest(r)))return 'prob';
 return 'calc'}
let uid=0;
function convert(r,o){/* o:{id,prefix,fid,label,want,level,probFam,cfg} */
 const cfg=o.cfg||{},t=typeOf(r,cfg);
 const q={id:o.prefix+'-'+(++uid),level:o.level,training:o.want,family:o.fid,familyLabel:o.label,prompt:String(r.prompt||''),steps:stepArr(r.steps),helps:[],meta:{old:r.family}};
 const ps=r.keepPrompt?{}:parseStatement(r.statement);
 const isProb=!r.keepPrompt&&(t==='prob'||(!ps.tex&&!ps.html&&!ps.figure&&String(r.prompt).length>50));
 if(!r.keepPrompt&&(isProb||(/\\\(/.test(q.prompt)&&!ps.tex&&!ps.html))){q.statementHtml=q.prompt;q.prompt=isProb?'Resolve o problema.':'Resolve.';if(ps.tex)q.statementTex=ps.tex;if(ps.html)q.statementHtml+=' '+ps.html}
 else{if(ps.tex)q.statementTex=ps.tex;if(ps.html)q.statementHtml=ps.html}
 if(r.statementTex)q.statementTex=r.statementTex;if(r.statementHtml)q.statementHtml=r.statementHtml;
 if(ps.figure)q.figure=ps.figure;
 if(r.visual)q.figure=r.visual;if(r.figure&&!q.figure)q.figure=r.figure;
 let ans=String(r.answer==null?'':r.answer);
 const mkAns=()=>{if(verbal(ans)){q.answer='\\text{'+ans.replace(/\\\(|\\\)/g,'').replace(/[{}]/g,'')+'}';q.answerText=ans}else q.answer=ans;if(r.answerHtml)q.answerText=r.answerHtml};
 /* verdadeiro/falso */
 if(r.tfOptions){q.inputKind='choice';q.mc={options:r.tfOptions,correct:r.correct,short:true};q.expected=r.correct;q.answer='\\text{'+r.tfOptions[r.correct]+'}';q.answerText=r.tfOptions[r.correct];return q}
 if(t==='tf'&&(o.want==='tf'||o.want==='mc'||!o.want)){
  let isT,rest;const mm=ans.match(/^\\text\{\s*(verdadeir[ao]|fals[ao])\s*[:.]?\s*\}\s*([\s\S]*)$/i);
  if(mm){isT=/^verdadeir/i.test(mm[1]);rest=mm[2].trim()}else{const raw=ans.replace(/^\\text\{/,'').replace(/\}$/,'');isT=/^verdadeir/i.test(raw);rest=raw.replace(/^(verdadeir[ao]|fals[ao])\s*[:.]?\s*/i,'')}
  q.inputKind='choice';q.mc={options:['Verdadeira','Falsa'],correct:isT?0:1,short:true};q.expected=q.mc.correct;q.answer=isT?'\\text{Verdadeira}':'\\text{Falsa}';q.answerText=isT?'Verdadeira':'Falsa';
  q.prompt=q.prompt.replace(/\s*e\s+corrige-a,?\s*se\s+necess[áa]rio\.?$/i,'.').replace(/\s*e\s+justifica\.?$/i,'.').replace(/\s*Justifica\.?$/i,'');
  if(rest&&rest.length>2&&!isT)q.steps=[...q.steps,{t:'Igualdade correta',m:[rest]}];
  return q}
 /* escolha múltipla nativa */
 if(r.choices&&r.choices.length>=2&&(o.want==='mc'||t==='mc')){const fm=r.choices.map(optFmt);
  q.inputKind='choice';q.mc={options:fm.map(f=>f.t),correct:r.correct,text:true};q.expected=r.correct;
  const c=String(r.choices[r.correct]);q.answer=wordy(c)||/\\\(/.test(c)?'\\text{'+c.replace(/\\\(|\\\)/g,'').replace(/[{}]/g,'')+'}':c;
  return q}
 /* escolha múltipla sintetizada */
 if(o.want==='mc'&&t!=='tf'){const w=distractors(ans);if(w.length>=3){const w3=shuffle(w).slice(0,3),all=shuffle([ans,...w3]);q.inputKind='choice';q.mc={options:all.map(x=>'\\('+x+'\\)'),correct:all.indexOf(ans),text:true};q.expected=q.mc.correct;mkAns();return q}}
 q.inputKind='expr';mkAns();return q}
/* ── fábrica ── */
function make(cfg){/* cfg:{prefix, fams:{id:{years:[..],label,run:(level,year)=>raw,probTest?,errTest?,tfTest?,types?:[..]}}} */
 const FAM=cfg.fams,fg={},cache={};
 const sampleType=(f,r)=>typeOf(r,FAM[f]);
 function probe(f){if(cache[f])return cache[f];const F=FAM[f],ys=F.years,cnt={calc:0,mc:0,tf:0,prob:0,err:0},N=90;let calcSyn=0,calcN=0,n=0;
  for(let i=0;i<N;i++){try{const y=ys[i%ys.length],r=F.run(1+(i%3),y),t=sampleType(f,r);cnt[t]++;n++;if(t==='calc'||t==='prob'||t==='err'){calcN++;if(mcWorthy(r))calcSyn++}}catch(e){}}
  const types=[];['calc','prob','err','tf','mc'].forEach(t=>{if(n&&cnt[t]/n>=.1)types.push(t)});
  if(calcN&&calcSyn/calcN>=.6&&!types.includes('mc'))types.push('mc');
  if(!types.length)types.push(F.types?F.types[0]:'calc');
  /* família sem calc/prob/err? garante que 'primeiro' tipo é o dominante */
  const dom=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0][0];
  types.sort((a,b)=>(b===dom)-(a===dom));
  return cache[f]=F.types||types}
 Object.keys(FAM).forEach(f=>{fg[f]=(level,want,year)=>{const F=FAM[f],types=probe(f);want=types.includes(want)?want:types[0];level=level||2;
  const ys=F.years,y=+year&&ys.includes(+year)?+year:ys[ri(0,ys.length-1)];let q=null,best=null;
  const attempt=(lv,tries)=>{for(let g=0;g<tries&&!q;g++){let r;try{r=F.run(lv,y)}catch(e){continue}
   const t=sampleType(f,r);
   const ok=want==='mc'?(t==='mc'||(t!=='tf'&&mcWorthy(r))):want==='tf'?t==='tf':want==='calc'?(t==='calc'):want===t;
   const c=convert(r,{prefix:cfg.prefix,fid:f,label:F.label,want:want,level:lv,cfg:F});
   if(ok&&(want!=='mc'||c.inputKind==='choice')){q=c;return}
   if(!best&&lv===level)best=c}};
  attempt(level,100);if(!q)[2,1,3].filter(l=>l!==level).forEach(l=>{if(!q)attempt(l,60)});
  q=q||best;if(!q)throw new Error('Falha a gerar '+f);q.meta.year=y;return q}});
 function generate(training,level,family,year,want){const ids=Object.keys(fg).filter(i=>!year||FAM[i].years.includes(+year));const f=family&&fg[family]?family:ids[ri(0,ids.length-1)];return fg[f](level||2,want,year)}
 return {generate,generators:{},familyGenerators:fg,familyYears:f=>FAM[f].years,familyTypes:f=>probe(f),familyLabels:Object.fromEntries(Object.keys(FAM).map(k=>[k,FAM[k].label]))}}
root.MathLabAdapt={make,convert,distractors,typeOf,parseStatement};
})(typeof window!=='undefined'?window:globalThis);
