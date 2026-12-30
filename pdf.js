/* Меню в PDF: собирается в браузере по нажатию кнопки. Цены, скидки и стоп-лист берутся из таблицы в этот момент. */
(()=>{
const V=(document.currentScript.src.match(/\?v=.*$/)||[''])[0];
const W=595.28,H=841.89,M=32,G=13,IW=W-2*M,CW=(IW-G)/2,TOP=40,BOT=H-46;
/* размеры текста: название, второе название, примечание, цена, объём */
const Z={n:18,s:8.8,m:8.6,p:13,v:9.8,ph:24,ln:15.4,ls:8.2,lp:12.6};
const K={bg:'#f6efe4',tx:'#2b1a12',mu:'#7a6657',cd:'#fffaf2',ln:'#e0d2bf',ac:'#c2441a',gd:'#a8741f',pl:'#fbe8dc',pb:'#ecbba3',dk:'#140a06',cr:'#f8ecda',or:'#ffb37a',g2:'#e8b76a'};
const P={
h:{ru:'Меню в PDF',kz:'PDF мәзірі',en:'PDF menu',zh:'PDF 菜单'},
w:{ru:'Собираю меню с фото и ценами…',kz:'Фото мен бағалары бар мәзір дайындалуда…',en:'Preparing the menu with photos and prices…',zh:'正在生成带图片和价格的菜单…'},
ok:{ru:'Готово',kz:'Дайын',en:'Ready',zh:'已完成'},
sv:{ru:'Файл сохранён в загрузках. Если его там нет, нажмите «Открыть PDF».',kz:'Файл жүктеулерге сақталды. Табылмаса, «PDF ашу» түймесін басыңыз.',en:'The file is in your downloads. If it is not there, tap “Open PDF”.',zh:'文件已保存到下载。如未找到，请点击“打开 PDF”。'},
op:{ru:'Открыть PDF',kz:'PDF ашу',en:'Open PDF',zh:'打开 PDF'},
sh:{ru:'Отправить',kz:'Жіберу',en:'Share',zh:'分享'},
ap:{ru:'Во встроенном браузере приложения файл может не сохраниться. Откройте эту страницу в Safari или Chrome.',kz:'Қолданбаның ішкі браузерінде файл сақталмауы мүмкін. Бұл бетті Safari немесе Chrome арқылы ашыңыз.',en:'In-app browsers may block the download. Open this page in Safari or Chrome.',zh:'应用内置浏览器可能无法保存文件，请用 Safari 或 Chrome 打开本页。'},
er:{ru:'Не получилось собрать PDF. Проверьте интернет и попробуйте ещё раз.',kz:'PDF жасалмады. Интернетті тексеріп, қайталап көріңіз.',en:'Could not build the PDF. Check your connection and try again.',zh:'PDF 生成失败，请检查网络后重试。'},
k:{ru:'Национальная кухня',kz:'Ұлттық асхана',en:'National cuisine',zh:'民族美食'},
q:{ru:'Свежие цены на сайте',kz:'Жаңа бағалар сайтта',en:'Latest prices online',zh:'扫码查看最新价格'},
d:{ru:'Цены на ',kz:'Бағалар күні: ',en:'Prices as of ',zh:'价格日期：'}};
let L='ru',doc,pages=[];
const t=k=>P[k][L]||P[k].ru;
/* ---------- загрузка ---------- */
const js=(src,ok)=>ok()?Promise.resolve():new Promise((r,n)=>{const s=document.createElement('script');s.src=src+V;s.onload=r;s.onerror=()=>{s.remove();n(Error(src))};document.head.append(s)});
const FT={};async function ttf(n){if(FT[n])return FT[n];const r=await fetch('fonts/'+n+'.ttf'+V);if(!r.ok)throw Error(n);const u=new Uint8Array(await r.arrayBuffer());let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return FT[n]=s}
const FN={c:'cormorant-600',i:'cormorant-500i',n:'onest-500',b:'onest-700',z:'noto-serif-sc-600'};
async function data(){let m=null,live=false;if(MENU_API)try{const a=new AbortController(),x=setTimeout(()=>a.abort(),8000);m=await fetch(MENU_API+'?city='+CITY.toLowerCase(),{signal:a.signal}).then(r=>r.json());clearTimeout(x);if(m.error||!m.items||!m.items.length)m=null;else live=true}catch(e){m=null}
 if(!m)m=last?JSON.parse(last):SNAP;
 return{live,cats:m.cats.map(c=>({k:c.k,n:cl(pick(L,c.ru,c.kz,c.en,CZH[c.k])),s:cl(L=='kz'?c.ru:c.kz),it:m.items.filter(x=>x.c==c.k).map(x=>{let n=pick(L,x.ru,x.kz||x.ru,x.en,ZH[x.id]);if(L=='zh'&&!hasZ(n))n=x.en||x.ru;return{n:cl(n),s:cl(L=='kz'?x.ru:x.kz||''),p:x.p,o:x.o,d:x.d,v:x.v||[],m:x.n?cl(pick(L,x.n.ru,x.n.kz,x.n.en,x.n.en)):'',c:x.n?dot(x.n.ru):0,i:x.img?x.img.replace('https://dzhalaliddin.github.io/menu/',''):IMG[x.id]}})})).filter(c=>c.it.length)}}
/* ---------- текст ---------- */
const cl=s=>String(s||'').replace(/ǵ/g,'ğ').replace(/Ǵ/g,'Ğ').replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\u23F0-\u23FF\uFE0F]/gu,'').replace(/\s+/g,' ').replace(/^[ ·]+/,'').trim();
const dot=s=>/🔴/.test(s)?'#c62f1d':/🟠/.test(s)?'#e07a1f':/🟡/.test(s)?'#dca512':K.gd;
const isZ=c=>c.codePointAt(0)>=0x2e80,hasZ=s=>[...s].every(c=>!isZ(c)||doc.getFont&&zok(c));
const zok=c=>{const f=doc.internal.getFont('z');try{return!!f.metadata.characterToGlyph(c.codePointAt(0))}catch(e){return true}};
const runs=(s,f)=>{const o=[];for(const c of s){const z=isZ(c)?'z':f,l=o[o.length-1];if(l&&l.f==z)l.t+=c;else o.push({f:z,t:c})}return o};
const font=(f,s)=>{doc.setFont(f,'normal');doc.setFontSize(f=='z'?s*.9:s)};
const wd=(s,f,z,ls=0)=>{let w=0;for(const r of runs(s,f)){font(r.f,z);w+=doc.getTextWidth(r.t)+ls*[...r.t].length}return w};
function put(s,x,yy,f,z,c,al,ls=0){if(!s)return 0;const w=wd(s,f,z,ls);if(al=='r')x-=w;else if(al=='c')x-=(w-ls)/2;doc.setTextColor(c);for(const r of runs(s,f)){font(r.f,z);doc.text(r.t,x,yy,ls?{charSpace:ls}:undefined);x+=doc.getTextWidth(r.t)+ls*[...r.t].length}return w}
function wrap(s,f,z,mw,max){const tk=[];let b='';for(const c of s){if(c==' '){if(b)tk.push(b);b='';tk.push(' ')}else if(isZ(c)){if(/[，。、；：？！）》】」]/.test(c)){if(b)b+=c;else if(tk.length&&tk[tk.length-1]!=' ')tk[tk.length-1]+=c;else b=c}else if(/[（《【「]/.test(c)){if(b)tk.push(b);b=c}else if(/[（《【「“]$/.test(b)){tk.push(b+c);b=''}else{if(b)tk.push(b);b='';tk.push(c)}}else b+=c}if(b)tk.push(b);
 const o=[];let l='';for(const k of tk){const n=l+k;if(l.trim()&&k!=' '&&wd(n.trimEnd(),f,z)>mw){o.push(l.trim());l=k}else l=n}if(l.trim())o.push(l.trim());
 if(o.length>max){o.length=max;let e=o[max-1];while(e.length>3&&wd(e+'…',f,z)>mw)e=e.slice(0,-1).trimEnd();o[max-1]=e+'…'}return o}
/* ---------- фото ---------- */
const IM={};const im=src=>IM[src]||(IM[src]=new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src}));
/* toDataURL, а не toBlob: toBlob ждёт простоя браузера, до секунды на каждое фото */
const bytes=(c,q)=>{const s=atob(c.toDataURL('image/jpeg',q).split(',')[1]),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u};
/* пауза, чтобы экран не замирал и полоса двигалась; setTimeout в фоновой вкладке ждёт секунду, MessageChannel нет */
let lz=0;const rest=()=>{if(performance.now()-lz<45)return;return new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>{c.port1.close();lz=performance.now();r()};c.port2.postMessage(0)})};
const PC={};async function photo(src,w,h,rad,side){const k=[src,w|0,h|0,side].join('|');if(PC[k])return PC[k];await rest();const i=await im(src);if(!i||!i.naturalWidth)return null;const s=2.4,c=document.createElement('canvas');c.width=Math.round(w*s);c.height=Math.round(h*s);const g=c.getContext('2d'),R=rad*s,X=c.width,Y=c.height;g.fillStyle=K.bg;g.fillRect(0,0,X,Y);
 g.beginPath();const a=[1,side=='t'?1:0,0,side=='l'?1:0];/* углы: верх-лево, верх-право, низ-право, низ-лево */g.moveTo(a[0]?R:0,0);g.lineTo(a[1]?X-R:X,0);if(a[1])g.quadraticCurveTo(X,0,X,R);g.lineTo(X,Y);g.lineTo(a[3]?R:0,Y);if(a[3])g.quadraticCurveTo(0,Y,0,Y-R);g.lineTo(0,a[0]?R:0);if(a[0])g.quadraticCurveTo(0,0,R,0);g.clip();
 const z=Math.max(X/i.naturalWidth,Y/i.naturalHeight),dw=i.naturalWidth*z,dh=i.naturalHeight*z;g.imageSmoothingQuality='high';g.drawImage(i,(X-dw)/2,(Y-dh)/2,dw,dh);return PC[k]={k,b:bytes(c,.8)}}
/* ---------- рисунок ---------- */
function path(d,x,yy,k){const n=d.match(/[MLHVCZ]|-?\d+(?:\.\d+)?/g);let i=0,c='',px=0,py=0;const v=()=>+n[i++];while(i<n.length){if(/[A-Z]/.test(n[i]))c=n[i++];if(c=='M'){px=v();py=v();doc.moveTo(x+px*k,yy+py*k);c='L'}else if(c=='L'){px=v();py=v();doc.lineTo(x+px*k,yy+py*k)}else if(c=='H'){px=v();doc.lineTo(x+px*k,yy+py*k)}else if(c=='V'){py=v();doc.lineTo(x+px*k,yy+py*k)}else if(c=='C'){const a=[v(),v(),v(),v(),v(),v()];doc.curveTo(x+a[0]*k,yy+a[1]*k,x+a[2]*k,yy+a[3]*k,x+a[4]*k,yy+a[5]*k);px=a[4];py=a[5]}else if(c=='Z')doc.close()}doc.stroke()}
const ORN=['M210 40L218 30L210 20L202 30Z','M210 20V8','M222 30C232 6 268 0 276 18C282 34 258 42 254 28C252 19 264 16 266 23','M198 30C188 6 152 0 144 18C138 34 162 42 166 28C168 19 156 16 154 23','M284 30H420','M136 30H0'];
function orn(x,yy,w,c){doc.setDrawColor(c);doc.setLineWidth(.9);doc.setLineCap(1);doc.setLineJoin(1);ORN.forEach(d=>path(d,x,yy,w/420))}
/* страница набирается блоками; когда она заполнена, фото растягиваются до низа листа. Блок: h высота, g отступ после, x запас растяжения, d(y, добавка) */
let BL=[];const end=()=>BL.length?BL.reduce((a,b)=>a+b.h+b.g,TOP):TOP,room=()=>BL.reduce((a,b)=>a+(b.x||0),0);
async function flush(){if(!BL.length)return;doc.addPage();doc.setFillColor(K.bg);doc.rect(0,0,W,H,'F');pages.push(doc.getNumberOfPages());const free=BOT-end()+BL[BL.length-1].g,cap=room(),k=cap&&free>0?Math.min(1,free/cap):0;let yy=TOP;const l=BL;BL=[];for(const b of l){const e=(b.x||0)*k;await b.d(yy,e);yy+=b.h+e+b.g}}
async function add(b,keep=0){if(BL.length&&end()+b.h+keep>BOT+.5)await flush();BL.push(b)}
/* цены: [[объём, цена, старая цена]] */
const mon=n=>Math.round(n).toLocaleString('ru-RU').replace(/\s/g,'\u00a0')+'\u00a0₸';
const pr=x=>x.p.map((p,i)=>{let v=x.v[i]?I18N.T(String(x.v[i])):'';if(L=='ru'||L=='kz')v=v.replace(/(\d)\.(\d)/,'$1,$2');return[cl(v),mon(p),x.o?mon(x.o[i]):'']});
function pills(x,mw){const o=[[]];let w=0;for(const[v,p,s]of pr(x)){const a=v?wd(v,'n',Z.v)+6:0,b=s?wd(s,'n',Z.v)+6:0,q=a+b+wd(p,'b',Z.p)+22;if(w&&w+q>mw){o.push([]);w=0}o[o.length-1].push([v,p,s,a,b,q]);w+=q+6}return o}
function dpills(R,x,yy){for(const r of R){let a=x;for(const[v,p,s,va,sa,q]of r){doc.setFillColor(K.pl);doc.setDrawColor(K.pb);doc.setLineWidth(.6);doc.roundedRect(a,yy,q,Z.ph,Z.ph/2,Z.ph/2,'FD');let b=a+11;if(v)put(v,b,yy+16.2,'n',Z.v,K.mu);b+=va;if(s){const w=put(s,b,yy+16.2,'n',Z.v,K.mu);doc.setDrawColor(K.mu);doc.setLineWidth(.7);doc.line(b,yy+12.9,b+w,yy+12.9)}b+=sa;put(p,b,yy+16.6,'b',Z.p,K.ac);a+=q+6}yy+=Z.ph+5}}
function ms(x,w,z,mn){const n=wrap(x.n,'c',z,w,mn),s=x.s?wrap(x.s,'n',Z.s,w,2):[],m=x.m?wrap(x.m,'b',Z.m,w-11,3):[],q=pills(x,w);return{n,s,m,q,z,h:n.length*z*1.05+(s.length?s.length*11+3:0)+(m.length?m.length*11+6:0)+q.length*(Z.ph+5)+5}}
function txt(b,m,x,yy,bot){let a=yy+b.z*.74;for(const l of b.n){put(l,x,a,'c',b.z,K.tx);a+=b.z*1.05}a+=-b.z*.74+3;if(b.s.length){a+=6.6;for(const l of b.s){put(l,x,a,'n',Z.s,K.mu);a+=11}a-=6.6}if(b.m.length){a+=10.6;doc.setFillColor(m.c);doc.circle(x+3.2,a-3,3,'F');for(const l of b.m){put(l,x+11,a,'b',Z.m,K.gd);a+=11}}dpills(b.q,x,bot-b.q.length*(Z.ph+5)+5)}
const sale=(x,a,b)=>{if(!x.d)return;const s='−'+x.d+'%',w=wd(s,'b',12)+18;doc.setFillColor(K.ac);doc.roundedRect(a+9,b+9,w,22,11,11,'F');put(s,a+18,b+24.2,'b',12,'#ffffff')};
const PH=156,PX=50,HP=204,HX=26,mV=new Map(),mv=x=>{let b=mV.get(x);if(!b)mV.set(x,b=ms(x,CW-26,Z.n,4));return b},mH=new Map(),mh=x=>{let b=mH.get(x);if(!b)mH.set(x,b=ms(x,IW-HP-34,Z.n+3,4));return b};
const hV=R=>PH+12+Math.max(...R.map(x=>mv(x).h))+10,hH=x=>Math.max(138,mh(x).h+28);
function frame(x,yy,w,h,f,pw,ph,d){doc.setFillColor(K.cd);doc.roundedRect(x,yy,w,h,11,11,'F');if(f)doc.addImage(f.b,'JPEG',x,yy,pw,ph,f.k);else{doc.setFillColor('#efe5d6');doc.roundedRect(x,yy,pw,ph,11,11,'F');orn(x+pw/2-60,yy+ph/2-9,120,K.gd)}doc.setDrawColor(K.ln);doc.setLineWidth(.8);doc.roundedRect(x,yy,w,h,11,11,'S');sale(d,x,yy)}
/* две карточки в ряд, фото сверху */
const rowV=R=>({h:hV(R),g:G,x:PX,async d(yy,e){const h=this.h+e,ph=PH+e;for(let i=0;i<R.length;i++){const x=M+i*(CW+G),d=R[i];frame(x,yy,CW,h,await photo(d.i,CW,ph,11,'t'),CW,ph,d);txt(mv(d),d,x+13,yy+ph+12,yy+h-10);tick()}}});
/* одна карточка на всю ширину, фото слева */
const rowH=d=>({h:hH(d),g:G,x:HX,async d(yy,e){const h=this.h+e;frame(M,yy,IW,h,await photo(d.i,HP,h,11,'l'),HP,h,d);txt(mh(d),d,M+HP+17,yy+15,yy+h-13);tick()}});
/* порядок рядов раздела: перебираем и берём вариант, где на страницах меньше пустоты */
function plan(f,y0,cap,tail){const n=f.length;let best=null;const go=(i,seq,yy,cp,cost)=>{if(best&&cost>=best.c)return;if(i==n){const c=cost+(tail&&yy+tail>BOT?90:0);if(!best||c<best.c)best={c,s:seq};return}
 const t=(k,h,x,p)=>{let c=cost+p,q=yy,r=cp;if(q+h>BOT){c+=Math.max(0,BOT-q+G-r)*1.3+(seq.length?0:900);q=TOP;r=0}go(i+k,seq.concat(k),q+h+G,r+x,c)};
 if(i+1<n)t(2,hV(f.slice(i,i+2)),PX,0);t(1,hH(f[i]),HX,40)};go(0,[],y0,cap,0);return best}
/* список без фото: название … цена */
function mr(x,w,il){const q=pr(x),pc=q.map(([v,p,s])=>(v?wd(v,'n',Z.v)+7:0)+(s?wd(s,'n',Z.v)+7:0)+wd(p,'b',Z.lp)),pw=il?pc.reduce((a,b)=>a+b+16,-16):Math.max(...pc),n=wrap(x.n,'c',Z.ln,w-pw-14,3),s=x.s?wrap(x.s,'n',Z.ls,w-pw-14,2):[],m=x.m?wrap(x.m,'b',8,w-pw-24,2):[];return{q,pw,n,s,m,il,h:Math.max(n.length*16+s.length*10+m.length*10+(s.length?1:0),(il?1:q.length)*16.4)+7}}
function dr(x,b,a,yy,w){let c=yy+12;b.n.forEach((l,i)=>{const e=put(l,a,c,'c',Z.ln,K.tx);if(i==b.n.length-1&&i==0||b.n.length>1&&i==0){const r=a+w-b.pw-7,l0=a+e+6;if(r-l0>10){doc.setDrawColor('#cdb799');doc.setLineWidth(.9);doc.setLineCap(1);doc.setLineDashPattern([0,3.4],0);doc.line(l0,c-1,r,c-1);doc.setLineDashPattern([],0)}}c+=16});c-=4.4;for(const l of b.s){put(l,a,c,'n',Z.ls,K.mu);c+=10}if(b.m.length){c+=1;doc.setFillColor(x.c);doc.circle(a+3,c-2.8,2.7,'F');for(const l of b.m){put(l,a+10,c,'b',8,K.gd);c+=10}}
 let d=yy+12;const old=(s,e)=>{const k=put(s,e,d,'n',Z.v,K.mu);doc.setDrawColor(K.mu);doc.setLineWidth(.7);doc.line(e,d-3.3,e+k,d-3.3);return k+7};
 if(b.il){let e=a+w-b.pw;for(const[v,p,s]of b.q){if(v)e+=put(v,e,d,'n',Z.v,K.mu)+7;if(s)e+=old(s,e);e+=put(p,e,d,'b',Z.lp,K.ac)+16}return}
 for(const[v,p,s]of b.q){const pw=wd(p,'b',Z.lp),vw=v?wd(v,'n',Z.v)+7:0;let e=a+w-pw-(s?wd(s,'n',Z.v)+7:0)-vw;if(v)put(v,e,d,'n',Z.v,K.mu);e+=vw;if(s)e+=old(s,e);put(p,e,d,'b',Z.lp,K.ac);d+=16.4}}
const lines=R=>{const w=(IW-24)/2,o=[];for(let i=0;i<R.length;i+=2){const r=R.slice(i,i+2),m=r.map(x=>mr(x,w));o.push({h:Math.max(...m.map(b=>b.h)),g:0,d(yy){r.forEach((x,j)=>dr(x,m[j],M+j*(w+24),yy,w))}})}return o};
/* ---------- раздел ---------- */
const DR=['traditionalDrinks','coldDrinks','fresh','lemonades','milkshakes','tea'];
async function section(c){const f=c.it.filter(x=>x.i),n=c.it.filter(x=>!x.i),side=f.length>1&&(DR.includes(c.k)||f.length>3&&new Set(f.map(x=>x.i)).size<3),big=f.length&&!side,hd=big?66:60;
 const head={h:hd,g:0,d(yy){doc.outline.add(null,c.n,{pageNumber:doc.getNumberOfPages()});const w=put(c.n,M,yy+25,'c',big?34:30,K.tx);put(c.s,M+w+11,yy+25,'i',big?16:14.5,K.mu);orn(M,yy+(big?32:30),big?214:190,K.gd)}};
 if(BL.length)BL[BL.length-1].g=Math.max(BL[BL.length-1].g,big?26:22);
 if(side){/* напитки: одно вертикальное фото и список рядом */const w=IW-HP-22,m=c.it.map(x=>mr(x,w,1)),t=m.reduce((a,b)=>a+b.h,0),h=Math.max(t,150),ph=Math.min(Math.max(t,150),280);await add(head,h);BL.push({h,g:8,async d(yy){const q=await photo(f[0].i,HP,ph,11,'t');if(q)doc.addImage(q.b,'JPEG',M,yy-4,HP,ph,q.k);tick(f.length);let a=yy;c.it.forEach((x,i)=>{dr(x,m[i],M+HP+22,a,w);a+=m[i].h})}});return}
 const ls=lines(n),tail=ls.slice(0,3).reduce((a,b)=>a+b.h,0);
 if(big){const y0=end(),one=Math.min(hH(f[0]),f.length>1?hV(f.slice(0,2)):1e9),a=BL.length&&y0+hd+one<=BOT?plan(f,y0+hd,room(),tail):null,b=plan(f,TOP+hd,0,tail),lost=BL.length?Math.max(0,BOT-y0-room())*1.3:0,p=a&&a.c<=b.c+lost?a:b;if(p===b)await flush();await add(head,one);let i=0;for(const k of p.s){await add(k==2?rowV(f.slice(i,i+2)):rowH(f[i]));i+=k}}
 else await add(head,tail);
 for(const l of ls)await add(l);if(ls.length)BL[BL.length-1].g=4}
/* ---------- обложка ---------- */
async function cover(info,front){const c=document.createElement('canvas'),X=c.width=1240,Y=c.height=1754,g=c.getContext('2d');g.fillStyle=K.dk;g.fillRect(0,0,X,Y);
 const glow=(x,yy,r,a,b)=>{const q=g.createRadialGradient(x,yy,0,x,yy,r);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,0,X,Y)};glow(X*.5,Y*.62,900,'rgba(255,106,46,.42)','rgba(255,106,46,0)');glow(X*.1,Y*.05,700,'rgba(232,183,106,.16)','rgba(232,183,106,0)');glow(X*.95,Y*.1,620,'rgba(255,106,46,.16)','rgba(255,106,46,0)');
 if(front){const ax=170,aw=900,ay=640,ah=930,top=k=>{const s=aw/100;g.beginPath();g.moveTo(ax,ay+100*s*.62+k+(ah-100*s*.62));g.lineTo(ax,ay+100*s*.62+k);const q=[[0,60,10,40,25,29],[36,21,45.5,13,50,0],[54.5,13,64,21,75,29],[90,40,100,60,100,100]];g.lineTo(ax,ay+62*s+k);let cy=v=>ay+v*.62*s+k,cx=v=>ax+v*s;for(const a of q)g.bezierCurveTo(cx(a[0]),cy(a[1]),cx(a[2]),cy(a[3]),cx(a[4]),cy(a[5]));g.lineTo(ax+aw,ay+ah)};
 const ph=await im('img/places/'+CITY.toLowerCase()+'.jpg');g.save();g.shadowColor='rgba(255,140,60,.55)';g.shadowBlur=70;top(0);g.closePath();g.fillStyle='#2a140b';g.fill();g.restore();g.save();top(0);g.closePath();g.clip();
 if(ph&&ph.naturalWidth){const z=Math.max(aw/ph.naturalWidth,ah/ph.naturalHeight)*1.02,dw=ph.naturalWidth*z,dh=ph.naturalHeight*z,fx={Almaty:.4,Astana:.44,Shymkent:0,Turkestan:.62}[CITY]||0,dy=CITY=='Shymkent'?150:(ah-dh)*.5,x0=ax-(dw-aw)*fx;g.imageSmoothingQuality='high';if(dy>0)g.drawImage(ph,0,0,ph.naturalWidth,3,x0,ay,dw,dy+2);g.drawImage(ph,x0,ay+dy,dw,dh)}
 let q=g.createLinearGradient(0,ay+ah*.55,0,ay+ah);q.addColorStop(0,'rgba(20,10,6,0)');q.addColorStop(1,'rgba(20,10,6,.35)');g.fillStyle=q;g.fillRect(ax,ay,aw,ah+2);g.restore();q=g.createLinearGradient(0,ay+ah*.5,0,ay+ah*.985);q.addColorStop(0,'rgba(20,10,6,0)');q.addColorStop(.6,'rgba(20,10,6,.62)');q.addColorStop(1,K.dk);g.fillStyle=q;g.fillRect(0,ay+ah*.5,X,Y);
 g.lineCap='round';for(const[k,w,a]of[[0,5,1],[-20,2,.7]]){top(k);q=g.createLinearGradient(0,ay,0,ay+ah);q.addColorStop(0,'#ffe2ae');q.addColorStop(.5,K.g2);q.addColorStop(.86,'rgba(232,183,106,0)');g.strokeStyle=q;g.globalAlpha=a;g.lineWidth=w;g.shadowColor='rgba(255,190,90,.8)';g.shadowBlur=k?0:18;g.stroke();g.shadowBlur=0;g.globalAlpha=1}}
 let q,s=front?7:19;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<90;i++){const x=rnd()*X,yy=rnd()*Y,r=2+rnd()*7,cx=Math.abs(x-X/2);if(front?cx<330&&(yy<620||yy>1380)||yy>1620:cx<430||yy>1560)continue;q=g.createRadialGradient(x,yy,0,x,yy,r*2.2);q.addColorStop(0,'rgba(255,214,140,'+(.35+rnd()*.5)+')');q.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=q;g.fillRect(x-r*3,yy-r*3,r*6,r*6)}
 const lg=await im('img/logo.png');if(lg&&lg.naturalWidth){const l=document.createElement('canvas');l.width=lg.naturalWidth;l.height=lg.naturalHeight;const e=l.getContext('2d');e.drawImage(lg,0,0);e.globalCompositeOperation='source-in';q=e.createLinearGradient(0,0,0,l.height);q.addColorStop(0,'#ffe2ae');q.addColorStop(1,'#e8a45a');e.fillStyle=q;e.fillRect(0,0,l.width,l.height);const h=176,w=h*l.width/l.height;g.drawImage(l,(X-w)/2,front?92:150,w,h)}
 const J=bytes(c,.86);if(!front)return J;doc.addImage(J,'JPEG',0,0,W,H,'cover');const c0=W/2;
 put((BR+' · '+info.city).toUpperCase(),c0,160,'b',9.5,K.or,'c',2.6);put(I18N.T('Меню'),c0,238,'c',L=='zh'?76:88,K.cr,'c');put(t('k'),c0,276,'i',19,K.g2,'c');
 const yy=H-128;put(info.addr,c0,yy,'c',19,K.cr,'c');let z=yy+16;if(info.note){put(info.note,c0,z,'n',9,K.or,'c');z+=15}put(info.tel,c0,z+6,'b',11.5,K.g2,'c');doc.link(c0-70,z-6,140,18,{url:'tel:+'+PHONE});
 doc.setDrawColor(K.gd);doc.setLineWidth(.6);doc.line(M,H-52,W-M,H-52);put((info.date?t('d')+info.date:t('q')),M,H-35,'n',8.6,K.cr);put(I18N.T('Обслуживание 15%'),W-M,H-35,'n',8.6,K.cr,'r');tick()}
/* ---------- задняя обложка: адрес, телефон, QR на меню сайта ---------- */
function back(info,bg){doc.addPage();doc.addImage(bg,'JPEG',0,0,W,H,'back');const c0=W/2,u=location.protocol=='https:'?location.origin+location.pathname:'https://dzhalaliddin.github.io/menu/'+CITY+'.html';
 put(I18N.T('Как нас найти'),c0,232,'c',L=='zh'?36:42,K.cr,'c');orn(c0-107,246,214,K.g2);let a=304;put(info.city+', '+info.addr,c0,a,'n',14,K.cr,'c');a+=20;if(info.note){put(info.note,c0,a,'n',11,K.or,'c');a+=20}a+=12;const tw=put(info.tel,c0,a,'b',20,K.g2,'c');doc.link(c0-tw/2,a-17,tw,22,{url:'tel:+'+PHONE});a+=24;const s=I18N.T('Открыть на карте'),mw=put(s,c0,a,'n',11,K.or,'c');doc.setDrawColor(K.or);doc.setLineWidth(.6);doc.line(c0-mw/2,a+3,c0+mw/2,a+3);if(info.map)doc.link(c0-mw/2,a-11,mw,16,{url:info.map});
 const Q=176,qx=c0-Q/2,qy=a+50;doc.setFillColor(K.cr);doc.roundedRect(qx-14,qy-14,Q+28,Q+28,14,14,'F');doc.setDrawColor(K.gd);doc.setLineWidth(1);doc.roundedRect(qx-20,qy-20,Q+40,Q+40,18,18,'S');const q=qrcode(0,'M');q.addData(u);q.make();const n=q.getModuleCount(),m=Q/n;doc.setFillColor(K.dk);for(let r=0;r<n;r++)for(let c=0;c<n;){if(!q.isDark(r,c)){c++;continue}let e=c;while(e<n&&q.isDark(r,e))e++;doc.rect(qx+c*m,qy+r*m,(e-c)*m+.15,m+.15,'F');c=e}doc.link(qx-14,qy-14,Q+28,Q+28,{url:u});put(t('q'),c0,qy+Q+50,'i',19,K.g2,'c');
 const T=wrap(info.al,'n',8.6,IW-40,5);let z=H-44-T.length*12;for(const l of T){put(l,c0,z,'n',8.6,'#bfa88f','c');z+=12}}
/* ---------- сборка ---------- */
let done=0,all=1,cb=()=>{};const tick=(n=1)=>{done+=n;cb(Math.min(1,done/all))};
const info=()=>{const q=(s,r=document)=>{const e=r.querySelector(s);return e?e.textContent.trim():''},l=document.querySelector('#loc');return{city:I18N.T(RU),addr:q('.ad span',l),note:q('.ad small',l),tel:'+7 701 851 21 41'.replace(/.*/,q('a[href^="tel:"] span',l)||'+'+PHONE),map:(l.querySelector('#map')||{}).href,al:I18N.T('Если у вас есть аллергия на определённые продукты, пожалуйста, сообщите об этом официанту. Фактическая подача блюда может отличаться от изображения. Обслуживание 15% · Qyzmet körsetý 15%.')}};
async function build(on){let hi=0;cb=k=>{if(k>hi)on(hi=k)};L=I18N.l;done=0;pages=[];cb(.02);
 const F=['c','i','n','b'].concat(L=='zh'?['z']:[]);const[,,...B]=await Promise.all([js('vendor/jspdf-4.2.1.min.js',()=>window.jspdf),js('vendor/qrcode-2.0.4.min.js',()=>window.qrcode),...F.map(f=>ttf(FN[f]))]);
 doc=new jspdf.jsPDF({unit:'pt',format:'a4',compress:true,putOnlyUsedFonts:true});F.forEach((f,i)=>{doc.addFileToVFS(FN[f]+'.ttf',B[i]);doc.addFont(FN[f]+'.ttf',f,'normal')});doc.setFont('n','normal');
 const D=await data(),I=info(),now=new Date();I.date=D.live?new Intl.DateTimeFormat({en:'en-GB',zh:'zh-CN'}[L]||'ru-RU',{timeZone:'Asia/Almaty',day:'2-digit',month:L=='en'?'short':'2-digit',year:'numeric'}).format(now):'';
 all=1+D.cats.reduce((a,c)=>a+c.it.filter(x=>x.i).length,0)+2;D.cats.forEach(c=>c.it.forEach(x=>x.i&&im(x.i)));cb(.06);
 doc.setProperties({title:BR+' · '+I.city+' · '+I18N.T('Меню'),author:BR,subject:I.date?t('d')+I.date:''});doc.setLanguage({ru:'ru',kz:'kk',en:'en',zh:'zh-CN'}[L]);
 await cover(I,1);BL=[];for(const c of D.cats){await section(c);await rest()}await flush();back(I,await cover(I,0));
 const N=pages.length;pages.forEach((p,i)=>{doc.setPage(p);doc.setDrawColor(K.gd);doc.setLineWidth(.5);doc.line(M,H-34,W-M,H-34);put(BR+' · '+I.city,M,H-20,'n',7.6,K.mu);put(String(i+1),W/2,H-19.5,'c',12,K.gd,'c');put(I.tel,W-M,H-20,'n',7.6,K.mu,'r')});tick(9);
 const day=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Almaty'}).format(now);return{blob:doc.output('blob'),name:BR.replace(' ','-')+'-'+CITY+'-menu-'+day+(L=='ru'?'':'-'+L)+'.pdf',pages:N+2,live:D.live}}
/* ---------- окно ---------- */
let busy=0,url='';const mo=$('#mo'),ov=$('#ov'),open=()=>mo.classList.contains('on')&&mo.querySelector('.pdfd');
function show(h){mk++;$('#dw').classList.remove('on');mo.classList.remove('tall');mo.innerHTML='<button class="x" id="mx" aria-label="'+I18N.T('Закрыть')+'">✕</button><div class="bd pdfd">'+h+'</div>';mo.classList.add('on');ov.classList.add('on')}
async function run(){if(busy)return show(busy);L=I18N.l;window.calmFx=1;busy=`<h3>${t('h')}</h3><p>${t('w')}</p><div class="pgb"><i></i></div>`;show(busy);
 try{const r=await build(k=>{const i=mo.querySelector('.pgb i');if(i)i.style.width=Math.round(k*100)+'%'});if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(r.blob);SQPDF.last=r;
  const a=document.createElement('a');a.href=url;a.download=r.name;document.body.append(a);a.click();a.remove();
  const file=typeof File=='function'?new File([r.blob],r.name,{type:'application/pdf'}):null,can=file&&navigator.canShare&&navigator.canShare({files:[file]}),app=/Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|Bytedance|MicroMessenger/i.test(navigator.userAgent);
  show(`<h3>${t('ok')}</h3><p>${t(app?'ap':'sv')}</p><p class="pdfn">${esc(r.name)} · ${(r.blob.size/1048576).toFixed(1).replace('.',L=='en'||L=='zh'?'.':',')} ${{en:'MB',zh:'MB'}[L]||'МБ'}</p><div class="pr"><a class="btn" href="${url}" target="_blank" rel="noopener">${t('op')}</a>${can?`<button class="btn sh">${t('sh')}</button>`:''}</div>`);
  if(can)mo.querySelector('.sh').onclick=()=>navigator.share({files:[file],title:r.name}).catch(()=>{})
 }catch(e){console.error('PDF',e);show(`<h3>${t('h')}</h3><p>${t('er')}</p>`)}finally{busy=0;window.calmFx=0}}
window.SQPDF={run,build};
})();
