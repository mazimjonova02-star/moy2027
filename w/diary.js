/* Мир «Дневник»: гербарий на состаренной бумаге во весь экран. Деревянный стол, лист бумаги с рваным краем, кружево, сухие цветы на скотче,
   лаванда, папоротник на карточке, штамп, полароид, бечёвка. Всё SVG-кодом, бумага — feTurbulence. */
(()=>{
function diary(W,H,h){const r=h.rng(19),f=h.f,u=Math.max(.75,Math.min(1.2,Math.min(W,H*.9)/420)),wide=W>560,uz=h.L==='uz';
  const torn=(x0,y0,x1,y1,j)=>{let d=`M${f(x0)} ${f(y0)}`;const n=Math.round((x1-x0)/14);for(let i=1;i<=n;i++)d+=`L${f(x0+(x1-x0)*i/n)} ${f(y0+(r()-.5)*j)}`;const m=Math.round((y1-y0)/14);for(let i=1;i<=m;i++)d+=`L${f(x1+(r()-.5)*j)} ${f(y0+(y1-y0)*i/m)}`;for(let i=n-1;i>=0;i--)d+=`L${f(x0+(x1-x0)*i/n)} ${f(y1+(r()-.5)*j)}`;for(let i=m-1;i>0;i--)d+=`L${f(x0+(r()-.5)*j)} ${f(y0+(y1-y0)*i/m)}`;return d+'Z'};
  const leaf=(x,y,l,a,c)=>`<path d="M0 0C${f(l*.4)} ${f(-l*.25)} ${f(l*.3)} ${f(-l*.8)} 0 ${f(-l)}C${f(-l*.3)} ${f(-l*.8)} ${f(-l*.4)} ${f(-l*.25)} 0 0Z" transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})" fill="${c}"/><path d="M0 0V${f(-l*.9)}" transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})" stroke="#00000022" stroke-width=".7"/>`;
  const sprig=(x,y,l,a,c,n)=>{let s=`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})"><path d="M0 0Q${f(l*.08)} ${f(-l*.5)} 0 ${f(-l)}" stroke="#6b6a3a" stroke-width="${f(1.3*u)}" fill="none"/>`;for(let i=1;i<=n;i++){const t=i/(n+1),ll=l*.26*(1-t*.4);s+=leaf(0,-l*t,ll,-55,c)+leaf(0,-l*t+ll*.2,ll,55,c)}return s+leaf(0,-l,l*.18,0,c)+'</g>'};
  const lav=(x,y,l,a)=>{let s=`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})"><path d="M0 0V${f(-l)}" stroke="#7a7a4a" stroke-width="${f(1.2*u)}"/>`;for(let i=0;i<12;i++){const yy=-l*.55-i*l*.04;s+=`<ellipse cx="${f((i%2?2.6:-2.6)*u)}" cy="${f(yy)}" rx="${f(2.2*u)}" ry="${f(3.6*u)}" fill="${i%3?'#8a6fb8':'#a58bd0'}" transform="rotate(${i%2?25:-25} ${f((i%2?2.6:-2.6)*u)} ${f(yy)})"/>`}return s+'</g>'};
  const hyd=(x,y,R,a)=>`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})">${[0,90,180,270].map(d=>`<g transform="rotate(${d})"><path d="M0 0C${f(R*.6)} ${f(-R*.2)} ${f(R*.7)} ${f(-R*.95)} 0 ${f(-R*1.05)}C${f(-R*.7)} ${f(-R*.95)} ${f(-R*.6)} ${f(-R*.2)} 0 0Z" fill="#ecd59a" stroke="#c9a868" stroke-width=".8"/><path d="M0-2V${f(-R*.85)}M0 ${f(-R*.4)}l${f(R*.2)} ${f(-R*.2)}M0 ${f(-R*.4)}l${f(-R*.2)} ${f(-R*.2)}" stroke="#c9a868" stroke-width=".7" fill="none"/></g>`).join('')}<circle r="${f(R*.12)}" fill="#a8803a"/></g>`;
  const tape=(x,y,w,a,c)=>`<rect x="${f(x-w/2)}" y="${f(y-7*u)}" width="${f(w)}" height="${f(14*u)}" fill="${c||'#e9dcbc'}" opacity=".82" transform="rotate(${f(a)} ${f(x)} ${f(y)})"/>`;
  /* стол и бумага */
  const px0=wide?W*.07:8*u,px1=wide?W*.93:W-8*u,py0=wide?36:44*u,py1=H+20;
  let s=`<defs><filter id="dyN" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .45 0 0 0 0 .35 0 0 0 0 .2 0 0 0 .09 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
<filter id="dyWd" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".006 .12" numOctaves="3" seed="9"/><feColorMatrix values="0 0 0 0 .25 0 0 0 0 .15 0 0 0 0 .07 0 0 0 .5 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
<filter id="dySh" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="${f(6*u)}"/></filter>
<linearGradient id="dyW" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a5434"/><stop offset=".5" stop-color="#9a6e46"/><stop offset="1" stop-color="#6a462a"/></linearGradient>
<radialGradient id="dyP" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#f8efdb"/><stop offset=".7" stop-color="#f0e2c4"/><stop offset="1" stop-color="#dcc69c"/></radialGradient>
<radialGradient id="dySt"><stop offset="0" stop-color="#b08a4a" stop-opacity=".25"/><stop offset="1" stop-color="#b08a4a" stop-opacity="0"/></radialGradient>
<linearGradient id="dyPo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe0e6"/><stop offset=".5" stop-color="#f3e3bf"/><stop offset=".55" stop-color="#b9b07a"/><stop offset="1" stop-color="#8a9a4a"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#dyW)"/><rect width="${W}" height="${H}" fill="#fff" filter="url(#dyWd)"/>
<path d="${torn(px0+6,py0+8,px1+6,py1+8,5*u)}" fill="#3a2414" opacity=".5" filter="url(#dySh)"/>
<path d="${torn(px0,py0,px1,py1,5*u)}" fill="url(#dyP)"/><path d="${torn(px0,py0,px1,py1,5*u)}" fill="#fff" filter="url(#dyN)"/>
${[[.2,.3,.25],[.8,.15,.2],[.7,.75,.3],[.15,.85,.22]].map(([x,y,k])=>`<ellipse cx="${f(W*x)}" cy="${f(H*y)}" rx="${f(W*k)}" ry="${f(H*k*.6)}" fill="url(#dySt)"/>`).join('')}`;
  /* кружевная салфетка слева сверху */
  const lx=wide?20*u:-10*u,ly=wide?60*u:40*u,LR=(wide?80:60)*u;let lace=`<g transform="translate(${f(lx)} ${f(ly)})" opacity=".95"><circle r="${f(LR)}" fill="#f7f1e4"/>`;
  for(let i=0;i<36;i++){const a=i/36*6.283;lace+=`<circle cx="${f(Math.cos(a)*LR)}" cy="${f(Math.sin(a)*LR)}" r="${f(LR*.09)}" fill="#f7f1e4"/>`}
  for(let k=1;k<4;k++){const RR=LR*(.25+k*.2),n=8+k*8;for(let i=0;i<n;i++){const a=i/n*6.283+k;lace+=`<circle cx="${f(Math.cos(a)*RR)}" cy="${f(Math.sin(a)*RR)}" r="${f(LR*.035)}" fill="#c9b48e"/>`}lace+=`<circle r="${f(RR+LR*.07)}" fill="none" stroke="#e0d3b8" stroke-width="${f(1.2*u)}"/>`}
  s+=lace+'</g>';
  /* карточка с папоротником слева */
  const fcx=wide?W*.035:-30*u,fcy=wide?H*.48:H*.5;s+=`<g transform="translate(${f(fcx)} ${f(fcy)}) rotate(-6)"><rect x="${f(-40*u)}" y="${f(-70*u)}" width="${f(110*u)}" height="${f(150*u)}" fill="#efe4c9" stroke="#d6c49e"/>${sprig(15*u,60*u,120*u,0,'#7d8a52',9)}</g>`;
  /* бечёвка с бантом */
  const tbx=wide?W*.06:W*.1,tby=H*.86;s+=`<g transform="translate(${f(tbx)} ${f(tby)}) scale(${f(u)})" fill="none" stroke="#c9a46a" stroke-width="2.2" stroke-linecap="round"><path d="M-60 -20C-20-10 20 10 70 20"/><path d="M0 0C-20-24-34-6-14 2 6 6 0 0 0 0C20-24 34-6 14 2-6 6 0 0 0 0"/><path d="M0 0-8 26M0 0 10 24"/></g>`;
  /* засушенная гортензия сверху, на скотче */
  const hx=wide?W*.47:W*.56,hy=wide?62*u:86*u;s+=`<path d="${torn(hx-48*u,hy-44*u,hx+48*u,hy+44*u,4*u)}" fill="#efe3c6" transform="rotate(-4 ${f(hx)} ${f(hy)})"/>${hyd(hx,hy,24*u,10)}${sprig(hx+30*u,hy+30*u,70*u,40,'#7d8a52',4)}${tape(hx,hy-44*u,50*u,-8)}`;
  /* лаванда слева у даты */
  s+=lav(wide?W*.045:W*.03,wide?H*.66:H*.62,70*u,-14)+lav(wide?W*.05:W*.045,wide?H*.66:H*.62,60*u,4)+tape(wide?W*.045:W*.035,wide?H*.66-10*u:H*.62-10*u,30*u,10);
  /* штамп «Гербарий моего 2027» */
  const sx=wide?W*.74:W*.73,sy=wide?78*u:150*u,sw=84*u,sh=50*u;let perf='';for(let i=0;i<=12;i++){perf+=`<circle cx="${f(-sw/2+i*sw/12)}" cy="${f(-sh/2)}" r="${f(2.2*u)}" fill="#f0e2c4"/><circle cx="${f(-sw/2+i*sw/12)}" cy="${f(sh/2)}" r="${f(2.2*u)}" fill="#f0e2c4"/>`}
  s+=`<g transform="translate(${f(sx)} ${f(sy)}) rotate(-8)"><rect x="${f(-sw/2)}" y="${f(-sh/2)}" width="${f(sw)}" height="${f(sh)}" fill="#ece0c4" stroke="#b8a27a" stroke-width="1"/>${perf}<rect x="${f(-sw/2+5*u)}" y="${f(-sh/2+5*u)}" width="${f(sw-10*u)}" height="${f(sh-10*u)}" fill="none" stroke="#8a7a5a" stroke-width=".8"/><text x="${f(-sw/2+10*u)}" y="${f(-2*u)}" font-family="Cormorant Garamond,Georgia,serif" font-style="italic" font-size="${f(13*u)}" fill="#4a3a24">${uz?'Gerbariy':'Гербарий'}</text><text x="${f(-sw/2+10*u)}" y="${f(14*u)}" font-family="Cormorant Garamond,Georgia,serif" font-style="italic" font-size="${f(11*u)}" fill="#4a3a24">${uz?'2027-yilim':'моего 2027'}</text>${lav(sw/2-14*u,sh/2-6*u,30*u,8)}</g>
<g transform="translate(${f(sx-10*u)} ${f(sy+sh*.75)})" fill="none" stroke="#8a6a3a" stroke-width="1" opacity=".6">${[0,1,2,3].map(i=>`<path d="M0 ${f(i*5*u)}c${f(10*u)} ${f(-4*u)} ${f(20*u)} ${f(4*u)} ${f(30*u)} 0s${f(20*u)} ${f(-4*u)} ${f(30*u)} 0"/>`).join('')}</g>`;
  /* листья и гипсофила справа */
  s+=sprig(W+6*u,H*.22,140*u,-150,'#6f7d3e',6)+sprig(W-4*u,H*.08,90*u,-125,'#8a9650',5);
  for(let i=0;i<5;i++){const bx=W-(10+r()*40)*u,by=H*(.42+r()*.2);s+=`<path d="M${f(bx)} ${f(by+80*u)}Q${f(bx-10*u)} ${f(by+30*u)} ${f(bx-20*u+r()*20*u)} ${f(by)}" stroke="#9a9a6a" stroke-width="${f(1*u)}" fill="none"/>`;for(let j=0;j<6;j++)s+=`<circle cx="${f(bx-20*u+r()*24*u)}" cy="${f(by+(r()-.5)*18*u)}" r="${f((2+r()*1.6)*u)}" fill="#fbf6ea" stroke="#d6caa8" stroke-width=".6"/>`}
  /* вторая гортензия справа и лаванда снизу */
  s+=hyd(wide?W*.86:W*.88,wide?H*.56:H*.62,20*u,-20)+tape(wide?W*.86:W*.88,wide?H*.56+26*u:H*.62+26*u,44*u,24)+sprig(wide?W*.86:W*.88,(wide?H*.56:H*.62)+20*u,60*u,170,'#7d8a52',3);
  s+=lav(W*.58,H+10,110*u,-34)+lav(W*.6,H+10,100*u,-22)+lav(W*.62,H+14,90*u,-44);
  /* полароид с пейзажем снизу справа */
  const ox=wide?W*.8:W*.78,oy=H-(wide?70:60)*u,ow=(wide?110:86)*u;s+=`<g transform="translate(${f(ox)} ${f(oy)}) rotate(6)"><rect x="${f(-ow/2-6*u)}" y="${f(-ow*.45-6*u)}" width="${f(ow+12*u)}" height="${f(ow*.9+26*u)}" fill="#fbf7ee" stroke="#d6c8a8"/><rect x="${f(-ow/2)}" y="${f(-ow*.45)}" width="${f(ow)}" height="${f(ow*.75)}" fill="url(#dyPo)"/><path d="M${f(-ow/2)} ${f(ow*.05)}C${f(-ow*.2)} ${f(-ow*.1)} ${f(ow*.1)} ${f(ow*.02)} ${f(ow/2)} ${f(-ow*.06)}V${f(ow*.3)}H${f(-ow/2)}Z" fill="#9aa46a"/>${Array.from({length:14},()=>`<circle cx="${f((r()-.5)*ow*.9)}" cy="${f(ow*(.12+r()*.16))}" r="${f(1.3*u)}" fill="${r()<.5?'#e8c24a':'#a58bd0'}"/>`).join('')}${tape(0,-ow*.45-6*u,40*u,-6)}</g>`;
  /* живой слой: солнечный блик и покачивание лаванды */
  let fx=`<defs><radialGradient id="dyL"><stop offset="0" stop-color="#fff6d8" stop-opacity=".55"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></radialGradient></defs><ellipse class="dyLt" cx="${f(W*.35)}" cy="${f(H*.2)}" rx="${f(W*.35)}" ry="${f(H*.25)}" fill="url(#dyL)"/>`;
  fx+=`<g class="dySw" style="transform-origin:${f(W*.6)}px ${f(H)}px">${lav(W*.66,H+12,96*u,-8)}</g><g class="dySw" style="transform-origin:${f(W)}px ${f(H*.22)}px;animation-delay:-2s">${sprig(W+4*u,H*.3,70*u,-160,'#8a9650',3)}</g>`;
  return [s,h.rm?fx.replace(/class="dy\w+"/g,''):fx];
}
const M={
font:'Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600',
css:`[data-w=diary]{--ib:#3a3024;--mb:#6f624e;--inbg:#fffaf0;--shbg:#fbf5e8;--soft:#efe4c9;--softink:#3a3024;--fn:"Cormorant Garamond",Georgia,serif;--fns:1.18;--chip:#fbf5e8cc;--emp:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-20 -20 40 40'%3E%3Cg%3E%3Cpath d='M0-2C6-4 8-12 0-15-8-12-6-4 0-2Z'/%3E%3Cpath d='M2 0C4 6 12 8 15 0 12-8 4-6 2 0Z'/%3E%3Cpath d='M0 2C6 4 8 12 0 15-8 12-6 4 0 2Z'/%3E%3Cpath d='M-2 0C-4 6-12 8-15 0-12-8-4-6-2 0Z'/%3E%3C/g%3E%3C/svg%3E")}
[data-w=diary] body{background:#8a6240}[data-w=diary] #sky{background:transparent}[data-w=diary] #sky::after{display:none}
[data-w=diary] .hero{padding-top:118px}@media(min-width:960px){[data-w=diary] .hero{padding-top:84px}}
[data-w=diary] h1{font-style:italic;font-weight:500}[data-w=diary] .hero .sub:first-child,[data-w=diary] .hero>.wrap>p:first-child{display:inline-block;background:#efe0bfcc;padding:2px 8px;border-radius:3px}
[data-w=diary] .card,[data-w=diary] .goal,[data-w=diary] .qt,[data-w=diary] .note,[data-w=diary] .mo,[data-w=diary] .sec .bd,[data-w=diary] .tree{position:relative;background:#fbf5e8 var(--grain);border-radius:4px;box-shadow:inset 0 0 0 1px #e2d3b5,0 2px 0 #e9dcc0,0 14px 26px -16px #6a4a2a88}
[data-w=diary] .card::before,[data-w=diary] .qt::before{content:"";position:absolute;right:26px;top:-8px;width:64px;height:18px;transform:rotate(4deg);background:repeating-linear-gradient(90deg,#e7d9b8 0 8px,#efe3c6 8px 9px);opacity:.9;pointer-events:none}
[data-w=diary] .grid>.card:nth-child(2n)::before{right:auto;left:22px;transform:rotate(-5deg)}
[data-w=diary] .card::after,[data-w=diary] .goal::after{content:"";position:absolute;right:10px;bottom:8px;width:44px;height:52px;pointer-events:none;opacity:.55;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-22 -52 44 56'%3E%3Cpath d='M0 2Q2-24 0-48' stroke='%237d8a52' stroke-width='1.2' fill='none'/%3E%3Cg fill='%237d8a52'%3E%3Cpath d='M0-8C-8-10-12-16-10-20-4-18 0-14 0-8Z'/%3E%3Cpath d='M0-14C8-16 12-22 10-26 4-24 0-20 0-14Z'/%3E%3Cpath d='M0-24C-8-26-11-32-9-36-3-34 0-30 0-24Z'/%3E%3Cpath d='M0-30C7-32 10-38 8-42 3-40 0-36 0-30Z'/%3E%3C/g%3E%3C/svg%3E") no-repeat}
[data-w=diary] .play{gap:0;position:relative}[data-w=diary] .play>.card:first-child{border-radius:6px 0 0 6px;box-shadow:inset -10px 0 14px -10px #8a6a3a55,inset 0 0 0 1px #e2d3b5,0 14px 26px -16px #6a4a2a88}[data-w=diary] .play>.card:last-child{border-radius:0 6px 6px 0;box-shadow:inset 10px 0 14px -10px #8a6a3a55,inset 0 0 0 1px #e2d3b5,0 14px 26px -16px #6a4a2a88}
[data-w=diary] .play::after{content:"";position:absolute;left:50%;top:16%;bottom:16%;width:22px;transform:translateX(-50%);z-index:2;pointer-events:none;background:radial-gradient(circle at 50% 50%,transparent 5px,#9a9a9a 5.5px 7.5px,transparent 8px) center top/22px 33.3% repeat-y}
[data-w=diary] .play>.card::before{display:none}
[data-w=diary] .qt{border-radius:2px;clip-path:polygon(0 2px,8% 0,20% 3px,35% 0,52% 2px,68% 0,84% 3px,100% 0,99.6% 50%,100% 100%,82% calc(100% - 3px),64% 100%,46% calc(100% - 2px),28% 100%,10% calc(100% - 3px),0 100%,.4% 50%)}
[data-w=diary] .btn{background:#556b3a;color:#fff}[data-w=diary] .btn.ghost{background:transparent;color:#556b3a;box-shadow:inset 0 0 0 1.5px #556b3a}
[data-w=diary] .day,[data-w=diary] .chip{background:#fbf5e8;color:#3a3024;box-shadow:inset 0 0 0 1px #d9c9a6}[data-w=diary] .day.on,[data-w=diary] .chip.on{background:#556b3a;color:#fff;box-shadow:none}
[data-w=diary] .yb{background:#e2d3b5}[data-w=diary] .yb i,[data-w=diary] .pbar i{background:#556b3a}
[data-w=diary] .pin{background:#fbf5e8}[data-w=diary] .st.cur .pin{background:#556b3a;color:#fff}[data-w=diary] .rd .rf{stroke:#8a6a3a55}[data-w=diary] .rd .rp{stroke:#556b3a}
[data-w=diary] .top .brand{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-weight:600;font-size:22px}
@media(min-width:760px){[data-w=diary] .top .bar{background:#fbf5e8e6;border-radius:0 0 14px 14px;padding:0 18px;box-shadow:0 8px 20px -14px #6a4a2a}}
.dyLt{animation:dyLt 9s ease-in-out infinite alternate}@keyframes dyLt{from{opacity:.4;transform:translateX(-20px)}to{opacity:1;transform:translateX(30px)}}
.dySw{animation:dySw 5s ease-in-out infinite alternate}@keyframes dySw{from{transform:rotate(-2deg)}to{transform:rotate(2.5deg)}}
@media(prefers-reduced-motion:reduce){.dyLt,.dySw{animation:none}}`,
scene(W,H,h){return h.rit?diary(W,H,h)[0]:''},
bg(W,H,h){return diary(W,H,h)},
cells:`<symbol id="yc0" viewBox="0 0 20 20"><path d="M5 5.4C8.5 4.8 12 5 15.2 5.3 15.4 8.6 15 12 15.3 15.1 12 15.5 8.5 15.2 4.8 15.3 4.6 12 5 8.6 5 5.4Z" fill="none" stroke="#556b3a" stroke-opacity=".35" stroke-width="1.1"/></symbol>
<symbol id="yc1" viewBox="0 0 20 20"><use href="#yc0"/><path d="M6.5 13.5 13.5 6.5" stroke="#556b3a" stroke-width="1.6" stroke-linecap="round"/></symbol>
<symbol id="yc2" viewBox="0 0 20 20"><use href="#yc0"/><path d="M6.5 13.5 13.5 6.5M6.5 9.5 9.5 6.5M10.5 13.5 13.5 10.5" stroke="#556b3a" stroke-width="1.6" stroke-linecap="round"/></symbol>
<symbol id="yc3" viewBox="0 0 20 20"><path d="M5 5.4C8.5 4.8 12 5 15.2 5.3 15.4 8.6 15 12 15.3 15.1 12 15.5 8.5 15.2 4.8 15.3 4.6 12 5 8.6 5 5.4Z" fill="#556b3a" fill-opacity=".12" stroke="#556b3a" stroke-width="1.3"/><path d="M6.8 10.2 9.4 13 15.5 4.5" fill="none" stroke="#8a5a3a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="ycf" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1" fill="#556b3a" opacity=".25"/></symbol>`
};(self.MW=self.MW||{}).diary=M})();
