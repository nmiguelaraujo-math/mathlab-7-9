/* MathLab — vídeos do canal de YouTube (Nuno Araújo · MathLab)
   Para acrescentar um vídeo: juntar uma linha à lista V (id do vídeo, título, anos e páginas de módulo onde aparece).
   Privacidade: nada é pedido ao YouTube antes de o aluno clicar; o vídeo abre em youtube-nocookie.com. */
(function(){
 const CANAL='https://www.youtube.com/@nunoaraujo798';
 const F7='MathLab_Funcoes_7ano_V20.html',F8='MathLab_Funcoes_8ano_V7.html',VET='Vetores_translacoes_V1.html',SEQ='Sequencias_sucessoes_V1.html',EQ='Equacoes_1_grau_V2.html';
 /* ordem = ordem pedagógica dentro de cada módulo; y = anos em que o vídeo pode aparecer */
 const V=[
  {id:'mL99yzRChhE',t:'Função de proporcionalidade direta',y:[7],m:[F7]},
  {id:'Zd6bBAmjBng',t:'Proporcionalidade direta',y:[7],m:[F7]},
  {id:'VvNvmqIAeFU',t:'Função constante e função linear',y:[8],m:[F8]},
  {id:'PTbc2BLn1FA',t:'Função linear: o gráfico',y:[8],m:[F8]},
  {id:'OtJG7RAsYX4',t:'Função afim',y:[8],m:[F8]},
  {id:'-NHqrvKVV6Q',t:'Declive de uma reta',y:[8],m:[F8]},
  {id:'noMItzVnRiw',t:'Equação da reta dados dois pontos',y:[8],m:[F8]},
  {id:'b8gK1SUa1Kg',t:'Equação da reta: declive e um ponto',y:[8],m:[F8]},
  {id:'NpHIOw_fQyw',t:'Soma de vetores',y:[8],m:[VET]},
  {id:'Ein5qlNA9yM',t:'Sequências',y:[7],m:[SEQ]},
  {id:'ZKLMoiziDHo',t:'Sucessões',y:[7],m:[SEQ]},
  {id:'QKQRzZPdIpQ',t:'Equações do 1.º grau · parte 1',y:[7],m:[EQ]},
  {id:'hORFRdlXEz0',t:'Equações do 1.º grau · parte 2',y:[7],m:[EQ]},
  {id:'B6UamiS_bP4',t:'Equações do 1.º grau · parte 3',y:[8],m:[EQ]},
  {id:'6U7QXZnZcGc',t:'Equações do 1.º grau · parte 4',y:[8],m:[EQ]}
 ];
 const page=()=>{try{return decodeURIComponent(location.pathname.split('/').pop())||'index.html'}catch(e){return ''}};
 const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
 /* nunca se mostram vídeos de anos acima do ano escolhido */
 const list=(file,year)=>V.filter(v=>v.m.includes(file||page())&&(!year||v.y.includes(+year)));
 let cssOn=false;
 function css(){if(cssOn)return;cssOn=true;const s=document.createElement('style');s.textContent=`
.mlv{margin:4px 0 16px;padding:12px;border:2px solid #ff000033;border-radius:16px;background:#fff7f7}
.mlv h3{margin:0 0 4px;font-size:1.02rem}.mlv>p{margin:0 0 10px;font-size:.85rem;color:#5d6c80}
.mlv-stage:empty{display:none}.mlv-stage{margin-bottom:12px}
.mlv-frame{position:relative;width:100%;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:#000}.mlv-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.mlv-bar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin-top:6px;font-size:.88rem}.mlv-bar a,.mlv-bar button{font:inherit;font-weight:650;color:#b31217;background:none;border:0;cursor:pointer;text-decoration:underline;padding:2px}
.mlv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.mlv-card{font:inherit;text-align:left;cursor:pointer;border:2px solid #f0d4d4;background:#fff;border-radius:12px;padding:0;overflow:hidden;color:#17243b;display:flex;flex-direction:column}
.mlv-card:hover,.mlv-card:focus-visible{border-color:#e02b2b}.mlv-card.on{border-color:#e02b2b;box-shadow:0 0 0 2px #e02b2b55}
.mlv-th{position:relative;display:block;aspect-ratio:16/9;background:#263c9c center/cover no-repeat}.mlv-th i{position:absolute;right:8px;bottom:8px;width:34px;height:34px;border-radius:50%;background:#e02b2be6;color:#fff;font-style:normal;display:grid;place-items:center;font-size:.9rem;padding-left:2px}
.mlv-t{display:block;padding:7px 9px 9px;font-size:.84rem;font-weight:650;line-height:1.25}
.mlv-more{display:inline-block;margin-top:10px;font-size:.85rem;font-weight:650;color:#b31217}
@media print{.mlv{display:none!important}}body.mlr-printing .mlv{display:none!important}`;document.head.appendChild(s)}
 function html(file,year){const L=list(file,year);if(!L.length)return '';css();
  return `<section class="mlv" aria-label="Vídeos deste tema"><h3>▶ Vídeos deste tema</h3><p>Aulas do canal Nuno Araújo · MathLab. O vídeo só carrega quando carregares nele.</p><div class="mlv-stage" aria-live="polite"></div><div class="mlv-grid">${L.map(v=>`<button type="button" class="mlv-card" data-vid="${esc(v.id)}"><span class="mlv-th" style="background-image:url('videos/v_${esc(v.id)}.jpg')"><i aria-hidden="true">▶</i></span><span class="mlv-t">${esc(v.t)}</span></button>`).join('')}</div><a class="mlv-more" href="${CANAL}" target="_blank" rel="noopener">Ver todos os vídeos no YouTube ↗</a></section>`}
 /* ligar os cliques de uma secção já inserida na página */
 function bind(root){const sec=root.classList&&root.classList.contains('mlv')?root:root.querySelector('.mlv');if(!sec||sec.dataset.b)return;sec.dataset.b=1;
  const stage=sec.querySelector('.mlv-stage');
  sec.addEventListener('click',e=>{const c=e.target.closest('.mlv-card');if(c){const id=c.dataset.vid;const v=V.find(x=>x.id===id);
    sec.querySelectorAll('.mlv-card').forEach(b=>b.classList.toggle('on',b===c));
    stage.innerHTML=`<div class="mlv-frame"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&modestbranding=1" title="${esc(v?v.t:'Vídeo')}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div><div class="mlv-bar"><span>${esc(v?v.t:'')}</span><span><a href="https://www.youtube.com/watch?v=${encodeURIComponent(id)}" target="_blank" rel="noopener">Abrir no YouTube ↗</a> · <button type="button" data-close="1">Fechar vídeo</button></span></div>`;
    stage.scrollIntoView({block:'nearest',behavior:'smooth'});return}
   if(e.target.closest('[data-close]')){stage.innerHTML='';sec.querySelectorAll('.mlv-card').forEach(b=>b.classList.remove('on'))}})}
 window.MathLabVideos={canal:CANAL,list,count:(f,y)=>list(f,y).length,html,bind};
})();
