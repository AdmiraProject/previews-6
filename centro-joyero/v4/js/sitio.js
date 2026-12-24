(function(){
'use strict';
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var C=window.SELECT,quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,cab=$('.cab'),plenas=$$('.plena');
var antes=scrollY;
function cuadro(){pend=0;var ya=Math.max(0,scrollY);cab.classList.toggle('baja',ya>40);if(Math.abs(ya-antes)>6){cab.classList.toggle('fuera',ya>antes&&ya>400);antes=ya}
  if(!quieto)plenas.forEach(function(plena){var r=plena.getBoundingClientRect(),v=innerHeight;if(r.bottom>0&&r.top<v){var q=(r.top+r.height/2-v/2)/(v+r.height);plena.firstElementChild.style.setProperty('--p',(q*r.height*.07).toFixed(1)+'px')}})}
var pend=0;addEventListener('scroll',function(){if(!pend)pend=requestAnimationFrame(cuadro)},{passive:true});cuadro();
plenas.forEach(function(x){new IntersectionObserver(function(e,o){if(e[0].isIntersecting){x.classList.add('vista');o.disconnect()}},{threshold:.25}).observe(x)});
/* 18 px por segundo, como mide cada línea */
function ritmo(){$$('.linea').forEach(function(l){l.style.setProperty('--t',l.offsetWidth/4/18/(parseFloat(getComputedStyle(document.documentElement).fontSize)/16)+'s')})}
if($('.linea')){ritmo();document.fonts.ready.then(ritmo);$('.pausa').onclick=function(){var q=$('.nombres').classList.toggle('quieta');this.setAttribute('aria-label',q?'Mover los nombres':'Detener los nombres')}}
$$('.turno button').forEach(function(b,i,t){b.onclick=function(){t.forEach(function(x){x.setAttribute('aria-pressed',x===b)});$$('.resena').forEach(function(r,k){r.classList.toggle('si',k===i)})}});

/* cajas */
var menu=$('#menu'),vis=$('#visita-caja'),H=document.documentElement;
function abre(d){d.showModal();H.style.overflow='hidden'}
$$('dialog').forEach(function(d){d.addEventListener('close',function(){if(!$('dialog[open]'))H.style.overflow=''});d.addEventListener('click',function(e){if(e.target===d&&e.clientX<d.getBoundingClientRect().left)d.close()});$('.x',d).onclick=function(){d.close()}});
$('.burger').onclick=function(){abre(menu)};
menu.addEventListener('click',function(e){if(e.target.closest('a'))menu.close()});
var forma=$('#forma'),pasos=$$('.paso',vis),dia=null,hora=null,texto='';
document.addEventListener('click',function(e){var a=e.target.closest('[data-visita]');if(!a)return;e.preventDefault();forma.interes.value=a.dataset.visita||'Conocer las joyerías';ve(0,true);abre(vis);forma.nombre.focus()});
function ve(n,sin){pasos.forEach(function(p,i){p.hidden=i!==n});vis.scrollTop=0;if(!sin)$('h2',pasos[n]).focus()}
var reglas={nombre:[function(v){return v.trim().length>1},'Escribe tu nombre.'],correo:[function(v){return/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())},'Revisa tu correo, por ejemplo ana@correo.com.'],tel:[function(v){var n=v.replace(/\D/g,'').length;return/^[\d\s()+.\-]+$/.test(v)&&n>=10&&n<=13},'Escribe tu teléfono a 10 dígitos, sin letras.']};
function revisa(k){var i=forma[k],ok=reglas[k][0](i.value),em=$('#e-'+k);i.setAttribute('aria-invalid',!ok);em.textContent=ok?'':reglas[k][1];return ok}
Object.keys(reglas).forEach(function(k){forma[k].addEventListener('input',function(){if(this.getAttribute('aria-invalid')==='true')revisa(k)})});
function valida(){var m=Object.keys(reglas).filter(function(k){return!revisa(k)});if(m.length)forma[m[0]].focus();return!m.length}
forma.onsubmit=function(e){e.preventDefault();if(!valida())return;if(C.calendario){window.open(C.calendario,'_blank','noopener');listo(false)}else ve(1)};
$$('[data-directo]').forEach(function(b){b.onclick=function(){if(forma.nombre.value.trim().length<2){ve(0,true);revisa('nombre');forma.nombre.focus();return}listo(false)}});
$$('[data-paso]').forEach(function(b){b.onclick=function(){ve(+b.dataset.paso)}});
var MES='enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' '),SEM='domingo lunes martes miércoles jueves viernes sábado'.split(' '),hoy=new Date(),vm=0;hoy.setHours(0,0,0,0);
function calendario(){var f=new Date(hoy.getFullYear(),hoy.getMonth()+vm,1),y=f.getFullYear(),m=f.getMonth(),n=new Date(y,m+1,0).getDate(),h='LMMJVSD'.split('').map(function(d){return'<span aria-hidden="true">'+d+'</span>'}).join('');
  for(var i=0;i<(f.getDay()+6)%7;i++)h+='<i></i>';
  for(var d=1;d<=n;d++){var x=new Date(y,m,d);h+='<button type="button" data-d="'+[y,m,d]+'" aria-label="'+SEM[x.getDay()]+' '+d+' de '+MES[m]+'" aria-pressed="'+(!!dia&&+dia===+x)+'"'+(x<=hoy?' disabled':'')+'>'+d+'</button>'}
  $('.dias').innerHTML=h;$('.mes span').textContent=MES[m].charAt(0).toUpperCase()+MES[m].slice(1)+' '+y;$('[data-mes="-1"]').disabled=vm===0;$('[data-mes="1"]').disabled=vm===2}
$$('[data-mes]').forEach(function(b){b.onclick=function(){vm+=+b.dataset.mes;calendario()}});
$('.dias').onclick=function(e){var b=e.target.closest('button');if(!b||b.disabled)return;var p=b.dataset.d.split(',');dia=new Date(+p[0],+p[1],+p[2]);$$('.dias button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});puede()};
$('.horas').innerHTML=['11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00'].map(function(t){return'<button type="button" aria-pressed="false">'+t+'</button>'}).join('');
$('.horas').onclick=function(e){var b=e.target.closest('button');if(!b)return;hora=b.textContent;$$('.horas button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});puede()};
function puede(){$('#sigue').disabled=!(dia&&hora)}
$('#sigue').onclick=function(){listo(true)};
var de=0;
function listo(con){de=con?1:0;var f=forma,q=f.interes.value,c=f.correo.value.trim(),t=f.tel.value.trim();
  texto='Hola, soy '+f.nombre.value.trim()+'. Quiero visitar Select Centro Joyero'+(con?' el '+SEM[dia.getDay()]+' '+dia.getDate()+' de '+MES[dia.getMonth()]+' a las '+hora:'')+'. Me interesa: '+q.charAt(0).toLowerCase()+q.slice(1)+'.'+(c?' Mi correo: '+c+'.':'')+(t?' Mi teléfono: '+t+'.':'');
  $('.mensaje').textContent=texto;$('#enviar').href='https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(texto);ve(2)}
$('#regresa3').onclick=function(){ve(de)};
$('#enviar').addEventListener('click',function(){setTimeout(function(){location.href='gracias.html'},400)});
calendario();
})();
