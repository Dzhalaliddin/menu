/* Анимации сайта. Данные меню здесь не меняются. */
(()=>{const H=document.documentElement,q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ORN='<svg class="orn2" viewBox="0 0 420 44" aria-hidden="true">'+['M210 40L218 30L210 20L202 30Z','M210 20V8','M222 30C232 6 268 0 276 18C282 34 258 42 254 28C252 19 264 16 266 23','M198 30C188 6 152 0 144 18C138 34 162 42 166 28C168 19 156 16 154 23','M284 30H420','M136 30H0'].map(d=>`<path pathLength="1" d="${d}"/>`).join('')+'</svg>';
if(!calm)H.classList.add('fx');
/* сундук */
if(H.classList.contains('intro')){try{sessionStorage.sq=1}catch(e){}
 const c=document.createElement('div');c.id='chest';c.innerHTML='<div class="ray"></div><div class="lid"></div><div class="box"></div><div class="mk"><img src="img/logo.png" alt="">'+ORN+'</div>';document.body.append(c);
 const open=()=>H.classList.remove('intro'),end=()=>{open();c.remove()};setTimeout(open,1250);setTimeout(end,2450);c.onclick=end}
if(!q('#mn'))return;
const mn=q('#mn'),hero=q('.hero'),fan=q('#fan');
/* появление разделов и карточек: один раз, коротко; после поиска и перехода по разделам всё показано сразу */
const io=new IntersectionObserver(es=>{let n=0;es.forEach(e=>{if(e.isIntersecting){if(e.target.matches('.cd'))e.target.style.setProperty('--rd',Math.min(n++,4)*45+'ms');e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px 4% 0px'});
window.fxShow=()=>{mn.classList.add('now');qa('#mn .sc:not(.in),#mn .cd:not(.in)').forEach(e=>{e.classList.add('in');io.unobserve(e)});requestAnimationFrame(()=>requestAnimationFrame(()=>mn.classList.remove('now')))};
window.fxBind=all=>{qa('#mn .sc').forEach(s=>{if(!s.querySelector('.orn2'))s.firstElementChild.insertAdjacentHTML('afterend',ORN)});if(all||calm)return fxShow();qa('#mn .sc:not(.in),#mn .cd:not(.in)').forEach(e=>io.observe(e))};fxBind();
/* блюдо добавлено: слегка растёт число в кнопке и кнопка заказа */
const bump=(e,k)=>e.animate([{transform:'scale(1)'},{transform:`scale(${k})`},{transform:'scale(1)'}],{duration:260,easing:'ease-out'});
window.fxAdd=k=>{if(calm)return;const[id,v]=k.split('.');qa(`.pb[data-id="${id}"][data-v="${v}"] b`).forEach(b=>bump(b,1.25));bump(q('#cbb'),1.03)};
/* фото ниже по странице подгружаются заранее, чтобы не появлялись рывком при переходе к разделу */
const net=navigator.connection;if(!net?.saveData&&!/2g|3g/.test(net?.effectiveType||''))addEventListener('load',()=>setTimeout(()=>{const I=qa('#mn img[loading=lazy]');(function f(){I.splice(0,8).forEach(i=>i.loading='eager');if(I.length)setTimeout(f,250)})()},1500));
/* карусель блюд на первом экране */
let cur=0,tm;const cap=document.createElement('div');cap.id='fcap';
const amb=[0,1].map(()=>{const i=document.createElement('img');i.className='amb';i.alt='';q('.hero .hb').after(i);return i});let an=0;
function deck(){const I=[...fan.querySelectorAll('img')],n=I.length;if(!n)return;cur=(cur%n+n)%n;
 I.forEach((e,i)=>{let p=(i-cur+n)%n;if(p>n/2)p-=n;e.dataset.p=Math.max(-2,Math.min(2,p))});
 const x=item(I[cur].dataset.id);if(!x)return;cap.replaceChildren();const b=document.createElement('b'),s=document.createElement('span');b.textContent=nm(x);s.textContent=fm(x[2][0]);cap.append(b,s);if(cap.parentNode!==fan)fan.append(cap);
 if(amb[an].getAttribute('src')!==I[cur].getAttribute('src')){amb[an].classList.remove('on');an^=1;amb[an].src=I[cur].getAttribute('src');amb[an].classList.add('on')}}
const step=d=>{cur+=d;deck();auto()},auto=()=>{clearInterval(tm);if(!calm)tm=setInterval(()=>{if(!document.hidden&&scrollY<hero.offsetHeight&&!q('.mo.on')){cur++;deck()}},3600)};
window.fxDeck=()=>{deck()};deck();auto();
fan.onclick=e=>{const m=e.target.closest('img');if(!m||sw)return;m.dataset.p==='0'?modal(m.dataset.id):step(+m.dataset.p)};
let sx=0,sw=0;fan.addEventListener('pointerdown',e=>{sx=e.clientX;sw=0});addEventListener('pointerup',e=>{if(!sx)return;const d=e.clientX-sx;sx=0;if(Math.abs(d)>40){sw=1;step(d<0?1:-1);setTimeout(()=>sw=0,60)}});
fan.addEventListener('touchend',e=>{if(!sx)return;const d=e.changedTouches[0].clientX-sx;sx=0;if(Math.abs(d)>40){sw=1;step(d<0?1:-1);setTimeout(()=>sw=0,400)}},{passive:true});
fan.addEventListener('dragstart',e=>e.preventDefault());
if(calm)return;
if(matchMedia('(min-width:981px)').matches)hero.addEventListener('mousemove',e=>{fan.style.setProperty('--rx',((e.clientX/innerWidth-.5)*16).toFixed(1));fan.style.setProperty('--ry',((.5-e.clientY/innerHeight)*12).toFixed(1))});
/* параллакс и бегущая строка */
const hc=q('.hc');let ly=scrollY,tick=0,vel=0;const mq=q('#mq').getAnimations?.()[0];
addEventListener('scroll',()=>{vel=Math.min(9,vel+Math.abs(scrollY-ly)/40);ly=scrollY;if(tick)return;tick=1;requestAnimationFrame(()=>{tick=0;const y=scrollY,h=hero.offsetHeight;if(y<h&&innerWidth>980){hc.style.translate=`0 ${y*.28}px`;hc.style.opacity=Math.max(0,1-y/h*1.25);fan.style.translate=`0 ${y*.12}px`}})},{passive:true});
if(mq)setInterval(()=>{vel*=.8;if(vel>.02||mq.playbackRate!==1)mq.playbackRate=vel>.02?1+vel:1},100);
})();
