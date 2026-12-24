/* cabecera: transparente sobre la portada, blanca al bajar */
const barra=document.querySelector('.barra'),mira=()=>barra.classList.toggle('baja',scrollY>innerHeight*.12);
addEventListener('scroll',mira,{passive:true});mira();
