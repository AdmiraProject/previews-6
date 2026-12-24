(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,E=window.ELFER,tel=()=>innerWidth<768,lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const mezcla=(v,p)=>{if(v<=p[0][0])return p[0][1];for(let i=1;i<p.length;i++)if(v<=p[i][0]){const[a,b]=p[i-1],[c,d]=p[i];return b+(d-b)*(v-a)/(c-a)}return p.at(-1)[1]};
/* menú de la página */
const li=$$('.sub li a'),anc=li.map(a=>$(a.hash));
function donde(){let k=0;anc.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<innerHeight*.4)k=i});li.forEach((a,i)=>{if((i===k)!==a.hasAttribute('aria-current')){a.toggleAttribute('aria-current',i===k);if(i===k&&tel()){const u=a.closest('ul');u.scrollTo({left:a.offsetLeft-18,behavior:quieto?'auto':'smooth'})}}})}
/* películas: cargan cerca, corren a la vista, se pausan con el anillo */
if(!quieto)$$('.pl').forEach(f=>{const v=$('video',f),aro=$('.aro',f);let man=false,vis=false;const p=aro&&$('.p',aro);
 const carga=()=>{if(!v.src){const n=f.offsetWidth*devicePixelRatio,g=+v.dataset.g;v.src=v.dataset.src+'-'+('uno' in v.dataset?g:tel()?'telefono':n<=1300?1280:g>1920&&n<=2000?1920:g)+'.mp4'}};
 const luz=()=>{if(v.duration&&p)p.style.strokeDashoffset=1-v.currentTime/v.duration;if(!v.paused)requestAnimationFrame(luz)};
 const est=()=>{if(aro){aro.classList.toggle('pausa',v.paused&&man);aro.setAttribute('aria-label',v.paused?'Reproducir video':'Pausar video')}luz()};
 const toca=()=>v.play().catch(e=>{if(e.name==='NotAllowedError'){man=true;est()}});
 v.addEventListener('play',est);v.addEventListener('pause',est);if(aro){aro.hidden=false;aro.addEventListener('click',()=>{if(v.paused){man=false;carga();toca()}else{man=true;v.pause()}})}
 new IntersectionObserver(([x],o)=>{if(x.isIntersecting){carga();v.preload='auto';o.disconnect()}},{rootMargin:'600px'}).observe(f);
 new IntersectionObserver(([x])=>{vis=x.isIntersecting;if(!vis)v.pause();else if(!man){carga();toca()}},{threshold:.05}).observe(f)});
else $$('.pl video').forEach(v=>v.remove());
/* fotos que se turnan en la entrada: corren a la vista y se pausan con el anillo */
if(!quieto)$$('.dip').forEach(d=>{const aro=$('.aro',d);let man=false;aro.hidden=false;const pon=x=>{d.classList.toggle('corre',x&&!man);aro.classList.toggle('pausa',man);aro.setAttribute('aria-label',man?'Reproducir fotos':'Pausar fotos')};
 aro.addEventListener('click',()=>{man=!man;pon(true)});new IntersectionObserver(([x])=>pon(x.isIntersecting),{threshold:.05}).observe(d)});
/* fotos que suben */
const io=new IntersectionObserver(x=>x.forEach(e=>{if(e.isIntersecting){e.target.closest('.tres').classList.add('ya');io.unobserve(e.target)}}),{rootMargin:'0px 0px -5% 0px'});$$('.tres ul').forEach(u=>io.observe(u));
/* de día y de noche, por fuera y por dentro */
$$('.dob').forEach(s=>{const b=$$('.tg button',s);b.forEach((x,i)=>x.addEventListener('click',()=>{$('.v',s).classList.toggle('dos2',i===1);b.forEach((y,j)=>y.setAttribute('aria-pressed',i===j))}))});
/* selector */
function elige(b){const s=b.closest('.sel');$$('.c',s).forEach((c,i)=>c.classList.toggle('on',i==b.dataset.v));$$('.sw button',s).forEach(x=>x.setAttribute('aria-pressed',x===b));$('.pn span',s).textContent=b.dataset.t;$('.pn small',s).textContent=b.dataset.x}
$$('.sw button').forEach(b=>b.addEventListener('click',()=>elige(b)));
function ancla(){const b=location.hash&&$(CSS.supports('selector('+location.hash+')')?location.hash:'#_');if(b&&b.matches('.sw button')){elige(b);b.closest('.sel').scrollIntoView()}}
addEventListener('hashchange',ancla);addEventListener('load',ancla);
/* carrusel sin fin */
$$('.gal').forEach(g=>{/* en ventanas muy anchas se repite la fila para que nunca quede un hueco */const o=$$('li',g);if(o.length*o[0].offsetWidth<innerWidth*1.5+1200)o.forEach(e=>{const c=e.cloneNode(true);c.setAttribute('aria-hidden','true');$('ul',g).append(c)});const l=$$('li',g),n=l.length,cur=$('.cur',g);let pos=0,an=0,ar=null,movio=false;
 const paso=()=>l[0].offsetWidth+(tel()&&!g.classList.contains('ga')?15.8:16);const pinta=()=>{const w=paso(),t=n*w;l.forEach((e,i)=>{let x=((i*w+pos+w*2)%t+t)%t-w*2;e.style.transform=`translate3d(${x}px,0,0)`})};
 const va=(z,ms=600)=>{cancelAnimationFrame(an);const a=pos,t0=performance.now();if(quieto)ms=0;const f=t=>{const k=ms?lim((t-t0)/ms):1;pos=a+(z-a)*(1-(1-k)*(1-k));pinta();if(k<1)an=requestAnimationFrame(f)};an=requestAnimationFrame(f)};
 let meta=0;const salta=d=>{meta-=d;va(meta*paso())};
 $('.g1',g).addEventListener('click',()=>movio||salta(-1));$('.g2',g).addEventListener('click',()=>movio||salta(1));
 g.addEventListener('keydown',e=>{if(e.key==='ArrowRight')salta(1);if(e.key==='ArrowLeft')salta(-1)});
 g.addEventListener('pointerdown',e=>{movio=false;ar={x:e.clientX,p:pos};cancelAnimationFrame(an)});
 addEventListener('pointermove',e=>{if(!ar)return;const dx=e.clientX-ar.x;if(Math.abs(dx)>6)movio=true;if(movio){pos=ar.p+dx;pinta()}});
 const suelta=e=>{if(!ar)return;const dx=pos-ar.p;ar=null;if(movio){const w=paso();meta=Math.abs(dx)>w*.15?(dx<0?Math.floor(pos/w):Math.ceil(pos/w)):Math.round(pos/w);va(meta*w,300);setTimeout(()=>movio=false,30)}};
 addEventListener('pointerup',suelta);addEventListener('pointercancel',suelta);
 g.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const q=g.getBoundingClientRect(),y=e.clientY-q.top,a=l[0].parentElement.offsetTop;g.classList.toggle('dentro',y>a&&y<a+l[0].offsetHeight);cur.style.transform=`translate(${e.clientX-q.left}px,${y}px)`;cur.classList.toggle('iz',e.clientX<q.left+q.width/2)});
 g.addEventListener('pointerleave',()=>g.classList.remove('dentro'));addEventListener('resize',()=>{pos=meta*paso();pinta()});pinta()});
/* escenas ligadas al desplazamiento: ventanas medidas en px sobre 2756 y 5456 */
const PAN=[[-30,731],[770,146],[1570,-680],[1890,-849]],ENT=[1892,2065,2238,2410],ENTT=[260,820,1380,1940],VEN=[[300,480,760,930],[930,1090,1500,1690],[1690,1880,2540,2760],[3690,3940,4500,4740]];
const vent=(s,[a,b,c,d])=>s<b?lim((s-a)/(b-a)):lim(1-(s-c)/(d-c));
const esc=$$('[data-esc]').map(s=>({s,t:s.dataset.esc,f:$('.fijo',s)}));
function escala(){esc.forEach(({s,t,f})=>{const k=Math.min(f.offsetWidth/1440,f.offsetHeight/760*1.02,t==='exp'&&innerWidth<3000?1:1.78);s.style.setProperty('--k',k.toFixed(4))})}
function pinta(){donde();const vh=innerHeight;
 for(const {s,t,f} of esc){const q=s.getBoundingClientRect();if(q.bottom<-200||q.top>vh+200)continue;const top=tel()?106:56,k=+s.style.getPropertyValue('--k')||1,H=f.offsetHeight;
  if(t==='pan'||t==='rev'||t==='exp'){const y=(top-q.top)/(q.height-H)*2756,mv=$('.mv',s);let x;const w=f.offsetWidth;
   if(t==='pan')x=tel()?mezcla(y,[[0,20],[500,20],[1800,-390]]):mezcla(y,PAN)*k;else{const fin=tel()?(w-mv.offsetWidth)/2:(t==='rev'?24:100)*k;x=tel()?mezcla(y,[[-200,w*.42],[620,fin]]):fin+(w*.51-fin)*lim((mezcla(y,PAN)+849)/1580)}
   mv.style.transform=`translate3d(${x.toFixed(1)}px,-50%,0)`;$$('.lla li',s).forEach((l,i)=>{const z=quieto?0:27*(1-lim((y-(tel()&&t!=='pan'?ENTT:ENT)[i])/173));l.style.transform=`translateY(${z}px)`;l.style.opacity=lim((17.6-z)/14.9)});
   if(t==='rev'){const L=$('.luz',s),z=lim((y-1700)/900);L.style.setProperty('--lx',(100-z*100)+'%');L.style.opacity=z>0&&z<1?1:0}}
  if(t==='agua'||t==='zoom'||t==='selekt'){const y=(top-(f.parentElement.getBoundingClientRect().top+f.offsetTop-(f.offsetTop-$('.h',s).offsetHeight)))/(q.height-$('.h',s).offsetHeight-H)*5456,r=$$('.reg',s);
   if(t==='agua'){r[0].style.opacity=vent(y,VEN[0]);r[1].style.opacity=vent(y,[1090,1250,2540,2760]);const a=$('.agua',s);a.style.setProperty('--n',lim((y-930)/900).toFixed(3));a.style.opacity=y>930?1:0;$('.dial',s).style.opacity=lim((y-3300)/390)}
   if(t==='zoom'){const V=[[300,480,1500,1690],VEN[2],VEN[3]],im=$$('.cz img',s);V[2]=[3690,3940,6000,6200];r.forEach((e,i)=>e.style.opacity=vent(y,V[i]));im[1].style.opacity=lim((y-1500)/380);im[2].style.opacity=lim((y-2900)/800);if(!quieto)im.forEach((e,i)=>e.style.transform=`scale(${(1+.12*lim((y-[0,1500,2900][i])/2400)).toFixed(4)})`)}
   if(t==='selekt'){r.forEach((e,i)=>e.style.opacity=vent(y,i===3?[3690,3940,6000,6200]:VEN[i]));$$('.hoj li',s).forEach((e,i)=>e.style.setProperty('--d',quieto?1:lim((y-[-300,630,1390,2760][i])/620)));}}
  if(t==='via'){let mx=0,m='';$$('.ll',s).forEach((e,i)=>{let o;if(tel()){const y=(top-q.top)/(q.height-H);o=vent(y,[[-.1,-.02,.18,.25],[.25,.31,.44,.5],[.5,.56,.69,.75],[.75,.81,1.1,1.2]][i]);e.style.top=(lim(top-q.top,0,q.height-H)+H-116)+'px'}else{const y=e.getBoundingClientRect().top*900/vh;o=y>400?lim((745-y)/187):lim((y-111)/289)}e.style.opacity=o;if(o>mx){mx=o;m=e.dataset.m}});if(m)$('.cha',s).dataset.m=m}
  if(t==='reserva'){const y=(top-q.top)/(q.height-H);fase(lim(Math.floor(y*3),0,2))}}
 const c=$('.cred');if(c&&!tel()){const i=$('.r4',c).getBoundingClientRect().top;$('.fx',c).style.setProperty('--o',(.8*lim((vh+80-i)/260)).toFixed(3))}}
let pide=0;const cuadro=()=>{if(!pide)pide=requestAnimationFrame(()=>{pide=0;pinta()})};
/* cita como escena */
const R=$('.res-e'),b={marca:'',modelo:'',ciudad:'',dia:'',hora:''};let fa=0;
function fase(n){if(n===fa)return;fa=n;$$('.ps,.vi',R).forEach(e=>e.classList.toggle('on',e.dataset.p==n));$$('.pas li',R).forEach((e,i)=>e.classList.toggle('on',i===n));$$('.ps',R).forEach(e=>e.inert=e.dataset.p!=n)}
if(R){const ir=n=>{const f=$('.fijo',R),t=R.getBoundingClientRect().top+scrollY-(tel()?106:56)+(R.offsetHeight-f.offsetHeight)*(n*.333+.17);scrollTo({top:t,behavior:quieto?'auto':'smooth'})};
 const ciudades=()=>b.marca?E.marcas[b.marca].a.map(a=>E.agencias[a].c):[],todas=['Torreón','Durango','Zacatecas','Aguascalientes','Tampico','Ciudad Victoria'];
 const slug=m=>m.toLowerCase().replace('jetour ','').replace('soueast ','').replace(' ','-');
 const pon=()=>{$$('#r-marca button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.m===b.marca));
  $('#r-modelo').innerHTML=b.marca?E.marcas[b.marca].m.map(m=>`<li><button type="button" data-o="${m}" aria-pressed="${m===b.modelo}">${m.replace(/^(Jetour|Soueast) /,'')}</button></li>`).join(''):'';
  const j=!b.marca||b.marca==='Jetour Soueast',v=b.modelo&&j?slug(b.modelo):'t2';$$('.au img',R).forEach(i=>i.classList.toggle('on',j&&i.classList.contains('a-'+v)));$$('.lo img',R).forEach(i=>i.classList.toggle('on',i.dataset.m===b.marca));
  const c=ciudades(),d=c.length?c:todas;$('#r-ciudad').innerHTML=d.map(x=>`<li><button type="button" data-c="${x}" aria-pressed="${x===b.ciudad}">${x}</button></li>`).join('');
  $$('.cd',R).forEach(g=>{g.classList.toggle('on',d.includes(g.dataset.c));g.classList.toggle('el',g.dataset.c===b.ciudad)});$$('.mapa path',R).forEach(p=>p.classList.toggle('on',d.includes(p.dataset.c)));
  $('#r-dia').innerHTML=E.dias.map(x=>`<button type="button" data-d="${x.k}" aria-pressed="${x.k===b.dia}" aria-label="${x.l}"><small>${x.w}</small>${x.n}<small>${x.m}</small></button>`).join('');$('#r-hora').innerHTML=E.horas.map(x=>`<button type="button" data-h="${x}" aria-pressed="${x===b.hora}">${x}</button>`).join('');
  const di=(E.dias.find(x=>x.k===b.dia)||{}).l;$('#r-res').textContent=[b.modelo||b.marca||'Tu auto',b.ciudad,di&&di+(b.hora?', '+b.hora:'')].filter(Boolean).join('. ')+'.';
  const rs=$('.neg-r');if(rs)rs.classList.toggle('fuera',b.marca==='Mazda')};
 const foco=q=>{const e=$(q);e&&e.focus({preventScroll:true})};
 R.addEventListener('click',e=>{const x=e.target.closest('button');if(!x)return;const o=x.dataset;
  if(o.m){b.marca=o.m;b.modelo='';if(!ciudades().includes(b.ciudad))b.ciudad='';if(ciudades().length===1)b.ciudad=ciudades()[0];pon()}
  else if(o.o){b.modelo=o.o;pon();foco(`[data-o="${o.o}"]`);setTimeout(()=>ir(1),quieto?0:700)}
  else if(o.c){b.ciudad=o.c;if(b.marca&&!ciudades().includes(b.ciudad))b.ciudad='';pon();foco(`[data-c="${o.c}"]`);setTimeout(()=>ir(2),quieto?0:600)}
  else if(o.d){b.dia=o.d;pon();foco(`[data-d="${o.d}"]`)}else if(o.h){b.hora=o.h;pon();foco(`[data-h="${o.h}"]`)}
  else if(x.id==='r-va'){const z={cita:'prueba'};for(const k in b)if(b[k])z[k]=b[k];E.cita(z)}});
 $$('.ps',R).forEach(e=>e.inert=e.dataset.p!='0');pon()}
/* preguntas que viajan a la cita */
$$('.hoj button').forEach(x=>x.addEventListener('click',()=>{x.setAttribute('aria-pressed',x.getAttribute('aria-pressed')!=='true');const l=$('.hoj [data-cita]');l.dataset.preg=$$('.hoj button[aria-pressed=true]').map(y=>y.dataset.q).join(' ')}));
addEventListener('scroll',cuadro,{passive:true});addEventListener('resize',()=>{escala();cuadro()});escala();pinta();
})();
