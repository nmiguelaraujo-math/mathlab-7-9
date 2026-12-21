/* MathLab 7–9 · Trigonometria no triângulo retângulo (9.º ano) · V1 · geradores (sem DOM; testáveis em Node) */
(function(root){'use strict';
const ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,pick=a=>a[ri(0,a.length-1)];
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=ri(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const rd=v=>Math.round(v*1e6)/1e6;
const tx=v=>{v=rd(v);return Number.isInteger(v)?String(v):String(v).replace('.','{,}')};
const tt=v=>String(rd(v)).replace('.',',');
const DEG=Math.PI/180,rad=d=>d*DEG;
const r1=v=>Math.round(v*10)/10,r2=v=>Math.round(v*100)/100;
const tieOK=(v,k)=>{const x=v*k,f=x-Math.floor(x);return Math.abs(f-0.5)>0.06};      // longe de empates de arredondamento
const SEN='\\operatorname{sen}',TG='\\operatorname{tg}',COS='\\cos';
const fnTex={sen:SEN,cos:COS,tg:TG},fnVal={sen:Math.sin,cos:Math.cos,tg:Math.tan};
const fnName={sen:'seno',cos:'cosseno',tg:'tangente'};
let uid=0;
function base(o){return Object.assign({id:'TRG-'+(++uid)+'-'+Math.random().toString(36).slice(2,6),level:1,helps:[],steps:[],figure:null,solutionFigure:null},o)}
const C={stroke:'#315ee7',fill:'#eaf0ff',q:'#d9480f',ink:'#23364b',arc:'#12805c'};
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.size||14}" text-anchor="${o.anchor||'middle'}" font-family="Arial,sans-serif" font-weight="${o.w||600}" fill="${o.fill||C.ink}">${s}</text>`;
const isQ=l=>/^x|\?/.test(String(l));
/* ───── figura: triângulo retângulo com ângulo marcado ─────
   h = cateto horizontal, v = cateto vertical (para a escala); at = 'B' (extremo da base) | 'C' (topo) */
function trigTri(o){
  let {h,v,at='B',labH='',labV='',labHyp='',ang='α',mirror=false}=o;
  if(v/h<0.34)v=0.34*h;else if(v/h>3)h=v/3;
  const W=320,H=240,pad=40,s=Math.min((W-2*pad)/h,(H-2*pad)/v);
  const X0=mirror?W-pad-(W-2*pad-h*s)/2:pad+(W-2*pad-h*s)/2,dir=mirror?-1:1,Y0=H-pad+4-(H-2*pad-v*s)/2;
  const A=[X0,Y0],B=[X0+dir*h*s,Y0],Cc=[X0,Y0-v*s];
  let g=`<polygon points="${A} ${B} ${Cc}" fill="${C.fill}" stroke="${C.stroke}" stroke-width="2.6" stroke-linejoin="round"/>`;
  const q=Math.min(13,h*s/4,v*s/4);g+=`<polyline points="${X0+dir*q},${Y0} ${X0+dir*q},${Y0-q} ${X0},${Y0-q}" fill="none" stroke="${C.ink}" stroke-width="1.5"/>`;
  const V=at==='B'?B:Cc,P=at==='B'?[A,Cc]:[A,B];
  const un=(p)=>{const dx=p[0]-V[0],dy=p[1]-V[1],n=Math.hypot(dx,dy);return[dx/n,dy/n]};
  const u1=un(P[0]),u2=un(P[1]),r=Math.max(22,Math.min(34,Math.min(h,v)*s*0.45));
  const p1=[V[0]+u1[0]*r,V[1]+u1[1]*r],p2=[V[0]+u2[0]*r,V[1]+u2[1]*r],cr=u1[0]*u2[1]-u1[1]*u2[0];
  g+=`<path d="M${p1[0]} ${p1[1]} A${r} ${r} 0 0 ${cr>0?1:0} ${p2[0]} ${p2[1]}" fill="none" stroke="${C.arc}" stroke-width="2"/>`;
  const bis=[u1[0]+u2[0],u1[1]+u2[1]],bn=Math.hypot(...bis);
  g+=T(V[0]+bis[0]/bn*(r+16),V[1]+bis[1]/bn*(r+16)+5,ang,{fill:C.arc,size:14});
  g+=T((A[0]+B[0])/2,Y0+22,labH,{fill:isQ(labH)?C.q:C.ink,size:14});
  g+=T(X0-dir*10,(A[1]+Cc[1])/2+5,labV,{fill:isQ(labV)?C.q:C.ink,size:14,anchor:mirror?'start':'end'});
  const mx=(B[0]+Cc[0])/2,my=(B[1]+Cc[1])/2;g+=T(mx+dir*12,my-10,labHyp,{fill:isQ(labHyp)?C.q:C.ink,size:14,anchor:mirror?'end':'start'});
  return `<svg class="sysGraph trigFig" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triângulo retângulo com um ângulo agudo assinalado">${g}</svg>`}
/* ───── opções ───── */
function numOptions(correct,cands,u,dec=1){
  const rr=v=>Math.round(v*Math.pow(10,dec))/Math.pow(10,dec),seen=new Set([rr(correct)]),out=[{v:rr(correct),ok:true}];
  for(const v of shuffle(cands)){const r=rr(v);if(!isFinite(r)||r<=0||seen.has(r))continue;seen.add(r);out.push({v:r,ok:false});if(out.length>=4)break}
  let k=1;const st=dec===0?1:0.1*(dec===1?1:0.1);while(out.length<4){for(const v of [correct+k*st*pick([1,2,3]),correct-k*st*pick([1,2,3])]){const r=rr(v);if(r>0&&!seen.has(r)&&out.length<4){seen.add(r);out.push({v:r,ok:false})}}k++}
  const sh=shuffle(out);return{options:sh.map(o=>`${tt(o.v)}${u?' '+u:''}`),correct:sh.findIndex(o=>o.ok),text:true}}
function choose(correctStr,wrongs){const seen=new Set([correctStr]),out=[{s:correctStr,ok:true}];
  for(const w of shuffle(wrongs)){if(seen.has(w))continue;seen.add(w);out.push({s:w,ok:false});if(out.length>=4)break}
  const sh=shuffle(out);return{options:sh.map(o=>o.s),correct:sh.findIndex(o=>o.ok),html:true}}
const UN=['cm','m','dm'];
const ANG1=[20,25,30,35,40,50,55,60,65,70],ANG=[15,18,22,25,28,32,35,38,42,48,52,58,62,67,72,75];
/* lados de um triângulo definido por θ e pela hipotenusa: oposto, adjacente, hipotenusa (usado só para desenhar/escala) */
const geo=(th,hyp)=>({opp:hyp*Math.sin(rad(th)),adj:hyp*Math.cos(rad(th)),hyp});
/* relações: ratio → [num, den] entre {opp,adj,hyp} */
const REL={sen:['opp','hyp'],cos:['adj','hyp'],tg:['opp','adj']};
const WORD={opp:'cateto oposto',adj:'cateto adjacente',hyp:'hipotenusa'};

/* ───── calcular lados ───── */
function qSide(level){
  const th=pick(level===1?ANG1:ANG),u=pick(UN);
  const rel=pick(['sen','cos','tg']),[nu,de]=REL[rel];
  const mulCase=level===1?true:Math.random()<.5; // incógnita no numerador (multiplicar) ou no denominador (dividir)
  const unk=mulCase?nu:de,giv=mulCase?de:nu;
  let g=ri(level===1?5:6,level===3?40:25);
  const val=fnVal[rel](rad(th));let x=mulCase?g*val:g/val;
  if(!tieOK(x,10)||x>150||x<1)return qSide(level);
  // geometria independente para a figura
  const scaleHyp=unk==='hyp'?x:giv==='hyp'?g:(unk==='opp'||giv==='opp')?(unk==='opp'?x:g)/Math.sin(rad(th)):(unk==='adj'?x:g)/Math.cos(rad(th));
  const G=geo(th,scaleHyp),lab={opp:'',adj:'',hyp:''};lab[giv]=`${g} ${u}`;lab[unk]='x';
  const at=level===3?pick(['B','C']):'B';
  // em B: adj=horizontal, opp=vertical. Em C: adj=vertical, opp=horizontal
  const hz=at==='B'?G.adj:G.opp,vt=at==='B'?G.opp:G.adj;
  const lH=at==='B'?lab.adj:lab.opp,lV=at==='B'?lab.opp:lab.adj;
  const fig=trigTri({h:hz,v:vt,at,labH:lH,labV:lV,labHyp:lab.hyp,ang:`${th}°`,mirror:Math.random()<.4});
  const ratioTex=`${fnTex[rel]}\\,${th}^\\circ=\\frac{\\text{${WORD[nu]}}}{\\text{${WORD[de]}}}`;
  const eq=mulCase?`${fnTex[rel]}\\,${th}^\\circ=\\frac{x}{${g}}`:`${fnTex[rel]}\\,${th}^\\circ=\\frac{${g}}{x}`;
  const sol=mulCase?`x=${g}\\times ${fnTex[rel]}\\,${th}^\\circ`:`x=\\frac{${g}}{${fnTex[rel]}\\,${th}^\\circ}`;
  const xr=r1(x);
  const steps=[{t:'Identificar os lados em relação ao ângulo dado',m:[],text:`Em relação ao ângulo de \\(${th}^\\circ\\): o lado de ${g} ${u} é a ${WORD[giv]} e o lado x é a ${WORD[unk]}.`},
    {t:`Escolher a razão trigonométrica que relaciona ${WORD[giv]} e ${WORD[unk]}`,m:[ratioTex]},
    {t:'Substituir os valores conhecidos',m:[eq]},
    {t:'Resolver em ordem a x',m:[sol]},
    {t:'Calcular com a calculadora (modo graus) e arredondar às décimas',m:[`x\\approx ${tx(xr)}\\,\\text{${u}}`]}];
  const wrongs=[];['sen','cos','tg'].filter(f=>f!==rel).forEach(f=>wrongs.push(mulCase?g*fnVal[f](rad(th)):g/fnVal[f](rad(th))));
  wrongs.push(mulCase?g/val:g*val);
  return base({level,training:'sides',family:'side-'+rel+(mulCase?'-mul':'-div'),familyLabel:'Calcular um lado',
    prompt:`Determina o valor de x, em ${u}, arredondado às décimas.`,statementHtml:`Considera o triângulo retângulo da figura. Usa a calculadora em modo graus (DEG).`,figure:fig,solutionFigure:null,
    inputKind:'number',expected:xr,unit:u,answer:`x\\approx ${tx(xr)}\\,\\text{${u}}`,steps,meta:{kind:'side',th,rel,giv,unk,g,x},
    helps:[`Em relação ao ângulo de ${th}°, identifica a hipotenusa, o cateto oposto e o cateto adjacente. Qual das razões (seno, cosseno, tangente) usa os dois lados em jogo?`,'Escreve a igualdade e isola x: se x está no numerador, multiplica; se está no denominador, divide.'],
    mc:numOptions(x,wrongs,u),fill:{prompt:`Determina x, em ${u}, arredondado às décimas.`,expected:xr},
    tf:(()=>{const ok=Math.random()<.5,v=ok?xr:r1(wrongs[ri(0,wrongs.length-1)]);return{prompt:`Verdadeiro ou falso: \\(x\\approx ${tx(v)}\\,\\text{${u}}\\).`,truth:v===xr,explain:null}})()})}

/* ───── calcular ângulos ───── */
function qAngle(level){
  const rel=pick(['sen','cos','tg']),[nu,de]=REL[rel];
  let a,b;// a=numerador, b=denominador
  for(let i=0;i<300;i++){
    if(rel==='tg'){a=ri(2,level===3?20:12);b=ri(2,level===3?20:12)}else{b=ri(5,level===3?30:20);a=ri(2,b-1)}
    if(a===b)continue;const ratio=a/b,th=(rel==='sen'?Math.asin(ratio):rel==='cos'?Math.acos(ratio):Math.atan(ratio))/DEG;
    if(th>=8&&th<=82&&tieOK(th,1)&&!(rel!=='tg'&&gcdd(a,b)>1)){a=a;break}}
  const ratio=a/b,th=(rel==='sen'?Math.asin(ratio):rel==='cos'?Math.acos(ratio):Math.atan(ratio))/DEG,thr=Math.round(th);
  if(!tieOK(th,1))return qAngle(level);
  const u=pick(UN);
  // geometria: lados proporcionais aos comprimentos dados
  const sides={opp:0,adj:0,hyp:0};
  if(rel==='sen'){sides.opp=a;sides.hyp=b;sides.adj=Math.sqrt(b*b-a*a)}else if(rel==='cos'){sides.adj=a;sides.hyp=b;sides.opp=Math.sqrt(b*b-a*a)}else{sides.opp=a;sides.adj=b;sides.hyp=Math.hypot(a,b)}
  const lab={opp:'',adj:'',hyp:''};lab[nu]=`${a} ${u}`;lab[de]=`${b} ${u}`;
  const at=level===3?pick(['B','C']):'B';const hz=at==='B'?sides.adj:sides.opp,vt=at==='B'?sides.opp:sides.adj;
  const fig=trigTri({h:hz,v:vt,at,labH:at==='B'?lab.adj:lab.opp,labV:at==='B'?lab.opp:lab.adj,labHyp:lab.hyp,ang:'α',mirror:Math.random()<.4});
  const inv={sen:`${SEN}^{-1}`,cos:`${COS}^{-1}`,tg:`${TG}^{-1}`}[rel];
  const steps=[{t:'Identificar os lados em relação ao ângulo α',m:[],text:`O lado de ${a} ${u} é a ${WORD[nu]} e o lado de ${b} ${u} é a ${WORD[de]}.`},
    {t:'Escrever a razão trigonométrica',m:[`${fnTex[rel]}\\,\\alpha=\\frac{\\text{${WORD[nu]}}}{\\text{${WORD[de]}}}=\\frac{${a}}{${b}}`]},
    {t:'Usar a função inversa na calculadora (modo graus)',m:[`\\alpha=${inv}\\left(\\frac{${a}}{${b}}\\right)\\approx ${tx(Math.round(th*100)/100)}^\\circ`]},
    {t:'Arredondar às unidades',m:[`\\alpha\\approx ${thr}^\\circ`]}];
  const otherAng=f=>{const rr=f==='sen'?Math.asin(ratio):f==='cos'?Math.acos(ratio):Math.atan(ratio);return isFinite(rr)?Math.round(rr/DEG):NaN};
  const wrongs=[90-thr,otherAng(rel==='sen'?'cos':'sen'),otherAng(rel==='tg'?'sen':'tg'),Math.round(ratio*100)/1].filter(v=>v>0&&v<90);
  if(rel!=='tg'){wrongs.push(Math.round(Math.atan(b/Math.sqrt(Math.max(1,b*b-a*a)))/DEG))}
  return base({level,training:'angles',family:'angle-'+rel,familyLabel:'Calcular um ângulo',prompt:'Determina a amplitude do ângulo α, arredondada às unidades (em graus).',
    statementHtml:'Considera o triângulo retângulo da figura (medidas em '+u+'). Usa a calculadora em modo graus (DEG).',figure:fig,inputKind:'number',expected:thr,unit:'°',answer:`\\alpha\\approx ${thr}^\\circ`,steps,meta:{kind:'angle',rel,a,b,th,thr},
    helps:['Identifica os dois lados dados em relação ao ângulo α e escolhe a razão (seno, cosseno ou tangente) que os relaciona.','Para obter o ângulo, usa a função inversa na calculadora (sen⁻¹, cos⁻¹ ou tan⁻¹).'],
    mc:numOptions(thr,wrongs,'°',0),fill:{prompt:'Determina a amplitude de α, arredondada às unidades (só o número, em graus).',expected:thr},
    tf:(()=>{const ok=Math.random()<.5,v=ok?thr:pick([90-thr,thr+2,thr-3].filter(w=>w>0&&w!==thr));return{prompt:`Verdadeiro ou falso: \\(\\alpha\\approx ${v}^\\circ\\).`,truth:v===thr,explain:null}})()})}
function gcdd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a}

/* ───── razões: identificar ───── */
const TRI=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]];
function qRid(level){
  const [p,q,c]=pick(TRI);const at=Math.random()<.5?'B':'C';
  // sides: horizontal=p(base), vertical=q. Em B: adj=p, opp=q. Em C: adj=q, opp=p
  const opp=at==='B'?q:p,adj=at==='B'?p:q,rel=pick(['sen','cos','tg']);
  const frac=(n,d)=>`\\frac{${n}}{${d}}`;
  const vals={sen:[opp,c],cos:[adj,c],tg:[opp,adj]};const [n,d]=vals[rel];
  const lab=l=>String(l);
  const fig=trigTri({h:p,v:q,at,labH:lab(p),labV:lab(q),labHyp:lab(c),ang:'α',mirror:Math.random()<.4});
  const correct=`\\(${frac(n,d)}\\)`;
  const wr=[frac(d,n),frac(adj,c),frac(opp,c),frac(opp,adj),frac(adj,opp),frac(c,adj),frac(c,opp)].map(s=>`\\(${s}\\)`).filter(s=>s!==correct);
  const dec=r2(n/d);
  const steps=[{t:'Identificar os lados em relação ao ângulo α',m:[],text:`Hipotenusa: ${c}. Cateto oposto a α: ${opp}. Cateto adjacente a α: ${adj}.`},
    {t:`Definição de ${fnName[rel]}`,m:[`${fnTex[rel]}\\,\\alpha=\\frac{\\text{${WORD[REL[rel][0]]}}}{\\text{${WORD[REL[rel][1]]}}}`]},
    {t:'Substituir',m:[`${fnTex[rel]}\\,\\alpha=${frac(n,d)}`]}];
  return base({level,training:'ratios',family:'r-id-'+rel,familyLabel:'Razões trigonométricas de um ângulo',prompt:`Qual é o valor de \\(${fnTex[rel]}\\,\\alpha\\)?`,promptTex:true,statementHtml:'Considera o triângulo retângulo da figura (medidas em cm).',figure:fig,
    inputKind:'choice',answer:`${fnTex[rel]}\\,\\alpha=${frac(n,d)}`,steps,meta:{kind:'rid',opp,adj,c,rel,n,d},helps:['Identifica o cateto oposto a α, o cateto adjacente e a hipotenusa. Recorda: SOH-CAH-TOA.'],
    mc:choose(correct,wr),fill:tieOK(n/d,100)?{prompt:`Calcula \\(${fnTex[rel]}\\,\\alpha\\), arredondado às centésimas (usa a figura: lados ${p}, ${q} e ${c} cm).`,expected:dec,decimal:true}:null,tf:null})}
function qSideName(level){
  const at=pick(['B','C']),[p,q,c]=pick(TRI);const what=pick(['opp','adj','hyp']);
  // letras nos lados: a=horizontal, b=vertical, c=hipotenusa
  const letter={hyp:'c'};letter.opp=at==='B'?'b':'a';letter.adj=at==='B'?'a':'b';
  const fig=trigTri({h:p,v:q,at,labH:'a',labV:'b',labHyp:'c',ang:'α',mirror:Math.random()<.4});
  const wh={opp:'o cateto oposto a α',adj:'o cateto adjacente a α',hyp:'a hipotenusa'}[what];
  return base({level,training:'ratios',family:'r-name',familyLabel:'Hipotenusa, cateto oposto e adjacente',prompt:`Qual dos lados assinalados é ${wh}?`,statementHtml:'Observa o triângulo retângulo da figura.',figure:fig,inputKind:'choice',answer:`\\text{lado }${letter[what]}`,answerText:`Lado ${letter[what]}`,
    steps:[{t:'Relembrar as definições',m:[],text:'A hipotenusa é o lado oposto ao ângulo reto. O cateto oposto a α é o lado que não toca no vértice de α. O cateto adjacente é o cateto que toca no vértice de α.'},{t:'Conclusão',m:[],text:`${wh.charAt(0).toUpperCase()+wh.slice(1)} é o lado ${letter[what]}.`}],
    helps:['A hipotenusa está sempre em frente ao ângulo reto (é o lado maior).'],mc:{options:['Lado a','Lado b','Lado c'],correct:['a','b','c'].indexOf(letter[what]),text:true},tf:null})}
function qCompl(level){
  const k=pick([0,1,2]);
  if(k===0){const a=pick([10,15,20,25,30,35,40,55,65,70,75]),b=90-a,f=pick(['sen','cos']),g=f==='sen'?'cos':'sen';
    return base({level,training:'ratios',family:'r-compl',familyLabel:'Ângulos complementares',prompt:`Completa: \\(${fnTex[f]}\\,${a}^\\circ=${fnTex[g]}\\,\\square^\\circ\\). Qual é o valor em falta?`,promptTex:true,inputKind:'number',expected:b,unit:'°',answer:`${fnTex[f]}\\,${a}^\\circ=${fnTex[g]}\\,${b}^\\circ`,
      steps:[{t:'Ângulos complementares',m:[],text:'Num triângulo retângulo, os dois ângulos agudos são complementares (somam 90°). O seno de um é igual ao cosseno do outro.'},{t:'Calcular o complementar',m:[`90^\\circ-${a}^\\circ=${b}^\\circ`]}],
      helps:['Dois ângulos agudos de um triângulo retângulo somam 90°.'],mc:numOptions(b,[a,180-a,90+a,b+10],'°',0),fill:{prompt:`Completa: ${f==='sen'?'sen':'cos'} ${a}° = ${g==='sen'?'sen':'cos'} ?°. Qual é o valor em falta (em graus)?`,expected:b},tf:null})}
  if(k===1){const [n,d]=pick([[3,5],[4,5],[5,13],[12,13],[8,17],[15,17],[7,25],[24,25]]);const b=pick(['\\alpha','x']);
    return base({level,training:'ratios',family:'r-compl2',familyLabel:'Ângulos complementares',prompt:`\\(\\alpha\\) e \\(\\beta\\) são os ângulos agudos de um triângulo retângulo e \\(${SEN}\\,\\alpha=\\frac{${n}}{${d}}\\). Quanto vale \\(${COS}\\,\\beta\\)?`,promptTex:true,inputKind:'choice',answer:`${COS}\\,\\beta=\\frac{${n}}{${d}}`,
      steps:[{t:'Os ângulos são complementares',m:['\\alpha+\\beta=90^\\circ'],text:'O cateto oposto a α é o cateto adjacente a β.'},{t:'Concluir',m:[`${COS}\\,\\beta=${SEN}\\,\\alpha=\\frac{${n}}{${d}}`]}],helps:['O cateto oposto a α é o adjacente a β.'],
      mc:choose(`\\(\\frac{${n}}{${d}}\\)`,[`\\(\\frac{${d}}{${n}}\\)`,`\\(\\frac{${d-n}}{${d}}\\)`,`\\(1-\\frac{${n}}{${d}}\\)`.replace(/.*/,`\\(\\frac{${Math.round(Math.sqrt(d*d-n*n))}}{${d}}\\)`),`\\(\\frac{${n}}{${Math.round(Math.sqrt(d*d-n*n))}}\\)`]),tf:null})}
  const al=pick([15,20,25,30,35,40,50,65]);return base({level,training:'ratios',family:'r-compl3',familyLabel:'Ângulos complementares',prompt:`Num triângulo retângulo, um dos ângulos agudos mede ${al}°. Quanto mede o outro ângulo agudo?`,inputKind:'number',expected:90-al,unit:'°',answer:`${90-al}^\\circ`,steps:[{t:'A soma dos ângulos internos de um triângulo é 180°',m:[`180^\\circ-90^\\circ-${al}^\\circ=${90-al}^\\circ`]}],helps:['Soma dos ângulos internos: 180°; um é reto.'],mc:numOptions(90-al,[al,180-al,90+al,al+10],'°',0),fill:{prompt:`Num triângulo retângulo, um ângulo agudo mede ${al}°. Quanto mede o outro (graus)?`,expected:90-al},tf:null})}

/* ───── problemas ───── */
function prob(level,fam,text,x,unit,rel,info,kind,figSpec,stepsExtra){
  // kind: 'len' (x comprimento, arred. décimas) | 'ang' (x ângulo, arred. unidades)
  const xr=kind==='len'?r1(x):Math.round(x);
  const fig=trigTri(figSpec);
  return base({level,training:'problems',family:'problem-'+fam,familyLabel:'Problema',prompt:'Resolve o problema. Usa a calculadora em modo graus (DEG).',statementHtml:text,figure:fig,inputKind:'number',expected:xr,unit,
    answer:kind==='len'?`x\\approx ${tx(xr)}\\,\\text{${unit}}`:`x\\approx ${xr}^\\circ`,answerText:`${tt(xr)} ${unit}`,steps:[...stepsExtra,{t:'Responder no contexto',m:[],text:`Resposta: ${kind==='len'?'aproximadamente '+tt(xr)+' '+unit:'cerca de '+xr+'°'}.`}],
    helps:['Faz um esboço, marca o ângulo reto e o ângulo dado. Identifica os lados (oposto, adjacente, hipotenusa) e escolhe a razão trigonométrica.'],meta:{kind:'problem',fam,x,xr},
    mc:numOptions(x,info.wrong.map(v=>v),unit==='°'?'°':unit,kind==='len'?1:0),fill:{prompt:'Resolve o problema (só o número).',expected:xr},tf:null})}
const PRB={
 tree:l=>{const th=pick([25,30,35,40,45,50,55,60]),d=ri(8,40);const x=d*Math.tan(rad(th));if(!tieOK(x,10))return PRB.tree(l);
   return prob(l,'sombra',`Num certo momento, os raios solares formam um ângulo de ${th}° com o solo. A sombra de uma árvore mede ${d} m. Qual é a altura da árvore, em metros?`,x,'m','tg',{wrong:[d/Math.tan(rad(th)),d*Math.sin(rad(th)),d*Math.cos(rad(th)),d/Math.sin(rad(th))]},'len',
    {h:d,v:x,at:'B',labH:`${d} m`,labV:'x',labHyp:'',ang:`${th}°`},[{t:'Esboçar o triângulo: a altura é o cateto oposto e a sombra o cateto adjacente',m:[],text:'Relativamente ao ângulo de elevação do Sol.'},{t:'Escolher a razão (tangente)',m:[`${TG}\\,${th}^\\circ=\\frac{x}{${d}}`]},{t:'Resolver e calcular',m:[`x=${d}\\times ${TG}\\,${th}^\\circ\\approx ${tx(r1(x))}`]}])},
 ladderH:l=>{const th=pick([55,60,65,70,72,75,50]),L=pick([4,5,6,7,8,10,12]);const x=L*Math.sin(rad(th));if(!tieOK(x,10))return PRB.ladderH(l);
   return prob(l,'escadaA',`Uma escada de ${L} m de comprimento está encostada a uma parede e faz um ângulo de ${th}° com o chão. A que altura da parede chega o topo da escada? Responde em metros.`,x,'m','sen',{wrong:[L*Math.cos(rad(th)),L/Math.sin(rad(th)),L*Math.tan(rad(th)),L/Math.cos(rad(th))]},'len',
    {h:L*Math.cos(rad(th)),v:x,at:'B',labH:'',labV:'x',labHyp:`${L} m`,ang:`${th}°`},[{t:'Esboçar: a escada é a hipotenusa e a altura é o cateto oposto ao ângulo',m:[]},{t:'Escolher a razão (seno)',m:[`${SEN}\\,${th}^\\circ=\\frac{x}{${L}}`]},{t:'Resolver e calcular',m:[`x=${L}\\times ${SEN}\\,${th}^\\circ\\approx ${tx(r1(x))}`]}])},
 ladderD:l=>{const th=pick([55,60,65,70,72,75,50]),L=pick([4,5,6,7,8,10,12]);const x=L*Math.cos(rad(th));if(!tieOK(x,10))return PRB.ladderD(l);
   return prob(l,'escadaB',`Uma escada de ${L} m está encostada a uma parede e faz um ângulo de ${th}° com o chão. A que distância da parede está o pé da escada? Responde em metros.`,x,'m','cos',{wrong:[L*Math.sin(rad(th)),L/Math.cos(rad(th)),L*Math.tan(rad(th)),L/Math.sin(rad(th))]},'len',
    {h:x,v:L*Math.sin(rad(th)),at:'B',labH:'x',labV:'',labHyp:`${L} m`,ang:`${th}°`},[{t:'Esboçar: a escada é a hipotenusa e a distância pedida é o cateto adjacente',m:[]},{t:'Escolher a razão (cosseno)',m:[`${COS}\\,${th}^\\circ=\\frac{x}{${L}}`]},{t:'Resolver e calcular',m:[`x=${L}\\times ${COS}\\,${th}^\\circ\\approx ${tx(r1(x))}`]}])},
 ramp:l=>{const L=ri(5,20),h=ri(1,Math.floor(L*.5)),th=Math.asin(h/L)/DEG;if(!tieOK(th,1))return PRB.ramp(l);
   return prob(l,'rampa',`Uma rampa com ${L} m de comprimento sobe ${h} m de altura. Qual é a amplitude do ângulo que a rampa faz com o plano horizontal? Responde em graus, arredondado às unidades.`,th,'°','sen',{wrong:[90-th,Math.atan(h/L)/DEG,Math.acos(h/L)/DEG,th+3]},'ang',
    {h:Math.sqrt(L*L-h*h),v:h,at:'B',labH:'',labV:`${h} m`,labHyp:`${L} m`,ang:'x'},[{t:'Esboçar: a altura é o cateto oposto e a rampa a hipotenusa',m:[]},{t:'Escolher a razão (seno)',m:[`${SEN}\\,x=\\frac{${h}}{${L}}`]},{t:'Usar a função inversa (modo graus)',m:[`x=${SEN}^{-1}\\left(\\frac{${h}}{${L}}\\right)\\approx ${tx(Math.round(th*100)/100)}^\\circ`,`x\\approx ${Math.round(th)}^\\circ`]}])},
 elev:l=>{const d=ri(10,50),h=ri(5,Math.floor(d*1.3)),th=Math.atan(h/d)/DEG;if(!tieOK(th,1))return PRB.elev(l);
   return prob(l,'elevacao',`Um observador está a ${d} m da base de um edifício com ${h} m de altura. Sob que ângulo de elevação vê o topo do edifício? Responde em graus, arredondado às unidades.`,th,'°','tg',{wrong:[90-th,Math.asin(h/d)/DEG||th+2,th+2,th-4]},'ang',
    {h:d,v:h,at:'B',labH:`${d} m`,labV:`${h} m`,labHyp:'',ang:'x'},[{t:'Esboçar: o edifício é o cateto oposto e a distância o cateto adjacente',m:[]},{t:'Escolher a razão (tangente)',m:[`${TG}\\,x=\\frac{${h}}{${d}}`]},{t:'Usar a função inversa (modo graus)',m:[`x=${TG}^{-1}\\left(\\frac{${h}}{${d}}\\right)\\approx ${tx(Math.round(th*100)/100)}^\\circ`,`x\\approx ${Math.round(th)}^\\circ`]}])},
 plane:l=>{const th=pick([3,4,5,6,8,10]),H=pick([300,400,500,600,800,1000]);const x=H/Math.tan(rad(th));if(!tieOK(x,10))return PRB.plane(l);
   return prob(l,'aviao',`Um avião inicia a descida a uma altitude de ${H} m, com um ângulo de descida de ${th}° em relação à horizontal. Qual é a distância horizontal que percorre até ao solo? Responde em metros, arredondado às décimas.`,x,'m','tg',{wrong:[H*Math.tan(rad(th)),H/Math.sin(rad(th)),H*Math.cos(rad(th)),H/Math.cos(rad(th))]},'len',
    {h:x,v:H,at:'B',labH:'x',labV:`${H} m`,labHyp:'',ang:`${th}°`},[{t:'Esboçar: a altitude é o cateto oposto e a distância horizontal o cateto adjacente',m:[]},{t:'Escolher a razão (tangente)',m:[`${TG}\\,${th}^\\circ=\\frac{${H}}{x}`]},{t:'Resolver em ordem a x e calcular',m:[`x=\\frac{${H}}{${TG}\\,${th}^\\circ}\\approx ${tx(r1(x))}`]}])},
 roof:l=>{const th=pick([20,25,30,35,40]),B=pick([6,8,10,12]);const x=(B/2)*Math.tan(rad(th));if(!tieOK(x,10))return PRB.roof(l);
   return prob(l,'telhado',`O telhado de uma casa tem a forma de um triângulo isósceles com ${B} m de base. Os ângulos da base medem ${th}°. Qual é a altura do telhado, em metros?`,x,'m','tg',{wrong:[B*Math.tan(rad(th)),(B/2)*Math.sin(rad(th)),(B/2)/Math.tan(rad(th)),(B/2)*Math.cos(rad(th))]},'len',
    {h:B/2,v:x,at:'B',labH:`${B/2} m`,labV:'x',labHyp:'',ang:`${th}°`},[{t:'A altura divide a base ao meio: forma-se um triângulo retângulo',m:[`${B}\\div 2=${B/2}`]},{t:'Escolher a razão (tangente)',m:[`${TG}\\,${th}^\\circ=\\frac{x}{${B/2}}`]},{t:'Resolver e calcular',m:[`x=${B/2}\\times ${TG}\\,${th}^\\circ\\approx ${tx(r1(x))}`]}])},
 cable:l=>{const th=pick([50,55,60,65,70]),L=pick([6,8,10,12,15]);const x=L*Math.sin(rad(th));if(!tieOK(x,10))return PRB.cable(l);
   return prob(l,'cabo',`Um cabo de ${L} m, preso ao topo de um mastro vertical, está fixo no chão e faz um ângulo de ${th}° com o solo. Qual é a altura do mastro, em metros?`,x,'m','sen',{wrong:[L*Math.cos(rad(th)),L/Math.sin(rad(th)),L*Math.tan(rad(th)),L/Math.cos(rad(th))]},'len',
    {h:L*Math.cos(rad(th)),v:x,at:'B',labH:'',labV:'x',labHyp:`${L} m`,ang:`${th}°`},[{t:'Esboçar: o cabo é a hipotenusa e o mastro o cateto oposto',m:[]},{t:'Escolher a razão (seno)',m:[`${SEN}\\,${th}^\\circ=\\frac{x}{${L}}`]},{t:'Resolver e calcular',m:[`x=${L}\\times ${SEN}\\,${th}^\\circ\\approx ${tx(r1(x))}`]}])}};
function qProblem(level){const pool=level===1?['tree','ladderH','ladderD','cable']:level===2?['tree','ladderH','ladderD','ramp','elev','roof']:['plane','roof','ramp','elev','ladderD','plane'];return PRB[pick(pool)](level)}

/* ───── conceitos ───── */
const TF=[
 ['O seno de um ângulo agudo é a razão entre o cateto oposto e a hipotenusa.',true,'\\(\\operatorname{sen}\\,\\alpha=\\dfrac{\\text{cateto oposto}}{\\text{hipotenusa}}\\).'],
 ['O cosseno de um ângulo agudo é a razão entre o cateto oposto e a hipotenusa.',false,'O cosseno é a razão entre o cateto adjacente e a hipotenusa.'],
 ['A tangente de um ângulo agudo é a razão entre o cateto oposto e o cateto adjacente.',true,'\\(\\operatorname{tg}\\,\\alpha=\\dfrac{\\text{cateto oposto}}{\\text{cateto adjacente}}\\).'],
 ['O seno de um ângulo agudo pode ser maior do que 1.',false,'O cateto oposto é menor do que a hipotenusa, logo o seno de um ângulo agudo está entre 0 e 1.'],
 ['A tangente de um ângulo agudo pode ser maior do que 1.',true,'Por exemplo, \\(\\operatorname{tg}\\,60^\\circ\\approx1{,}73\\): basta o cateto oposto ser maior do que o adjacente.'],
 ['Os ângulos agudos de um triângulo retângulo são complementares.',true,'Somam 90°, porque o terceiro ângulo é reto e a soma dos ângulos internos é 180°.'],
 ['\\(\\operatorname{sen}\\,30^\\circ=\\cos\\,60^\\circ\\).',true,'Os ângulos de 30° e 60° são complementares: o seno de um é o cosseno do outro.'],
 ['Duplicando o ângulo, duplica-se o seu seno.',false,'A relação não é proporcional: \\(\\operatorname{sen}\\,30^\\circ=0{,}5\\) mas \\(\\operatorname{sen}\\,60^\\circ\\approx0{,}87\\).'],
 ['O valor da razão trigonométrica depende do tamanho do triângulo, e não apenas do ângulo.',false,'Triângulos retângulos com o mesmo ângulo agudo são semelhantes: as razões entre lados correspondentes são iguais.'],
 ['A hipotenusa é sempre o maior lado de um triângulo retângulo.',true,'Opõe-se ao ângulo reto, o maior ângulo do triângulo.'],
 ['Para calcular um ângulo a partir de uma razão usa-se a função inversa, por exemplo \\(\\operatorname{sen}^{-1}\\).',true,'Na calculadora, sen⁻¹ (ou arcsin) dá o ângulo cujo seno é o valor indicado.'],
 ['A calculadora deve estar em modo radianos para calcular o seno de 30°.',false,'Para ângulos em graus a calculadora deve estar em modo graus (DEG).']];
function qTF(level){const [s,t,e]=pick(TF);
  return base({level,training:'ratios',family:'concept-tf',familyLabel:'Verdadeiro ou falso',prompt:'Indica se a afirmação é verdadeira ou falsa.',statementHtml:s,inputKind:'choice',answer:t?'\\text{Verdadeira}':'\\text{Falsa}',answerText:t?'Verdadeira':'Falsa',steps:[{t:t?'Afirmação verdadeira':'Afirmação falsa',m:[],text:e}],helps:['Recorda as definições de seno, cosseno e tangente (SOH-CAH-TOA).'],mc:{options:['Verdadeira','Falsa'],correct:t?0:1,short:true},tf:{prompt:'Indica se a afirmação é verdadeira ou falsa.',truth:t,explain:e,statement:s,static:true}})}
function qError(level){
  const kind=pick(['mult','swap','rad','inv','ratio']);let stmt,diag,wr,steps;
  const th=pick([30,35,40,50,55,65]),g=pick([8,10,12,15,20]);
  if(kind==='mult'){const x=g/Math.sin(rad(th));stmt=`${SEN}\\,${th}^\\circ=\\frac{${g}}{x}\\ \\Rightarrow\\ x=${g}\\times ${SEN}\\,${th}^\\circ\\approx ${tx(r1(g*Math.sin(rad(th))))}`;diag='Quando x está no denominador não se multiplica: deve dividir-se, \\(x=\\dfrac{g}{\\operatorname{sen}\\,\\theta}\\).';wr=['Escolheu a razão errada (devia ser o cosseno).','Esqueceu-se de usar a calculadora.','Não há erro: está correto.'];steps=[{t:'Isolar x corretamente',m:[`x=\\frac{${g}}{${SEN}\\,${th}^\\circ}\\approx ${tx(r1(x))}`]}]}
  else if(kind==='swap'){stmt=`\\text{Cateto oposto}=x,\\ \\text{hipotenusa}=${g}\\ \\Rightarrow\\ ${COS}\\,${th}^\\circ=\\frac{x}{${g}}`;diag='A razão entre o cateto oposto e a hipotenusa é o seno, não o cosseno.';wr=['A hipotenusa devia estar no numerador.','Devia usar a tangente.','Não identificou o ângulo reto.'];steps=[{t:'Escolher a razão pela definição',m:[`${SEN}\\,${th}^\\circ=\\frac{\\text{oposto}}{\\text{hipotenusa}}=\\frac{x}{${g}}`]}]}
  else if(kind==='rad'){stmt=`${SEN}\\,30^\\circ=-0{,}988\\ \\text{(resultado dado pela calculadora)}`;diag='A calculadora estava em modo radianos; para ângulos em graus deve estar em modo graus (DEG), onde \\(\\operatorname{sen}\\,30^\\circ=0{,}5\\).';wr=['O seno de 30° é realmente negativo.','Devia ter usado a função inversa.','Esqueceu-se de arredondar.'];steps=[{t:'Mudar o modo da calculadora para graus (DEG)',m:[`${SEN}\\,30^\\circ=0{,}5`]}]}
  else if(kind==='inv'){const a=pick([3,5,6]),b=pick([8,10,12]);const th2=Math.asin(a/b)/DEG;stmt=`${SEN}\\,\\alpha=\\frac{${a}}{${b}}\\ \\Rightarrow\\ \\alpha=${SEN}\\left(\\frac{${a}}{${b}}\\right)\\approx ${tx(Math.round(Math.sin(a/b)*1000)/1000)}^\\circ`;diag='Para determinar o ângulo deve usar-se a função inversa \\(\\operatorname{sen}^{-1}\\), não o seno.';wr=['A razão está invertida.','O ângulo deveria vir em radianos.','Devia ter usado o cosseno.'];steps=[{t:'Usar a função inversa',m:[`\\alpha=${SEN}^{-1}\\left(\\frac{${a}}{${b}}\\right)\\approx ${tx(Math.round(th2*10)/10)}^\\circ`]}]}
  else{stmt=`\\text{Cateto adjacente}=${g},\\ \\text{oposto}=x\\ \\Rightarrow\\ ${TG}\\,${th}^\\circ=\\frac{${g}}{x}`;diag='A tangente é a razão entre o cateto oposto e o adjacente: \\(\\operatorname{tg}\\,\\theta=\\dfrac{x}{g}\\); o aluno inverteu a fração.';wr=['Devia ter usado o seno.','O ângulo está mal escrito.','Não há erro.'];steps=[{t:'Escrever a tangente corretamente',m:[`${TG}\\,${th}^\\circ=\\frac{x}{${g}}`]}]}
  const opts=shuffle([[diag,true],...wr.map(w=>[w,false])]);
  return base({level,training:'ratios',family:'concept-error-'+kind,familyLabel:'Análise de erros',prompt:'Um aluno resolveu assim. Identifica o erro cometido.',statementTex:stmt,inputKind:'choice',answer:diag,answerText:diag,steps,helps:['Repete o raciocínio com cuidado e compara com o do aluno.'],mc:{options:opts.map(o=>o[0]),correct:opts.findIndex(o=>o[1]),text:true,html:true},tf:null})}

const generators={ratios:l=>pick([qRid,qRid,qSideName,qCompl,qTF,qError])(l),sides:qSide,angles:qAngle,problems:qProblem};
const familyGenerators={rid:qRid,rname:qSideName,rcompl:qCompl,concepts:qTF,errors:qError,side:qSide,angle:qAngle,problems:qProblem};
function generate(training,level,family){return (family?familyGenerators[family]:generators[training])(level)}
root.MathLabTrigonometria={generate,generators,familyGenerators,trigTri,tx,tt,rd,SEN,TG,COS};
if(typeof module!=='undefined')module.exports=root.MathLabTrigonometria;
})(typeof window!=='undefined'?window:globalThis);
