/* Акварельный набор для генерации SVG-иллюстраций «Мой 2027».
   Запуск: node tools/art/build.js — пишет файлы в assets/worlds/<мир>/<раздел>/*.svg.
   Приём: каждая форма — несколько полупрозрачных «заливок» с дрожащим краем (как пигмент, растёкшийся по мокрой бумаге),
   тёмная кромка там, где пигмент собрался, и тонкий карандашный контур. Края дрожат на этапе генерации,
   поэтому в браузере нет тяжёлых фильтров: только зерно бумаги на неподвижных частях. */
const f=n=>Math.round(n*10)/10;
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let R=rng(7),HALO='';const seed=s=>{R=rng(s)};
/* слой «растёкшегося» пигмента собирается отдельно и размывается одним фильтром на группу */
const grp=(s,cl='')=>{const h=HALO;HALO='';return `<g${cl?` class="${cl}"`:''}><g filter="url(#bl)">${h}</g>${s}</g>`};
/* сглаженный путь через точки (Catmull-Rom → кубические Безье) */
function smooth(P,closed=true,t=.5){const n=P.length;if(n<2)return '';let d=`M${f(P[0][0])} ${f(P[0][1])}`;
 const g=i=>closed?P[(i+n)%n]:P[Math.max(0,Math.min(n-1,i))];const end=closed?n:n-1;
 for(let i=0;i<end;i++){const p0=g(i-1),p1=g(i),p2=g(i+1),p3=g(i+2);
  d+=`C${f(p1[0]+(p2[0]-p0[0])*t/3)} ${f(p1[1]+(p2[1]-p0[1])*t/3)} ${f(p2[0]-(p3[0]-p1[0])*t/3)} ${f(p2[1]-(p3[1]-p1[1])*t/3)} ${f(p2[0])} ${f(p2[1])}`}
 return d+(closed?'Z':'')}
const jit=(P,j)=>P.map(([x,y])=>[x+(R()-.5)*2*j,y+(R()-.5)*2*j]);
/* точки эллипса (поворот в градусах) */
function ell(cx,cy,rx,ry,rot=0,n=12){const a=rot*Math.PI/180,P=[];for(let i=0;i<n;i++){const t=i/n*Math.PI*2,x=Math.cos(t)*rx,y=Math.sin(t)*ry;P.push([cx+x*Math.cos(a)-y*Math.sin(a),cy+x*Math.sin(a)+y*Math.cos(a)])}return P}
/* пятно: эллипс с неровным краем */
const blob=(cx,cy,rx,ry,rot=0,w=.12,n=12)=>ell(cx,cy,rx,ry,rot,n).map(([x,y])=>{const k=1+(R()-.5)*2*w;return[cx+(x-cx)*k,cy+(y-cy)*k]});
const shift=(P,dx,dy,k=1,cx=0,cy=0)=>P.map(([x,y])=>[cx+(x-cx)*k+dx,cy+(y-cy)*k+dy]);
const cen=P=>{let x=0,y=0;P.forEach(p=>{x+=p[0];y+=p[1]});return[x/P.length,y/P.length]};
/* цвет: смешать с другим (t 0..1) */
function mix(a,b,t){const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));const A=h(a),B=h(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')}
/* акварельная заливка формы P цветом c.
   o — общая плотность, sh — где тень (сдвиг затемнённого слоя), lt — светлое пятно-блик внутри */
function wash(P,c,o={}){const {op=.9,j=1.1,dark=.28,light=.35,sh=[2,2.5],lt=true,edge=.55,pen=null,penW=.7,grad=null}=o;
 const [cx,cy]=cen(P);let s='';
 HALO+=`<path d="${smooth(jit(shift(P,0,0,1.05,cx,cy),j*1.8))}" fill="${c}" opacity="${f(op*.45)}"/>`;
 s+=`<path d="${smooth(jit(P,j))}" fill="${grad||c}" opacity="${f(op*.85)}"/>`;
 /* тень формы: тёмный слой, сжатый и сдвинутый от света */
 s+=`<path d="${smooth(jit(shift(P,sh[0],sh[1],.86,cx,cy),j))}" fill="${mix(c,'#2a1e3a',dark)}" opacity="${f(op*.4)}"/>`;
 /* светлое пятно: свет слева сверху */
 if(lt)s+=`<path d="${smooth(jit(shift(P,-sh[0]*1.2,-sh[1]*1.2,.5,cx,cy),j*.8))}" fill="${mix(c,'#fff8e6',light)}" opacity="${f(op*.55)}"/>`;
 /* кромка: пигмент скопился у края */
 if(edge)s+=`<path d="${smooth(jit(P,j*.6))}" fill="none" stroke="${mix(c,'#2a1e3a',.35)}" stroke-width=".9" opacity="${f(edge*op)}"/>`;
 if(pen)s+=`<path d="${smooth(jit(P,.5))}" fill="none" stroke="${pen}" stroke-width="${penW}" opacity=".55" stroke-linecap="round"/>`;
 return s}
/* плоский рисунок → акварельный: у каждой залитой формы ореол растёкшегося пигмента (в размытый слой)
   и тёмная кромка, как у высохшей капли. Нужен для зверей, перенесённых из плоских сцен. */
function wcify(src,k=.35){const ed=src.replace(/<(path|circle|ellipse|rect)\b([^>]*?)fill="(#[0-9a-fA-F]{6})"([^>]*?)\/>/g,(m,tag,a,c,b)=>{
 if(/stroke=/.test(a+b))return m;
 return `<${tag}${a}fill="${c}"${b} stroke="${mix(c,'#2a1e3a',k)}" stroke-width=".8" stroke-opacity=".55"/>`});
 return `<g filter="url(#bl)" opacity=".5">${src.replace(/ class="[^"]*"/g,'')}</g>${ed}`}
/* лента вдоль линии: ширина от w0 к w1 (шарф, хвост, стебель) */
function ribbon(L,w0,w1){const A=[],B=[];L.forEach((p,i)=>{const q=L[Math.min(i+1,L.length-1)],o=L[Math.max(i-1,0)],dx=q[0]-o[0],dy=q[1]-o[1],d=Math.hypot(dx,dy)||1,w=(w0+(w1-w0)*i/(L.length-1))/2;A.push([p[0]-dy/d*w,p[1]+dx/d*w]);B.push([p[0]+dy/d*w,p[1]-dx/d*w])});return A.concat(B.reverse())}
/* мазок-линия (открытый путь) с неровной толщиной: рисуем 2 штриха поверх */
function stroke(P,c,w=1,op=.8){return `<path d="${smooth(jit(P,.4),false)}" fill="none" stroke="${c}" stroke-width="${f(w)}" stroke-linecap="round" stroke-linejoin="round" opacity="${f(op)}"/><path d="${smooth(jit(P,.6),false)}" fill="none" stroke="${c}" stroke-width="${f(w*.55)}" stroke-linecap="round" opacity="${f(op*.6)}"/>`}
/* мягкое свечение без фильтра: радиальный градиент */
const glow=(id,c,a=.8)=>`<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${a}"/><stop offset=".45" stop-color="${c}" stop-opacity="${f(a*.35)}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
/* зерно бумаги/пигмента — накладывается один раз на неподвижную часть рисунка */
const GRAIN=`<filter id="bl" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1.6"/></filter><filter id="gr" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .28 0 0 0 0 .2 0 0 0 0 .16 0 0 0 -.9 .36"/><feComposite in2="SourceGraphic" operator="in" result="n"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="n"/></feMerge></filter>`;
/* звезда-искра */
const spark=(x,y,r,c,cl='')=>`<path${cl?` class="${cl}"`:''} d="M${f(x)} ${f(y-r)}Q${f(x+r*.15)} ${f(y-r*.15)} ${f(x+r)} ${f(y)}Q${f(x+r*.15)} ${f(y+r*.15)} ${f(x)} ${f(y+r)}Q${f(x-r*.15)} ${f(y+r*.15)} ${f(x-r)} ${f(y)}Q${f(x-r*.15)} ${f(y-r*.15)} ${f(x)} ${f(y-r)}Z" fill="${c}"/>`;
/* обёртка файла: viewBox, defs, стили анимации с учётом reduced motion */
function svg(vb,body,{defs='',css='',title=''}={}){
 const st=css?`<style>${css}@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>`:'';
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}"${title?` role="img" aria-label="${title}"`:' aria-hidden="true"'}>${st}<defs>${GRAIN}${defs}</defs>${body}</svg>\n`}
module.exports={wcify,ribbon,grp,f,rng,seed,smooth,jit,ell,blob,shift,cen,mix,wash,stroke,glow,spark,svg,GRAIN,get R(){return R}};
