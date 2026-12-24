/* agencia: los autos pasan uno por uno y los modelos filtran la lista */
(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const h=$('[data-tira]');if(!h)return;
const ul=$('ul',h),n=ul.children.length,quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,pausa=$('[data-h="0"]');let mueve=false;
const marca=()=>$$('li',ul).forEach((l,i)=>l.classList.toggle('on',!i));
const paso=()=>ul.children[1].getBoundingClientRect().left-ul.children[0].getBoundingClientRect().left;
if(n>1){h.scrollLeft=0;h.classList.add('viva');marca();
 addEventListener('load',()=>$$('img',ul).forEach(i=>i.loading='eager'));
 const fin=f=>{let ya=false;const g=()=>{if(ya)return;ya=true;ul.classList.remove('va');f();ul.style.transform='';marca();mueve=false};if(quieto)return g();ul.addEventListener('transitionend',e=>e.target===ul&&g(),{once:true});setTimeout(g,1000)};
 const va=d=>{if(mueve)return;mueve=true;const p=paso();if(d>0){$$('li',ul).forEach((l,i)=>l.classList.toggle('on',i===1));ul.classList.add('va');ul.style.transform=`translateX(${-p}px)`;fin(()=>ul.append(ul.firstElementChild))}
  else{ul.classList.remove('va');ul.prepend(ul.lastElementChild);ul.style.transform=`translateX(${-p}px)`;ul.offsetWidth;marca();ul.classList.add('va');ul.style.transform='translateX(0)';fin(()=>{})}};
 /* la línea bajo la foto mide el tiempo: al llenarse, pasa al siguiente */
 h.addEventListener('animationend',e=>{if(e.animationName==='llena')va(1)});
 const alto=on=>{h.classList.toggle('alto',on);pausa.setAttribute('aria-pressed',on);pausa.setAttribute('aria-label',on?'Reanudar':'Pausar')};
 if(quieto)pausa.hidden=true;
 $$('[data-h]').forEach(b=>b.addEventListener('click',()=>{const d=+b.dataset.h;if(d)va(d);else alto(!h.classList.contains('alto'))}));
 new IntersectionObserver(([x])=>h.classList.toggle('fuera',!x.isIntersecting)).observe(h);
 let x0=null,y0=0;h.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
 h.addEventListener('touchend',e=>{if(x0===null)return;const t=e.changedTouches[0],dx=t.clientX-x0;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(t.clientY-y0)){va(dx<0?1:-1)}x0=null},{passive:true})}
$$('.amo [data-chip]').forEach(a=>{a.setAttribute('role','button');a.addEventListener('keydown',e=>{if(e.key===' '){e.preventDefault();a.click()}})});
})();
