const url = new URL(window.location.href);

if (url.searchParams.has("utm_source")) {
    url.searchParams.delete("utm_source");
    window.history.replaceState(null, "", url.toString());
}

const button=document.querySelector('#theme');function apply(theme){document.documentElement.dataset.theme=theme;button.textContent=theme==='dark'?'☀':'☾';button.setAttribute('aria-pressed',String(theme==='dark'));}let theme='light';try{theme=localStorage.getItem('haruka-theme')||'light';}catch{}apply(theme);button.addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';apply(theme);try{localStorage.setItem('haruka-theme',theme);}catch{}});

const bg=new Image();bg.onload=()=>document.querySelector('.hero').classList.add('custom-bg');bg.src='recursos/fondo.webp';
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}));document.querySelectorAll('article').forEach(el=>{el.classList.add('reveal');observer.observe(el);});}
async function stats(){const note=document.querySelector('#stats-note');try{const r=await fetch('stats.json',{cache:'no-store'});if(!r.ok)throw Error();const d=await r.json();const time=Date.parse(d.updated_at);if(!Number.isFinite(time))throw Error();for(const k of ['guilds','users','commands'])document.getElementById(k).textContent=Number.isSafeInteger(d[k])&&d[k]>=0?d[k].toLocaleString('es-CL'):'—';const fresh=Date.now()-time<20*60*1000;document.getElementById('status').textContent=fresh?'Activo recientemente':'Sin confirmar';note.textContent='Última actualización: '+new Date(time).toLocaleString('es-CL')+(fresh?'':' · Datos antiguos');}catch{for(const k of ['guilds','users','commands','status'])document.getElementById(k).textContent='—';note.textContent='Estadísticas aún no disponibles.';}}stats();setInterval(stats,60000);
