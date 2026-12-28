/* MathLab 7–9 · Potências · código original do módulo (Potencias_V3.html) extraído sem alterações + adaptador para a Ficha global.
   Requer MathLab_sandbox_V1.js e MathLab_adaptador_V1.js */
(function(root){'use strict';
const SB=root.MathLabSandbox.make();const A=root.MathLabAdapt;
/* ── original: script da página Potencias_V3.html ── */
(function(document,window){

(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const rnd = (min,max) => Math.floor(Math.random()*(max-min+1))+min;
  const pick = list => list[rnd(0,list.length-1)];
  const levelNames = {1:'Principiante',2:'Intermédio',3:'Especialista'};
  const typeNames = {calcular:'Cálculo estratégico',unica:'Uma única potência',completar:'Completar',comparar:'Comparar e ordenar',positivo:'Expoentes positivos',selecao:'Seleção e análise de erros',problema:'Problemas e desafios'};
  let atual = null;

  function pow(base, exp){ return Math.pow(base,exp); }
  function frac(n,d){
    const g=(a,b)=>b?g(b,a%b):Math.abs(a); const k=g(n,d); n/=k; d/=k;
    if(d<0){n=-n;d=-d} return d===1?String(n):`\\frac{${n}}{${d}}`;
  }
  function expText(n){ return n<0?`(${n})`:String(n); }
  function result({category,instruction,question,answer,steps,rule}){ return {category,instruction,question,answer,steps,rule}; }

  // Frações exatas usadas no motor do 8.º ano.
  function rat(n,d=1){
    if(d===0) throw new Error('Denominador nulo');
    const g=(a,b)=>b?g(b,a%b):Math.abs(a);
    const k=g(n,d); n/=k; d/=k;
    if(d<0){n=-n;d=-d}
    return {n,d};
  }
  function ratPow(a,e){
    if(e===0) return rat(1);
    const k=Math.abs(e), p=rat(Math.pow(a.n,k),Math.pow(a.d,k));
    return e>0?p:rat(p.d,p.n);
  }
  function ratMul(a,b){ return rat(a.n*b.n,a.d*b.d); }
  function ratDiv(a,b){ return rat(a.n*b.d,a.d*b.n); }
  function ratValue(a){ return a.n/a.d; }
  function ratLatex(a){
    if(a.d===1) return String(a.n);
    return a.n<0?'-\\frac{'+Math.abs(a.n)+'}{'+a.d+'}':'\\frac{'+a.n+'}{'+a.d+'}';
  }
  function baseLatex(a){
    if(a.d===1) return a.n<0?'('+a.n+')':String(a.n);
    const inside=a.n<0?'-\\frac{'+Math.abs(a.n)+'}{'+a.d+'}':'\\frac{'+a.n+'}{'+a.d+'}';
    return '\\left('+inside+'\\right)';
  }
  function powerLatex(a,e){ return baseLatex(a)+'^{'+e+'}'; }
  let baseKindCursor=0;
  function randomRationalBase(level){
    // Alternância deliberada: em cada quatro bases surgem os quatro tipos curriculares.
    const kinds=['int+','int-','frac+','frac-'];
    const kind=kinds[baseKindCursor++ % kinds.length];
    if(kind==='int+') return rat(rnd(2,6));
    if(kind==='int-') return rat(-rnd(2,5));
    let n=rnd(1,5),d=rnd(2,6); while(n===d)n=rnd(1,5);
    return rat(kind==='frac-'?-n:n,d);
  }

  function gen7(level, wanted){
    const categories = level===1?['calcular','unica']:level===2?['calcular','unica','completar','comparar']:['unica','completar','comparar','calcular'];
    const c=wanted==='misto'?pick(categories):wanted==='positivo'?'unica':wanted;
    if(c==='comparar'){
      const b=rnd(2,8),m=rnd(2,6),n=m+rnd(1,4), leftFirst=Math.random()<.5;
      const a=leftFirst?m:n, d=leftFirst?n:m, sign=a>d?'>':'<';
      return result({category:c,instruction:'Completa com <, > ou =.',question:`${b}^{${a}}\\;\\square\\;${b}^{${d}}`,answer:`${b}^{${a}}${sign}${b}^{${d}}`,steps:[{t:'As potências têm a mesma base, positiva e superior a 1.',m:`${a}${sign}${d}`},{t:'Comparamos os expoentes.',m:`${b}^{${a}}${sign}${b}^{${d}}`}],rule:'Com a mesma base superior a 1, a maior potência é a que tem maior expoente.'});
    }
    if(c==='completar'){
      const b=rnd(2,8),a=rnd(2,6),x=rnd(1,6), op=Math.random()<.5?'produto':'quociente';
      if(op==='produto') return result({category:c,instruction:'Determina o expoente em falta.',question:`${b}^{${a}}\\times${b}^{\\square}=${b}^{${a+x}}`,answer:`\\square=${x}`,steps:[{t:'No produto de potências com a mesma base, adicionamos os expoentes.',m:`${a}+\\square=${a+x}`},{t:'Determinamos o valor em falta.',m:`\\square=${a+x}-${a}=${x}`}],rule:'Mantém-se a base e adicionam-se os expoentes.'});
      const top=a+x;
      return result({category:c,instruction:'Determina o expoente em falta.',question:`\\frac{${b}^{${top}}}{${b}^{\\square}}=${b}^{${a}}`,answer:`\\square=${x}`,steps:[{t:'No quociente de potências com a mesma base, subtraímos os expoentes.',m:`${top}-\\square=${a}`},{t:'Determinamos o valor em falta.',m:`\\square=${top}-${a}=${x}`}],rule:'Mantém-se a base e subtraem-se os expoentes.'});
    }
    if(c==='calcular' && level===1){
      const b=rnd(2,6),e=rnd(2,4),v=pow(b,e);
      return result({category:c,instruction:'Calcula o valor da potência.',question:`${b}^{${e}}`,answer:String(v),steps:[{t:'Escrevemos a potência como um produto de fatores iguais.',m:`${b}^{${e}}=${Array(e).fill(b).join('\\times')}`},{t:'Efetuamos a multiplicação.',m:`${b}^{${e}}=${v}`}],rule:'O expoente indica quantas vezes a base aparece como fator.'});
    }
    if(c==='calcular'){
      const b=rnd(2,4),m=rnd(2,5),n=rnd(1,4);
      return result({category:c,instruction:'Calcula.',question:`\\frac{${b}^{${m+n}}}{${b}^{${m}}}`,answer:String(pow(b,n)),steps:[{t:'Aplicamos a regra do quociente de potências com a mesma base.',m:`\\frac{${b}^{${m+n}}}{${b}^{${m}}}=${b}^{${m+n}-${m}}`},{t:'Reduzimos e calculamos.',m:`${b}^{${n}}=${pow(b,n)}`}],rule:'No quociente, mantém-se a base e subtraem-se os expoentes.'});
    }
    if(c==='unica' && level===1){
      const b=rnd(2,8),m=rnd(2,6),n=rnd(2,5),product=Math.random()<.5;
      return product?result({category:c,instruction:'Escreve na forma de uma única potência.',question:`${b}^{${m}}\\times${b}^{${n}}`,answer:`${b}^{${m+n}}`,steps:[{t:'As potências têm a mesma base.',m:`${b}^{${m}}\\times${b}^{${n}}=${b}^{${m}+${n}}`},{t:'Adicionamos os expoentes.',m:`${b}^{${m+n}}`}],rule:'Produto com a mesma base: mantém-se a base e adicionam-se os expoentes.'}):result({category:c,instruction:'Escreve na forma de uma única potência.',question:`\\frac{${b}^{${m+n}}}{${b}^{${n}}}`,answer:`${b}^{${m}}`,steps:[{t:'As potências têm a mesma base.',m:`\\frac{${b}^{${m+n}}}{${b}^{${n}}}=${b}^{${m+n}-${n}}`},{t:'Subtraímos os expoentes.',m:`${b}^{${m}}`}],rule:'Quociente com a mesma base: mantém-se a base e subtraem-se os expoentes.'});
    }
    if(c==='unica' && level===2){
      const kind=rnd(1,3),n=rnd(2,5);
      if(kind===1){const a=rnd(2,5),b=rnd(2,5);return result({category:c,instruction:'Escreve na forma de uma única potência.',question:`${a}^{${n}}\\times${b}^{${n}}`,answer:`${a*b}^{${n}}`,steps:[{t:'As potências têm o mesmo expoente.',m:`${a}^{${n}}\\times${b}^{${n}}=(${a}\\times${b})^{${n}}`},{t:'Multiplicamos as bases.',m:`${a*b}^{${n}}`}],rule:'Produto com o mesmo expoente: multiplicam-se as bases e mantém-se o expoente.'});}
      if(kind===2){const b=rnd(2,6),m=rnd(2,4);return result({category:c,instruction:'Escreve na forma de uma única potência.',question:`\\left(${b}^{${m}}\\right)^{${n}}`,answer:`${b}^{${m*n}}`,steps:[{t:'Numa potência de potência, multiplicamos os expoentes.',m:`\\left(${b}^{${m}}\\right)^{${n}}=${b}^{${m}\\times${n}}`},{t:'Efetuamos o produto dos expoentes.',m:`${b}^{${m*n}}`}],rule:'Potência de potência: mantém-se a base e multiplicam-se os expoentes.'});}
      const q=rnd(2,4),k=rnd(2,4);return result({category:c,instruction:'Escreve na forma de uma única potência.',question:`\\frac{${q*k}^{${n}}}{${q}^{${n}}}`,answer:`${k}^{${n}}`,steps:[{t:'As potências têm o mesmo expoente.',m:`\\frac{${q*k}^{${n}}}{${q}^{${n}}}=\\left(\\frac{${q*k}}{${q}}\\right)^{${n}}`},{t:'Dividimos as bases.',m:`${k}^{${n}}`}],rule:'Quociente com o mesmo expoente: dividem-se as bases e mantém-se o expoente.'});
    }
    const b=rnd(2,5),m=rnd(2,4),n=rnd(2,4),d=rnd(1,Math.min(4,m*n-1)),final=m*n-d;
    return result({category:c,instruction:'Escreve na forma de uma única potência.',question:`\\frac{\\left(${b}^{${m}}\\right)^{${n}}}{${b}^{${d}}}`,answer:`${b}^{${final}}`,steps:[{t:'Aplicamos a regra da potência de potência.',m:`\\frac{${b}^{${m*n}}}{${b}^{${d}}}`},{t:'Aplicamos a regra do quociente com a mesma base.',m:`${b}^{${m*n}-${d}}`},{t:'Reduzimos o expoente.',m:`${b}^{${final}}`}],rule:'Aplicamos uma regra de cada vez: primeiro a potência de potência e depois o quociente.'});
  }

  function gen7Revised(level,wanted){
    if(level<3)return gen7(level,wanted);
    const categories=['calcular','calcular','unica','unica','completar','comparar'];
    let c=wanted==='misto'?pick(categories):wanted==='positivo'?'unica':wanted;
    if(wanted==='misto'&&Math.random()<.12)c='selecao';

    if(c==='selecao'){
      const b=rnd(2,5),hard=Math.random()<.35;
      let question,correct,wrong,steps;
      if(hard){
        const m=rnd(2,3),n=rnd(2,3),p=rnd(1,4),d=rnd(1,4);correct=m*n+p-d;
        question=`\\frac{\\left(${b}^{${m}}\\right)^{${n}}\\times${b}^{${p}}}{${b}^{${d}}}`;
        wrong=[m+n+p-d,m*n+p+d,(m+n)*p-d];
        steps=[{t:'Aplicamos sucessivamente potência de potência, produto e quociente.',m:`${b}^{${m}\\times${n}+${p}-${d}}`},{t:'Efetuamos as operações com os expoentes.',m:`${b}^{${correct}}`}];
      }else{
        const m=rnd(2,6),n=rnd(2,6),d=rnd(1,Math.min(5,m+n-1));correct=m+n-d;
        question=`\\frac{${b}^{${m}}\\times${b}^{${n}}}{${b}^{${d}}}`;
        wrong=[m+n+d,m-n-d,m*n-d];
        steps=[{t:'No numerador adicionamos os expoentes e, depois, subtraímos o expoente do denominador.',m:`${b}^{${m}+${n}-${d}}`},{t:'Reduzimos o expoente.',m:`${b}^{${correct}}`}];
      }
      const exps=[correct,...wrong].filter((v,i,a)=>v>0&&a.indexOf(v)===i);while(exps.length<4){const v=correct+rnd(1,5);if(!exps.includes(v))exps.push(v)}
      for(let i=exps.length-1;i>0;i--){const j=rnd(0,i);[exps[i],exps[j]]=[exps[j],exps[i]]}
      const letters=['A','B','C','D'],index=exps.indexOf(correct),options=exps.map((e,i)=>`\\text{(${letters[i]})}\\;${b}^{${e}}`);
      return result({category:c,instruction:'Seleciona a expressão equivalente.',question:question+'\\qquad\\begin{array}{ll}'+options[0]+'&'+options[1]+'\\\\[6pt]'+options[2]+'&'+options[3]+'\\end{array}',answer:`\\text{Opção ${letters[index]}: }${b}^{${correct}}`,steps:[...steps,{t:'Selecionamos a opção correspondente.',m:`\\text{Opção ${letters[index]}}`}],rule:'Resolve-se uma regra de cada vez e só depois se escolhe a opção equivalente.'});
    }

    if(c==='calcular'){
      const kind=rnd(1,3);
      if(kind===1){
        const b=rnd(2,4),m=rnd(2,5),n=rnd(2,5),d=rnd(1,Math.min(5,m+n-1)),final=m+n-d;
        return result({category:c,instruction:'Calcula.',question:`\\frac{${b}^{${m}}\\times${b}^{${n}}}{${b}^{${d}}}`,answer:String(pow(b,final)),steps:[{t:'No numerador, aplicamos a regra do produto de potências com a mesma base.',m:`\\frac{${b}^{${m+n}}}{${b}^{${d}}}`},{t:'Aplicamos a regra do quociente.',m:`${b}^{${m+n}-${d}}=${b}^{${final}}`},{t:'Calculamos a potência.',m:`${b}^{${final}}=${pow(b,final)}`}],rule:'Produto no numerador seguido de quociente de potências com a mesma base.'});
      }
      if(kind===2){
        const b=rnd(2,3),m=rnd(2,3),n=rnd(2,3),p=rnd(1,3),d=rnd(1,Math.min(4,m*n+p-1)),final=m*n+p-d;
        return result({category:c,instruction:'Calcula.',question:`\\frac{\\left(${b}^{${m}}\\right)^{${n}}\\times${b}^{${p}}}{${b}^{${d}}}`,answer:String(pow(b,final)),steps:[{t:'Aplicamos a regra da potência de potência.',m:`\\frac{${b}^{${m*n}}\\times${b}^{${p}}}{${b}^{${d}}}`},{t:'No numerador, adicionamos os expoentes.',m:`\\frac{${b}^{${m*n+p}}}{${b}^{${d}}}`},{t:'No quociente, subtraímos os expoentes.',m:`${b}^{${m*n+p-d}}=${b}^{${final}}`},{t:'Calculamos a potência.',m:`${b}^{${final}}=${pow(b,final)}`}],rule:'Aplicamos, pela ordem adequada, potência de potência, produto e quociente.'});
      }
      const a=rnd(2,4),k=rnd(2,4),b=a*k,n=rnd(2,4),value=pow(k,n);
      return result({category:c,instruction:'Calcula sem desenvolver inicialmente as potências.',question:`\\frac{${b}^{${n}}}{${a}^{${n}}}`,answer:String(value),steps:[{t:'As potências têm o mesmo expoente; dividimos as bases.',m:`\\frac{${b}^{${n}}}{${a}^{${n}}}=\\left(\\frac{${b}}{${a}}\\right)^{${n}}`},{t:'Simplificamos a base e calculamos.',m:`${k}^{${n}}=${value}`}],rule:'No quociente de potências com o mesmo expoente, dividem-se as bases e conserva-se o expoente.'});
    }

    if(c==='unica'){
      const kind=rnd(1,3);
      if(kind===1){const b=rnd(2,6),m=rnd(2,6),n=rnd(2,6),d=rnd(1,Math.min(5,m+n-1)),final=m+n-d;return result({category:c,instruction:'Escreve na forma de uma única potência.',question:`\\frac{${b}^{${m}}\\times${b}^{${n}}}{${b}^{${d}}}`,answer:`${b}^{${final}}`,steps:[{t:'No numerador, adicionamos os expoentes.',m:`\\frac{${b}^{${m+n}}}{${b}^{${d}}}`},{t:'No quociente, subtraímos o expoente do denominador.',m:`${b}^{${m+n}-${d}}=${b}^{${final}}`}],rule:'Produto no numerador seguido de quociente de potências com a mesma base.'});}
      if(kind===2){const b=rnd(2,5),m=rnd(2,4),n=rnd(2,4),p=rnd(1,4),d=rnd(1,Math.min(5,m*n+p-1)),final=m*n+p-d;return result({category:c,instruction:'Escreve na forma de uma única potência.',question:`\\frac{\\left(${b}^{${m}}\\right)^{${n}}\\times${b}^{${p}}}{${b}^{${d}}}`,answer:`${b}^{${final}}`,steps:[{t:'Aplicamos a regra da potência de potência.',m:`\\frac{${b}^{${m*n}}\\times${b}^{${p}}}{${b}^{${d}}}`},{t:'No numerador, adicionamos os expoentes.',m:`\\frac{${b}^{${m*n+p}}}{${b}^{${d}}}`},{t:'No quociente, subtraímos os expoentes.',m:`${b}^{${m*n+p-d}}=${b}^{${final}}`}],rule:'Aplicamos sucessivamente potência de potência, produto e quociente.'});}
      const a=rnd(2,4),k=rnd(2,4),b=a*k,n=rnd(2,5);return result({category:c,instruction:'Escreve na forma de uma única potência.',question:`\\frac{${b}^{${n}}}{${a}^{${n}}}`,answer:`${k}^{${n}}`,steps:[{t:'As potências têm o mesmo expoente.',m:`\\frac{${b}^{${n}}}{${a}^{${n}}}=\\left(\\frac{${b}}{${a}}\\right)^{${n}}`},{t:'Dividimos as bases e conservamos o expoente.',m:`${k}^{${n}}`}],rule:'No quociente de potências com o mesmo expoente, dividem-se as bases.'});
    }

    if(c==='completar'){
      const b=rnd(2,6),m=rnd(2,6),x=rnd(2,6),d=rnd(1,Math.min(5,m+x-1)),final=m+x-d;
      return result({category:c,instruction:'Determina o expoente em falta.',question:`\\frac{${b}^{${m}}\\times${b}^{\\square}}{${b}^{${d}}}=${b}^{${final}}`,answer:`\\square=${x}`,steps:[{t:'O expoente final resulta da soma no numerador e da subtração no quociente.',m:`${m}+\\square-${d}=${final}`},{t:'Determinamos o expoente desconhecido.',m:`\\square=${final}+${d}-${m}=${x}`}],rule:'Num produto adicionam-se os expoentes; num quociente subtraem-se.'});
    }

    if(c==='comparar'&&Math.random()<.6){
      const a=rnd(2,5),b=rnd(2,5),n=rnd(2,5),left=a*b,right=rnd(2,Math.max(2,left-1));
      return result({category:c,instruction:'Completa com <, > ou =, sem desenvolver as potências.',question:`${a}^{${n}}\\times${b}^{${n}}\\;\\square\\;${right}^{${n}}`,answer:`${a}^{${n}}\\times${b}^{${n}}>${right}^{${n}}`,steps:[{t:'As potências do primeiro membro têm o mesmo expoente.',m:`${a}^{${n}}\\times${b}^{${n}}=(${a}\\times${b})^{${n}}=${left}^{${n}}`},{t:'As bases são positivas e o expoente é o mesmo.',m:`${left}>${right}\\Rightarrow${left}^{${n}}>${right}^{${n}}`}],rule:'Com o mesmo expoente positivo, comparam-se as bases positivas.'});
    }
    return gen7(2,'comparar');
  }

  function gen8(level,wanted){
    const categories=level===1?['calcular','positivo','comparar']:['calcular','unica','positivo','completar','comparar'];
    let c=wanted==='misto'?pick(categories):wanted;
    if(wanted==='misto' && level===3 && Math.random()<.10)c='selecao';

    if(c==='selecao'){
      const b=randomRationalBase(3),hard=Math.random()<.25;
      let original,correct,wrong;
      if(hard){
        const m=pick([-3,-2,2,3]),n=pick([-3,-2,2,3]),p=pick([-3,-2,-1,1,2,3]),d=pick([-3,-2,-1,1,2,3]);
        correct=m*n+p-d;
        original='\\frac{\\left['+powerLatex(b,m)+'\\right]^{'+n+'}\\times'+powerLatex(b,p)+'}{'+powerLatex(b,d)+'}';
        wrong=[m+n+p-d,m*n+p+d,(m+n)*p-d];
      }else{
        const m=pick([-4,-3,-2,2,3,4]),n=pick([-4,-3,-2,2,3,4]),d=pick([-3,-2,-1,1,2,3]);
        correct=m+n-d;
        original='\\frac{'+powerLatex(b,m)+'\\times'+powerLatex(b,n)+'}{'+powerLatex(b,d)+'}';
        wrong=[m-n-d,m+n+d,m*n-d];
      }
      const exponents=[correct,...wrong].filter((v,i,a)=>a.indexOf(v)===i);
      while(exponents.length<4)exponents.push(correct+rnd(1,5)+exponents.length);
      for(let i=exponents.length-1;i>0;i--){const j=rnd(0,i);[exponents[i],exponents[j]]=[exponents[j],exponents[i]]}
      const letters=['A','B','C','D'],correctIndex=exponents.indexOf(correct);
      const options=exponents.map((e,i)=>'\\text{('+letters[i]+')}\\;'+powerLatex(b,e));
      const question=original+'\\qquad\\begin{array}{ll}'+options[0]+'&'+options[1]+'\\\\[6pt]'+options[2]+'&'+options[3]+'\\end{array}';
      return result({category:c,instruction:'Seleciona a expressão equivalente.',question,answer:'\\text{Opção '+letters[correctIndex]+': }'+powerLatex(b,correct),steps:[{t:hard?'Aplicamos potência de potência, produto no numerador e quociente.':'No numerador adicionamos os expoentes; depois subtraímos o expoente do denominador.',m:hard?baseLatex(b)+'^{m\\times n+p-d}':baseLatex(b)+'^{m+n-d}'},{t:'Substituímos pelos expoentes da expressão.',m:powerLatex(b,correct)},{t:'Identificamos a opção correspondente.',m:'\\text{Opção '+letters[correctIndex]+'}'}],rule:hard?'Questão de seleção avançada com três regras sucessivas.':'Questão de seleção com produto e quociente de potências com a mesma base.'});
    }
    if(c==='comparar'){
      const b=rnd(2,8),m=rnd(-5,1),n=rnd(m+1,5),swap=Math.random()<.5,a=swap?n:m,d=swap?m:n,sign=a>d?'>':'<';
      return result({category:c,instruction:'Completa com <, > ou =.',question:`${b}^{${a}}\\;\\square\\;${b}^{${d}}`,answer:`${b}^{${a}}${sign}${b}^{${d}}`,steps:[{t:'A base é a mesma, positiva e superior a 1.',m:`${a}${sign}${d}`},{t:'Comparamos os expoentes.',m:`${b}^{${a}}${sign}${b}^{${d}}`}],rule:'Para uma base superior a 1, a ordem das potências acompanha a ordem dos expoentes.'});
    }
    if(c==='completar'){
      const b=rnd(2,7),a=rnd(-4,4),x=rnd(-4,4),sum=a+x;
      return result({category:c,instruction:'Determina o expoente em falta.',question:`${b}^{${a}}\\times${b}^{\\square}=${b}^{${sum}}`,answer:`\\square=${x}`,steps:[{t:'Adicionamos os expoentes porque as bases são iguais.',m:`${expText(a)}+\\square=${expText(sum)}`},{t:'Isolamos o expoente desconhecido.',m:`\\square=${expText(sum)}-${expText(a)}=${x}`}],rule:'A regra do produto mantém-se válida para expoentes inteiros.'});
    }
    if(c==='positivo'){
      const b=rnd(2,9),n=rnd(1,5);
      return result({category:c,instruction:'Escreve usando apenas expoentes positivos.',question:`${b}^{-${n}}`,answer:`\\frac{1}{${b}^{${n}}}`,steps:[{t:'Um expoente negativo indica o inverso da potência de expoente positivo.',m:`${b}^{-${n}}=\\frac{1}{${b}^{${n}}}`}],rule:'Para a ≠ 0, a⁻ⁿ é o inverso de aⁿ.'});
    }
    if(c==='calcular' && level===1){
      const zero=Math.random()<.3,b=rnd(2,6),n=zero?0:rnd(1,4);
      if(zero)return result({category:c,instruction:'Calcula.',question:`${b}^{0}`,answer:'1',steps:[{t:'Qualquer número não nulo elevado a zero é igual a 1.',m:`${b}^{0}=1`}],rule:'a⁰ = 1, para a ≠ 0.'});
      return result({category:c,instruction:'Calcula e apresenta o resultado como fração.',question:`${b}^{-${n}}`,answer:frac(1,pow(b,n)),steps:[{t:'Transformamos o expoente negativo num expoente positivo.',m:`${b}^{-${n}}=\\frac{1}{${b}^{${n}}}`},{t:'Calculamos a potência do denominador.',m:`\\frac{1}{${pow(b,n)}}`}],rule:'a⁻ⁿ = 1/aⁿ, para a ≠ 0.'});
    }
    if(c==='calcular'){
      const b=rnd(2,5),m=rnd(-4,1),n=rnd(1,5),sum=m+n;
      const ans=sum>=0?String(pow(b,sum)):frac(1,pow(b,-sum));
      return result({category:c,instruction:'Calcula e apresenta o resultado sem expoentes negativos.',question:`${b}^{${m}}\\times${b}^{${n}}`,answer:ans,steps:[{t:'As bases são iguais; adicionamos os expoentes.',m:`${b}^{${m}}\\times${b}^{${n}}=${b}^{${expText(m)}+${n}}=${b}^{${sum}}`},{t:sum<0?'Escrevemos com expoente positivo.':'Calculamos a potência.',m:sum<0?`${b}^{${sum}}=\\frac{1}{${b}^{${-sum}}}=${ans}`:`${b}^{${sum}}=${ans}`}],rule:'As regras operatórias aplicam-se também a expoentes inteiros.'});
    }
    if(c==='unica' && level===2){
      const b=rnd(2,6),m=rnd(-4,3),n=rnd(-3,4),sum=m+n;
      return result({category:c,instruction:'Escreve na forma de uma única potência.',question:`${b}^{${m}}\\times${b}^{${n}}`,answer:`${b}^{${sum}}`,steps:[{t:'Mantemos a base e adicionamos os expoentes.',m:`${b}^{${m}}\\times${b}^{${n}}=${b}^{${expText(m)}+${expText(n)}}`},{t:'Reduzimos o expoente.',m:`${b}^{${sum}}`}],rule:'Produto de potências com a mesma base: adicionam-se os expoentes inteiros.'});
    }
    const b=rnd(2,5),m=rnd(-3,3)||2,n=rnd(2,4),d=rnd(-3,3),final=m*n-d;
    return result({category:'unica',instruction:'Escreve na forma de uma única potência.',question:`\\frac{\\left(${b}^{${m}}\\right)^{${n}}}{${b}^{${d}}}`,answer:`${b}^{${final}}`,steps:[{t:'Aplicamos a regra da potência de potência.',m:`\\frac{${b}^{${m*n}}}{${b}^{${d}}}`},{t:'No quociente, subtraímos os expoentes.',m:`${b}^{${m*n}-${expText(d)}}`},{t:'Reduzimos o expoente.',m:`${b}^{${final}}`}],rule:'Os expoentes podem ser inteiros; a ordem das operações mantém-se.'});
  }

  function gen8Revised(level,wanted){
    const categories=level===1?['calcular','positivo','comparar']:['calcular','unica','positivo','completar','comparar'];
    if(wanted==='selecao'||(wanted==='misto'&&level===3&&Math.random()<.10))return gen8(3,'selecao');
    const c=wanted==='misto'?pick(categories):wanted;

    if(c==='calcular'){
      if(level===3){
        const b=randomRationalBase(3),kind=rnd(1,2);
        if(kind===1){
          const m=pick([-3,-2,2,3]),n=pick([-3,-2,2,3]),d=pick([-3,-2,-1,1,2,3]),final=m+n-d;
          const numerator=powerLatex(b,m)+'\\times'+powerLatex(b,n);
          const q='\\frac{'+numerator+'}{'+powerLatex(b,d)+'}',value=ratPow(b,final);
          return result({category:c,instruction:'Calcula e apresenta o resultado na forma irredutível.',question:q,answer:ratLatex(value),steps:[{t:'No numerador, aplicamos a regra do produto de potências com a mesma base.',m:'\\frac{'+baseLatex(b)+'^{'+expText(m)+'+'+expText(n)+'}}{'+powerLatex(b,d)+'}'},{t:'No quociente, subtraímos o expoente do denominador.',m:baseLatex(b)+'^{'+expText(m+n)+'-'+expText(d)+'}='+powerLatex(b,final)},{t:'Calculamos a potência e apresentamos a fração irredutível.',m:powerLatex(b,final)+'='+ratLatex(value)}],rule:'Efetuamos primeiro o produto no numerador e depois o quociente.'});
        }
        const m=pick([-3,-2,2,3]),n=pick([-2,2,3]),p=pick([-3,-2,-1,1,2,3]),d=pick([-3,-2,-1,1,2,3]),final=m*n+p-d;
        const numerator='\\left['+powerLatex(b,m)+'\\right]^{'+n+'}\\times'+powerLatex(b,p);
        const q='\\frac{'+numerator+'}{'+powerLatex(b,d)+'}',value=ratPow(b,final);
        return result({category:c,instruction:'Calcula e apresenta o resultado na forma irredutível.',question:q,answer:ratLatex(value),steps:[{t:'Aplicamos a regra da potência de potência.',m:'\\frac{'+powerLatex(b,m*n)+'\\times'+powerLatex(b,p)+'}{'+powerLatex(b,d)+'}'},{t:'No numerador, adicionamos os expoentes.',m:'\\frac{'+powerLatex(b,m*n+p)+'}{'+powerLatex(b,d)+'}'},{t:'No quociente, subtraímos os expoentes.',m:powerLatex(b,final)},{t:'Calculamos o valor exato.',m:powerLatex(b,final)+'='+ratLatex(value)}],rule:'Aplicamos sucessivamente potência de potência, produto e quociente.'});
      }
      const b=randomRationalBase(level);
      let e=level===1?pick([-3,-2,0,2,3]):rnd(-4,4);
      if(e===1)e=-1;
      const value=ratPow(b,e), p=powerLatex(b,e);
      if(e===0)return result({category:c,instruction:'Calcula.',question:p,answer:'1',steps:[{t:'A base é diferente de zero.',m:baseLatex(b)+'\\ne0'},{t:'Aplicamos a regra do expoente zero.',m:p+'=1'}],rule:'Qualquer número não nulo elevado a zero é igual a 1.'});
      if(e<0){
        const reciprocal=rat(b.d,b.n), positive=powerLatex(reciprocal,-e);
        return result({category:c,instruction:'Calcula e apresenta o resultado na forma irredutível.',question:p,answer:ratLatex(value),steps:[{t:'O expoente negativo indica o inverso da base.',m:p+'='+positive},{t:'Calculamos a potência e simplificamos.',m:positive+'='+ratLatex(value)}],rule:'Para a ≠ 0, a⁻ⁿ é o inverso de aⁿ.'});
      }
      return result({category:c,instruction:'Calcula e apresenta o resultado na forma irredutível.',question:p,answer:ratLatex(value),steps:[{t:b.n<0?'A base negativa está entre parênteses; observamos a paridade do expoente.':'Calculamos a potência do numerador e do denominador.',m:p+'='+ratLatex(value)}],rule:'O sinal de uma potência de base negativa depende da paridade do expoente.'});
    }

    if(c==='positivo'){
      const b=randomRationalBase(Math.max(2,level)),n=rnd(1,4),reciprocal=rat(b.d,b.n);
      return result({category:c,instruction:'Escreve usando apenas expoentes positivos.',question:powerLatex(b,-n),answer:powerLatex(reciprocal,n),steps:[{t:'Substituímos a base pelo seu inverso e tornamos o expoente positivo.',m:powerLatex(b,-n)+'='+powerLatex(reciprocal,n)}],rule:'Para a ≠ 0, a⁻ⁿ=(1/a)ⁿ.'});
    }

    if(c==='completar'){
      const b=randomRationalBase(level),a=rnd(-4,4),x=rnd(-4,4),isProduct=Math.random()<.5;
      const final=isProduct?a+x:a-x;
      const q=isProduct?powerLatex(b,a)+'\\times'+baseLatex(b)+'^{\\square}='+powerLatex(b,final):'\\frac{'+powerLatex(b,a)+'}{'+baseLatex(b)+'^{\\square}}='+powerLatex(b,final);
      const op=isProduct?'+':'-';
      return result({category:c,instruction:'Determina o expoente em falta.',question:q,answer:'\\square='+x,steps:[{t:isProduct?'No produto de potências com a mesma base, adicionamos os expoentes.':'No quociente de potências com a mesma base, subtraímos os expoentes.',m:expText(a)+op+'\\square='+expText(final)},{t:'Determinamos o expoente desconhecido.',m:'\\square='+x}],rule:'As regras operatórias mantêm-se válidas para bases racionais não nulas e expoentes inteiros.'});
    }

    if(c==='comparar'){
      const b=randomRationalBase(Math.max(2,level));
      let m=rnd(-3,3),n=rnd(-3,3); while(n===m)n=rnd(-3,3);
      const vm=ratValue(ratPow(b,m)),vn=ratValue(ratPow(b,n)),sign=vm===vn?'=':vm>vn?'>':'<';
      const reason=b.n<0?'Como a base é negativa, calculamos o sinal e o valor de cada potência, atendendo à paridade dos expoentes.':Math.abs(b.n)<b.d?'Como 0<a<1, a ordem das potências é inversa à ordem dos expoentes.':'Como a base é superior a 1, a ordem das potências acompanha a ordem dos expoentes.';
      return result({category:c,instruction:'Completa com <, > ou =.',question:powerLatex(b,m)+'\\;\\square\\;'+powerLatex(b,n),answer:powerLatex(b,m)+sign+powerLatex(b,n),steps:[{t:reason,m:powerLatex(b,m)+'='+ratLatex(ratPow(b,m))+'\\quad\\text{e}\\quad'+powerLatex(b,n)+'='+ratLatex(ratPow(b,n))},{t:'Comparamos os valores obtidos.',m:powerLatex(b,m)+sign+powerLatex(b,n)}],rule:'Com bases negativas ou entre 0 e 1, não basta comparar diretamente os expoentes.'});
    }

    if(c==='unica' && level<3){
      if(level===2 && Math.random()<.4){
        const a=randomRationalBase(2),b=randomRationalBase(2),e=pick([-3,-2,2,3]),product=Math.random()<.5;
        const combined=product?ratMul(a,b):ratDiv(a,b);
        const q=product?powerLatex(a,e)+'\\times'+powerLatex(b,e):'\\frac{'+powerLatex(a,e)+'}{'+powerLatex(b,e)+'}';
        return result({category:c,instruction:'Escreve na forma de uma única potência.',question:q,answer:powerLatex(combined,e),steps:[{t:product?'As potências têm o mesmo expoente; multiplicamos as bases.':'As potências têm o mesmo expoente; dividimos as bases.',m:product?q+'='+baseLatex(ratMul(a,b))+'^{'+e+'}':q+'='+baseLatex(ratDiv(a,b))+'^{'+e+'}'},{t:'Simplificamos a base racional.',m:powerLatex(combined,e)}],rule:'No produto ou quociente de potências com o mesmo expoente, operamos as bases e conservamos o expoente.'});
      }
      const b=randomRationalBase(level),m=rnd(-4,4),n=rnd(-4,4),product=Math.random()<.5,final=product?m+n:m-n;
      const q=product?powerLatex(b,m)+'\\times'+powerLatex(b,n):'\\frac{'+powerLatex(b,m)+'}{'+powerLatex(b,n)+'}';
      return result({category:c,instruction:'Escreve na forma de uma única potência.',question:q,answer:powerLatex(b,final),steps:[{t:product?'Mantemos a base e adicionamos os expoentes.':'Mantemos a base e subtraímos os expoentes.',m:product?q+'='+baseLatex(b)+'^{'+expText(m)+'+'+expText(n)+'}':q+'='+baseLatex(b)+'^{'+expText(m)+'-'+expText(n)+'}'},{t:'Reduzimos o expoente.',m:powerLatex(b,final)}],rule:'Produto ou quociente de potências com a mesma base racional não nula.'});
    }

    // Especialista: duas ou três operações numa única expressão.
    const b=randomRationalBase(3),kind=rnd(1,2);
    if(kind===1){
      const m=pick([-4,-3,-2,2,3,4]),n=pick([-4,-3,-2,2,3,4]),d=pick([-3,-2,-1,1,2,3]),final=m+n-d;
      const q='\\frac{'+powerLatex(b,m)+'\\times'+powerLatex(b,n)+'}{'+powerLatex(b,d)+'}';
      return result({category:'unica',instruction:'Escreve na forma de uma única potência.',question:q,answer:powerLatex(b,final),steps:[{t:'No numerador, adicionamos os expoentes.',m:'\\frac{'+baseLatex(b)+'^{'+expText(m)+'+'+expText(n)+'}}{'+powerLatex(b,d)+'}'},{t:'No quociente, subtraímos o expoente do denominador.',m:baseLatex(b)+'^{'+expText(m+n)+'-'+expText(d)+'}'},{t:'Reduzimos o expoente.',m:powerLatex(b,final)}],rule:'Produto no numerador seguido de quociente de potências com a mesma base.'});
    }
    const m=pick([-3,-2,2,3]),n=pick([-3,-2,2,3]),p=pick([-3,-2,-1,1,2,3]),d=pick([-3,-2,-1,1,2,3]),final=m*n+p-d;
    const q='\\frac{\\left['+powerLatex(b,m)+'\\right]^{'+n+'}\\times'+powerLatex(b,p)+'}{'+powerLatex(b,d)+'}';
    return result({category:'unica',instruction:'Escreve na forma de uma única potência.',question:q,answer:powerLatex(b,final),steps:[{t:'Aplicamos a regra da potência de potência.',m:'\\frac{'+powerLatex(b,m*n)+'\\times'+powerLatex(b,p)+'}{'+powerLatex(b,d)+'}'},{t:'No numerador, adicionamos os expoentes.',m:'\\frac{'+powerLatex(b,m*n+p)+'}{'+powerLatex(b,d)+'}'},{t:'No quociente, subtraímos os expoentes.',m:baseLatex(b)+'^{'+expText(m*n+p)+'-'+expText(d)+'}'},{t:'Reduzimos o expoente.',m:powerLatex(b,final)}],rule:'Aplicamos sucessivamente potência de potência, produto e quociente.'});
  }

  function selectionError7(level){
    const kind=rnd(1,level===1?2:5),b=rnd(2,6),m=rnd(2,5),n=rnd(2,4);
    if(kind===1)return result({category:'selecao',instruction:'Indica se a igualdade é verdadeira ou falsa e corrige-a, se necessário.',question:`${b}^{${m}}\\times${b}^{${n}}=${b}^{${m*n}}`,answer:`\\text{Falsa: }${b}^{${m}}\\times${b}^{${n}}=${b}^{${m+n}}`,steps:[{t:'Num produto de potências com a mesma base, adicionam-se os expoentes.',m:`${b}^{${m}}\\times${b}^{${n}}=${b}^{${m}+${n}}=${b}^{${m+n}}`}],rule:'Multiplicar os expoentes só acontece numa potência de potência.'});
    if(kind===2)return result({category:'selecao',instruction:'Indica se a igualdade é verdadeira ou falsa e justifica.',question:`\\left(${b}^{${m}}\\right)^{${n}}=${b}^{${m+n}}`,answer:`\\text{Falsa: }\\left(${b}^{${m}}\\right)^{${n}}=${b}^{${m*n}}`,steps:[{t:'Numa potência de potência, multiplicam-se os expoentes.',m:`\\left(${b}^{${m}}\\right)^{${n}}=${b}^{${m}\\times${n}}=${b}^{${m*n}}`}],rule:'Não se adicionam os expoentes numa potência de potência.'});
    if(kind===3){const a=rnd(2,5),c=rnd(2,5);return result({category:'selecao',instruction:'Seleciona a transformação correta e justifica.',question:`${a}^{${n}}\\times${c}^{${n}}\\quad\\begin{array}{ll}\\text{(A) }(${a+c})^{${n}}&\\text{(B) }(${a*c})^{${n}}\\\\[4pt]\\text{(C) }(${a*c})^{${2*n}}&\\text{(D) }(${a+c})^{${2*n}}\\end{array}`,answer:`\\text{Opção B: }${a*c}^{${n}}`,steps:[{t:'As potências têm o mesmo expoente.',m:`${a}^{${n}}\\times${c}^{${n}}=(${a}\\times${c})^{${n}}=${a*c}^{${n}}`}],rule:'Com o mesmo expoente, multiplicam-se as bases e conserva-se o expoente.'});}
    if(kind===4){const d=rnd(1,m+n-1),f=m+n-d;return result({category:'selecao',instruction:'Um aluno obteve o resultado indicado. Localiza e corrige o erro.',question:`\\frac{${b}^{${m}}\\times${b}^{${n}}}{${b}^{${d}}}=${b}^{${m+n+d}}`,answer:`${b}^{${f}}`,steps:[{t:'No numerador adicionam-se os expoentes.',m:`${b}^{${m}}\\times${b}^{${n}}=${b}^{${m+n}}`},{t:'No quociente subtrai-se o expoente do denominador.',m:`${b}^{${m+n}-${d}}=${b}^{${f}}`}],rule:'Dividir potências com a mesma base corresponde a subtrair os expoentes.'});}
    const a=rnd(2,4),k=rnd(2,4);return result({category:'selecao',instruction:'Seleciona a estratégia que evita calcular números grandes.',question:`\\frac{${a*k}^{${n}}}{${a}^{${n}}}`,answer:`\\left(\\frac{${a*k}}{${a}}\\right)^{${n}}=${k}^{${n}}`,steps:[{t:'As potências têm o mesmo expoente.',m:`\\frac{${a*k}^{${n}}}{${a}^{${n}}}=\\left(\\frac{${a*k}}{${a}}\\right)^{${n}}`},{t:'Simplificamos a base antes de calcular.',m:`${k}^{${n}}`}],rule:'Simplificar primeiro evita desenvolver potências desnecessariamente.'});
  }

  function strategic7(level){
    const kind=rnd(1,level===2?3:6),n=rnd(2,5);
    if(kind===1){const a=rnd(2,4),k=rnd(2,4);return result({category:'calcular',instruction:'Calcula sem desenvolver inicialmente as potências.',question:`\\frac{${a*k}^{${n}}}{${a}^{${n}}}`,answer:String(pow(k,n)),steps:[{t:'Aplicamos a regra do quociente com o mesmo expoente.',m:`\\frac{${a*k}^{${n}}}{${a}^{${n}}}=\\left(\\frac{${a*k}}{${a}}\\right)^{${n}}=${k}^{${n}}`},{t:'Só agora calculamos.',m:`${k}^{${n}}=${pow(k,n)}`}],rule:'Simplificamos antes de efetuar os cálculos.'});}
    if(kind===2){const a=rnd(2,4),k=rnd(2,4);return result({category:'calcular',instruction:'Calcula recorrendo às propriedades das potências.',question:`${a}^{${n}}\\times${k}^{${n}}`,answer:String(pow(a*k,n)),steps:[{t:'As potências têm o mesmo expoente.',m:`${a}^{${n}}\\times${k}^{${n}}=(${a}\\times${k})^{${n}}`},{t:'Calculamos a potência resultante.',m:`${a*k}^{${n}}=${pow(a*k,n)}`}],rule:'Juntamos primeiro as bases quando isso torna o cálculo mais simples.'});}
    if(kind===3){const a=rnd(2,4),k=rnd(2,4),b=a*k;return result({category:'calcular',instruction:'Calcula simplificando antes de desenvolver.',question:`\\frac{${b}^{${n}}}{${k}^{${n}}}`,answer:String(pow(a,n)),steps:[{t:'As potências têm o mesmo expoente.',m:`\\frac{${b}^{${n}}}{${k}^{${n}}}=\\left(\\frac{${b}}{${k}}\\right)^{${n}}=${a}^{${n}}`},{t:'Calculamos apenas a potência simplificada.',m:`${a}^{${n}}=${pow(a,n)}`}],rule:'A simplificação evita números intermédios grandes.'});}
    const b=rnd(2,4),m=rnd(2,4),p=rnd(1,3),d=rnd(1,3),e=m*n+p-d;
    if(kind<=5)return result({category:'calcular',instruction:'Calcula aplicando as propriedades pela ordem mais eficiente.',question:`\\frac{\\left(${b}^{${m}}\\right)^{${n}}\\times${b}^{${p}}}{${b}^{${d}}}`,answer:String(pow(b,e)),steps:[{t:'Reduzimos toda a expressão a uma potência.',m:`${b}^{${m*n}+${p}-${d}}=${b}^{${e}}`},{t:'Calculamos apenas no final.',m:`${b}^{${e}}=${pow(b,e)}`}],rule:'Primeiro simplificamos os expoentes; só depois calculamos.'});
    const x=rnd(2,4),y=rnd(2,4);return result({category:'calcular',instruction:'Calcula usando uma base comum.',question:`${x*x}^{${n}}\\div${x}^{${n}}`,answer:String(pow(x,n)),steps:[{t:'Reescrevemos a primeira base.',m:`${x*x}^{${n}}=(${x}^{2})^{${n}}=${x}^{${2*n}}`},{t:'Subtraímos os expoentes.',m:`${x}^{${2*n}}\\div${x}^{${n}}=${x}^{${n}}=${pow(x,n)}`}],rule:'Reconhecer bases relacionadas pode simplificar a expressão.'});
  }

  function problem7(level){
    const kinds=level===1?['grid','growth','cube']:level===2?['grid','growth','cube','tiles','reverse']:['growth','cube','tiles','reverse','pattern','strategy'];
    const kind=pick(kinds);
    if(kind==='grid'){const a=rnd(3,9);return result({category:'problema',instruction:'Resolve o problema e apresenta o raciocínio.',question:`Um painel quadrado tem ${a} filas com ${a} azulejos em cada fila. Quantos azulejos tem o painel? Escreve primeiro a contagem como uma potência.`,answer:`${a}^{2}=${a*a}\\text{ azulejos}`,steps:[{t:'Há o mesmo número de filas e de azulejos por fila.',m:`${a}\\times${a}=${a}^{2}`},{t:'Calculamos.',m:`${a}^{2}=${a*a}`}],rule:'Um quadrado com a elementos em cada lado contém a² elementos.'});}
    if(kind==='cube'){const a=rnd(2,6);return result({category:'problema',instruction:'Resolve sem contar cubo a cubo.',question:`Um cubo maciço é construído com ${a} cubinhos em cada aresta. Quantos cubinhos são necessários?`,answer:`${a}^{3}=${a*a*a}\\text{ cubinhos}`,steps:[{t:'O número de cubinhos é comprimento × largura × altura.',m:`${a}\\times${a}\\times${a}=${a}^{3}`},{t:'Calculamos.',m:`${a}^{3}=${a*a*a}`}],rule:'Um cubo com a unidades em cada aresta contém a³ cubinhos.'});}
    if(kind==='growth'){const k=pick([2,3]),stages=rnd(3,level===3?7:5);return result({category:'problema',instruction:'Constrói uma potência que modele a situação.',question:`Uma cultura começa com uma célula e, em cada etapa, cada célula origina ${k} células. Quantas células existem após ${stages} etapas?`,answer:`${k}^{${stages}}=${pow(k,stages)}\\text{ células}`,steps:[{t:'Em cada etapa, o total é multiplicado pelo mesmo número.',m:`1\\times${Array(stages).fill(k).join('\\times')}=${k}^{${stages}}`},{t:'Calculamos.',m:`${k}^{${stages}}=${pow(k,stages)}`}],rule:'Uma multiplicação repetida pelo mesmo fator representa-se por uma potência.'});}
    if(kind==='tiles'){const a=rnd(2,4),n=rnd(2,4);return result({category:'problema',instruction:'Determina o total sem efetuar duas contagens separadas.',question:`Dois painéis quadrados têm, respetivamente, ${a}^{${n}} e ${a}^{${n+1}} peças. Quantas peças têm em conjunto?`,answer:`${a}^{${n}}(1+${a})=${pow(a,n)*(a+1)}\\text{ peças}`,steps:[{t:'Colocamos a potência comum em evidência.',m:`${a}^{${n}}+${a}^{${n+1}}=${a}^{${n}}(1+${a})`},{t:'Calculamos.',m:`${pow(a,n)}\\times${a+1}=${pow(a,n)*(a+1)}`}],rule:'Reconhecer um fator comum simplifica o cálculo.'});}
    if(kind==='reverse'){const k=pick([2,3]),n=rnd(3,6),total=pow(k,n);return result({category:'problema',instruction:'Determina o número de etapas.',question:`Uma quantidade é multiplicada por ${k} em cada etapa. Partindo de 1, atingiu ${total}. Quantas etapas decorreram?`,answer:`${n}\\text{ etapas}`,steps:[{t:'Procuramos uma potência de base '+k+' igual ao total.',m:`${total}=${k}^{${n}}`},{t:'O expoente indica o número de etapas.',m:`n=${n}`}],rule:'Num crescimento multiplicativo, o expoente representa o número de etapas.'});}
    const a=rnd(2,4),n=rnd(3,5);return result({category:'problema',instruction:'Escolhe uma estratégia eficiente e justifica.',question:`Uma máquina produz ${a}^{${n}} peças por turno e trabalha durante ${a}^{2} turnos. Quantas peças produz?`,answer:`${a}^{${n+2}}=${pow(a,n+2)}\\text{ peças}`,steps:[{t:'Multiplicamos potências com a mesma base.',m:`${a}^{${n}}\\times${a}^{2}=${a}^{${n}+2}`},{t:'Calculamos.',m:`${a}^{${n+2}}=${pow(a,n+2)}`}],rule:'No produto de potências com a mesma base, adicionam-se os expoentes.'});
  }

  function selectionError8(level){
    const b=randomRationalBase(Math.max(2,level)),n=rnd(2,4),kind=rnd(1,5);
    if(kind===1)return result({category:'selecao',instruction:'Indica se a igualdade é verdadeira ou falsa e corrige-a.',question:powerLatex(b,-n)+'='+powerLatex(rat(-b.n,b.d),n),answer:'\\text{Falsa: }'+powerLatex(b,-n)+'='+powerLatex(rat(b.d,b.n),n),steps:[{t:'Um expoente negativo inverte a base; não muda apenas o seu sinal.',m:powerLatex(b,-n)+'='+powerLatex(rat(b.d,b.n),n)}],rule:'a⁻ⁿ=(1/a)ⁿ, com a≠0.'});
    if(kind===2){const a=rnd(2,5);return result({category:'selecao',instruction:'Seleciona a afirmação verdadeira.',question:`\\begin{array}{ll}\\text{(A) }-${a}^{2}=(-${a})^{2}&\\text{(B) }-${a}^{2}=-${a*a}\\\\[4pt]\\text{(C) }(-${a})^{3}=${a*a*a}&\\text{(D) }(-${a})^{0}=0\\end{array}`,answer:`\\text{Opção B: }-${a}^{2}=-${a*a}`,steps:[{t:'Sem parênteses, a potência aplica-se apenas à base positiva.',m:`-${a}^{2}=-(${a}^{2})=-${a*a}`}],rule:'Os parênteses determinam se o sinal pertence ou não à base.'});}
    if(kind===3)return gen8(3,'selecao');
    if(kind===4){const a=rnd(2,5),m=rnd(-3,3),p=rnd(-3,3),f=m-p;return result({category:'selecao',instruction:'Um aluno adicionou os expoentes. Corrige a resolução.',question:`\\frac{${a}^{${m}}}{${a}^{${p}}}=${a}^{${m+p}}`,answer:`${a}^{${f}}`,steps:[{t:'Num quociente subtrai-se o expoente do denominador.',m:`\\frac{${a}^{${m}}}{${a}^{${p}}}=${a}^{${expText(m)}-${expText(p)}}=${a}^{${f}}`}],rule:'No quociente de potências com a mesma base, subtraem-se os expoentes.'});}
    const a=rnd(2,5);return result({category:'selecao',instruction:'Indica qual das expressões não está definida.',question:`\\begin{array}{ll}\\text{(A) }${a}^{0}&\\text{(B) }0^{${a}}\\\\[4pt]\\text{(C) }0^{-${a}}&\\text{(D) }(-${a})^{0}\\end{array}`,answer:'\\text{Opção C: }0^{-'+a+'}',steps:[{t:'Um expoente negativo exige o inverso da base.',m:`0^{-${a}}=\\frac{1}{0^{${a}}}`},{t:'A divisão por zero não está definida.',m:'\\frac{1}{0}\\text{ não existe em }\\mathbb{R}'}],rule:'A base de uma potência com expoente negativo tem de ser diferente de zero.'});
  }

  function problem8(level){
    const kind=pick(level===1?['scale','inverse','sign']:level===2?['scale','inverse','sign','decay','compare']:['decay','compare','reverse','model','error']);
    if(kind==='scale'){const k=pick([2,3,4]),n=rnd(2,4);return result({category:'problema',instruction:'Representa a situação por uma potência e calcula.',question:`Um desenho foi reduzido de modo que cada comprimento passou a ser \\frac1${k} do anterior. A área fica multiplicada por que número?`,answer:`\\left(\\frac1${k}\\right)^2=\\frac1{${k*k}}`,steps:[{t:'As duas dimensões são multiplicadas pelo mesmo fator.',m:`\\frac1${k}\\times\\frac1${k}=\\left(\\frac1${k}\\right)^2`},{t:'Calculamos.',m:`\\left(\\frac1${k}\\right)^2=\\frac1{${k*k}}`}],rule:'Quando as duas dimensões mudam pelo mesmo fator, a área muda pelo quadrado desse fator.'});}
    if(kind==='inverse'){const a=rnd(2,5),n=rnd(2,4);return result({category:'problema',instruction:'Escreve o fator usando um expoente inteiro.',question:`Uma grandeza foi dividida por ${a}, ${n} vezes consecutivas. Por que fator foi multiplicada?`,answer:`${a}^{-${n}}=\\frac1{${pow(a,n)}}`,steps:[{t:'Cada divisão por '+a+' equivale a multiplicar por 1/'+a+'.',m:`\\left(\\frac1${a}\\right)^{${n}}`},{t:'Usamos um expoente negativo.',m:`\\left(\\frac1${a}\\right)^{${n}}=${a}^{-${n}}=\\frac1{${pow(a,n)}}`}],rule:'Um expoente negativo representa uma potência do inverso.'});}
    if(kind==='sign'){const a=rnd(2,6),n=pick([3,5,7]);return result({category:'problema',instruction:'Determina o sinal e o valor da variação.',question:`A variação de uma grandeza é representada por $(-${a})^{${n}}$. A variação é positiva ou negativa? Qual é o seu valor?`,answer:`-${pow(a,n)}`,steps:[{t:'A base é negativa e o expoente é ímpar.',m:`(-${a})^{${n}}<0`},{t:'Calculamos o valor absoluto.',m:`(-${a})^{${n}}=-${pow(a,n)}`}],rule:'Uma potência de base negativa e expoente ímpar é negativa.'});}
    if(kind==='decay'){const a=pick([2,4]),n=rnd(3,5);return result({category:'problema',instruction:'Constrói e simplifica a expressão que modela a situação.',question:`Uma substância conserva \\frac1${a} da quantidade existente em cada hora. Que fração da quantidade inicial resta após ${n} horas?`,answer:`\\left(\\frac1${a}\\right)^{${n}}=${a}^{-${n}}=\\frac1{${pow(a,n)}}`,steps:[{t:'O mesmo fator é aplicado em cada hora.',m:`\\left(\\frac1${a}\\right)^{${n}}`},{t:'Escrevemos de formas equivalentes.',m:`\\left(\\frac1${a}\\right)^{${n}}=${a}^{-${n}}=\\frac1{${pow(a,n)}}`}],rule:'Uma diminuição multiplicativa pode ser representada por uma potência de base entre 0 e 1.'});}
    if(kind==='compare'){const a=rnd(2,4),n=rnd(2,4);return result({category:'problema',instruction:'Decide qual das duas opções produz o maior valor, sem usar calculadora.',question:`A opção A multiplica uma quantidade por ${a}^{-${n}}. A opção B multiplica-a por ${a}^{-${n-1}}. Qual conserva a maior quantidade?`,answer:'\\text{Opção B}',steps:[{t:'A base é superior a 1.',m:`${a}^{-${n}}=\\frac1{${a}^{${n}}}\\quad\\text{e}\\quad${a}^{-${n-1}}=\\frac1{${a}^{${n-1}}}`},{t:'O segundo denominador é menor.',m:`${a}^{-${n}}<${a}^{-${n-1}}`}],rule:'Para uma base superior a 1, a potência cresce com o expoente.'});}
    const a=rnd(2,4),n=rnd(2,4),total=pow(a,n);return result({category:'problema',instruction:'Determina o expoente desconhecido e interpreta-o.',question:`Uma aplicação sucessiva do fator \\frac1${a} transformou uma quantidade em \\frac1{${total}} da inicial. Quantas vezes foi aplicado o fator?`,answer:`${n}\\text{ vezes}`,steps:[{t:'Escrevemos a fração como potência.',m:`\\frac1{${total}}=\\frac1{${a}^{${n}}}=${a}^{-${n}}`},{t:'O valor absoluto do expoente indica o número de aplicações.',m:`n=${n}`}],rule:'A potência permite recuperar o número de etapas de uma variação multiplicativa.'});
  }

  function gen7Enhanced(level,wanted){
    if(wanted==='problema')return problem7(level);
    if(wanted==='selecao')return selectionError7(level);
    if(wanted==='calcular'&&level>1)return strategic7(level);
    if(wanted==='misto'){
      const families=level===1?['base','base','problema','selecao']:level===2?['base','calcular','problema','selecao']:['base','calcular','calcular','problema','selecao'];
      const f=pick(families);if(f==='problema')return problem7(level);if(f==='selecao')return selectionError7(level);if(f==='calcular')return strategic7(level);
    }
    return gen7Revised(level,wanted);
  }
  function gen8Enhanced(level,wanted){
    if(wanted==='problema')return problem8(level);
    if(wanted==='selecao')return selectionError8(level);
    if(wanted==='misto'){
      const f=pick(level===1?['base','base','problema','selecao']:level===2?['base','base','problema','selecao']:['base','problema','problema','selecao']);
      if(f==='problema')return problem8(level);if(f==='selecao')return selectionError8(level);
    }
    return gen8Revised(level,wanted);
  }

  function typeset(nodes){ if(window.MathJax?.typesetPromise) return MathJax.typesetPromise(nodes); return Promise.resolve(); }
  function problemText(s){
    const sup={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
    return String(s).replace(/\$/g,'').replace(/\\\(|\\\)/g,'').replace(/\\frac1\{?(\d+)\}?/g,'1/$1').replace(/(-?\d+)\^\{(-?\d+)\}/g,(_,a,n)=>a+[...n].map(c=>sup[c]||c).join(''));
  }
  function hidePanels(){ $('solucao').style.display='none';$('passos').style.display='none';$('btnSolucao').textContent='Ver solução';$('btnPassos').textContent='Ver resolução'; }
  function generate(){
    const year=Number($('ano').value),level=Number($('nivel').value),wanted=$('categoria').value;
    atual=year===7?gen7Enhanced(level,wanted):gen8Enhanced(level,wanted);
    $('metaAno').textContent=`${year}.º ano`;$('metaNivel').textContent=levelNames[level];$('metaTipo').textContent=typeNames[atual.category]||'Treino misto';
    $('instrucao').textContent=atual.instruction;
    if(atual.category==='problema')$('pergunta').textContent=problemText(atual.question);else $('pergunta').innerHTML=`$$${atual.question}$$`;
    hidePanels();$('exercicio').style.display='block';if(atual.category!=='problema')typeset([$('pergunta')]);
  }
  function toggleSolution(){
    const p=$('solucao'),opening=p.style.display!=='block';
    if(opening){p.innerHTML=`<h3>Solução</h3><div class="answer-math">$$${atual.answer}$$</div>`;p.style.display='block';typeset([p]);}else p.style.display='none';
    $('btnSolucao').textContent=opening?'Esconder solução':'Ver solução';
  }
  function toggleSteps(){
    const p=$('passos'),opening=p.style.display!=='block';
    if(opening){p.innerHTML='<h3>Resolução passo a passo</h3>'+atual.steps.map(s=>`<div class="step"><p>${s.t}</p><div class="step-math">$$${s.m}$$</div></div>`).join('')+`<p class="rule"><strong>Regra:</strong> ${atual.rule}</p>`;p.style.display='block';typeset([p]);}else p.style.display='none';
    $('btnPassos').textContent=opening?'Esconder resolução':'Ver resolução';
  }
  function updateAvailability(){
    const is8=$('ano').value==='8',isSpecialist=$('nivel').value==='3';
    document.querySelectorAll('[data-only8]').forEach(o=>o.hidden=!is8);
    document.querySelectorAll('[data-specialist]').forEach(o=>o.hidden=!isSpecialist);
    if(!is8&&$('categoria').value==='positivo')$('categoria').value='misto';
    $('regras8').style.display=is8?'block':'none';hidePanels();$('exercicio').style.display='none';typeset([$('teoria')]);
  }
  $('gerar').addEventListener('click',generate);$('btnSolucao').addEventListener('click',toggleSolution);$('btnPassos').addEventListener('click',toggleSteps);$('ano').addEventListener('change',updateAvailability);$('nivel').addEventListener('change',updateAvailability);
  $('toggleTeoria').addEventListener('click',()=>{const p=$('teoria'),opening=p.style.display!=='block';p.style.display=opening?'block':'none';$('toggleTeoria').textContent=opening?'Esconder regras':'Consultar regras';if(opening)typeset([p]);});
  window.__powers={gen7Revised:gen7Enhanced,gen8Revised:gen8Enhanced,problem7,problem8,selectionError7,selectionError8};
  updateAvailability();
})();

})(SB.document,SB.window);
/* ── fim do original ── */

const P=SB.window.__powers;
const sup={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
/* igual a problemText() do original: texto dos problemas com expoentes em caracteres sobrescritos */
const problemText=s=>String(s).replace(/\$/g,'').replace(/\\\(|\\\)/g,'').replace(/\\frac1\{?(\d+)\}?/g,'1/$1').replace(/(-?\d+)\^\{(-?\d+)\}/g,(_,a,n)=>a+[...n].map(c=>sup[c]||c).join(''));
const run=cat=>(level,year)=>{const r=P['gen'+year+'Revised'](level,cat),steps=(r.steps||[]).map(s=>({t:s.t,m:s.m}));if(r.rule)steps.push({t:'Regra',m:[],text:r.rule});
 if(r.category==='problema'||cat==='problema')return {prompt:problemText(r.question)+' '+(r.instruction||''),statement:'',answer:r.answer,steps,family:'problema-'+cat};
 return {prompt:r.instruction,statement:'\\['+r.question+'\\]',answer:r.answer,steps,family:cat==='selecao'&&!/^\\text\{(Falsa|Verdadeira)/.test(r.answer)?'erro-'+cat:cat}};
const L={calcular:'Calcular potências',unica:'Escrever como uma única potência',completar:'Expoente ou base em falta',comparar:'Comparar potências',positivo:'Expoentes positivos',selecao:'Seleção e análise de erros',problema:'Problemas com potências'};
const fams={};[7,8].forEach(y=>Object.keys(L).forEach(c=>{if(c==='positivo'&&y===7)return;fams[y+'-'+c]={years:[y],label:L[c]+' ('+y+'.º)',run:run(c)}}));
root.MathLabPotencias=A.make({prefix:'PT',fams});
})(typeof window!=='undefined'?window:globalThis);
