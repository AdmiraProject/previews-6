(()=>{'use strict';
const d=document,$=(s,r=d)=>r.querySelector(s),$$=(s,r=d)=>[...r.querySelectorAll(s)],html=d.documentElement,quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,chico=matchMedia('(max-width:767px)');
const mil=n=>Number(n).toLocaleString('en-US'),sin=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const cat=$('#cat');if(cat)lista();const ga=$('#ga');if(ga)ficha();html.classList.remove('filtra');

function lista(){
 const ul=$('#lista'),au=$$('.au',ul),promo=$('.au-x',ul),fo=$('#filtros'),so=$('#orden'),q=$('#q'),fija=cat.dataset.fija;
 const MUL=['agencia','marca','modelo','tipo','transmision','combustible'],RAN=['anio','km','precio'],POR=24,base=au.map((e,i)=>[e,i]);
 const nomAg={};$$('[name=agencia]',fo).forEach(i=>nomAg[i.value]=i.nextElementSibling.textContent);
 const ra={};$$('.ra',fo).forEach(r=>ra[r.dataset.k]={r,lo:+r.dataset.lo,hi:+r.dataset.hi,p:+r.dataset.paso,a:$('[data-r=min]',r),b:$('[data-r=max]',r),A:$('[data-e=min]',r),B:$('[data-e=max]',r),h:$$('.ra-h i',r),s:$('.ra-s',r)});
 let E;
 const lee=()=>{const u=new URLSearchParams(location.search);E={};for(const k of MUL)E[k]=(u.get(k)||'').split(',').filter(Boolean);if(fija)E.agencia=[];for(const k of RAN)for(const m of['min','max']){const v=parseInt(u.get(k+'_'+m),10);E[k+'_'+m]=isNaN(v)?null:v}E.q=u.get('q')||'';E.orden=u.get('orden')||'';E.guardados=u.get('guardados')==='1';E.pagina=Math.max(1,parseInt(u.get('pagina'),10)||1)};
 const escribe=(empuja=true)=>{const u=new URLSearchParams();for(const k of MUL)if(E[k].length)u.set(k,E[k].join(','));for(const k of RAN)for(const m of['min','max'])if(E[k+'_'+m]!=null)u.set(k+'_'+m,E[k+'_'+m]);if(E.q)u.set('q',E.q);if(E.orden)u.set('orden',E.orden);if(E.guardados)u.set('guardados','1');if(E.pagina>1)u.set('pagina',E.pagina);
  const s=u.toString().replace(/%2C/g,','),h=location.pathname+(s?'?'+s:'');if(h!==location.pathname+location.search)history[empuja?'pushState':'replaceState'](null,'',h)};
 /* busqueda con las palabras que usa la gente */
 const NO=new Set(['en','de','del','con','y','la','el','los','un','una','para','auto','autos','carro','carros','coche','seminuevo','seminuevos','usado','usada','por']),SI={camioneta:['suv','pickup'],camionetas:['suv','pickup'],troca:['pickup'],trocas:['pickup'],automatico:['automatica'],estandar:['manual'],victoria:['victoria'],electrica:['electrico'],hibrida:['hibrido'],ags:['aguascalientes']};
 const pal=t=>sin(t).split(/[^a-z0-9-]+/).filter(x=>x&&!NO.has(x)).map(x=>SI[x]||[x]);
 const cumple=(e,sal)=>{const x=e.dataset;for(const k of MUL)if(k!==sal&&E[k].length&&!E[k].includes(x[k]))return false;for(const k of RAN)if(k!==sal){if(E[k+'_min']!=null&&+x[k]<E[k+'_min'])return false;if(E[k+'_max']!=null&&+x[k]>E[k+'_max'])return false}if(E.guardados&&!G.includes(x.id))return false;return P.every(o=>o.some(w=>MA.has(w)?sin(x.marca)===w:x.q.includes(w)))},MA=new Set(au.map(e=>sin(e.dataset.marca)));
 let G=[],P=[];
 const xs='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg>',flecha='<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 4.5 13.5 10 8 15.5"/></svg>';
 const f=(k,v)=>k==='precio'?'$'+mil(v):k==='km'?mil(v)+' km':v;
 const pon=(r,k)=>{const a=E[k+'_min']??r.lo,b=E[k+'_max']??r.hi;r.a.value=a;r.b.value=b;if(d.activeElement!==r.A)r.A.value=E[k+'_min']==null?'':k==='anio'?a:mil(a);if(d.activeElement!==r.B)r.B.value=E[k+'_max']==null?'':k==='anio'?b:mil(b);traza(r)};
 const traza=r=>{const t=r.hi-r.lo,a=(r.a.value-r.lo)/t,b=(r.b.value-r.lo)/t,n=r.h.length;r.s.style.setProperty('--a',a);r.s.style.setProperty('--b',b);r.h.forEach((x,i)=>x.classList.toggle('en',(i+1)/n>a+.001&&i/n<b-.001||a===b&&Math.abs(i/n-a)<1/n));r.a.style.zIndex=a>.9?2:1};
 function pinta(){G=window.GUARDADOS?GUARDADOS():[];P=pal(E.q);
  let r=base.filter(([e])=>cumple(e));const o=E.orden.replace('-',''),s=E.orden[0]==='-'?-1:1;r.sort(o?(a,b)=>s*(a[0].dataset[o]-b[0].dataset[o])||a[1]-b[1]:(a,b)=>a[1]-b[1]);r=r.map(x=>x[0]);
  const T=r.length,fila=r.slice(),ds=fija?$$('.au-x',ul):[];if(!fija&&promo&&T>2)fila.splice(2,0,promo);
  /* agencia: las dos tarjetas de ayuda completan la ultima fila */ if(fija&&T){const c=getComputedStyle(ul).gridTemplateColumns.split(' ').length||1,f=(c-T%c)%c,s=c===1?[1,1]:f===0?[c>>1,c-(c>>1)]:f===1?[1,0]:[f>>1,f-(f>>1)];ds.forEach((x,i)=>{x.style.gridColumn='span '+(s[i]||1);if(s[i])fila.push(x)})}
  const pg=Math.ceil(fila.length/POR)||1;E.pagina=Math.min(E.pagina,pg);const ver=fila.slice((E.pagina-1)*POR,E.pagina*POR),en=new Set(ver);
  au.forEach(e=>e.hidden=!en.has(e));(fija?ds:[promo]).forEach(x=>x&&(x.hidden=!en.has(x)));const act=d.activeElement;if([...ul.children].filter(e=>en.has(e)).some((e,i)=>e!==ver[i]))ul.append(...ver);if(act&&act!==d.activeElement&&ul.contains(act))act.focus({preventScroll:true});
  $$('[data-total]').forEach(e=>e.textContent=T);$$('[data-pal]').forEach(e=>e.textContent=T===1?'auto':'autos');ul.hidden=!T;$('#nada').hidden=!!T;
  /* controles */ for(const i of $$('input[type=checkbox]',fo)){i.checked=E[i.name].includes(i.value);const n=base.filter(([e])=>e.dataset[i.name]===i.value&&cumple(e,i.name)).length,l=i.closest('label');$('[data-n]',l).textContent=n;l.classList.toggle('cero',!n&&!i.checked)}
  for(const k of RAN)pon(ra[k],k);$$('input',so).forEach(i=>i.checked=i.value===E.orden);const sel=$('input:checked',so);$('[data-orden]').textContent=sel?sel.nextElementSibling.textContent:'Más relevantes';
  $$('.chi button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f==='guardados'?E.guardados:E[b.dataset.f].includes(b.dataset.v)));$$('.mo [data-modelo]').forEach(a=>E.modelo.includes(a.dataset.modelo)?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
  if(d.activeElement!==q)q.value=E.q;q.form.classList.toggle('lleno',!!q.value);
  /* etiquetas */ const t=[];for(const k of MUL)for(const v of E[k])t.push([k,v,k==='agencia'?nomAg[v]||v:v]);for(const k of RAN){const a=E[k+'_min'],b=E[k+'_max'];if(a!=null||b!=null)t.push([k,'',a!=null&&b!=null?`${f(k,a)} a ${f(k,b)}`:a!=null?`Desde ${f(k,a)}`:`Hasta ${f(k,b)}`])}if(E.q)t.push(['q','',`“${E.q}”`]);if(E.guardados)t.push(['guardados','','Guardados']);
  const tg=$('#tags');tg.hidden=!t.length;tg.replaceChildren(...t.map(([k,v,x])=>{const l=d.createElement('li'),b=d.createElement('button');b.type='button';b.dataset.quita=k;b.dataset.v=v;b.textContent=x;b.insertAdjacentHTML('beforeend',xs);b.setAttribute('aria-label','Quitar '+x);l.append(b);return l}));if(t.length>1){const l=d.createElement('li');l.innerHTML='<button type="button" class="li" data-limpia>Quitar todos</button>';tg.append(l)}
  $$('.g',fo).forEach(g=>{const k=g.dataset.g,n=RAN.includes(k)?+(E[k+'_min']!=null||E[k+'_max']!=null):E[k].length,m=$('em',g);m.hidden=!n;m.textContent=n});const m=$('#pil em');m.hidden=!t.length;m.textContent=t.length;
  /* paginas */ const nv=$('#paginas');nv.hidden=pg<2;nv.innerHTML=pg<2?'':Array.from({length:pg},(_,i)=>`<button type="button" data-pag="${i+1}" aria-label="Página ${i+1}"${i+1===E.pagina?' aria-current="page"':''}>${i+1}</button>`).join('')+(E.pagina<pg?`<button type="button" data-pag="${E.pagina+1}" aria-label="Página siguiente">${flecha}</button>`:'')}
 const va=(emp=true)=>{E.pagina=1;escribe(emp);pinta()};
 const alterna=(k,v)=>{const a=E[k],i=a.indexOf(v);i<0?a.push(v):a.splice(i,1);va()};
 const arriba=()=>{const y=cat.getBoundingClientRect().top+scrollY-24;if(scrollY>y)scrollTo({top:y,behavior:quieto?'auto':'smooth'})};
 fo.addEventListener('submit',e=>e.preventDefault());so.addEventListener('submit',e=>e.preventDefault());
 fo.addEventListener('change',e=>{const i=e.target;if(i.type==='checkbox'){const a=E[i.name].filter(v=>v!==i.value);if(i.checked)a.push(i.value);E[i.name]=a;va();if(!hoja.open)arriba();return}
  const r=i.closest('.ra');if(!r)return;const k=r.dataset.k,o=ra[k];let a,b;if(i.type==='range'){a=+o.a.value;b=+o.b.value}else{const n=x=>{const v=parseInt(x.value.replace(/\D/g,''),10);return isNaN(v)?null:v};a=n(o.A)??o.lo;b=n(o.B)??o.hi;if(a>b)[a,b]=[b,a]}
  E[k+'_min']=a<=o.lo?null:a;E[k+'_max']=b>=o.hi?null:b;if(i.type!=='range')i.blur();va()});
 fo.addEventListener('input',e=>{if(e.target.type!=='range')return;const o=ra[e.target.closest('.ra').dataset.k],k=e.target.closest('.ra').dataset.k;if(+o.a.value>+o.b.value)e.target===o.a?o.a.value=o.b.value:o.b.value=o.a.value;o.A.value=k==='anio'?o.a.value:mil(o.a.value);o.B.value=k==='anio'?o.b.value:mil(o.b.value);traza(o)});
 fo.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset.e){e.preventDefault();e.target.dispatchEvent(new Event('change',{bubbles:true}))}});
 so.addEventListener('change',e=>{E.orden=e.target.value;va();if(hoja.open)setTimeout(cierra,160)});
 /* con el teclado se recorre sin cerrar; con el puntero se cierra al elegir */
 so.addEventListener('click',e=>{if(e.detail&&e.target.closest('label')&&!hoja.open)setTimeout(()=>ord(false),160)});
 d.addEventListener('click',e=>{const t=e.target;let b;if(b=t.closest('.chi button')){if(b.dataset.f==='guardados'){E.guardados=!E.guardados;va()}else alterna(b.dataset.f,b.dataset.v)}
  else if(b=t.closest('.mo [data-modelo]')){e.preventDefault();alterna('modelo',b.dataset.modelo);if(E.modelo.length){const y=cat.getBoundingClientRect().top+scrollY-24;scrollTo({top:y,behavior:quieto?'auto':'smooth'})}}
  else if(b=t.closest('[data-quita]')){const k=b.dataset.quita,i=$$('#tags button').indexOf(b);if(MUL.includes(k))E[k]=E[k].filter(v=>v!==b.dataset.v);else if(RAN.includes(k))E[k+'_min']=E[k+'_max']=null;else if(k==='q'){E.q='';q.value=''}else E.guardados=false;va();const r=$$('#tags button');(r[Math.min(i,r.length-1)]||$('.chi button')).focus({preventScroll:true})}
  else if(t.closest('[data-limpia]')){const o=E.orden;E={orden:o,q:'',pagina:1,guardados:false};MUL.forEach(k=>E[k]=[]);RAN.forEach(k=>E[k+'_min']=E[k+'_max']=null);q.value='';va()}
  else if(b=t.closest('[data-pag]')){E.pagina=+b.dataset.pag;escribe();pinta();scrollTo({top:cat.getBoundingClientRect().top+scrollY-24,behavior:quieto?'auto':'smooth'});const a=$('#lista .au:not([hidden]) .au-t');a&&a.focus({preventScroll:true})}
  else if(b=t.closest('[data-abre]'))abre(b.dataset.abre,b);else if(t.closest('[data-hoja-x]'))cierra();
  if(!t.closest('.or'))ord(false)});
 d.addEventListener('guardados',()=>{if(E.guardados)pinta()});
 /* buscador */ let esp;q.placeholder=' ';q.addEventListener('input',()=>{q.form.classList.toggle('lleno',!!q.value);clearTimeout(esp);esp=setTimeout(()=>{E.q=q.value.trim();va(false)},180)});$('#busca').addEventListener('submit',e=>{e.preventDefault();clearTimeout(esp);E.q=q.value.trim();va();q.blur();arriba();const y=cat.getBoundingClientRect().top;if(y>innerHeight*.5)scrollTo({top:y+scrollY-(chico.matches?72:24),behavior:quieto?'auto':'smooth'})});
 const g=$('.bu-g'),dichos=['Busca por marca o modelo'];for(const e of au){const t=e.dataset;if(dichos.length<5&&!dichos.some(x=>x.includes(t.modelo)))dichos.push(dichos.length%2?`${t.modelo} ${t.transmision.toLowerCase()}`:`${t.tipo} ${t.marca} ${t.anio}`)}let gi=0;if(!quieto)setInterval(()=>{if(q.value||d.hidden)return;gi=(gi+1)%dichos.length;const v=$('.va',g),n=d.createElement('i');n.textContent=dichos[gi];g.append(n);n.offsetWidth;v.className='fue';n.className='va';setTimeout(()=>v.remove(),420)},3000);
 /* ordenar */ const orw=$('.or'),orb=$('#orden-b'),ord=(s,foco)=>{if(orw.classList.contains('ab')===s)return;orw.classList.toggle('ab',s);orb.setAttribute('aria-expanded',s);if(s)setTimeout(()=>$('input:checked',so).focus({preventScroll:true}),30);else if(foco||so.contains(d.activeElement))orb.focus({preventScroll:true})};
 orb.addEventListener('click',e=>{e.stopPropagation();ord(!orw.classList.contains('ab'),true)});orw.addEventListener('keydown',e=>{if((e.key==='Escape'||e.key==='Enter')&&orw.classList.contains('ab')&&e.target!==orb){e.preventDefault();ord(false,true)}});orw.addEventListener('focusout',e=>{if(e.relatedTarget&&!orw.contains(e.relatedTarget))ord(false)});
 /* secciones de filtro: acordeon en escritorio, pestanas en telefono */
 const gs=$$('.g',fo),modo=()=>{const h=hoja.open;gs.forEach(x=>$('.g-b',x).setAttribute('aria-expanded',x.classList.contains(h?'tab':'ab')))};fo.addEventListener('click',e=>{const b=e.target.closest('.g-b');if(!b)return;const x=b.closest('.g');if(hoja.open)gs.forEach(y=>y.classList.toggle('tab',y===x));else x.classList.toggle('ab');modo()});gs[0].classList.add('tab');gs.slice(0,1).forEach(x=>x.classList.add('ab'));
 /* hoja del telefono */ const hoja=d.createElement('dialog');hoja.className='hoja';cat.after(hoja);let casa,quien;
 function abre(k,b){const n=$('#'+k);casa=n.parentNode;quien=b;hoja.setAttribute('aria-label',k==='filtros'?'Filtros':'Ordenar');hoja.append(n);hoja.showModal();html.classList.add('quieto');modo();requestAnimationFrame(()=>requestAnimationFrame(()=>hoja.classList.add('si')));$('.fi-x',hoja).focus()}
 const guarda=()=>{const n=hoja.firstElementChild;if(n)casa.append(n);if(hoja.open)hoja.close();html.classList.remove('quieto');modo();if(quien)quien.focus({preventScroll:true});quien=null};
 function cierra(){if(!hoja.open)return;hoja.classList.remove('si');quieto?guarda():setTimeout(guarda,300);if(chico.matches)arriba()}
 hoja.addEventListener('cancel',e=>{e.preventDefault();cierra()});hoja.addEventListener('click',e=>{if(e.target===hoja)cierra()});chico.addEventListener('change',()=>{if(hoja.open){hoja.classList.remove('si');guarda()}});
 /* barra de busqueda y pildora */ const bus=$('#bus'),pil=$('#pil'),fin=$('.fin');const mide=()=>{const y=bus.getBoundingClientRect().top;bus.classList.toggle('pega',chico.matches&&y<1);const c=cat.getBoundingClientRect();pil.classList.toggle('si',chico.matches&&c.top<innerHeight*.35&&c.bottom>innerHeight*.6)};addEventListener('scroll',()=>requestAnimationFrame(mide),{passive:true});addEventListener('resize',mide);
 if(fija)new ResizeObserver(()=>{const c=getComputedStyle(ul).gridTemplateColumns;if(!ul.hidden&&c.split(' ').length!==ul._c){ul._c=c.split(' ').length;pinta()}}).observe(ul);
 addEventListener('popstate',()=>{lee();q.value=E.q;pinta()});lee();pinta();mide();modo();
}

function ficha(){
 const pc=$('#pc'),pp=$('.pc-p',pc),n=ga.children.length,th=$$('.ga-t button');let i=0;
 const ir=(t,j,s=true)=>t.scrollTo({left:((j+n)%n)*t.clientWidth,behavior:s&&!quieto&&Math.abs(j-Math.round(t.scrollLeft/t.clientWidth))<2&&j>=0&&j<n?'smooth':'auto'});
 const marca=(t,r)=>{const j=Math.round(t.scrollLeft/t.clientWidth);$('[data-foto]',r).textContent=j+1;return j};
 const pon=j=>{i=j;th.forEach((b,k)=>k===j?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));$$('.ga-i',ga).forEach((b,k)=>b.tabIndex=k===j?0:-1);const l=th[j]&&th[j].parentNode;if(l){const u=l.parentNode;if(l.offsetLeft-u.offsetLeft<u.scrollLeft||l.offsetLeft-u.offsetLeft+l.offsetWidth>u.scrollLeft+u.clientWidth)u.scrollTo({left:l.offsetLeft-u.offsetLeft-u.clientWidth/2+l.offsetWidth/2,behavior:'smooth'})}};
 try{const [k,j]=(sessionStorage.getItem('elfer-foto')||'').split('|');if(k===$('.fic').dataset.id&&+j)ir(ga,+j,false);sessionStorage.removeItem('elfer-foto')}catch(_){}
 ga.addEventListener('scroll',()=>pon(marca(ga,$('.ga'))),{passive:true});pp.addEventListener('scroll',()=>{if(pc.open)i=marca(pp,pc)},{passive:true});pon(marca(ga,$('.ga')));
 th.forEach((b,j)=>b.addEventListener('click',()=>ir(ga,j)));
 $$('.ga .ga-f').forEach(b=>b.addEventListener('click',()=>ir(ga,Math.round(ga.scrollLeft/ga.clientWidth)+(b.classList.contains('z')?1:-1))));$$('.ga-f',pc).forEach(b=>b.addEventListener('click',()=>ir(pp,Math.round(pp.scrollLeft/pp.clientWidth)+(b.classList.contains('z')?1:-1))));
 const tec=t=>e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();ir(t,Math.round(t.scrollLeft/t.clientWidth)+(e.key==='ArrowRight'?1:-1))}};$('.ga').addEventListener('keydown',tec(ga));pc.addEventListener('keydown',tec(pp));
 $$('.ga-i',ga).forEach((b,j)=>b.addEventListener('click',()=>{pc.showModal();html.classList.add('quieto');ir(pp,j,false);marca(pp,pc);$('.pc-x').focus()}));$('.pc-x').addEventListener('click',()=>pc.close());pc.addEventListener('close',()=>{html.classList.remove('quieto');ir(ga,i,false);$$('.ga-i',ga)[i].focus({preventScroll:true})});
 /* enganche: solo enganche y resto */ const r=$('#en-r'),pr=+$('.en').dataset.precio;r.addEventListener('input',()=>{const e=Math.round(pr*r.value/100);$('#en-x').textContent=r.value+'%';$('#en-a').textContent='$'+mil(e);$('#en-b').textContent='$'+mil(pr-e);r.style.setProperty('--p',(r.value-10)/80*100+'%')});r.dispatchEvent(new Event('input'));
 /* barra fija */ const bf=$('#bf'),cb=$('#co-b'),fin=$('.fin'),mide=()=>{const s=cb.getBoundingClientRect().bottom<0&&fin.getBoundingClientRect().top>innerHeight*.35;bf.classList.toggle('si',s);bf.inert=!s};addEventListener('scroll',()=>requestAnimationFrame(mide),{passive:true});addEventListener('resize',()=>{ir(ga,i,false);mide()});mide();
}
})();
