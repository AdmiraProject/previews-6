/* Motor compartido: peliculas por cuadros al ritmo del scroll.
   <canvas data-seq="carpeta" data-tomas="[[ini,fin,desde,hasta,fx,fy,z],...]" data-tomas-m="...">
   data-tomas-x para pantallas anchas; data-x = ultimo cuadro que existe en grande.
   desde/hasta en alturas de pantalla recorridas; fx,fy = punto que siempre se ve; z = acercamiento extra al final. */
window.ESC=(()=>{'use strict';
const lim=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,raiz=(document.querySelector('script[src$="js/cinta.js"]')||{getAttribute:()=>''}).getAttribute('src').replace('js/cinta.js','');
const alto=()=>innerWidth<768||innerWidth/innerHeight<=1.2;let paso=.16;
/* antes del primer scroll solo baja lo inmediato */
const cerca_=()=>scrollY>8?1.1:.5,abre=self.createImageBitmap&&self.fetch?b=>createImageBitmap(b):null;
/* un cuadro real a la vez, nunca dos encimados. Guarda los archivos, abre solo los que siguen y suelta los que ya pasaron. */
class Cinta{
 constructor(cv){const d=cv.dataset;this.cv=cv;this.x=cv.getContext('2d',{alpha:false});this.n=d.seq;this.S={g:JSON.parse(d.tomas),m:JSON.parse(d.tomasM||d.tomas),x:JSON.parse(d.tomasX||d.tomas)};this.fx=d.x?+d.x:-1;this.modo=null;this.ult='';this.v=null;this.dir=1;this.red=0;
  new IntersectionObserver(([e])=>{this.lista=e.isIntersecting;if(this.lista)this.carga();else if(this.suelta){this.suelta();this.ab={};this.f=null;this.uim=null;const ab=this.ab;this.suelta=()=>{for(const k in ab)ab[k].close&&ab[k].close()}}},{rootMargin:'160% 0px'}).observe(cv.parentNode);addEventListener('scroll',()=>setTimeout(()=>this.baja(),60),{once:true,passive:true})}
 carga(){const m=alto()?'m':this.fx>=0&&innerWidth>1900&&innerWidth/innerHeight>1.7?'x':'g';if(this.modo!==m){this.suelta&&this.suelta();this.modo=m;this.b={};this.ab={};this.pide={};this.ult='';this.seg=this.S[m];this.sg=null;const b=this.b,ab=this.ab;this.suelta=()=>{for(const k in ab)ab[k].close&&ab[k].close();}}this.baja()}
 donde(c){for(const s of this.seg)if(c>=s[0]&&c<=s[1])return s[2]+(c-s[0])/Math.max(1,s[1]-s[0])*(s[3]-s[2]);return 1e3}
 ruta(c){const m=this.modo;return`${raiz}seq/${this.n}${m==='m'?'m':m==='x'&&c<=this.fx?'x':''}/${String(c).padStart(3,'0')}.avif`}
 /* primero lo que esta por verse; de lo lejano solo uno de cada seis */
 baja(){if(!this.lista||!this.seg)return;const v=this.v??this.seg[0][2],ce=cerca_();while(this.red<6){let c=-1,q=1e9;for(const s of this.seg)for(let i=s[0];i<=s[1];i++){if(this.b[i]||this.pide[i])continue;const d=(this.donde(i)-v)*this.dir,k=d>=0?d:-d*2.5,g=(i-s[0])%6===0||i===s[1],p=k<ce?(g?k*.3:k):g&&ce>1?2+k:1e9;if(p<q){q=p;c=i}}if(c<0)break;this.trae(c)}}
 trae(c){const b=this.b,P=this.pide,fin=()=>{this.red--;delete P[c];this.baja()};P[c]=1;this.red++;
  if(abre)fetch(this.ruta(c)).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(x=>{b[c]=x;if(this.b===b)this.abrir()}).catch(()=>{P[c]=2}).finally(()=>{this.red--;if(this.b===b&&P[c]!==2)delete P[c];this.baja()});
  else{const i=new Image;i.src=this.ruta(c);i.decode().then(()=>{b[c]=i;this.ab[c]=i;this.ult=''}).catch(()=>{}).finally(fin)}}
 /* mantiene abiertos los cuadros alrededor del actual, mas hacia donde se mueve */
 abrir(){if(!abre||this.f==null)return;const s=this.sg,ab=this.ab,b=this.b,N=this.tope||16,f=this.f,at=Math.ceil(N*.25),de=N-at,lo=f-(this.dir>0?at:de),hi=f+(this.dir>0?de:at);for(const k in ab)if(ab[k]!==1&&(k<lo-1||k>hi+1)){ab[k].close();delete ab[k]}
  let n=0;for(const k in ab)if(ab[k]===1)n++;const L=[];for(let i=Math.max(0,Math.ceil(lo));i<=hi;i++)if(b[i]&&!ab[i])L.push(i);L.sort((p,q)=>Math.abs(p-f)-Math.abs(q-f));
  for(const c of L){if(n>=4)break;n++;ab[c]=1;abre(b[c]).then(m=>{if(this.ab!==ab){m.close();return}ab[c]=m;if(!this.tope)this.tope=Math.max(9,Math.min(26,Math.floor(26e7/(m.width*m.height*4))));this.ult='';this.abrir()}).catch(()=>{delete ab[c];b[c]=null})}}
 cerca(c,s){const h=k=>k>=s[0]&&k<=s[1]&&this.ab[k]&&this.ab[k]!==1?this.ab[k]:null;for(let d=0;d<=s[1]-s[0];d++){const r=h(c-d*this.dir)||h(c+d*this.dir);if(r)return r}}
 mide(){const w=this.cv.clientWidth,h=this.cv.clientHeight,d=Math.min(devicePixelRatio||1,2,Math.max(1,3840/w)),W=Math.round(w*d),H=Math.round(h*d);if(this.cv.width!==W||this.cv.height!==H){this.cv.width=W;this.cv.height=H;this.ult=''}}
 pon(im,s,u){const x=this.x,W=this.cv.width,H=this.cv.height,a=im.width,b=im.height,k=Math.max(W/a,H/b)*(1+(s[6]??.03)*u),w=a*k,h=b*k;x.drawImage(im,-lim((s[4]??.5)*w-W/2,0,w-W),-lim((s[5]??.5)*h-H/2,0,h-H),w,h)}
 dibuja(v){if(!this.seg)return;this.mide();const s=this.seg.find(q=>v<q[3])||this.seg.at(-1),u=lim((v-s[2])/(s[3]-s[2])),c=Math.round(s[0]+u*(s[1]-s[0]));if(this.v!=null&&Math.abs(v-this.v)>1e-4)this.dir=v>this.v?1:-1;const lejos=this.f!==c;this.v=v;this.sg=s;this.f=c;if(lejos){this.abrir();this.baja()}
  const im=this.cerca(c,s);if(!im)return;const k=im.width+'|'+(this.ab[c]===im?c:-1)+'|'+u.toFixed(4);if(k===this.ult&&this.uim===im)return;this.pon(im,s,u);this.cv.classList.add('ya');this.ult=k;this.uim=im}}
const T=[];let y=scrollY,ta=performance.now(),va=false;
const cuadro=ti=>{const V=innerHeight,z=scrollY,dt=Math.min(120,Math.max(0,ti-ta));ta=ti;paso=1-Math.exp(-dt/95);y+=(z-y)*paso;if(Math.abs(z-y)<.3||Math.abs(z-y)>V*3)y=z;const s=y-z,mo=Math.abs(s)>1.5;for(const f of T)f(e=>e.getBoundingClientRect().top-s,V,mo,dt);requestAnimationFrame(cuadro)};
/* video que se pide y corre solo cerca de la pantalla */
const pelicula=(v,elige,margen='60% 0px')=>{if(!v)return;const pon=()=>{const n=elige();if(v.dataset.n===n)return;v.dataset.n=n;v.poster=`${raiz}img/${n}-inicio.webp`;if(!quieto&&v.dataset.cerca){v.src=`${raiz}video/${n}.mp4`;v.play().catch(()=>{})}};pon();addEventListener('resize',pon);
 new IntersectionObserver(([e])=>{if(quieto)return;if(e.isIntersecting){v.dataset.cerca=1;if(!v.getAttribute('src'))v.src=`${raiz}video/${v.dataset.n}.mp4`;v.play().catch(()=>{})}else v.pause()},{rootMargin:margen}).observe(v)};
return{Cinta,lim,quieto,alto,pelicula,raiz,sigue(f){T.push(f);if(!va){va=true;requestAnimationFrame(cuadro)}}}})();
