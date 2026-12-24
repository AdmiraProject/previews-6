(function(){
'use strict';
var S=window.SITIO,d=document,$=function(s,r){return(r||d).querySelector(s)},$$=function(s,r){return[].slice.call((r||d).querySelectorAll(s))};
$$('[data-cliente]').forEach(function(e){if(!S.CLIENTES[e.dataset.cliente])e.remove()});
var lista=$('.lista');if(lista&&!$('li',lista)){var otro=$('.otro',lista);if(otro){lista.replaceChildren(otro);lista.style.paddingTop='120px'}else lista.remove();lista=null}
if(!Object.keys(S.CLIENTES).some(function(k){return S.CLIENTES[k]}))$$('a[href$="#clientes"]').forEach(function(a){a.remove()});

/* cada foto respira despacio la primera vez que se ve */
if('IntersectionObserver'in window){var ob=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('anda');ob.unobserve(e.target)}})},{threshold:.02});$$('.foto').forEach(function(f){ob.observe(f)})}

/* cabecera y lista, con el scroll normal de la página */
var cab=$('.cab'),ult=scrollY,fil=lista?$$('li a',lista):[],pza=lista?$$('.marco>*',lista):[],act=-1,mov=matchMedia('(max-width:899px)');
function pon(i){if(i===act)return;act=i;fil.forEach(function(f,k){f.classList.toggle('va',k===i)});pza.forEach(function(p,k){p.classList.toggle('va',k===i)})}
function mira(){var y=scrollY;
 if(Math.abs(y-ult)>4||y<10){cab.classList.toggle('fuera',y>ult&&y>60);ult=y}
 var f=$$('.foto:not(.clara)').some(function(s){var b=s.getBoundingClientRect();return b.top<=30&&b.bottom>30});cab.classList.toggle('oscura',!f);
 if(fil.length){var c=mov.matches?innerHeight*.62:innerHeight*.52,n=0;fil.forEach(function(a,k){if(a.getBoundingClientRect().top<=c)n=k});pon(n)}}
var toca=0;function alScroll(){if(!toca){toca=1;requestAnimationFrame(function(){toca=0;mira()})}}
addEventListener('scroll',alScroll,{passive:true});addEventListener('resize',alScroll);mira();

/* menú */
function trampa(c,e){if(e.key!=='Tab')return;var f=$$('a[href],button,input,select,iframe',c).filter(function(x){return x.offsetParent&&!x.disabled}),p=f[0],u=f[f.length-1];if(!p)return;if(e.shiftKey&&(d.activeElement===p||!f.includes(d.activeElement))){e.preventDefault();u.focus()}else if(!e.shiftKey&&d.activeElement===u){e.preventDefault();p.focus()}}
var menu=$('#menu'),bm=$('.abre');
function abreMenu(a){menu.hidden=!a;bm.setAttribute('aria-expanded',a);d.body.style.overflow=a?'hidden':'';(a?$('.cierra',menu):bm).focus()}
bm.addEventListener('click',function(){abreMenu(true)});$('.cierra',menu).addEventListener('click',function(){abreMenu(false)});
$$('nav a',menu).forEach(function(a){a.addEventListener('click',function(){abreMenu(false)})});

/* cotización en tres pasos */
var pop=$('#popup'),pasos=$$('.paso',pop),dt={nombre:'',correo:'',tel:'',dia:'',hora:'',espacio:'',num:''},regresa=null;
function abre(n){if(pop.hidden)history.pushState({pop:1},'');regresa=menu.hidden?d.activeElement:bm;if(!menu.hidden)abreMenu(false);pop.hidden=false;d.body.style.overflow='hidden';va(n||1)}
addEventListener('popstate',function(){if(!pop.hidden)oculta()});
function cierra(){if(history.state&&history.state.pop)history.back();else oculta()}
function oculta(){pop.hidden=true;d.body.style.overflow='';if(regresa)regresa.focus({preventScroll:true})}
function va(n){pasos.forEach(function(p){p.hidden=p.dataset.paso!=n});$('.pop-n').textContent='Paso '+n+' de 3';$$('[data-n]').forEach(function(s){s.textContent=dt.nombre.split(' ')[0]});if(n==2)calendario();if(n==3)final();pop.scrollTop=0;var p=pasos[n-1];(n==1?$('input',p):$('h2',p)).focus({preventScroll:true})}
$$('[data-cotizar]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();abre()})});
d.addEventListener('input',function(e){if(e.target.name==='tel'){var v=e.target.value,l=v.replace(/[^\d\s()+.\-]/g,'');if(l!==v)e.target.value=l}});
$('.cierra',pop).addEventListener('click',cierra);pop.addEventListener('mousedown',function(e){if(e.target===pop)cierra()});
d.addEventListener('keydown',function(e){if(!pop.hidden){if(e.key==='Escape')cierra();else trampa($('.pop'),e)}else if(!menu.hidden){if(e.key==='Escape')abreMenu(false);else trampa(menu,e)}});
d.addEventListener('input',function(e){var er=e.target.parentNode.querySelector('.err');if(er&&er.textContent){er.textContent='';e.target.removeAttribute('aria-invalid')}});
function revisa(f){var ok=true,pri=null,v={nombre:[f.nombre.value.trim().length>1,'Escribe tu nombre.'],correo:[/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.correo.value.trim()),'Revisa tu correo.'],tel:[/^[\d\s()+.\-]+$/.test(f.tel.value)&&f.tel.value.replace(/\D/g,'').replace(/^52(?=\d{10}$)/,'').length===10,'Escribe un teléfono de 10 dígitos.']};
 Object.keys(v).forEach(function(k){var i=f[k];i.parentNode.querySelector('.err').textContent=v[k][0]?'':v[k][1];i.setAttribute('aria-invalid',!v[k][0]);if(!v[k][0]){ok=false;pri=pri||i}else dt[k]=i.value.trim()});if(pri)pri.focus();return ok}
pasos[0].addEventListener('submit',function(e){e.preventDefault();if(revisa(pasos[0]))va(2)});
$$('[data-wa3]').forEach(function(b){b.addEventListener('click',function(){if(!pasos[0].hidden&&!revisa(pasos[0]))return;dt.dia=dt.hora='';$$('.cal [aria-checked]').forEach(function(o){o.setAttribute('aria-checked','false')});va(3)})});
$$('[data-atras]').forEach(function(b){b.addEventListener('click',function(){va(+b.dataset.atras)})});
var hecho=false,errCal=$('.err-cal');
function radios(c,xs,k){xs.forEach(function(x){var b=d.createElement('button');b.type='button';b.setAttribute('role','radio');b.setAttribute('aria-checked','false');b.innerHTML=x[0];b.addEventListener('click',function(){dt[k]=x[1];$$('button',c).forEach(function(o){o.setAttribute('aria-checked',o===b)});errCal.textContent=''});c.appendChild(b)});
 c.addEventListener('keydown',function(e){var s={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!s)return;e.preventDefault();var B=$$('button',c),n=B[(B.indexOf(d.activeElement)+s+B.length)%B.length];n.focus();n.click()})}
var citado=false,ultimo='';
addEventListener('message',function(e){if(/^https:\/\/([\w-]+\.)*calendly\.com$/.test(e.origin)&&e.data&&e.data.event==='calendly.event_scheduled'){citado=true;errCal.textContent='';va(3)}});
function calendario(){
 if(S.CALENDAR_URL){var u=new URL(S.CALENDAR_URL),c=$('.cal'),i;u.searchParams.set('name',dt.nombre);u.searchParams.set('email',dt.correo);u.searchParams.set('embed_type','Inline');u.searchParams.set('embed_domain',location.hostname||'bulldogdesign.mx');
  if(u.href===ultimo)return;ultimo=u.href;citado=false;i=d.createElement('iframe');i.title='Calendario';i.src=u.href;c.innerHTML='';c.appendChild(i);return}
 if(hecho)return;hecho=true;
 var D=['dom','lun','mar','mié','jue','vie','sáb'],DL=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'],M=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'],ML=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],xs=[],f=new Date();
 while(xs.length<5){f.setDate(f.getDate()+1);var w=f.getDay();if(w&&w<6&&['25/11','1/0'].indexOf(f.getDate()+'/'+f.getMonth())<0)xs.push([D[w]+'<br>'+f.getDate()+' '+M[f.getMonth()],DL[w]+' '+f.getDate()+' de '+ML[f.getMonth()]])}
 radios($('.dias'),xs,'dia');radios($('.horas'),['10:00','11:30','13:00','16:00','17:00','18:00'].map(function(h){return[h,h]}),'hora')}
pasos[1].addEventListener('submit',function(e){e.preventDefault();if(S.CALENDAR_URL?citado:(dt.dia&&dt.hora))va(3);else errCal.textContent=S.CALENDAR_URL?'Aparta tu horario en el calendario para seguir.':'Elige un horario para seguir.'});
function final(){$('[data-cita]').textContent=(citado?'Tu llamada quedó en el calendario. ':dt.dia?'Tu horario: '+dt.dia+', '+dt.hora+' (horario de ejemplo). ':'')+'Envíanos estos datos por WhatsApp.';$('.paso [data-atras="2"]').textContent=dt.dia?'Cambiar horario':'Elegir horario';
 var t='Hola Bulldog Design, soy '+dt.nombre+'.'+(dt.espacio&&dt.espacio!=='Otro'?' Quiero mobiliario para '+dt.espacio.toLowerCase()+'.':' Quiero cotizar mobiliario.')+(dt.num?' Número de sucursales: '+dt.num.toLowerCase()+'.':'')+(citado?' Ya aparté mi llamada en el calendario.':dt.dia?' Elegí el '+dt.dia+' a las '+dt.hora+'.':'')+' Mi correo es '+dt.correo+' y mi teléfono, '+dt.tel+'.';
 $('.msj').textContent=t;$('[data-enviar]').href='https://wa.me/'+S.WHATSAPP+'?text='+encodeURIComponent(t)}
$$('[data-g]').forEach(function(s){s.addEventListener('change',function(){dt[s.dataset.g]=s.value;final()})});
$('[data-enviar]').addEventListener('click',function(){try{sessionStorage.setItem('bd',JSON.stringify({n:dt.nombre.split(' ')[0],u:this.href}))}catch(e){}setTimeout(function(){location.href='gracias.html'},400)});
var gr=$('[data-gracias]');if(gr){try{var g=JSON.parse(sessionStorage.getItem('bd')||'{}');if(g.n)gr.textContent='Gracias, '+g.n+'.';if(/^https:\/\/wa\.me\//.test(g.u||''))$('[data-seguir]').href=g.u}catch(e){}}
var fc=$('.f-contacto');if(fc)fc.addEventListener('submit',function(e){e.preventDefault();if(!revisa(fc))return;['nombre','correo','tel'].forEach(function(k){pasos[0][k].value=dt[k]});abre(2)});
})();
