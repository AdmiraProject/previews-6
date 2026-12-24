/* Ventana de reservas. Cualquier elemento con data-reserva la abre: mesa, especial, boda o evento. */
(()=>{
const C=window.LEKLIFF||{},$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const base=new URL('..',document.currentScript.src).href,es=document.documentElement.lang.startsWith('es'),T=(a,b)=>es?a:b,loc=es?'es-MX':'en-US';
const quieto=matchMedia('(prefers-reduced-motion:reduce)');
const PAG={gracias:base+T('gracias.html','en/thank-you.html'),privacidad:base+T('privacidad.html','en/privacy.html')};
const X=(t,a={},...h)=>{const e=document.createElement(t);for(const k in a){const v=a[k];if(k==='al')for(const n in v)e.addEventListener(n,v[n]);else if(v===true&&!k.startsWith('aria'))e.setAttribute(k,'');else if(v!==false&&v!=null)e.setAttribute(k,v)}e.append(...h.flat().filter(Boolean));return e};
const une=t=>t.replace(/ (\S{1,14})$/,'\u00a0$1');

/* encabezado fijo al bajar */
const cab=$('.cab--fija');
if(cab){const h=cab.parentElement,m=()=>document.documentElement.classList.toggle('baja',scrollY>h.offsetHeight);addEventListener('scroll',m,{passive:true});addEventListener('resize',m);m()}

/* menú del teléfono */
const M=$('#menu');
if(M){const b=$('[aria-controls="menu"]');b.addEventListener('click',e=>{e.preventDefault();M.showModal();b.setAttribute('aria-expanded','true');document.documentElement.classList.add('quieta')});
 M.addEventListener('close',()=>{b.setAttribute('aria-expanded','false');if(!$('.v[open]'))document.documentElement.classList.remove('quieta')});
 $('[data-cierra]',M).addEventListener('click',e=>{e.preventDefault();M.close()});$$('a[href*="#"]',M).forEach(a=>a.addEventListener('click',()=>M.close()));
 matchMedia('(min-width:1000px)').addEventListener('change',()=>M.open&&M.close())}

/* fotos y reseñas */
const pase=$('.pase');
if(pase){const L=$$('.pase__l>li',pase),[a,b]=$$('.flechas button',pase),v=$('.pase__v',pase);let k=0,x0=null;
 const ver=(i,di)=>{k=(i+L.length)%L.length;L.forEach((l,j)=>{const si=j===k;l.classList.toggle('si',si);l.inert=!si;if(si||j===(k+1)%L.length)$$('img',l).forEach(m=>m.loading='eager')});if(di)v.textContent=T(`Reseña ${k+1} de ${L.length}`,`Review ${k+1} of ${L.length}`)};
 a.onclick=()=>ver(k-1,1);b.onclick=()=>ver(k+1,1);const l=$('.pase__l',pase);
 l.addEventListener('touchstart',e=>x0=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null,{passive:true});
 l.addEventListener('touchend',e=>{if(!x0)return;const d=e.changedTouches[0].clientX-x0[0],y=e.changedTouches[0].clientY-x0[1];x0=null;if(Math.abs(d)>48&&Math.abs(d)>1.5*Math.abs(y))ver(k+(d<0?1:-1),1)},{passive:true});
 pase.classList.add('lista');ver(0);new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();$$('img',L[1]).forEach(m=>m.loading='eager')}},{rootMargin:'100%'}).observe(pase)}

/* ---- ventana ---- */
const boton=(t,f)=>X('button',{type:'button',class:'boton',al:{click:f}},t),liga=(t,f)=>X('button',{type:'button',class:'liga',al:{click:f}},t);
const VACIO={tipo:'mesa',dia:null,hora:'',personas:2,lugar:'',ocasion:'',real:false},D={nombre:'',correo:'',tel:'',...VACIO};
const llamada=()=>D.tipo==='boda'||D.tipo==='evento';
/* todo el calendario usa la hora de Puerto Vallarta */
const N={};new Intl.DateTimeFormat('en-US',{timeZone:'America/Mexico_City',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date).forEach(p=>N[p.type]=+p.value);
const hoy=new Date(N.year,N.month-1,N.day),ahora=N.hour*60+N.minute;
const horas=()=>llamada()?Array.from({length:10},(_,i)=>600+i*60):Array.from({length:10},(_,i)=>1020+i*30);
const hTxt=m=>{const h=Math.floor(m/60),n=String(m%60).padStart(2,'0');return es?`${h}:${n}`:`${(h+11)%12+1}:${n}\u00a0${h<12?'am':'pm'}`};
const fecha=d=>d.toLocaleDateString(loc,{weekday:'long',day:'numeric',month:'long'}).replace(es?',':/$^/,'');
const pila=()=>{const n=D.nombre.trim().split(/\s+/)[0]||'';return n.length>12?'':n},con=()=>pila()?', '+pila():'';
const TX={mesa:{t:T('Tu mesa frente al mar','Your table by the sea'),p:T('Déjanos tus datos y elige tu noche.','Leave your details and choose your evening.'),b:T('Elegir día y hora','Choose day and time'),q:()=>T(`¿Qué noche vienes${con()}?`,`Which evening${con()}?`)},
 especial:{t:T('Una mesa solo para ustedes','A table just for two'),p:T('Déjanos tus datos y elige la fecha.','Leave your details and choose the date.'),b:T('Elegir fecha','Choose a date'),q:()=>T(`¿Qué noche será${con()}?`,`Which evening will it be${con()}?`)},
 boda:{t:T('Hablemos de tu boda','Let’s talk about your wedding'),p:T('Déjanos tus datos y elige cuándo hablar.','Leave your details and choose a time to talk.'),b:T('Elegir horario','Choose a time'),q:()=>T(`¿Cuándo hablamos${con()}?`,`When shall we talk${con()}?`)}};
TX.evento={...TX.boda,t:T('Hablemos de tu evento','Let’s talk about your event')};

const enlace=()=>{if(D.tipo!=='mesa')return'';try{const u=new URL(C.reservas?.[es?'es':'en']);return u.protocol==='https:'?u.href:''}catch(e){return''}};
const V=X('dialog',{class:'v','aria-labelledby':'v-t'},X('div',{class:'v-cab'},X('img',{src:base+'img/le-kliff-color.svg',alt:'Le Kliff',width:470,height:109}),X('button',{type:'button',class:'liga',al:{click:()=>V.close()}},T('Cerrar','Close'))));
const L=X('div',{class:'v-lado'},$('.v-cab',V)),F=C.foto;
if(F){const z=`max(50vw,${Math.round(100*F.ancho/F.alto)}vh)`,i=X('img',{src:base+F.jpg+'?v='+C.version,alt:'',width:F.ancho,height:F.alto,loading:'lazy',decoding:'async'});V.append(X('figure',{class:'lado'},X('picture',{},X('source',{type:'image/avif',sizes:z,srcset:F.anchos.map(w=>`${base}${F.avif.replace('*',w)}?v=${C.version} ${w}w`).join(',')}),i)));
 const ya=()=>{if(matchMedia('(min-width:1000px)').matches)i.loading='eager'};document.addEventListener('pointerover',e=>{if(e.target.closest?.('[data-reserva]'))ya()},{passive:true})}
V.append(L);document.body.append(V);
let de=null,de1=1;
const pasa=(titulo,cuerpo,clase='')=>{$('.v-paso',V)?.remove();const h=X('h2',{id:'v-t',tabindex:-1},une(titulo));L.append(X('div',{class:'v-paso '+clase},h,X('div',{class:'v-cuerpo'},cuerpo)));L.scrollTop=0;h.focus({preventScroll:true})};

const reglas={
 nombre:v=>v.trim().length>1&&/\p{L}/u.test(v)?'':T('Escribe tu nombre.','Enter your name.'),
 correo:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())?'':T('Revisa tu correo.','Check your email.'),
 tel:v=>{const n=v.replace(/\D/g,'').length;return /^[+()\d\s.-]+$/.test(v.trim())&&n>=10&&n<=15?'':T('Escribe un teléfono con lada.','Enter a phone number with area code.')}};
function datos(){
 const campo=(k,t,tipo,auto)=>X('label',{class:'campo'},t,X('input',{name:k,type:tipo,autocomplete:auto,value:D[k],required:true,'aria-describedby':'e-'+k,al:{input:e=>{D[k]=e.target.value;if(e.target.getAttribute('aria-invalid'))pinta(e.target)}}}),X('span',{class:'err',id:'e-'+k}));
 const pinta=i=>{const m=reglas[i.name](i.value);$('#e-'+i.name).textContent=m;m?i.setAttribute('aria-invalid','true'):i.removeAttribute('aria-invalid');return m};
 const bien=()=>{const m=$$('input',f).filter(pinta);m[0]?.focus();return!m.length};
 const f=X('form',{novalidate:true,al:{submit:e=>{e.preventDefault();if(bien())dia()}}},campo('nombre',T('Nombre','Name'),'text','name'),campo('correo',T('Correo','Email'),'email','email'),campo('tel',T('Teléfono','Phone'),'tel','tel'),
  X('div',{class:'acciones'},X('button',{class:'boton'},TX[D.tipo].b),liga(T('Prefiero WhatsApp','I prefer WhatsApp'),()=>{if(bien()){sin();mensaje(1)}})),
  X('p',{class:'nota'},T('Al continuar aceptas el ','By continuing you accept the '),X('a',{href:PAG.privacidad,target:'_blank',rel:'noopener'},T('aviso\u00a0de\u00a0privacidad','privacy\u00a0notice')),'.'));
 pasa(TX[D.tipo].t,[X('p',{class:'guia'},TX[D.tipo].p),f])}
const sin=()=>{D.dia=null;D.hora='';D.real=false};

/* flechas dentro de días y horas; Tab entra una sola vez a cada grupo */
const flechas=(g,ancho)=>g.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1,ArrowDown:ancho(),ArrowUp:-ancho()}[e.key];if(!d)return;e.preventDefault();const t=$$('button',g);let i=t.indexOf(document.activeElement)+d;while(t[i]&&t[i].disabled)i+=d;if(t[i]){t.forEach(x=>x.tabIndex=x===t[i]?0:-1);t[i].focus()}});
const entra=g=>{const v=$$('button:not(:disabled)',g),p=v.find(b=>b.getAttribute('aria-pressed')==='true')||v[0];$$('button',g).forEach(b=>b.tabIndex=b===p?0:-1)};
const marca=(g,b)=>$$('button',g).forEach(x=>{x.setAttribute('aria-pressed',x===b);x.tabIndex=x===b?0:-1});
const LUG=['Sunset Love','Sky Love','Love Terrace','La Cueva del Amor'],OCA=es?['Pedida de mano','Aniversario','Cumpleaños','Solo porque sí']:['Proposal','Anniversary','Birthday','Just because'];
let vista=0;
function dia(){
 const pie=(...b)=>X('div',{class:'acciones'},...b,liga(T('Prefiero WhatsApp','I prefer WhatsApp'),()=>{sin();mensaje(2)}),liga(T('Regresar','Back'),datos)),real=enlace();
 if(real){pasa(TX[D.tipo].q(),[X('iframe',{src:real,title:T('Calendario de reservas','Booking calendar')}),pie(boton(T('Ya elegí mi mesa','I have chosen my table'),()=>{sin();D.real=true;mensaje(2)}))],'real');return}
 const lista=horas(),cierra=d=>+d===+hoy&&!lista.some(h=>h>ahora),tope=new Date(hoy);tope.setDate(tope.getDate()+(llamada()?90:365));
 if(D.hora&&!lista.includes(D.hora))D.hora='';
 const er=X('span',{class:'err',role:'alert'}),nom=X('span',{'aria-live':'polite'}),gd=X('div',{class:'dias',role:'group','aria-label':T('Día','Day')}),gh=X('div',{class:'horas',role:'group','aria-label':T('Hora','Time')});
 const fl=(n,v,p)=>{const b=X('button',{type:'button','aria-label':v,al:{click:()=>{vista+=n;mes()}}});b.innerHTML=`<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${p}"/></svg>`;return b},an=fl(-1,T('Mes anterior','Previous month'),'M10 2 4 8l6 6'),si=fl(1,T('Mes siguiente','Next month'),'m6 2 6 6-6 6');
 const ponHoras=()=>{const h0=+D.dia===+hoy&&!!D.dia;gh.replaceChildren(...lista.map(m=>{const b=X('button',{type:'button',disabled:h0&&m<=ahora,'aria-pressed':String(D.hora===m),al:{click:()=>{D.hora=m;er.textContent='';marca(gh,b)}}},hTxt(m));return b}));entra(gh)};
 const mes=()=>{const f=new Date(hoy.getFullYear(),hoy.getMonth()+vista,1),y=f.getFullYear(),m=f.getMonth(),n=new Date(y,m+1,0).getDate(),s=f.toLocaleDateString(loc,{month:'long'});nom.textContent=s[0].toUpperCase()+s.slice(1)+' '+y;
  gd.replaceChildren(...T('LMMJVSD','MTWTFSS').split('').map(l=>X('span',{'aria-hidden':'true'},l)));
  for(let d=1;d<=n;d++){const x=new Date(y,m,d),no=x<hoy||x>tope||cierra(x),b=X('button',{type:'button','aria-label':fecha(x),'aria-pressed':String(!!D.dia&&+x===+D.dia),disabled:no,al:{click:()=>{D.dia=x;er.textContent='';if(+x===+hoy&&D.hora&&D.hora<=ahora)D.hora='';marca(gd,b);ponHoras()}}},String(d));if(d===1)b.style.gridColumn=(f.getDay()+6)%7+1;gd.append(b)}
  const perdido=document.activeElement===document.body||document.activeElement===an||document.activeElement===si;an.disabled=vista===0;si.disabled=new Date(y,m+1,1)>tope;if(perdido&&(document.activeElement===document.body||document.activeElement.disabled))(si.disabled?an:si).focus();entra(gd)};
 vista=D.dia?(D.dia.getFullYear()-hoy.getFullYear())*12+D.dia.getMonth()-hoy.getMonth():0;
 if(!vista&&!D.dia){const f=new Date(hoy.getFullYear(),hoy.getMonth()+1,0);if(+f===+hoy&&cierra(hoy))vista=1}
 flechas(gd,()=>7);flechas(gh,()=>getComputedStyle(gh).gridTemplateColumns.split(' ').length);mes();ponHoras();
 const elige=(t,k,o)=>X('label',{class:'elige'},t,X('select',{al:{change:e=>D[k]=e.target.value}},o.map(([v,x])=>X('option',{value:v,selected:String(D[k])===String(v)},x))));
 const extra=D.tipo==='mesa'?[elige(T('Personas','Guests'),'personas',Array.from({length:18},(_,i)=>[i+1,String(i+1)]))]
  :D.tipo==='especial'?[elige(T('Mesa','Table'),'lugar',[['',T('Ayúdame a elegir','Help me choose')],...LUG.map(l=>[l,l])]),elige(T('Ocasión','Occasion'),'ocasion',[['',T('Prefiero no decir','Rather not say')],...OCA.map(o=>[o,o])])]:[];
 pasa(TX[D.tipo].q(),[X('p',{class:'nota nota--cal'},T('Calendario de ejemplo','Sample calendar')),X('div',{class:'mes'},an,nom,si),X('div',{class:'cuando'},gd,X('div',{class:'junto'},gh,extra.length&&X('div',{class:'extra'},extra))),pie(er,boton(T('Continuar','Continue'),()=>{if(D.dia&&D.hora){D.real=false;mensaje(2)}else er.textContent=D.dia?T('Elige una hora.','Choose a time.'):D.hora?T('Elige un día.','Choose a day.'):T('Elige un día y una hora.','Choose a day and a time.')}))])}

/* el mensaje siempre termina con correo y teléfono */
const texto=()=>{const n=+D.personas,f=D.dia&&D.hora?[fecha(D.dia),hTxt(D.hora).replace('\u00a0',' ')]:null,h=T(`Hola, soy ${D.nombre.trim()}. `,`Hi, I'm ${D.nombre.trim()}. `),que=D.lugar||T('una mesa especial','a special table');
 const m=D.tipo==='mesa'?(f?T(`Quiero una mesa en Le Kliff el ${f[0]} a las ${f[1]} para ${n} ${n===1?'persona':'personas'}.`,`I'd like a table at Le Kliff on ${f[0]} at ${f[1]} for ${n}.`):D.real?T('Ya elegí mi mesa en su sistema de reservas.','I have chosen my table in your booking system.'):T('Quiero reservar una mesa en Le Kliff.',"I'd like to book a table at Le Kliff."))
 :D.tipo==='especial'?T(`Me interesa ${que}${f?` el ${f[0]} a las ${f[1]}`:' en Le Kliff'}.`,`I'm interested in ${que}${f?` on ${f[0]} at ${f[1]}`:' at Le Kliff'}.`)+(D.ocasion?T(` Ocasión: ${D.ocasion.toLowerCase()}.`,` Occasion: ${D.ocasion.toLowerCase()}.`):'')
 :T(`Quiero hablar de mi ${D.tipo} en Le Kliff.`,`I'd like to talk about my ${D.tipo==='boda'?'wedding':'event'} at Le Kliff.`)+(f?T(` ¿Me llaman el ${f[0]} a las ${f[1]}?`,` Could you call me on ${f[0]} at ${f[1]}?`):'');
 return h+m+T(` Mi correo es ${D.correo.trim()} y mi teléfono, ${D.tel.trim()}`,` My email is ${D.correo.trim()} and my phone number is ${D.tel.trim()}`)};
function mensaje(n){if(n)de1=n;const t=texto(),cita=D.dia&&D.hora?T(`${fecha(D.dia)} a las ${hTxt(D.hora)}`,`${fecha(D.dia)} at ${hTxt(D.hora)}`):'';
 pasa(T('Falta un paso','One more step')+con(),[X('p',{class:'guia'},T('Envíanos tu solicitud por WhatsApp para confirmarla.','Send us your request on WhatsApp to confirm it.')),X('p',{class:'recado'},t.replace(D.tel.trim(),D.tel.trim().replace(/ /g,'\u00a0'))),X('div',{class:'acciones'},X('a',{class:'boton',href:`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(t)}`,target:'_blank',rel:'noopener',al:{click:()=>{try{sessionStorage.setItem('reserva',JSON.stringify({cita,t,n:pila(),llamada:llamada()}))}catch(e){}setTimeout(()=>{location.href=PAG.gracias},500)}}},T('Enviar por WhatsApp','Send on WhatsApp')),liga(T('Regresar','Back'),de1===2?dia:datos))])}

/* abrir, cerrar y foco */
const visible=e=>e&&e.isConnected&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden';
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-reserva]');if(!b||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();
 const m=b.closest('dialog');de=b;if(m){de=$(`[aria-controls="${m.id}"]`);m.close()}
 Object.assign(D,VACIO,{tipo:TX[b.dataset.reserva]?b.dataset.reserva:'mesa'});document.documentElement.classList.add('quieta');V.showModal();datos();if(matchMedia('(hover:hover)').matches)$('input',V).focus({preventScroll:true})});
V.addEventListener('close',()=>{document.documentElement.classList.remove('quieta');const f=visible(de)?de:$$('[data-reserva]').find(visible);f?.focus({preventScroll:true})});
V.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const f=$$('a[href],button,input,select,iframe',V).filter(x=>!x.disabled&&x.tabIndex>=0&&visible(x)),a=document.activeElement,z=f[f.length-1];
 if(e.shiftKey&&(a===f[0]||a.tabIndex<0&&a.tagName==='H2')){e.preventDefault();(a===f[0]?z:f[0]).focus()}else if(!e.shiftKey&&a===z){e.preventDefault();f[0].focus()}});

/* gracias */
const g=$('[data-cita]');if(g){let c={};try{c=JSON.parse(sessionStorage.getItem('reserva'))||{}}catch(e){}
 if(c.n)$('[data-nombre]').textContent=', '+c.n;
 if(c.cita)g.textContent=(c.llamada?T('Pediste que te llamemos el ','You asked us to call you on '):T('Pediste el ','You asked for '))+c.cita+'.';else g.remove();
 if(c.t)$('[data-otra]').href=`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(c.t)}`}
})();
