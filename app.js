const BR=CITY=='Shymkent'?'Sandyq Qainar':'Sandyq';
const $=s=>document.querySelector(s),fm=n=>Math.round(n).toLocaleString('ru-RU')+'\u00a0₸';let L='ru',Q='',cart={};
/* C: [ru, kz, блюда, en, zh, ключ]; блюдо: [ru, kz, цены, объёмы, фото] + id, en, zh, d (скидка %), o (старые цены), n (примечание) */
let C=[];
function setMenu(m){C=m.cats.map(c=>[c.ru,c.kz,m.items.filter(x=>x.c==c.k).map(x=>Object.assign([x.ru,x.kz||x.ru,x.p,x.v||0,x.img?x.img.replace('https://dzhalaliddin.github.io/menu/',''):IMG[x.id]],{id:x.id,en:x.en,zh:ZH[x.id],d:x.d,o:x.o,n:x.n})),c.en,CZH[c.k],c.k]).filter(c=>c[2].length);
 for(const k in cart)if(!at(k))delete cart[k]}
const item=id=>{for(const c of C)for(const x of c[2])if(x.id==id)return x},at=k=>{const[id,v]=k.split('.'),x=item(id);return x&&x[2][v]!=null?[x,+v]:null};
const pick=(l,ru,kz,en,zh)=>l=='ru'?ru:l=='kz'?kz:l=='en'?en||ru:zh||en||ru;
const nm=(x,s)=>s?x[L=='kz'?0:1]:pick(L,x[0],x[1],x.en,x.zh),cn=(c,s)=>s?c[L=='kz'?0:1]:pick(L,c[0],c[1],c[3],c[4]),note=x=>x.n?pick(L,x.n.ru,x.n.kz,x.n.en,x.n.en):'';
const vl=(x,v)=>x[3]&&x[3][v]?I18N.T(x[3][v])+' · ':'',btns=x=>x[2].map((p,v)=>`<button class="pb" data-id="${x.id}" data-v="${v}">${vl(x,v)}${x.o?`<s>${fm(x.o[v])}</s> `:''}${fm(p)}<b>+</b></button>`).join(''),sale=x=>x.d?`<span class="sale">−${x.d}%</span>`:'',nt=x=>note(x)?`<div class="inf">${esc(note(x))}</div>`:'';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function toast(t){const e=$('#ts');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),1800)}
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,el=h=>{const t=document.createElement('template');t.innerHTML=h;return t.content.firstElementChild},put=(p,l)=>{if(l.length!==p.children.length||l.some((e,i)=>p.children[i]!==e))p.replaceChildren(...l)};
function marks(r){(r||document).querySelectorAll('.pb').forEach(b=>{const n=cart[b.dataset.id+'.'+b.dataset.v]||0,e=b.lastElementChild,t=n?String(n):'+';if(e.textContent!==t)e.textContent=t;b.classList.toggle('has',n>0)})}
function card(x){return`<article class="cd" data-id="${x.id}">${sale(x)}<div class="im ${x[4]?'':'no'}">${x[4]?`<img loading="lazy" src="${esc(x[4])}" alt="">`:'<i class="orn"></i>'}</div><div class="bd"><h3>${esc(nm(x))}</h3><p>${esc(nm(x,1))}</p>${nt(x)}<div class="pr">${btns(x)}</div></div></article>`}
const fold=s=>s.toLowerCase().replace(/[әғқңөұүһіё]/g,c=>({'ә':'а','ғ':'г','қ':'к','ң':'н','ө':'о','ұ':'у','ү':'у','һ':'х','і':'и','ё':'е'}[c])).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i');
const CD=new Map(),SC=new Map();
function cardEl(x){const h=card(x),o=CD.get(x.id);if(o&&o._h===h)return o;const n=el(h);n._h=h;if(o){const a=o.querySelector('.im img'),b=n.querySelector('.im img');if(a&&b&&a.getAttribute('src')===b.getAttribute('src'))b.replaceWith(a);if(o.classList.contains('in'))n.classList.add('in')}const i=n.querySelector('.im img');if(i&&!i.complete){i.classList.add('ld');i.onload=i.onerror=()=>i.classList.remove('ld')}CD.set(x.id,n);marks(n);return n}
function draw(){const q=fold(Q.trim()),S=[];
 C.forEach(c=>{const X=c[2].filter(x=>!q||fold(x[0]+' '+x[1]+' '+nm(x)).includes(q));if(!X.length)return;let s=SC.get(c[5]);if(!s){s=el(`<section class="sc" id="c-${c[5]}"><h2></h2><div class="gd"></div></section>`);SC.set(c[5],s)}
  const h=s.firstElementChild,t=`${esc(cn(c))}<small>${esc(cn(c,1))}</small>`;if(h._t!==t){h.innerHTML=t;h._t=t}put(s.lastElementChild,X.map(cardEl));S.push(s)});
 if(S.length)put($('#mn'),S);else $('#mn').innerHTML='<div class="em">Ничего не найдено</div>';
 const r=C.map(c=>$('#c-'+c[5])?`<button data-c="${c[5]}">${esc(cn(c))}</button>`:'').join('');if(cn_._h!==r){cn_.innerHTML=r;cn_._h=r;spy.c=0}window.fxBind&&fxBind(q);spy()}
/* далёкий раздел открывается сразу, прокручиваются только последние 90 точек */
function go(e){window.fxShow&&fxShow();const y=Math.max(0,e.getBoundingClientRect().top+scrollY-130),d=y-scrollY;if(calm)return scrollTo(0,y);if(Math.abs(d)>innerHeight*.8)scrollTo({top:y-Math.sign(d)*90,behavior:'instant'});scrollTo({top:y,behavior:'smooth'})}
function spy(){const ss=[...document.querySelectorAll('.sc')];let cur=null;ss.forEach(s=>{if(s.getBoundingClientRect().top<200)cur=s.id.slice(2)});act(cur)}
function act(cur){if(cur===spy.c)return;spy.c=cur;document.querySelectorAll('#cn button').forEach(b=>{const on=b.dataset.c==cur;b.classList.toggle('on',on);if(on){const l=b.offsetLeft-(cn_.clientWidth-b.offsetWidth)/2;cn_.scrollTo?cn_.scrollTo({left:l,behavior:'smooth'}):cn_.scrollLeft=l}})}
function add(id,v){const k=id+'.'+v;if(!at(k))return;cart[k]=(cart[k]||0)+1;bar();window.fxAdd&&fxAdd(k)}
function bar(){let n=0,s=0;for(const k in cart){const[x,v]=at(k);n+=cart[k];s+=cart[k]*x[2][v]}$('#cb').classList.toggle('on',n>0);if(n)$('#cbb').textContent='Мой заказ · '+n+' · '+fm(s);marks();if($('#dw').classList.contains('on'))lst()}
function lst(){let s=0,h='';for(const k in cart){const[x,v]=at(k),p=x[2][v];s+=cart[k]*p;h+=`<div class="ln"><span>${nm(x)}<i>${vl(x,v)}${fm(p)}</i></span><div class="q"><button data-k="${k}" data-d="-1">−</button><b>${cart[k]}</b><button data-k="${k}" data-d="1">+</button></div></div>`}
 const B=$('#ls'),K=L+Object.keys(cart).map(k=>k+at(k)[0][2]).join();if(h&&B._k===K)B.querySelectorAll('.q b').forEach((b,i)=>b.textContent=Object.values(cart)[i]);else{B.innerHTML=h||'<p class="em" style="padding:30px 0">Пока пусто</p>';B._k=K}const sv=Math.round(s*.15);$('#tt').innerHTML=s?`<div><span>Блюда</span><span>${fm(s)}</span></div><div><span>Обслуживание 15%</span><span>${fm(sv)}</span></div><div class="g"><span>Итого</span><span>${fm(s+sv)}</span></div>`:''}
function dw(o){mk++;$('#dw').classList.toggle('on',o);$('#ov').classList.toggle('on',o);if(o)lst();$('#mo').classList.remove('on')}
let mk=0;async function modal(id){const x=item(id);if(!x)return;const c=C.find(c=>c[2].includes(x)),m=$('#mo'),n=++mk;let im=null;if(x[4]){im=new Image();im.alt='';im.src=x[4];await Promise.race([im.decode().catch(()=>{}),new Promise(r=>setTimeout(r,350))]);if(n!==mk)return}
 m.innerHTML=`<button class="x" id="mx" aria-label="Закрыть">✕</button><div class="bd"><h3>${esc(nm(x))}</h3><p style="font-size:14px">${esc(nm(x,1))}</p><p style="font-size:12px;color:var(--mu)">${esc(cn(c))} · ${esc(cn(c,1))}</p>${nt(x)}<div class="pr">${btns(x)}</div></div>${sale(x)}`;if(im)m.firstElementChild.after(im);m.classList.toggle('tall',!!im&&(!im.naturalWidth||im.naturalHeight>im.naturalWidth));m.scrollTop=0;marks(m);m.classList.add('on');$('#ov').classList.add('on')}
$('#mn').onclick=e=>{const b=e.target.closest('.pb');if(b)return add(b.dataset.id,+b.dataset.v);const a=e.target.closest('.cd');if(a)modal(a.dataset.id)};
$('#mo').onclick=e=>{if(e.target.id=='mx'){$('#mo').classList.remove('on');$('#ov').classList.remove('on')}const b=e.target.closest('.pb');if(b)add(b.dataset.id,+b.dataset.v)};
$('#ov').onclick=()=>{dw(0);$('#mo').classList.remove('on')};$('#cbb').onclick=()=>dw(1);$('#dc').onclick=()=>dw(0);$('#cl').onclick=()=>{cart={};bar();lst()};
$('#ls').onclick=e=>{const b=e.target.closest('button');if(!b)return;cart[b.dataset.k]+=+b.dataset.d;if(cart[b.dataset.k]<1)delete cart[b.dataset.k];bar()};
$('#cp').onclick=()=>{let s=0,t=BR+' · '+I18N.T(RU)+'\n';for(const k in cart){const[x,v]=at(k);s+=cart[k]*x[2][v];t+=`${cart[k]} × ${nm(x)}${x[3]&&x[3][v]?' ('+I18N.T(x[3][v])+')':''} — ${fm(cart[k]*x[2][v])}\n`}t+=`${I18N.T('Итого с обслуживанием 15%')}: ${fm(s*1.15)}`;
 const ok=()=>toast('Список скопирован');(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(ok).catch(()=>{const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(e){toast('Не удалось скопировать')}a.remove()})};
const cn_=$('#cn');cn_.onclick=e=>{if(cn_.moved){cn_.moved=0;return}const b=e.target.closest('button');if(b){spy.m=1;act(b.dataset.c);go($('#c-'+b.dataset.c));setTimeout(()=>{spy.m=0;spy()},600)}};
cn_.addEventListener('wheel',e=>{const m=cn_.scrollWidth-cn_.clientWidth;if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&((e.deltaY>0&&cn_.scrollLeft<m-1)||(e.deltaY<0&&cn_.scrollLeft>0))){e.preventDefault();cn_.scrollLeft+=e.deltaY}},{passive:false});
$('#al').onclick=()=>cn_.scrollBy({left:-320,behavior:'smooth'});$('#ar').onclick=()=>cn_.scrollBy({left:320,behavior:'smooth'});
let dx=0,ds=0,dd=0;cn_.onmousedown=e=>{dd=1;cn_.moved=0;dx=e.clientX;ds=cn_.scrollLeft;cn_.classList.add('dg')};addEventListener('mouseup',()=>{dd=0;cn_.classList.remove('dg')});addEventListener('mousemove',e=>{if(dd){if(Math.abs(e.clientX-dx)>5)cn_.moved=1;cn_.scrollLeft=ds-(e.clientX-dx)}});
$('#q').oninput=e=>{Q=e.target.value;draw()};
window.onlang=()=>{L=I18N.l;draw();window.fxDeck&&fxDeck();bar();lst();$('#mo').classList.remove('on')};
$('#bq').onclick=()=>CITY=='Shymkent'?location.href='Shymkent-banquet.html':toast('Банкетное меню этого города ещё не добавлено');
$('#city').value=CITY;$('#city').onchange=e=>location.href=e.target.value+'.html';
$('#th').onclick=()=>{const h=document.documentElement,d=h.dataset.theme?h.dataset.theme=='dark':matchMedia('(prefers-color-scheme:dark)').matches;h.dataset.theme=d?'light':'dark';try{localStorage.setItem('theme',h.dataset.theme)}catch(e){}$('#th').textContent=d?'☾':'☀'};
$('#th').textContent=(document.documentElement.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'))=='dark'?'☀':'☾';
document.addEventListener('mousemove',e=>{const c=e.target.closest&&e.target.closest('.cd');if(!c)return;const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;c.style.setProperty('--mx',x+'px');c.style.setProperty('--my',y+'px')});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();const t=document.querySelector(a.getAttribute('href'));if(t)go(t)});
addEventListener('scroll',()=>{if(!spy.m)spy();const h=document.documentElement;$('#pg').style.transform=`scaleX(${scrollY/Math.max(1,h.scrollHeight-innerHeight)})`},{passive:true});addEventListener('keydown',e=>{if(e.key=='Escape'){dw(0);$('#mo').classList.remove('on');$('#ov').classList.remove('on')}});
$('#lg').src='img/logo.png';$('#lg').onclick=()=>location.href='index.html';
const KEY='menu_'+CITY,DAY=864e5;let last='';try{const s=JSON.parse(localStorage.getItem(KEY));if(MENU_API&&s&&Date.now()-s.t<DAY)last=JSON.stringify(s.m)}catch(e){}
setMenu(last?JSON.parse(last):SNAP);
$('#bq2').onclick=()=>$('#bq').click();
[['#n1',()=>C.reduce((a,c)=>a+c[2].length,0)],['#n2',()=>C.length]].forEach(([q,g])=>{const e=$(q),t0=performance.now();(function f(n){const t=g();const k=Math.min(1,(n-t0)/1400);e.textContent=Math.round(t*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0)});
function deco(){const g=k=>((C.find(c=>c[5]==k)||[0,0,[]])[2]).filter(x=>x[4]),m=g('main'),f=[m[0],g('party')[0],m[m.length-3],g('desserts')[0],m[4],g('salads')[1],g('bakery')[0]].filter(Boolean);const F=$('#fan'),fh=f.map(x=>`<img src="${esc(x[4])}" data-id="${x.id}" alt="">`).join('');if(F._h!==fh){F.innerHTML=fh;F._h=fh}
 const W=C.slice(0,4).flatMap(c=>c[2].map(x=>x[1])),mh=[...W,...W].map(w=>`<span>${esc(w)}</span><i>✦</i>`).join(''),M=$('#mq');if(M._h!==mh){M.innerHTML=mh;M._h=mh}}
deco();const deco0=deco;deco=function(){deco0();window.fxDeck&&fxDeck()};$('#fan').onclick=e=>{const m=e.target.closest('img');if(m)modal(m.dataset.id)};
/* меню в PDF: сборщик загружается только по нажатию */
let pdfL=0;const ver=(document.currentScript.src.match(/\?v=.*$/)||[''])[0];document.addEventListener('click',e=>{if(!e.target.closest('.pdfb'))return;(pdfL=pdfL||new Promise((ok,no)=>{const s=document.createElement('script');s.src='pdf.js'+ver;s.onload=ok;s.onerror=()=>{pdfL=0;s.remove();no()};document.head.append(s)})).then(()=>SQPDF.run()).catch(()=>toast('Не получилось собрать PDF'))});
/* живое меню из Google Таблицы: цены, скидки, стоп-лист */
let at0=0;function live(){if(!MENU_API||Date.now()-at0<6e4)return;at0=Date.now();fetch(MENU_API+'?city='+CITY.toLowerCase()).then(r=>r.json()).then(m=>{if(m.error||!m.items||!m.items.length)return;try{localStorage.setItem(KEY,JSON.stringify({t:Date.now(),m}))}catch(e){}
 const j=JSON.stringify(m);if(j===last)return;last=j;setMenu(m);draw();deco();bar();$('#n1').textContent=C.reduce((a,c)=>a+c[2].length,0);$('#n2').textContent=C.length}).catch(()=>{at0=0})}
live();document.addEventListener('visibilitychange',()=>{if(!document.hidden)live()});
const cg=$('#cg');addEventListener('mousemove',e=>{cg.style.opacity=1;cg.style.transform=`translate(${e.clientX}px,${e.clientY}px)`});
(function(){const c=$('#em'),x=c.getContext('2d');if(!x||matchMedia('(prefers-reduced-motion:reduce)').matches)return;let w,h,ps=[];const rs=()=>{w=c.width=c.offsetWidth;h=c.height=c.offsetHeight};rs();addEventListener('resize',rs);
const sp=document.createElement('canvas');sp.width=sp.height=32;const sg=sp.getContext('2d'),gr=sg.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,214,140,1)');gr.addColorStop(.22,'rgba(255,150,60,.85)');gr.addColorStop(1,'rgba(255,100,40,0)');sg.fillStyle=gr;sg.fillRect(0,0,32,32);
const mk=r=>({x:Math.random()*w,y:r?Math.random()*h:h+10,v:.3+Math.random()*.9,s:.6+Math.random()*2.2,o:Math.random()*6,a:.3+Math.random()*.6});for(let i=0;i<70;i++)ps.push(mk(1));
(function f(){requestAnimationFrame(f);if(scrollY>innerHeight||document.hidden||window.calmFx)return;x.clearRect(0,0,w,h);ps.forEach((p,i)=>{p.y-=p.v;p.o+=.02;p.x+=Math.sin(p.o)*.4;if(p.y<-10)ps[i]=mk(0);const d=p.s*6;x.globalAlpha=p.a;x.drawImage(sp,p.x-d/2,p.y-d/2,d,d)})})()})();
draw();
(()=>{const nav=$('#nv'),b=document.createElement('button'),p=document.createElement('aside'),s=document.createElement('div');
b.id='hb';b.textContent='☰';b.setAttribute('aria-label','Выберите город');p.id='side';s.id='shade';
p.innerHTML='<button id="sx0" aria-label="Закрыть">✕</button><h4>Выберите город</h4><a class="all" href="index.html"><svg viewBox="0 0 15 12" aria-hidden="true"><path d="M6 1L1 6l5 5M1 6h13"/></svg><span>Все города</span></a>'+[...$('#city').options].map(o=>`<a href="${o.value}.html" class="${o.value==CITY?'cur':''}">${{Almaty:'Алматы',Astana:'Астана',Shymkent:'Шымкент',Turkestan:'Туркестан'}[o.value]}</a>`).join('')+'<button class="pdfb"><svg class="dl" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1v9M4 6.500l4 4 4-4M1.500 11.500V14a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-2.500"/></svg><span>Скачать PDF</span></button><hr><div id="cats"></div>';
nav.prepend(b);document.body.append(s,p);
const open=v=>{p.classList.toggle('on',v);s.classList.toggle('on',v)};
b.onclick=()=>{p.querySelector('#cats').innerHTML=C.map(c=>`<a href="#c-${c[5]}">${esc(cn(c))}</a>`).join('');open(true)};s.onclick=()=>open(false);p.onclick=e=>{if(e.target.closest('a,#sx0,.pdfb'))open(false)};
addEventListener('keydown',e=>{if(e.key=='Escape')open(false)})})();
(()=>{const w=document.createElement('button');w.className='bt';w.id='wa';w.textContent='Отправить в WhatsApp';$('#cp').before(w);
w.onclick=()=>{let s=0,t=BR+' · '+RU+'\nЗаказ:\n';for(const k in cart){const[x,v]=at(k),sum=cart[k]*x[2][v];s+=sum;t+=`${cart[k]} × ${x[0]}${x[3]?' ('+x[3][v]+')':''} — ${fm(sum)}\n`}
if(!s)return toast('Пока пусто');t+=`Итого с обслуживанием 15%: ${fm(s*1.15)}`;location.href='https://wa.me/'+PHONE+'?text='+encodeURIComponent(t)}})();
(function(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const e=$('#em'),c=document.createElement('canvas'),gl=c.getContext('webgl');if(!gl)return;
c.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none';e.before(c);
const hero=c.parentElement;
const VS='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const FS=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 v;uniform float t,a;uniform sampler2D m;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,k=.5;for(int i=0;i<5;i++){s+=k*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;k*=.5;}return s;}
void main(){vec4 M=texture2D(m,v);vec2 push=(M.gb-.502)*.6;
vec2 p=vec2(v.x*a,v.y)*2.2-push*2.;
vec2 q=vec2(fb(p+vec2(0.,-t*.12)),fb(p+vec2(5.2,-t*.15)));
vec2 r=vec2(fb(p+1.7*q+vec2(1.7,-t*.16)),fb(p+1.7*q+vec2(8.3,-t*.13)));
float f=fb(p+1.5*r+vec2(0.,-t*.15));
float body=smoothstep(.36,.82,f);
float wisp=pow(1.-abs(2.*fb(p*1.6+3.*r+vec2(0.,-t*.3))-1.),7.)*smoothstep(.3,.65,f);
float d=body*.7+wisp*.35;
d*=mix(1.,.35,smoothstep(.45,1.,v.y));
float zone=clamp(smoothstep(.14,.47,abs(v.x-.53))+(1.-smoothstep(0.,.35,v.y))*.3,0.,1.);
d*=zone*mix(.25,1.,smoothstep(.32,.62,fb(vec2(v.x*a,v.y)*1.4+vec2(t*.02,-t*.05))));
d=clamp(d,0.,.6);
vec3 col=mix(vec3(.62,.57,.54),vec3(.95,.93,.91),clamp(wisp+body*.4,0.,1.));
gl_FragColor=vec4(col*d,d);}`;
const sh=(type,src)=>{const o=gl.createShader(type);gl.shaderSource(o,src);gl.compileShader(o);return o};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){c.remove();return}gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
const at=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);
const W=96,H=54,clr=new Float32Array(W*H),vx=new Float32Array(W*H),vy=new Float32Array(W*H),px=new Uint8Array(W*H*4);
gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(k=>gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE));
[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER].forEach(k=>gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR));
const ut=gl.getUniformLocation(pr,'t'),ua=gl.getUniformLocation(pr,'a');
let lx=null,ly=null;
function stir(cx,cy){const b=c.getBoundingClientRect(),x=(cx-b.left)/b.width,y=1-(cy-b.top)/b.height;
if(x<0||x>1||y<0||y>1){lx=null;return}
const dx=lx===null?0:x-lx,dy=ly===null?0:y-ly;lx=x;ly=y;const asp=b.width/b.height,R=Math.min(130,b.width*.18)/b.height;
for(let j=0;j<H;j++)for(let i=0;i<W;i++){const ex=(i/(W-1)-x)*asp,ey=j/(H-1)-y,d=Math.sqrt(ex*ex+ey*ey)/R;if(d<1){const k=(1-d)*(1-d),n=j*W+i;
clr[n]=Math.min(1,clr[n]+k*.6);vx[n]=Math.max(-.5,Math.min(.5,vx[n]+dx*k*8));vy[n]=Math.max(-.5,Math.min(.5,vy[n]+dy*k*8))}}}
const rs=()=>{const k=innerWidth<700?.4:.55;c.width=Math.max(1,c.offsetWidth*k);c.height=Math.max(1,c.offsetHeight*k);gl.viewport(0,0,c.width,c.height)};rs();addEventListener('resize',rs);
(function f(now){requestAnimationFrame(f);if(scrollY>hero.offsetHeight||window.calmFx)return;
for(let n=0;n<W*H;n++){clr[n]*=.975;vx[n]*=.96;vy[n]*=.96;px[n*4]=clr[n]*255;px[n*4+1]=128+vx[n]*254;px[n*4+2]=128+vy[n]*254;px[n*4+3]=255}
gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,W,H,0,gl.RGBA,gl.UNSIGNED_BYTE,px);
gl.uniform1f(ut,(now||0)/1000%600);gl.uniform1f(ua,c.width/c.height);gl.drawArrays(gl.TRIANGLES,0,3)})()})();
(()=>{const n=document.createElement('button'),s=document.createElement('span');n.id='cityname';s.textContent=RU;n.append('📍 ',s);n.onclick=()=>$('#hb').click();$('#lg').after(n)})();
