(function(){
var d=document,h=d.documentElement,$=function(s){return [].slice.call(d.querySelectorAll(s))};
var calm=matchMedia('(prefers-reduced-motion:reduce)');
/* each rule draws once near the bottom of the window; type and photos a little later */
function watch(list,edge){var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting||e.boundingClientRect.top<0){e.target.classList.add('on');o.unobserve(e.target)}})},{rootMargin:'0px 0px -'+edge+'% 0px'});list.forEach(function(e){o.observe(e)})}
watch($('.r.h,.r.v'),10);watch($('.r:not(.h):not(.v),.f'),15);
/* the rail ends on the first rule whatever the title wraps to */
var rail=d.querySelector('.courses>.v'),first=d.querySelector('.c');
function fit(){if(rail&&first)rail.style.height=first.offsetTop+'px'}
fit();addEventListener('resize',fit);if(d.fonts)d.fonts.ready.then(fit);
/* scroll: photos drift, coloured squares step across the paper, header button arrives */
var pics=$('.pic img'),band=d.querySelector('.band'),cta=d.getElementById('cta'),end=d.querySelector('.cierre')||d.querySelector('.pie'),wide=matchMedia('(min-width:768px)');
var sq=$('.grid b:not(.m)'),path=[[[0,0],[0,1],[1,1],[1,2],[1,3]],[[0,0],[1,0],[1,1],[1,2],[1,3]],[[0,0],[0,-1],[1,-1],[1,0],[2,0]]],busy=0;
function tick(){busy=0;var v=innerHeight;
 if(cta)h.classList.toggle('past',cta.getBoundingClientRect().bottom<0);
 if(end)h.classList.toggle('cerca',end.getBoundingClientRect().top<v);
 if(calm.matches)return;
 pics.forEach(function(i){var b=i.parentNode.getBoundingClientRect();if(b.bottom>-50&&b.top<v+50)i.style.setProperty('--p',(1-2*(v-b.top)/(v+b.height)).toFixed(3)*1)});
 if(band&&wide.matches){var s=Math.max(0,Math.min(4,Math.floor(scrollY/(band.offsetTop+band.offsetHeight)*6)));sq.forEach(function(b,i){var p=path[i][s];b.style.translate=p[0]*100+'% '+p[1]*100+'%'})}}
addEventListener('scroll',function(){if(!busy){busy=1;requestAnimationFrame(tick)}},{passive:true});addEventListener('resize',tick);tick();
/* voices: old lines leave upwards, the new ones rise .2 s later; only the reader moves them */
var vs=$('.voz'),vi=0,vb=$('.mandos button');
function split(p){if(!p.t)p.t=p.textContent;p.textContent='';var w=p.t.split(' ').map(function(x){var e=d.createElement('span');e.textContent=x;p.append(e,' ');return e}),L=[],y=null;
 w.forEach(function(e){if(y===null||Math.abs(e.offsetTop-y)>4){L.push([]);y=e.offsetTop}L[L.length-1].push(e.textContent)});
 p.textContent='';L.forEach(function(l,i){var o=d.createElement('span'),n=d.createElement('span');o.className='ln b';n.textContent=l.join(' ');n.style.transitionDelay=i*.03+'s';o.append(n,' ');p.append(o)})}
function lines(v){return [].slice.call(v.querySelectorAll('.ln>span'))}
function place(v,y){lines(v).forEach(function(n){n.style.transition='none';n.style.transform=y});v.offsetWidth;lines(v).forEach(function(n){n.style.transition=''})}
var vt;function go(k){if(!vs.length)return;clearTimeout(vt);var a=vs[vi],n=(vi+k+vs.length)%vs.length,b=vs[n],ap=a.querySelector('.pic'),bp=b.querySelector('.pic');vi=n;
 vs.forEach(function(v){if(v!==a&&v!==b){v.classList.remove('on');v.style.visibility=''}});
 if(calm.matches){a.classList.remove('on');b.classList.add('on');return}
 split(b.querySelector('blockquote p'));place(b,'translateY(125%)');b.classList.add('on');a.classList.remove('on');a.style.visibility='visible';
 var E=getComputedStyle(h).getPropertyValue('--io'),q=a.querySelector('.quien'),z=b.querySelector('.quien');
 lines(a).forEach(function(x){x.style.transform='translateY(-125%)'});
 q.animate({opacity:[1,0]},{duration:300,fill:'forwards'});z.animate({opacity:[0,1]},{duration:500,delay:500,fill:'both'});
 a.style.zIndex=0;b.style.zIndex=1;bp.animate({clipPath:k>0?['inset(0 0 0 100%)','inset(0)']:['inset(0 100% 0 0)','inset(0)']},{duration:800,easing:E,fill:'both'});
 a.querySelector('blockquote').animate({opacity:[1,1,0]},{duration:800,fill:'forwards'});b.querySelector('blockquote').animate({opacity:[1,1]},{duration:1,fill:'forwards'});
 setTimeout(function(){lines(b).forEach(function(x){x.style.transform='none'})},150);
 vt=setTimeout(function(){a.style.visibility=''},1000)}
function resplit(){vs.forEach(function(v){split(v.querySelector('blockquote p'))})}
if(vs.length&&vb.length){vb[0].onclick=function(){go(-1)};vb[1].onclick=function(){go(1)};
 var box=d.querySelector('.voces ul'),x0=null;box.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});box.addEventListener('touchend',function(e){var k=e.changedTouches[0].clientX-x0;if(Math.abs(k)>50)go(k<0?1:-1)});
 if(d.fonts)d.fonts.ready.then(resplit);var rw=innerWidth;addEventListener('resize',function(){if(innerWidth!==rw){rw=innerWidth;resplit()}})}
/* closing mark: sixteen squares spread on the paper, one cell at a time into place */
var mk=d.querySelector('.marca4');if(mk){var D=[[-1,-1],[4,1],[-2,3],[1,0],[2,2],[-3,-1],[2,4],[-4,1],[3,-3],[-1,3],[-3,-2],[1,3],[1,-2],[3,2],[-2,-4],[1,-3]],B=['violet','lime','orange','green'];
 [].forEach.call(mk.querySelectorAll('b'),function(b,i){b.style.setProperty('--dx',D[i][0]);b.style.setProperty('--dy',D[i][1]);b.style.setProperty('--b','var(--'+B[(i*7+(i>>2))%4]+')');b.style.setProperty('--e',b.className==='l'?'#c0ca64':'#4d59a4')});
 new IntersectionObserver(function(e,o){if(e[0].isIntersecting){mk.classList.add('on');o.disconnect()}},{threshold:.7}).observe(mk)}
/* video loads only when asked */
$('[data-video]').forEach(function(a){a.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey)return;e.preventDefault();var f=d.createElement('iframe'),b=d.createElement('div');b.className='video';f.src='https://www.youtube-nocookie.com/embed/'+a.dataset.video+'?autoplay=1&rel=0';f.title=a.getAttribute('aria-label').replace('Ver el v','V');f.allow='autoplay; encrypted-media; fullscreen';f.allowFullscreen=true;b.append(f);a.replaceWith(b);f.focus()})});
/* menu */
var nav=d.querySelector('.nav'),bt=d.querySelector('.burger');
function menu(o){h.classList.toggle('open',o);bt.setAttribute('aria-expanded',o);bt.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú')}
bt.addEventListener('click',function(){menu(!h.classList.contains('open'))});
d.querySelector('.veil').addEventListener('click',function(){menu(false)});
$('.menu a').forEach(function(a){a.addEventListener('click',function(){menu(false)})});
d.addEventListener('keydown',function(e){if(!h.classList.contains('open'))return;if(e.key==='Escape'){menu(false);bt.focus()}
 if(e.key==='Tab'){var f=[].slice.call(nav.querySelectorAll('a,button')),a=f[0],z=f[f.length-1];if(e.shiftKey&&d.activeElement===a){z.focus();e.preventDefault()}else if(!e.shiftKey&&d.activeElement===z){a.focus();e.preventDefault()}}});
})();
