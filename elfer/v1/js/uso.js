(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const quieto=document.documentElement.classList.contains('quieto'),raiz=document.body.dataset.raiz,lim=(v,a,b)=>Math.min(b,Math.max(a,v)),mez=(a,b,t)=>a+(b-a)*t,suave=t=>t*t*(3-2*t);
const chico=()=>innerWidth<=760;
/* un solo bucle de avance para todas las escenas */
const E=[];let pide=false;const ev=()=>{if(!pide){pide=true;requestAnimationFrame(()=>{pide=false;E.forEach(f=>f())})}};
addEventListener('scroll',ev,{passive:true});addEventListener('resize',ev);
const vis=(e,m=0)=>{const r=ZR(e);return r.bottom>-m&&r.top<ZH()+m?r:null};

/* películas */
const VERT=['lados','semana','semi','maneja','manejas','entrega'];
const tocar=v=>{const p=v.play();if(p)p.catch(()=>{})};
function fuente(v){if(v.src||v.dataset.calla!==undefined)return;const n=v.dataset.f,[a,b]=v.dataset.t.split(','),t=innerWidth<=640&&VERT.includes(n);if(t)v.poster=`${raiz}media/film/${n}-telefono-inicio.jpg`;
 v.src=`${raiz}media/film/${n}-${t?'telefono':(v.clientWidth*ZZ()||innerWidth)*Math.min(devicePixelRatio||1,2)>a*1.1?b:a}.mp4`}
const alto=new WeakSet();
if(innerWidth<=640)$$('video[data-f]').forEach(v=>VERT.includes(v.dataset.f)&&(v.poster=`${raiz}media/film/${v.dataset.f}-telefono-inicio.jpg`));
/* una sola película a la vez: con dos en marcha el navegador baja el recorrido a 30 cuadros y ya no regresa. Corre la más cercana al centro */
const pelis=$$('video[data-f]'),lejania=v=>{const q=ZR(v);return Math.abs(q.top+q.height/2-ZH()/2)};
const ver=()=>{const c=pelis.filter(v=>v.dataset.ve&&!quieto&&!alto.has(v)&&v.dataset.calla===undefined).sort((a,b)=>lejania(a)-lejania(b)),m=c[0];
 pelis.forEach(v=>{if(v!==m&&!v.paused)v.pause()});if(m){fuente(m);if(m.paused)tocar(m)}};
if(pelis.length>1)E.push(()=>{if(pelis.filter(v=>v.dataset.ve).length>1)ver()});
const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){fuente(v);v.dataset.ve=1}else delete v.dataset.ve;ver(v)}),{rootMargin:'80px'});
$$('video[data-f]').forEach(v=>io.observe(v));
/* la película que queda a más de una pantalla se suelta, para no guardar varias en memoria */
const lejos=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(!e.isIntersecting&&v.src){v.pause();v.removeAttribute('src');v.load()}}),{rootMargin:'100% 0px'});
$$('video[data-f]').forEach(v=>lejos.observe(v));
$$('.uso .pausa').forEach(b=>{const vs=()=>$$('video',b.closest('.duo-p,.cin-m,section'));let p=quieto;const pinta=()=>{b.classList.toggle('parada',p);b.setAttribute('aria-label',p?'Reproducir video':'Pausar video')};pinta();
 b.addEventListener('click',()=>{p=!p;vs().forEach(v=>{if(p){alto.add(v);v.pause()}else{alto.delete(v);fuente(v)}});ver();pinta()})});

/* barra de la página */
{const s=$('.sub'),en=$$('.sub nav a'),ob=en.map(a=>$(a.getAttribute('href')));
 E.push(()=>{const y=scrollY>450;document.documentElement.classList.toggle('con-sub',y);let k=-1;ob.forEach((o,i)=>{if(o&&ZR(o).top<ZH()*.45)k=i});en.forEach((a,i)=>a.classList.toggle('on',i===k))})}

/* primera pantalla: se va hacia arriba y se desvanece */
{const p=$('.pil');if(p&&!quieto){const c=$('.pil-c',p),f=$('.pil-f',p),r=[$('h1',p),$('.pil-b',p)],pie=$('.pil-s',p);E.push(()=>{if(!chico()){const t=lim(scrollY/ZZ()/ZH(),0,1);c.style.opacity='';c.style.transform=`translateY(${(t*ZH()*.18).toFixed(1)}px)`;const u=lim((t-.08)/.92,0,1);f.style.clipPath=u?`inset(${(u*16).toFixed(2)}% ${(u*14).toFixed(2)}% round ${(lim(u*4,0,1)*232).toFixed(0)}px)`:'';[...r,pie].forEach(e=>{if(e)e.style.opacity=1-lim((t-.03)/.15,0,1)});return}f.style.clipPath='';if(pie)pie.style.opacity='';const t=lim(scrollY/ZZ()/200,0,1);c.style.opacity=1-lim((t-.15)/.75,0,1);c.style.transform=`translateY(${(-t*90).toFixed(1)}px)`;r.forEach(e=>{e.style.opacity=1-lim((scrollY/ZZ()-160)/140,0,1)})})}}

/* pestañas */
function pest(caja,alElegir){const tb=$$('[role=tab]',caja),pil=$('i',caja);let i=0;const pos=()=>{const t=tb[i];pil.style.width=t.offsetWidth+'px';pil.style.transform=`translateX(${t.offsetLeft-tb[0].offsetLeft}px)`};
 const el=(n,f)=>{i=n;tb.forEach((t,k)=>{t.setAttribute('aria-selected',k===n);t.tabIndex=k===n?0:-1});pos();alElegir(n);if(f)tb[n].focus()};
 tb.forEach((t,k)=>{t.addEventListener('click',()=>el(k));t.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();el((k+d+tb.length)%tb.length,true)}})});addEventListener('resize',pos);document.fonts.ready.then(pos);pos();return el}

if(!quieto){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.toggle('por',false);o.unobserve(e.target)}}),{rootMargin:'0px 0px -28% 0px'});$$('.esc,.inv').forEach(s=>{s.classList.add('por');o.observe(s)})}

/* título gigante: la o entra como cápsula y se cierra en letra */
$$('.gran').forEach(s=>{const h=$('h2',s),L=$$('b',h),o=$('[data-o]',h),bl=o&&$('i',o),fila=$$('span',h).map(x=>$$('b',x));if(quieto||!o)return;const sube=s.classList.contains('t2')||s.classList.contains('dentro');
 E.push(()=>{const r=vis(s,400);if(!r)return;const vh=ZH(),p=(vh-r.top)/vh; /* 0 asoma · 1 llena la pantalla */
  fila.forEach((f,i)=>f.forEach((b,j)=>{if(b===o)return;const t=suave(lim((p-(.42+i*.16+j*.022))/.26,0,1));b.style.transform=`translateY(${((1-t)*100).toFixed(1)}%)`;b.style.opacity=t}));
  const a=lim((p-.12)/.2,0,1),c=suave(lim((p-(sube?.45:1.02))/(sube?.45:.42),0,1));o.style.opacity=a;
  if(sube){const y=1-c;o.style.height=`${(.56+y*2.1).toFixed(3)}em`;o.style.marginTop=`${(-y*2.1).toFixed(3)}em`;o.parentElement.style.overflow=y>.001?'visible':''}
  else{const x=suave(lim((p-.5)/.45,0,1))*(1-c);o.style.width=`${(.62+x*(chico()&&fila[0].length>6?.45:1.15)).toFixed(3)}em`;bl.style.transform=`scaleX(${(x>0?lim((p-.55)/.5,0,1):0).toFixed(3)})`;bl.style.opacity=1-c}})});

/* dos películas, una tapa a la otra */
$$('.duo-r').forEach(r=>{const [a,b]=$$('video',r);if(!b)return;b.dataset.calla='';if(quieto)return;
 /* sólo una queda cargada: la otra se guarda como foto fija de su último cuadro */
 const fija=new Map([a,b].map(v=>{const c=document.createElement('canvas');c.hidden=true;v.addEventListener('playing',()=>{c.hidden=true});return[v,c]}));[a,b].forEach(v=>v.after(fija.get(v)));b.style.clipPath=fija.get(b).style.clipPath='inset(0 0 0 100%)';
 const guarda=v=>{const c=fija.get(v);v.pause();if(v.readyState>1){c.width=v.videoWidth;c.height=v.videoHeight;c.getContext('2d').drawImage(v,0,0);c.hidden=false}if(v.src){v.removeAttribute('src');v.load()}};
 E.push(()=>{const q=ZR(r);if(q.bottom<0||q.top>ZH())return;const p=lim((-q.top/(q.height-$('.duo-p',r).offsetHeight)-.18)/.5,0,1);b.style.clipPath=fija.get(b).style.clipPath=`inset(0 0 0 ${(100-p*100).toFixed(2)}%)`;
  const m=p>.5;if(m!==('calla'in a.dataset)){const [x,y]=m?[a,b]:[b,a];x.dataset.calla='';delete y.dataset.calla;guarda(x);ver()}})});

/* galería y tarjetas */
$$('.gal,.car').forEach(g=>{const r=$('.gal-r,.car-r',g),it=[...r.children],bs=$$('[data-g]',g),pt=$$('.pag i',g),D=g.dataset.gal?JSON.parse(g.dataset.gal):null;let i=0;
 const ir=n=>{i=D?(n+it.length)%it.length:lim(n,0,it.length-1);const mx=r.scrollWidth-(ZW()-r.offsetLeft)+(D?0:r.offsetLeft),x=it[i].offsetLeft-it[0].offsetLeft;r.style.transform=`translateX(${-(D?x:Math.min(x,Math.max(0,mx)))}px)`;pt.forEach((p,k)=>p.classList.toggle('on',k===i));
  if(D){$('.gal-p>b',g).textContent='0'+(i+1);$('.gal-p h3',g).textContent=D[i][0];$('.gal-p div p',g).textContent=D[i][1]}else{bs[0].disabled=i===0;bs[1].disabled=i===it.length-1}};
 bs.forEach(b=>b.addEventListener('click',()=>ir(i+ +b.dataset.g)));let x0=null;r.style.touchAction='pan-y';r.addEventListener('pointerdown',e=>{x0=e.clientX});addEventListener('pointerup',e=>{if(x0!==null&&Math.abs(e.clientX-x0)>50)ir(i+(e.clientX<x0?1:-1));x0=null});r.addEventListener('dragstart',e=>e.preventDefault());addEventListener('resize',()=>ir(i))});

/* 1 · dos autos giran juntos */
{const s=$('.gira');if(s){const N=36,caja=$('.esc-e',s),cv=$$('canvas',caja),im=$$('img',caja),K={},O=[['s06','Soueast S06 i-DM','Ciudad entre semana.<br>Híbrida enchufable.',29],['s07','Soueast S07','Siete lugares para los tuyos.<br>4,724 mm de largo.',33],['s09','Soueast S09','La grande, con tres filas.<br>Para viajar todos juntos.',33]];
 const G=[{k:'t2',c:25,d:1},{k:'s06',c:29,d:-1}];let giro=0,vel=0,x0=null,ux,ut,n=0,visto=false,avance=0;const t=chico()?'-t':'';
 const carga=k=>K[k]||(K[k]=new Promise(ok=>{const f=[];let h=0;for(let q=0;q<N;q++){const i=new Image();i.onload=i.onerror=()=>{++h===N&&ok(f)};i.src=`${raiz}media/giro/${k}${t}/${String(q).padStart(2,'0')}.webp`;f[q]=i}}));
 const pinta=()=>G.forEach((g,j)=>{if(!g.f)return;const q=((Math.round(g.c+g.d*(giro+avance))%N)+N)%N,b=g.f[q];if(cv[j].width!==b.naturalWidth){cv[j].width=b.naturalWidth;cv[j].height=b.naturalHeight}const c=cv[j].getContext('2d');c.clearRect(0,0,cv[j].width,cv[j].height);c.drawImage(b,0,0)});
 const arma=async()=>{const m=++n;for(const g of G)g.f2=await carga(g.k);if(m!==n)return;G.forEach(g=>g.f=g.f2);pinta();caja.classList.add('lista')};
 pest($('.tabs',s),k=>{const o=O[k],b=$('.gi-d>div:last-child',s);$('b',b).textContent=o[1];$('p',b).innerHTML=o[2];if(G[1].k!==o[0]){G[1]={k:o[0],c:o[3],d:-1};if(visto)arma().then(()=>{if(quieto)return;giro=0;vel=.9;inercia()})}});
 new IntersectionObserver(([e],o)=>{if(e.isIntersecting){visto=true;o.disconnect();arma()}},{rootMargin:'900px'}).observe(s);
 const inercia=()=>{if(x0!==null||Math.abs(vel)<.015)return;giro+=vel;vel*=.95;pinta();requestAnimationFrame(inercia)};
 caja.addEventListener('pointerdown',e=>{x0=ux=e.clientX;ut=e.timeStamp;vel=0;caja.setPointerCapture(e.pointerId)});caja.addEventListener('pointermove',e=>{if(x0===null)return;const k=N/(caja.clientWidth*.7*ZZ()),d=e.clientX-ux;giro-=d*k;vel=-d*k/Math.max(8,e.timeStamp-ut)*16;ux=e.clientX;ut=e.timeStamp;pinta()});
 const fin=()=>{if(x0===null)return;x0=null;if(!quieto)inercia()};caja.addEventListener('pointerup',fin);caja.addEventListener('pointercancel',fin);
 if(!quieto)E.push(()=>{const r=vis(s);if(!r)return;const a=(1-lim((ZH()-r.top)/ZH(),0,1.15))*10;if(Math.round(a*4)!==Math.round(avance*4)){avance=a;pinta()}});
 caja.tabIndex=0;caja.addEventListener('keydown',e=>{const d={ArrowRight:-1,ArrowLeft:1}[e.key];if(d){e.preventDefault();giro+=d;pinta()}})}}

/* 2 · la semana de un i-DM */
{const s=$('.dia');if(s&&!quieto){const f=$$('.dia-f',s),t=$$('.dia-t>div',s),pa=$('.dia-v .a',s),sv=$('.dia-v',s),pt=$('.dia-c',s),m=$$('.dia-m [data-m]',s),bt=$('.dia-m u',s),R=[['e'],['e','g'],['g','e'],['e']],col=['#2193ff','#f5a524','#f5a524','#2193ff'];let T=1,k=-1;
 /* el trazo se dibuja en píxeles reales: así no se parte en pantallas anchas */
 const d0=pa.getAttribute('d'),mide=()=>{const q=ZR(sv),w=q.width,h=q.height;if(!w)return;const d=d0.replace(/([MCSH])([^MCSH]*)/g,(_,c,n)=>{let i=0;return c+n.replace(/[\d.]+/g,v=>(c==='H'||i++%2===0?v*w/1280:v*h/150).toFixed(2))});sv.setAttribute('viewBox','0 0 '+w+' '+h);$$('path',sv).forEach(e=>e.setAttribute('d',d));T=pa.getTotalLength();pa.style.strokeDasharray=T};mide();addEventListener('resize',mide);
 /* puntos por x para que la marca siga la carretera */
 E.push(()=>{const q=ZR(s);if(q.bottom<0||q.top>ZH())return;const p=lim(-q.top/(q.height-ZH()),0,1),i=Math.min(3,Math.floor(p*4)),u=p*4-i;
  if(i!==k){k=i;[f,t].forEach(l=>l.forEach((e,j)=>e.classList.toggle('on',j===i)));m.forEach(e=>e.classList.toggle('on',R[i].includes(e.dataset.m)));pt.style.setProperty('--col',col[i])}
  f[i].style.setProperty('--z',(1.08-u*.08).toFixed(4));pa.style.strokeDashoffset=T*(1-p);const o=pa.getPointAtLength(T*p),r=ZR(sv),c=ZR(sv.parentElement);pt.style.transform=`translate(${(r.left-c.left+o.x).toFixed(1)}px,${(r.top-c.top+o.y).toFixed(1)}px)`;
  bt.style.setProperty('--bat',[mez(1,.62,u),mez(.62,.5,u),mez(.5,.34,u),mez(.34,.7,u)][i].toFixed(3))})}}
{const c=$('.cin-m[data-cin]');if(c){const v=$('video',c),l=$$('.cin-l span',c),C=(c.dataset.cin||'').split(',').map(Number);v.addEventListener('timeupdate',()=>{const x=v.currentTime;let k=0;(C.length>2?C:[0,2.4,5,7.6]).forEach((t,i)=>{if(x>=t)k=i});l.forEach((e,i)=>e.classList.toggle('on',i===k))})}}

/* 3 · los detalles se abren uno por uno */
{const s=$('.mor');if(s&&!quieto){const f=$('.mor-f',s),im=$$('img',f),t=$$('.mor-l>div',s),n=$('.mor-n',s),a=$('i',n);let k=-1;
 /* avance, ancho, alto, radio: medidos cuadro por cuadro a 1440x900 */
 const G=[[0,1312,900,16],[.10,979,726,130],[.18,766,662,300],[.25,570,570,300],[.33,440,518,300],[.40,403,501,300],[.47,540,501,300],[.62,640,501,300],[.70,864,524,262],[.75,1025,520,120],[.80,1187,500,40],[.88,1312,490,16],[1,1312,490,16]],
 H=[[0,358,844,16],[.12,330,560,80],[.25,300,300,200],[.36,240,320,200],[.47,300,300,200],[.60,340,280,200],[.75,358,300,60],[.88,358,320,16],[1,358,320,16]],M=[[125,120],[190,133],[196,112],[42,122]];
 E.push(()=>{const q=ZR(s);if(q.bottom<0||q.top>ZH())return;const p=lim(-q.top/(q.height-ZH()),0,1),L=chico()?H:G;let i=1;while(i<L.length-1&&L[i][0]<p)i++;const A=L[i-1],B=L[i],u=lim((p-A[0])/(B[0]-A[0]),0,1),e=chico()?ZW()/390:Math.max(.72,Math.min(ZW()/1440,ZH()/900,1.35)),w=mez(A[1],B[1],u)*e,h=mez(A[2],B[2],u)*(i===1&&!chico()?mez(ZH()/900,e,u):e);
  f.style.width=w.toFixed(1)+'px';f.style.height=h.toFixed(1)+'px';f.style.borderRadius=mez(A[3],B[3],u).toFixed(1)+'px';f.style.marginTop=chico()?`${(-lim(p*8,0,1)*110).toFixed(1)}px`:`${(-lim((p-.72)/.16,0,1)*70*e).toFixed(1)}px`;
  const j=p<.12?0:p<.42?1:p<.7?2:3,z=p<.1&&(chico()||h>ZH()-150)?0:p<.2?-1:j;s.style.setProperty('--e',e);f.style.setProperty('--s',(1-lim(p/.12,0,1)).toFixed(2));f.style.marginLeft=chico()?0:`${(mez(0,60,lim((p-.05)/.12,0,1)*(1-lim((p-.68)/.1,0,1)))*e).toFixed(1)}px`;n.classList.toggle('on',z>0&&z<3);im.forEach((x,y)=>x.classList.toggle('on',y===j));const tt=j===3&&p<.8?-1:z;if(tt!==k){k=tt;t.forEach((x,y)=>x.classList.toggle('on',y===k));a.style.transform=`translate(${M[j][0]}px,${M[j][1]}px)`}})}}
{const s=$('.inv');if(s){const g=$('.inv-g',s),u=$$('.uni',s),T=['','auto','suv','pickup'];pest($('.tabs',s),k=>{const a=new Map(u.filter(x=>!x.hidden).map(x=>[x,ZR(x)]));u.forEach(x=>x.hidden=!!T[k]&&!x.dataset.tipo.split(' ').includes(T[k]));if(quieto)return;
  u.forEach(x=>{if(x.hidden)return;const o=a.get(x),n=ZR(x);if(o){if(o.left!==n.left||o.top!==n.top)x.animate([{transform:`translate(${o.left-n.left}px,${o.top-n.top}px)`},{transform:'none'}],{duration:500,easing:'cubic-bezier(.16,1,.3,1)'})}else x.animate([{opacity:0,transform:'scale(.94)'},{opacity:1,transform:'none'}],{duration:350,easing:'ease-out'})})})}}
{const c=$('.cam-l');if(c)new IntersectionObserver(([e],o)=>{if(e.isIntersecting){c.classList.add('ya');o.disconnect()}},{threshold:1}).observe(c)}

/* 4 · cita y ruta */
{const s=$('.cit');if(s){const C=window.ELFER,Q={marca:'Jetour Soueast',ciudad:'Torreón',dia:''},cc=$('.cit-c',s),cf=$('.cit-f',s),b=$('.cit-r .btn',s),fd=(d,o)=>d.toLocaleDateString('es-MX',o).replace(/[.,]/g,''),D=[],h=new Date();
 while(D.length<C.calendario.dias){h.setDate(h.getDate()+1);if(h.getDay()&&!['12-25','1-1'].includes(h.getMonth()+1+'-'+h.getDate()))D.push(new Date(h))}
 const largo={weekday:'long',day:'numeric',month:'long'};Q.dia=fd(D[0],largo);cf.innerHTML=D.map(d=>`<button data-k="dia" data-v="${fd(d,largo)}" aria-pressed="false" aria-label="${fd(d,largo)}"><small>${fd(d,{weekday:'short'})}</small>${d.getDate()}<small>${fd(d,{month:'short'})}</small></button>`).join('');
 const pinta=()=>{const cs=[...new Set(Object.values(C.agencias).filter(a=>a.marca===Q.marca).map(a=>a.ciudad))];if(!cs.includes(Q.ciudad))Q.ciudad=cs[0];cc.innerHTML=cs.map(c=>`<button data-k="ciudad" data-v="${c}">${c}</button>`).join('');$$('[data-k]',s).forEach(x=>x.setAttribute('aria-pressed',Q[x.dataset.k]===x.dataset.v));$('.cit-r p',s).textContent=`${Q.marca}, ${Q.ciudad}, ${Q.dia}`;Object.assign(b.dataset,Q)};
 s.addEventListener('click',e=>{const x=e.target.closest('[data-k]');if(!x)return;Q[x.dataset.k]=x.dataset.v;const k=x.dataset.k,v=x.dataset.v;pinta();const y=$(`[data-k="${k}"][data-v="${v}"]`,s);y&&y.focus({preventScroll:true})});pinta()}}
{const s=$('.rut');if(s&&!quieto){const r=$('.rut-r',s),pa=$('.a',r),pt=$('.rut-c',r),A=$$('article',r),T=pa.getTotalLength(),X=[330,890,1480,2060,2640];pa.style.strokeDasharray=T;
 /* cada parada cuelga de la carretera */
 const en=x=>{let a=0,b=T;for(let i=0;i<18;i++){const m=(a+b)/2;pa.getPointAtLength(m).x<x?a=m:b=m}return a},LL=X.map(x=>en(x+(chico()?150:40)));A.forEach((e,i)=>{let y=0;for(let x=X[i];x<=X[i]+(chico()?300:360);x+=20)y=Math.max(y,pa.getPointAtLength(en(x)).y);e.style.setProperty('--dy',(y+42).toFixed(0)+'px')});
 E.push(()=>{const q=ZR(s);if(q.bottom<0||q.top>ZH())return;const p=lim(-q.top/(q.height-ZH()),0,1),l=mez(T*.02,LL[4]+T*.03,p),o=pa.getPointAtLength(l),w=ZW();pa.style.strokeDashoffset=T-l;pt.style.transform=`translate(${o.x.toFixed(1)}px,${o.y.toFixed(1)}px)`;
  const x=w>3200?(3200-w)/2:lim(o.x-w*(chico()?.5:.4),0,3200-w);r.style.transform=`translate3d(${(-x).toFixed(1)}px,0,0)`;A.forEach((e,i)=>e.classList.toggle('on',l>LL[i]-90))})}}

/* 5 · tres caminos al mismo auto */
{const s=$('.cami');if(s){const D=[['La financiera de la marca','Haces el trámite en la misma agencia.',['Eliges tu auto','Mandas tu solicitud','Comparas CAT y pago total','Firmas en la agencia']],['Tu banco','Llegas con una oferta para comparar.',['Pides oferta a tu banco','La traes a la agencia','Comparas CAT y pago total','Firmas con tu banco']],['De contado','No hay crédito que revisar.',['Eliges tu auto','Pides precio por escrito','Pagas','Recibes tu factura']]],pa=$$('.a',s),pt=$('.cami-p',s),ol=$('ol',s),sv=$('svg',$('.esc-e',s)),tx=$('.cami-d',s),P=[[345,480,615,750],[190,350,510,670],[345,480,615,750]],Y=[70,234,398];let af=0,vio=false,cual=0;
 const corre=k=>{cual=k;cancelAnimationFrame(af);const p=pa[k],T=p.getTotalLength(),[h,x,l]=D[k];pa.forEach((e,i)=>e.classList.toggle('on',i===k));$('b',tx).textContent=h;$('p',tx).textContent=x;ol.innerHTML=l.map(t=>`<li>${t}</li>`).join('');const li=[...ol.children],Z=P[k].map(x=>{let a=0,b=T;for(let i=0;i<16;i++){const m=(a+b)/2;p.getPointAtLength(m).x<x?a=m:b=m}return a});
  li.forEach((e,i)=>{const o=p.getPointAtLength(Z[i]);e.style.left=o.x+'px';e.style.top=(o.y+20)+'px';e.classList.toggle('la',k===0&&i===3)});p.style.strokeDasharray=T;
  const pon=t=>{const m=T*t,o=p.getPointAtLength(m),c=parseFloat(getComputedStyle(sv).width)/1152;p.style.strokeDashoffset=T-m;pt.style.transform=`translate(${(o.x*c).toFixed(1)}px,${(o.y*c).toFixed(1)}px)`;li.forEach((e,i)=>e.classList.toggle('on',m>=Z[i]-8))};
  if(quieto)return pon(1);const t0=performance.now();(function g(n){const t=lim((n-t0)/2200,0,1);pon(suave(t));if(t<1)af=requestAnimationFrame(g)})(t0)};
 const el=pest($('.tabs',s),k=>{if(vio||quieto)corre(k)});new IntersectionObserver(([e],o)=>{if(e.isIntersecting){vio=true;o.disconnect();corre(cual)}},{threshold:.45}).observe(s);addEventListener('resize',()=>vio&&corre(cual))}}
ev();addEventListener('load',ev);
})();
