(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const raiz=document.documentElement,mov=raiz.classList.contains('mov');
const cab=$('#cab'),fijo=$('#fijo'),menu=$('.cab-menu'),escena=$('#escena'),fija=$('.fija');
const toma=$('.toma'),cuadro=$('.cuadro'),foto=$('.cuadro-img'),frase=$('.frase'),pie=$('.pie'),palabra=$('.palabra span'),fotos=$('.fotos'),f=$$('.f');
/* curva cúbica: x -> y */
const curva=(x1,y1,x2,y2)=>x=>{if(x<=0)return 0;if(x>=1)return 1;let a=0,b=1,t=x;for(let i=0;i<22;i++){const X=3*(1-t)*(1-t)*t*x1+3*(1-t)*t*t*x2+t*t*t;X<x?a=t:b=t;t=(a+b)/2}return 3*(1-t)*(1-t)*t*y1+3*(1-t)*t*t*y2+t*t*t};
const ambos=curva(.42,0,.58,1),entra=curva(.42,0,1,1);
let W,H,total,alto,arriba,lenis;
const gig=$('.gigante h2'),seccion=$('.cursos');let cy=0,ch=0;
const medir=()=>{W=raiz.clientWidth;if(!escena){pinta(true);return}if(gig){const r=seccion.getBoundingClientRect();cy=r.top+scrollY;ch=r.height}H=fija.offsetHeight;alto=escena.offsetHeight;total=alto-H;arriba=escena.offsetTop;pinta(true)};
let antesY=0,ultimo=-1,libre=false;
function pinta(forzar){
  const y=Math.max(0,scrollY);
  if(y===ultimo&&!forzar)return;ultimo=y;
  if(!escena){libre=y>80;cab.classList.toggle('clara',y>40)}
  else if(mov){
    const p=Math.min(y-arriba,alto),m=total/2,ultra=innerWidth/innerHeight>=2.2,a=ambos(ultra?(p/m-.42)/.58:p/m),c=ambos(a);
    const chica=innerWidth<1024,sale=chica?1.12*m:1.1*m,dura=chica?.78*H:.9*m,alta=chica&&innerHeight>innerWidth,lado=innerWidth*(alta?.05:.23),vert=Math.max(0,(H-(innerWidth-2*lado)*(alta?.8:9/16))/2);
    cuadro.style.transform=`scale(${1-.3*a})`;
    cuadro.style.clipPath=c?`inset(${vert*c}px ${lado*c}px)`:'none';
    const o=Math.max(0,ultra?1-p/m/.12:1-1.25*a);frase.style.opacity=o;frase.style.visibility=o?'visible':'hidden';
    fotos.style.transform=`scale(${ultra?1.07-.07*a:1.2-.2*a})`;
    toma.style.transform=`translate3d(0,${-H*entra((p-sale)/dura)}px,0)`;
    /* al cerrarse el cuadro, lo importante de la foto queda al centro */
    if(ultra){/* ventana muy ancha: primero se va el título, luego la foto llena la pantalla y solo entonces se cierra el cuadro, siempre dentro de la foto */
      const w=foto.offsetWidth,e=ambos((p/m-.1)/.32),t=Math.min(0,H/2-.2175*W);
      const g=e<1?w+(1.01*W-w)*e:W*(1.01-.45*c),x=e<1?W-g+.005*W*e:W*(-.005+.225*c),v=e<1?t*e:t*(1-c)+(vert-.0189*W)*c;
      foto.style.scale=g/w;foto.style.setProperty('--v',1-e);foto.style.translate=`${x-(W-w)}px ${v}px`}
    else{foto.style.scale='';foto.style.removeProperty('--v')}
    if(!ultra)foto.style.translate=alta?`0 ${(innerWidth<768?20:17)*c}%`:`0 ${7*c}%`;
    f.forEach((e,i)=>e.style.transform=`translate3d(0,${-1.3*H*entra(chica?(p-sale-.04*i*H)/(dura*1.05):(p-m*(1+.06*i))/(m*(1-.06*i)))}px,0)`);
    palabra.style.transform=`scale(${1-.1*Math.max(0,p)/alto})`;
    libre=o<.25;
    cab.classList.toggle('clara',ultra?o<.5:a>.3);
    /* la segunda palabra baja más lento que la página y pasa detrás de las tarjetas */
    if(gig&&innerWidth>767&&y>cy-2*innerHeight){const q=Math.min(1,Math.max(0,(y+innerHeight-cy)/(innerHeight+ch)));gig.style.transform=`translate3d(0,${(-50+250*q)*parseFloat(getComputedStyle(gig).fontSize)/282}px,0)`}else if(gig&&innerWidth<768)gig.style.transform='';
  }else{const b=pie.getBoundingClientRect().bottom<0;libre=b;cab.classList.toggle('clara',b)}
  if(Math.abs(y-antesY)>4||y<8){cab.classList.toggle('fuera',y>antesY&&y>40);antesY=y}
  /* el botón va y viene con la cabecera, así nunca tapa la lectura */
  fijo.classList.toggle('ver',libre&&!cab.classList.contains('fuera'));
}
if(mov&&window.Lenis){lenis=new Lenis({lerp:.1,anchors:true});lenis.on('scroll',()=>pinta());const c=t=>{lenis.raf(t);requestAnimationFrame(c)};requestAnimationFrame(c)}
addEventListener('scroll',()=>pinta(),{passive:true});
medir();new ResizeObserver(medir).observe(document.body);addEventListener('resize',medir);addEventListener('load',medir);

/* títulos por línea */
if(mov){
  const partir=e=>{const visto=e.classList.contains('vista'),txt=e.dataset.txt||(e.dataset.txt=e.textContent.trim());
    e.textContent='';const ps=txt.split(/ +/).map((t,i)=>{if(i)e.append(' ');const s=document.createElement('span');s.textContent=t;e.append(s);return s});
    const l=[];let y=null;ps.forEach(s=>{if(y===null||Math.abs(s.offsetTop-y)>4){l.push([]);y=s.offsetTop}l.at(-1).push(s.textContent)});
    e.textContent='';l.forEach((t,i)=>{const a=document.createElement('span'),b=document.createElement('span');a.className='linea';a.style.setProperty('--i',i);b.textContent=t.join(' ')+' ';a.append(b);e.append(a)});
    if(visto)e.classList.add('vista')};
  const ver=new IntersectionObserver(x=>x.forEach(i=>{if(i.isIntersecting){i.target.classList.add('vista');ver.unobserve(i.target)}}),{rootMargin:'0px 0px -12% 0px'});
  document.fonts.ready.then(()=>{$$('[data-lineas]').forEach(e=>{partir(e);ver.observe(e)});$$('hr,.tarjetas').forEach(e=>ver.observe(e));
    let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth;$$('[data-lineas]').forEach(partir)}})});
  /* las fotos se asientan al pasar */
  const im=$$('[data-acerca]');let pend=false;
  const asienta=()=>{pend=false;im.forEach(e=>{const r=e.parentElement.getBoundingClientRect();if(!r.height||r.bottom<-200||r.top>innerHeight+200)return;const p=Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight+r.height)));const s=1.1-.1*p;e.style.transform=`translateY(${-(s-1)*50}%) scale(${s})`})};
  addEventListener('scroll',()=>{if(!pend){pend=true;requestAnimationFrame(asienta)}},{passive:true});asienta();
}
/* video de ambiente: carga al acercarse, se detiene fuera de la vista y tiene su botón */
const vid=$('video[data-src]');if(vid&&mov){const b=$('.pausa');let quiso=true;b.hidden=false;
  new IntersectionObserver(x=>x.forEach(i=>{if(i.isIntersecting){if(!vid.src)vid.src=innerWidth<768?vid.dataset.srcChico:vid.dataset.src;if(quiso)vid.play().catch(()=>{})}else vid.pause()}),{rootMargin:'200px 0px'}).observe(vid);
  b.addEventListener('click',()=>{quiso=vid.paused;quiso?vid.play():vid.pause();b.textContent=quiso?'Pausar':'Reproducir';b.setAttribute('aria-pressed',!quiso)})}
/* testimonios en grande, solo cuando alguien los toca */
$$('[data-video]').forEach(b=>b.addEventListener('click',()=>{const d=document.createElement('dialog'),c=document.createElement('button'),f=document.createElement('iframe');
  d.className='cine '+(b.dataset.forma==='alto'?'alto':'cuadro-v');d.setAttribute('aria-label',b.getAttribute('aria-label'));c.type='button';c.textContent='Cerrar';c.onclick=()=>d.close();
  f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.video+'?autoplay=1&rel=0&playsinline=1';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';f.title=b.getAttribute('aria-label');
  d.append(c,f);document.body.append(d);d.addEventListener('click',e=>{if(e.target===d)d.close()});d.addEventListener('close',()=>{d.remove();lenis&&lenis.start();b.focus({preventScroll:true})});lenis&&lenis.stop();d.showModal()}));
addEventListener('agenda',e=>{lenis&&(e.detail?lenis.stop():lenis.start())});
/* menú del teléfono */
const abre=v=>{cab.classList.toggle('abierto',v);menu.setAttribute('aria-expanded',v);menu.setAttribute('aria-label',v?'Cerrar menú':'Abrir menú');lenis&&(v?lenis.stop():lenis.start());document.body.style.overflow=v?'hidden':''};
menu.addEventListener('click',()=>abre(menu.getAttribute('aria-expanded')!=='true'));
$$('.cab-nav a').forEach(a=>a.addEventListener('click',()=>abre(false)));
addEventListener('keydown',e=>{if(e.key==='Escape'&&cab.classList.contains('abierto')){abre(false);menu.focus()}});
/* el teclado siempre encuentra la cabecera */
cab.addEventListener('focusin',()=>cab.classList.remove('fuera'));
})();
