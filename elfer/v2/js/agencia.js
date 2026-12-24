/* abertura de agencia: los autos pasan uno por uno. Se detiene al apuntar, al enfocar y con el boton.
   .esce = escenario (cada auto tiene un lugar: 0 al frente, 1 a 4 atras, -1 ya se fue); .cine = film oficial y fila de tarjetas. */
(()=>{'use strict';const f=document.getElementById('film');if(!f)return;const s=f.closest('.ah'),es=s.classList.contains('esce'),q=matchMedia('(prefers-reduced-motion:reduce)').matches,n=f.children.length,va=s.querySelector('[data-va]'),pb=s.querySelector('[data-pausa]');
[...f.children].forEach((x,i)=>x.dataset.i=i+1);
/* fila: si los autos no alcanzan para llenar y ademas avanzar, se repite */
const llena=()=>{if(es)return;const w=f.firstElementChild.offsetWidth;if(!q&&w&&f.children.length===n&&n>1&&n*w<f.clientWidth+w*1.1)[...f.children].forEach(x=>f.append(x.cloneNode(true)))};llena();let corre=false,para=q,encima=false,t,vis=true;
const lugar=()=>[...f.children].forEach((x,i)=>x.dataset.s=Math.min(i,4));
const foco=()=>{const w=f.getBoundingClientRect();[...f.children].forEach((x,i)=>{const r=x.getBoundingClientRect(),v=es?i===0:r.left>=w.left-2&&r.left<w.right-r.width*.5;x.firstElementChild.tabIndex=v?0:-1;v?x.removeAttribute('aria-hidden'):x.setAttribute('aria-hidden','true')});va.textContent=f.firstElementChild.dataset.i};
const espera=m=>new Promise(r=>setTimeout(r,m)),sinSalto=x=>{x.classList.add('ya');return()=>{void x.offsetWidth;x.classList.remove('ya')}};
const pasoE=async d=>{const l=[...f.children];if(d>0){l.forEach((x,i)=>x.dataset.s=i?Math.min(i-1,4):-1);await espera(q?0:900);const y=sinSalto(l[0]);f.append(l[0]);lugar();y()}
 else{const u=l.at(-1),y=sinSalto(u);u.dataset.s=-1;y();f.prepend(u);void f.offsetWidth;lugar();await espera(q?0:900)}};
const pasoF=async d=>{const h=parseFloat(getComputedStyle(f).columnGap)||0,o={duration:q?0:900,easing:'cubic-bezier(.38,.005,.215,1)'},k=`translateX(calc(-100% - ${h}px))`;if(d<0)f.prepend(f.lastElementChild);
 const l=[...f.children].map(x=>x.animate(d>0?[{transform:'none'},{transform:k}]:[{transform:k},{transform:'none'}],o));await Promise.all(l.map(a=>a.finished)).catch(()=>{});if(d>0)f.append(f.firstElementChild);l.forEach(a=>a.cancel())};
const paso=async d=>{if(corre||n<2)return;corre=true;await(es?pasoE:pasoF)(d);corre=false;foco();programa()};
const programa=()=>{clearTimeout(t);if(!para&&!encima&&vis&&!document.hidden)t=setTimeout(()=>paso(1),3200)};
const pon=v=>{para=v;pb.setAttribute('aria-pressed',v);pb.setAttribute('aria-label',v?'Reanudar':'Pausar');programa()};
s.querySelectorAll('[data-paso]').forEach(b=>b.addEventListener('click',()=>{paso(+b.dataset.paso)}));pb.addEventListener('click',()=>pon(!para));if(q)pon(true);
f.addEventListener('mouseenter',()=>{encima=true;clearTimeout(t)});f.addEventListener('mouseleave',()=>{encima=false;programa()});s.addEventListener('focusin',()=>{encima=true;clearTimeout(t)});s.addEventListener('focusout',()=>{encima=false;programa()});
let x0=null,mov=false;f.addEventListener('pointerdown',e=>{x0=e.clientX;mov=false});f.addEventListener('pointermove',e=>{if(x0!=null&&Math.abs(e.clientX-x0)>12)mov=true});const fin=e=>{if(x0==null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)>40){pon(true);paso(d<0?1:-1)}};f.addEventListener('pointerup',fin);f.addEventListener('pointercancel',()=>{x0=null});f.addEventListener('click',e=>{if(mov){e.preventDefault();e.stopPropagation();mov=false}},true);f.addEventListener('dragstart',e=>e.preventDefault());
new IntersectionObserver(([e])=>{vis=e.isIntersecting;programa()},{threshold:.3}).observe(s);document.addEventListener('visibilitychange',programa);addEventListener('resize',()=>{if(!corre)llena();foco()});foco();
/* film de la agencia Jetour */
const v=document.getElementById('agua');if(v){const r=v.poster.replace(/img\/[^/]*$/,''),pv=()=>{const k=innerWidth/innerHeight<.8?'telefono':innerWidth*Math.min(devicePixelRatio,2)>1800?'3840':'1600';if(v.dataset.n===k)return;v.dataset.n=k;v.poster=`${r}img/jetour-agencia-${k}-inicio.webp`;if(!q){v.src=`${r}video/jetour-agencia-${k}.mp4`;v.play().catch(()=>{})}};pv();addEventListener('resize',pv);new IntersectionObserver(([e])=>{e.isIntersecting&&!q?v.play().catch(()=>{}):v.pause()}).observe(v)}
})();
