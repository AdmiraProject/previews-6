(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const raiz=document.body.dataset.raiz,quieto=document.documentElement.classList.contains('quieto'),lim=(v,a,b)=>Math.min(b,Math.max(a,v));
const miles=n=>Number(n).toLocaleString('en-US'),plano=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const X='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';

/* guardados */
const leeG=()=>{try{return JSON.parse(localStorage.getItem('elfer-guardados')||'[]')}catch(e){return[]}};let G=leeG();
const pintaG=()=>{$$('.au-c').forEach(b=>{const id=b.dataset.id||b.closest('.au').dataset.id;b.setAttribute('aria-pressed',G.includes(id))});const s=$('.ata [data-k=guardados]');if(s)s.textContent='Guardados'+(G.length?` (${G.length})`:'')};
document.addEventListener('click',e=>{const b=e.target.closest('.au-c');if(!b)return;e.preventDefault();const id=b.dataset.id||b.closest('.au').dataset.id;G=G.includes(id)?G.filter(x=>x!==id):[...G,id];try{localStorage.setItem('elfer-guardados',JSON.stringify(G))}catch(e){}pintaG();document.dispatchEvent(new Event('guardados'))});
addEventListener('storage',()=>{G=leeG();pintaG()});pintaG();

/* foto de la tarjeta: flechas y giro */
const dir=(id,k,w)=>`${raiz}media/autos/${id}-${k}-${w}.webp`;
function tarjeta(au){
 const caja=$('.au-f',au),im0=$('img',caja),F=JSON.parse(au.dataset.f),id=au.dataset.id,capas=[im0];let i=0;
 const capa=n=>{if(capas[n])return capas[n];const im=new Image(),[ws,pos,k]=F[n];im.alt=`${im0.alt}, foto ${n+1}`;im.draggable=false;im.sizes=im0.sizes;im.srcset=ws.map(w=>`${dir(id,k,w)} ${w}w`).join(',');im.src=dir(id,k,ws[0]);if(pos)im.style.objectPosition=pos;im.className='fu';im0.after(im);return capas[n]=im};
 const ver=n=>{n=(n+F.length)%F.length;if(n===i)return;const im=capa(n);i=n;const f=()=>{if(i!==n)return;capas.forEach((c,k)=>c.classList.toggle('fu',k!==n))};im.complete&&im.naturalWidth?f():(im.decode?im.decode().then(f,f):im.onload=f)};
 $$('.au-m',caja).forEach(b=>b.addEventListener('click',e=>{e.preventDefault();au.flecha=true;ver(i+ +b.dataset.m)}));
 caja.addEventListener('pointerenter',()=>{if(F[1])capa(1)},{once:true});
 if(F.length>1)giro(au,caja,JSON.parse(au.dataset.giro),capa,ver);
 au.addEventListener('click',e=>{if(au.movio&&e.target.closest('a')){e.preventDefault();e.stopPropagation()}},true)}
/* mover el puntero o el dedo sobre la foto recorre las fotos reales; con cuatro lados, el auto da la vuelta */
function giro(au,caja,O,capa,ver){
 const a=$('.au-t a',au),n=O.length;let pos=0,x0=null,p0=0,rx=null,vuelve=0;
 const toma=()=>au.classList.add('gir'),prep=()=>O.forEach(capa),pon=p=>{pos=p;ver(O[((Math.round(p)%n)+n)%n])};
 if(!quieto&&au.dataset.vuelta&&au.matches('.au:nth-child(-n+6)')){const io=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;io.disconnect();prep();for(let k=1;k<=n;k++)setTimeout(()=>{if(!au.classList.contains('gir')&&!au.flecha)k===n?ver(0):pon(k)},900+k*520)},{threshold:.6});io.observe(caja)}
 caja.addEventListener('pointerenter',e=>{prep();clearTimeout(vuelve);if(e.pointerType==='mouse'){rx=e.clientX;p0=pos}});
 caja.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||e.target.closest('button'))return;prep();x0=e.clientX;p0=pos;toma()});
 caja.addEventListener('pointermove',e=>{if(e.target.closest('button'))return;const w=caja.clientWidth*ZZ();
  if(e.pointerType==='mouse'){if(au.flecha)return;if(rx===null){rx=e.clientX;p0=pos}if(Math.abs(e.clientX-rx)>4){toma();pon(p0+(e.clientX-rx)/w*n)}}
  else if(x0!==null){const d=e.clientX-x0;if(Math.abs(d)>8){au.movio=true;pon(p0+d/w*n)}}});
 const fin=()=>{if(x0===null)return;x0=null;setTimeout(()=>au.movio=false,60)};addEventListener('pointerup',fin);addEventListener('pointercancel',fin);
 caja.addEventListener('pointerleave',e=>{rx=null;if(e.pointerType!=='mouse')return;if(!au.flecha)vuelve=setTimeout(()=>{pos=0;ver(0);au.classList.remove('gir')},220);au.flecha=false});
 a.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();prep();toma();pon(Math.round(pos)+(e.key==='ArrowRight'?1:-1))}})}
$$('.au').forEach(tarjeta);
/* el enlace cubre la tarjeta: el puntero sobre la foto llega a la caja */
$$('.au[data-giro] .au-f').forEach(c=>{const au=c.closest('.au'),a=$('.au-t a',au);c.style.zIndex=3;c.addEventListener('click',e=>{if(e.target.closest('button')||au.movio)return;if(e.metaKey||e.ctrlKey)window.open(a.href);else a.click()})});
$$('.au:not([data-giro]) .au-f').forEach(c=>{const au=c.closest('.au'),a=$('.au-t a',au);c.style.zIndex=3;c.style.cursor='pointer';c.addEventListener('click',e=>{if(e.target.closest('button')||au.movio)return;if(e.metaKey||e.ctrlKey)window.open(a.href);else a.click()})});

/* tira de agencias */
$$('.ags').forEach(s=>{const r=$('.ags-r',s),bs=$$('[data-ag]',s),m=$('.ags-m',s);const p=()=>{const x=r.scrollWidth-r.clientWidth;m.style.visibility=x<4?'hidden':'';bs[0].disabled=r.scrollLeft<4;bs[1].disabled=r.scrollLeft>x-4};
 bs.forEach(b=>b.addEventListener('click',()=>r.scrollBy({left:+b.dataset.ag*r.clientWidth*.8,behavior:quieto?'auto':'smooth'})));r.addEventListener('scroll',p,{passive:true});addEventListener('resize',p);p()});

/* catálogo */
const cat=$('[data-cat]');
if(cat){
 const fija=cat.dataset.agencia||'',A=$$('.au',cat),gr=$('.au-g3',cat),vende=$('.au-v',cat),fil=$('.fil',cat),q=$('.bus input'),ord=$('.ord',cat),N=$('.cat-n',cat),eti=$('.eti',cat),vac=$('.vac',cat),pagi=$('.pagi',cat),ver=$('[data-ver]',fil),rg=$('.rg',cat),LO=+rg.dataset.lo,HI=+rg.dataset.hi;
 const D=A.map(a=>({...a.dataset,el:a,anio:a.dataset.anio,km:+a.dataset.km,precio:+a.dataset.precio,n:+a.dataset.n}));
 const LIS=['ciudad','agencia','marca','modelo','tipo','anio','trans','comb'];
 const nom={};$$('.cas input[type=checkbox],.tip-i input',fil).forEach(c=>nom[c.name+':'+c.value]=c.closest('label').querySelector('span').textContent);
 let S,cam=0;
 /* la última fila siempre se llena: la tarjeta de ayuda ocupa lo que sobra */
 const ayuda=$('.au-h',gr),cuadra=()=>{if(!ayuda||gr.hidden)return;if(fija)vende.after(ayuda);else gr.append(ayuda);const c=getComputedStyle(gr).gridTemplateColumns.split(' ').length,n=D.filter(d=>!d.el.hidden).length+1,f=!fija&&(ZW()<2400||(c-n%c)%c>3)?0:c===1?1:(c-n%c)%c;ayuda.hidden=!f;ayuda.style.gridColumn='span '+(f||1);ayuda.classList.toggle('doble',f>1)};if(ayuda)new ResizeObserver(cuadra).observe(gr);
 const lee=()=>{const u=new URLSearchParams(location.search);S={q:u.get('q')||'',kmax:u.get('kmax')||'',pmin:+u.get('pmin')||LO,pmax:+u.get('pmax')||HI,orden:u.get('orden')||'',pag:+u.get('pag')||1,guardados:u.get('guardados')==='1'};LIS.forEach(k=>S[k]=(u.get(k)||'').split(',').filter(Boolean));if(fija)S.agencia=[];
  /* un enlace viejo o mal escrito no rompe la página */
  LIS.forEach(k=>S[k]=S[k].filter(v=>nom[k+':'+v]));if(!cmp[S.orden])S.orden='';if(!$$('input[name=kmax]',fil).some(c=>c.value===S.kmax))S.kmax='';S.pmin=lim(S.pmin,LO,HI);S.pmax=lim(S.pmax,LO,HI);if(S.pmin>=S.pmax){S.pmin=LO;S.pmax=HI}};
 const url=()=>{const u=new URLSearchParams();if(S.q)u.set('q',S.q);LIS.forEach(k=>S[k].length&&u.set(k,S[k].join(',')));if(S.kmax)u.set('kmax',S.kmax);if(S.pmin>LO)u.set('pmin',S.pmin);if(S.pmax<HI)u.set('pmax',S.pmax);if(S.guardados)u.set('guardados','1');if(S.orden)u.set('orden',S.orden);if(S.pag>1)u.set('pag',S.pag);const t=u.toString().replace(/%2C/g,',');return location.pathname+(t?'?'+t:'')};
 const pasa=(d,sin)=>LIS.every(k=>k===sin||!S[k].length||S[k].includes(d[k]))&&(!S.kmax||d.km<=+S.kmax)&&(sin==='precio'||d.precio>=S.pmin&&d.precio<=S.pmax)&&(!S.guardados||G.includes(d.id))&&plano(S.q).split(/\s+/).every(w=>!w||d.t.includes(w));
 const cmp={'':(a,b)=>a.n-b.n,nuevo:(a,b)=>b.anio-a.anio||a.km-b.km,precio:(a,b)=>a.precio-b.precio,'precio-':(a,b)=>b.precio-a.precio,km:(a,b)=>a.km-b.km,'km-':(a,b)=>b.km-a.km,anio:(a,b)=>a.anio-b.anio};
 const txtOrd=v=>$(`input[name=orden][value="${v}"]`).closest('label').querySelector('span').textContent;
 function pinta(anima){
  const L=D.filter(d=>pasa(d)).sort(cmp[S.orden]||cmp['']),por=ZW()>=2400?999:23,np=Math.max(1,Math.ceil(L.length/por));S.pag=lim(S.pag,1,np);const V=L.slice((S.pag-1)*por,S.pag*por);
  const hazlo=()=>{D.forEach(d=>d.el.hidden=true);V.forEach(d=>{d.el.hidden=false;gr.append(d.el)});const en=fija?V[V.length-1]:V[1]||V[0];if(en)en.el.after(vende);vende.hidden=!V.length;if(ayuda)ayuda.hidden=!V.length;vac.hidden=!!V.length;gr.hidden=!V.length&&(gr.classList.remove('cam'),true);gr.classList.remove('cam');cuadra()};
  clearTimeout(cam);if(anima&&!quieto){gr.classList.add('cam');cam=setTimeout(hazlo,150)}else hazlo();
  N.innerHTML=`<b>${L.length}</b> ${L.length===1?'auto':'autos'}${eti_n()?' con estos filtros':''}`;ver.textContent=`Ver (${L.length})`;
  /* casillas y cuentas */
  LIS.forEach(k=>$$(`input[name=${k}]`,fil).forEach(c=>{c.checked=S[k].includes(c.value);const n=D.filter(d=>d[k]===c.value&&pasa(d,k)).length,em=c.closest('label').querySelector('em');if(em)em.textContent=n;c.closest('label').classList.toggle('cero',!n)}));
  $$('input[name=kmax]',fil).forEach(c=>c.checked=c.value===S.kmax);$$('input[name=orden]').forEach(c=>c.checked=c.value===S.orden);$('.ord-b span').textContent=txtOrd(S.orden);
  if(document.activeElement!==q)q.value=S.q;precio();
  $$('.ata button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k==='guardados'?S.guardados:S[b.dataset.k].includes(b.dataset.v)));
  $$('.ap-mr [data-modelo]').forEach(a=>a.classList.toggle('on',S.modelo.includes(a.dataset.modelo)));
  /* etiquetas */
  const T=[];LIS.forEach(k=>S[k].forEach(v=>T.push([k,v,nom[k+':'+v]||v])));if(S.q)T.push(['q','',`“${S.q}”`]);if(S.kmax)T.push(['kmax','',`Hasta ${miles(S.kmax)} km`]);if(S.pmin>LO||S.pmax<HI)T.push(['precio','',`$${miles(S.pmin)} a $${miles(S.pmax)}`]);if(S.guardados)T.push(['guardados','','Guardados']);
  eti.textContent='';T.forEach(([k,v,t])=>{const b=document.createElement('button');b.dataset.k=k;b.dataset.v=v;b.setAttribute('aria-label','Quitar filtro '+t);b.append(t);b.insertAdjacentHTML('beforeend',X);eti.append(b)});if(T.length){const b=document.createElement('button');b.className='lim';b.dataset.limpia='';b.textContent='Limpiar filtros';eti.append(b)}
  pagi.hidden=np<2;pagi.innerHTML='';if(np>1)for(let k=1;k<=np;k++){const b=document.createElement('button');b.textContent=k;b.setAttribute('aria-label','Página '+k);if(k===S.pag)b.setAttribute('aria-current','page');b.onclick=()=>{S.pag=k;va();cat.scrollIntoView({behavior:quieto?'auto':'smooth'})};pagi.append(b)}}
 const eti_n=()=>LIS.some(k=>S[k].length)||S.q||S.kmax||S.pmin>LO||S.pmax<HI||S.guardados;
 function precio(){const[a,b]=['pmin','pmax'].map(k=>{const r=$(`[data-r=${k}]`,rg),t=$(`[name=${k}]`,rg);r.value=S[k];if(document.activeElement!==t)t.value='$'+miles(S[k]);return(S[k]-LO)/(HI-LO)});const r=$('.rg-r',rg);r.style.setProperty('--a',a*100+'%');r.style.setProperty('--b',b*100+'%');$$('.rg-h i',rg).forEach((i,k,L)=>i.classList.toggle('on',(k+1)/L.length>a+.001&&k/L.length<b-.001))}
 const va=(modo='push',anima=true)=>{const u=url();if(modo==='push'&&u!==location.pathname+location.search)history.pushState(null,'',u);else if(modo==='pon')history.replaceState(null,'',u);pinta(anima)};
 const limpia=()=>{LIS.forEach(k=>S[k]=[]);Object.assign(S,{q:'',kmax:'',pmin:LO,pmax:HI,guardados:false,pag:1});q.value='';va()};
 const alterna=(k,v)=>{S[k]=S[k].includes(v)?S[k].filter(x=>x!==v):[...S[k],v];S.pag=1;va()};
 fil.addEventListener('change',e=>{const c=e.target;if(LIS.includes(c.name))alterna(c.name,c.value);else if(c.name==='kmax'){S.kmax=c.value;S.pag=1;va()}else if(c.name==='pmin'||c.name==='pmax'){const n=+c.value.replace(/\D/g,'')||(c.name==='pmin'?LO:HI);S[c.name]=c.name==='pmin'?lim(n,LO,S.pmax):lim(n,S.pmin,HI);S.pag=1;c.value='$'+miles(S[c.name]);va()}else if(c.dataset.r)va()});
 let ant=0;fil.addEventListener('input',e=>{const k=e.target.dataset.r;if(!k)return;const v=+e.target.value;S[k]=k==='pmin'?Math.min(v,S.pmax-10000):Math.max(v,S.pmin+10000);S.pag=1;precio();cancelAnimationFrame(ant);ant=requestAnimationFrame(()=>pinta(false))});
 rg.addEventListener('focusin',e=>{if(e.target.name)e.target.select()});rg.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.name)e.target.blur()});
 $$('input[name=orden]').forEach(c=>c.addEventListener('change',()=>{S.orden=c.value;S.pag=1;va();if(baja.open)baja.close();else setTimeout(()=>ordC(),120)}));
 document.addEventListener('click',e=>{if(e.target.closest('[data-limpia]'))return limpia();const t=e.target.closest('.eti button');if(t){const k=t.dataset.k;if(LIS.includes(k))return alterna(k,t.dataset.v);if(k==='precio'){S.pmin=LO;S.pmax=HI}else S[k]=k==='guardados'?false:'';if(k==='q')q.value='';S.pag=1;return va()}
  const a=e.target.closest('.ata button');if(a){if(a.dataset.k==='guardados'){S.guardados=!S.guardados;S.pag=1;va()}else alterna(a.dataset.k,a.dataset.v);return}
  const m=e.target.closest('.ap-mr [data-modelo]');if(m){e.preventDefault();S.modelo=S.modelo.includes(m.dataset.modelo)&&S.modelo.length===1?[]:[m.dataset.modelo];S.pag=1;va();cat.scrollIntoView({behavior:quieto?'auto':'smooth'})}});
 document.addEventListener('guardados',()=>{if(S.guardados)pinta(true)});
 $('.bus').addEventListener('submit',e=>{e.preventDefault();q.blur();va();const y=cat.getBoundingClientRect().top;if(y>innerHeight*.5||y<0)cat.scrollIntoView({behavior:quieto?'auto':'smooth'})});
 let tq;q.addEventListener('input',()=>{S.q=q.value.slice(0,60);S.pag=1;clearTimeout(tq);tq=setTimeout(()=>va('pon'),120)});
 addEventListener('popstate',()=>{lee();q.value=S.q;pinta(false)});
 let gw=ZW()>=2400;addEventListener('resize',()=>{if(gw!==ZW()>=2400){gw=!gw;pinta(false)}});
 /* renglones que abren */
 const fs=$$('.fs',fil),abre=(f,v)=>{f.classList.toggle('ab',v);$('button',f).setAttribute('aria-expanded',v)};
 fs.forEach(f=>$('h3 button',f).addEventListener('click',()=>{if(hoja.open){fs.forEach(x=>{x.classList.toggle('on',x===f);$('h3 button',x).setAttribute('aria-expanded',x===f)});$('.fil-b',fil).scrollTop=0}else{const v=!f.classList.contains('ab');if(fija&&v)fs.forEach(x=>x!==f&&abre(x,false));abre(f,v)}}));
 if(fija){document.addEventListener('click',e=>{if(!hoja.open&&!e.target.closest('.fs'))fs.forEach(x=>abre(x,false))});fil.addEventListener('keydown',e=>{const f=e.key==='Escape'&&!hoja.open&&e.target.closest('.fs.ab');if(f){abre(f,false);$('h3 button',f).focus()}})}
 if(!fija){abre(fs[0],true);abre(fs[1],innerHeight>760)}
 /* hoja del teléfono */
 const hoja=document.createElement('dialog');hoja.className='hoja';hoja.setAttribute('aria-label','Filtros');const baja=document.createElement('dialog');baja.className='hoja baja';baja.setAttribute('aria-label','Ordenar');baja.innerHTML='<h2>Ordenar</h2>';$('.cat').append(hoja,baja);
 const om=$('.ord-m'),flot=document.createElement('div');flot.className='flot';flot.innerHTML=`<button data-abre="fil">${$('.bus-b[data-abre=fil]').innerHTML}Filtros</button><button data-abre="ord">${$('.bus-b[data-abre=ord]').innerHTML}Ordenar</button>`;$('.cat').append(flot);
 let vol;const cierra=()=>{document.documentElement.style.overflow=''; if(vol)vol.focus({preventScroll:true})};
 $$('[data-abre]').forEach(b=>b.addEventListener('click',()=>{vol=b;document.documentElement.style.overflow='hidden';if(b.dataset.abre==='fil'){hoja.append(fil);fs.forEach((f,i)=>{f.classList.toggle('on',i===0);$('h3 button',f).setAttribute('aria-expanded',i===0)});hoja.showModal()}else{baja.append(om);baja.showModal()}}));
 hoja.addEventListener('close',()=>{fs.forEach(f=>{f.classList.remove('on');$('h3 button',f).setAttribute('aria-expanded',f.classList.contains('ab'))});cat.prepend(fil);cierra()});baja.addEventListener('close',()=>{ord.append(om);cierra()});
 baja.addEventListener('click',e=>{if(e.target===baja)baja.close()});$('.fil-x',fil).addEventListener('click',()=>hoja.close());ver.addEventListener('click',()=>{hoja.close();cat.scrollIntoView()});
 matchMedia('(min-width:1021px)').addEventListener('change',()=>{if(hoja.open)hoja.close();if(baja.open)baja.close()});
 new IntersectionObserver(([e])=>{fuera=!e.isIntersecting&&e.boundingClientRect.top<0;fl()}).observe($('.bus'));let fuera=false,dentro=false;new IntersectionObserver(([e])=>{dentro=e.isIntersecting;fl()},{rootMargin:'0px 0px -30% 0px'}).observe($('.cat-r'));const fl=()=>flot.classList.toggle('ve',fuera&&dentro);
 /* ordenar */
 const ob=$('.ord-b'),ordC=()=>{ord.classList.remove('ab');ob.setAttribute('aria-expanded','false')};ob.addEventListener('click',()=>{const v=ord.classList.toggle('ab');ob.setAttribute('aria-expanded',v)});document.addEventListener('click',e=>{if(!ord.contains(e.target))ordC()});ord.addEventListener('keydown',e=>{if(e.key==='Escape'){ordC();ob.focus()}});ord.addEventListener('focusout',e=>{if(e.relatedTarget&&!ord.contains(e.relatedTarget))ordC()});
 /* texto que cambia en el buscador */
 const PH=['Busca por marca','Busca por modelo','Busca por año','Busca por ciudad','Busca por agencia'].slice(0,fija?3:5);let ph=0;if(!quieto)setInterval(()=>{if(document.hidden||document.activeElement===q)return;q.classList.add('ido');setTimeout(()=>{ph=(ph+1)%PH.length;q.placeholder=PH[ph];q.classList.remove('ido')},200)},2600);
 lee();q.value=S.q;pinta(false)}

/* página de auto */
function galeria(c,alCambiar){const r=$('.fi-r',c),bs=$$('.fi-a',c),num=$('.fi-c b',c),n=r.children.length,paso=()=>r.children[0].offsetWidth||r.clientWidth;let i=0,meta=-1;
 const ir=(k,s=true)=>{meta=lim(k,0,n-1);const x=r.scrollLeft;r.scrollTo({left:meta*paso(),behavior:s&&!quieto?'smooth':'auto'});if(x>=r.scrollWidth-r.clientWidth-2&&meta*paso()>=x-2)mira()};
 const mira=()=>{const v=Math.max(1,Math.round(r.clientWidth/paso())),fin=v>1&&r.scrollLeft>=r.scrollWidth-r.clientWidth-2,k=fin?(meta>=n-v?meta:n-1):lim(Math.round(r.scrollLeft/paso()),0,n-1);bs.forEach(b=>b.disabled=b.dataset.m<0?k===0:k===n-1);if(k!==i){i=k;num.textContent=k+1;alCambiar&&alCambiar(k)}};
 bs.forEach(b=>b.addEventListener('click',()=>ir(i+ +b.dataset.m)));r.addEventListener('scroll',mira,{passive:true});r.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();ir(i+(e.key==='ArrowRight'?1:-1))}});
 addEventListener('resize',()=>ir(i,false));mira();return{ir,get i(){return i}}}
const fg=$('.fi-g');
if(fg){
 const th=$$('.fi-t button',fg),g=galeria(fg,k=>{th.forEach((b,j)=>j===k?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));const t=th[k],p=t&&t.parentElement;if(p&&p.scrollWidth>p.clientWidth)p.scrollTo({left:t.offsetLeft-p.clientWidth/2+t.offsetWidth/2,behavior:quieto?'auto':'smooth'})});
 th.forEach((b,k)=>b.addEventListener('click',()=>g.ir(k)));
 const z=$('.zoom');let g2;const abre=()=>{if(!z.firstChild){const m=$('.fi-m',fg).cloneNode(true);m.className='fi-m zm';m.style.cssText='height:100%;border-radius:0;background:none;margin:0';$('.fi-z',m).remove();$$('img',m).forEach(i=>{i.sizes='100vw';i.loading='eager'});z.append(m);z.insertAdjacentHTML('beforeend',`<button class="zoom-x" aria-label="Cerrar">${X}</button>`);$('.zoom-x',z).onclick=()=>z.close();m.addEventListener('click',e=>{if(e.target.classList.contains('fi-i'))z.close()})}
  document.documentElement.style.overflow='hidden';z.showModal();if(!g2)g2=galeria(z);g2.ir(g.i,false);$('.fi-r',z).focus({preventScroll:true})};
 $('.fi-z',fg).addEventListener('click',abre);$$('.fi-i',fg).forEach(i=>i.addEventListener('click',abre));
 z.addEventListener('close',()=>{document.documentElement.style.overflow='';g.ir(g2.i,false);$('.fi-z',fg).focus({preventScroll:true})});
 const s=$('.fi-n'),r=$('#eng'),P=+s.dataset.precio,e=()=>{const v=+r.value;$('[data-e]',s).textContent='$'+miles(v);$('[data-f]',s).textContent='$'+miles(P-v);r.style.setProperty('--v',v/+r.max*100+'%');r.setAttribute('aria-valuetext',`$${miles(v)} de enganche, faltan $${miles(P-v)}`)};r.addEventListener('input',e);e();
 const b=$('[data-brr]'),cta=$('.cj>.bt8');const tel=matchMedia('(max-width:760px)');const ve=()=>b.classList.toggle('ve',tel.matches||paso);let paso=false;new IntersectionObserver(([x])=>{paso=!x.isIntersecting&&x.boundingClientRect.top<200;ve()}).observe(cta);tel.addEventListener('change',ve);ve();
 $('[data-comparte]').addEventListener('click',async ev=>{const bt=ev.currentTarget;try{if(navigator.share)await navigator.share({title:document.title,url:location.href});else{await navigator.clipboard.writeText(location.href);bt.setAttribute('aria-label','Enlace copiado');const n=$('.cj-n'),t=n.textContent;n.textContent='Enlace copiado.';setTimeout(()=>{n.textContent=t;bt.setAttribute('aria-label','Compartir este auto')},2200)}}catch(e){}})}

/* tu auto a cuenta: lo que escribes viaja a la cita */
$$('[data-cuenta]').forEach(f=>{if(f.tagName!=='FORM')return;f.addEventListener('submit',e=>e.preventDefault());const b=$('[data-pop]',f),p=()=>{const v=[f.auto.value.trim().slice(0,40),f.anio.value].filter(Boolean).join(' ');b.dataset.miauto=v};f.addEventListener('input',p);f.addEventListener('change',p)});

/* portada de agencia: los autos pasan uno por uno */
const rue=$('.rue');
if(rue){const ul=$('ul',rue),L0=[...ul.children],n=L0.length,h=rue.closest('section'),b=$('.pausa',h);let i=n,q=quieto,t,sobre=false;
 for(let c=0;c<Math.max(2,Math.ceil(12/n)-1);c++)L0.forEach(l=>{const k=l.cloneNode(true);k.setAttribute('aria-hidden','true');$('a',k).tabIndex=-1;ul.append(k)});
 const paso=()=>L0[1]?L0[1].offsetLeft-L0[0].offsetLeft:L0[0].offsetWidth,pon=(s=true)=>{ul.style.transition=s&&!quieto?'':'none';ul.style.transform=`translate3d(${-i*paso()}px,0,0)`;[...ul.children].forEach((l,k)=>l.classList.toggle('on',k===i));if(!s)ul.offsetWidth};
 const salta=()=>{if(i>=2*n){i-=n;pon(false)}else if(i<n){i+=n;pon(false)}};ul.addEventListener('transitionend',e=>{if(e.target===ul)salta()});
 const ir=d=>{salta();i+=d;pon()},corre=()=>{clearInterval(t);if(!q)t=setInterval(()=>{if(!document.hidden&&!sobre)ir(1)},4500)};
 /* el primer juego queda a la izquierda: la vista empieza en el segundo */
 L0.forEach(l=>{l.setAttribute('aria-hidden','true');$('a',l).tabIndex=-1});[...ul.children].slice(n,2*n).forEach(l=>{l.removeAttribute('aria-hidden');$('a',l).removeAttribute('tabindex')});
 $$('img',ul).forEach(m=>m.loading='eager');
 pon(false);corre();
 $$('[data-r]',h).forEach(x=>x.addEventListener('click',()=>{ir(+x.dataset.r);corre()}));
 b.addEventListener('click',()=>{q=!q;b.classList.toggle('parada',q);b.setAttribute('aria-label',q?'Reproducir':'Pausar');corre()});b.classList.toggle('parada',q);if(q)b.setAttribute('aria-label','Reproducir');
 rue.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')sobre=true});rue.addEventListener('pointerleave',()=>sobre=false);
 rue.addEventListener('focusin',e=>{const k=[...ul.children].indexOf(e.target.closest('li'));rue.scrollLeft=0;sobre=true;if(k>=0&&k!==i){i=k;pon()}});rue.addEventListener('focusout',()=>sobre=false);
 let x0=null,mov=false;rue.addEventListener('pointerdown',e=>{x0=e.clientX;mov=false});rue.addEventListener('pointermove',e=>{if(x0!==null&&Math.abs(e.clientX-x0)>10)mov=true});addEventListener('pointerup',e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)>40){ir(d<0?1:-1);corre()}});addEventListener('pointercancel',()=>x0=null);
 rue.addEventListener('click',e=>{if(mov){e.preventDefault();mov=false}},true);rue.addEventListener('dragstart',e=>e.preventDefault());
 addEventListener('resize',()=>pon(false))}
})();
