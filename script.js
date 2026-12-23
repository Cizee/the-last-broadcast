function show(){const h=location.hash.slice(1),id=['archives','album','frequency','collector'].includes(h)?h:'home';
document.querySelectorAll('section').forEach(s=>s.classList.toggle('on',s.id==id));document.querySelectorAll('nav a').forEach(a=>a.hash=='#'+id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));scrollTo({top:0,behavior:'instant'})}
addEventListener('hashchange',show);show();
lock.onsubmit=e=>{e.preventDefault();if(code.value=='0994'){play.hidden=true;win.hidden=false}else{msg.textContent='Accès refusé : fréquence incorrecte. Réessayez.';code.select()}};
document.querySelectorAll('.demo').forEach(f=>f.onsubmit=e=>{e.preventDefault();f.innerHTML='<p class="m">Enregistré pour de faux : ceci est une simulation.</p>'});
