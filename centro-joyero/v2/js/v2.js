(()=>{const m=document.getElementById('menu'),a=document.querySelector('[aria-controls=menu]');
a.setAttribute('aria-haspopup','dialog');
a.addEventListener('click',e=>{e.preventDefault();m.showModal()});
m.addEventListener('click',e=>{const x=e.target.closest('.cierra,nav a');if(!x)return;if(x.matches('.cierra'))e.preventDefault();m.close()});
if(matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver'in window))return;
const o=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('espera');o.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.foto:not(.portada),.par').forEach(s=>{if(s.getBoundingClientRect().top>innerHeight){s.classList.add('espera');o.observe(s)}})})();
