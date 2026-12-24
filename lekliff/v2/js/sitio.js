(()=>{
const C=window.SITIO,$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const raiz=new URL('..',document.currentScript.src).href,EN=document.documentElement.lang==='en',t=(es,en)=>EN?en:es;
const quieto=matchMedia('(prefers-reduced-motion:reduce)');
const X=(n,a={},...h)=>{const e=document.createElement(n);for(const k in a){const v=a[k];if(k==='al')for(const m in v)e.addEventListener(m,v[m]);else if(v===true&&!k.startsWith('aria'))e.setAttribute(k,'');else if(v!==false&&v!=null)e.setAttribute(k,v)}e.append(...h.flat().filter(Boolean));return e};

/* menú */
const M=$('#menu');if(M){$('[aria-controls=menu]').addEventListener('click',()=>M.showModal());M.addEventListener('click',e=>{if(e.target.closest('a:not([data-cita]),button'))M.close()})}

/* fotos del jardín: pasan solas una vuelta; las flechas las detienen */
const J=$('.pase');if(J){let i=0,n=0,r;const F=()=>$$('picture',J).filter(p=>getComputedStyle(p).display!=='none');
 const ve=k=>{const f=F();i=(k+f.length)%f.length;$$('picture',J).forEach(p=>p.classList.toggle('va',p===f[i]))};
 const para=()=>{clearInterval(r);r=0;n=9};
 $$('[data-jardin]').forEach(b=>b.addEventListener('click',()=>{para();ve(i+ +b.dataset.jardin)}));
 new IntersectionObserver(([e])=>{if(e.isIntersecting&&!r&&n<3&&!quieto.matches){F().forEach(p=>$('img',p).loading='eager');r=setInterval(()=>{ve(i+1);if(++n>=F().length)para()},3630)}else if(!e.isIntersecting){clearInterval(r);r=0}},{threshold:.35}).observe(J)}

/* reseñas */
const R=$$('.resena');if(R.length){let i=0;const ve=k=>{i=(k+R.length)%R.length;R.forEach((x,j)=>{const n=(j-i+R.length)%R.length;x.style.order=n;x.classList.toggle('va',n<3);x.classList.toggle('uno',!n)})};ve(0);$('.pila').setAttribute('aria-live','polite');$$('[data-resena]').forEach(b=>b.addEventListener('click',()=>ve(i+ +b.dataset.resena)))}

/* tira */
const T=$('.tira');if(T){const b=$$('[data-tira]'),pon=()=>{b[0].disabled=T.scrollLeft<4;b[1].disabled=T.scrollLeft>T.scrollWidth-T.clientWidth-4};
 b.forEach(x=>x.addEventListener('click',()=>T.scrollBy({left:+x.dataset.tira*T.clientWidth*.7,behavior:quieto.matches?'auto':'smooth'})));T.addEventListener('scroll',pon,{passive:true});addEventListener('resize',pon);pon()}

/* ventana de citas: data-cita="mesa | especial | boda | evento" */
const P={
 mesa:{t:t('Tu mesa frente al mar','Your table by the sea'),p:t('Déjanos tus datos y elige tu noche.','Leave your details and choose your evening.'),b:t('Elegir día y hora','Choose day and time'),q:n=>t(`¿Qué noche vienes${n}?`,`Which evening${n}?`),h:['17:00','17:30','18:00','18:30','19:00','19:30','20:00','20:30','21:00','21:30']},
 especial:{t:t('Una mesa solo para ustedes','A table just for two'),p:t('Déjanos tus datos y elige la fecha.','Leave your details and choose the date.'),b:t('Elegir fecha','Choose a date'),q:n=>t(`¿Qué noche será${n}?`,`Which evening will it be${n}?`),h:['17:00','17:30','18:00','18:30','19:00','19:30','20:00','20:30','21:00','21:30']},
 boda:{t:t('Empecemos por conocerte','Let’s get to know you'),p:t('Déjanos tus datos y elige cuándo hablar.','Leave your details and choose a time to talk.'),b:t('Elegir horario','Choose a time'),q:n=>t(`¿Cuándo hablamos${n}?`,`When shall we talk${n}?`),h:['10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00']}};
P.evento=P.boda;
const D={nombre:'',correo:'',tel:''},limpia=()=>Object.assign(D,{dia:null,hora:'',real:false,personas:'2',mesa:'',ocasion:''});limpia();
let tema='mesa',de=null,vista=0,ultimo=1;
const L=(d,o)=>new Intl.DateTimeFormat(EN?'en-US':'es-MX',o).format(d);
const fecha=d=>L(d,{weekday:'long',day:'numeric',month:'long'}).replace(EN?/$^/:',','');
const hora=h=>{if(!EN)return h;const[a,b]=h.split(':');return `${a%12||12}:${b} pm`.replace(+a<12?'pm':'\0','am')};
const nom=()=>{const n=D.nombre.trim().split(/\s+/)[0]||'';return n&&n.length<13?', '+n:''};
const junta=s=>s.replace(/ (\S{1,14})$/,'\u00a0$1');
const boton=(s,f)=>X('button',{type:'button',class:'boton',al:{click:f}},s),texto=(s,f)=>X('button',{type:'button',class:'texto',al:{click:f}},s);

const lado=X('div',{class:'v-lado'},X('div',{class:'v-cab'},X('img',{src:raiz+'img/le-kliff-color.svg',alt:'Le Kliff',width:470,height:109}),X('button',{type:'button',al:{click:()=>V.close()}},t('Cerrar','Close'))));
const foto=X('img',{src:raiz+'img/ventana.jpg',alt:'',width:2250,height:3000,loading:'lazy',decoding:'async'});
const V=X('dialog',{class:'v','aria-labelledby':'v-t'},X('figure',{},X('picture',{},X('source',{type:'image/webp',sizes:'(min-aspect-ratio:3/2) 50vw, 75vh',srcset:`${raiz}img/ventana-1125.webp 1125w,${raiz}img/ventana-2250.webp 2250w`}),foto)),lado);
document.body.append(V);
const pasa=(ti,...c)=>{$('.v-paso',V)?.remove();const h=X('h2',{id:'v-t',tabindex:-1},junta(ti));lado.append(X('div',{class:'v-paso'},X('div',{},h,X('div',{class:'v-cuerpo'},c))));lado.scrollTop=0;h.focus({preventScroll:true})};

const reglas={
 nombre:v=>v.trim().length>1&&/\p{L}/u.test(v)?'':t('Escribe tu nombre.','Enter your name.'),
 correo:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())?'':t('Revisa tu correo.','Check your email.'),
 tel:v=>!/[^\d\s()+.-]/.test(v)&&/^\d{10,15}$/.test(v.replace(/\D/g,''))?'':t('Escribe un teléfono con lada.','Enter a phone number with area code.')};
function datos(){
 const pinta=i=>{const m=reglas[i.name](i.value);$('#e-'+i.name).textContent=m;m?i.setAttribute('aria-invalid','true'):i.removeAttribute('aria-invalid');return m};
 const campo=(k,s,tipo,auto)=>X('label',{class:'campo'},s,X('input',{name:k,type:tipo,autocomplete:auto,value:D[k],required:true,'aria-describedby':'e-'+k,al:{input:e=>{D[k]=e.target.value;if(e.target.getAttribute('aria-invalid'))pinta(e.target)}}}),X('span',{class:'err',id:'e-'+k}));
 const bien=()=>{const m=$$('input',f).filter(pinta);m[0]?.focus();return!m.length};
 const f=X('form',{novalidate:true,al:{submit:e=>{e.preventDefault();if(bien())cuando()}}},campo('nombre',t('Nombre','Name'),'text','name'),campo('correo',t('Correo','Email'),'email','email'),campo('tel',t('Teléfono','Phone'),'tel','tel'),
  X('div',{class:'acciones'},X('button',{class:'boton'},P[tema].b),texto(t('Prefiero WhatsApp','I prefer WhatsApp'),()=>{if(bien()){limpia();mensaje(1)}})),
  X('p',{class:'nota'},t('Al continuar aceptas el ','By continuing you accept the '),X('a',{href:raiz+t('privacidad.html','en/privacy.html'),target:'_blank',rel:'noopener'},t('aviso de\u00a0privacidad','privacy\u00a0notice')),'.'));
 pasa(P[tema].t,X('p',{},P[tema].p),f)}

/* flechas del teclado dentro de días y horas; Tab entra una vez a cada grupo */
const flechas=(g,ancho)=>g.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1,ArrowDown:ancho(),ArrowUp:-ancho()}[e.key];if(!d)return;e.preventDefault();const b=$$('button',g);let i=b.indexOf(document.activeElement)+d;while(b[i]&&b[i].disabled)i+=d;if(b[i]){b.forEach(x=>x.tabIndex=x===b[i]?0:-1);b[i].focus()}});
const entra=g=>{const v=$$('button:not(:disabled)',g),p=v.find(b=>b.getAttribute('aria-pressed')==='true')||v[0];$$('button',g).forEach(b=>b.tabIndex=b===p?0:-1)};
const marca=(g,b)=>$$('button',g).forEach(x=>{x.setAttribute('aria-pressed',x===b);x.tabIndex=x===b?0:-1});
const [aa,mm,dd]=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Mexico_City'}).format(new Date).split('-').map(Number),hoy=new Date(aa,mm-1,dd),tope=new Date(aa,mm-1,dd+180);
const liga=()=>{const u=C[/boda|evento/.test(tema)?'eventos':'mesas'][EN?'en':'es'];try{return new URL(u).protocol==='https:'?u:''}catch(e){return''}};
const lista=(k,s,o)=>X('label',{class:'campo'},s,(()=>{const e=X('select',{name:k,al:{change:x=>D[k]=x.target.value}},o.map(([v,z])=>X('option',{value:v,selected:D[k]===v},z)));return e})());
function cuando(){
 const Q=P[tema],pie=b=>X('div',{class:'acciones fija'},b,texto(t('Prefiero WhatsApp','I prefer WhatsApp'),()=>{limpia();mensaje(2)}),texto(t('Regresar','Back'),datos)),u=liga();
 if(u){pasa(Q.q(nom()),X('iframe',{src:u,title:t('Calendario','Calendar')}),pie(boton(t('Ya elegí','I have chosen'),()=>{limpia();D.real=true;mensaje(2)})));return}
 const er=X('span',{class:'err',role:'alert'}),nm=X('span',{'aria-live':'polite'}),gd=X('div',{class:'dias',role:'group','aria-label':t('Día','Day')}),gh=X('div',{class:'horas',role:'group','aria-label':t('Hora','Time')});
 const fl=(n,v,p)=>{const b=X('button',{type:'button','aria-label':v,al:{click:()=>{vista+=n;mes()}}});b.innerHTML=`<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${p}"/></svg>`;return b},an=fl(-1,t('Mes anterior','Previous month'),'M10 2 4 8l6 6'),si=fl(1,t('Mes siguiente','Next month'),'m6 2 6 6-6 6');
 const mes=()=>{const f=new Date(aa,mm-1+vista,1),y=f.getFullYear(),m=f.getMonth(),n=new Date(y,m+1,0).getDate(),s=L(f,{month:'long'}),ini=EN?f.getDay():(f.getDay()+6)%7;nm.textContent=s[0].toUpperCase()+s.slice(1)+' '+y;
  gd.replaceChildren(...(EN?'SMTWTFS':'LMMJVSD').split('').map(l=>X('span',{'aria-hidden':'true'},l)));
  for(let d=1;d<=n;d++){const x=new Date(y,m,d),b=X('button',{type:'button','aria-label':fecha(x),'aria-pressed':String(+x===+D.dia&&!!D.dia),disabled:x<=hoy||x>tope,al:{click:()=>{D.dia=x;er.textContent='';marca(gd,b)}}},String(d));if(d===1)b.style.gridColumn=ini+1;gd.append(b)}
  an.disabled=vista===0;si.disabled=new Date(y,m+1,1)>tope;if(document.activeElement===document.body||document.activeElement?.disabled)(si.disabled?an:si).focus();entra(gd)};
 if(!vista&&new Date(aa,mm-1,dd+1).getMonth()!==mm-1)vista=1;
 gh.append(...Q.h.map(h=>{const b=X('button',{type:'button','aria-pressed':String(D.hora===h),al:{click:()=>{D.hora=h;er.textContent='';marca(gh,b)}}},hora(h).replace(' ','\u00a0'));return b}));
 flechas(gd,()=>7);flechas(gh,()=>getComputedStyle(gh).gridTemplateColumns.split(' ').length);entra(gh);mes();
 const extra=tema==='mesa'?lista('personas',t('Personas','Guests'),Array.from({length:18},(_,i)=>[String(i+1),String(i+1)])):tema==='especial'?X('div',{class:'pares'},
  lista('mesa',t('Mesa','Table'),[['',t('Ayúdame a elegir','Help me choose')],['La Cueva del Amor','La Cueva del Amor'],['Love Terrace','Love Terrace'],['Sunset Love','Sunset Love'],['Sky Love','Sky Love']]),
  lista('ocasion',t('Ocasión','Occasion'),[['',t('Solo porque sí','Just because')],[t('Pedida','Proposal'),t('Pedida','Proposal')],[t('Aniversario','Anniversary'),t('Aniversario','Anniversary')],[t('Cumpleaños','Birthday'),t('Cumpleaños','Birthday')]])):null;
 pasa(Q.q(nom()),X('p',{class:'nota',style:'margin:0'},t('Calendario de ejemplo','Sample calendar')),X('div',{class:'mes'},an,nm,si),X('div',{class:'cuando'},gd,gh),extra,er,pie(boton(t('Continuar','Continue'),()=>{if(D.dia&&D.hora){D.real=false;mensaje(2)}else er.textContent=D.dia?t('Elige una hora.','Choose a time.'):t('Elige un día.','Choose a day.')})))}

const escribe=()=>{const c=t(` Mi correo es ${D.correo.trim()} y mi teléfono, ${D.tel.trim()}.`,` My email is ${D.correo.trim()} and my phone is ${D.tel.trim()}.`),h=t(`Hola, soy ${D.nombre.trim()}. `,`Hi, I’m ${D.nombre.trim()}. `),si=D.dia&&D.hora,f=si&&fecha(D.dia),o=si&&hora(D.hora),r=D.real?t(' Ya elegí la fecha en su calendario.',' I have chosen the date in your calendar.'):'';let q;
 if(tema==='mesa')q=si?t(`Quiero una mesa el ${f} a las ${o} para ${D.personas} ${D.personas==='1'?'persona':'personas'}.`,`I’d like a table on ${f} at ${o} for ${D.personas}.`):t('Quiero reservar una mesa en Le Kliff.','I’d like to book a table at Le Kliff.');
 else if(tema==='especial'){const m=D.mesa||t('una mesa especial','a special table');q=si?t(`Me interesa ${m} el ${f} a las ${o}.`,`I’m interested in ${m} on ${f} at ${o}.`)+(D.ocasion?t(` Ocasión: ${D.ocasion}.`,` Occasion: ${D.ocasion}.`):''):t('Me interesa una mesa especial en Le Kliff.','I’m interested in a special table at Le Kliff.')}
 else{q=tema==='boda'?t('Quiero hablar de mi boda.','I’d like to talk about my wedding.'):t('Quiero hablar de mi evento.','I’d like to talk about my event.');if(si)q+=t(` Mi horario: ${f}, ${o}.`,` My time: ${f}, ${o}.`)}
 return h+q+r+c};
function mensaje(n){if(n)ultimo=n;const s=escribe(),cita=D.dia&&D.hora?`${fecha(D.dia)}, ${hora(D.hora)}`:'';
 pasa(t(`Falta un paso${nom()}`,`One more step${nom()}`),X('p',{},t('Envíanos tu solicitud por WhatsApp para confirmarla.','Send us your request on WhatsApp to confirm it.')),X('p',{class:'nota'},s.replace(D.tel.trim(),D.tel.trim().replace(/ /g,'\u00a0'))),
  X('div',{class:'acciones'},X('a',{class:'boton',href:`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(s)}`,target:'_blank',rel:'noopener',al:{click:()=>{try{sessionStorage.setItem('cita',JSON.stringify({cita,s,n:nom()}))}catch(e){}setTimeout(()=>{location.href=raiz+t('gracias.html','en/thank-you.html')},500)}}},t('Enviar por WhatsApp','Send on WhatsApp')),texto(t('Regresar','Back'),ultimo===2?cuando:datos)))}
addEventListener('message',e=>{const i=$('iframe',V);if(i&&e.source===i.contentWindow&&e.data?.event==='calendly.event_scheduled'){limpia();D.real=true;mensaje(2)}});

const visible=e=>e&&e.isConnected&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden';
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-cita]');if(!b||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();de=b;const m=b.closest('dialog');if(m){de=$(`[aria-controls="${m.id}"]`);m.close()}
 limpia();vista=0;tema=P[b.dataset.cita]?b.dataset.cita:'mesa';document.documentElement.classList.add('quieta');foto.loading='eager';V.showModal();datos();if(matchMedia('(hover:hover)').matches)$('input',V).focus({preventScroll:true})});
V.addEventListener('close',()=>{document.documentElement.classList.remove('quieta');(visible(de)?de:$$('[data-cita]').find(visible))?.focus({preventScroll:true})});
V.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const f=$$('a[href],button,input,select,iframe',V).filter(x=>!x.disabled&&x.tabIndex>=0&&visible(x)),a=document.activeElement,z=f[f.length-1];
 if(e.shiftKey&&(a===f[0]||a.tagName==='H2')){e.preventDefault();(a===f[0]?z:f[0]).focus()}else if(!e.shiftKey&&a===z){e.preventDefault();f[0].focus()}});

/* gracias */
const G=$('[data-gracias]');if(G){let c={};try{c=JSON.parse(sessionStorage.getItem('cita'))||{}}catch(e){}if(c.n)$('h1').textContent=junta(t('Gracias','Thank you')+c.n);if(c.cita)G.textContent=t(`Tu solicitud: ${c.cita}. Si ya enviaste el WhatsApp, espera nuestra respuesta para confirmar.`,`Your request: ${c.cita}. If you have sent the WhatsApp, please wait for our reply to confirm.`);if(c.s)$('[data-otra]').href=`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(c.s)}`}
})();
