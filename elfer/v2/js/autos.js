/* tarjetas: pasar fotos y guardar */
(()=>{'use strict';const d=document,LL='elfer-guardados';
const lee=()=>{try{return JSON.parse(localStorage.getItem(LL))||[]}catch(_){return[]}};
const pinta=()=>{const g=lee();d.querySelectorAll('.au-c').forEach(b=>{const k=b.dataset.guarda||(b.closest('.au')||{dataset:{}}).dataset.id,s=g.includes(k);b.setAttribute('aria-pressed',s)})};
d.addEventListener('click',e=>{const c=e.target.closest('.au-c');if(c){const k=c.dataset.guarda||c.closest('.au').dataset.id,g=lee(),i=g.indexOf(k);i<0?g.push(k):g.splice(i,1);try{localStorage.setItem(LL,JSON.stringify(g))}catch(_){}pinta();d.dispatchEvent(new CustomEvent('guardados'));return}
 const f=e.target.closest('.au-fl');if(f){const p=f.parentNode.querySelector('.au-p'),n=p.children.length,i=Math.round(p.scrollLeft/p.clientWidth),j=(i+(f.classList.contains('z')?1:-1)+n)%n;p.scrollTo({left:j*p.clientWidth,behavior:Math.abs(j-i)>1?'auto':'smooth'})}});
d.addEventListener('scroll',e=>{const p=e.target;if(!p.classList||!p.classList.contains('au-p'))return;const n=p.parentNode.querySelector('.au-n');if(!n)return;const i=Math.round(p.scrollLeft/p.clientWidth);n.classList.add('on');[...n.children].forEach((x,j)=>x.classList.toggle('va',i===j))},{capture:true,passive:true});
addEventListener('storage',e=>{if(e.key===LL)pinta()});addEventListener('pageshow',pinta);pinta();window.GUARDADOS=lee})();
