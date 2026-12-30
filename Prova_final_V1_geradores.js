/* MathLab 7–9 · Prova final do 9.º ano (simulador) · geradores V1
   19 itens, 100 pontos, na estrutura das provas finais digitais de 2025 e 2026.
   Níveis: 1 = muito próximo das provas oficiais; 2 = média; 3 = elevada.
   Cada item: {n,dom,marks,kind:'mc'|'steps'|'dev',prompt,fig,options,correct,selects,sol,crit,formula,trig} */
(function(root){'use strict';
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[ri(0,a.length-1)],shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=ri(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const M=s=>'\\('+s+'\\)',D=s=>'\\['+s+'\\]';
const num=x=>{const s=String(+(+x).toFixed(6));return s.replace('.','{,}')};
const frac=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;n/=g;d/=g;return d===1?String(n):(n<0?'-':'')+'\\frac{'+Math.abs(n)+'}{'+d+'}'};
const uid=()=>'u'+Math.random().toString(36).slice(2,8);
/* escolhe 3 distratores distintos do correto */
function mcFrom(correctTex,wrongs,fmt){const f=fmt||M;const seen=new Set([correctTex]),w=[];for(const x of wrongs){if(x==null||seen.has(x))continue;seen.add(x);w.push(x);if(w.length===3)break}
 if(w.length<3)throw new Error('poucos distratores');const all=shuffle([[correctTex,true],...w.map(x=>[x,false])]);return {options:all.map(o=>f(o[0])),correct:all.findIndex(o=>o[1]),raw:all.map(o=>o[0])}}
/* ───── SVG ───── */
const svg=(w,h,inner,alt)=>`<svg class="pfSvg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt||'Figura'}" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial,sans-serif">${inner}</svg>`;
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.s||13}" text-anchor="${o.a||'middle'}" fill="${o.c||'#172b46'}"${o.i?' font-style="italic"':''}${o.b?' font-weight="700"':''}>${s}</text>`;
const L=(x1,y1,x2,y2,o={})=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c||'#172b46'}" stroke-width="${o.w||1.6}"${o.d?` stroke-dasharray="${o.d}"`:''}${o.m?` marker-end="url(#${o.m})"`:''}/>`;
const P=(pts,o={})=>`<polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="${o.f||'none'}" stroke="${o.c||'#172b46'}" stroke-width="${o.w||1.8}"/>`;
const C=(x,y,r,o={})=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${o.f||'none'}" stroke="${o.c||'#172b46'}" stroke-width="${o.w||1.8}"/>`;
const dot=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="3.2" fill="${c||'#172b46'}"/>`;
const arrowDef=id=>`<defs><marker id="${id}" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#172b46"/></marker></defs>`;
/* cotações fixas (estrutura das provas finais de 2025 e 2026) */
const MARKS=[5,5,5,5,5,6,5,7,5,7,5,5,5,5,5,5,5,5,5];
const DOMS=['ALG','NO','NO','NO','FSS','ALG','NO','FSS','ALG','OTD','OTD','OTD','OTD','NO','GM','GM','GM','GM','GM'];
const G={};
/* 1 · inequação */
G[1]=L=>{const opS={'>':'\\gt','<':'\\lt','≥':'\\geq','≤':'\\leq'},flip={'>':'<','<':'>','≥':'≤','≤':'≥'};
 let A,B,op=pick(['>','<','≥','≤']),stmt;
 if(L===1){const a=-ri(2,6),b=-ri(1,9);A=a;B=b;stmt=`${a}x ${opS[op]} ${b}`}
 else if(L===2){let p,q,r,s;do{p=ri(-5,6);r=ri(-5,6);q=ri(-8,8);s=ri(-8,8)}while(p===r||p===0||r===0||q===s||q===0||s===0);A=p-r;B=s-q;stmt=`${p}x${q>=0?'+':''}${q} ${opS[op]} ${r}x${s>=0?'+':''}${s}`}
 else{let a,b,q,s;do{a=ri(2,5);b=ri(-3,5);q=ri(-4,4);s=ri(-9,9)}while(a===b||q===0||(a-b)===0);A=a-b;B=s-a*q;stmt=`${a}(x${q>=0?'+':''}${q}) ${opS[op]} ${b<0?'-'+(-b)+'x':b+'x'}${s>=0?'+':''}${s}`}
 if(A===0||B===0)return G[1](L);
 const op2=A<0?flip[op]:op,val=frac(B,A),neg=frac(-B,A),inv=B!==0&&Math.abs(B)!==Math.abs(A)?frac(A,B):null;
 const X=(o,v)=>`x ${opS[o]} ${v}`;
 const ok=X(op2,val);const mc=mcFrom(ok,[X(flip[op2],val),X(op2,neg),X(flip[op2],neg),inv&&X(op2,inv),X(op,val)]);
 return {kind:'mc',prompt:`Assinala a opção que apresenta uma inequação equivalente à inequação ${M(stmt)}.`,...mc,
  sol:[(L===1?'':`Resolve-se a inequação: ${M(stmt.replace(/ /g,'')+'\\iff '+(A===1?'':A===-1?'-':A)+'x '+opS[op]+' '+B)}.`),`Divide-se por ${M(A)}${A<0?' (número negativo: o sentido da desigualdade inverte-se)':''}: ${M(ok)}.`].filter(Boolean)}};
/* 2 · potências */
G[2]=L=>{const m=ri(1,4),n=ri(3,10);let stmt,e;
 if(L===1){stmt=`\\frac{a^{${m}}}{a^{${n}}}`;e=m-n}
 else if(L===2){const p=ri(2,4),q=ri(2,3),k=ri(2,9);stmt=`\\frac{\\left(a^{${p}}\\right)^{${q}}}{a^{${k}}}`;e=p*q-k;if(e===0)return G[2](L)}
 else{const p=ri(2,4),q=ri(2,3);stmt=`\\frac{a^{${m}}\\times a^{-${n}}}{\\left(a^{${p}}\\right)^{${q}}}`;e=m-n-p*q}
 const ex=x=>`a^{${x}}`;
 const mc=mcFrom(ex(e),[ex(-e),ex(e+2),ex(e-2),ex(m+n),ex(m*n),ex(n-m),ex(e*2)].filter(x=>x!==ex(e)));
 return {kind:'mc',prompt:`Seja ${M('a')} um número racional diferente de zero.<br>Assinala a opção que apresenta uma expressão equivalente a ${M(stmt)}.`,...mc,
  sol:[`Aplicam-se as regras operatórias das potências com a mesma base: ${M(stmt+'='+ex(e))}.`]}};
/* 3 · retângulo decomposto em quadrados */
G[3]=L=>{let r,c,s;if(L===1){r=1;c=2}else if(L===2){r=1;c=pick([3,4])}else{r=2;c=pick([2,3])}
 const cand=[4,5,6,8,9,10,12,15];let ar;do{s=pick(cand);ar=r*c*s*s}while(ar>1800);
 const W=c*s,H=r*s,pairs=[];for(let d=2;d*d<=ar;d++)if(ar%d===0&&ar/d!==d){const a=ar/d,b=d;if(!(a===W&&b===H))pairs.push([a,b])}
 const wr=shuffle(pairs.filter(p=>p[1]>=3)).slice(0,6);if(wr.length<3)return G[3](L);
 const fm=p=>`${p[0]} \\text{ e } ${p[1]}`;const mc=mcFrom(fm([W,H]),wr.map(fm));
 const vw=220,vh=Math.round(220*H/W)||80,hh=Math.max(60,Math.min(110,vh));let inner=`<rect x="20" y="15" width="${vw}" height="${hh}" fill="#e3dc00" stroke="#172b46" stroke-width="2"/>`;
 for(let i=1;i<c;i++)inner+=L_(20+i*vw/c,15,20+i*vw/c,15+hh);for(let j=1;j<r;j++)inner+=L_(20,15+j*hh/r,20+vw,15+j*hh/r);
 inner+=T(10,14,'D',{a:'end',i:1})+T(10,15+hh+4,'A',{a:'end',i:1})+T(20+vw+10,14,'C',{a:'start',i:1})+T(20+vw+10,15+hh+4,'B',{a:'start',i:1});
 const nm={2:'dois',3:'três',4:'quatro',6:'seis'}[r*c];
 return {kind:'mc',prompt:`Na figura, está representado o retângulo ${M('[ABCD]')}.<br>Fixada uma unidade de medida, sabe-se que:<ul><li>a área do retângulo ${M('[ABCD]')} é igual a ${M(ar)};</li><li>o retângulo ${M('[ABCD]')} foi decomposto em ${nm} quadrados iguais.</li></ul><i>A figura não está desenhada à escala.</i><br>Assinala a opção que apresenta as medidas dos lados do retângulo ${M('[ABCD]')}.`,fig:svg(vw+60,hh+30,inner,'Retângulo decomposto em quadrados iguais'),...mc,
  sol:[`Cada quadrado tem área ${M(ar+'\\div'+(r*c)+'='+s*s)}, logo o lado mede ${M('\\sqrt{'+s*s+'}='+s)}.`,`O retângulo tem ${c} quadrados no comprimento e ${r} na largura: ${M((c*s)+'\\text{ e }'+(r*s))}.`]}};
const L_=(a,b,c,d)=>L(a,b,c,d,{w:1.4});
/* 4 · intervalos */
G[4]=L=>{const I=(a,b,lo,hi)=>`${lo?'[':']'}${a},${b}${hi?']':'['}`;
 if(L===1){const a=ri(1,6),b=a-ri(1,5),inf='+\\infty';const ok=`[${b},${inf}[`;
  const mc=mcFrom(ok,[`]${a},${inf}[`,`[${a+ri(1,3)},${inf}[`,`[${b},${a}]`,`]${b},${a}[`]);
  return {kind:'mc',prompt:`Assinala a opção que poderá apresentar o conjunto ${M('A')} tal que ${M(`]-\\infty,${a}[\\cup A=\\mathbb{R}`)}.`,...mc,sol:[`Para que a reunião seja ${M('\\mathbb{R}')}, ${M('A')} tem de conter todos os números maiores ou iguais a ${M(a)} (o próprio ${M(a)} não pertence a ${M(`]-\\infty,${a}[`)}).`,`Apenas ${M(ok)} satisfaz esta condição.`]}}
 if(L===2){const a=ri(-5,0),b=a+ri(2,7);const ok=`[${a},${b}]`;const mc=mcFrom(ok,[`]${a},${b}[`,`[${a},${b}[`,`]${a},${b}]`]);
  return {kind:'mc',prompt:`Assinala a opção que apresenta o conjunto ${M(`[${a},+\\infty[\\ \\cap\\ ]-\\infty,${b}]`)}.`,...mc,sol:[`A interseção é formada pelos números que são simultaneamente maiores ou iguais a ${M(a)} e menores ou iguais a ${M(b)}: ${M(ok)}.`]}}
 const b=ri(-6,-1),a=b+ri(2,5),c=a+ri(1,5);const ok=`]-\\infty,${c}]`;const mc=mcFrom(ok,[`]-\\infty,${c}[`,`]-\\infty,${a}[`,`[${b},${c}]`,`]-\\infty,${b}]`]);
 return {kind:'mc',prompt:`Assinala a opção que apresenta o conjunto ${M(`]-\\infty,${a}[\\ \\cup\\ [${b},${c}]`)}.`,...mc,sol:[`Como ${M(b+'\\lt '+a+'\\lt '+c)}, os dois conjuntos sobrepõem-se e a reunião estende-se até ${M(c)}, que pertence ao conjunto: ${M(ok)}.`]}};
/* 5 · sucessões */
G[5]=L=>{if(L<3){const k=L===1?2:3,m=ri(2,9),t1=ri(40,130),t2=k*t1-m,t3=k*t2-m,t4=k*t3-m;const ans=L===1?t3:t4,ord=L===1?'3.º':'4.º';
  const wr=L===1?[k*t2,k*(t2-m),t2,t3+m,t3-ri(2,8)]:[k*t3,k*(t3-m),t3,t4+m,t4-ri(2,8)];const mc=mcFrom(String(ans),wr.map(String),x=>M(x));
  const nm=k===2?'dobro':'triplo';
  return {kind:'mc',prompt:`Dada uma sucessão de números, sabe-se que:<ul><li>o primeiro termo é ${M(t1)};</li><li>cada um dos restantes termos da sucessão obtém-se subtraindo ${M(m)} ao ${nm} do termo anterior.</li></ul>Assinala a opção que apresenta o ${ord} termo desta sucessão.`,...mc,
   sol:[`${M('t_2='+k+'\\times'+t1+'-'+m+'='+t2)}`,`${M('t_3='+k+'\\times'+t2+'-'+m+'='+t3)}`].concat(L===1?[]:[`${M('t_4='+k+'\\times'+t3+'-'+m+'='+t4)}`])}}
 const a=ri(2,4),b=ri(1,9),n=ri(5,12),v=a*n*n-b;const mc=mcFrom(String(n),[String(n+1),String(n-1),String(Math.round(v/a)),String(n*2)].filter(x=>x!==String(n)),x=>M(x));
 return {kind:'mc',prompt:`O termo geral de uma sucessão é ${M(`a_n=${a}n^2-${b}`)}.<br>Assinala a opção que apresenta a ordem do termo desta sucessão igual a ${M(v)}.`,...mc,sol:[`${M(`${a}n^2-${b}=${v}\\iff n^2=${n*n}\\iff n=${n}`)} (${M('n')} é um número natural).`]}};
/* 6 · etapas de resolução (3 seleções) */
G[6]=L=>{let a,c,m,eqL,eqR,s1,s2,xs;const cs=ri(2,4),X=s=>s;
 if(L===1){a=ri(2,5);m=ri(1,5);c=a*a+m*m;eqL=`(x-${a})^2`;eqR=`${c}-${2*a}x`;s1=`x^2-${2*a}x+${a*a}=${c}-${2*a}x`;s2=`x^2=${m*m}`;
  var w1=[`x^2+${a*a}=${c}-${2*a}x`,`x^2-${a*a}=${c}-${2*a}x`,`x^2-${2*a}x-${a*a}=${c}-${2*a}x`],w2=[`x^2=${c+a*a}`,`x=${m*m}`,`x^2=${c-2*a}`]}
 else if(L===2){a=ri(2,5);m=ri(1,6);c=a*a+m*m;eqL=`(x+${a})^2`;eqR=`${c}+${2*a}x`;s1=`x^2+${2*a}x+${a*a}=${c}+${2*a}x`;s2=`x^2=${m*m}`;
  var w1=[`x^2+${a*a}=${c}+${2*a}x`,`x^2-${a*a}=${c}+${2*a}x`,`x^2+${2*a}x-${a*a}=${c}+${2*a}x`],w2=[`x^2=${c+a*a}`,`x=${m*m}`,`x^2=${c+2*a}`]}
 else{a=ri(1,4);m=ri(1,4);c=a*a+4*m*m;eqL=`(2x-${a})^2`;eqR=`${c}-${4*a}x`;s1=`4x^2-${4*a}x+${a*a}=${c}-${4*a}x`;s2=`4x^2=${4*m*m}`;
  var w1=[`2x^2-${4*a}x+${a*a}=${c}-${4*a}x`,`4x^2-${a*a}=${c}-${4*a}x`,`4x^2+${a*a}=${c}-${4*a}x`],w2=[`4x^2=${c+a*a}`,`2x^2=${4*m*m}`,`4x=${4*m*m}`]}
 const root=m,s3=`x=-${root}\\ \\lor\\ x=${root}`,w3=[`x=${root}`,`x=-${root*root}\\ \\lor\\ x=${root*root}`,`x=${root*root}`];
 const lastCorrect=s2;
 const sel=[{o:[s1,...w1],c:0},{o:[lastCorrect,...w2],c:0},{o:[s3,...w3],c:0}];
 sel.forEach(s=>{const arr=shuffle(s.o.map((t,i)=>[t,i===0]));s.options=arr.map(x=>M(x[0]));s.correct=arr.findIndex(x=>x[1])});
 return {kind:'steps',prompt:`Completa as três primeiras etapas de resolução da equação ${M(`${eqL}=${eqR}`)}, selecionando para cada espaço a opção correta.`,head:M(`${eqL}=${eqR}`),selects:sel,
  sol:[`${M(eqL+'='+eqR+'\\iff '+s1)}`,`${M('\\iff '+lastCorrect)}`,`${M('\\iff '+s3)}`]}};
/* 7 · notação científica */
G[7]=L=>{let prompt,ans,mant,exp,sol;const sci=(m,e)=>`${num(m)}\\times10^{${e}}`;
 if(L===1){const d=pick([150,300,450,600,900,1200,1500]),t=d/3e8;exp=Math.floor(Math.log10(t)+1e-12);mant=+(t/Math.pow(10,exp)).toFixed(6);
  prompt=`A velocidade da luz no vácuo é, aproximadamente, ${M('300\\,000')} km/s.<br>Assinala a opção que apresenta o tempo, em segundos, escrito em notação científica, que a luz no vácuo demora a percorrer ${M(d)} metros.`;
  sol=[`${M(d)} m ${M('=')} ${M(num(d/1000))} km.`,`${M('t='+num(d/1000)+'\\div(3\\times10^{5})='+sci(mant,exp))} s.`]}
 else if(L===2){const d=pick([6,9,12,15,18,24,30,36])*1e6,v=3e5,t=d/v;exp=Math.floor(Math.log10(t)+1e-12);mant=+(t/Math.pow(10,exp)).toFixed(6);
  prompt=`Um sinal viaja à velocidade de ${M('3\\times10^{5}')} km/s.<br>Assinala a opção que apresenta o tempo, em segundos, que o sinal demora a percorrer ${M(num(d/1e6)+'\\times10^{6}')} km, em notação científica.`;sol=[`${M('t='+num(d/1e6)+'\\times10^{6}\\div(3\\times10^{5})='+sci(mant,exp))} s.`]}
 else{const a=pick([2.4,3.6,4.5,6.3,7.2,8.4]),b=pick([1.2,1.5,0.6,0.9]),ea=ri(6,10),eb=ri(-5,-2);const r=a/b,e=ea-eb;let mm=r,ee=e;while(mm>=10){mm/=10;ee++}while(mm<1){mm*=10;ee--}mant=+mm.toFixed(6);exp=ee;
  prompt=`Assinala a opção que apresenta o valor da expressão ${M(`\\dfrac{${num(a)}\\times10^{${ea}}}{${num(b)}\\times10^{${eb}}}`)} em notação científica.`;sol=[`${M(`${num(a)}\\div${num(b)}=${num(r)}`)} e ${M(`10^{${ea}}\\div10^{${eb}}=10^{${e}}`)}.`,`${M('='+sci(mant,exp))}.`]}
 const ok=sci(mant,exp);const wr=[sci(mant,exp+1),sci(mant,exp-1),sci(mant,-exp),`${num(mant*10)}\\times10^{${exp-1}}`];
 if(!(mant>=1&&mant<10))return G[7](L);const mc=mcFrom(ok,wr);return {kind:'mc',prompt,...mc,sol}};
/* ───── utilitários extra ───── */
const pf=(a,b,c)=>{let s='';const t=(co,v)=>{if(!co)return;const ab=Math.abs(co);s+=(co<0?'-':(s?'+':''))+((ab===1&&v)?'':ab)+v};t(a,'x^2');t(b,'x');t(c,'');return s||'0'};
const med=a=>{const n=a.length,m=n>>1;return n%2?a[m]:(a[m-1]+a[m])/2};
const five=a=>{a=[...a].sort((x,y)=>x-y);const n=a.length,h=n>>1;return [a[0],med(a.slice(0,h)),med(a),med(a.slice(n%2?h+1:h)),a[n-1]]};
const bpSvg=(t,lo,hi)=>{const W=270,H=74,x0=14,x1=256,sx=v=>x0+(v-lo)/(hi-lo)*(x1-x0);let s=L(x0,52,x1,52,{w:1.2});const st=(hi-lo)>40?10:5;
 for(let v=Math.ceil(lo/st)*st;v<=hi;v+=st)s+=L(sx(v),48,sx(v),56,{w:1})+T(sx(v),70,v,{s:10});
 const[mn,q1,md,q3,mx]=t;s+=L(sx(mn),24,sx(mn),38)+L(sx(mx),24,sx(mx),38)+L(sx(mn),31,sx(q1),31)+L(sx(q3),31,sx(mx),31)+`<rect x="${sx(q1)}" y="19" width="${sx(q3)-sx(q1)}" height="24" fill="#eaf0ff" stroke="#172b46" stroke-width="1.8"/>`+L(sx(md),19,sx(md),43,{w:2.6});
 return svg(W,H,s,'Diagrama de extremos e quartis')};
const barSvg=(cats,vals,xl,yl)=>{const W=300,H=190,x0=40,y0=150,mx=Math.max(...vals),top=Math.ceil(mx/ (mx>12?4:2))*(mx>12?4:2),sy=v=>y0-v/top*125,bw=Math.min(34,220/cats.length-10);let s=L(x0,y0,W-10,y0)+L(x0,y0,x0,20);
 const st=top>12?4:2;for(let v=0;v<=top;v+=st)s+=L(x0-4,sy(v),x0,sy(v),{w:1})+T(x0-8,sy(v)+4,v,{a:'end',s:10})+(v?L(x0,sy(v),W-10,sy(v),{c:'#d8e2ef',w:1}):'');
 cats.forEach((c,i)=>{const cx=x0+(i+.5)*(W-10-x0)/cats.length;s+=`<rect x="${cx-bw/2}" y="${sy(vals[i])}" width="${bw}" height="${y0-sy(vals[i])}" fill="#315ee7"/>`+T(cx,y0+16,c,{s:11})});
 s+=T((x0+W)/2,H-6,xl,{s:11})+T(12,14,yl,{a:'start',s:11});return svg(W,H,s,'Gráfico de barras')};
const tbl=(rows,head)=>`<table class="pfTbl">${head?'<tr>'+head.map(h=>`<th>${h}</th>`).join('')+'</tr>':''}${rows.map(r=>'<tr>'+r.map(c=>`<td>${c}</td>`).join('')+'</tr>').join('')}</table>`;
/* 8 · função afim + proporcionalidade inversa (desenvolvimento) */
G[8]=lv=>{let m,b,p,q,yA,k,yP,ans,ask;
 for(;;){
  if(lv===1){m=-1;b=ri(8,14);p=ri(1,3)*2}else if(lv===2){m=pick([-2,2,-3,3]);b=ri(6,14);p=ri(1,4)}else{m=pick([-1,-2,1,2,-3]);b=ri(4,16);p=ri(1,5)}
  yA=m*p+b;if(yA<=0)continue;k=p*yA;
  if(lv===3){yP=pick([3,4,5,6,7,8,9]);if(k%yP===0&&yP!==yA&&Math.random()<.5)continue;q=null;ans=frac(k,yP);ask=`a abscissa do ponto ${M('P')}, sabendo que a sua ordenada é ${M(yP)}`}
  else{q=ri(p+3,p+14);if(lv===1&&k%q===0)continue;yP=null;ans=frac(k,q);ask=`a ordenada do ponto ${M('P')}`}
  if(ans===frac(yA,1))continue;break}
 const f=`${m===1?'':m===-1?'-':m}x${b>=0?'+':'-'}${Math.abs(b)}`;
 /* figura */
 const xP=q||k/yP,yPv=k/xP,xmax=Math.max(xP,p)*1.18+1,ymax=Math.max(yA,b,yPv)*1.25+1,ox=34,oy=190,w=270,h=165,sx=v=>ox+v/xmax*w,sy=v=>oy-v/ymax*h;
 let s=arrowDef('pf8')+L(ox-6,oy,ox+w+10,oy,{m:'pf8'})+L(ox,oy+6,ox,oy-h-14,{m:'pf8'})+T(ox+w+10,oy+16,'x',{i:1})+T(ox-10,oy-h-10,'y',{i:1})+T(ox-8,oy+14,'O',{i:1});
 const xe=m<0?Math.min(xmax,-b/m):Math.min(xmax,(ymax-b)/m);s+=L(sx(0),sy(b),sx(xe),sy(m*xe+b),{c:'#315ee7',w:2.2});
 let pts=[];for(let x=Math.max(k/ymax,xmax/150);x<=xmax;x+=xmax/120)pts.push(sx(x).toFixed(1)+','+sy(k/x).toFixed(1));s+=`<polyline points="${pts.join(' ')}" fill="none" stroke="#c2410c" stroke-width="2.2"/>`;
 s+=dot(sx(p),sy(yA))+T(sx(p)+8,sy(yA)-8,'A',{i:1,a:'start'})+dot(sx(xP),sy(yPv))+T(sx(xP)+4,sy(yPv)-9,'P',{i:1,a:'start'})+T(sx(xe)-6,sy(m*xe+b)-8,'f',{i:1,c:'#315ee7',a:'end'})+T(sx(xmax*.2)+4,sy(k/(xmax*.2))-8,'g',{i:1,c:'#c2410c',a:'start'});
 const fig=svg(ox+w+30,oy+26,s,'Gráficos das funções f e g');
 const pts_=[{p:1,t:`Determina a ordenada de ${M('A')}: ${M(`f(${p})=${yA}`)}.`},{p:1,t:`Reconhece que ${M('A')} pertence ao gráfico de ${M('g')}, de equação ${M('y=\\frac{k}{x}')}.`},{p:2,t:`Determina ${M('k')}: ${M(`k=${p}\\times${yA}=${k}`)}.`},{p:1,t:`Escreve ${M(`g(x)=\\frac{${k}}{x}`)}.`},{p:2,t:lv===3?`Resolve ${M(`\\frac{${k}}{x}=${yP}`)} e obtém ${M('x='+ans)}.`:`Calcula ${M(`g(${q})=\\frac{${k}}{${q}}=${ans}`)} e apresenta a resposta.`}];
 return {kind:'dev',mode:'sum',prompt:`Na figura, estão representadas, num referencial cartesiano, parte do gráfico da função ${M('f')}, de equação ${M('y='+f)}, e parte do gráfico da função ${M('g')}, de proporcionalidade inversa.<br>O ponto ${M('A')} pertence aos gráficos das duas funções e tem abscissa ${M(p)}.<br>O ponto ${M('P')} pertence ao gráfico da função ${M('g')}${q?` e tem abscissa ${M(q)}`:''}.<br>Determina ${ask}.<br>Apresenta o valor pedido na forma de fração irredutível (ou de número inteiro), se for caso disso. Mostra como chegaste à tua resposta.`,fig,answer:M(ans),etapas:pts_,
  sol:pts_.map(e=>e.t)}};
/* 9 · área em função de x */
G[9]=lv=>{let prompt,fig,ok,wr,sol;
 if(lv===1){const p=pick([2,4]),q=pick([2,4]),a=p*p/2,c=q*q/2;ok=pf(a,0,-c);wr=[pf(2*a,0,-2*c),pf(a,0,c),pf(a,0,-q),pf(p*p,0,-c)];
  const A=`${p}x-${q}`,B=`${p}x+${q}`;prompt=`Na figura, está representado um triângulo retângulo cujos catetos medem ${M(A)} e ${M(B)}, em centímetros.<br>Assinala a opção que apresenta uma expressão da área do triângulo, em ${M('\\text{cm}^2')}.`;
  fig=svg(220,120,P([[30,100],[190,100],[30,20]],{f:'#e3dc0033'})+P([[30,100],[42,100],[42,88],[30,88]],{w:1.2})+T(110,116,B)+T(8,62,A,{a:'start',s:11}),'Triângulo retângulo');sol=[`${M(`\\text{Área}=\\frac{(${A})(${B})}{2}=\\frac{${pf(p*p,0,-q*q)}}{2}=${ok}`)}.`]}
 else if(lv===2){const a=ri(1,3),b=pick([-3,-2,-1,1,2,3,4]),c=ri(1,3),d=pick([-3,-2,-1,2,3,5]);ok=pf(a*c,a*d+b*c,b*d);
  wr=[pf(2*a*c,2*(a*d+b*c),2*b*d),pf(a*c,0,b*d),pf(a*c,a*d-b*c,b*d),pf(a*c,a*d+b*c,-b*d),pf(a*c,a*d+b*c,b*d+1)];
  const A=`${2*a}x${b<0?'-':'+'}${2*Math.abs(b)}`,B=`${c}x${d<0?'-':'+'}${Math.abs(d)}`;prompt=`Na figura, está representado um triângulo retângulo cujos catetos medem ${M(A)} e ${M(B)}, em centímetros.<br>Assinala a opção que apresenta uma expressão da área do triângulo, em ${M('\\text{cm}^2')}.`;
  fig=svg(220,120,P([[30,100],[190,100],[30,20]],{f:'#e3dc0033'})+P([[30,100],[42,100],[42,88],[30,88]],{w:1.2})+T(110,116,B)+T(8,62,A,{a:'start',s:11}),'Triângulo retângulo');sol=[`${M(`\\text{Área}=\\frac{(${A})(${B})}{2}=(${a}x${b<0?'-':'+'}${Math.abs(b)})(${B})=${ok}`)}.`]}
 else{const a=ri(2,5),b=ri(1,a-1);ok=pf(0,2*(a+b),a*a-b*b);wr=[pf(0,0,a*a-b*b),pf(0,2*(a-b),a*a-b*b),pf(0,2*(a+b),a*a+b*b),pf(0,(a+b),a*a-b*b),pf(2,0,a*a-b*b)];
  prompt=`Na figura, estão representados dois quadrados: um de lado ${M(`x+${a}`)} e outro, sombreado a branco no interior do primeiro, de lado ${M(`x-${b}`)}, ambos em centímetros.<br>Assinala a opção que apresenta uma expressão da área da região a cinzento, em ${M('\\text{cm}^2')}.`;
  fig=svg(200,170,`<rect x="20" y="10" width="150" height="150" fill="#cbd5e1" stroke="#172b46" stroke-width="1.8"/><rect x="20" y="10" width="${150*(0.62)}" height="${150*0.62}" fill="#fff" stroke="#172b46" stroke-width="1.8"/>`+T(95,172,'x+'+a,{s:11})+T(20+75*0.62,10+150*.62+14,'x-'+b,{s:11}),'Dois quadrados');
  sol=[`${M(`(x+${a})^2-(x-${b})^2=x^2+${2*a}x+${a*a}-x^2+${2*b}x-${b*b}=${ok}`)}.`]}
 const mc=mcFrom(ok,wr);return {kind:'mc',prompt,fig,...mc,sol}};
/* 10 · crítica estatística (desenvolvimento, 2 tópicos) */
G[10]=lv=>{let prompt,fig='',tops,sol,answer;
 if(lv===1){const base=pick([100,200,500]),st=pick([20,40,100]),vA=base+st*ri(1,2),vB=base+3*(vA-base);if(vB>base+4*st+2*st)return G[10](lv);const real=(vB/vA);
  const top=base+Math.ceil((vB-base)/st+1)*st,sy=v=>150-(v-base)/(top-base)*120;let s=L(50,150,260,150)+L(50,150,50,20);
  for(let v=base;v<=top;v+=st)s+=L(46,sy(v),50,sy(v),{w:1})+T(42,sy(v)+4,v,{a:'end',s:10});
  [['Empresa A',vA,100],['Empresa B',vB,190]].forEach(([n,v,x])=>{s+=`<rect x="${x-26}" y="${sy(v)}" width="52" height="${150-sy(v)}" fill="#315ee7"/>`+T(x,168,n,{s:11})});s+=T(20,14,'Vendas (milhares de euros)',{a:'start',s:11});
  fig=svg(280,178,s,'Gráfico de barras com eixo vertical que não começa em zero');
  prompt=`Num jornal, foi publicado o gráfico da figura, que compara as vendas de duas empresas, ${M('A')} e ${M('B')}, em milhares de euros.<br>Com base neste gráfico, um leitor afirmou: «A empresa ${M('B')} vendeu o triplo da empresa ${M('A')}.»<br>Concordas com a afirmação do leitor? Justifica a tua resposta, com base no gráfico apresentado.`;
  tops=[`Identifica que o eixo vertical não começa em zero (a altura das barras não é proporcional aos valores).`,`Compara os valores reais, concluindo que a empresa ${M('B')} vendeu cerca de ${M(num(real))} vezes o que vendeu a empresa ${M('A')} (${M(vB)} e ${M(vA)}), isto é, não vendeu o triplo.`];
  sol=[`A afirmação não está correta. O eixo vertical começa em ${M(base)}, o que faz a barra de ${M('B')} parecer o triplo da de ${M('A')}.`,`Os valores reais são ${M(vB)} e ${M(vA)}: ${M(`\\frac{${vB}}{${vA}}\\approx${num(real)}`)}.`]}
 else if(lv===2){const w=[...Array(7)].map(()=>ri(9,12)*100),ex=ri(45,70)*100,all=[...w,ex],mean=all.reduce((a,b)=>a+b)/8,md=med([...all].sort((a,b)=>a-b));
  fig=tbl([all.map(x=>x)],all.map((_,i)=>`Func. ${i+1}`));
  prompt=`Numa pequena empresa, os salários mensais, em euros, dos oito funcionários são os que constam da tabela.<br>O diretor afirmou: «O salário médio da empresa é de ${M(num(mean)+'\\text{ €}')}, pelo que a maioria dos funcionários recebe um salário próximo deste valor.»<br>Concordas com o diretor? Justifica a tua resposta.`;
  tops=[`Calcula a média (${M(num(mean))}) e conclui que a maioria dos funcionários (${M(7)} em ${M(8)}) recebe um salário muito inferior à média.`,`Explica que o valor extremo (${M(ex)}) faz aumentar a média, sendo a mediana (${M(num(md))}) mais representativa do salário habitual.`];
  sol=[`${M(`\\text{média}=${num(mean)}`)}: sete dos oito salários são inferiores a este valor.`,`O salário de ${M(ex)} € eleva a média; a mediana é ${M(num(md))} €, mais representativa.`]}
 else{const nA=pick([40,50,60]),nB=pick([300,400,500]),pa=pick([40,45,50,60]),pb=pick([20,25,30,35]),cA=nA*pa/100,cB=nB*pb/100;if(cA>=cB||!Number.isInteger(cA)||!Number.isInteger(cB))return G[10](lv);
  fig=tbl([['Escola A',nA,pa+' %'],['Escola B',nB,pb+' %']],['','N.º de alunos','Alunos que vão a pé']);
  prompt=`Foi feito um inquérito a duas escolas, ${M('A')} e ${M('B')}, sobre o meio de transporte utilizado para ir para a escola. Os resultados estão na tabela.<br>Com base nestes dados, um aluno afirmou: «Como a percentagem de alunos que vão a pé é maior na escola ${M('A')}, vão a pé mais alunos na escola ${M('A')} do que na escola ${M('B')}.»<br>Concordas com a afirmação do aluno? Justifica a tua resposta.`;
  tops=[`Refere que uma percentagem maior não implica um número de alunos maior, por as escolas terem números de alunos diferentes.`,`Calcula o número de alunos que vão a pé em cada escola (${M(cA)} na escola ${M('A')} e ${M(cB)} na escola ${M('B')}) e conclui que são mais na escola ${M('B')}.`];
  sol=[`${M(`${pa}\\,\\%\\times${nA}=${cA}`)} e ${M(`${pb}\\,\\%\\times${nB}=${cB}`)}.`,`Vão a pé mais alunos na escola ${M('B')}, apesar de a percentagem ser menor.`]}
 return {kind:'dev',mode:'levels',prompt,fig,tops,sol,answer:''}};
/* 11 · diagrama de extremos e quartis */
G[11]=lv=>{let data,hdr;
 if(lv===1){const n=11;data=[...Array(n)].map(()=>ri(12,48));hdr=()=>{const st={};data.slice().sort((a,b)=>a-b).forEach(v=>(st[Math.floor(v/10)]=st[Math.floor(v/10)]||[]).push(v%10));return `<table class="pfTbl pfStem"><tr><th>Ramo</th><th>Folhas</th></tr>${Object.keys(st).map(k=>`<tr><td>${k}</td><td>${st[k].join(' ')}</td></tr>`).join('')}</table><small>Ramo 1 e folha 2 representam ${M('12')}.</small>`}}
 else{const n=pick([12,14]);data=[...Array(n)].map(()=>ri(10,60));hdr=()=>`<p>${data.map(x=>M(x)).join(' ; ')}</p>`}
 if(lv===3){const d=data.slice().sort((a,b)=>a-b),f=five(d);const aiq=f[3]-f[1];const mc=mcFrom(String(aiq),[f[3]-f[2],f[2]-f[1],f[4]-f[0],f[3]+f[1],aiq+2,aiq-2].map(String),x=>M(x));
  return {kind:'mc',prompt:`Foi registada a idade (em meses) de ${M(data.length)} animais de um abrigo: ${data.map(x=>M(x)).join(' ; ')}.<br>Assinala a opção que apresenta a amplitude interquartil deste conjunto de dados.`,...mc,sol:[`Ordenando: ${d.join(' ; ')}.`,`${M(`Q_1=${num(f[1])}`)}, ${M(`Q_3=${num(f[3])}`)}: ${M(`Q_3-Q_1=${num(aiq)}`)}.`]}}
 const f=five(data),lo=Math.floor((f[0]-6)/5)*5,hi=Math.ceil((f[4]+6)/5)*5,sh=()=>ri(2,5)*(Math.random()<.5?-1:1);
 const key=t=>t.join(','),wr=[];for(let i=0;i<30;i++){const t=[...f],j=pick([1,2,3,1,2,3,4]);t[j]+=sh();if(t[0]<=t[1]&&t[1]<=t[2]&&t[2]<=t[3]&&t[3]<=t[4]&&t[4]<=hi&&t[0]>=lo)wr.push(key(t))}
 const fmt=k=>bpSvg(k.split(',').map(Number),lo,hi);
 let mc;try{mc=mcFrom(key(f),wr,fmt)}catch(e){return G[11](lv)}
 return {kind:'mc',figOpts:true,prompt:`${lv===1?'Os dados do ramo-e-folhas':'Foi registado o tempo, em minutos, que cada aluno de um grupo demorou a chegar à escola:'}<div class="paperMath">${hdr()}</div>Assinala a opção que apresenta o diagrama de extremos e quartis correspondente a este conjunto de dados.`,...mc,
  sol:[`Mínimo ${M(f[0])}; ${M('Q_1='+num(f[1]))}; mediana ${M(num(f[2]))}; ${M('Q_3='+num(f[3]))}; máximo ${M(f[4])}.`]}};
/* 12 · média a partir de gráfico de barras / tabela */
G[12]=lv=>{const ages=[12,13,14,15,16,17],start=ri(0,1),cats=ages.slice(start,start+5);const fr=cats.map(()=>ri(1,8)),n=fr.reduce((a,b)=>a+b),mean=fr.reduce((s,f,i)=>s+f*cats[i],0)/n;
 const un=cats.reduce((a,b)=>a+b)/cats.length;if(Math.abs(un-mean)<0.05||n<10)return G[12](lv);
 const sortedAll=[];cats.forEach((c,i)=>{for(let j=0;j<fr[i];j++)sortedAll.push(c)});const md=med(sortedAll);
 let prompt,ans,sol,wr;
 if(lv<3){ans=mean;prompt=`No gráfico de barras, está representada a distribuição das idades, em anos, dos ${M(n)} alunos de um clube.<br>Assinala a opção que apresenta a média das idades destes alunos, arredondada às décimas.`;
  wr=[un,md,Math.max(...fr),(Math.max(...cats)+Math.min(...cats))/2,mean+0.4,mean-0.4];sol=[`${M(`\\frac{${cats.map((c,i)=>fr[i]+'\\times'+c).join('+')}}{${n}}\\approx${num(+mean.toFixed(1))}`)}.`]}
 else{const z=ri(11,18);ans=(mean*n+z)/(n+1);prompt=`No gráfico de barras, está representada a distribuição das idades, em anos, dos ${M(n)} alunos de um clube.<br>Entrou para o clube mais um aluno, com ${M(z)} anos.<br>Assinala a opção que apresenta a média das idades dos alunos do clube depois desta entrada, arredondada às décimas.`;
  wr=[mean,(mean+z)/2,un,ans+0.5,ans-0.5];sol=[`Soma das idades: ${M(num(mean*n))}; com o novo aluno: ${M(num(mean*n+z))}.`,`${M(`\\frac{${num(mean*n+z)}}{${n+1}}\\approx${num(+ans.toFixed(1))}`)}.`]}
 const r=x=>String(+x.toFixed(1)),mc=mcFrom(r(ans),wr.map(r),x=>M(num(+x)));
 return {kind:'mc',prompt,fig:barSvg(cats.map(String),fr,'Idade (anos)','N.º de alunos'),...mc,sol}};
/* 13 · probabilidade em tabela de dupla entrada */
G[13]=lv=>{const a=ri(3,12),b=ri(3,12),c=ri(3,12),d=ri(3,12),t=a+b+c+d;
 // linhas: rapazes (a gosta, b não), raparigas (c gosta, d não)
 let ok,wr,q;
 if(lv===1){ok=frac(c,t);q=`seja uma rapariga que gosta de ler`;wr=[frac(a,t),frac(c,c+d),frac(c,a+c),frac(d,t),frac(c+d,t)]}
 else if(lv===2){ok=frac(a,a+b);q=`seja um rapaz, sabendo que a pessoa escolhida gosta de ler`.replace('seja um rapaz, sabendo que a pessoa escolhida gosta de ler','gosta de ler, sabendo que é um rapaz');wr=[frac(a,t),frac(a,a+c),frac(b,a+b),frac(a+b,t),frac(a,b)]}
 else{ok=frac(t-d,t);q=`seja um rapaz ou goste de ler`;/* rapaz ou gosta: a+b+c */wr=[frac(a+b,t),frac(a+c,t),frac(d,t),frac(a+b+c+d-a,t),frac(a,t)];ok=frac(a+b+c,t)}
 if(wr.includes(ok)&&new Set(wr.filter(x=>x!==ok)).size<3)return G[13](lv);
 const mc=mcFrom(ok,wr.filter(x=>x!==ok),x=>M(x));
 return {kind:'mc',prompt:`Num grupo de ${M(t)} jovens, foi perguntado se gostavam de ler. As respostas estão na tabela.${tbl([['Rapazes',a,b],['Raparigas',c,d]],['','Gostam de ler','Não gostam de ler'])}Escolhe-se, ao acaso, um dos jovens do grupo.<br>Assinala a opção que apresenta a probabilidade de ${lv===2?'a pessoa escolhida '+q:'a pessoa escolhida '+q}, como fração irredutível.`.replace('a pessoa escolhida gosta de ler, sabendo que é um rapaz','a pessoa escolhida gostar de ler, sabendo que é um rapaz'),...mc,
  sol:[lv===1?`Casos favoráveis: ${M(c)}; casos possíveis: ${M(t)}. ${M(`P=${ok}`)}.`:lv===2?`Há ${M(a+b)} rapazes e, destes, ${M(a)} gostam de ler: ${M(`P=${ok}`)}.`:`Casos favoráveis: ${M(a+'+'+b+'+'+c+'='+(a+b+c))}; casos possíveis: ${M(t)}. ${M(`P=${ok}`)}.`]}};
/* 14 · percentagens */
G[14]=lv=>{let prompt,ok,wr,sol;const pc=x=>String(+x.toFixed(2)).replace('.',',')+' %';
 if(lv===1){const a=ri(25,45),b=ri(20,35),c=ri(4,Math.min(a,b)-3);prompt=`Numa escola, ${M(a+'\\,\\%')} dos alunos praticam futebol, ${M(b+'\\,\\%')} praticam voleibol e ${M(c+'\\,\\%')} praticam as duas modalidades.<br>Assinala a opção que apresenta a percentagem de alunos que praticam apenas futebol.`;
  ok=pc(a-c);wr=[pc(a),pc(a+b-c),pc(a-b),pc(b-c),pc(a+c)];sol=[`Os ${M(c+'\\,\\%')} que praticam as duas modalidades já estão contados nos ${M(a+'\\,\\%')} do futebol: ${M(`${a}-${c}=${a-c}`)} %.`]}
 else if(lv===2){const p=pick([10,20,25,30,50]),q=pick([10,20,25,40,50]);const net=(100+p)*(100-q)/100-100;if(Math.abs(net)<0.01)return G[14](lv);
  const txt=n=>(n>0?'Aumentou ':'Diminuiu ')+pc(Math.abs(n));ok=txt(net);wr=[txt(p-q),txt(-net),(p-q)===net?null:txt(-(p-q)),txt(net+(net>0?1:-1)*2.5)].filter(Boolean);
  prompt=`O preço de um artigo sofreu um aumento de ${M(p+'\\,\\%')} e, depois, uma diminuição de ${M(q+'\\,\\%')}, ambos sobre o preço em vigor.<br>Assinala a opção correta, relativamente ao preço inicial do artigo.`;sol=[`${M(`${(100+p)/100}\\times${(100-q)/100}=${num((100+p)*(100-q)/10000)}`)}: o preço final é ${M(num((100+p)*(100-q)/100)+'\\,\\%')} do inicial, pelo que ${txt(net).toLowerCase()}.`]}
 else{const N=pick([40,50,60,80,100]),a=pick([20,25,40,50,60]),b=pick([10,20,25,50]),c=pick([10,20,25,50]);const R=N*a/100,Ra=N-R,v=R*b/100+Ra*c/100;if(!Number.isInteger(v)||!Number.isInteger(R))return G[14](lv);
  prompt=`Numa turma de ${M(N)} alunos, ${M(a+'\\,\\%')} são rapazes. Usam óculos ${M(b+'\\,\\%')} dos rapazes e ${M(c+'\\,\\%')} das raparigas.<br>Assinala a opção que apresenta o número de alunos da turma que usam óculos.`;
  ok=String(v);wr=[R*b/100,Ra*c/100,(N*(b+c)/200),N*b/100+N*c/100,v+2,v-2].map(String);sol=[`Rapazes: ${M(R)}; raparigas: ${M(Ra)}.`,`${M(`${R}\\times${b/100}+${Ra}\\times${c/100}=${R*b/100}+${Ra*c/100}=${v}`)}.`]}
 const mc=mcFrom(ok,wr.filter(x=>x!==ok),lv===3?x=>M(x):x=>x);return {kind:'mc',prompt,...mc,sol}};
/* 15 · reflexão deslizante */
G[15]=lv=>{const W=12,H=9,s=22,ox=14,oy=20,horiz=false;
 for(let tr=0;tr<400;tr++){
  const U=horiz?H:W,V=horiz?W:H; // u: perpendicular ao eixo, v: ao longo do eixo
  const k=ri(3,U-3),au=ri(1,U-1),bu=ri(1,U-1),av=ri(2,V-2),bv=ri(2,V-2);if(au===k||bu===k||au===bu||av===bv||(au-k)*(bu-k)<0)continue;
  const dv=(Math.random()<.5?-1:1)*ri(2,lv===3?5:4);
  const mk=(u,v)=>horiz?[v,u]:[u,v];
  const refl=(u)=>2*k-u,segs={ok:[[refl(au),av+dv],[refl(bu),bv+dv]],a:[[refl(au),av],[refl(bu),bv]],b:[[au,av+dv],[bu,bv+dv]],c:[[refl(au),av-dv],[refl(bu),bv-dv]],d:[[2*(k+(k<U/2?1:-1))-au,av+dv],[2*(k+(k<U/2?1:-1))-bu,bv+dv]]};
  const ins=(p)=>p[0]>=1&&p[0]<=U-1&&p[1]>=1&&p[1]<=V-1;let bad=false;for(const key in segs)for(const p of segs[key])if(!ins(p))bad=true;if(bad)continue;
  const sig=key=>segs[key].map(p=>p.join(':')).join('|');const sigs=new Set(Object.keys(segs).map(sig));if(sigs.size<5)continue;
  const wkeys=shuffle(['a','b','c','d']).slice(0,3),order=shuffle(['ok',...wkeys]),names=[['C','D'],['E','F'],['G','H'],['I','J']];
  const X=p=>ox+mk(...p)[0]*s,Y=p=>oy+(H-mk(...p)[1])*s;
  let g='';for(let i=0;i<=W;i++)g+=L(ox+i*s,oy,ox+i*s,oy+H*s,{c:'#e2e8f0',w:1});for(let j=0;j<=H;j++)g+=L(ox,oy+j*s,ox+W*s,oy+j*s,{c:'#e2e8f0',w:1});
  g+=horiz?L(ox,oy+(H-k)*s,ox+W*s,oy+(H-k)*s,{d:'6 4',w:2,c:'#c2410c'})+T(ox+W*s-6,oy+(H-k)*s-5,'r',{i:1,a:'end',c:'#c2410c'}):L(ox+k*s,oy,ox+k*s,oy+H*s,{d:'6 4',w:2,c:'#c2410c'})+T(ox+k*s+7,oy+10,'r',{i:1,a:'start',c:'#c2410c'});
  const A=mk(au,av),B=mk(bu,bv);g+=L(ox+A[0]*s,oy+(H-A[1])*s,ox+B[0]*s,oy+(H-B[1])*s,{w:3.2,c:'#315ee7'})+dot(ox+A[0]*s,oy+(H-A[1])*s,'#315ee7')+dot(ox+B[0]*s,oy+(H-B[1])*s,'#315ee7')+T(ox+A[0]*s-7,oy+(H-A[1])*s-6,'A',{i:1})+T(ox+B[0]*s+8,oy+(H-B[1])*s-6,'B',{i:1});
  const cols=['#16a34a','#c2410c','#7c3aed','#0e7490'];let lab={};
  order.forEach((key,i)=>{const sg=segs[key].map(p=>mk(...p)),[n1,n2]=names[i];g+=L(ox+sg[0][0]*s,oy+(H-sg[0][1])*s,ox+sg[1][0]*s,oy+(H-sg[1][1])*s,{w:2.6,c:cols[i]})+T(ox+sg[0][0]*s+(sg[0][0]>sg[1][0]?9:-9)*(horiz?0:1),oy+(H-sg[0][1])*s-7,n1,{i:1,c:cols[i]})+T(ox+sg[1][0]*s+(sg[0][0]>sg[1][0]?-9:9)*(horiz?0:1),oy+(H-sg[1][1])*s-7,n2,{i:1,c:cols[i]});lab[key]=`[${n1}${n2}]`});
  /* vetor */
  const vx=ox+W*s+40,vdx=horiz?dv:0,vdy=horiz?0:dv;g+=arrowDef('pf15');
  if(horiz)g+=L(ox+W*s+8,oy+H*s/2,ox+W*s+8+dv*s*.8,oy+H*s/2,{m:'pf15',w:2.2})+T(ox+W*s+8+dv*s*.4,oy+H*s/2-8,'u',{i:1,b:1});
  else g+=L(vx,oy+H*s/2+dv*s/2,vx,oy+H*s/2-dv*s/2,{m:'pf15',w:2.2})+T(vx+12,oy+H*s/2,'u',{i:1,b:1});
  const fig=svg(ox+W*s+(horiz?50:70),oy+H*s+10,g,'Segmento [AB], reta r e vetor u');
  const mc=mcFrom(lab.ok,['a','b','c','d'].filter(x=>wkeys.includes(x)).map(x=>lab[x]),x=>M(x));
  return {kind:'mc',prompt:`Na figura, estão representados, numa quadrícula, o segmento de reta ${M('[AB]')}, a reta ${M('r')} e o vetor ${M('\\vec{u}')}. A reta ${M('r')} é paralela ao vetor ${M('\\vec{u}')}.<br>Considera a reflexão deslizante de eixo ${M('r')} e vetor ${M('\\vec{u}')}.<br>Assinala a opção que apresenta a imagem do segmento ${M('[AB]')} por meio desta reflexão deslizante.`,fig,...mc,
   sol:[`Numa reflexão deslizante, aplica-se a reflexão de eixo ${M('r')} e, a seguir, a translação associada ao vetor ${M('\\vec{u}')}.`,`A imagem de ${M('[AB]')} é o segmento ${M(lab.ok)}.`]}}
 return G[15](lv)};
/* 16 · volume de tronco de cone / semelhança */
G[16]=lv=>{
 if(lv>=2&&Math.random()<.5){ /* semelhança: perímetros, áreas, volumes */
  const k=pick(lv===2?[2,3,4]:[2,3,5]),P1=ri(3,9)*4,A1=ri(2,9)*6;
  if(lv===2){const ok=A1*k*k;const mc=mcFrom(String(ok),[A1*k,A1*k*k*k,A1+k*k,A1*k*k+k,P1*k*k].map(String),x=>M(x));
   return {kind:'mc',prompt:`Os polígonos ${M('[ABCDE]')} e ${M('[FGHIJ]')} são semelhantes. O perímetro de ${M('[FGHIJ]')} é ${M(k)} vezes o perímetro de ${M('[ABCDE]')}.<br>A área de ${M('[ABCDE]')} é ${M(A1)} ${M('\\text{cm}^2')}.<br>Assinala a opção que apresenta a área de ${M('[FGHIJ]')}, em ${M('\\text{cm}^2')}.`,...mc,sol:[`A razão de semelhança é ${M(k)}; a razão entre as áreas é ${M(k+'^2='+k*k)}.`,`${M(`${A1}\\times${k*k}=${ok}`)}.`]}}
  const V1=ri(2,9)*3,ok=V1*k*k*k;const mc=mcFrom(String(ok),[V1*k,V1*k*k,V1+k*k*k,V1*k*k*k+k,V1*(k+1)].map(String),x=>M(x));
  return {kind:'mc',prompt:`Duas pirâmides, ${M('P_1')} e ${M('P_2')}, são semelhantes. A aresta da base de ${M('P_2')} é ${M(k)} vezes a aresta correspondente de ${M('P_1')}.<br>O volume de ${M('P_1')} é ${M(V1)} ${M('\\text{cm}^3')}.<br>Assinala a opção que apresenta o volume de ${M('P_2')}, em ${M('\\text{cm}^3')}.`,...mc,sol:[`A razão entre os volumes é ${M(k+'^3='+k*k*k)}.`,`${M(`${V1}\\times${k*k*k}=${ok}`)}.`]}}
 const R=pick([2,3,4]),kk=lv===3?pick([2,4,5,7,8]):pick([3,6,9,12]),co=lv===3?frac(kk,3):frac(kk,3);
 const lead=co==='1'?'':co+'\\pi';const ex=(c,body)=>`${c==='1'?'\\pi':c+'\\pi'}${body}`;
 const ok=`${co==='1'?'':co}\\pi\\left(${R**3}-r^3\\right)`,wr=[`${co==='1'?'':co}\\pi\\left(${R}-r\\right)^3`,`${co==='1'?'':co}\\pi\\left(${R**3}-r\\right)^3`,`${co==='1'?'':co}\\pi\\left(${R*R}-r^2\\right)`,`${kk}\\pi\\left(${R**3}-r^3\\right)`,`${co==='1'?'':co}\\pi\\left(${R**3}+r^3\\right)`];
 const H=kk*R,sc=70/R/ (H/ R/2<1?1:1);const cw=R*26,ch=Math.min(130,H*8);const cx=120,by=165,top=by-ch;const r1=cw*.45,hs=ch*.45;
 const fig=svg(240,185,`<path d="M${cx-cw},${by} L${cx-r1},${by-ch+ch*0.0} L${cx+r1},${by-ch+ch*0.0} L${cx+cw},${by} A${cw},12 0 0 1 ${cx-cw},${by} Z" fill="#cbd5e1" stroke="#172b46" stroke-width="1.8" opacity=".0"/>`+
  `<path d="M${cx-cw},${by} L${cx-r1},${by-ch*.62} L${cx+r1},${by-ch*.62} L${cx+cw},${by}" fill="#e8eefc" stroke="#172b46" stroke-width="1.8"/><ellipse cx="${cx}" cy="${by}" rx="${cw}" ry="11" fill="#dbe5fb" stroke="#172b46" stroke-width="1.8"/><ellipse cx="${cx}" cy="${by-ch*.62}" rx="${r1}" ry="${r1*.28}" fill="#fff" stroke="#172b46" stroke-width="1.8"/>`+
  L(cx,by-ch*.62,cx+r1,by-ch*.62,{d:'3 3',w:1.2})+T(cx+r1/2,by-ch*.62+13,'r',{i:1,s:12})+L(cx,by,cx+cw,by,{d:'3 3',w:1.2})+T(cx+cw/2,by+4,R,{s:12}),'Tronco de cone');
 const mc=mcFrom(ok,wr);return {kind:'mc',prompt:`Na figura, está representado um tronco de cone, que se obtém de um cone de raio da base ${M(R)} cm e altura ${M(H)} cm, retirando-lhe um cone semelhante de raio da base ${M('r')} cm (com ${M('0\\lt r\\lt '+R)}).<br>Assinala a opção que apresenta o volume do tronco de cone, em ${M('\\text{cm}^3')}, em função de ${M('r')}.<br><small>Volume do cone: ${M('\\frac{1}{3}\\pi r^2h')}.</small>`,fig,...mc,
  sol:[`Cone maior: ${M(`V=\\frac13\\pi\\times${R}^2\\times${H}=${frac(R*R*H,3)}\\pi`)}.`,`O cone retirado é semelhante, com razão ${M(`\\frac{r}{${R}}`)}: a altura é ${M(`${kk}r`)} e o volume ${M(`\\frac13\\pi r^2\\times${kk}r=${frac(kk,3)==='1'?'':frac(kk,3)}\\pi r^3`)}.`,`${M('V='+ok)}.`]}};
/* 17 · circunferência */
G[17]=lv=>{const cx=110,cy=100,R=78,pt=a=>[cx+R*Math.cos(a*Math.PI/180),cy-R*Math.sin(a*Math.PI/180)],f=a=>a.map(v=>v.toFixed(1)).join(',');let g=C(cx,cy,R),prompt,ans,wr,sol;
 const lab=(a,n,dx=0,dy=0)=>{const p=pt(a),o=pt(a);const q=[cx+(R+14)*Math.cos(a*Math.PI/180),cy-(R+14)*Math.sin(a*Math.PI/180)+4];return dot(p[0],p[1])+T(q[0]+dx,q[1]+dy,n,{i:1})};
 if(lv===1){const al=ri(20,60),A=100,B=A+2*al,Cc=250;const a=pt(A),b=pt(B),c=pt(Cc);g+=L(...a,...b)+L(...b,...c)+L(...c,...a)+lab(A,'A')+lab(B,'B')+lab(Cc,'C');
  prompt=`Na figura, os pontos ${M('A')}, ${M('B')} e ${M('C')} pertencem à circunferência. Sabe-se que o ângulo inscrito ${M('ACB')} tem amplitude ${M(al+'^\\circ')}.<br>Assinala a opção que apresenta a amplitude do arco ${M('AB')} que não contém o ponto ${M('C')}.`;ans=2*al;wr=[al,180-al,360-2*al,al+90];sol=[`A amplitude de um ângulo inscrito é metade da amplitude do arco compreendido entre os seus lados.`,`${M(`2\\times${al}^\\circ=${ans}^\\circ`)}.`]}
 else if(lv===2){const be=ri(25,60),Bt=200,D=Bt+2*be;const b=pt(Bt),d=pt(D),th=Bt*Math.PI/180,t=[b[0]-70*Math.sin(th),b[1]-70*Math.cos(th)],t2=[b[0]+70*Math.sin(th),b[1]+70*Math.cos(th)];
  g+=L(...t2,...t,{w:1.6,c:'#c2410c'})+L(...b,...d)+lab(Bt,'B')+lab(D,'D')+T(t[0]+(t[0]>b[0]?6:-6),t[1]-4,'T',{i:1,c:'#c2410c'});
  prompt=`Na figura, a reta ${M('BT')} é tangente à circunferência no ponto ${M('B')} e o ponto ${M('D')} pertence à circunferência. Sabe-se que o ângulo ${M('TBD')}, formado pela tangente e pela corda ${M('[BD]')}, tem amplitude ${M(be+'^\\circ')}.<br>Assinala a opção que apresenta a amplitude do arco ${M('BD')} contido no ângulo ${M('TBD')}.`;ans=2*be;wr=[be,180-be,360-2*be,2*be+10];sol=[`O ângulo formado por uma tangente e uma corda tem amplitude igual a metade do arco compreendido entre os seus lados.`,`${M(`2\\times${be}^\\circ=${ans}^\\circ`)}.`]}
 else{const x=pick([60,70,80,90,100]),y=pick([40,50,60,70,80]),ab=ri(50,90),A=90,B=A+ab,Cc=B+x,Dd=Cc+y;if(ab+x+y>330)return G[17](lv);const ps=[A,B,Cc,Dd].map(pt);
  g+=P(ps)+L(...ps[0],...ps[2],{d:'4 3',w:1.2})+lab(A,'A')+lab(B,'B')+lab(Cc,'C')+lab(Dd,'D');
  prompt=`Na figura, o quadrilátero ${M('[ABCD]')} está inscrito numa circunferência. Sabe-se que o arco ${M('BC')} tem amplitude ${M(x+'^\\circ')} e que o arco ${M('CD')} tem amplitude ${M(y+'^\\circ')}.<br>Assinala a opção que apresenta a amplitude do ângulo ${M('BAD')}.`;ans=(x+y)/2;wr=[x+y,ans+10,180-ans,x/2,y/2];sol=[`O ângulo ${M('BAD')} é inscrito e compreende o arco ${M('BCD')}, de amplitude ${M(`${x}^\\circ+${y}^\\circ=${x+y}^\\circ`)}.`,`${M(`${x+y}^\\circ\\div2=${ans}^\\circ`)}.`]}
 const fm=v=>M(num(v)+'^\\circ'),mc=mcFrom(String(ans),wr.map(String).filter(x=>x!==String(ans)),x=>fm(+x));
 return {kind:'mc',prompt,fig:svg(240,205,g,'Circunferência'),...mc,sol}};
/* 18 · lugares geométricos */
G[18]=lv=>{const x0=20,y0=20,Wd=200,Hd=120,A=[x0,y0+Hd],B=[x0+Wd,y0+Hd],Cc=[x0+Wd,y0],D=[x0,y0];
 const types=lv===1?['med']:['med','bis'];const ty=pick(types),near=pick([0,1]),inside=Math.random()<(lv===3?.5:.7);
 const rr=130;let poly;
 if(ty==='med')poly=near===0?[A,[x0+Wd/2,y0+Hd],[x0+Wd/2,y0],D]:[[x0+Wd/2,y0+Hd],B,Cc,[x0+Wd/2,y0]];
 else poly=near===0?[A,B,Cc,[x0+Hd,y0]]:[A,[x0+Hd,y0],D];
 /* near=0: mais perto de A (med) / do lado [AB] (bis) */
 let g=`<defs><clipPath id="pfc"><circle cx="${A[0]}" cy="${A[1]}" r="${rr}"/></clipPath><clipPath id="pfr"><rect x="${x0}" y="${y0}" width="${Wd}" height="${Hd}"/></clipPath></defs>`;
 const pp=`<polygon points="${poly.map(p=>p.join(',')).join(' ')}" fill="#94a3b8" opacity=".75"/>`;
 g+=`<g clip-path="url(#pfr)">`+(inside?`<g clip-path="url(#pfc)">${pp}</g>`:`${pp}<circle cx="${A[0]}" cy="${A[1]}" r="${rr}" fill="#fff"/>`)+`</g>`;
 g+=`<rect x="${x0}" y="${y0}" width="${Wd}" height="${Hd}" fill="none" stroke="#172b46" stroke-width="2"/><g clip-path="url(#pfr)"><circle cx="${A[0]}" cy="${A[1]}" r="${rr}" fill="none" stroke="#172b46" stroke-width="1.6" stroke-dasharray="5 4"/></g>`+T(A[0]-8,A[1]+14,'A',{i:1})+T(B[0]+8,B[1]+14,'B',{i:1})+T(Cc[0]+8,Cc[1]-6,'C',{i:1})+T(D[0]-8,D[1]-6,'D',{i:1})+T(A[0]+14,A[1]-6,'',{});
 const c1=ty==='med'?[near===0?'estão mais próximos de A do que de B':'estão mais próximos de B do que de A',near===0?'estão mais próximos de B do que de A':'estão mais próximos de A do que de B']:[near===0?'estão mais próximos do lado [AB] do que do lado [AD]':'estão mais próximos do lado [AD] do que do lado [AB]',near===0?'estão mais próximos do lado [AD] do que do lado [AB]':'estão mais próximos do lado [AB] do que do lado [AD]'];
 const c2=inside?['estão no interior da circunferência de centro em A','estão no exterior da circunferência de centro em A']:['estão no exterior da circunferência de centro em A','estão no interior da circunferência de centro em A'];
 const combos=[[c1[0],c2[0]],[c1[1],c2[0]],[c1[0],c2[1]],[c1[1],c2[1]]],txt=c=>`Pontos do retângulo que ${c[0]} e que ${c[1]}.`;
 const mc=mcFrom(txt(combos[0]),combos.slice(1).map(txt),x=>x);
 return {kind:'mc',prompt:`Na figura, está representado o retângulo ${M('[ABCD]')} e uma circunferência de centro no ponto ${M('A')}. A região a cinzento está sombreada.<br>Assinala a opção que carateriza o conjunto de pontos da região a cinzento (fronteiras incluídas).`,fig:svg(250,170,g,'Lugar geométrico'),...mc,
  sol:[ty==='med'?`A mediatriz de ${M('[AB]')} divide o retângulo em duas partes: a parte de ${near===0?'A':'B'} é a dos pontos mais próximos de ${near===0?'A':'B'}.`:`A bissetriz do ângulo ${M('DAB')} é o lugar dos pontos equidistantes dos lados ${M('[AB]')} e ${M('[AD]')}.`,`A região está ${inside?'dentro':'fora'} da circunferência.`]}};
/* 19 · trigonometria (trapézio isósceles) */
G[19]=lv=>{const al=pick([40,50,55,60,65,70]),l=ri(4,9)*10,B=ri(16,26)*10,rad=al*Math.PI/180,b=B-2*l*Math.cos(rad),h=l*Math.sin(rad);if(b<=10)return G[19](lv);
 const sc=Math.min(1.1,200/B),bx=30,by=130,dx=l*Math.cos(rad)*sc,hh=h*sc;
 const fig=svg(280,165,P([[bx,by],[bx+B*sc,by],[bx+B*sc-dx,by-hh],[bx+dx,by-hh]],{f:'#e8eefc'})+T(bx-6,by+14,'A',{i:1})+T(bx+B*sc+6,by+14,'B',{i:1})+T(bx+B*sc-dx+8,by-hh-5,'C',{i:1})+T(bx+dx-8,by-hh-5,'D',{i:1})+T(bx+B*sc/2,by+16,B+' cm',{s:12})+T(bx+dx/2-14,by-hh/2,l+' cm',{s:11})+T(bx+26,by-5,al+'°',{s:11,a:'start'}),'Trapézio isósceles');
 const n=x=>num(+x.toFixed(1));let ok,wr,prompt,sol;
 if(lv===1){ok=`${B}-${2*l}\\cos(${al}^\\circ)`;wr=[`${B}-${2*l}\\sin(${al}^\\circ)`,`${B}-${l}\\cos(${al}^\\circ)`,`${B}-${2*l}\\tan(${al}^\\circ)`,`${B}+${2*l}\\cos(${al}^\\circ)`];
  prompt=`Na figura, está representado o trapézio isósceles ${M('[ABCD]')}, em que ${M('\\overline{AB}='+B)} cm, ${M('\\overline{AD}=\\overline{BC}='+l)} cm e o ângulo ${M('DAB')} tem amplitude ${M(al+'^\\circ')}.<br>Assinala a opção que apresenta uma expressão do comprimento da base ${M('[CD]')}, em centímetros.`;sol=[`Cada projeção de um lado oblíquo sobre ${M('[AB]')} mede ${M(`${l}\\cos(${al}^\\circ)`)}.`,`${M(`\\overline{CD}=${ok}`)}.`]}
 else if(lv===2){ok=n(h);wr=[l*Math.cos(rad),l*Math.tan(rad),l/Math.sin(rad),l*Math.sin(rad)+2].map(x=>n(x));
  prompt=`Na figura, está representado o trapézio isósceles ${M('[ABCD]')}, em que ${M('\\overline{AB}='+B)} cm, ${M('\\overline{AD}=\\overline{BC}='+l)} cm e o ângulo ${M('DAB')} tem amplitude ${M(al+'^\\circ')}.<br>Assinala a opção que apresenta a altura do trapézio, em centímetros, arredondada às décimas.`;sol=[`${M(`h=${l}\\times\\sin(${al}^\\circ)\\approx${ok}`)} cm.`]}
 else{const area=(B+b)/2*h,sw=[(B+B-2*l*Math.sin(rad))/2*l*Math.cos(rad),(B+b)/2*l*Math.cos(rad),(B+b)*h,(B+b)/2*l];ok=n(area);wr=sw.map(n);
  prompt=`Na figura, está representado o trapézio isósceles ${M('[ABCD]')}, em que ${M('\\overline{AB}='+B)} cm, ${M('\\overline{AD}=\\overline{BC}='+l)} cm e o ângulo ${M('DAB')} tem amplitude ${M(al+'^\\circ')}.<br>Assinala a opção que apresenta a área do trapézio, em ${M('\\text{cm}^2')}, arredondada às décimas.`;sol=[`${M(`\\overline{CD}=${B}-2\\times${l}\\cos(${al}^\\circ)\\approx${n(b)}`)} e ${M(`h=${l}\\sin(${al}^\\circ)\\approx${n(h)}`)}.`,`${M(`A=\\frac{${B}+${n(b)}}{2}\\times${n(h)}\\approx${ok}`)}.`,`(Não se arredondam valores intermédios no cálculo final; por isso, o resultado pode diferir ligeiramente do obtido com os valores arredondados acima.)`]}
 const mc=mcFrom(ok,wr.filter(x=>x!==ok),lv===1?M:x=>M(x));return {kind:'mc',prompt,fig,...mc,sol}};
/* ───── geração ───── */
function validate(it){if(it.kind==='mc'){if(it.options.length!==4||new Set(it.raw).size!==4||it.correct<0)throw new Error('mc');}
 if(it.kind==='steps'){it.selects.forEach(s=>{if(new Set(s.options).size!==4)throw new Error('steps')})}}
function generate(level){level=+level||1;const items=[];
 for(let i=1;i<=19;i++){let it,t=0;for(;;){try{it=G[i](level);validate(it);break}catch(e){if(++t>300)throw new Error('item '+i+': '+e.message)}}
  it.n=i;it.dom=DOMS[i-1];it.marks=MARKS[i-1];items.push(it)}
 return items}
root.MathLabProvaFinal={generate,MARKS,DOMS,G};
})(typeof window!=='undefined'?window:globalThis);
