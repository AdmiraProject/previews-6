/* Encabezado y ventana para agendar. Cualquier elemento con data-agenda la abre; data-agenda="Universidad" manda ese curso. */
(()=>{
const C=window.AGENDA||{},$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const base=new URL('..',document.currentScript.src).href;
const X=(t,a={},...h)=>{const e=document.createElement(t);for(const k in a){const v=a[k];if(k==='al')for(const n in v)e.addEventListener(n,v[n]);else if(v===true&&!k.startsWith('aria'))e.setAttribute(k,'');else if(v!==false&&v!=null)e.setAttribute(k,v)}e.append(...h.flat().filter(Boolean));return e};
/* une las dos últimas palabras para que ninguna quede sola */
const une=t=>t.replace(/ (\S{1,14})$/,'\u00a0$1');
const boton=(t,f)=>X('button',{type:'button',class:'boton',al:{click:f}},t),liga=(t,f)=>X('button',{type:'button',class:'liga',al:{click:f}},t);
const D={nombre:'',correo:'',tel:'',tema:'',quien:'yo',dia:null,hora:'',real:false};
const fecha=d=>d.toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'long'}).replace(',','');
const saluda=()=>{const n=D.nombre.trim().split(/\s+/)[0]||'';return n.length>12?'':n};
let real='';try{const u=new URL(C.calendario);if(u.protocol==='https:'){
 if(/(^|\.)calendly\.com$/.test(u.hostname)){u.searchParams.set('embed_type','Inline');u.searchParams.set('embed_domain',location.hostname)}
 if(u.hostname==='calendar.google.com')u.searchParams.set('gv','true');real=u.href}}catch(e){}

const V=X('dialog',{class:'v','aria-labelledby':'v-t'}),L=X('div',{class:'v-lado'},X('div',{class:'v-cab'},X('img',{src:base+'img/font-logo.png',alt:'AresultZ',width:137,height:26}),X('button',{type:'button',class:'liga',al:{click:()=>V.close()}},'Cerrar')));
V.append(X('figure',{class:'v-foto'},X('img',{src:base+'img/ventana.webp',alt:'',width:1752,height:2190,loading:'lazy',decoding:'async'})),L);document.body.append(V);
let de=null,de1=1;
const pasa=(titulo,cuerpo,clase='')=>{$('.v-paso',V)?.remove();const h=X('h2',{id:'v-t',tabindex:-1},une(titulo));L.append(X('div',{class:'v-paso '+clase},h,X('div',{},cuerpo)));L.scrollTop=0;h.focus({preventScroll:true})};

const reglas={
 nombre:v=>v.trim().length>1&&/\p{L}/u.test(v)?'':'Escribe tu nombre.',
 correo:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())?'':'Revisa tu correo.',
 tel:v=>/[^\d\s()+.-]/.test(v)?'Usa solo números en tu teléfono.':/^(\d{10}|52\d{10}|521\d{10}|1\d{10})$/.test(v.replace(/\D/g,''))?'':'Escribe tu teléfono a 10 dígitos.'};
function datos(){
 const campo=(k,t,tipo,auto)=>X('label',{class:'campo'},t,X('input',{name:k,type:tipo,autocomplete:auto,value:D[k],required:true,'aria-describedby':'e-'+k,al:{input:e=>{D[k]=e.target.value;if(e.target.getAttribute('aria-invalid'))pinta(e.target)}}}),X('span',{class:'err',id:'e-'+k}));
 const pinta=i=>{const m=reglas[i.name](i.value);$('#e-'+i.name).textContent=m;m?i.setAttribute('aria-invalid','true'):i.removeAttribute('aria-invalid');return m};
 const bien=()=>{const m=$$('.campo input',f).filter(pinta);m[0]?.focus();return!m.length};
 const quien=(v,t)=>X('label',{},X('input',{type:'radio',name:'quien',value:v,checked:D.quien===v,al:{change:()=>D.quien=v}}),t);
 const f=X('form',{novalidate:true,al:{submit:e=>{e.preventDefault();if(bien())dia()}}},X('fieldset',{class:'para'},X('legend',{},'El curso es'),quien('yo','para mí'),quien('familia','para mi hijo o mi hija')),campo('nombre','Tu nombre','text','name'),campo('correo','Correo','email','email'),campo('tel','Teléfono','tel','tel'),
  X('div',{class:'acciones'},X('button',{class:'boton'},'Elegir día'),liga('Prefiero WhatsApp',()=>{if(bien()){sin();mensaje(1)}})),
  X('p',{class:'nota'},'Usamos tus datos solo para tu diagnóstico. ',X('a',{href:base+'privacidad.html',target:'_blank',rel:'noopener'},'Aviso\u00a0de\u00a0privacidad')));
 pasa(D.tema?`Tu diagnóstico: ${D.tema}`:'Agenda tu diagnóstico gratis',f)}
const sin=()=>{D.dia=null;D.hora='';D.real=false};

/* flechas dentro de días y horas; Tab entra una sola vez a cada grupo */
const flechas=(g,ancho)=>{const vivos=()=>$$('button:not(:disabled)',g),pone=b=>$$('button',g).forEach(x=>x.tabIndex=x===b?0:-1);
 g.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1,ArrowDown:ancho,ArrowUp:-ancho}[e.key];if(!d)return;e.preventDefault();const t=$$('button',g);let i=t.indexOf(document.activeElement)+d;while(t[i]&&t[i].disabled)i+=d;if(t[i]){pone(t[i]);t[i].focus()}});
 const v=vivos();pone(v.find(b=>b.getAttribute('aria-pressed')==='true')||v[0])};
const marca=(g,b)=>$$('button',g).forEach(x=>{x.setAttribute('aria-pressed',x===b);x.tabIndex=x===b?0:-1});
const hoy=new Date;hoy.setHours(0,0,0,0);const tope=new Date(hoy);tope.setDate(tope.getDate()+60);let vista=0;
function dia(){
 const t=saluda()?`${saluda()}, ¿qué día puedes?`:'¿Qué día puedes?',pie=(...b)=>X('div',{class:'acciones'},...b,liga('Prefiero WhatsApp',()=>{sin();mensaje(2)}),liga('Regresar',datos));
 if(real){pasa(t,[X('iframe',{src:real,title:'Calendario para tu diagnóstico'}),pie(boton('Ya elegí mi día',()=>{sin();D.real=true;mensaje(2)}))],'real');return}
 const er=X('span',{class:'err',role:'alert'}),nom=X('span',{'aria-live':'polite'}),gd=X('div',{class:'dias',role:'group','aria-label':'Día'}),gh=X('div',{class:'horas',role:'group','aria-label':'Hora'});
 const fl=(n,v,p)=>{const b=X('button',{type:'button','aria-label':v,al:{click:()=>{vista+=n;mes()}}});b.innerHTML=`<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${p}"/></svg>`;return b},an=fl(-1,'Mes anterior','M10 2 4 8l6 6'),si=fl(1,'Mes siguiente','m6 2 6 6-6 6');
 const mes=()=>{const f=new Date(hoy.getFullYear(),hoy.getMonth()+vista,1),y=f.getFullYear(),m=f.getMonth(),n=new Date(y,m+1,0).getDate(),s=f.toLocaleDateString('es-MX',{month:'long'});nom.textContent=s[0].toUpperCase()+s.slice(1)+' '+y;
  gd.replaceChildren(...'LMMJVSD'.split('').map(l=>X('span',{'aria-hidden':'true'},l)));
  for(let d=1;d<=n;d++){const x=new Date(y,m,d),no=x<=hoy||x>tope||/^(11-25|0-1)$/.test(m+'-'+d),b=X('button',{type:'button','aria-label':fecha(x),'aria-pressed':String(+x===+D.dia&&!!D.dia),disabled:no,al:{click:()=>{D.dia=x;er.textContent='';marca(gd,b)}}},String(d));if(d===1)b.style.gridColumn=(f.getDay()+6)%7+1;gd.append(b)}
  an.disabled=vista===0;si.disabled=new Date(y,m+1,1)>tope;if((an.disabled&&document.activeElement===an)||document.activeElement===document.body)si.focus();if(si.disabled&&!an.disabled&&document.activeElement===document.body)an.focus();if(!gd.k){gd.k=1;flechas(gd,7)}else{const v=$$('button:not(:disabled)',gd),p=v.find(b=>b.getAttribute('aria-pressed')==='true')||v[0];$$('button',gd).forEach(b=>b.tabIndex=b===p?0:-1)}};
 const manana=new Date(hoy);manana.setDate(manana.getDate()+1);if(!vista&&manana.getMonth()!==hoy.getMonth())vista=1;
 gh.append(...[11,12,13,14,15,16,17,18].map(h=>{const t=h+':00',b=X('button',{type:'button','aria-pressed':String(D.hora===t),al:{click:()=>{D.hora=t;er.textContent='';marca(gh,b)}}},t);return b}));flechas(gh,4);mes();
 pasa(t,[X('p',{class:'nota',style:'margin:0 0 1em'},'Videollamada de 15 minutos. Calendario de ejemplo.'),X('div',{class:'mes'},an,nom,si),X('div',{class:'cuando'},gd,gh),er,pie(boton('Confirmar día',()=>{if(D.dia&&D.hora){D.real=false;mensaje(2)}else er.textContent=D.dia?'Elige una hora.':D.hora?'Elige un día.':'Elige un día y una hora.'}))])}
/* el calendario real avisa cuando la cita quedó */
addEventListener('message',e=>{const i=$('iframe',V);if(real&&i&&e.source===i.contentWindow&&e.origin===new URL(real).origin&&e.data?.event==='calendly.event_scheduled'){sin();D.real=true;mensaje(2)}});

const texto=()=>{const h=`Hola, soy ${D.nombre.trim()}. `,p=D.quien==='familia'?' para mi hijo o hija':'',q=D.tema?` Curso: ${D.tema}.`:'',c=` Mi correo es ${D.correo.trim()} y mi teléfono, ${D.tel.trim()}.`;
 return (D.dia&&D.hora?`${h}Quiero agendar un diagnóstico gratis${p} el ${fecha(D.dia)} a las ${D.hora}.${q}`:D.real?`${h}Ya elegí en su calendario el día del diagnóstico gratis${p}.${q}`:`${h}Quiero agendar un diagnóstico gratis${p}.${q} ¿Qué días tienen?`)+c};
function mensaje(n){if(n)de1=n;const t=texto(),cita=D.dia&&D.hora?`${fecha(D.dia)} a las ${D.hora}`:'';
 pasa(saluda()?`${saluda()}, envía tu mensaje`:'Envía tu mensaje',[X('p',{class:'previo'},t.replace(D.tel.trim(),D.tel.trim().replace(/ /g,'\u00a0'))),X('div',{class:'acciones'},X('a',{class:'boton',href:`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(t)}`,target:'_blank',rel:'noopener',al:{click:()=>{try{sessionStorage.setItem('diagnostico',JSON.stringify({cita,t}))}catch(e){}setTimeout(()=>{location.href=base+'gracias.html'},500)}}},'Abrir WhatsApp'),liga('Regresar',de1===2?dia:datos))])}

/* abrir, cerrar y foco */
const visible=e=>e&&e.isConnected&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden';
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-agenda]');if(!b||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();
 const m=b.closest('dialog');de=b;if(m){de=$(`[aria-controls="${m.id}"]`);m.close()}
 D.tema=b.dataset.agenda.trim();if(b.dataset.quien)D.quien=b.dataset.quien;document.documentElement.classList.add('quieta');V.showModal();datos();if(matchMedia('(hover:hover)').matches)$('.campo input',V).focus({preventScroll:true})});
V.addEventListener('close',()=>{document.documentElement.classList.remove('quieta');const f=visible(de)?de:$$('[data-agenda]').find(visible);f?.focus({preventScroll:true})});
V.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const f=$$('a[href],button,input,iframe',V).filter(x=>!x.disabled&&x.tabIndex>=0&&visible(x)),a=document.activeElement,z=f[f.length-1];
 if(e.shiftKey&&(a===f[0]||a.tabIndex<0&&a.tagName==='H2')){e.preventDefault();(a===f[0]?z:f[0]).focus()}else if(!e.shiftKey&&a===z){e.preventDefault();f[0].focus()}});

/* encabezado: al bajar se quita, al subir vuelve el botón; logo y menú solo arriba */
const cab=$('.cab'),meta=$('#meta');let y0=scrollY;
const cabeza=()=>{const y=scrollY,r=meta&&meta.getBoundingClientRect(),arriba=y<innerHeight*.12;cab.classList.toggle('fuera',!arriba);if(arriba)cab.classList.remove('baja');else if(Math.abs(y-y0)>6)cab.classList.toggle('baja',y>y0);if(Math.abs(y-y0)>6||arriba)y0=y;cab.classList.toggle('en-violeta',!!r&&r.top<38&&r.bottom>38)};
addEventListener('scroll',cabeza,{passive:true});addEventListener('resize',cabeza);if(scrollY>innerHeight*.12)cab.classList.add('baja');cabeza();
/* títulos: entran inclinados */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('ya');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});$$('[data-entra]').forEach(e=>io.observe(e));

/* gracias */
const g=$('[data-cita]');if(g){let c={};try{c=JSON.parse(sessionStorage.getItem('diagnostico'))||{}}catch(e){}if(c.cita)g.textContent=une(`Tu diagnóstico es el ${c.cita}. Te confirmamos la hora por WhatsApp.`);if(c.t)$('[data-otra]').href=`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(c.t)}`}
})();
