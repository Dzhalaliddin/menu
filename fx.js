/* Анимации сайта. Данные меню здесь не меняются. */
(()=>{const H=document.documentElement,q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ORN='<svg class="orn2" viewBox="0 0 420 44" aria-hidden="true">'+['M210 40L218 30L210 20L202 30Z','M210 20V8','M222 30C232 6 268 0 276 18C282 34 258 42 254 28C252 19 264 16 266 23','M198 30C188 6 152 0 144 18C138 34 162 42 166 28C168 19 156 16 154 23','M284 30H420','M136 30H0'].map(d=>`<path pathLength="1" d="${d}"/>`).join('')+'</svg>';
if(!calm)H.classList.add('fx');
/* сундук */
if(H.classList.contains('intro')){try{sessionStorage.sq=1}catch(e){}
 const c=document.createElement('div');c.id='chest';c.innerHTML='<div class="ray"></div><div class="lid"></div><div class="box"></div><div class="mk"><img src="img/logo.png" alt="">'+ORN+'</div>';document.body.append(c);
 const open=()=>H.classList.remove('intro'),end=()=>{open();c.remove()};setTimeout(open,1250);setTimeout(end,2450);c.onclick=end}
qa('.cities a>div').forEach(d=>{d.insertAdjacentHTML('beforeend',ORN);d.classList.add('in')});
if(!q('#mn'))return;
const mn=q('#mn'),hero=q('.hero'),fan=q('#fan');
/* появление разделов и карточек */
const io=new IntersectionObserver(es=>{let n=0;es.forEach(e=>{if(e.isIntersecting){if(e.target.matches('.cd'))e.target.style.setProperty('--rd',Math.min(n++,5)*80+'ms');e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -5% 0px'});
const mid=matchMedia('(hover:none)').matches&&!calm?new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('mid',e.isIntersecting)),{rootMargin:'-46% 0px -46% 0px'}):null;
let first=1;function bind(){const fast=!first||calm;first=0;mn.classList.toggle('now',fast);
 qa('#mn .sc').forEach(s=>{s.querySelector('h2').insertAdjacentHTML('afterend',ORN);if(fast)s.classList.add('in');else io.observe(s)});
 qa('#mn .cd').forEach(c=>{if(fast)c.classList.add('in');else io.observe(c);mid&&mid.observe(c)});if(fast)requestAnimationFrame(()=>requestAnimationFrame(()=>mn.classList.remove('now')))}
bind();new MutationObserver(()=>{io.disconnect();mid&&mid.disconnect();bind()}).observe(mn,{childList:true});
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
/* блюдо летит в заказ */
let src=null;document.addEventListener('click',e=>{src=e.target.closest?.('.pb')},true);
const add0=add;add=function(id,v){add0(id,v);const b=src;if(!b||!b.animate)return;const im=b.closest('.cd,.mo')?.querySelector('img'),r=(im||b).getBoundingClientRect(),X=innerWidth/2,Y=innerHeight-46;
 const f=document.createElement(im?'img':'div');if(im)f.src=im.currentSrc||im.src;f.className='fly';const w=im?Math.min(r.width,260):30,h=im?Math.min(r.height,200):30,x0=r.left+r.width/2,y0=r.top+r.height/2;if(!im)f.style.background='radial-gradient(#ffd08a,#ff6a2e)';
 f.style.cssText+=`;width:${w}px;height:${h}px;left:${x0-w/2}px;top:${y0-h/2}px`;document.body.append(f);const dx=X-x0,dy=Y-y0;
 f.animate([{transform:'none',borderRadius:'22px'},{transform:`translate(${dx*.45}px,${dy*.35-130}px) scale(.62) rotate(-10deg)`,borderRadius:'40px',offset:.45},{transform:`translate(${dx}px,${dy}px) scale(.1) rotate(24deg)`,borderRadius:'50%',opacity:.5}],{duration:760,easing:'cubic-bezier(.45,.05,.4,1)'}).onfinish=()=>{f.remove();
  q('#cbb').animate([{scale:1},{scale:1.16},{scale:.96},{scale:1}],{duration:420,easing:'ease-out'});
  for(let i=0;i<14;i++){const s=document.createElement('i');s.className='spk';s.style.left=X+'px';s.style.top=Y+'px';document.body.append(s);const a=Math.PI*(1+Math.random()),d=50+Math.random()*90;s.animate([{transform:'none',opacity:1},{transform:`translate(${Math.cos(a)*d*1.5}px,${Math.sin(a)*d}px) scale(.2)`,opacity:0}],{duration:600+Math.random()*400,easing:'cubic-bezier(.1,.8,.3,1)'}).onfinish=()=>s.remove()}}};
/* фото плавно раскрывается в окно блюда */
let from=null;document.addEventListener('click',e=>{from=e.target.closest?.('.cd')?.querySelector('.im img')||e.target.closest?.('#fan img')},true);
if(document.startViewTransition){const m0=modal;modal=function(id){const a=from;if(!a)return m0(id);H.classList.add('vt');a.style.viewTransitionName='dish';
  const t=document.startViewTransition(()=>{a.style.viewTransitionName='';m0(id);const b=q('#mo img');if(b)b.style.viewTransitionName='dish'});
  t.ready.catch(()=>{});t.finished.finally(()=>{H.classList.remove('vt');const b=q('#mo img');if(b)b.style.viewTransitionName=''})};
 /* тема разливается кругом от кнопки */
 const th=q('#th'),t0=th.onclick;th.onclick=()=>{const r=th.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));H.classList.add('th');
  const t=document.startViewTransition(()=>t0());t.ready.then(()=>H.animate({clipPath:[`circle(0 at ${x}px ${y}px)`,`circle(${R}px at ${x}px ${y}px)`]},{duration:700,easing:'ease-in-out',pseudoElement:'::view-transition-new(root)'})).catch(()=>{});t.finished.finally(()=>H.classList.remove('th'))}}
})();
