/* Мир «Дежавю»: ночной сюрреалистичный коллаж на весь экран. Бюст в облаке, арка с лестницей, дверь в облаках,
   растёкшиеся часы, плёнка, спираль, шахматные волны. Всё нарисовано SVG-кодом, без картинок. */
(()=>{
/* полноэкранный SVG-коллаж «Дежавю»: всё нарисовано кодом, без вырезок */
function deja(W,H,h){const r=h.rng(11),f=h.f,wide=W>560,u=wide?Math.min(1.25,H/520):1,rm=h.rm,c=n=>rm?'':` class="${n}"`;
let s='',fx='';
/* небо, свечение, звёзды */
s+=`<defs><linearGradient id="djK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#131a2c"/><stop offset=".55" stop-color="#1c2540"/><stop offset="1" stop-color="#2b3250"/></linearGradient>
<radialGradient id="djG"><stop offset="0" stop-color="#d6a978" stop-opacity=".42"/><stop offset=".55" stop-color="#8a6b62" stop-opacity=".14"/><stop offset="1" stop-color="#8a6b62" stop-opacity="0"/></radialGradient>
<linearGradient id="djM" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1ece3"/><stop offset=".55" stop-color="#cfc8bd"/><stop offset="1" stop-color="#8f8a86"/></linearGradient>
<linearGradient id="djS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3c99a"/><stop offset=".6" stop-color="#c98f78"/><stop offset="1" stop-color="#6d6a8f"/></linearGradient>
<linearGradient id="djC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf4ea"/><stop offset="1" stop-color="#b9b6c4"/></linearGradient>
<linearGradient id="djDo" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe2b0"/><stop offset="1" stop-color="#f3b670"/></linearGradient>
<radialGradient id="djV" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#0c1120" stop-opacity="0"/><stop offset="1" stop-color="#0c1120" stop-opacity=".7"/></radialGradient>
<filter id="djN" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .9 0 0 0 0 .85 0 0 0 0 .78 0 0 0 .07 0"/><feComposite in2="SourceGraphic" operator="in"/></filter></defs>
<rect width="${W}" height="${H}" fill="url(#djK)"/>`;
for(let i=0;i<90;i++)s+=`<circle cx="${f(r()*W)}" cy="${f(r()*H*.85)}" r="${f(.35+r()*.9)}" fill="${r()<.5?'#f2d39c':'#e9ecff'}" opacity="${f(.2+r()*.55)}"/>`;
/* луна */
const mx=wide?W*.9:W*.86,my=wide?H*.14:H*.05+40;
s+=`<path d="M${f(mx)} ${f(my-22*u)}A${f(22*u)} ${f(22*u)} 0 1 0 ${f(mx+4*u)} ${f(my+22*u)}A${f(17*u)} ${f(17*u)} 0 1 1 ${f(mx)} ${f(my-22*u)}Z" fill="#f2d9aa" opacity=".9"/>`;
/* облако */
const cloud=(x,y,w,o)=>{let g=`<g transform="translate(${f(x)} ${f(y)})" opacity="${o||1}">`;const k=w/100;[[0,0,22],[20,-10,26],[44,-14,30],[68,-6,24],[86,2,16],[30,6,20],[56,8,20]].forEach(([a,b,R])=>{g+=`<circle cx="${f(a*k)}" cy="${f(b*k)}" r="${f(R*k)}" fill="url(#djC)"/>`});return g+`<path d="M${f(-18*k)} ${f(14*k)}H${f(100*k)}" stroke="#9da0b6" stroke-width="${f(3*k)}" opacity=".35"/></g>`};
/* шахматные волны */
const chk=(x0,y0,cols,rows,cw,amp,ph,flip)=>{let g='';const P=(i,j)=>{const t=j/rows,sc=.6+t*.9,x=x0+(i-cols/2)*cw*sc+(flip?-1:1)*t*cw*1.5,y=y0+j*cw*.62*(.7+t*.6)+Math.sin(i*.55+ph+j*.35)*amp*(.4+t);return[x,y]};
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const a=P(i,j),b=P(i+1,j),c2=P(i+1,j+1),d=P(i,j+1);g+=`<path d="M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}L${f(c2[0])} ${f(c2[1])}L${f(d[0])} ${f(d[1])}Z" fill="${(i+j)%2?'#efe8dc':'#1a1f2c'}"/>`}
  return g};
/* лестница в арке */
const arch=(x,y,w)=>{const hh=w*1.35,k=w/100;let g=`<g transform="translate(${f(x)} ${f(y)})">`;
  g+=`<path d="M0 ${f(hh)}V${f(w*.5)}A${f(w*.5)} ${f(w*.5)} 0 0 1 ${f(w)} ${f(w*.5)}V${f(hh)}Z" fill="#d9cfc2"/>`;
  g+=`<path d="M${f(12*k)} ${f(hh)}V${f(w*.5)}A${f(w*.5-12*k)} ${f(w*.5-12*k)} 0 0 1 ${f(w-12*k)} ${f(w*.5)}V${f(hh)}Z" fill="url(#djS)"/>`;
  g+=`<circle cx="${f(w*.62)}" cy="${f(w*.55)}" r="${f(9*k)}" fill="#fff3d6" opacity=".9"/>`;
  for(let i=0;i<9;i++){const sy=hh-i*9*k,sw=(w-24*k)*(1-i*.08);g+=`<path d="M${f(w/2-sw/2)} ${f(sy)}h${f(sw)}v${f(-4*k)}h${f(-sw)}Z" fill="${i%2?'#efe4d6':'#d8cbbb'}"/><path d="M${f(w/2-sw/2)} ${f(sy-4*k)}h${f(sw)}v${f(-5*k)}h${f(-sw)}Z" fill="#b9a99a"/>`}
  const fx2=w/2+4*k,fy=hh-9*9*k+6*k;g+=`<path d="M${f(fx2)} ${f(fy)}l${f(-2.6*k)} ${f(-9*k)}q${f(2.6*k)} ${f(-3*k)} ${f(5*k)} 0l${f(-1.2*k)} ${f(9*k)}Z" fill="#1d2233"/><circle cx="${f(fx2+.2*k)}" cy="${f(fy-11*k)}" r="${f(2.2*k)}" fill="#1d2233"/>`;
  g+=`<path d="M0 ${f(hh)}V${f(w*.5)}A${f(w*.5)} ${f(w*.5)} 0 0 1 ${f(w)} ${f(w*.5)}V${f(hh)}" fill="none" stroke="#8f8578" stroke-width="${f(1.4*k)}"/>`;
  return g+'</g>'};
/* бюст с облаком на глазах */
const bust=(x,y,w)=>{const k=w/100;let g=`<g transform="translate(${f(x)} ${f(y)}) scale(${f(k)})">`;
  g+=`<path d="M-62 150C-58 118-34 104-16 98L-12 78H12L16 98C34 104 58 118 62 150Z" fill="url(#djM)"/>`;
  g+=`<path d="M-50 150C-40 128-20 116 0 118 22 116 40 128 50 150" fill="none" stroke="#9c958c" stroke-width="1.4"/><path d="M-36 150C-28 134-12 126 2 128" fill="none" stroke="#a7a097" stroke-width="1.2"/>`;
  g+=`<path d="M-12 64V86C-6 92 6 92 12 86V64Z" fill="#cbc4b9"/>`;
  g+=`<ellipse cx="0" cy="30" rx="30" ry="40" fill="url(#djM)"/>`;
  for(let i=0;i<11;i++){const a=Math.PI*(1.05+i*.09),R=31;g+=`<circle cx="${f(Math.cos(a)*R)}" cy="${f(26+Math.sin(a)*R*1.05)}" r="${f(9+(i%3)*1.5)}" fill="${i%2?'#e3ddd3':'#d2cbc0'}"/>`}
  g+=`<path d="M-26 38C-28 54-22 66 0 72 22 66 28 54 26 38" fill="none" stroke="#a49d94" stroke-width="1"/><path d="M0 26V46L-5 50H4" fill="none" stroke="#9a938a" stroke-width="1.5" stroke-linejoin="round"/><path d="M-8 58Q0 62 8 58" stroke="#8d867d" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
  g+=`<ellipse cx="-31" cy="36" rx="4" ry="8" fill="#cfc8bd"/><ellipse cx="31" cy="36" rx="4" ry="8" fill="#bdb6ab"/>`;
  return g+'</g>'};
/* растёкшиеся часы */
const clock=(x,y,w)=>{const k=w/100;let g=`<g transform="translate(${f(x)} ${f(y)}) scale(${f(k)})">`;
  g+=`<path d="M-50 0C-50-30-28-46 0-46 28-46 50-30 50 0 50 18 38 22 34 40 30 62 24 92 14 96 4 100 6 70 0 56-6 44-20 42-30 34-44 24-50 14-50 0Z" fill="#efe6d4" stroke="#7d7062" stroke-width="2"/>`;
  g+=`<path d="M-42 0C-42-24-24-38 0-38 24-38 42-24 42 0 42 14 32 18 28 34" fill="none" stroke="#b9a98f" stroke-width="1.4"/>`;
  const R=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
  R.forEach((t,i)=>{const a=i/12*Math.PI*2-Math.PI/2,d=30,xx=Math.cos(a)*d,yy=Math.sin(a)*d*(a>0&&a<Math.PI?1.5:1);g+=`<text x="${f(xx)}" y="${f(yy+3)}" font-family="Cormorant Garamond,Georgia,serif" font-size="8" text-anchor="middle" fill="#3a3128" transform="rotate(${f(a>0&&a<Math.PI?(xx>0?-10:10):0)} ${f(xx)} ${f(yy)})">${t}</text>`});
  g+=`<path d="M0 0L14-16" stroke="#2a2420" stroke-width="2.4" stroke-linecap="round"/><path d="M0 0C-4 8-2 18 2 26" stroke="#2a2420" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle r="3" fill="#2a2420"/>`;
  g+=`<path d="M-50 0C-50-30-28-46 0-46 28-46 50-30 50 0" fill="none" stroke="#c9a36a" stroke-width="3"/>`;
  return g+'</g>'};
/* киноплёнка */
const film=(x,y,w,a)=>{const k=w/220,fh=60*k;let g=`<g transform="translate(${f(x)} ${f(y)}) rotate(${a})"><rect width="${f(w)}" height="${f(fh)}" fill="#151a26"/>`;
  for(let i=0;i<22;i++){g+=`<rect x="${f(4*k+i*10*k)}" y="${f(3*k)}" width="${f(5*k)}" height="${f(5*k)}" rx="1" fill="#d9d2c4"/><rect x="${f(4*k+i*10*k)}" y="${f(fh-8*k)}" width="${f(5*k)}" height="${f(5*k)}" rx="1" fill="#d9d2c4"/>`}
  for(let i=0;i<3;i++){const fx0=6*k+i*71*k,fw=66*k,fy0=11*k,fhh=fh-22*k;g+=`<rect x="${f(fx0)}" y="${f(fy0)}" width="${f(fw)}" height="${f(fhh)}" fill="url(#djS)"/><path d="M${f(fx0)} ${f(fy0+fhh)}L${f(fx0+fw*.3)} ${f(fy0+fhh*.55)}L${f(fx0+fw*.5)} ${f(fy0+fhh*.72)}L${f(fx0+fw*.75)} ${f(fy0+fhh*.4)}L${f(fx0+fw)} ${f(fy0+fhh)}Z" fill="#3b3f5c" opacity="${f(.6+i*.12)}"/><circle cx="${f(fx0+fw*(.3+i*.2))}" cy="${f(fy0+fhh*.3)}" r="${f(4*k)}" fill="#fff0d0"/>`}
  return g+'</g>'};
/* дверь в облаках */
const door=(x,y,w)=>{const hh=w*1.9;return `<g transform="translate(${f(x)} ${f(y)})"><rect x="${f(-6)}" y="-6" width="${f(w+12)}" height="${f(hh+6)}" fill="#cfc4b4"/><rect width="${f(w)}" height="${f(hh)}" fill="url(#djDo)"/><path d="M0 0L${f(w*.55)} ${f(hh*.08)}V${f(hh*.96)}L0 ${f(hh)}Z" fill="#3a3550"/><circle cx="${f(w*.46)}" cy="${f(hh*.52)}" r="${f(2.2)}" fill="#d9b178"/></g>`};
/* глаз */
const eye=(x,y,w)=>{const k=w/60;return `<g transform="translate(${f(x)} ${f(y)}) scale(${f(k)})"><path d="M-30 0C-16-18 16-18 30 0 16 18-16 18-30 0Z" fill="#f4efe6" stroke="#1c2230" stroke-width="1.6"/><circle r="11" fill="#5f7ea6"/><circle r="11" fill="none" stroke="#233047"/><circle r="5" fill="#0f141e"/><circle cx="-3.4" cy="-3.6" r="2" fill="#fff"/><path d="M-24-8-28-13M-14-13-16-19M0-15V-21M14-13 16-19M24-8 28-13" stroke="#1c2230" stroke-width="1.4" stroke-linecap="round"/></g>`};
/* спираль */
const spiral=(cx,cy,R,cl)=>{let d='';const n=5.5,st=180;for(let i=0;i<=st;i++){const t=i/st,a=t*n*Math.PI*2,rr=R*t;d+=(i?'L':'M')+f(cx+Math.cos(a)*rr)+' '+f(cy+Math.sin(a)*rr)}
  return `<g${c(cl)} style="transform-origin:${f(cx)}px ${f(cy)}px"><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R+4)}" fill="#141927"/><path d="${d}" fill="none" stroke="#efe6d4" stroke-width="${f(R/n*.46)}" stroke-linecap="round"/></g>`};
const spark=(x,y,R,dl)=>`<path d="M0 ${-R}C${f(R*.1)} ${f(-R*.2)} ${f(R*.2)} ${f(-R*.1)} ${R} 0 ${f(R*.2)} ${f(R*.1)} ${f(R*.1)} ${f(R*.2)} 0 ${R} ${f(-R*.1)} ${f(R*.2)} ${f(-R*.2)} ${f(R*.1)} ${-R} 0 ${f(-R*.2)} ${f(-R*.1)} ${f(-R*.1)} ${f(-R*.2)} 0 ${-R}Z" transform="translate(${f(x)} ${f(y)})" fill="#f2d39c"${c('djtw djst')} style="animation-delay:-${dl}s"/>`;
const title=(x,y,sz)=>`<text x="${f(x)}" y="${f(y)}" font-family="Marck Script,cursive" font-size="${f(sz)}" fill="#e8c690" transform="rotate(-8 ${f(x)} ${f(y)})">Déjà vu</text><path d="M${f(x+sz*.4)} ${f(y+sz*.42)}C${f(x+sz*1.6)} ${f(y+sz*.1)} ${f(x+sz*3.4)} ${f(y+sz*.1)} ${f(x+sz*3.6)} ${f(y+sz*.3)}" fill="none" stroke="#e8c690" stroke-width="1" opacity=".7"/>`;

if(wide){
  fx+=`<ellipse cx="${f(W*.66)}" cy="${f(H*.24)}" rx="${f(W*.3)}" ry="${f(H*.36)}" fill="url(#djG)"${c('djgl')}/>`;
  s+=film(44,H*.2,200,84)+arch(W*.47,H*.09,58)+title(W*.47,H*.31,24);
  s+=bust(W*.64,H*.1,90)+cloud(W*.64-50,H*.1+28,98);
  s+=door(W*.955,H*.5,24)+cloud(W*.92,H*.5+40,70,.95)+eye(W*.96,H*.76,34);
  s+=chk(W*.1,H*.86,10,5,24,6,0,0)+chk(W*.93,H*.88,8,5,20,5,1.4,1);
  s+=cloud(W*.22,H*.97,120,.9)+cloud(W*.62,H*.99,130,.85);
  fx+=spiral(4,H*.66,56,'djsp')+`<g${c('djcl')} style="transform-origin:${f(W*.955)}px ${f(H*.2)}px">${clock(W*.955,H*.22,58)}</g>`;
  fx+=`<g${c('djdr')}>${cloud(W*.04,H*.98,110,.7)}</g>`;
  fx+=spark(W*.42,H*.1,8,1)+spark(W*.82,H*.4,7,2)+spark(W*.04,H*.4,5,3)+spark(W*.7,H*.9,6,0);
}else{
  fx+=`<ellipse cx="${f(W*.68)}" cy="140" rx="${f(W*.6)}" ry="160"${c('djgl')} fill="url(#djG)"/>`;
  s+=film(-30,86,168,-8)+arch(W*.31,74,74);
  s+=`<g transform="translate(${f(W-92)} 48)">${bust(0,0,96)}</g>`+cloud(W-146,88,104);
  s+=chk(W*.12,H-110,9,5,22,5,0,0)+chk(W*.95,H-104,7,5,18,4,1.4,1);
  s+=door(W-30,H-250,22)+cloud(W-62,H-212,64,.9);
  s+=cloud(-30,H-30,120,.85)+cloud(W*.45,H-20,140,.85)+eye(W*.54,196,28);
  s+=title(14,206,32);
  fx+=spiral(-26,H-190,50,'djsp')+`<g${c('djcl')} style="transform-origin:${f(W*.6)}px 110px">${clock(W*.6,128,40)}</g>`;
  fx+=`<g${c('djdr')}>${cloud(W*.2,H*.72,80,.45)+cloud(W*.6,H*.82,90,.4)}</g>`;
  fx+=spark(W*.22,48,7,1)+spark(W*.5,60,6,2)+spark(W*.9,236,5,3)+spark(W*.06,H*.44,5,0);
}
for(let i=0;i<22;i++)fx+=`<circle cx="${f(r()*W)}" cy="${f(H*.3+r()*H*.6)}" r="${f(.6+r()*1.2)}" fill="#ffdca0"${c('djdu')} style="animation-delay:-${f(r()*10)}s;animation-duration:${f(8+r()*6)}s"/>`;
s+=`<rect width="${W}" height="${H}" filter="url(#djN)" fill="#fff"/><rect width="${W}" height="${H}" fill="url(#djV)"/>`;
return[s,fx]}
/* рваный край бумажной полосы для цитаты */
let tp='';{let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;const top=[],bot=[];for(let i=0;i<=40;i++){const x=(i/40*100).toFixed(1);top.push(`${x}% ${(r()*7).toFixed(1)}px`);bot.unshift(`${x}% calc(100% - ${(r()*7).toFixed(1)}px)`)}tp=top.concat(bot).join(',')}
const stamp=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 60'%3E%3Cg fill='none' stroke='%235b4a3a' stroke-width='1.1' opacity='.55'%3E%3Ccircle cx='88' cy='30' r='22'/%3E%3Ccircle cx='88' cy='30' r='17' stroke-dasharray='2 2'/%3E%3Cpath d='M2 20c10-5 20 5 30 0s20-5 30 0M2 28c10-5 20 5 30 0s20-5 30 0M2 36c10-5 20 5 30 0s20-5 30 0M2 44c10-5 20 5 30 0s20-5 30 0'/%3E%3Cpath d='M80 24h16M78 30h20M80 36h16'/%3E%3C/g%3E%3C/svg%3E")`;
(self.MW=self.MW||{}).deja={
font:'Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Marck+Script',
css:`[data-w=deja]{--emp:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-20 -20 40 40'%3E%3Cpath d='M-18 0C-9-11 9-11 18 0 9 11-9 11-18 0ZM0-6A6 6 0 1 0 0 6 6 6 0 1 0 0-6Z' fill-rule='evenodd'/%3E%3Ccircle r='2.6'/%3E%3C/svg%3E")}
[data-w=deja]{--soft:#2c3753;--softink:#f3e9d8;--ib:#f3e9d8;--mb:#c3bbb0;--inbg:#2b3552;--shbg:#222b43;--fn:"Cormorant Garamond",Georgia,serif;--fns:1.18}
[data-w=deja] body{background:#1b2438 radial-gradient(1200px 700px at 70% 10%,#5b4d4a55,transparent 60%) no-repeat;background-attachment:fixed}
[data-w=deja] .hero{padding-top:214px}@media(min-width:960px){[data-w=deja] .hero{padding-top:110px}}
[data-w=deja] #sky{background:transparent}[data-w=deja] #sky::after{display:none}
[data-w=deja] h1{font-weight:500;letter-spacing:-.01em}
[data-w=deja] .card,[data-w=deja] .goal,[data-w=deja] .bed,[data-w=deja] .tree,[data-w=deja] .mo,[data-w=deja] .note,[data-w=deja] .sec .bd{position:relative;background:linear-gradient(160deg,#2d3958d9,#1d2640d9);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);box-shadow:inset 0 0 0 1px #e3bf8a55,inset 0 1px 0 #fff2,0 24px 40px -24px #000d;border-radius:18px}
[data-w=deja] .card,[data-w=deja] .goal{padding:22px 20px}
[data-w=deja] .card::before{content:"";position:absolute;left:14px;top:14px;width:14px;height:14px;pointer-events:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-10 -10 20 20'%3E%3Cpath d='M0-10C1 -2 2-1 10 0 2 1 1 2 0 10-1 2-2 1-10 0-2-1-1-2 0-10Z' fill='%23e8c690'/%3E%3C/svg%3E") no-repeat;opacity:.9;animation:djTw 3.4s ease-in-out infinite}
[data-w=deja] .card>h2,[data-w=deja] .card>.k:first-child,[data-w=deja] .gw>h2{padding-left:22px}
[data-w=deja] .qt{position:relative;background:#efe4d0 var(--grain);color:#2a2620;clip-path:polygon(${tp});padding:36px 120px 26px 22px;box-shadow:none;border-radius:0}
[data-w=deja] .qt .qk{color:#7a6a55;top:14px;left:22px}[data-w=deja] .qt .qr{top:auto;bottom:8px;right:10px;color:#5b4a3a;z-index:1}[data-w=deja] .qt blockquote{color:#2a2620;font-style:italic;font-weight:600}[data-w=deja] .qt figcaption{color:#6b5f50}
[data-w=deja] .qt::before{content:"";position:absolute;right:96px;top:50%;width:110px;height:56px;transform:translateY(-50%) rotate(-6deg);background:${stamp} no-repeat;pointer-events:none}
[data-w=deja] .qt::after{content:"";position:absolute;right:6px;top:8px;width:96px;height:78px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 80'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23f3c99a'/%3E%3Cstop offset='.6' stop-color='%23c98f78'/%3E%3Cstop offset='1' stop-color='%236d6a8f'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='96' height='80' fill='%23f6f1e7'/%3E%3Crect x='6' y='6' width='84' height='56' fill='url(%23g)'/%3E%3Cpath d='M6 62 30 40 44 50 66 32 90 62Z' fill='%233b3f5c'/%3E%3Ccircle cx='62' cy='20' r='6' fill='%23fff0d0'/%3E%3C/svg%3E") center/contain no-repeat;transform:rotate(5deg);pointer-events:none}
@media(max-width:420px){[data-w=deja] .qt{padding-right:92px}[data-w=deja] .qt::before{display:none}[data-w=deja] .qt::after{width:78px;height:64px}}
[data-w=deja] .dc::after{content:"";position:absolute;right:12px;top:-14px;width:86px;height:58px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-32 -24 64 48'%3E%3Cpath d='M-30 0C-16-18 16-18 30 0 16 18-16 18-30 0Z' fill='%23f4efe6' stroke='%23e8c690' stroke-width='1.6'/%3E%3Ccircle r='11' fill='%235f7ea6'/%3E%3Ccircle r='5' fill='%230f141e'/%3E%3Ccircle cx='-3.4' cy='-3.6' r='2' fill='%23fff'/%3E%3Cpath d='M-24-8-28-13M-14-13-16-19M0-15V-21M14-13 16-19M24-8 28-13' stroke='%23e8c690' stroke-width='1.4' stroke-linecap='round'/%3E%3C/svg%3E") center/contain no-repeat;transform:rotate(-4deg);pointer-events:none}
[data-w=deja] .dcf{background:linear-gradient(160deg,#3a4568,#232c48);color:#f3e9d8;box-shadow:inset 0 0 0 1px #e3bf8a66}
[data-w=deja] .dcb{background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-60 -60 120 120'%3E%3Ccircle r='59' fill='%23141927'/%3E%3Cpath d='M0.0%200.0L0.3%200.1L0.6%200.3L0.9%200.6L1.0%201.0L1.0%201.5L0.8%201.9L0.5%202.4L0.0%202.8L-0.6%203.1L-1.3%203.2L-2.1%203.2L-3.0%203.0L-3.8%202.5L-4.5%201.9L-5.1%201.0L-5.6%200.0L-5.8%20-1.2L-5.8%20-2.4L-5.5%20-3.7L-4.9%20-4.9L-4.1%20-6.1L-2.9%20-7.1L-1.6%20-7.9L-0.0%20-8.4L1.7%20-8.6L3.5%20-8.4L5.3%20-7.9L6.9%20-6.9L8.4%20-5.6L9.7%20-4.0L10.6%20-2.1L11.2%20-0.0L11.3%202.3L11.0%204.6L10.2%206.8L8.9%208.9L7.2%2010.8L5.1%2012.3L2.7%2013.4L0.0%2014.0L-2.8%2014.1L-5.6%2013.6L-8.4%2012.5L-10.9%2010.9L-13.1%208.8L-14.9%206.2L-16.1%203.2L-16.8%200.0L-16.8%20-3.3L-16.2%20-6.7L-14.8%20-9.9L-12.9%20-12.9L-10.3%20-15.4L-7.2%20-17.5L-3.8%20-18.9L-0.0%20-19.6L3.9%20-19.6L7.8%20-18.8L11.5%20-17.2L14.8%20-14.8L17.8%20-11.9L20.0%20-8.3L21.6%20-4.3L22.4%20-0.0L22.3%204.4L21.3%208.8L19.5%2013.0L16.8%2016.8L13.4%2020.1L9.4%2022.6L4.8%2024.4L0.0%2025.2L-5.0%2025.1L-9.9%2023.9L-14.6%2021.8L-18.8%2018.8L-22.4%2015.0L-25.2%2010.4L-27.1%205.4L-28.0%200.0L-27.8%20-5.5L-26.5%20-11.0L-24.2%20-16.1L-20.8%20-20.8L-16.5%20-24.7L-11.5%20-27.8L-5.9%20-29.9L-0.0%20-30.8L6.1%20-30.6L12.1%20-29.1L17.7%20-26.5L22.8%20-22.8L27.1%20-18.1L30.4%20-12.6L32.6%20-6.5L33.6%20-0.0L33.3%206.6L31.7%2013.1L28.8%2019.3L24.7%2024.7L19.6%2029.4L13.7%2033.0L7.0%2035.4L-0.0%2036.4L-7.2%2036.0L-14.2%2034.3L-20.8%2031.1L-26.7%2026.7L-31.7%2021.2L-35.6%2014.7L-38.1%207.6L-39.2%200.0L-38.8%20-7.7L-36.9%20-15.3L-33.5%20-22.4L-28.7%20-28.7L-22.8%20-34.0L-15.8%20-38.2L-8.1%20-40.8L-0.0%20-42.0L8.3%20-41.5L16.3%20-39.4L23.9%20-35.8L30.7%20-30.7L36.4%20-24.3L40.7%20-16.9L43.6%20-8.7L44.8%20-0.0L44.3%208.8L42.0%2017.4L38.1%2025.5L32.7%2032.7L25.9%2038.7L17.9%2043.3L9.2%2046.3L-0.0%2047.6L-9.4%2047.0L-18.5%2044.6L-27.0%2040.5L-34.6%2034.6L-41.0%2027.4L-45.9%2019.0L-49.1%209.8L-50.4%200.0L-49.8%20-9.9L-47.2%20-19.6L-42.8%20-28.6L-36.6%20-36.6L-29.0%20-43.4L-20.1%20-48.5L-10.3%20-51.8L-0.0%20-53.2L10.4%20-52.5L20.6%20-49.8L30.1%20-45.1L38.6%20-38.6L45.7%20-30.5L51.1%20-21.2L54.6%20-10.9L56.0%20-0.0' fill='none' stroke='%23efe6d4' stroke-width='5' stroke-linecap='round'/%3E%3C/svg%3E") center/100% no-repeat;border:0;border-radius:50%;animation:djSp 30s linear infinite;opacity:.9}
[data-w=deja] .day,[data-w=deja] .chip,[data-w=deja] .kpi,[data-w=deja] .lang{background:#ffffff12;box-shadow:inset 0 0 0 1px #e3bf8a33}
[data-w=deja] .day.on,[data-w=deja] .chip.on{background:linear-gradient(#f4dcb4,#ddb987);color:#2a2131;box-shadow:0 0 18px #e3bf8a66}
[data-w=deja] .btn,[data-w=deja] .note .btn{background:linear-gradient(#f4dcb4,#dcb784);color:#2a2131;box-shadow:0 8px 22px -10px #e3bf8a}
[data-w=deja] .yb{background:#ffffff1a}[data-w=deja] .yb i,[data-w=deja] .pbar i{background:linear-gradient(90deg,#f4dcb4,#c9a06a)}
[data-w=deja] .rd .rf{stroke:#e3bf8a55}[data-w=deja] .rd .rp{stroke:#e3bf8a}
[data-w=deja] .pin{background:#2b3552;color:#f3e9d8;box-shadow:inset 0 0 0 1px #e3bf8a77}[data-w=deja] .st.cur .pin{background:#ecd2a8;color:#2a2131}[data-w=deja] .pin em{background:#f3e9d8;color:#1b2438}
[data-w=deja] .gp i.on{background:#e3bf8a}
[data-w=deja] input,[data-w=deja] select,[data-w=deja] textarea,[data-w=deja] .datef{color:#f3e9d8;box-shadow:inset 0 0 0 1px #e3bf8a44}
[data-w=deja] .bed::after{box-shadow:inset 0 0 0 1px #e3bf8a88}
[data-w=deja]{--shelf:#7d7a8c;--shelf2:#4a475a}
[data-w=deja] .brand{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:22px;display:flex;align-items:center;gap:8px}[data-w=deja] .brand::before{content:"";width:16px;height:16px;flex:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-10 -10 20 20'%3E%3Cpath d='M0-10C1 -2 2-1 10 0 2 1 1 2 0 10-1 2-2 1-10 0-2-1-1-2 0-10Z' fill='%23e8c690'/%3E%3C/svg%3E") no-repeat;animation:djTw 3s ease-in-out infinite}
.djsp{transform-box:fill-box;transform-origin:center;animation:djSp 40s linear infinite}@keyframes djSp{to{transform:rotate(360deg)}}
.djcl{transform-box:fill-box;transform-origin:50% 0;animation:djCl 5s ease-in-out infinite alternate}@keyframes djCl{from{transform:rotate(-3deg)}to{transform:rotate(3deg) scaleY(1.03)}}
.djdr{animation:djDr 30s ease-in-out infinite alternate}@keyframes djDr{to{transform:translateX(-30px)}}
.djey{animation:djEy 14s ease-in-out infinite alternate}@keyframes djEy{from{transform:translateX(-14px)}to{transform:translateX(16px)}}
.djfl{animation:djFl 7s ease-in-out infinite alternate}@keyframes djFl{to{transform:translateY(-6px) rotate(1.5deg)}}
.djtw{animation:djTw 3.6s ease-in-out infinite}@keyframes djTw{50%{opacity:.25;transform:scale(.7)}}
.djst{transform-box:fill-box;transform-origin:center}
.djdu{animation:djDu 10s linear infinite}@keyframes djDu{0%{transform:translateY(0);opacity:0}20%{opacity:.9}100%{transform:translateY(-80px);opacity:0}}
.djgl{animation:djGl 6s ease-in-out infinite alternate}@keyframes djGl{to{opacity:.55}}
@media(prefers-reduced-motion:reduce){.djsp,.djcl,.djdr,.djey,.djfl,.djtw,.djdu,.djgl{animation:none}}`,
scene(W,H,h){return h.rit?deja(W,H,h)[0]:''},
bg(W,H,h){return deja(W,H,h)},
cells:`<symbol id="yc0" viewBox="0 0 20 20"><path d="M5 10C8 12.6 12 12.6 15 10" fill="none" stroke="#8d93a3" stroke-width="1.1" stroke-linecap="round"/></symbol>
<symbol id="yc1" viewBox="0 0 20 20"><path d="M3.5 10C7 13 13 13 16.5 10" fill="none" stroke="#e9dcc4" stroke-width="1.2" stroke-linecap="round"/><path d="M6 11.8 5.2 13.6M10 12.6V14.6M14 11.8 14.8 13.6" stroke="#e9dcc4" stroke-width=".9" stroke-linecap="round"/></symbol>
<symbol id="yc2" viewBox="0 0 20 20"><path d="M3 10C7 6.6 13 6.6 17 10 13 13.4 7 13.4 3 10Z" fill="#f4f1ea" stroke="#1c2230" stroke-width="1"/><circle cx="10" cy="10" r="2.6" fill="#6584ab"/><circle cx="10" cy="10" r="1.1" fill="#0f141e"/></symbol>
<symbol id="yc3" viewBox="0 0 20 20"><path d="M1.6 10C6 4.6 14 4.6 18.4 10 14 15.4 6 15.4 1.6 10Z" fill="#f4f1ea" stroke="#1c2230" stroke-width="1.1"/><circle cx="10" cy="10" r="3.8" fill="#c9a56a"/><circle cx="10" cy="10" r="1.6" fill="#0f141e"/><circle cx="8.8" cy="8.6" r=".8" fill="#fff"/></symbol>
<symbol id="ycf" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1" fill="#8d93a3" opacity=".5"/></symbol>`
};})();
