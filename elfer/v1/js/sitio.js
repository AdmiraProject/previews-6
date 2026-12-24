(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const C=window.ELFER,raiz=document.body.dataset.raiz,quieto=document.documentElement.classList.contains('quieto');
/* pantallas muy anchas llevan zoom en el cuerpo: ZR, ZW y ZH miden en la escala de los estilos */
let zz=1,zk=1;const zoo=()=>{const b=document.body;zz=+getComputedStyle(b).zoom||1;zk=zz===1?1:b.getBoundingClientRect().width/b.offsetWidth};zoo();addEventListener('resize',zoo);
window.ZZ=()=>zz;window.ZW=()=>innerWidth/zz;window.ZH=()=>innerHeight/zz;window.ZR=e=>{const r=e.getBoundingClientRect();return zk===1?r:{left:r.left/zk,right:r.right/zk,top:r.top/zk,bottom:r.bottom/zk,width:r.width/zk,height:r.height/zk}};
const lim=(v,a,b)=>Math.min(b,Math.max(a,v));
const tel=t=>'tel:+52'+t.replace(/\D/g,'');
const mapaUrl=a=>'https://www.google.com/maps/search/?api=1&query='+(a.busca?encodeURIComponent(`${a.n}, ${a.dir}, ${a.ciudad}`):a.geo);

/* menú de teléfono */
const mb=$('.cab-menu'),menu=$('#menu');
const icM=mb.innerHTML,icX=icM.replace(/<path[^>]*>/,'<path d="m6 6 12 12M18 6 6 18"/>');
const cerrarMenu=()=>{mb.innerHTML=icM;menu.classList.remove('abierto');mb.setAttribute('aria-expanded','false');mb.setAttribute('aria-label','Abrir menú');document.body.style.overflow=''};
mb.addEventListener('click',()=>{const a=menu.classList.toggle('abierto');mb.innerHTML=a?icX:icM;mb.setAttribute('aria-expanded',a);mb.setAttribute('aria-label',a?'Cerrar menú':'Abrir menú');document.body.style.overflow=a?'hidden':''});
addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('abierto')){cerrarMenu();mb.focus()}});
matchMedia('(min-width:1021px)').addEventListener('change',cerrarMenu);

/* panel de seminuevos: con el puntero abre solo; con teclado o dedo, al activarlo */
const pn=$('#pn'),pa=$('[data-pn]');if(pn&&pa){let t,punt='';const ab=v=>{clearTimeout(t);pn.classList.toggle('ab',v);pa.setAttribute('aria-expanded',v);if(v){const r=ZR(pa),c=ZR(pn.parentElement);pn.style.left=lim(r.left+r.width/2-c.left,384,c.width-384)+'px'}};pa.setAttribute('aria-expanded','false');
 pa.addEventListener('pointerdown',e=>punt=e.pointerType);pa.addEventListener('click',e=>{if(punt==='mouse'&&e.detail)return;e.preventDefault();punt='';ab(!pn.classList.contains('ab'));if(pn.classList.contains('ab')&&!e.detail)$('a',pn).focus()});
 [pa,pn].forEach(x=>{x.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){clearTimeout(t);t=setTimeout(()=>ab(true),80)}});x.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){clearTimeout(t);t=setTimeout(()=>ab(false),180)}})});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&pn.classList.contains('ab')){ab(false);pa.focus()}});document.addEventListener('click',e=>{if(!pn.contains(e.target)&&!pa.contains(e.target))ab(false)});pn.addEventListener('focusout',e=>{if(e.relatedTarget&&!pn.contains(e.relatedTarget)&&!pa.contains(e.relatedTarget))ab(false)})}

/* películas: el archivo depende del ancho real */
function fuente(v){if(v.src)return;const n=v.dataset.film,w=innerWidth*Math.min(devicePixelRatio||1,2),mx=+v.dataset.max;
 let k;if(innerWidth<=640)k='telefono';else{const op=n==='costa'?[1440,3440]:[mx];k=op.find(x=>x>=w*.9)||op[op.length-1]}
 if(k==='telefono')v.poster=raiz+'media/film/'+n+'-telefono-inicio.jpg';v.src=raiz+'media/film/'+n+'-'+k+'.mp4'}
if(innerWidth<=640)$$('video[data-film]').forEach(v=>v.poster=raiz+'media/film/'+v.dataset.film+'-telefono-inicio.jpg');
const tocar=v=>{const p=v.play();if(p)p.catch(()=>{})};

/* portada */
const por=$('.portada');
if(por){
 const riel=$('.portada-riel',por),lam=$$('.lam',por),vs=lam.map(l=>$('video',l)),pt=$$('.puntos i',por),bp=$('.pausa',por);
 let i=0,parada=quieto,visible=true;const veces=v=>Math.max(1,Math.ceil(5.5/(v.duration||6)));
 vs.forEach(v=>{v.loop=false;v.addEventListener('ended',()=>{if(vs[i]!==v||parada)return;v.vueltas=(v.vueltas||0)+1;if(v.vueltas<veces(v)){v.currentTime=0;tocar(v)}else ir(i+1)})});
 const pinta=()=>{bp.classList.toggle('parada',parada);bp.setAttribute('aria-label',parada?'Reproducir':'Pausar')};
 function ir(n){const a=i;i=(n+lam.length)%lam.length;riel.style.transform=`translateX(${-100*i}%)`;
  lam.forEach((l,k)=>l.inert=k!==i);pt.forEach((p,k)=>{p.classList.toggle('on',k===i);p.style.setProperty('--p',parada?1:0)});
  fuente(vs[i]);vs[i].vueltas=0;if(a!==i)try{vs[i].currentTime=0}catch(e){}
  vs.forEach((v,k)=>k!==i&&v.pause());if(!parada&&visible)tocar(vs[i]);
  const s=vs[(i+1)%vs.length];setTimeout(()=>{s.preload='metadata';fuente(s)},3200)}
 $$('[data-ir]',por).forEach(b=>b.addEventListener('click',()=>ir(i+ +b.dataset.ir)));
 bp.addEventListener('click',()=>{parada=!parada;pinta();parada?vs[i].pause():tocar(vs[i])});
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;visible&&!parada?tocar(vs[i]):vs[i].pause()},{threshold:.1}).observe(por);
 (function t(){const v=vs[i];if(!parada&&visible&&v.duration)pt[i].style.setProperty('--p',(((v.vueltas||0)+v.currentTime/v.duration)/veces(v)).toFixed(3));requestAnimationFrame(t)})();
 let x0=null;por.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')x0=e.clientX});por.addEventListener('pointerup',e=>{if(x0!==null&&Math.abs(e.clientX-x0)>50)ir(i+(e.clientX<x0?1:-1));x0=null});por.style.touchAction='pan-y';
 pinta();ir(0);
}

/* modelos: escenario fijo, cada auto gira con el avance y con el dedo */
const sec=$('.modelos');
if(sec){
 const riel=$('.mod-riel',sec),N=36;
 const A=$$('.mod',sec).map(el=>{const caja=$('.mod-c',el),img=$('img',caja),cv=document.createElement('canvas');cv.hidden=true;caja.prepend(cv);
  return{el,caja,img,cv,k:el.dataset.seq,fija:'fija'in el.dataset,c:+el.dataset.c,d:+el.dataset.d,f:[],n:0,giro:0,vel:0,ult:-1,off:9,pedido:false}});
 const chico=()=>innerWidth<=760;
 function pedir(a){if(a.pedido||(a.fija&&!chico()))return;a.pedido=true;const t=chico()?'-t':'';let j=0;
  const orden=[...Array(N).keys()].sort((p,q)=>Math.min((p-a.c+N)%N,(a.c-p+N)%N)-Math.min((q-a.c+N)%N,(a.c-q+N)%N));
  const sig=()=>{if(j>=N)return;const n=orden[j++],im=new Image();im.onload=()=>{a.f[n]=im;a.n++;if(a.n===N){a.cv.width=im.naturalWidth;a.cv.height=im.naturalHeight;a.ult=-1;pinta(a);a.cv.hidden=false}sig()};im.onerror=sig;im.src=`${raiz}media/giro/${a.k}${t}/${String(n).padStart(2,'0')}.webp`};
  for(let q=0;q<6;q++)sig()}
 function pinta(a){if(a.n<N)return;const v=a.c+a.d*(quieto?0:lim(a.off,-1.2,1.2)*9)+a.giro,n=((Math.round(v)%N)+N)%N;if(n===a.ult)return;a.ult=n;const g=a.cv.getContext('2d');g.clearRect(0,0,a.cv.width,a.cv.height);g.drawImage(a.f[n],0,0,a.cv.width,a.cv.height)}
 const paso=t=>{const i=Math.floor(t),f=t-i,u=lim((f-.12)/.76,0,1);return i+u*u*(3-2*u)};
 /* pantalla muy ancha: el modelo activo va al centro y se ven sus vecinos a los dos lados; el último y el primero también son vecinos */
 const ancha=()=>innerWidth>=2200&&!quieto;let ek=1,ey=0;
 const coloca=p=>{const n=A.length,P=Math.max(ZW()*.37,940*ek);A.forEach((a,i)=>{const o=((i-p+n/2)%n+n)%n-n/2,d=Math.min(1,Math.abs(o));a.off=o;a.el.style.transform=`translate3d(${(o*P).toFixed(1)}px,${ey.toFixed(1)}px,0) scale(${ek.toFixed(4)})`;a.el.style.setProperty('--lej',d.toFixed(3));a.el.classList.toggle('lado',d>.5)})};
 function medida(){sec.classList.toggle('vecinos',ancha());if(!ancha())A.forEach(a=>{a.el.classList.remove('lado');a.el.style.removeProperty('--lej')});if(chico()||quieto){A.forEach(a=>a.el.style.transform='');riel.style.transform='';return}
  const k=lim(Math.min(ZW()/1440,ZH()/860),.5,1.4),y=Math.max(k<.99?10:0,(ZH()-900*k)/2);ek=k;ey=y;if(ancha()){riel.style.transform='';return}A.forEach(a=>{a.el.style.transformOrigin='50% 0';a.el.style.transform=`translateY(${y}px) scale(${k})`})}
 function avance(){const vh=ZH(),r=ZR(sec);if(r.bottom<-vh||r.top>vh*2)return;
  if(chico()||quieto){A.forEach(a=>{const q=ZR(a.caja);if(q.top<vh*1.8&&q.bottom>-vh)pedir(a);if(quieto)return;const t=lim((vh-q.top)/(vh*.55),0,1),o=Math.pow(1-t,3);a.off=o;a.caja.style.transform=`translateX(${(o*80).toFixed(2)}vw)`;pinta(a)});return}
  const p=paso(lim((-r.top-160)/1440,0,A.length-1)),an=ancha();if(an)coloca(p);else riel.style.transform=`translate3d(${(-p*ZW()).toFixed(1)}px,0,0)`;
  const sube=r.top>0?r.top*.11:0;A.forEach((a,i)=>{if(!an)a.off=i-p;if(Math.abs(a.off)<1.6)pedir(a);a.caja.style.transform=sube?`translateY(${sube.toFixed(1)}px)`:'';pinta(a)})}
 A.forEach(a=>{let x=null,ux=0,ut=0;
  a.caja.addEventListener('pointerdown',e=>{x=ux=e.clientX;ut=e.timeStamp;a.vel=0;a.caja.setPointerCapture(e.pointerId)});
  a.caja.addEventListener('pointermove',e=>{if(x===null)return;const s=N/(a.caja.clientWidth*.9*ZZ()),dx=e.clientX-ux;a.giro-=a.d*dx*s;a.vel=dx*s/Math.max(8,e.timeStamp-ut);ux=e.clientX;ut=e.timeStamp;pinta(a)});
  const fin=()=>{if(x===null)return;x=null;if(quieto)return;let v=a.vel*16;(function g(){if(x!==null||Math.abs(v)<.02)return;a.giro-=a.d*v;v*=.94;pinta(a);requestAnimationFrame(g)})()};
  a.caja.addEventListener('pointerup',fin);a.caja.addEventListener('pointercancel',fin)});
 let c=false;const ev=()=>{if(!c){c=true;requestAnimationFrame(()=>{c=false;avance()})}};
 addEventListener('scroll',ev,{passive:true});addEventListener('resize',()=>{medida();ev()});medida();avance();
 /* el teclado lleva al modelo enfocado */
 riel.addEventListener('focusin',e=>{if(chico()||quieto||!e.target.matches(':focus-visible'))return;const i=A.findIndex(a=>a.el.contains(e.target));$('.mod-pin').scrollLeft=0;scrollTo({top:(sec.offsetTop+160+i*1440)*ZZ(),behavior:'instant'})});
}

/* paralaje suave */
const par=$$('[data-par]');
if(par.length&&!quieto){let c=false;const f=()=>{c=false;par.forEach(e=>{const r=ZR(e.parentElement);if(r.bottom<0||r.top>ZH())return;const t=(r.top+r.height/2-ZH()/2);e.style.transform=`translate3d(0,${(-t*+e.dataset.par).toFixed(1)}px,0)`})};const ev=()=>{if(!c){c=true;requestAnimationFrame(f)}};addEventListener('scroll',ev,{passive:true});addEventListener('resize',ev);f()}

/* necesidades */
const nec=$('.nec');
if(nec){
 const tb=$$('[role=tab]',nec),it=$$('.nec-i',nec),r=$('.nec-r',nec),pil=$('.pest i',nec),v=$('video',nec),b=$('.nec-m .pausa',nec);let i=0,parada=quieto,vis=false;
 const pos=()=>{const t=tb[i];pil.style.width=t.offsetWidth+'px';pil.style.transform=`translateX(${t.offsetLeft}px)`;r.style.transform=`translateX(${-(it[i].offsetLeft-it[0].offsetLeft)}px)`};
 const ver=()=>{vis&&i===0&&!parada?tocar(v):v.pause();b.classList.toggle('parada',parada);b.setAttribute('aria-label',parada?'Reproducir video':'Pausar video')};
 const el=n=>{i=n;tb.forEach((t,k)=>{t.setAttribute('aria-selected',k===n);t.tabIndex=k===n?0:-1});it.forEach((x,k)=>{x.classList.toggle('on',k===n);x.inert=k!==n});pos();ver()};
 tb.forEach((t,k)=>{t.addEventListener('click',()=>el(k));t.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();el((k+d+tb.length)%tb.length);tb[i].focus()}})});
 b.addEventListener('click',()=>{parada=!parada;ver()});
 new IntersectionObserver(([e])=>{vis=e.isIntersecting;ver()},{threshold:.25}).observe(v);
 addEventListener('resize',pos);document.fonts.ready.then(pos);el(0);
 let x0=null;r.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')x0=e.clientX});r.addEventListener('pointerup',e=>{if(x0!==null&&Math.abs(e.clientX-x0)>50)el(lim(i+(e.clientX<x0?1:-1),0,tb.length-1));x0=null});r.style.touchAction='pan-y';
}

/* agencias */
const age=$('.age');
if(age){const el=k=>{const a=C.agencias[C.mapa[k]];$$('g[data-ciudad]',age).forEach(g=>{const on=g.dataset.ciudad===k;g.classList.toggle('on',on);g.setAttribute('aria-pressed',on)});
  $('.h3',age).textContent=a.ciudad;const p=$$('.age-d p',age);p[0].innerHTML=`<span>${a.n}</span> <span>${a.dir}</span>`;p[1].innerHTML=`<a href="${tel(a.tel)}">${a.tel}</a>`;
  const b=$('[data-pop]',age);b.dataset.ciudad=a.ciudad;b.dataset.marca=a.marca;$('.age-a .enlace',age).href=mapaUrl(a)};
 $$('g[data-ciudad]',age).forEach(g=>{g.addEventListener('click',()=>el(g.dataset.ciudad));g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el(g.dataset.ciudad)}})})}

/* reseñas */
const rr=$('.res-r');if(rr)$$('[data-res]').forEach(b=>b.addEventListener('click',()=>{const w=$('.resena',rr).offsetWidth+(innerWidth<=760?16:32),mx=rr.scrollWidth-rr.clientWidth,d=+b.dataset.res;let t=rr.scrollLeft+d*w;if(d>0&&rr.scrollLeft>=mx-4)t=0;rr.scrollTo({left:t,behavior:quieto?'auto':'smooth'})}));

/* cierre */
const cv=$('.cie video');if(cv)new IntersectionObserver(([e])=>{if(e.isIntersecting){fuente(cv);if(!quieto)tocar(cv)}else cv.pause()},{rootMargin:'300px'}).observe(cv);

/* entradas */
if(!quieto){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('ya');io.unobserve(e.target)}}),{threshold:.12});$$('.ap').forEach(e=>io.observe(e))}

/* ventana de citas: datos, calendario, WhatsApp */
const X='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';
const F={
 prueba:{t:['Agenda tu prueba de manejo','¿Qué quieres manejar y dónde?','Te esperamos.'],s:'Déjanos tus datos y elige cuándo vienes.',c:['marca','modelo','ciudad'],b:'Confirmar mi prueba',tema:e=>`Me interesa una prueba de manejo${e.elegido?' del '+e.auto:''}`,
  r:e=>`${e.elegido?e.auto:'Prueba de manejo'}, ${e.dia} a las ${e.hora}, en ${e.ag}.`,m:e=>`Hola, soy ${e.nombre}. Agendé una prueba de manejo${e.elegido?' del '+e.auto:''} el ${e.dia} a las ${e.hora} en ${e.ag}. ¿Me confirman?`},
 seminuevo:{t:['Aparta un momento para verlo','¿Cuándo vienes a verlo?','Ya puedes venir a verlo.'],s:e=>`${e.modelo?[e.modelo,e.version,e.anio].filter(Boolean).join(' ')+(e.km?', '+e.km+' km,':'')+(e.agencia?' en '+C.agencias[e.agencia].n:'')+'. ':e.agencia?C.agencias[e.agencia].n+'. ':''}Déjanos tus datos y elige cuándo vienes${e.modelo?' a verlo':''}.`,c:['cuenta'],b:'Confirmar mi visita',tema:e=>`Quiero ver ${e.modelo?'el '+e.uni:'los seminuevos'}${e.cuenta==='Sí'?' y dejar mi auto a cuenta'+(e.miauto?' ('+e.miauto+')':''):''}`,
  r:e=>`${e.uni}, ${e.dia} a las ${e.hora}, en ${e.ag}.`,m:e=>`Hola, soy ${e.nombre}. Quiero ver ${e.modelo?'el '+e.uni:'los seminuevos'} el ${e.dia} a las ${e.hora} en ${e.ag}.${e.cuenta==='Sí'?` Quiero dejar mi auto a cuenta${e.miauto?': '+e.miauto:''}.`:''} ¿${e.modelo?'Sigue disponible':'Me confirman'}?`},
 servicio:{t:['Agenda tu servicio','¿Dónde y cuándo lo traes?','Nos vemos en el taller.'],s:'Déjanos tus datos y elige agencia, día y hora.',c:['marca','ciudad','tipo'],b:'Confirmar mi servicio',tema:e=>`Busco ${e.tipo.toLowerCase()} para mi ${e.marca}`,
  r:e=>`${e.tipo} para tu ${e.marca}, ${e.dia} a las ${e.hora}, en ${e.ag}.`,m:e=>`Hola, soy ${e.nombre}. Agendé ${e.tipo.toLowerCase()} para mi ${e.marca} el ${e.dia} a las ${e.hora} en ${e.ag}. ¿Me confirman?`},
 credito:{t:['Revisa tus opciones','¿Cuándo platicamos?','Vamos a revisar tus opciones.'],s:e=>`${e.agencia&&e.modelo?[e.modelo,e.version,e.anio].filter(Boolean).join(' ')+' en '+C.agencias[e.agencia].n+'. ':''}Déjanos tus datos. Aquí no te pedimos documentos ni consultamos tu buró.`,c:['marca','ciudad','modo'],b:'Confirmar mi cita',tema:e=>`Quiero revisar opciones de financiamiento${e.agencia&&e.modelo?' para el '+e.uni:''}`,
  r:e=>`${e.agencia&&e.modelo?e.uni+', ':''}${e.dia} a las ${e.hora}, ${e.modo.toLowerCase()}, con ${e.ag}.`,m:e=>`Hola, soy ${e.nombre}. Quiero revisar opciones de financiamiento${e.agencia&&e.modelo?' para el '+e.uni:''} con ${e.ag}. Elegí el ${e.dia} a las ${e.hora}, ${e.modo.toLowerCase()}.`},
 contacto:{t:['¿Con quién te comunicamos?','¿Qué marca y en qué ciudad?','Ya puedes escribirnos.'],s:'Déjanos tus datos y te llevamos con la agencia correcta.',c:['marca','ciudad'],b:'Confirmar mi cita',tema:()=>'Busco información',
  r:e=>`${e.dia} a las ${e.hora}, en ${e.ag}.`,m:e=>`Hola, soy ${e.nombre}. Agendé una visita el ${e.dia} a las ${e.hora} en ${e.ag}. ¿Me confirman?`}};
const pop=$('.pop');let E={},P=1,flu='prueba',directo=false,abrio=null;
const MAR=['Jetour Soueast','Ford','Mazda','Volvo'],esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ags=()=>Object.values(C.agencias).filter(a=>MAR.includes(a.marca));
const ciudades=()=>[...new Set(ags().filter(a=>!E.marca||E.marca==='Aún no decido'||a.marca===E.marca).map(a=>a.ciudad))];
const agencia=()=>flu==='seminuevo'||E.agencia?(E.agencia&&C.agencias[E.agencia]?{...C.agencias[E.agencia],whatsapp:C.agencias[E.agencia].whatsapp||C.agencias.seminuevos.whatsapp,puente:!C.agencias[E.agencia].whatsapp}:C.agencias.seminuevos):E.marca==='Aún no decido'&&E.ciudad==='Torreón'?C.agencias.grupo:ags().find(a=>a.ciudad===E.ciudad&&(E.marca==='Aún no decido'||a.marca===E.marca))||C.agencias.grupo;
const dias=()=>{const o=[],d=new Date();while(o.length<C.calendario.dias){d.setDate(d.getDate()+1);if(d.getDay()&&!['12-25','1-1'].includes(d.getMonth()+1+'-'+d.getDate()))o.push(new Date(d))}return o};
const fd=(d,o)=>d.toLocaleDateString('es-MX',o).replace(/[.,]/g,'');
const datos=()=>{const a=agencia(),m=E.modelo&&E.modelo!=='Aún no decido'?E.modelo:'';return{...E,ag:a.n,modelo:m,elegido:E.marca!=='Aún no decido',auto:E.marca==='Aún no decido'?'':(E.marca==='Jetour Soueast'&&m?m:[E.marca,m].filter(Boolean).join(' ')),uni:m?[m,E.version,E.anio].filter(Boolean).join(' '):'Seminuevos',dia:E.dia}};
const sel=(id,et,ops,v,med)=>`<div class="campo${med?' med':''}"><label for="c-${id}">${et}</label><select id="c-${id}" data-c="${id}">${ops.map(o=>`<option${o===v?' selected':''}>${esc(o)}</option>`).join('')}</select></div>`;
const ops=(id,et,l,cls='',n=l.length)=>`<div class="campo" role="group" aria-label="${et}"><label as="p">${et}</label><div class="op ${cls}" style="--n:${n}">${l.map(([v,h])=>`<button type="button" data-o="${id}" data-v="${esc(v)}" aria-pressed="${E[id]===v}">${h||v}</button>`).join('')}</div></div>`;
function dibuja(foco=true){const f=F[flu],tot=directo?2:3;let h=`<button class="pop-x" aria-label="Cerrar">${X}</button><p class="pop-n">${directo&&P===3?2:P} de ${tot}</p>`;
 if(P===1){h+=`<h2 id="pop-t" tabindex="-1">${f.t[0]}</h2><p class="sub">${esc(typeof f.s==='function'?f.s(E):f.s)}</p><form novalidate><div class="campos">`+
  [['nombre','Nombre','text','name','Escribe tu nombre.'],['correo','Correo','email','email','Revisa tu correo.'],['tel','Teléfono','tel','tel-national','Escribe tu teléfono a 10 dígitos.']].map(([k,l,t,ac,er])=>`<div class="campo"><label for="c-${k}">${l}</label><input id="c-${k}" name="${k}" type="${t}" autocomplete="${ac}"${k==='tel'?' inputmode="numeric" placeholder="10 dígitos"':''} value="${esc(E[k])}" aria-describedby="e-${k}"><p class="err" id="e-${k}">${er}</p></div>`).join('')+
  (directo?`${sel('marca','Marca',['Aún no decido',...MAR],E.marca,1)}${sel('ciudad','Ciudad',ciudades(),E.ciudad,1)}`:'')+
  `</div><div class="pie-p"><button class="btn btn-az">${directo?'Continuar':'Elegir día y hora'}</button></div><p class="aviso">Usamos tus datos para atender tu solicitud. Consulta el <a href="${raiz}privacidad/">aviso de privacidad</a>.</p></form>`}
 if(P===2){const ds=dias();if(!E.dia)E.dia=fd(ds[0],{weekday:'long',day:'numeric',month:'long'});if(!E.hora)E.hora=C.calendario.horas[1];const c=flu==='credito'&&E.agencia?['modo']:f.c;h+=`<h2 id="pop-t" tabindex="-1">${f.t[1]}</h2><div class="campos">`;
  const mods=C.modelos[E.marca],conM=c.includes('modelo')&&mods;
  if(c.includes('marca'))h+=sel('marca','Marca',[...(flu==='servicio'?[]:['Aún no decido']),...MAR],E.marca,conM||!c.includes('modelo'));
  if(conM)h+=sel('modelo','Modelo',['Aún no decido',...mods],E.modelo,1);
  if(c.includes('ciudad'))h+=sel('ciudad','Ciudad',ciudades(),E.ciudad,!c.includes('modelo'));
  if(c.includes('tipo'))h+=ops('tipo','¿Qué necesita?',[['Mantenimiento'],['Revisión'],['Refacción']]);
  if(c.includes('modo'))h+=ops('modo','¿Cómo prefieres?',[['En agencia'],['Por teléfono']]);
  if(c.includes('cuenta'))h+=ops('cuenta','¿Dejas tu auto a cuenta?',[['Sí'],['No'],['Aún no sé']]);
  h+=ops('dia','Día',ds.map(d=>[fd(d,{weekday:'long',day:'numeric',month:'long'}),`<small>${fd(d,{weekday:'short'})}</small>${fd(d,{day:'numeric',month:'short'})}`]),'dias',4)+ops('hora','Hora',C.calendario.horas.map(x=>[x]),'',4);
  h+=`</div><div class="pie-p"><button class="btn btn-az" data-sig>${f.b}</button><button class="enlace" data-wa>Prefiero WhatsApp</button></div>${C.calendario.ejemplo?'<p class="aviso">Calendario de ejemplo: la agencia confirma tu horario.</p>':''}`}
 if(P===3){const a=agencia(),d=datos(),msg=(E.wa?`Hola, soy ${E.nombre}. ${f.tema(d)} en ${a.n}. ¿Qué horarios tienen?`:f.m(d))+(E.correo&&E.tel?` Mi correo es ${E.correo} y mi teléfono, ${E.tel}.`:''),t=(flu==='servicio'&&a.servicio)||a.tel,res=E.wa?`${a.whatsapp?'Escríbele':'Llama'} a ${a.n} y elijan juntos el horario.`:f.r(d).replace(/^./,x=>x.toUpperCase());
  try{sessionStorage.setItem('elfer-cita',res)}catch(e){}
  h+=`<h2 id="pop-t" tabindex="-1">Listo, ${esc(E.nombre.split(' ')[0])}. ${f.t[2]}</h2><p class="sub">${esc(res)}</p><div class="ficha"><b>${a.n}</b><br>${a.dir}<br><a class="enlace" href="${mapaUrl(a)}" target="_blank" rel="noopener">Cómo llegar</a></div><div class="pie-p">`+
  (a.whatsapp?`<a class="btn btn-az" data-fin href="https://wa.me/${a.whatsapp}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${flu==='credito'?'Continuar':'Confirmar'} por WhatsApp</a><a class="enlace" href="${tel(t)}">${t}</a>`:`<a class="btn btn-az" href="${tel(t)}">Llamar al ${t}</a>`)+`</div>`+(!a.whatsapp?'<p class="aviso">Esta agencia te atiende por teléfono.</p>':a.puente?'<p class="aviso">Este WhatsApp es de Elfer Seminuevos. El mensaje ya dice qué agencia elegiste.</p>':'')}
 pop.innerHTML=h;pop.scrollTop=0;if(foco)$('#pop-t').focus({preventScroll:true})}
function abrir(b){flu=F[b.dataset.pop]?b.dataset.pop:'prueba';directo='directo'in b.dataset;P=1;const pg=C.agencias[(location.pathname.match(/\/agencias\/([^/]+)/)||[])[1]]||{},pm=MAR.includes(pg.marca)?pg.marca:'';abrio=b;const g={nombre:E.nombre,correo:E.correo,tel:E.tel};
 E={...g,marca:b.dataset.marca||(flu!=='seminuevo'&&pm)||(flu==='servicio'?'Jetour Soueast':'Aún no decido'),modelo:b.dataset.modelo||'Aún no decido',ciudad:b.dataset.ciudad||(!b.dataset.marca&&pm&&pg.ciudad)||'Torreón',anio:b.dataset.anio,version:b.dataset.version,km:b.dataset.km,dia:b.dataset.dia,hora:b.dataset.hora,tipo:'Mantenimiento',modo:'En agencia',cuenta:b.dataset.cuenta||'Aún no sé',agencia:b.dataset.agencia,miauto:b.dataset.miauto};
 if(flu==='seminuevo'&&!b.dataset.modelo)E.modelo='';if(!ciudades().includes(E.ciudad))E.ciudad=ciudades()[0];
 cerrarMenu();dibuja(false);pop.showModal();document.documentElement.style.overflow='hidden';$('#pop-t').focus()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-pop]');if(b&&!pop.contains(b)){e.preventDefault();abrir(b)}});
pop.addEventListener('close',()=>{document.documentElement.style.overflow='';if(abrio)abrio.focus({preventScroll:true})});
pop.addEventListener('click',e=>{if(e.target===pop){const r=pop.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)pop.close();return}
 if(e.target.closest('.pop-x'))return pop.close();
 const o=e.target.closest('[data-o]');if(o){E[o.dataset.o]=o.dataset.v;$$(`[data-o="${o.dataset.o}"]`,pop).forEach(x=>x.setAttribute('aria-pressed',x===o));return}
 if(e.target.closest('[data-sig]')){E.wa=false;P=3;dibuja()}if(e.target.closest('[data-wa]')){E.wa=true;P=3;dibuja()}
 if(e.target.closest('[data-fin]'))setTimeout(()=>location.href=raiz+'gracias/',400)});
pop.addEventListener('change',e=>{const k=e.target.dataset.c;if(!k)return;E[k]=e.target.value;if(k==='marca'){E.modelo='Aún no decido';if(!ciudades().includes(E.ciudad))E.ciudad=ciudades()[0];$$('input',pop).forEach(i=>E[i.name]=i.value);dibuja(false);$('#c-marca').focus()}});
pop.addEventListener('input',e=>{if(e.target.matches('input')){e.target.parentElement.classList.remove('mal');e.target.removeAttribute('aria-invalid')}});
pop.addEventListener('submit',e=>{e.preventDefault();const v={};$$('input',pop).forEach(i=>v[i.name]=i.value.trim());const ok={nombre:v.nombre.length>1,correo:/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.correo),tel:v.tel.replace(/\D/g,'').length===10};let pr=null;
 for(const k in ok){const i=$('#c-'+k);i.parentElement.classList.toggle('mal',!ok[k]);i.setAttribute('aria-invalid',!ok[k]);if(!ok[k]&&!pr)pr=i}if(pr)return pr.focus();Object.assign(E,v);if(directo){E.wa=true;P=3}else P=2;dibuja()});
const rs=$('#resumen');if(rs)try{const t=sessionStorage.getItem('elfer-cita');if(t)rs.textContent=t+' La agencia confirma tu horario.'}catch(e){}
})();
