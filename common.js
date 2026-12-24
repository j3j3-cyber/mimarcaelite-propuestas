document.querySelectorAll('[data-wa]').forEach(b=>b.addEventListener('click',()=>{
  document.querySelector('[data-wa-note]').textContent='En la web final, este botón abre tu WhatsApp.';
}));
const here=location.pathname.match(/\/([123])\/(?:index\.html)?$/)?.[1];
const nav=document.createElement('nav');nav.setAttribute('aria-label','Propuestas');
nav.style.cssText='position:fixed;right:16px;bottom:16px;z-index:20;display:flex;background:#fff;color:#111;font:600 15px/1 system-ui,sans-serif;box-shadow:0 2px 14px #0003';
nav.innerHTML='<a href="../" style="padding:14px;color:#111;text-decoration:none">Propuestas</a>'+[1,2,3].map(n=>`<a href="../${n}/" ${n==here?'aria-current="page"':''} style="padding:14px 13px;text-decoration:none;${n==here?'background:#111;color:#fff':'color:#111'}">${n}</a>`).join('');
document.body.append(nav);
