/* MathLab 7–9 · Medição anónima de utilização (GoatCounter, sem cookies) · V1
   Regista apenas EVENTOS GENÉRICOS (ex.: «ev/potencias/ficha-gerada»).
   Não regista texto escrito pelos utilizadores, respostas, nem dados pessoais. */
(()=>{
 if(window.__mlAnalytics)return;window.__mlAnalytics=true;
 const file=(location.pathname.split('/').pop()||'index.html').replace(/\.html?$/i,'')||'index';
 const slug=s=>String(s||'').replace(/^MathLab_/,'').replace(/_V\d+(_\d+)?.*$/i,'').replace(/-v\d.*$/i,'').toLowerCase();
 const mod=file==='index'?'index':slug(file);
 const queue=[];let timer=null;
 function flush(){const g=window.goatcounter;if(g&&typeof g.count==='function'){while(queue.length)try{g.count(queue.shift())}catch(e){}clearInterval(timer);timer=null}}
 function send(action,title,m){queue.push({path:'ev/'+(m||mod)+'/'+action,title:title||action,event:true});if(!timer){timer=setInterval(flush,400);setTimeout(()=>{clearInterval(timer);timer=null;queue.length=0},15000)}flush()}
 window.MathLabTrack=send;
 const T=e=>(e.textContent||'').trim().replace(/\s+/g,' ');
 const RULES=[
  [/^Treino livre/i,'modo-treino-livre'],
  [/^Criar ficha/i,'modo-criar-ficha'],
  [/^Modo teste/i,'modo-teste'],
  [/^(Novo exercício|Gerar novo exercício)/i,'novo-exercicio'],
  [/^(Solução|Ver Apenas Solução|Ver solução)/i,'ver-solucao'],
  [/^(Ver resolução|Resolução|Ver Passos)/i,'ver-resolucao'],
  [/^(Regras|Consultar regras)/i,'ver-regras'],
  [/^(Preciso de ajuda|Ajuda)/i,'pedir-ajuda'],
  [/Resumo deste tema/i,'resumo-abrir'],
  [/Teoria deste tema/i,'resumo-teoria-do-exercicio'],
  [/^Gerar ficha/i,'ficha-gerada'],
  [/^(Come[çc]ar|Iniciar) teste/i,'teste-iniciado'],
  [/^Entregar/i,'teste-entregue']
 ];
 document.addEventListener('click',ev=>{
  try{
   const el=ev.target&&ev.target.closest?ev.target.closest('button,a,[role=tab]'):null;if(!el)return;
   const t=T(el);
   if(mod==='index'){
    if(el.classList.contains('year-tab')){send('ano-'+el.dataset.year,'Ano '+el.dataset.year+'.º');return}
    if(el.classList.contains('practice')){const h=slug((el.getAttribute('href')||'').split('/').pop().replace(/\.html?$/i,''));send('tema/'+h,'Tema '+h);return}
    if(el.id==='provaLink'){send('prova-final','Prova final (a partir do índice)');return}
    if(el.id==='testLink2'){send('teste-global','Teste global (a partir do índice)');return}
    if(el.classList.contains('globalBanner')){send('ficha-global','Ficha global (a partir do índice)');return}
    if(el.classList.contains('btn-main')){send('comecar-agora','Começar agora');return}
    if(el.classList.contains('back-years')){send('mudar-ano','Mudar de ano');return}
    return;
   }
   if(mod==='ficha_global'){
    if(el.classList.contains('roleCard')){send('perfil-'+el.dataset.role,'Perfil '+el.dataset.role);return}
    if(el.id==='interpretBtn'){send('campo-livre-usado','Campo livre usado');return}
    if(el.id==='genBtn'){const y=document.querySelector('[data-y].active');send('ficha-gerada','Ficha gerada'+(y?' · '+y.dataset.y+'.º ano':''));if(y)send('ficha-gerada-ano-'+y.dataset.y,'Ficha gerada '+y.dataset.y+'.º ano');return}
    if(/^(pA|pB|pAB)$/.test(el.id)){send('imprimir','Imprimir / guardar PDF');return}
    return;
   }
   if(/^[789]\.º ano/.test(t)){send('ano-'+t[0],'Ano '+t[0]+'.º (no módulo)');return}
   for(const [re,a] of RULES){if(re.test(t)){send(a,t.slice(0,40));return}}
  }catch(e){}
 },true);
})();
