/* seminuevos: filtros en la dirección, comparación de hasta tres autos, fotos y enganche */
(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const cu=document.body,base=cu.dataset.base,INV=window.INV||[],POR=Object.fromEntries(INV.map(u=>[u.id,u])),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,tel=matchMedia('(max-width:899px)');
const mil=n=>Math.round(n).toLocaleString('en-US'),h=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const baja=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),slug=s=>baja(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const X='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>',FL='<i aria-hidden="true"></i>';
const autos=n=>n+(n===1?' auto':' autos');
const lee=k=>{try{return (JSON.parse(localStorage.getItem(k))||[]).filter(x=>POR[x])}catch{return []}},pon=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
/* ---- fotos que se deslizan ---- */
function carril(c){const tr=$('.tr',c),n=tr.children.length;if(n<2)return;const paso=()=>tr.children[1].offsetLeft-tr.children[0].offsetLeft||tr.clientWidth,pv=()=>Math.max(1,Math.round(tr.clientWidth/paso()));const iz=$('.fz.iz',c),de=$('.fz.de',c),p=$$('.pts i',c);let i=-1;
 const va=(k,ya)=>tr.scrollTo({left:k*paso(),behavior:ya||quieto?'instant':'smooth'});
 const ve=()=>{const k=Math.round(tr.scrollLeft/(paso()||1));if(k===i)return;i=k;p.forEach((x,j)=>x.classList.toggle('on',j===k));if(iz){iz.disabled=k<=0;de.disabled=k>=n-pv()}c.dispatchEvent(new CustomEvent('foto',{detail:k}))};
 tr.addEventListener('scroll',()=>requestAnimationFrame(ve),{passive:true});
 iz&&iz.addEventListener('click',e=>{e.preventDefault();va(Math.max(0,i-1))});de&&de.addEventListener('click',e=>{e.preventDefault();va(Math.min(n-1,i+1))});
 c.pv=pv;ve();c.va=va;c.cual=()=>i;
 /* tarjeta con foto de estudio: al pasar el cursor muestra la foto real */
 if('est' in c.dataset){let toco=false;c.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse'||i)return;toco=false;$$('img',tr)[1].loading='eager';c.classList.add('real');va(1,true)});[iz,de].forEach(b=>b&&b.addEventListener('click',()=>toco=true));c.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!toco){c.classList.remove('real');va(0,true)}})}}
$$('.au .ft').forEach(carril);
/* ---- guardados ---- */
let gu=lee('elfer-guardados');
const pintaG=()=>{$$('[data-guarda]').forEach(b=>b.setAttribute('aria-pressed',gu.includes(b.dataset.guarda)));$$('[data-ng]').forEach(s=>s.textContent=gu.length?`(${gu.length})`:'')};
/* ---- comparar ---- */
let co=lee('elfer-comparar').slice(0,3),char,cmp,vuelve;
const foto=u=>`<img src="${base}${u.f}" alt="${h(u.n)} ${u.a}" loading="lazy">`;
function pintaC(){$$('[data-comp]').forEach(i=>{const on=co.includes(i.dataset.comp);i.checked=on;i.disabled=!on&&co.length>2;i.nextElementSibling.textContent=i.disabled?'Ya elegiste tres':i.closest('.gr')?'Comparar con otros autos':'Comparar'});
 if(!cu.classList.contains('tda'))return;if(!char){if(!co.length)return;char=document.createElement('div');char.className='char';char.setAttribute('role','region');char.setAttribute('aria-label','Autos para comparar');cu.append(char);char.offsetWidth}
 if(co.length)char.innerHTML=[0,1,2].map(i=>{const u=POR[co[i]];return `<div class="hu">${u?foto(u)+`<button type="button" data-quita="${u.id}" aria-label="Quitar ${h(u.n)} de la comparación">${X}</button>`:i+1}</div>`}).join('')+`<button type="button" class="btn ne" data-abre-c${co.length<2?' disabled':''}>${co.length<2?'Elige otro':`Comparar ${co.length}`}${FL}</button>`;
 char.classList.toggle('on',co.length>0)}
function cambiaC(id,on){co=co.filter(x=>x!==id);if(on&&co.length<3)co.push(id);pon('elfer-comparar',co);pintaC();if(cmp&&cmp.open)co.length>1?tabla():cierraC()}
function tabla(){const us=co.map(x=>POR[x]),dif=cmp.classList.contains('dif');
 const F=[['Año',u=>u.a],['Kilometraje',u=>mil(u.km)+' km'],['Versión',u=>u.v],['Transmisión',u=>u.t],['Combustible',u=>u.c],['Carrocería',u=>u.car],['Color',u=>u.col||'Pregunta'],['Ciudad',u=>u.ciu],['Agencia',u=>u.agn],['Enganche desde 10%',u=>'$'+mil(u.p*.1)]];
 const mp=[...us].sort((a,b)=>a.p-b.p),mk=[...us].sort((a,b)=>a.km-b.km),dp=mp.at(-1).p-mp[0].p,dk=mk.at(-1).km-mk[0].km,nm=u=>us.filter(x=>x.n===u.n).length>1?`${u.n} ${u.a}`:u.n;
 const fr=[dp?`${h(nm(mp[0]))} cuesta $${mil(dp)} menos que ${h(nm(mp.at(-1)))}.`:'Cuestan lo mismo.',dk?`<span>${h(nm(mk[0]))} tiene ${mil(dk)} km menos que ${h(nm(mk.at(-1)))}.</span>`:''].join(' ');
 cmp.style.setProperty('--nc',us.length);
 cmp.innerHTML=`<div class="cs"><h2 id="cmp-t">Comparar</h2><label><input type="checkbox" data-dif${dif?' checked':''}><span class="sl"></span>Sólo diferencias</label><button type="button" class="x" data-cc aria-label="Cerrar comparación">${X}</button></div>
<p class="t res-c">${fr}</p><table><colgroup><col>${us.map(()=>'<col>').join('')}</colgroup><thead><tr><td></td>${us.map(u=>`<th scope="col"><a href="${base}seminuevos-garantizados/${u.id}/"><figure>${foto(u)}</figure><h3>${h(u.n)}</h3></a><p>$${mil(u.p)}</p><button type="button" class="enl" data-quita="${u.id}" aria-label="Quitar ${h(u.n)}">Quitar</button></th>`).join('')}</tr></thead><tbody>${F.map(([t,f])=>{const v=us.map(f),ig=new Set(v.map(String)).size===1;return `<tr${ig?' class="ig"':''}><th scope="row">${t}</th>${us.map((u,i)=>{const mejor=(t==='Kilometraje'&&dk&&u===mk[0])||(t==='Enganche desde 10%'&&dp&&u===mp[0]);return `<td>${mejor?`<b>${h(v[i])}</b>`:h(v[i])}</td>`}).join('')}</tr>`}).join('')}<tr><th scope="row">Visita</th>${us.map(u=>`<td><a class="btn ne" href="${base}contacto/" data-cita="seminuevos" data-auto="${h((u.n+' '+u.v).trim())} ${u.a}, ${mil(u.km)} km" data-agencia="${u.ag}">Quiero verlo${FL}</a></td>`).join('')}</tr></tbody></table><p class="avi" style="padding:0 var(--gut) 64px">Inventario y precios de ejemplo. Confirma disponibilidad con la agencia.</p>`}
function abreC(){if(co.length<2)return;if(!cmp){cmp=document.createElement('dialog');cmp.className='cmp';cmp.setAttribute('aria-labelledby','cmp-t');cu.append(cmp);cmp.addEventListener('close',()=>{document.documentElement.classList.remove('fijo');vuelve&&vuelve.isConnected&&vuelve.focus({preventScroll:true})});cmp.addEventListener('change',e=>{if(e.target.matches('[data-dif]'))cmp.classList.toggle('dif',e.target.checked)})}
 vuelve=document.activeElement;tabla();cmp.showModal();document.documentElement.classList.add('fijo');$('[data-cc]',cmp).focus()}
const cierraC=()=>cmp&&cmp.open&&cmp.close();
document.addEventListener('change',e=>{const c=e.target.closest('[data-comp]');if(c)cambiaC(c.dataset.comp,c.checked)});
document.addEventListener('click',e=>{const t=e.target,g=t.closest('[data-guarda]'),q=t.closest('[data-quita]');
 if(g){const id=g.dataset.guarda;gu=gu.includes(id)?gu.filter(x=>x!==id):[...gu,id];pon('elfer-guardados',gu);pintaG();window.dispatchEvent(new Event('guardados'))}
 if(q)cambiaC(q.dataset.quita,false);if(t.closest('[data-abre-c]'))abreC();if(t.closest('[data-cc]'))cierraC()});
/* la cita se abre sobre la página, no debajo de una ventana */
addEventListener('click',e=>{if(e.target.closest('[data-cita]'))$$('dialog[open]').forEach(x=>x.close())},true);
addEventListener('storage',()=>{gu=lee('elfer-guardados');co=lee('elfer-comparar').slice(0,3);pintaG();pintaC()});
pintaG();pintaC();

/* ================= catálogo ================= */
const cat=$('#autos');
if(cat){const fija=cat.dataset.fija,rej=$('[data-rej]'),LI=$$('li[data-id]',rej),ins=$('.ins',rej),rell=$('.rell',rej),barra=cat.classList.contains('barra'),fil=$('#filtros'),nada=()=>document.createElement('div'),q=$('#q')||document.createElement('input'),bus=$('.bus')||nada(),bx=$('[data-bx]')||nada();
 const U=LI.map(l=>POR[l.dataset.id]),nodo=Object.fromEntries(LI.map(l=>[l.dataset.id,l]));
 U.forEach(u=>u.q=baja([u.n,u.v,u.a,u.car,u.c,u.t,u.col,u.ciu,u.agn].join(' ')));
 const MUL=['agencia','marca','modelo','tipo','trans','comb'],RAN=['anio','km','precio'],val={agencia:u=>u.ag,marca:u=>u.ma,modelo:u=>u.mo,tipo:u=>slug(u.car),trans:u=>slug(u.t),comb:u=>slug(u.c),anio:u=>u.a,km:u=>u.km,precio:u=>u.p};
 const R={};$$('[data-r]').forEach(r=>R[r.dataset.r]={el:r,a:+r.dataset.a,b:+r.dataset.b,paso:+r.dataset.paso,pre:r.dataset.pre,suf:r.dataset.suf,n:$$('.dh input',r),s:$$('.ds input',r),i:$$('.hi i',r)});
 const txt={};$$('.ca input,.ti input',fil).forEach(i=>txt[i.name+':'+i.value]=i.nextElementSibling.textContent.trim());
 if(barra)$$('.amo [data-chip]').forEach(c=>txt[c.dataset.chip]=$('b',c).textContent.trim());
 let E;const nuevo=()=>({q:'',orden:'',pagina:1,guardados:false,...Object.fromEntries(MUL.map(k=>[k,[]])),...Object.fromEntries(RAN.map(k=>[k,null]))});
 const fR=(k,v)=>k==='anio'?String(v):R[k].pre+mil(v)+R[k].suf;
 function deURL(){const p=new URLSearchParams(location.search);E=nuevo();E.q=(p.get('q')||'').slice(0,60);
  MUL.forEach(k=>E[k]=(p.get(k)||'').split(',').filter(v=>txt[k+':'+v]));
  RAN.forEach(k=>{const m=(p.get(k)||'').match(/^(\d+)-(\d+)$/);if(m&&R[k]){const a=Math.max(R[k].a,Math.min(+m[1],+m[2])),b=Math.min(R[k].b,Math.max(+m[1],+m[2]));if(a<=b&&(a>R[k].a||b<R[k].b))E[k]=[a,b]}});
  const o=p.get('orden')||'';E.orden=$$('[name=orden]').some(i=>i.value===o)?o:'';E.pagina=Math.max(1,parseInt(p.get('pagina'))||1);E.guardados=p.get('guardados')==='1'}
 function aURL(modo){const p=new URLSearchParams();if(E.q)p.set('q',E.q);MUL.forEach(k=>E[k].length&&p.set(k,E[k].join(',')));RAN.forEach(k=>E[k]&&p.set(k,E[k].join('-')));if(E.guardados)p.set('guardados','1');if(E.orden)p.set('orden',E.orden);if(E.pagina>1)p.set('pagina',E.pagina);
  const s=p.toString().replace(/%2C/g,','),u=location.pathname+(s?'?'+s:'')+location.hash;if(u!==location.pathname+location.search+location.hash)history[modo==='cambia'?'replaceState':'pushState'](null,'',u)}
 const pasa=(u,sin)=>MUL.every(k=>k===sin||!E[k].length||E[k].includes(String(val[k](u))))&&RAN.every(k=>k===sin||!E[k]||(val[k](u)>=E[k][0]&&val[k](u)<=E[k][1]))&&(!E.q||baja(E.q).split(/\s+/).filter(w=>!['de','en','un','una','la','el'].includes(w)).every(w=>u.q.includes(w)))&&(!E.guardados||gu.includes(u.id));
 const ORD={'precio-menor':(a,b)=>a.p-b.p,'precio-mayor':(a,b)=>b.p-a.p,'km-menor':(a,b)=>a.km-b.km,'anio-mayor':(a,b)=>b.a-a.a||a.km-b.km};
 const tam=()=>innerWidth>=2000?60:23;
 function pinta(){let L=U.filter(u=>pasa(u));if(ORD[E.orden])L=[...L].sort(ORD[E.orden]);const T=tam(),np=Math.max(1,Math.ceil(L.length/T));E.pagina=Math.min(E.pagina,np);const V=L.slice((E.pagina-1)*T,E.pagina*T),ve=new Set(V.map(u=>u.id));
  const foco=document.activeElement;LI.forEach(l=>l.hidden=!ve.has(l.dataset.id));V.forEach(u=>rej.append(nodo[u.id]));LI.forEach(l=>l.hidden&&rej.append(l));
  if(ins){ins.hidden=V.length<5||E.pagina>1;if(!ins.hidden)V[5]?rej.insertBefore(ins,nodo[V[5].id]):rej.append(ins)}
  if(rell){rej.append(rell);relleno()}
  if(foco&&rej.contains(foco)&&document.activeElement!==foco)foco.focus({preventScroll:true});
  $('[data-num]').textContent=E.guardados&&!gu.length?'Aún no guardas autos':autos(L.length);$$('[data-ver]').forEach(x=>x.textContent=L.length?'Ver '+autos(L.length):'Sin resultados');
  $('[data-vac]').hidden=!!L.length;rej.hidden=!L.length;
  /* controles */
  $$('.ca input,.ti input',fil).forEach(i=>{i.checked=E[i.name].includes(i.value);const em=i.parentElement.querySelector('em');if(em)em.textContent=U.filter(u=>String(val[i.name](u))===i.value&&pasa(u,i.name)).length});
  RAN.forEach(k=>{const r=R[k];if(!r)return;const [a,b]=E[k]||[r.a,r.b],x0=(a-r.a)/(r.b-r.a),x1=(b-r.a)/(r.b-r.a);[a,b].forEach((v,j)=>{r.s[j].value=v;r.s[j].setAttribute('aria-valuetext',fR(k,v));if(document.activeElement!==r.n[j])r.n[j].value=fR(k,v)});r.s[0].style.zIndex=x0>.9?3:1;r.el.style.setProperty('--x0',x0);r.el.style.setProperty('--x1',x1);r.i.forEach((i,j)=>{const m=(j+.5)/r.i.length;i.classList.toggle('on',m>=x0&&m<=x1)})});
  $$('[name=orden]').forEach(i=>{i.checked=i.value===E.orden;if(i.checked)$('[data-orden]').textContent=i.nextElementSibling.textContent});
  $$('[data-chip]').forEach(c=>{const [k,v]=c.dataset.chip.split(':');c.setAttribute('aria-pressed',E[k].includes(v))});
  if(document.activeElement!==q)q.value=E.q;bus.classList.toggle('lleno',!!q.value);bx.hidden=!q.value;
  $('[data-guardados]').setAttribute('aria-pressed',E.guardados);
  /* etiquetas activas */
  const A=[];if(E.q)A.push(['q','',`“${E.q}”`]);MUL.forEach(k=>E[k].forEach(v=>A.push([k,v,txt[k+':'+v]])));RAN.forEach(k=>E[k]&&A.push([k,'',k==='anio'&&E[k][0]===E[k][1]?String(E[k][0]):fR(k,E[k][0]).replace(' km','')+' a '+fR(k,E[k][1])]));if(E.guardados)A.push(['guardados','','Guardados']);
  $('[data-act]').innerHTML=A.map(([k,v,t])=>`<li><button type="button" data-fuera="${k}:${h(v)}" aria-label="Quitar filtro ${h(t)}">${h(t)}${X}</button></li>`).join('')+(A.length>1?'<li><button type="button" class="lim" data-limpia>Limpiar todo</button></li>':'');
  $('.fs [data-limpia]').hidden=!A.length;$$('[data-nf]').forEach(s=>s.textContent=A.length?`(${A.length})`:'');
  $$('[data-f]',fil).forEach(s=>{const k=s.dataset.f,b=$('.fh',s);let i=$('i',b);const on=MUL.includes(k)?E[k].length:E[k];if(on&&!i)b.insertAdjacentHTML('beforeend','<i aria-hidden="true"></i>');if(!on&&i)i.remove()});
  const sk=$('[data-selk]');if(sk&&!barra)sk.hidden=!E.marca.includes('volvo')&&!E.agencia.includes('volvo-laguna');
  $('[data-pag]').innerHTML=np<2?'':Array.from({length:np},(_,i)=>`<button type="button" data-p="${i+1}"${i+1===E.pagina?' aria-current="page"':''} aria-label="Página ${i+1}">${i+1}</button>`).join('')}
 /* las tarjetas de ayuda llenan lo que sobra de la última fila */
 function relleno(){if(!rell)return;const c=getComputedStyle(rej).gridTemplateColumns.split(' ').length,n=LI.filter(l=>!l.hidden).length,r=(c-n%c)%c;rell.style.gridColumn=r?'span '+r:'1/-1';rell.dataset.s=r||(c>1?'todo':1)}
 if(rell){let an2=0;new ResizeObserver(()=>{if(rej.clientWidth!==an2){an2=rej.clientWidth;relleno()}}).observe(rej)}
 const aplica=(modo,pg)=>{if(!pg)E.pagina=1;aURL(modo);pinta()};
 const arriba=()=>{if(barra)return;const y=$('.hr').getBoundingClientRect().top+scrollY-88;if(scrollY>y)scrollTo({top:y,behavior:quieto?'auto':'smooth'})};
 const alterna=(k,v)=>{E[k]=E[k].includes(v)?E[k].filter(x=>x!==v):[...E[k],v]};
 fil.addEventListener('change',e=>{const i=e.target;if(MUL.includes(i.name)){alterna(i.name,i.value);aplica();arriba()}
  const r=i.closest('[data-r]');if(r){const k=r.dataset.r,c=R[k];let [a,b]=E[k]||[c.a,c.b];if(i.type==='text'){const n=parseInt(i.value.replace(/\D/g,''))||0;let v=n?Math.min(c.b,Math.max(c.a,n)):(+i.dataset.l?c.b:c.a);+i.dataset.l?b=Math.max(a,v):a=Math.min(b,v);E[k]=a>c.a||b<c.b?[a,b]:null;i.value=fR(k,+i.dataset.l?b:a);aplica()}else aplica(mov===k?'cambia':undefined);mov='';arriba()}});
 /* al arrastrar se mueve la lista; una sola entrada en el historial por gesto */
 let mov='';
 fil.addEventListener('input',e=>{const i=e.target;if(i.type!=='range')return;const k=i.closest('[data-r]').dataset.r,c=R[k];let [a,b]=E[k]||[c.a,c.b];+i.dataset.l?b=Math.max(a,+i.value):a=Math.min(b,+i.value);E[k]=a>c.a||b<c.b?[a,b]:null;aplica(mov===k?'cambia':undefined);mov=k});
 fil.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.type==='text')e.target.blur()});
 /* acordeón en escritorio, pestañas en teléfono */
 const abreF=(s,on)=>{$('.fh',s).setAttribute('aria-expanded',on);$('.fp',s).classList.toggle('on',on)};
 const S=$$('[data-f]',fil);S.forEach(s=>$('.fh',s).addEventListener('click',()=>{if(tel.matches)S.forEach(x=>abreF(x,x===s));else if(barra){const o=$('.fh',s).getAttribute('aria-expanded')!=='true';S.forEach(x=>abreF(x,o&&x===s))}else abreF(s,$('.fh',s).getAttribute('aria-expanded')!=='true')}));
 const modo=()=>{if(tel.matches){S.forEach((s,i)=>abreF(s,i===0));fil.setAttribute('role','dialog');fil.setAttribute('aria-modal','true')}else{S.forEach(s=>abreF(s,false));fil.removeAttribute('role');fil.removeAttribute('aria-modal');hoja(null)}};
 if(barra){const cierra=()=>!tel.matches&&S.forEach(x=>abreF(x,false));document.addEventListener('click',e=>{if(!e.target.closest('#filtros [data-f]'))cierra()});
  fil.addEventListener('keydown',e=>{if(e.key!=='Escape'||tel.matches)return;const s=S.find(x=>$('.fp.on',x));if(s){cierra();$('.fh',s).focus()}});fil.addEventListener('focusout',e=>{if(e.relatedTarget&&!fil.contains(e.relatedTarget))cierra()})}
 /* hojas de teléfono */
 let ab=null,deD=null;const orm=$('#orden'),orb=$('.orb'),velo=$('#velo');
 function hoja(x){if(x){deD=document.activeElement;ab=x;x.classList.add('on');document.documentElement.classList.add('fijo');velo.classList.add('on');velo.style.zIndex=74;setTimeout(()=>{const f=$('button,input:checked',x);f&&f.focus({preventScroll:true})},60)}
  else if(ab){ab.classList.remove('on');ab=null;document.documentElement.classList.remove('fijo');velo.classList.remove('on');velo.style.zIndex='';deD&&deD.focus({preventScroll:true})}}
 $('[data-af]').addEventListener('click',()=>hoja(fil));$('[data-ao]').addEventListener('click',()=>hoja(orm));$$('[data-cf]').forEach(b=>b.addEventListener('click',()=>{hoja(null);arriba()}));velo.addEventListener('click',()=>{if(ab)hoja(null)});
 addEventListener('keydown',e=>{if(e.key==='Escape'){if(ab)hoja(null);else if(orm.classList.contains('on')){menuO(false);orb.focus()}}
  if(e.key==='Tab'&&ab){const f=$$('button,input',ab).filter(x=>x.offsetParent&&!x.disabled&&getComputedStyle(x).visibility!=='hidden');if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===f.at(-1)){e.preventDefault();f[0].focus()}}});
 function menuO(on){orm.classList.toggle('on',on);orb.setAttribute('aria-expanded',on);if(on)setTimeout(()=>$('input:checked',orm).focus({preventScroll:true}),30)}
 orb.addEventListener('click',()=>menuO(!orm.classList.contains('on')));
 let tecla=false;orm.addEventListener('keydown',e=>{tecla=e.key.startsWith('Arrow');if(e.key==='Enter')cierraO()});
 const cierraO=()=>{if(ab===orm)hoja(null);else{menuO(false);orb.focus({preventScroll:true})}};
 orm.addEventListener('change',e=>{E.orden=e.target.value;aplica();if(!tecla)cierraO();tecla=false});
 orm.addEventListener('focusout',e=>{if(!ab&&e.relatedTarget&&!orm.contains(e.relatedTarget)&&e.relatedTarget!==orb)menuO(false)});
 document.addEventListener('click',e=>{const t=e.target;if(!ab&&orm.classList.contains('on')&&!t.closest('.or'))menuO(false);
  const c=t.closest('[data-chip]'),f=t.closest('[data-fuera]'),p=t.closest('[data-p]');
  if(c){e.preventDefault();const [k,v]=c.dataset.chip.split(':');if(c.tagName==='A'){E.modelo=E.modelo.includes(v)?[]:[v];aplica();cat.scrollIntoView({behavior:quieto?'auto':'smooth'})}else{alterna(k,v);aplica()}}
  if(f){const [k,v]=f.dataset.fuera.split(':');if(k==='q'){E.q='';q.value=''}else if(k==='guardados')E.guardados=false;else if(MUL.includes(k))alterna(k,v);else E[k]=null;aplica();const s=$('[data-act] button')||$('[data-guardados]');s.focus({preventScroll:true})}
  if(t.closest('[data-limpia]')){const o=E.orden;E=nuevo();E.orden=o;q.value='';aplica()}
  if(p){E.pagina=+p.dataset.p;aplica(undefined,true);arriba();const n=$(`[data-p="${E.pagina}"]`);n&&n.focus({preventScroll:true})}
  if(t.closest('[data-guardados]')){E.guardados=!E.guardados;aplica()}});
 window.addEventListener('guardados',()=>{if(E.guardados)pinta()});
 /* búsqueda */
 let bt;q.addEventListener('input',()=>{bus.classList.toggle('lleno',!!q.value);bx.hidden=!q.value;clearTimeout(bt);bt=setTimeout(()=>{const ha=!!E.q;E.q=q.value.trim();aplica(ha&&E.q?'cambia':undefined)},180)});
 q.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();clearTimeout(bt);E.q=q.value.trim();aplica('cambia');q.blur();$('.hr').scrollIntoView({behavior:quieto?'auto':'smooth',block:'center'})}});
 bx.addEventListener('click',()=>{q.value='';E.q='';aplica();q.focus()});
 const rot=$('.rot')||nada(),MO=[...new Set(U.map(u=>u.n))],TI=[...new Set(U.map(u=>u.car))],CI=[...new Set(U.map(u=>u.ciu))],FR=[MO[0],`${TI[0]} en ${CI.at(-1)}`,MO[1]||MO[0],TI[1]?`${TI[1]} ${Math.max(...U.map(u=>u.a))}`:CI[0],MO[2]||MO[0]].map(x=>'Busca '+x);
 let ri=0;rot.innerHTML=`<span>${h(FR[0])}</span>`;
 if(!quieto&&$('.rot'))setInterval(()=>{if(q.value||document.hidden||rot.getBoundingClientRect().bottom<0)return;const v=rot.firstElementChild,n=document.createElement('span');n.className='entra';n.textContent=FR[ri=(ri+1)%FR.length];rot.append(n);n.offsetWidth;n.className='';v.className='sale';setTimeout(()=>v.remove(),400)},3000);
 /* la barra flotante aparece sobre la lista y se va con ella */
 const flo=$('.flo');new IntersectionObserver(([x])=>{const on=x.isIntersecting;flo.classList.toggle('baja',!on);cu.classList.toggle('sin-flo',!on)},{rootMargin:'-64px 0px -120px 0px'}).observe($('.rej-a'));
 addEventListener('popstate',()=>{deURL();pinta()});let an=tam();addEventListener('resize',()=>{if(tam()!==an){an=tam();pinta()}});
 deURL();modo();tel.addEventListener('change',modo);pinta();if(/[?&]/.test(location.search)&&!fija&&performance.getEntriesByType('navigation')[0]?.type==='navigate')cat.scrollIntoView()}

/* ================= auto ================= */
const gal=$('.gal');
if(gal){const gm=$('.gm',gal),th=$$('[data-ir]',gal),con=$('[data-con]',gal),n=$$('.tr>li',gm).length;
 gm.addEventListener('foto',e=>{const k=e.detail;const m=gm.pv?gm.pv():1;con.textContent=(m>1?`${k+1} ${m>2?'a':'y'} ${k+m}`:k+1)+` / ${n}`;th.forEach((b,i)=>{b.toggleAttribute('aria-current',i>=k&&i<k+m);if(i===k){const c=b.closest('ul'),x=b.offsetLeft-c.offsetLeft;if(x<c.scrollLeft||x+b.offsetWidth>c.scrollLeft+c.clientWidth)c.scrollTo({left:x-24,behavior:quieto?'auto':'smooth'})}})});
 carril(gm);th.forEach(b=>b.addEventListener('click',()=>gm.va(+b.dataset.ir)));
 let v;const grande=()=>{if(!v){v=document.createElement('dialog');v.className='vis-f'+(gal.classList.contains('chica')?' chica':'');v.setAttribute('aria-label','Fotos');const fl=n>1?$$('.fz',gm).map(x=>x.outerHTML).join(''):'';v.innerHTML=`<span class="con">1 / ${n}</span><button type="button" class="x" aria-label="Cerrar fotos">${X}</button><ul class="tr">${$('.tr',gm).innerHTML.replace(/sizes="[^"]*"/g,'sizes="100vw"').replace(/ loading="lazy"/g,'')}</ul>${fl}`;cu.append(v);
   $('.x',v).addEventListener('click',()=>v.close());v.addEventListener('foto',e=>$('.con',v).textContent=`${e.detail+1} / ${n}`);v.addEventListener('close',()=>{document.documentElement.classList.remove('fijo');gm.va&&gm.va(v.cual?v.cual():0,true);$('[data-amp]').focus({preventScroll:true})});
   v.addEventListener('keydown',e=>{if(!v.va)return;const k=v.cual();if(e.key==='ArrowRight')v.va(Math.min(n-1,k+1));if(e.key==='ArrowLeft')v.va(Math.max(0,k-1))})}
  v.showModal();document.documentElement.classList.add('fijo');if(!v.va)carril(v);const k=gm.cual?gm.cual():0;$('.tr',v).scrollTo({left:k*v.clientWidth,behavior:'instant'});$('.x',v).focus()};
 $('[data-amp]').addEventListener('click',grande);$('.tr',gm).addEventListener('click',grande);
 $('.tr',gm).addEventListener('keydown',e=>e.key==='Enter'&&grande());
 /* barra al salir la caja de compra */
 const fb=$('[data-fijab]'),bt=$('.caj-c .btn'),lim=$('.pie');let paso1=false,fin=false;
 const est=()=>{const on=paso1&&!fin;fb.classList.toggle('on',on);fb.setAttribute('aria-hidden',!on);fb.inert=!on;cu.classList.toggle('con-fija',on)};fb.inert=true;
 new IntersectionObserver(([x])=>{paso1=!x.isIntersecting&&(tel.matches||x.boundingClientRect.top<0);est()}).observe(bt);
 new IntersectionObserver(([x])=>{fin=x.isIntersecting;est()},{rootMargin:tel.matches?'0px 0px -120px 0px':'0px 0px -50% 0px'}).observe(lim);
 /* enganche: sólo cuánto das y cuánto queda */
 const en=$('.eng'),r=$('#en-r');if(r){const P=+en.dataset.p,f=()=>{const x=+r.value,e=Math.round(P*x/100);$('[data-pc]').textContent=x+'%';$('[data-en]').textContent='$'+mil(e);$('[data-re]').textContent='$'+mil(P-e);r.style.setProperty('--x',(x-10)/50);r.setAttribute('aria-valuetext',`${x}%, $${mil(e)}`)};r.addEventListener('input',f);f()}}
/* carrusel de parecidos */
$$('.car').forEach(c=>{const l=$('.ct',c),b=$$('.fr',c),f=()=>{if(b[0]){b[0].disabled=l.scrollLeft<4;b[1].disabled=l.scrollLeft>l.scrollWidth-l.clientWidth-4}};b.forEach(x=>x.addEventListener('click',()=>l.scrollBy({left:+x.dataset.c*Math.max(344,Math.floor(l.clientWidth/344)*344),behavior:quieto?'auto':'smooth'})));l.addEventListener('scroll',()=>requestAnimationFrame(f),{passive:true});addEventListener('resize',f);f()});
})();
