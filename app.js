const $=s=>document.querySelector(s),fm=n=>Math.round(n).toLocaleString('ru-RU')+'\u00a0₸';let L='ru',Q='',cart={};
const nm=(x,s)=>{if(s)return x[L=='ru'?1:L=='kz'?0:1];if(L=='ru')return x[0];if(L=='kz')return x[1];for(let c=0;c<C.length;c++){const i=C[c][2].indexOf(x);if(i>=0)return(L=='en'?EN:ZH)[c][i]}},cn=(c,s)=>{if(s)return c[L=='ru'?1:L=='kz'?0:1];if(L=='ru')return c[0];if(L=='kz')return c[1];return(L=='en'?CEN:CZH)[C.indexOf(c)]};
function toast(t){const e=$('#ts');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),1800)}
function card(x,ci,ii){const pr=x[2].map((p,vi)=>`<button class="pb" data-v="${vi}">${x[3]?x[3][vi]+' · ':''}${fm(p)}<b>+</b></button>`).join('');
 return`<article class="cd" style="--d:${Math.min(ii,8)*45}ms" data-c="${ci}" data-i="${ii}"><div class="im ${x[4]?'':'no'}">${x[4]?`<img loading="lazy" src="${PH[x[4]]}" alt="">`:'<i class="orn"></i>'}</div><div class="bd"><h3>${nm(x)}</h3><p>${nm(x,1)}</p><div class="pr">${pr}</div></div></article>`}
function draw(){const q=Q.trim().toLowerCase();let h='';
 C.forEach((c,ci)=>{const k=c[2].map((x,ii)=>[x,ii]).filter(([x])=>!q||(x[0]+' '+x[1]+' '+nm(x)).toLowerCase().includes(q)).map(([x,ii])=>card(x,ci,ii)).join('');if(k)h+=`<section class="sc" id="c${ci}"><h2>${cn(c)}<small>${cn(c,1)}</small></h2><div class="gd">${k}</div></section>`});
 $('#mn').innerHTML=h||'<div class="em">Ничего не найдено</div>';
 $('#cn').innerHTML=C.map((c,ci)=>$('#c'+ci)?`<button data-c="${ci}">${cn(c)}</button>`:'').join('');spy.c=0;spy()}
function go(el){scrollTo({top:el.getBoundingClientRect().top+scrollY-130,behavior:'smooth'})}
function spy(){const ss=[...document.querySelectorAll('.sc')];let cur=null;ss.forEach(s=>{if(s.getBoundingClientRect().top<200)cur=s.id.slice(1)});if(cur===spy.c)return;spy.c=cur;document.querySelectorAll('#cn button').forEach(b=>{const on=b.dataset.c==cur;b.classList.toggle('on',on);if(on){const l=b.offsetLeft-(cn_.clientWidth-b.offsetWidth)/2;cn_.scrollTo?cn_.scrollTo({left:l,behavior:'smooth'}):cn_.scrollLeft=l}})}
function add(c,i,v){const k=c+'.'+i+'.'+v;cart[k]=(cart[k]||0)+1;bar();toast('Добавлено: '+nm(C[c][2][i]).replace(/[«»]/g,''))}
function bar(){let n=0,s=0;for(const k in cart){const[c,i,v]=k.split('.'),x=C[c][2][i];n+=cart[k];s+=cart[k]*x[2][v]}$('#cb').classList.toggle('on',n>0);$('#cbb').textContent='Мой заказ · '+n+' · '+fm(s);if($('#dw').classList.contains('on'))lst()}
function lst(){let s=0,h='';for(const k in cart){const[c,i,v]=k.split('.'),x=C[c][2][i],p=x[2][v];s+=cart[k]*p;h+=`<div class="ln"><span>${nm(x)}<i>${x[3]?x[3][v]+' · ':''}${fm(p)}</i></span><div class="q"><button data-k="${k}" data-d="-1">−</button>${cart[k]}<button data-k="${k}" data-d="1">+</button></div></div>`}
 $('#ls').innerHTML=h||'<p class="em" style="padding:30px 0">Пока пусто</p>';const sv=Math.round(s*.15);$('#tt').innerHTML=s?`<div><span>Блюда</span><span>${fm(s)}</span></div><div><span>Обслуживание 15%</span><span>${fm(sv)}</span></div><div class="g"><span>Итого</span><span>${fm(s+sv)}</span></div>`:''}
function dw(o){$('#dw').classList.toggle('on',o);$('#ov').classList.toggle('on',o);if(o)lst();$('#mo').classList.remove('on')}
function modal(c,i){const x=C[c][2][i];$('#mo').innerHTML=`<button class="x" id="mx">✕</button>${x[4]?`<img src="${PH[x[4]]}" alt="">`:''}<div class="bd"><h3>${nm(x)}</h3><p style="font-size:14px">${nm(x,1)}</p><p style="font-size:12px;color:var(--mu)">${cn(C[c])} · ${cn(C[c],1)}</p><div class="pr">${x[2].map((p,v)=>`<button class="pb" data-v="${v}" data-c="${c}" data-i="${i}">${x[3]?x[3][v]+' · ':''}${fm(p)}<b>+</b></button>`).join('')}</div></div>`;$('#mo').classList.add('on');$('#ov').classList.add('on')}
$('#mn').onclick=e=>{const a=e.target.closest('.cd');if(!a)return;const c=+a.dataset.c,i=+a.dataset.i,b=e.target.closest('.pb');b?add(c,i,+b.dataset.v):modal(c,i)};
$('#mo').onclick=e=>{if(e.target.id=='mx'){$('#mo').classList.remove('on');$('#ov').classList.remove('on')}const b=e.target.closest('.pb');if(b)add(+b.dataset.c,+b.dataset.i,+b.dataset.v)};
$('#ov').onclick=()=>{dw(0);$('#mo').classList.remove('on')};$('#cbb').onclick=()=>dw(1);$('#dc').onclick=()=>dw(0);$('#cl').onclick=()=>{cart={};bar();lst()};
$('#ls').onclick=e=>{const b=e.target.closest('button');if(!b)return;cart[b.dataset.k]+=+b.dataset.d;if(cart[b.dataset.k]<1)delete cart[b.dataset.k];bar()};
$('#cp').onclick=()=>{let s=0,t='Sandyq · '+I18N.T(RU)+'\n';for(const k in cart){const[c,i,v]=k.split('.'),x=C[c][2][i];s+=cart[k]*x[2][v];t+=`${cart[k]} × ${nm(x)}${x[3]?' ('+x[3][v]+')':''} — ${fm(cart[k]*x[2][v])}\n`}t+=`${I18N.T('Итого с обслуживанием 15%')}: ${fm(s*1.15)}`;
 const ok=()=>toast('Список скопирован');(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(ok).catch(()=>{const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(e){toast('Не удалось скопировать')}a.remove()})};
const cn_=$('#cn');cn_.onclick=e=>{if(cn_.moved){cn_.moved=0;return}const b=e.target.closest('button');if(b){spy.m=1;go($('#c'+b.dataset.c));setTimeout(()=>spy.m=0,900)}};
cn_.addEventListener('wheel',e=>{const m=cn_.scrollWidth-cn_.clientWidth;if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&((e.deltaY>0&&cn_.scrollLeft<m-1)||(e.deltaY<0&&cn_.scrollLeft>0))){e.preventDefault();cn_.scrollLeft+=e.deltaY}},{passive:false});
$('#al').onclick=()=>cn_.scrollBy({left:-320,behavior:'smooth'});$('#ar').onclick=()=>cn_.scrollBy({left:320,behavior:'smooth'});
let dx=0,ds=0,dd=0;cn_.onmousedown=e=>{dd=1;cn_.moved=0;dx=e.clientX;ds=cn_.scrollLeft;cn_.classList.add('dg')};addEventListener('mouseup',()=>{dd=0;cn_.classList.remove('dg')});addEventListener('mousemove',e=>{if(dd){if(Math.abs(e.clientX-dx)>5)cn_.moved=1;cn_.scrollLeft=ds-(e.clientX-dx)}});
$('#q').oninput=e=>{Q=e.target.value;draw()};
window.onlang=()=>{L=I18N.l;draw();bar();lst();$('#mo').classList.remove('on')};
$('#bq').onclick=()=>CITY=='Shymkent'?location.href='Shymkent-banquet.html':toast('Банкетное меню этого города ещё не добавлено');
$('#city').value=CITY;$('#city').onchange=e=>location.href=e.target.value+'.html';
$('#th').onclick=()=>{const h=document.documentElement,d=h.dataset.theme?h.dataset.theme=='dark':matchMedia('(prefers-color-scheme:dark)').matches;h.dataset.theme=d?'light':'dark';$('#th').textContent=d?'☾':'☀'};
$('#th').textContent=matchMedia('(prefers-color-scheme:dark)').matches?'☀':'☾';
document.addEventListener('mousemove',e=>{const c=e.target.closest&&e.target.closest('.cd');if(!c)return;const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;c.style.setProperty('--mx',x+'px');c.style.setProperty('--my',y+'px');c.style.transform=`perspective(900px) rotateX(${(.5-y/r.height)*6}deg) rotateY(${(x/r.width-.5)*6}deg) translateY(-4px)`});
document.addEventListener('mouseout',e=>{const c=e.target.closest&&e.target.closest('.cd');if(c&&!c.contains(e.relatedTarget))c.style.transform=''});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();const t=document.querySelector(a.getAttribute('href'));if(t)go(t)});
addEventListener('scroll',()=>{if(!spy.m)spy();const h=document.documentElement;$('#pg').style.width=(scrollY/Math.max(1,h.scrollHeight-innerHeight)*100)+'%'},{passive:true});addEventListener('keydown',e=>{if(e.key=='Escape'){dw(0);$('#mo').classList.remove('on');$('#ov').classList.remove('on')}});
$('#lg').src=PH.logo;$('#bq2').onclick=()=>$('#bq').click();
[['#n1',C.reduce((a,c)=>a+c[2].length,0)],['#n2',C.length]].forEach(([q,t])=>{const e=$(q),t0=performance.now();(function f(n){const k=Math.min(1,(n-t0)/1400);e.textContent=Math.round(t*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0)});
$('#fan').innerHTML=[[3,7],[3,4],[14,0]].map(([c,i])=>`<img src="${PH[C[c][2][i][4]]}" data-c="${c}" data-i="${i}" alt="">`).join('');$('#fan').onclick=e=>{const m=e.target.closest('img');if(m)modal(+m.dataset.c,+m.dataset.i)};
const W=C.slice(0,4).flatMap(c=>c[2].map(x=>x[1]));$('#mq').innerHTML=[...W,...W].map(w=>`<span>${w}</span><i>✦</i>`).join('');
const cg=$('#cg');addEventListener('mousemove',e=>{cg.style.opacity=1;cg.style.left=e.clientX+'px';cg.style.top=e.clientY+'px'});
(function(){const c=$('#em'),x=c.getContext('2d');if(!x||matchMedia('(prefers-reduced-motion:reduce)').matches)return;let w,h,ps=[];const rs=()=>{w=c.width=c.offsetWidth;h=c.height=c.offsetHeight};rs();addEventListener('resize',rs);
const mk=r=>({x:Math.random()*w,y:r?Math.random()*h:h+10,v:.3+Math.random()*.9,s:.6+Math.random()*2.2,o:Math.random()*6,a:.3+Math.random()*.6});for(let i=0;i<70;i++)ps.push(mk(1));
(function f(){x.clearRect(0,0,w,h);if(scrollY<innerHeight)ps.forEach((p,i)=>{p.y-=p.v;p.o+=.02;p.x+=Math.sin(p.o)*.4;if(p.y<-10)ps[i]=mk(0);x.beginPath();x.arc(p.x,p.y,p.s,0,7);x.fillStyle=`rgba(255,${120+p.s*30|0},50,${p.a})`;x.shadowBlur=14;x.shadowColor='#ff6a2e';x.fill()});requestAnimationFrame(f)})()})();
draw();
(()=>{const nav=$('#nv'),b=document.createElement('button'),p=document.createElement('aside'),s=document.createElement('div');
b.id='hb';b.textContent='☰';b.setAttribute('aria-label','Выберите город');p.id='side';s.id='shade';
p.innerHTML='<button id="sx0" aria-label="Закрыть">✕</button><h4>Выберите город</h4>'+[...$('#city').options].map(o=>`<a href="${o.value}.html" class="${o.value==CITY?'cur':''}">${{Almaty:'Алматы',Astana:'Астана',Shymkent:'Шымкент',Turkestan:'Туркестан'}[o.value]}</a>`).join('')+'<hr><a href="#c0">Меню</a><a href="#c10">Напитки</a><a href="#c14">На компанию</a>';
nav.prepend(b);document.body.append(s,p);
const open=v=>{p.classList.toggle('on',v);s.classList.toggle('on',v)};
b.onclick=()=>open(true);s.onclick=()=>open(false);p.onclick=e=>{if(e.target.closest('a,#sx0'))open(false)};
addEventListener('keydown',e=>{if(e.key=='Escape')open(false)})})();
(()=>{const w=document.createElement('button');w.className='bt';w.id='wa';w.textContent='Отправить в WhatsApp';$('#cp').before(w);
w.onclick=()=>{let s=0,t='Sandyq · '+RU+'\nЗаказ:\n';for(const k in cart){const[c,i,v]=k.split('.'),x=C[c][2][i],sum=cart[k]*x[2][v];s+=sum;t+=`${cart[k]} × ${x[0]}${x[3]?' ('+x[3][v]+')':''} — ${fm(sum)}\n`}
if(!s)return toast('Пока пусто');t+=`Итого с обслуживанием 15%: ${fm(s*1.15)}`;location.href='https://wa.me/77018512141?text='+encodeURIComponent(t)}})();
(function(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const e=$('#em'),c=document.createElement('canvas'),x=c.getContext('2d');if(!x)return;
c.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none';e.before(c);
const puff=document.createElement('canvas');puff.width=puff.height=256;const g=puff.getContext('2d'),r=g.createRadialGradient(128,128,0,128,128,128);
r.addColorStop(0,'rgba(215,195,180,.55)');r.addColorStop(.5,'rgba(190,165,150,.2)');r.addColorStop(1,'rgba(180,150,135,0)');g.fillStyle=r;g.fillRect(0,0,256,256);
let w,h;const rs=()=>{w=c.width=c.offsetWidth;h=c.height=c.offsetHeight};rs();addEventListener('resize',rs);
const mk=age=>({x:Math.random(),age,v:.0012+Math.random()*.0012,s:120+Math.random()*180,o:Math.random()*6,d:Math.random()<.5?-1:1});
const ps=Array.from({length:innerWidth<700?16:30},()=>mk(Math.random()));
(function f(){requestAnimationFrame(f);if(scrollY>h)return;x.clearRect(0,0,w,h);ps.forEach((p,i)=>{p.age+=p.v;if(p.age>1)ps[i]=p=mk(0);const s=p.s*(.7+p.age*1.6),px=p.x*w+Math.sin(p.o+p.age*5)*50+p.d*p.age*80,py=h+60-p.age*h*.95;
x.globalAlpha=Math.sin(Math.PI*p.age)*.32;x.drawImage(puff,px-s/2,py-s/2,s,s)})})()})();
