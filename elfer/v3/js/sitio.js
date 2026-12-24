(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,base=document.body.dataset.base,E=window.ELFER,raiz=document.documentElement;
/* encabezado */
const cab=$('#cab'),velo=$('#velo'),velo2=$('#velo2');let ult=scrollY,acum=0;
addEventListener('scroll',()=>{const y=Math.max(0,scrollY),d=y-ult;ult=y;
 if(d*acum<0)acum=0;acum+=d;
 if(y<80||acum<-20)cab.classList.remove('oculta');
 else if(acum>100&&!cab.contains(document.activeElement)){cab.classList.add('oculta');mega(false)}},{passive:true});
cab.addEventListener('focusin',()=>cab.classList.remove('oculta'));
/* panel de modelos */
/* cada enlace con data-mega abre su panel: Jetour y Soueast, o Seminuevos con sus agencias */
const LM=$$('[data-mega]');let tm,cual=null;
function mega(on,l){clearTimeout(tm);l=on?l:null;if(l===cual)return;cab.classList.toggle('salto-p',!!(l&&cual));LM.forEach(x=>{$('#'+x.getAttribute('aria-controls')).classList.toggle('on',x===l);x.setAttribute('aria-expanded',x===l)});cual=l;cab.classList.toggle('mega',on);velo.classList.toggle('on',on)}
LM.forEach(lm=>{const mp=$('#'+lm.getAttribute('aria-controls'));lm.setAttribute('aria-expanded','false');
 const abre=()=>{clearTimeout(tm);tm=setTimeout(()=>mega(true,lm),160)},cierra=()=>{clearTimeout(tm);tm=setTimeout(()=>mega(false),240)};
 lm.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&abre());lm.addEventListener('pointerleave',cierra);
 mp.addEventListener('pointerenter',()=>clearTimeout(tm));mp.addEventListener('pointerleave',cierra);
 lm.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key===' '){e.preventDefault();mega(true,lm);setTimeout(()=>$('a',mp).focus(),60)}})});
if(LM[0]){
 cab.addEventListener('focusout',e=>{if(!cab.contains(e.relatedTarget))mega(false)});
 velo.addEventListener('click',()=>mega(false))}
/* paneles laterales */
let abierto=null,origen=null;
const foc=c=>$$('a[href],button:not([disabled]),input,select',c).filter(x=>x.offsetParent);
function panel(p,on){if(on){if(abierto&&abierto!==p)panel(abierto,false);mega(false);origen=origen||document.activeElement;abierto=p;const bar=matchMedia('(pointer:fine)').matches?Math.min(20,innerWidth-raiz.clientWidth):0;if(bar>0)raiz.style.setProperty('padding-right',bar+'px');raiz.classList.add('fijo');velo2.classList.add('on');p.classList.add('on');$('#abre').setAttribute('aria-expanded',p.id==='menu');setTimeout(()=>{const f=foc(p)[0];f&&f.focus({preventScroll:true})},60)}
 else{p.classList.remove('on');if(abierto===p){abierto=null;raiz.classList.remove('fijo');raiz.style.removeProperty('padding-right');velo2.classList.remove('on');$('#abre').setAttribute('aria-expanded','false');origen&&origen.focus&&origen.focus({preventScroll:true});origen=null}}}
velo2.addEventListener('click',()=>abierto&&panel(abierto,false));
addEventListener('keydown',e=>{if(e.key==='Escape'){if(abierto)panel(abierto,false);else mega(false)}
 if(e.key==='Tab'&&abierto){const f=foc(abierto),a=document.activeElement;if(!f.length)return;if(!abierto.contains(a)){e.preventDefault();f[0].focus()}else if(e.shiftKey&&a===f[0]){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&a===f.at(-1)){e.preventDefault();f[0].focus()}}});
$('#abre').addEventListener('click',()=>panel($('#menu'),true));
document.addEventListener('click',e=>{const c=e.target.closest('[data-cierra]');if(c&&abierto)return panel(abierto,false);
 const l=e.target.closest('[data-cita]');if(l){e.preventDefault();/* el calendario del encabezado sigue el tema de la página */const s=l.closest('#cab')&&$('.sub [data-cita]');cita((s||l).dataset)}});
/* columnas del pie en teléfono */
const ang=matchMedia('(max-width:767px)'),pieF=()=>$$('.pie details').forEach(d=>d.open=!ang.matches);pieF();ang.addEventListener('change',pieF);
/* películas */
function carga(v){if(v.src)return;const s=innerWidth>=3000&&v.dataset.xl?v.dataset.xl:innerWidth<768?'telefono':innerWidth<=1280&&devicePixelRatio<1.5?'1280':v.dataset.g;v.src=v.dataset.src+'-'+s+'.mp4'}
const v1=$('#v1'),v2=$('#v2'),aro=$('#aro');
if(quieto)$$('video').forEach(v=>v.remove());
else{
 if(v1){let man=false,vis=true;const p=$('.p',aro),luz=()=>{if(v1.duration)p.style.strokeDashoffset=1-v1.currentTime/v1.duration;if(!v1.paused)requestAnimationFrame(luz)};
  const est=()=>{aro.classList.toggle('pausa',v1.paused&&man);aro.setAttribute('aria-label',v1.paused?'Reproducir video':'Pausar video');luz()};
  carga(v1);aro.hidden=false;v1.addEventListener('play',est);v1.addEventListener('pause',est);v1.play().catch(()=>{man=true;est()});
  aro.addEventListener('click',()=>{if(v1.paused){man=false;v1.play()}else{man=true;v1.pause()}});
  new IntersectionObserver(([x])=>{vis=x.isIntersecting;if(!vis)v1.pause();else if(!man)v1.play().catch(()=>{})}).observe(v1)}
 if(v2){new IntersectionObserver(([x],o)=>{if(x.isIntersecting){carga(v2);v2.preload='auto';o.disconnect()}},{rootMargin:'900px'}).observe(v2);
  let listo=true;new IntersectionObserver(([x])=>{if(x.intersectionRatio>=.45&&listo){listo=false;carga(v2);v2.currentTime=0;v2.play().catch(()=>{})}else if(!x.isIntersecting){v2.pause();listo=true}},{threshold:[0,.45]}).observe(v2)}}
/* segunda película de la entrada y de la franja: sólo en ventanas de 3000 px o más; la de la entrada obedece al mismo anillo */
const v3=$('#v3'),v4=$('#v4');if(innerWidth>=3000&&!quieto){if(v3&&v1){carga(v3);v1.addEventListener('play',()=>v3.play().catch(()=>{}));v1.addEventListener('pause',()=>v3.pause());if(!v1.paused)v3.play().catch(()=>{})}if(v4)new IntersectionObserver(([x])=>{if(x.isIntersecting){carga(v4);v4.play().catch(()=>{})}else v4.pause()},{threshold:.2}).observe(v4)}
/* cita en tres pasos */
const caja=$('#cita'),d={tema:'prueba',nombre:'',correo:'',tel:'',marca:'',modelo:'',agencia:'',tipo:'Mantenimiento',modo:'En la agencia',cuenta:'',dia:'',hora:'',anio:'',directo:false,auto:'',ag:''};let paso=1;
const T={prueba:{t:'Agenda tu prueba de manejo',s:'Déjanos tus datos y elige cuándo vienes.',t2:'¿Qué quieres manejar y dónde?',b:'Confirmar mi prueba',t3:n=>`Listo, ${n}. Te esperamos.`,i:'una prueba de manejo'},
seminuevos:{t:'Aparta un momento para verlo',s:'Déjanos tus datos y elige cuándo vienes a verlo.',t2:'¿Cuándo vienes a verlo?',b:'Confirmar mi visita',t3:n=>`Listo, ${n}. Ya puedes venir a verlo.`,i:'un seminuevo'},
servicio:{t:'Agenda tu servicio',s:'Déjanos tus datos y elige agencia, día y hora.',t2:'¿Dónde y cuándo lo traes?',b:'Confirmar mi servicio',t3:n=>`Listo, ${n}. Tu servicio va en camino.`,i:'agendar un servicio'},
financiamiento:{t:'Revisa tus opciones',s:'Déjanos tus datos. Aquí no te pedimos documentos ni consultamos tu buró.',t2:'¿Cuándo platicamos?',b:'Confirmar mi cita',t3:n=>`Listo, ${n}. Vamos a revisar tus opciones.`,i:'el financiamiento'}};
const h=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const X='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>',I='<i aria-hidden="true"></i>';
const ags=()=>d.tema==='seminuevos'?d.ag?[d.ag]:[d.marca==='Volvo'?'volvo-laguna':'seminuevos']:d.marca?E.marcas[d.marca].a:['grupo'];
const dias=(()=>{const r=[],f=new Date();f.setHours(12,0,0,0);while(r.length<10){f.setDate(f.getDate()+1);const k=[f.getFullYear(),String(f.getMonth()+1).padStart(2,'0'),String(f.getDate()).padStart(2,'0')].join('-');if(f.getDay()&&!E.cierres.includes(k))r.push({k,l:f.toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'long'}).replace(',',''),w:f.toLocaleDateString('es-MX',{weekday:'short'}).replace('.',''),n:f.getDate(),m:f.toLocaleDateString('es-MX',{month:'short'}).replace('.','')})}return r})();
E.dias=dias;E.cita=o=>cita(o);
const sel=(id,l,ops,v)=>`<label class="campo"><b>${l}</b><select name="${id}">${ops.map(o=>{const [k,t]=Array.isArray(o)?o:[o,o];return `<option value="${h(k)}"${k===v?' selected':''}>${h(t)}</option>`}).join('')}</select></label>`;
const rad=(id,l,ops,v,c='ops')=>`<fieldset><legend>${l}</legend><div class="${c}">${ops.map(o=>{const [k,t]=Array.isArray(o)?o:[o,o];return `<label class="op"><input type="radio" name="${id}" value="${h(k)}"${k===v?' checked':''}><span>${t}</span></label>`}).join('')}</div></fieldset>`;
function cita(o){const n=['prueba','seminuevos','servicio','financiamiento'].includes(o.cita)?o.cita:'prueba';if(n!==d.tema){d.tema=n;paso=1}
 const pg=(location.pathname.match(/\/agencias\/([^/]+)/)||[])[1],pm=pg&&Object.keys(E.marcas).find(k=>E.marcas[k].a.includes(pg));if(!o.marca&&!d.marca&&pm&&n!=='seminuevos'){d.marca=pm;d.agencia=pg}
 if(o.marca){d.marca=o.marca;d.modelo='';d.agencia=''}if(o.modelo)d.modelo=o.modelo;if(o.ciudad)d.agencia=ags().find(a=>E.agencias[a].c===o.ciudad)||'';if(o.dia)d.dia=o.dia;if(o.hora)d.hora=o.hora;d.preg=o.preg||'';if(n==='seminuevos'){d.auto=o.auto||'';d.ag=E.agencias[o.agencia]?o.agencia:'';if(o.cuenta)d.cuenta=o.cuenta}if(paso===3)paso=1;d.directo=false;pinta();panel(caja,true)}
function pinta(){const t=T[d.tema],deA=d.tema==='seminuevos'&&d.auto;let c='';
 if(paso===1)c=`<h2 class="t" id="cita-t">${t.t}</h2><p>${deA?h(d.auto)+(d.ag?', en '+E.agencias[d.ag].n:'')+'. ':''}${t.s}</p><form novalidate>
<label class="campo"><b>Nombre</b><input name="nombre" autocomplete="name" value="${h(d.nombre)}" aria-describedby="e-nombre"><span class="err" id="e-nombre"></span></label>
<label class="campo"><b>Correo</b><input name="correo" type="email" inputmode="email" autocomplete="email" value="${h(d.correo)}" aria-describedby="e-correo"><span class="err" id="e-correo"></span></label>
<label class="campo"><b>Teléfono (10 dígitos)</b><input name="tel" type="tel" inputmode="numeric" autocomplete="tel-national" value="${h(d.tel)}" aria-describedby="e-tel"><span class="err" id="e-tel"></span></label>
<button class="btn ll">Elegir día y hora${I}</button><p class="fina">Usamos tus datos para atender tu solicitud. Consulta el <a class="enl" href="${base}privacidad/">aviso de privacidad</a>.</p></form>`;
 if(paso===2){if(!d.marca&&d.tema!=='financiamiento'&&d.tema!=='seminuevos')d.marca='Jetour Soueast';const A=ags();if(!A.includes(d.agencia))d.agencia=A[0];const a=E.agencias[d.agencia],ms=Object.keys(E.marcas);
  const ciu=A.length>1?sel('agencia','Ciudad',A.map(k=>[k,E.agencias[k].c]),d.agencia):`<div class="campo"><b>Agencia</b><div style="line-height:48px;font-size:18px">${a.n}${d.agencia==='seminuevos'?', '+a.c:''}</div></div>`;
  let f='';if(d.tema==='prueba')f=`<div class="dos">${sel('marca','Marca',ms,d.marca)}${sel('modelo','Modelo',[['','Aún no decido'],...E.marcas[d.marca].m],d.modelo)}</div>${ciu}`;
  if(d.tema==='seminuevos')f=(d.auto?`<div class="campo"><b>Auto</b><div style="padding:12px 0;line-height:24px;font-size:18px">${h(d.auto)}</div></div>`:'')+ciu+(d.marca==='Mazda'&&!d.ag?'':rad('cuenta','¿Dejas tu auto a cuenta?',['Sí','No','Aún no sé'],d.cuenta));
  if(d.tema==='servicio')f=`<div class="dos">${sel('marca','Marca',ms,d.marca)}${ciu}</div>`+rad('tipo','¿Qué necesita?',['Mantenimiento','Revisión','Refacción'],d.tipo);
  if(d.tema==='financiamiento')f=`<div class="dos">${sel('marca','Marca',[['','Aún no decido'],...ms],d.marca)}${ciu}</div>`+rad('modo','¿Cómo prefieres?',['En la agencia','Por teléfono'],d.modo);
  const cal=a.cal?`<iframe src="${h(a.cal)}" title="Calendario" style="width:100%;height:640px;border:0"></iframe>`:rad('dia','Día',dias.map(x=>[x.k,`<small>${x.w}</small>${x.n}<small>${x.m}</small>`]),d.dia,'dias')+rad('hora','Hora',E.horas,d.hora,'horas')+`<p class="fina">Calendario de ejemplo: la agencia confirma tu horario.</p>`;
  c=`<h2 class="t" id="cita-t">${t.t2}</h2><form novalidate>${f}${cal}<span class="err" id="e-dia" role="alert"></span><button class="btn ll">${t.b}${I}</button><div class="centro"><button type="button" class="enl" data-wa>Prefiero WhatsApp</button></div></form>`}
 if(paso===3){if(!d.agencia)d.agencia=ags()[0];const a=E.agencias[d.agencia],di=(dias.find(x=>x.k===d.dia)||{}).l,cu=`${di} a las ${d.hora}`,au=[d.modelo&&(d.marca==='Jetour Soueast'||d.modelo.startsWith(d.marca))?'':d.marca,d.modelo].filter(Boolean).join(' '),modo=d.modo==='Por teléfono'?'por teléfono':'en la agencia',ti=d.tipo.toLowerCase(),un={mantenimiento:'un mantenimiento',revisión:'una revisión',refacción:'una refacción'}[ti];
  const tx=d.directo?`Escríbele a ${a.n} y cuéntale qué necesitas.`:{prueba:`${au}, ${cu}, en ${a.n}.`,seminuevos:`${d.auto?d.auto+', ':''}${cu}, en ${a.n}.`,servicio:`${d.tipo} para tu ${d.marca}, ${cu}, en ${a.n}.`,financiamiento:`${cu}, ${modo}, con ${a.n}.`}[d.tema];
  const m=`Hola, soy ${d.nombre}. `+(d.directo?`Me interesa ${deA?'el seminuevo '+d.auto:t.i} en ${a.n}.${d.preg?' También quiero saber: '+d.preg+'.':''} ¿Qué horarios tienen?`:{prueba:`Agendé una prueba de manejo de ${au} el ${cu} en ${a.n}. ¿Me confirman?`,seminuevos:`Quiero ver ${d.auto?'el seminuevo '+d.auto+',':'un seminuevo'} el ${cu} en ${a.n}.${d.cuenta==='Sí'?' Quiero dejar mi auto a cuenta.':''}${d.preg?' También quiero saber: '+d.preg+'.':''} ¿Me confirman?`,servicio:`Agendé ${un} para mi ${d.marca} el ${cu} en ${a.n}. ¿Me confirman?`,financiamiento:`Quiero revisar opciones de financiamiento. Elegí el ${cu}, ${modo}.`}[d.tema])+(d.correo&&d.tel?` Mi correo es ${d.correo} y mi teléfono, ${d.tel}.`:d.correo?` Mi correo es ${d.correo}.`:d.tel?` Mi teléfono es ${d.tel}.`:'');
  const sn=E.agencias.seminuevos,wa=a.wa||(d.tema==='seminuevos'?sn.wa:''),te=d.tema==='servicio'&&a.s||a.t||(d.tema==='seminuevos'?sn.t:'')||E.agencias.grupo.t,bt=d.directo||d.tema==='financiamiento'?'Continuar por WhatsApp':'Confirmar por WhatsApp',TX=tx[0].toUpperCase()+tx.slice(1);
  try{sessionStorage.setItem('cita',JSON.stringify({t:t.t3(d.nombre.split(' ')[0]),x:TX}))}catch{}
  c=`<h2 class="t" id="cita-t" tabindex="-1">${d.directo?`Listo, ${h(d.nombre.split(' ')[0])}.`:h(t.t3(d.nombre.split(' ')[0]))}</h2><p>${h(TX)}</p><div class="fin">${wa?`<a class="btn ll" target="_blank" rel="noopener" href="https://wa.me/${wa}?text=${encodeURIComponent(m)}">${bt}${I}</a>`:''}
${te?`<a class="btn ${wa?'tel':'ll'}" href="tel:+52${te.replace(/ /g,'')}">Llamar al ${te}${I}</a>`:''}<div class="dir">${a.n}<br>${a.d}${a.g?`<br><a class="enl" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${a.g}">Cómo llegar</a>`:''}</div></div>`}
 caja.innerHTML=`<div class="sup"><span>${paso>1?'<button class="enl" data-atras>Atrás</button>&ensp;':''}${paso} de 3</span><button class="x" data-cierra aria-label="Cerrar">${X}</button></div><div class="cont">${c}</div>`;caja.scrollTop=0;
 if(abierto===caja){const f=paso===3?$('#cita-t'):$('input,select',caja);f&&f.focus({preventScroll:true})}}
const guarda=()=>$$('input,select',caja).forEach(x=>{if(x.type!=='radio'||x.checked)d[x.name]=x.value.trim()});
caja.addEventListener('change',e=>{guarda();if(['marca','agencia'].includes(e.target.name)){const n=e.target.name;if(n==='marca'){d.modelo='';d.agencia=''}const y=caja.scrollTop;pinta();caja.scrollTop=y;const s=$(`[name=${n}]`,caja);s&&s.focus({preventScroll:true})}if(d.dia&&d.hora&&$('#e-dia'))$('#e-dia').textContent=''});
caja.addEventListener('input',e=>{guarda();const s=$('#e-'+e.target.name);if(s&&s.textContent&&!valida()[e.target.name]){s.textContent='';e.target.removeAttribute('aria-invalid')}});
const valida=()=>{const r={};if(d.nombre.length<2)r.nombre='Escribe tu nombre.';if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.correo))r.correo='Revisa tu correo.';if(d.tel.replace(/\D/g,'').length!==10)r.tel='Escribe tu teléfono a 10 dígitos.';return r};
caja.addEventListener('submit',e=>{e.preventDefault();guarda();
 if(paso===1){const r=valida();['nombre','correo','tel'].forEach(k=>{$('#e-'+k).textContent=r[k]||'';$(`[name=${k}]`,caja).toggleAttribute('aria-invalid',!!r[k])});const p=Object.keys(r)[0];if(p)return $(`[name=${p}]`,caja).focus();paso=2;return pinta()}
 if(!E.agencias[d.agencia].cal&&(!d.dia||!d.hora)){$('#e-dia').textContent='Elige un día y una hora.';return}d.directo=false;paso=3;pinta()});
caja.addEventListener('click',e=>{if(e.target.closest('[data-atras]')){paso=paso===3&&d.directo?2:paso-1;d.directo=false;pinta()}if(e.target.closest('[data-wa]')){guarda();d.directo=true;paso=3;pinta()}});
/* gracias */
const g=$('#gracias');if(g)try{const s=JSON.parse(sessionStorage.getItem('cita'));if(s){$('h1',g).textContent=s.t;$('p',g).textContent=s.x+' La agencia confirma tu horario.'}}catch{}
})();
