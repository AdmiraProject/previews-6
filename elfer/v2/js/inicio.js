(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],{Cinta,lim,quieto,pelicula,sigue}=ESC;
pelicula($('#film'),()=>{const r=innerWidth/innerHeight,w=innerWidth*Math.min(devicePixelRatio,2);return r<.8?'norte-telefono':r>2?'norte-3840':w>1500?'norte-2560':'norte-1280'},'0px');
pelicula($('#campo'),()=>`jetour-t2-idm-campamento-${innerWidth*devicePixelRatio>1500?2560:1280}`);
if(!quieto){
 const [ca,cf]=$$('canvas[data-seq]').map(c=>new Cinta(c)),cinta=$('#cinta'),som=$('#cinta .sombra'),d1=$('#d1'),d2=$('#d2'),d3=$('#d3'),vale=$('#vale'),an=$('#anillo'),ru=$('#rueda'),vi=$('#visita'),vf=$('#visita .fijo'),noche=$('#noche'),pa=$$('#pasos li'),no=$('#norte'),nl=$$('#norte .linea>span'),lo=$$('.loseta .foto');
 sigue((R,V,mo)=>{const chico=innerWidth<768;
  /* cinta */ const a=-R(cinta)/V;if(a>-1&&a<4.4)ca.dibuja(a,mo);
  const t1=a>.72&&a<1.82,t2=a>2.02&&a<3.3;d1.classList.toggle('si',t1);d2.classList.toggle('si',t2);som.classList.toggle('si',t1||t2);vale.classList.toggle('si',a>.2&&a<1.82);
  /* anillo: abre desde el centro y se detiene alrededor de las letras */ const h=an.offsetHeight,p=lim((V-R(an))/(V+h));if(p>0&&p<1){an.style.clipPath=`inset(0 ${Math.max(0,(chico?15:100)-(chico?75:500)*p)}px round 10px 10px 0 0)`;
   if(chico)ru.style.transform=`rotate(${-180*p}deg) scale(${.8+.4*p})`;else{const q=1-lim(p/.44),e=1-q*q;ru.style.transform=`rotate(${(150*(1-e)).toFixed(2)}deg) scale(${(.42+.58*e).toFixed(4)})`}}
  /* visita */ const b=-R(vi)/V;if(b>-1.2&&b<4.2){cf.dibuja(b,mo);const q=lim(1+b),e=q<.5?2*q*q:1-2*(1-q)*(1-q),i=(1-e)*(chico?16:100);vf.style.clipPath=i>.2?`inset(0 ${i}px round 10px)`:'none';vf.style.transform=e<1?`scale(${1.05-.05*e})`:'none';
   const n=b<.8?0:b<1.55?1:2;pa.forEach((l,j)=>l.classList.toggle('va',j===n));d3.classList.toggle('si',b<(chico?2.35:2.5));noche.style.opacity=lim((b-3)/.4)}
  /* cuarenta anos */ const T=R(no);if(T<V*1.2&&T>-V*2.5)nl.forEach((l,i)=>{const u=lim((V-(T+100)-i*V*.12)/(V*.55));l.style.transform=`translateY(${(105*(1-u)*(1-u)).toFixed(2)}%)`});
  /* duo */ lo.forEach(f=>{const t=f.parentNode.getBoundingClientRect().top;if(t<V*1.1&&t>-V)f.style.setProperty('--z',(1.1-.05*Math.sin(lim((V*1.08-t)/(V*1.16))*Math.PI/2)).toFixed(4))})});
 addEventListener('resize',()=>{for(const c of[ca,cf]){c.carga();c.ult=''}});
}
})();
