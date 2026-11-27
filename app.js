const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const fs=$('#fs'),fe=$('#fe'),q=$('#q');
const plano=t=>t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
function filtrar(){let visibles=0;const t=plano(q.value.trim());
  $$('.matter').forEach(m=>{const asunto=m.closest('#asuntos');
    const ok=(!asunto||!fs.value||m.dataset.s===fs.value)&&(!fe.value||m.dataset.e===fe.value)&&plano(m.textContent).includes(t);
    m.hidden=!ok;if(ok&&asunto)visibles++});
  $('#count').textContent=visibles+(visibles===1?' asunto':' asuntos');$('#empty').hidden=visibles>0;
  $$('[data-chip]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.chip===fs.value))}
function ver(v){$$('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===v));
  $('#asuntos').hidden=v!=='asuntos';$('#acuses').hidden=v!=='acuses';fs.disabled=v==='acuses'}
$$('[data-view]').forEach(b=>b.onclick=()=>{history.replaceState(null,'','#'+b.dataset.view);ver(b.dataset.view)});
$$('[data-go]').forEach(a=>a.onclick=()=>ver(a.dataset.go));
$$('[data-chip]').forEach(b=>b.onclick=()=>{fs.value=fs.value===b.dataset.chip?'':b.dataset.chip;filtrar()});
fs.onchange=fe.onchange=filtrar;q.oninput=filtrar;
$('#form').onreset=()=>setTimeout(filtrar);$('#form').onsubmit=e=>e.preventDefault();
if(location.hash==='#acuses')ver('acuses');
