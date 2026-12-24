(()=>{
const r=document.documentElement,n=document.querySelector('.inicio h1'),b=document.querySelector('.barra'),m=document.querySelector('.barra .marca'),s=n.firstElementChild;
// el nombre gigante se encoge con el scroll hasta quedar como logo en la cabecera
let T,H,W,L,D,X,ok=false;
const mide=()=>{n.style.transform='none';n.style.opacity='';const c=n.getBoundingClientRect(),k=s.getBoundingClientRect(),l=m.firstElementChild.getBoundingClientRect();
 T=document.querySelector('.inicio .hueco').getBoundingClientRect().top+scrollY;H=c.height;W=k.width;L=l.width*1.15;X=l.left+l.width/2-innerWidth/2;D=Math.max(120,H*.75,(T-(b.offsetHeight-H*L/W)/2)*1.25);ok=true;pinta()};
const pinta=()=>{if(!ok)return;const y=Math.max(0,scrollY),e=Math.min(1,y/D),k=1-(1-L/W)*e,t=Math.max((b.offsetHeight-H*L/W)/2,T-y);
 n.style.transform=`translate3d(${X*e}px,${t}px,0) scale(${k})`;const f=Math.min(1,Math.max(0,(e-.86)/.14));n.style.opacity=1-f;n.style.visibility=f==1?'hidden':'visible';m.style.opacity=f;m.style.visibility=f?'visible':'hidden'};
const h=document.createElement('div');h.className='hueco';h.setAttribute('aria-hidden','true');n.after(h);h.style.height=n.offsetHeight+'px';r.classList.add('fijo');
const todo=()=>{r.classList.remove('fijo');h.style.height='0';const q=n.offsetHeight;h.style.height=q+'px';r.classList.add('fijo');mide()};
let a=0;addEventListener('scroll',()=>{if(!a)a=requestAnimationFrame(()=>{a=0;pinta()})},{passive:true});addEventListener('resize',todo);todo();document.fonts?.ready.then(todo);
// tira: boton para detenerla; tambien descansa cuando no se ve
const t=document.querySelector('.tira'),p=t.querySelector('.pausa');p.onclick=()=>{const q=t.classList.toggle('quieto');p.setAttribute('aria-pressed',q);p.setAttribute('aria-label',q?'Seguir el movimiento':'Detener el movimiento')};
new IntersectionObserver(e=>t.classList.toggle('fuera',!e[0].isIntersecting)).observe(t);
// menu
const M=document.getElementById('menu'),o=document.querySelector('.abre');o.setAttribute('role','button');
o.addEventListener('click',e=>{e.preventDefault();M.showModal()});o.addEventListener('keydown',e=>{if(e.key==' '){e.preventDefault();M.showModal()}});
M.addEventListener('click',e=>{if(e.target.closest('.cierra')||e.target==M)M.close();const l=e.target.closest('nav a');if(l)M.close()});
})();
