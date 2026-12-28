/* MathLab 7–9 · Ficha global · V5 · catálogo, interpretador e motor de distribuição (sem DOM; testável em Node) */
(function(root){'use strict';
const DOM={num:'Números e operações',alg:'Álgebra',geo:'Geometria e medida',est:'Organização e tratamento de dados'};
const MODS=[
 {id:'ni',name:'Números inteiros',dom:'num',years:[7],g:'MathLabInteiros',desc:'Simétrico, valor absoluto, comparação, operações e problemas.',keys:['inteiro','inteiros','numeros inteiros','simetrico','valor absoluto','numeros negativos','positivos e negativos']},
 {id:'rc',name:'Números racionais',dom:'num',years:[7,8],g:'MathLabRacionais',desc:'Frações, dízimas, comparação, operações, expressões e percentagens.',keys:['racional','racionais','numeros racionais','fracao','fracoes','percentagem','percentagens','dizima finita']},
 {id:'pt',name:'Potências',dom:'num',years:[7,8],g:'MathLabPotencias',desc:'Propriedades das potências, expoentes inteiros e problemas.',keys:['potencia','potencias','expoente','expoentes','base e expoente']},
 {id:'nc',name:'Notação científica',dom:'num',years:[7,8],g:'MathLabNotacao',desc:'Converter, comparar, operar e resolver problemas em notação científica.',keys:['notacao cientifica','notacao','cientifica','potencias de base 10','numeros muito grandes']},
 {id:'dz',name:'Dízimas',dom:'num',years:[8],g:'MathLabDizimas',desc:'Dízimas finitas e infinitas periódicas; conversão em fração.',keys:['dizima','dizimas','periodo','periodica','periodicas','infinita periodica','dizimas infinitas']},
 {id:'rz',name:'Raízes quadradas e cúbicas',dom:'num',years:[8],g:'MathLabRaizes',desc:'Quadrados e cubos perfeitos, raízes, enquadramentos e problemas.',keys:['raiz','raizes','raiz quadrada','raiz cubica','raizes quadradas','raizes cubicas','quadrado perfeito','cubo perfeito','quadrados perfeitos']},
 {id:'or',name:'Operações com números reais',dom:'num',years:[9],g:'MathLabOperacoesReais',desc:'Radicais, operações, expressões, aproximações e problemas com números reais.',keys:['operacoes com numeros reais','operacoes com reais','radical','radicais','operacoes com radicais','raizes e radicais','numeros reais','simplificar radicais']},
 {id:'e2',name:'Equações do 2.º grau',dom:'alg',years:[9],g:'MathLabEq2grau',desc:'Equações incompletas e completas, lei do anulamento do produto, análise de resoluções e problemas.',keys:['equacao do 2','equacoes do 2','2 grau','segundo grau','equacao quadratica','equacoes quadraticas','resolvente','anulamento do produto','completar o quadrado']},
 {id:'f7',name:'Funções — proporcionalidade direta',dom:'alg',years:[7],raw:true,g:'MathLabFuncoes7',desc:'Conceito de função, imagens e objetos, gráficos, tabelas e proporcionalidade direta.',keys:['conceito de funcao','proporcionalidade direta','dominio e contradominio','imagem e objeto','imagens e objetos','grafico de uma funcao']},
 {id:'f8',name:'Funções constante, linear e afim',dom:'alg',years:[8],raw:true,g:'MathLabFuncoes8',desc:'Função constante, linear e afim: expressões, gráficos, tabelas e problemas.',keys:['funcao afim','funcao linear','funcao constante','declive','ordenada na origem','funcoes afins','funcoes afins e lineares']},
 {id:'expr',name:'Expressões algébricas',dom:'alg',years:[7,8,9],g:'MathLabExpressoes',desc:'Linguagem algébrica, polinómios, casos notáveis e fatorização.',keys:['expressao','expressoes','polinomio','polinomios','monomio','monomios','casos notaveis','fatorizacao','fatorizar','linguagem algebrica','valor numerico','propriedade distributiva']},
 {id:'eq1',name:'Equações do 1.º grau',dom:'alg',years:[7,8],g:'MathLabEquacoes1',desc:'Equações com parênteses e denominadores, análise de erros e problemas.',keys:['equacao do 1','equacoes do 1','1 grau','primeiro grau','equacao linear','equacoes lineares']},
 {id:'ineq',name:'Inequações do 1.º grau',dom:'alg',years:[9],g:'MathLabInequacoes',desc:'Resolução, conjunto-solução em intervalo e problemas.',keys:['inequacao','inequacoes','conjunto solucao']},
 {id:'intv',name:'Intervalos de números reais',dom:'num',years:[9],g:'MathLabIntervalos',desc:'Notação, reta real, reunião e interseção.',keys:['intervalo','intervalos','reta real','reuniao','intersecao','numeros reais']},
 {id:'tq',name:'Triângulos e quadriláteros',dom:'geo',years:[7],g:'MathLabTriQuad',desc:'Desigualdade triangular, congruência, quadriláteros e áreas.',keys:['triangulo','quadrilatero','paralelogramo','losango','trapezio','congruencia','desigualdade triangular']},
 {id:'ang',name:'Ângulos e polígonos',dom:'geo',years:[7],g:'MathLabAngulos',desc:'Ângulos, paralelas e secante, soma dos ângulos de polígonos.',keys:['angulo','angulos','poligono','poligonos','paralelas','secante','complementares','suplementares']},
 {id:'seq',name:'Sequências e sucessões',dom:'alg',years:[7],g:'MathLabSequencias',desc:'Termo geral, padrões e monotonia.',keys:['sequencia','sequencias','sucessao','sucessoes','termo geral','padrao','padroes']},
 {id:'sis',name:'Sistemas de equações',dom:'alg',years:[8],raw:true,g:'MathLabSistemas',desc:'Resolução algébrica e gráfica; problemas.',keys:['sistema','sistemas','substituicao','duas equacoes']},
 {id:'el',name:'Equações literais',dom:'alg',years:[8],g:'MathLabLiterais',desc:'Isolar uma variável em fórmulas de geometria, ciências e equações.',keys:['literal','literais','formula','formulas','isolar','variavel']},
 {id:'pit',name:'Teorema de Pitágoras',dom:'geo',years:[8],raw:true,g:'MathLabPitagoras',desc:'Hipotenusa, catetos, recíproco e aplicações.',keys:['pitagoras','hipotenusa','cateto','catetos','triangulo retangulo']},
 {id:'av',name:'Áreas e volumes de sólidos',dom:'geo',years:[8],g:'MathLabAreasVolumes',desc:'Prismas, pirâmides, cilindros, cones e sólidos compostos.',keys:['area','areas','volume','volumes','solido','solidos','cilindro','cone','piramide','prisma','esfera','capacidade']},
 {id:'pe',name:'Poliedros e fórmula de Euler',dom:'geo',years:[8],g:'MathLabPoliedros',desc:'Faces, arestas, vértices e poliedros regulares.',keys:['poliedro','poliedros','euler','faces','arestas','planificacao','planificacoes']},
 {id:'ve',name:'Vetores, translações e simetrias',dom:'geo',years:[8],g:'MathLabVetores',desc:'Vetores, translações, reflexões e frisos.',keys:['vetor','vetores','translacao','translacoes','simetria','simetrias','reflexao','friso','frisos']},
 {id:'est',name:'Estatística e Probabilidades',dom:'est',years:[7,8,9],g:'MathLabEstatistica',desc:'Dados, medidas estatísticas e probabilidades.',keys:['estatistica','media','moda','mediana','quartil','quartis','probabilidade','probabilidades','dados','grafico','graficos','frequencia','acontecimento','acontecimentos']},
 {id:'sv',name:'Semelhança de triângulos',dom:'geo',years:[7,9],g:'MathLabSemelhanca',famYears:{7:['rsc','rrect','map']},desc:'Razão de semelhança, critérios e aplicações.',keys:['semelhanca','semelhante','semelhantes','escala','escalas','ampliacao','reducao','thales']},
 {id:'ci',name:'Circunferência',dom:'geo',years:[9],g:'MathLabCircunferencia',desc:'Ângulos, cordas, polígonos inscritos e lugares geométricos.',keys:['circunferencia','circulo','corda','cordas','arco','inscrito','ao centro','reta tangente','lugar geometrico','lugares geometricos']},
 {id:'trig',name:'Trigonometria',dom:'geo',years:[9],g:'MathLabTrigonometria',desc:'Razões trigonométricas de ângulos agudos.',keys:['trigonometria','seno','cosseno','razoes trigonometricas','trigonometrico']},
 {id:'pv',name:'Pavimentações e polígonos regulares',dom:'geo',years:[9],g:'MathLabPavimentacoes',desc:'Polígonos regulares, vértices e pavimentações.',keys:['pavimentacao','pavimentacoes','ladrilho','ladrilhos','poligonos regulares','mosaico']},
 {id:'fq',name:'Função quadrática e proporcionalidade inversa',dom:'alg',years:[9],g:'MathLabFuncoes9',desc:'Parábola, hipérbole, expressões e gráficos.',keys:['funcao quadratica','quadratica','parabola','proporcionalidade inversa','hiperbole']},
 {id:'ap',name:'Aproximações e erros',dom:'num',years:[9],g:'MathLabAproximacoes',desc:'Arredondamentos, erro absoluto e intervalos.',keys:['aproximacao','aproximacoes','arredondamento','arredondar','erro absoluto','majorante','defeito','excesso']}
];
const MIXES={misto:{calc:.6,mc:.2,tf:.1,pe:.1,label:'Mistura equilibrada'},problemas:{calc:.3,mc:.1,tf:.1,pe:.5,label:'Mais problemas'},vf:{calc:.3,mc:.1,tf:.5,pe:.1,label:'Mais verdadeiro/falso'},mc:{calc:.2,mc:.6,tf:.1,pe:.1,label:'Mais escolha múltipla'},calculo:{calc:.8,mc:.1,tf:.05,pe:.05,label:'Mais cálculo'},erros:{calc:.3,mc:.1,tf:.1,pe:.5,label:'Mais análise de erros',errPref:true}};
const DIFF={facil:{p:[.6,.4,0],label:'Fácil'},misto:{p:[.3,.5,.2],label:'Misto progressivo'},desafio:{p:[.1,.4,.5],label:'Desafio'}};
const MAXN=30,PERTHEME=4;
const rnd=n=>Math.floor(Math.random()*n),shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=rnd(i+1);[b[i],b[j]]=[b[j],b[i]]}return b};
const mod=id=>MODS.find(m=>m.id===id),api=m=>root[m.g];
const available=m=>{return !!(api(m)&&api(m).familyGenerators)};
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9\s\/]/g,' ').replace(/\s+/g,' ').trim();
function famIds(m,year){const A=api(m);if(!A)return[];let ids=Object.keys(A.familyGenerators);
 if(A.familyYears)ids=ids.filter(f=>A.familyYears(f).includes(+year));
 if(m.famYears&&m.famYears[year])ids=ids.filter(f=>m.famYears[year].includes(f));
 return ids}
const TFID=new Set(['tf','concepts']),ERRID=new Set(['errors']),PROBID=new Set(['problems','volprob','capac','geoapp','fisapp','ptiles','pcost','par','shadow','map','opapp']);
const probeCache={};
function gen(m,f,level,year,want){const q=api(m).generate(null,level,f,+year||8,want);q.level=level;return q}
function probe(m,f,year){const k=m.id+'|'+f;if(!probeCache[k]){const A=api(m);if(A.familyLabels&&A.familyLabels[f]){probeCache[k]={label:A.familyLabels[f],choice:false}}else{const q=gen(m,f,2,year);probeCache[k]={label:q.familyLabel||f,choice:q.inputKind==='choice'}}}return probeCache[k]}
function famTypes(m,f,year){const A=api(m);if(A&&A.familyTypes)return A.familyTypes(f);if(TFID.has(f))return ['tf'];if(ERRID.has(f))return ['err'];if(PROBID.has(f))return ['prob'];return [probe(m,f,year).choice?'mc':'calc']}
const famType=(m,f,year)=>famTypes(m,f,year)[0];
const famLabel=(m,f,year)=>probe(m,f,year).label;
function quota(total,weights,tie=true){const keys=Object.keys(weights),sum=keys.reduce((s,k)=>s+weights[k],0)||1,out={},rem=[];let used=0;
 keys.forEach(k=>{const x=total*weights[k]/sum;out[k]=Math.floor(x);used+=out[k];rem.push([k,x-out[k]+(tie?Math.random()*.2:0)])});
 rem.sort((a,b)=>b[1]-a[1]);for(let i=0;used<total&&i<rem.length;i++,used++)out[rem[i][0]]++;return out}
const BASE={tf:.6,mc:.8,calc:1,err:1.2,prob:1.8},MIN={tf:1.5,mc:2.5,calc:4,err:4,prob:8};
const TGRP={tf:0,mc:0,calc:1,err:2,prob:3};
function deck(list){let d=[];return()=>{if(!d.length)d=shuffle(list);return d.pop()}}
function typesFor(c,pools,mix){
 const av={calc:pools.calc.length>0,mc:pools.mc.length>0,tf:pools.tf.length>0,pe:pools.prob.length+pools.err.length>0};
 let w={};['calc','mc','tf','pe'].forEach(k=>{if(av[k]&&mix[k]>0)w[k]=mix[k]});
 if(!Object.keys(w).length)['calc','mc','tf','pe'].forEach(k=>{if(av[k])w[k]=1});
 let q={};if(c>=3&&av.pe&&w.pe){const w2={...w};const r=quota(c-1,w2);r.pe=(r.pe||0)+1;q=r}else q=quota(c,w);
 const out=[];for(const k of Object.keys(q))for(let i=0;i<q[k];i++)out.push(k);
 let pe=out.filter(x=>x==='pe').length,j=0;
 return out.map(t=>{if(t!=='pe')return t;j++;if(pools.prob.length&&pools.err.length){if(mix.errPref)return j%2?'err':'prob';return (j===2||(j>2&&j%3===0))?'err':'prob'}return pools.prob.length?'prob':'err'})}
function plan(spec){
 const year=+spec.year,mix=spec.mix||MIXES.misto,diff=(DIFF[spec.difficulty]||DIFF.misto).p;
 const mods=(spec.modules||[]).map(s=>({m:mod(s.id),count:s.count,fams:s.fams})).filter(x=>x.m&&available(x.m));
 const T=mods.length;if(!T)throw new Error('Sem temas');
 const manual=mods.every(x=>Number.isInteger(x.count)&&x.count>=0)&&mods.some(x=>x.count>0);
 let N=manual?mods.reduce((s,x)=>s+x.count,0):Math.max(T,Math.min(MAXN,spec.N||PERTHEME*T));
 if(!manual){const base=Math.floor(N/T);mods.forEach(x=>x.count=base);shuffle(mods.map((_,i)=>i)).slice(0,N-base*T).forEach(i=>mods[i].count++)}
 const lists=mods.map(x=>{const m=x.m;let ids=famIds(m,year);if(x.fams&&x.fams.length)ids=ids.filter(f=>x.fams.includes(f));
  const pools={calc:[],mc:[],tf:[],prob:[],err:[]};ids.forEach(f=>famTypes(m,f,year).forEach(t=>pools[t].push(f)));
  const types=typesFor(x.count,pools,mix).map(t=>({t,r:Math.random()})).sort((a,b)=>(TGRP[a.t]-TGRP[b.t])||(a.r-b.r)).map(x=>x.t);
  const decks={};const nextFam=t=>{let tt=t;if(!pools[tt].length)tt=['calc','mc','prob','err','tf'].find(k=>pools[k].length);if(!tt)return null;return(decks[tt]=decks[tt]||deck(pools[tt]))()};
  return types.map(t=>({mod:m.id,modName:m.name,type:t,fam:nextFam(t)})).filter(s=>s.fam)});
 let slots=[];
 if(spec.order==='blocks'){lists.forEach((l,bi)=>{l.forEach(s=>s.block=bi);slots.push(...l)})}
 else{const L=shuffle(lists.map(l=>[...l]));while(L.some(l=>l.length))L.forEach(l=>{if(l.length)slots.push(l.shift())})}
 N=slots.length;
 const lvlList=(n)=>{const q=quota(n,{1:diff[0],2:diff[1],3:diff[2]},false),a=[];[1,2,3].forEach(k=>{for(let i=0;i<q[k];i++)a.push(k)});for(let i=0;i<a.length-1;i++)if(Math.random()<.25)[a[i],a[i+1]]=[a[i+1],a[i]];return a};
 if(spec.order==='blocks'){const by={};slots.forEach(s=>(by[s.block]=by[s.block]||[]).push(s));Object.values(by).forEach(b=>{const l=lvlList(b.length);b.forEach((s,i)=>s.level=l[i])})}
 else{const l=lvlList(N);slots.forEach((s,i)=>s.level=l[i])}
 const w=slots.map(s=>BASE[s.type]*(1+.3*(s.level-1))),sw=w.reduce((a,b)=>a+b,0),raw=w.map(x=>x*100/sw),marks=raw.map(x=>Math.max(1,Math.floor(x)));
 let diffm=100-marks.reduce((a,b)=>a+b,0);const order=raw.map((x,i)=>[i,x-Math.floor(x)]).sort((a,b)=>b[1]-a[1]);
 for(let k=0;diffm>0;k=(k+1)%order.length,diffm--)marks[order[k][0]]++;
 for(let k=0;diffm<0;k=(k+1)%order.length){const i=order[order.length-1-k][0];if(marks[i]>1){marks[i]--;diffm++}}
 slots.forEach((s,i)=>{s.marks=marks[i];s.minutes=MIN[s.type]*(1+.25*(s.level-1))});
 const minutes=Math.max(10,Math.round(slots.reduce((a,s)=>a+s.minutes,0)/5)*5);
 return {year,N,slots,minutes,modules:mods.map(x=>x.m.id),spec}}
const qkey=q=>q.family+'|'+(q.statementTex||'')+'|'+(q.statementHtml||'')+'|'+q.prompt+'|'+(q.figure||'');
function makeQ(slot,year,used){const m=mod(slot.mod);let q=null,last=null;
 for(let t=0;t<80;t++){try{q=gen(m,slot.fam,slot.level,year,slot.type)}catch(e){q=null}if(!q)continue;last=q;if(!used.has(qkey(q)))break}
 q=q||last;if(!q)throw new Error('Falha a gerar '+slot.mod+'/'+slot.fam);used.add(qkey(q));
 q.slot=slot;q.modId=slot.mod;if(q.inputKind==='choice'&&q.mc)q.mcOrder=q.mc.options.length===2&&(q.mc.options[0]==='Verdadeira'||q.mc.options[0]==='Sim')?[0,1]:shuffle(q.mc.options.map((_,j)=>j));return q}
function build(spec){const p=plan(spec),used=new Set(),versions=spec.versions==='A'?['A']:['A','B'],out={};
 versions.forEach(v=>{out[v]=p.slots.map(s=>makeQ(s,p.year,used))});
 return {...p,versions:out}}
/* ───── interpretador de pedido livre ───── */
const NUMW={um:1,uma:1,dois:2,duas:2,tres:3,quatro:4,cinco:5,seis:6,sete:7,oito:8,nove:9,dez:10,doze:12,quinze:15,vinte:20,'vinte e cinco':25,trinta:30};
function interpret(text){const t=' '+norm(text).replace(/formula resolvente/g,'resolvente')+' ',r={modules:[],domains:[],notes:[]};if(!t.trim())return r;
 let m=t.match(/\b(7|8|9)\s*(o|\.?º|ano|anos)\b/)||t.match(/\bano\s*(7|8|9)\b/);if(m)r.year=+m[1];
 else if(/ setimo /.test(t))r.year=7;else if(/ oitavo /.test(t))r.year=8;else if(/ nono /.test(t))r.year=9;
 m=t.match(/(\d{1,2})\s*(exercicios|questoes|perguntas|itens|problemas|exercicio)/);if(m)r.N=Math.min(MAXN,Math.max(1,+m[1]));
 else{const w=Object.keys(NUMW).sort((a,b)=>b.length-a.length).find(k=>new RegExp(' '+k+' (exercicios|questoes|perguntas|itens)').test(t));if(w)r.N=NUMW[w]}
 if(/ (dificil|dificeis|desafio|desafiante|desafiantes|avancado|exigente) /.test(t))r.difficulty='desafio';
 else if(/ (facil|faceis|simples|basico|basicos|iniciar|revisao rapida) /.test(t))r.difficulty='facil';
 else if(/ (medio|media dificuldade|normal|misto|progressivo|variado) /.test(t))r.difficulty='misto';
 if(/ (erros|analise de erros|corrigir erros|onde esta o erro) /.test(t))r.mix='erros';
 else if(/ (so problemas|mais problemas|problemas|situacoes reais|contexto real) /.test(t)&&!/ \d+ problemas /.test(t))r.mix='problemas';
 else if(/ (verdadeiro ou falso|verdadeiro falso|v\/f|vf|verdadeiras ou falsas) /.test(t))r.mix='vf';
 else if(/ (escolha multipla|escolha|opcoes|alineas de escolha) /.test(t))r.mix='mc';
 else if(/ (calculo|calculos|contas|exercicios diretos|treinar calculo|rotina) /.test(t))r.mix='calculo';
 const domK={num:['numeros','numero','calculo numerico','operacoes'],alg:['algebra'],geo:['geometria','figuras','medida'],est:['estatistica e probabilidades','organizacao e tratamento de dados','dados']};
 MODS.forEach(md=>{if(md.keys.some(k=>t.includes(' '+k+' ')||t.includes(' '+k+'s ')))r.modules.push(md.id)});
 if(/ (funcao|funcoes) /.test(t)&&!['f7','f8','fq'].some(id=>r.modules.includes(id))){const byYear={7:'f7',8:'f8',9:'fq'};if(r.year)r.modules.push(byYear[r.year]);else r.modules.push('f7','f8','fq')}
 Object.keys(domK).forEach(d=>{if(domK[d].some(k=>t.includes(' '+k+' ')))r.domains.push(d)});
 if(r.domains.includes('est')&&!r.modules.includes('est')&&/ (estatistica|probabilidade|probabilidades|organizacao) /.test(t))r.modules.push('est');
 return r}
root.MathLabFichaGlobal={DOM,MODS,MIXES,DIFF,MAXN,PERTHEME,mod,available,famIds,famType,famTypes,famLabel,plan,build,interpret,quota,norm};
if(typeof module!=='undefined')module.exports=root.MathLabFichaGlobal;
})(typeof window!=='undefined'?window:globalThis);
