/* La foto de la tarjeta se convierte en la foto de la ficha, y de regreso. */
(()=>{const d=document,h=d.documentElement;if(location.search&&d.currentScript.src.includes('salto'))h.classList.add('filtra');
const id=u=>{const m=u&&new URL(u).pathname.match(/seminuevos-garantizados\/([^/]+)\/$/);return m&&m[1]};
const vista=t=>{const i=t&&Math.round(t.scrollLeft/t.clientWidth);return t&&(t.children[i]||t.children[0])};
const foto=t=>{const v=vista(t);return v&&(v.tagName==='IMG'?v:v.querySelector('img'))};
const nombra=x=>{d.querySelectorAll('[style*=view-transition-name]').forEach(e=>e.style.viewTransitionName='');if(x)x.style.viewTransitionName='auto-foto'};
addEventListener('pageswap',e=>{if(!e.viewTransition)return;const a=e.activation&&e.activation.entry&&e.activation.entry.url,k=id(a),c=k&&d.getElementById('a-'+k);if(c&&c.offsetParent){const p=c.querySelector('.au-p');nombra(foto(p));try{sessionStorage.setItem('elfer-foto',k+'|'+Math.round(p.scrollLeft/p.clientWidth))}catch(_){}}else if(d.getElementById('ga'))nombra(foto(d.getElementById('ga')))});
addEventListener('pagereveal',e=>{if(!e.viewTransition)return;const n=window.navigation&&navigation.activation,k=id(n&&n.from&&n.from.url),ga=d.getElementById('ga');if(ga)nombra(foto(ga));else{const c=k&&d.getElementById('a-'+k);nombra(c?foto(c.querySelector('.au-p')):null);e.viewTransition.finished.finally(()=>nombra(null))}})})();
