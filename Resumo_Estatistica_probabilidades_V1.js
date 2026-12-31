/* MathLab 7–9 · Resumo · Estatística e Probabilidades (7.º, 8.º e 9.º anos) · V1 (requer MathLab_resumo_V1.js)
   Quartis e diagrama de extremos e quartis: 8.º ano (revistos no 9.º). Histograma: 9.º ano. */
(function(){'use strict';
const T=String.raw,RS=window.MathLabResumo;if(!RS)return;const H=RS.h,S=RS.svg;
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[ri(0,a.length-1)],gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const dec=x=>String(+x.toFixed(2)).replace('.',',');
const fr=(n,d)=>{const g=gcd(n,d)||1;n/=g;d/=g;return d===1?String(n):'\\frac{'+n+'}{'+d+'}'};
const med=a=>{const n=a.length,m=n>>1;return n%2?a[m]:(a[m-1]+a[m])/2};
const five=a=>{a=[...a].sort((x,y)=>x-y);const n=a.length,h=n>>1;return [a[0],med(a.slice(0,h)),med(a),med(a.slice(n%2?h+1:h)),a[n-1]]};
/* figuras */
function bars(cats,vals,alt){const W=240,Hh=150,x0=30,y0=122,mx=Math.max(...vals),top=Math.ceil(mx/2)*2||2,sy=v=>y0-v/top*95,bw=Math.min(30,170/cats.length);let s=`<svg viewBox="0 0 ${W} ${Hh}" width="${W}" height="${Hh}" role="img" aria-label="${alt}" xmlns="http://www.w3.org/2000/svg"><rect width="${W}" height="${Hh}" fill="#fff" rx="8"/>`+S.ln(x0,y0,W-8,y0,1.8)+S.ln(x0,y0,x0,20,1.8);
 for(let v=0;v<=top;v+=top>8?4:2)s+=S.ln(x0-3,sy(v),x0,sy(v),1)+S.tx(x0-6,sy(v)+4,v,{a:'end',fs:10});
 cats.forEach((c,i)=>{const cx=x0+(i+.5)*(W-8-x0)/cats.length;s+=`<rect x="${cx-bw/2}" y="${sy(vals[i])}" width="${bw}" height="${y0-sy(vals[i])}" fill="#315ee7"/>`+S.tx(cx,y0+15,c,{fs:11})});return s+'</svg>'}
function box(t,lo,hi,alt){const W=270,Hh=78,x0=14,x1=256,sx=v=>x0+(v-lo)/(hi-lo)*(x1-x0);let s=`<svg viewBox="0 0 ${W} ${Hh}" width="${W}" height="${Hh}" role="img" aria-label="${alt}" xmlns="http://www.w3.org/2000/svg"><rect width="${W}" height="${Hh}" fill="#fff" rx="8"/>`+S.ln(x0,54,x1,54,1.2);
 const st=(hi-lo)>40?10:5;for(let v=Math.ceil(lo/st)*st;v<=hi;v+=st)s+=S.ln(sx(v),50,sx(v),58,1)+S.tx(sx(v),72,v,{fs:10});
 const[mn,q1,md,q3,mx]=t;s+=S.ln(sx(mn),24,sx(mn),38,1.8)+S.ln(sx(mx),24,sx(mx),38,1.8)+S.ln(sx(mn),31,sx(q1),31,1.8)+S.ln(sx(q3),31,sx(mx),31,1.8)+`<rect x="${sx(q1)}" y="19" width="${sx(q3)-sx(q1)}" height="24" fill="#eaf0ff" stroke="#23364b" stroke-width="1.8"/>`+S.ln(sx(md),19,sx(md),43,2.6,'#d9480f');
 s+=S.tx(sx(mn),14,'mín.',{fs:10})+S.tx(sx(q1),14,'Q₁',{fs:10})+S.tx(sx(md),14,'Q₂',{fs:10,c:'#d9480f'})+S.tx(sx(q3),14,'Q₃',{fs:10})+S.tx(sx(mx),14,'máx.',{fs:10});return s+'</svg>'}
function pie(parts,alt){const cx=70,cy=70,r=58,cols=['#315ee7','#d9480f','#2b8a3e','#f0b429'];let a=-Math.PI/2,s=`<svg viewBox="0 0 150 140" width="150" height="140" role="img" aria-label="${alt}" xmlns="http://www.w3.org/2000/svg">`;
 parts.forEach((p,i)=>{const b=a+p*2*Math.PI,x1=cx+r*Math.cos(a),y1=cy+r*Math.sin(a),x2=cx+r*Math.cos(b),y2=cy+r*Math.sin(b);s+=`<path d="M${cx},${cy} L${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 ${p>.5?1:0} 1 ${x2.toFixed(1)},${y2.toFixed(1)} Z" fill="${cols[i%4]}" stroke="#fff" stroke-width="2"/>`;a=b});return s+'</svg>'}
const row=(...a)=>`<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;align-items:center">${a.join('')}</div>`;
/* exemplos dinâmicos */
const dynMed=()=>{const n=pick([6,7,8,9]),d=[...Array(n)].map(()=>ri(2,15)),s=[...d].sort((a,b)=>a-b),mean=d.reduce((a,b)=>a+b)/n,cnt={};d.forEach(x=>cnt[x]=(cnt[x]||0)+1);const mxc=Math.max(...Object.values(cnt)),modes=Object.keys(cnt).filter(k=>cnt[k]===mxc);
 return `<div>Dados: \\(${d.join(';\\ ')}\\)</div><ol><li>Média: \\(\\dfrac{${d.join('+')}}{${n}}=${dec(mean)}\\)</li><li>Ordenados: \\(${s.join(';\\ ')}\\)</li><li>Mediana: ${n%2?`o valor central, \\(${med(s)}\\)`:`a média dos dois valores centrais, \\(${dec(med(s))}\\)`}</li><li>Moda: ${mxc===1?'não há (todos aparecem uma vez)':'\\('+modes.join('\\text{ e }')+'\\)'}</li><li>Amplitude: \\(${s[n-1]}-${s[0]}=${s[n-1]-s[0]}\\)</li></ol>`};
const dynQ=()=>{const n=pick([9,10,11,12]),d=[...Array(n)].map(()=>ri(10,50)).sort((a,b)=>a-b),f=five(d);
 return `<div>Dados ordenados: \\(${d.join(';\\ ')}\\)</div><ol><li>\\(Q_2\\) (mediana) \\(=${dec(f[2])}\\)</li><li>\\(Q_1\\) = mediana da metade inferior \\(=${dec(f[1])}\\)</li><li>\\(Q_3\\) = mediana da metade superior \\(=${dec(f[3])}\\)</li><li>Amplitude interquartil: \\(${dec(f[3])}-${dec(f[1])}=${dec(f[3]-f[1])}\\)</li></ol>`+box(f,Math.floor((f[0]-4)/5)*5,Math.ceil((f[4]+4)/5)*5,'Diagrama de extremos e quartis')};
const dynP=()=>{const a=ri(2,6),b=ri(2,6),c=ri(1,5),t=a+b+c,col=pick([['vermelhas',a,'vermelha'],['azuis',b,'azul'],['verdes',c,'verde']]),pl=(n,sg,pg)=>n===1?sg:pg;
 return `<div>Um saco tem ${a} ${pl(a,'bola vermelha','bolas vermelhas')}, ${b} ${pl(b,'azul','azuis')} e ${c} ${pl(c,'verde','verdes')}. Tira-se uma bola ao acaso. Qual é a probabilidade de ser ${col[2]}?</div><ol><li>Casos possíveis: \\(${a}+${b}+${c}=${t}\\)</li><li>Casos favoráveis: \\(${col[1]}\\)</li></ol><div class="mlr-ans">Resposta: \\(P=${fr(col[1],t)}\\)</div>`};
const dynFreq=()=>{const cats=['A','B','C','D'],f=cats.map(()=>ri(2,9)),n=f.reduce((a,b)=>a+b);
 return `<div>Tabela de frequências (total \\(${n}\\)):</div>`+H.table(cats.map((c,i)=>[c,f[i],'\\('+fr(f[i],n)+'\\)',dec(f[i]/n*100)+' %']),['Classe','Freq. absoluta','Freq. relativa','Percentagem'])};
/* cartões */
const cards=[
{id:'dados',ic:'🗂️',t:'Organizar dados: variáveis e frequências',short:'Dados e frequências',
 key:T`A <b>variável</b> pode ser <b>qualitativa</b> (cor, desporto) ou <b>quantitativa</b>: <b>discreta</b> (números inteiros, por contagem) ou <b>contínua</b> (medições, como a altura). A <b>frequência absoluta</b> é o número de vezes que um valor aparece; a <b>frequência relativa</b> é a fração do total.`,
 formula:H.formula(T`\(f_r=\dfrac{\text{frequência absoluta}}{\text{total de dados}}\)`,T`\(\text{soma das frequências relativas}=1\ (100\,\%)\)`),
 ex:H.ex(T`Em \(25\) alunos, \(10\) vão a pé. Qual é a frequência relativa em percentagem?`,[T`\(f_r=\dfrac{10}{25}=0{,}4\)`],T`\(40\,\%\)`),
 warn:T`Uma frequência relativa nunca é maior do que \(1\) (nem \(100\,\%\)).`,dyn:dynFreq},
{id:'graf',ic:'📊',t:'Gráficos estatísticos e leitura crítica',short:'Gráficos',
 by:{7:{key:T`<b>Gráfico de barras</b>: compara categorias ou valores discretos. <b>Gráfico de linhas</b>: mostra a evolução ao longo do tempo. <b>Gráfico circular</b>: cada setor representa a frequência relativa (a soma é \(100\,\%\)). Lê sempre o <b>título</b>, as <b>escalas</b> e as <b>unidades</b>.`},8:{key:T`<b>Gráfico de barras</b>: compara categorias ou valores discretos. <b>Gráfico circular</b>: cada setor representa a frequência relativa (a soma é \(100\,\%\)). Lê sempre o <b>título</b>, as <b>escalas</b> e as <b>unidades</b>.`}},
 key:T`<b>Gráfico de barras</b>: compara categorias ou valores discretos. <b>Gráfico de linhas</b> (7.º): mostra a evolução ao longo do tempo. <b>Gráfico circular</b>: cada setor representa a frequência relativa (a soma é \(100\,\%\)). <b>Histograma</b> (9.º): dados agrupados em classes, com barras juntas. Lê sempre o <b>título</b>, as <b>escalas</b> e as <b>unidades</b>.`,
 fig:H.fig(row(bars(['A','B','C','D'],[4,7,5,8],'Gráfico de barras'),pie([.4,.3,.2,.1],'Gráfico circular')),'Gráfico de barras · gráfico circular'),
 ex:H.ex(T`Num gráfico circular, o setor de uma categoria tem \(90^\circ\). Que percentagem representa?`,[T`\(\dfrac{90}{360}=0{,}25\)`],T`\(25\,\%\)`),
 warn:T`Um eixo que <b>não começa em zero</b> exagera as diferenças. Antes de concluir, compara os valores reais.`},
{id:'medidas',ic:'🎯',t:'Média, moda, mediana e amplitude',short:'Média, moda e mediana',
 by:{7:{formula:H.formula(T`\(\bar{x}=\dfrac{x_1+x_2+\cdots+x_n}{n}\)`)}},
 key:T`<b>Média</b>: soma dos valores a dividir pelo número de valores. <b>Moda</b>: valor mais frequente (pode não existir ou haver mais do que uma). <b>Mediana</b>: valor central dos dados <b>ordenados</b> (se o número de dados é par, é a média dos dois centrais). <b>Amplitude</b>: máximo menos mínimo. A média é sensível a <b>valores extremos</b>; a mediana não.`,
 formula:H.formula(T`\(\bar{x}=\dfrac{x_1+x_2+\cdots+x_n}{n}\)`,T`\(\text{média com frequências: }\bar{x}=\dfrac{\sum f_i\,x_i}{n}\ (8.^\circ\text{ e }9.^\circ)\)`),
 ex:H.ex(T`Calcula a média, a moda e a mediana de \(3,\,5,\,5,\,8,\,9\).`,[T`Média: \(\dfrac{3+5+5+8+9}{5}=6\)`,T`Moda: \(5\)`,T`Mediana (valor central): \(5\)`],T`Média \(6\), moda \(5\), mediana \(5\).`),
 warn:T`Antes de calcular a mediana, <b>ordena os dados</b>.`,dyn:dynMed},
{id:'quartis',ic:'📦',t:'Quartis e diagrama de extremos e quartis',short:'Quartis e diagrama',y:[8,9],by:{9:{t:'Quartis e diagrama de extremos e quartis (revisão)'}},
 key:T`Os <b>quartis</b> dividem os dados ordenados em quatro partes com o mesmo número de dados. \(Q_2\) é a mediana; \(Q_1\) é a mediana da metade inferior e \(Q_3\) a da metade superior. A <b>amplitude interquartil</b> é \(Q_3-Q_1\) e mede a dispersão de metade dos dados. O <b>diagrama de extremos e quartis</b> mostra o mínimo, \(Q_1\), \(Q_2\), \(Q_3\) e o máximo.`,
 formula:H.formula(T`\(\text{AIQ}=Q_3-Q_1\)`),
 fig:H.fig(box([12,20,26,34,45],10,50,'Diagrama de extremos e quartis'),'A caixa vai de \\(Q_1\\) a \\(Q_3\\); o traço vermelho é a mediana'),
 ex:H.ex(T`Determina os quartis de \(2,\,4,\,6,\,8,\,10,\,12,\,14\).`,[T`\(Q_2=8\)`,T`Metade inferior \(2,4,6\): \(Q_1=4\)`,T`Metade superior \(10,12,14\): \(Q_3=12\)`],T`\(Q_1=4\), \(Q_2=8\), \(Q_3=12\); AIQ \(=8\).`),
 warn:T`Com um número ímpar de dados, a mediana <b>não entra</b> em nenhuma das metades.`,dyn:dynQ},
{id:'prob',ic:'🎲',t:'Probabilidade de um acontecimento',short:'Probabilidade',
 key:T`Numa experiência aleatória com resultados <b>equiprováveis</b>, a <b>Lei de Laplace</b> dá a probabilidade de um acontecimento. A probabilidade está sempre entre \(0\) e \(1\): \(0\) para o acontecimento <b>impossível</b> e \(1\) para o <b>certo</b>. A frequência relativa, ao repetir muitas vezes a experiência, aproxima-se da probabilidade.`,
 formula:H.formula(T`\(P(A)=\dfrac{\text{casos favoráveis}}{\text{casos possíveis}}\)`,T`\(0\le P(A)\le1\)`),
 ex:H.ex(T`Lança-se um dado equilibrado. Qual é a probabilidade de sair um número maior do que \(4\)?`,[T`Favoráveis: \(5\) e \(6\) (2 casos)`,T`Possíveis: \(6\)`],T`\(P=\dfrac{2}{6}=\dfrac13\)`),
 warn:T`Os casos têm de ser <b>equiprováveis</b>. Numa roleta com setores diferentes, não basta contar os setores.`,dyn:dynP},
{id:'complem',ic:'🔀',t:'Complementar, tabelas, árvores e diagramas',short:'Complementar e árvores',y:[8,9],
 by:{8:{key:T`<b>Acontecimento contrário</b>: \(P(\bar{A})=1-P(A)\). Em <b>tabelas de dupla entrada</b> e em <b>diagramas de árvore</b>, contam-se os casos de uma experiência com duas etapas; no <b>diagrama de Venn</b> representam-se acontecimentos como conjuntos.`,formula:H.formula(T`\(P(\bar{A})=1-P(A)\)`)}},
 key:T`<b>Acontecimento contrário</b>: \(P(\bar{A})=1-P(A)\). Em <b>tabelas de dupla entrada</b> e em <b>diagramas de árvore</b>, contam-se os casos de uma experiência com duas etapas; no <b>diagrama de Venn</b> representam-se acontecimentos como conjuntos. No 9.º ano, dois acontecimentos <b>disjuntos</b> (sem resultados comuns) verificam \(P(A\cup B)=P(A)+P(B)\).`,
 formula:H.formula(T`\(P(\bar{A})=1-P(A)\)`,T`\(A\cap B=\varnothing\ \Rightarrow\ P(A\cup B)=P(A)+P(B)\)`),
 ex:H.ex(T`Lançam-se duas moedas. Qual é a probabilidade de saírem duas faces diferentes?`,[T`Casos possíveis: \(FF,\,FC,\,CF,\,CC\) (4)`,T`Favoráveis: \(FC\) e \(CF\) (2)`],T`\(P=\dfrac24=\dfrac12\)`),
 warn:T`Em «pelo menos um» é mais fácil usar o contrário: \(P=1-P(\text{nenhum})\).`},
{id:'crit',ic:'🧐',t:'População, amostra e análise crítica de conclusões',short:'Análise crítica',
 key:T`A <b>população</b> é o conjunto de todos os elementos em estudo; a <b>amostra</b> é uma parte dela. Uma amostra deve ser <b>representativa</b> e suficientemente grande para se generalizar. Ao criticar uma conclusão, verifica: a amostra, a escolha da medida (média ou mediana), os <b>valores extremos</b>, a escala do gráfico e se se compara número ou percentagem.`,
 ex:H.ex(T`Uma turma tem uma média de \(15\) € de mesada, mas um aluno recebe \(100\) €. A média descreve bem a turma?`,[T`O valor extremo \(100\) puxa a média para cima`,T`A mediana é mais representativa`],T`Não: a mediana descreve melhor o valor habitual.`),
 warn:T`Uma percentagem maior não significa um número maior: depende do total de cada grupo.`}
];
RS.mount({title:'Estatística e Probabilidades',sub:'cartões de estudo',subFor:y=>y+'.º ano · cartões de estudo',cards,bar:'.mode'});
})();
