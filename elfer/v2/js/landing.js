/* Escenas de las paginas de uso. Todo se lee del HTML:
   .esc = escena; v = pantallas recorridas desde que su orilla toca el borde de arriba.
   data-va="a,b"  enciende (.si) entre a y b.   data-mov="[[v,x(vw),y(vh),escala,opacidad],...]" mueve entre puntos.
   data-intro="s" la pelicula arranca sola s pantallas antes y luego obedece al scroll. */
(()=>{'use strict';
const {Cinta,lim,quieto,alto,sigue}=ESC,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const ease=u=>u<.5?2*u*u:1-2*(1-u)*(1-u);
const num=a=>a.dataset.va.split(',').map(Number);
if(!quieto){
 /* camara sobre una foto grande: data-cam="[[v,fx,fy,zoom],...]" lleva ese punto de la foto a data-a (x,y de la pantalla) sin salirse de la foto */
 const K=$$('.cam[data-cam]').map(e=>({e,s:e.closest('.esc'),r:e.dataset.razon/1,g:JSON.parse(e.dataset.cam.replace(/([\[,-])\./g,(q,c)=>c+'0.')),a:e.dataset.a.split(',').map(Number),am:(e.dataset.aM||'.5,.34').split(',').map(Number),u:''}));
 sigue((R,V)=>{const W=innerWidth,ch=alto();for(const o of K){const v=-R(o.s)/V;if(v<-1.2||v>o.s.offsetHeight/V+.2)continue;const A=ch?+(o.e.dataset.altoM||1):1,w=Math.max(W,V*A*o.r),h=w/o.r,g=o.g;let i=g.findIndex(q=>v<q[0]);if(i<0)i=g.length-1;i=Math.max(1,i);const p=g[i-1],q=g[i],u=ease(lim((v-p[0])/(q[0]-p[0]))),f=[1,2,3].map(j=>p[j]+(q[j]-p[j])*u),z=A<1?1+(f[2]-1)*(o.e.dataset.zm||1):f[2],c=ch?o.am:o.a,X=Math.min(0,Math.max(W-w*z,c[0]*W-f[0]*w*z)),Y=Math.min(0,Math.max(V*A-h*z,c[1]*V*(o.e.dataset.zm?1:A)-f[1]*h*z)),t=`translate3d(${X.toFixed(1)}px,${Y.toFixed(1)}px,0) scale(${z.toFixed(4)})`;if(t!==o.u){o.u=t;o.e.style.width=w+'px';o.e.style.height=h+'px';o.e.style.right=o.e.style.bottom='auto';o.e.style.transform=t}}});
 const E=$$('.esc').map(s=>({s,c:$$('canvas[data-seq]',s).map(c=>new Cinta(c)),va:$$('[data-va]',s).map(e=>({e,r:num(e),m:e.dataset.vaM?e.dataset.vaM.split(',').map(Number):null})),mv:$$('[data-mov]',s).map(e=>({e,g:JSON.parse(e.dataset.mov),m:JSON.parse(e.dataset.movM||e.dataset.mov),u:''})),in:+(s.dataset.intro||0),t0:0,h:+(s.dataset.fin||99)}));
 sigue((R,V,mo)=>{const ch=alto(),W=innerWidth;for(const o of E){const v=-R(o.s)/V,al=o.s.offsetHeight/V;if(v<-1.3||v>al+.3)continue;
  if(o.in&&!o.t0&&o.c[0].cv.classList.contains('ya'))o.t0=performance.now();
  const k=o.in?(o.t0?Math.min(1,(performance.now()-o.t0)/2600):0):1,w=v-o.in*(1-k)*(1-k);
  for(const c of o.c)c.dibuja(w,mo||k<1);
  for(const a of o.va){const r=ch&&a.m||a.r;a.e.classList.toggle('si',v>=r[0]&&v<r[1])}
  for(const a of o.mv){const g=ch&&!(W>767&&a.e.matches('.hor-r'))?a.m:a.g;let i=g.findIndex(q=>v<q[0]);if(i<0)i=g.length-1;if(i===0)i=Math.min(1,g.length-1);const p=g[i-1]||g[i],q=g[i],u=ease(lim((v-p[0])/((q[0]-p[0])||1))),n=[1,2,3,4,5].map(j=>(p[j]??0)+((q[j]??0)-(p[j]??0))*u),st=n.map(x=>x.toFixed(4)).join();
   if(st===a.u)continue;a.u=st;a.e.style.transform=`translate3d(${(n[0]*W/100).toFixed(1)}px,${(n[1]*V/100).toFixed(1)}px,0) scale(${n[2].toFixed(4)})`;a.e.style.opacity=n[3].toFixed(3);if(p[5]!==undefined)a.e.style.setProperty('--p',n[4].toFixed(3))}
 }});
 /* listones que corren con el scroll */
 const co=$$('[data-corre]');if(co.length)sigue((R,V)=>{for(const e of co){const t=R(e.closest('.listones'));if(t<V*1.2&&t>-V)e.style.transform=`translateX(${(+e.dataset.corre<0?-(V-t)*.45-60:(V-t)*.45-1500).toFixed(1)}px)`}});
 /* lista gigante: la palabra activa se alinea con la segunda linea */
 const li=$('.listo');if(li){const ul=$('.listo ul'),it=$$('.listo li'),nt=$$('.listo-n p'),b=$('.listo-b');sigue((R,V)=>{const v=-R(li)/V;if(v<-1||v>4)return;const h=it[0].offsetHeight,n=it.length-1,u=lim((v-.75)/1.75)*n,a=Math.round(u);ul.style.transform=`translateY(${(-u*h).toFixed(1)}px)`;it.forEach((e,i)=>{const d=i-u;e.style.opacity=(d<0?lim(1+d*.9,.0,1):lim(1-d*.22,.3,1)).toFixed(3);e.classList.toggle('va',i===a)});nt.forEach((e,i)=>e.classList.toggle('va',i===a));if(b)b.style.setProperty('--n',n?u/n:0)})}
}else $$('.esc [data-va]').forEach(e=>e.classList.add('si'));
/* giro: el scroll lo mueve y tambien se arrastra */
const gi=$('#giro');if(gi){const cv=$('canvas',gi),x=cv.getContext('2d'),bs=$$('[data-giro]',gi),tx=$('#giro-t');let c=null,f=0,ex=0,cache={},ult='';
 const carga=n=>cache[n]||(cache[n]=Array.from({length:36},(_,i)=>{const m=new Image;m.src=`${ESC.raiz}seq/${n}/${String(i).padStart(3,'0')}.webp`;return m}));
 const pinta=()=>{if(!c)return;const d=Math.min(devicePixelRatio||1,2),W=Math.round(cv.clientWidth*d),H=Math.round(cv.clientHeight*d);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;ult=''}const i=((Math.round(f+ex)%36)+36)%36,m=c.im[i],k=c.n+i+m.complete;if(k===ult||!m.complete||!m.naturalWidth)return;ult=k;const e=Math.min(W/m.naturalWidth,H/m.naturalHeight),w=m.naturalWidth*e,h=m.naturalHeight*e;x.fillStyle='#fff';x.fillRect(0,0,W,H);x.drawImage(m,(W-w)/2,(H-h)/2,w,h)};
 const elige=b=>{bs.forEach(q=>q.setAttribute('aria-pressed',q===b));c={n:b.dataset.giro,im:carga(b.dataset.giro)};c.im.forEach(m=>m.complete||m.addEventListener('load',pinta,{once:true}));cv.setAttribute('aria-label',b.dataset.alt);tx.textContent=b.dataset.t;ult='';f=+(b.dataset.ini||0);pinta()};
 bs.forEach(b=>b.addEventListener('click',()=>elige(b)));new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();elige(bs[0])}},{rootMargin:'120% 0px'}).observe(gi);
 if(!quieto)sigue((R,V)=>{const v=lim(-R(gi)/(gi.offsetHeight-V));ex=v*36;pinta()});
 let ax=null;cv.addEventListener('pointerdown',e=>{ax=e.clientX;cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',e=>{if(ax===null)return;const d=e.clientX-ax;if(Math.abs(d)>12){f-=Math.trunc(d/12);ax=e.clientX;pinta()}});for(const t of['pointerup','pointercancel'])cv.addEventListener(t,()=>ax=null);
 cv.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){f+=e.key==='ArrowRight'?1:-1;e.preventDefault();pinta()}});addEventListener('resize',pinta)}
/* kilometros */
const km=$('#km');if(km){const o=$('#km-n'),l=$$('#km-l li'),t=$('#km-t');const p=()=>{const n=+km.value;o.textContent=n.toLocaleString('es-MX');km.style.setProperty('--n',(n-km.min)/(km.max-km.min));km.setAttribute('aria-valuetext',o.textContent+' kilómetros');l.forEach(e=>e.classList.toggle('va',n>=+e.dataset.de));t.dataset.km=n};km.addEventListener('input',p);p()}
/* confirmacion y contacto */
const cf=$('#contacto-f');if(cf)cf.addEventListener('submit',e=>{e.preventDefault();const d=Object.fromEntries(new FormData(cf));let m=null;for(const k of['tema','ciudad']){const c=$(`[data-k=${k}]`,cf),q=!d[k];c.classList.toggle('mal',q);$('select',c).setAttribute('aria-invalid',q);if(q&&!m)m=$('select',c)}if(m)return m.focus();const b=$('#contacto-b');b.dataset.cita=d.tema;b.dataset.ciudad=d.ciudad;if(d.tema==='seminuevos')delete b.dataset.ciudad;b.click()});
})();
