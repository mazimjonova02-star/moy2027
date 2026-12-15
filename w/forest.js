/* Мир «Тайная лесная чаща»: солнечный лес во весь экран, всё нарисовано SVG-кодом.
   Слои: свет и стволы → лучи → кроны по углам → дерево с домиком, лестница, фонари → пни, книги, чашка, папоротники, цветы → светлячки.
   Статичный слой рисуется один раз (#wbg), живое — отдельно и легко (#wfx). */
(()=>{
const leafD=(l,w)=>`M0 0C${w} ${-l*.25} ${w*.7} ${-l*.8} 0 ${-l}C${-w*.7} ${-l*.8} ${-w} ${-l*.25} 0 0Z`;
function forest(W,H,h){const r=h.rng(73),f=h.f,u=Math.max(.75,Math.min(1.25,Math.min(W,H*.9)/420)),wide=W>560;
  const leaf=(x,y,l,a,c,o)=>`<path d="${leafD(l,l*.42)}" transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})" fill="${c}"${o?` opacity="${o}"`:''}/>`;
  const cluster=(cx,cy,R,n,dir,pal)=>{let s='';for(let i=0;i<n;i++){const a=r()*6.283,d=Math.sqrt(r())*R,x=cx+Math.cos(a)*d,y=cy+Math.sin(a)*d*.8,l=(14+r()*18)*u;s+=leaf(x,y,l,dir+(r()-.5)*120,pal[Math.floor(r()*pal.length)],f(.75+r()*.25))}return s};
  const PAL=['#cfdc6c','#b5cc55','#93b544','#6f9a3a','#557f30','#3f6b2e'],DARK=['#2f5226','#3a6129','#26431f','#4a7330'];
  /* 1. небо-свет и туман */
  let s=`<defs><linearGradient id="fkB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c3a22"/><stop offset=".3" stop-color="#3a5a2c"/><stop offset=".62" stop-color="#2c4a26"/><stop offset="1" stop-color="#14241a"/></linearGradient>
<radialGradient id="fkG" cx=".56" cy=".06" r=".75"><stop offset="0" stop-color="#fff1b0" stop-opacity=".9"/><stop offset=".25" stop-color="#e9dc84" stop-opacity=".45"/><stop offset=".6" stop-color="#a9c063" stop-opacity=".12"/><stop offset="1" stop-color="#a9c063" stop-opacity="0"/></radialGradient>
<radialGradient id="fkV" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#0b160d" stop-opacity=".7"/></radialGradient>
<linearGradient id="fkT" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a1d14"/><stop offset=".45" stop-color="#5a4130"/><stop offset=".7" stop-color="#3b2a1d"/><stop offset="1" stop-color="#1f150e"/></linearGradient>
<radialGradient id="fkW" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="#fff0b8"/><stop offset=".5" stop-color="#f7b955"/><stop offset="1" stop-color="#b86a24"/></radialGradient>
<linearGradient id="fkS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a5a3e"/><stop offset="1" stop-color="#3d2a1c"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#fkB)"/><rect width="${W}" height="${H}" fill="url(#fkG)"/>`;
  /* 2. стволы вдали — три глубины */
  const trunks=(n,c,o,w0,w1)=>{let t='';for(let i=0;i<n;i++){const x=r()*W,w=(w0+r()*(w1-w0))*u,b=(r()-.5)*w*.6;t+=`<path d="M${f(x-w/2)} -10C${f(x-w/2+b)} ${f(H*.4)} ${f(x-w*.6)} ${f(H*.7)} ${f(x-w*.75)} ${f(H+10)}H${f(x+w*.75)}C${f(x+w*.6)} ${f(H*.7)} ${f(x+w/2+b)} ${f(H*.4)} ${f(x+w/2)} -10Z" fill="${c}" opacity="${f(o*(.7+r()*.3))}"/>`}return t};
  s+=trunks(Math.round(W/22),'#6f8a5a',.35,4,10)+`<rect y="${f(H*.35)}" width="${W}" height="${f(H*.4)}" fill="#cfe0a0" opacity=".08"/>`+trunks(Math.round(W/55),'#3d5532',.6,10,22)+trunks(Math.round(W/110),'#23361f',.85,18,34);
  /* 3. дальний подлесок и земля */
  let g=`M0 ${f(H*.78)}`;for(let i=0;i<=20;i++)g+=`L${f(i/20*W)} ${f(H*.76+Math.sin(i*1.7)*8*u+r()*10*u)}`;s+=`<path d="${g}V${H}H0Z" fill="#2f4d27"/>`;
  let g2=`M0 ${f(H*.88)}`;for(let i=0;i<=20;i++)g2+=`L${f(i/20*W)} ${f(H*.87+Math.sin(i*1.1+2)*6*u+r()*8*u)}`;s+=`<path d="${g2}V${H}H0Z" fill="#1f3a1d"/>`;
  for(let i=0;i<Math.round(W/3);i++){const x=r()*W,y=H*.8+r()*H*.2,l=(6+r()*12)*u;s+=`<path d="M${f(x)} ${f(y)}q${f((r()-.5)*6)} ${f(-l*.6)} ${f((r()-.5)*8)} ${f(-l)}" stroke="${r()<.5?'#4f7a35':'#6c9a44'}" stroke-width="${f(1+r())}" fill="none" opacity=".8"/>`}
  /* 4. большое дерево справа с домиком */
  const tx=wide?W-70*u:W-28*u,hx=wide?W-118*u:W-74*u,hy=wide?H*.26:H*.17,hr=(wide?42:30)*u;
  s+=`<path d="M${f(tx-38*u)} ${H}C${f(tx-30*u)} ${f(H*.6)} ${f(tx-46*u)} ${f(H*.3)} ${f(tx-20*u)} -10H${f(W+20)}V${H}Z" fill="url(#fkT)"/>`;
  s+=`<path d="M${f(tx-30*u)} ${f(hy-hr*1.6)}C${f(tx-90*u)} ${f(hy-hr*2)} ${f(tx-170*u)} ${f(hy-hr*1.5)} ${f(tx-230*u)} ${f(hy-hr*2.6)}" stroke="#3b2a1d" stroke-width="${f(10*u)}" fill="none" stroke-linecap="round"/>`;
  for(let i=0;i<9;i++)s+=`<path d="M${f(tx-36*u+r()*20*u)} ${f(H*(.15+i*.09))}c${f(4*u)} ${f(20*u)} ${f(-3*u)} ${f(40*u)} ${f(2*u)} ${f(60*u)}" stroke="#1d140d" stroke-width="${f(1.4*u)}" fill="none" opacity=".5"/>`;
  s+=`<path d="M${f(tx-44*u)} ${f(H*.5)}c${f(10*u)} ${f(-8*u)} ${f(24*u)} ${f(-6*u)} ${f(30*u)} ${f(4*u)}" fill="#5f8a3a" opacity=".8"/>`;
  /* домик: круглое окно с тёплым светом и книжной полкой */
  s+=`<g transform="translate(${f(hx)} ${f(hy)})"><path d="M${f(-hr*1.5)} ${f(hr*1.05)}H${f(hr*1.6)}L${f(hr*1.4)} ${f(hr*1.35)}H${f(-hr*1.3)}Z" fill="#4a3424"/>
<path d="M${f(-hr*1.35)} ${f(hr*1.05)}V${f(-hr*.2)}Q0 ${f(-hr*1.9)} ${f(hr*1.35)} ${f(-hr*.2)}V${f(hr*1.05)}Z" fill="#6b4a30"/>
${Array.from({length:6},(_,i)=>`<path d="M${f(-hr*1.35)} ${f(-hr*.1+i*hr*.22)}H${f(hr*1.35)}" stroke="#4a3424" stroke-width="${f(1.2*u)}" opacity=".7"/>`).join('')}
<circle r="${f(hr)}" fill="#2f5a2e"/><circle r="${f(hr*.86)}" fill="url(#fkW)"/>
<g opacity=".85">${Array.from({length:4},(_,j)=>Array.from({length:7},(_,i)=>`<rect x="${f(-hr*.6+i*hr*.17)}" y="${f(-hr*.55+j*hr*.32)}" width="${f(hr*.12)}" height="${f(hr*.26)}" fill="${['#7a3b2a','#3f5a3a','#a8743a','#5a3b5a','#2f4a6a'][(i+j*3)%5]}"/>`).join('')).join('')}</g>
<path d="M0 ${f(-hr*.86)}V${f(hr*.86)}M${f(-hr*.86)} 0H${f(hr*.86)}" stroke="#2f5a2e" stroke-width="${f(3*u)}"/><circle r="${f(hr)}" fill="none" stroke="#8a6a3a" stroke-width="${f(3*u)}"/>
${cluster(0,-hr*1.25,hr*1.1,26,-20,PAL)}${cluster(-hr*1.2,-hr*.3,hr*.5,10,-60,PAL)}</g>`;
  /* лестница */
  const lx=hx+hr*.9,ly=hy+hr*1.3,lh=wide?H*.42:H*.3;s+=`<g stroke="#6b4a30" stroke-width="${f(3*u)}" stroke-linecap="round"><path d="M${f(lx)} ${f(ly)}L${f(lx+lh*.28)} ${f(ly+lh)}M${f(lx+18*u)} ${f(ly)}L${f(lx+18*u+lh*.28)} ${f(ly+lh)}"/>${Array.from({length:Math.round(lh/(16*u))},(_,i)=>{const t=(i+.5)/Math.round(lh/(16*u));return `<path d="M${f(lx+lh*.28*t)} ${f(ly+lh*t)}h${f(18*u)}"/>`}).join('')}</g>`;
  /* подвесной фонарь */
  const fx0=wide?W*.69:W*.6,fy0=wide?H*.2:H*.13;s+=`<path d="M${f(fx0)} ${f(fy0-60*u)}V${f(fy0-14*u)}" stroke="#2a1d14" stroke-width="${f(1.2*u)}"/><g transform="translate(${f(fx0)} ${f(fy0)}) scale(${f(u*.9)})"><path d="M-9-14H9L7-10H-7Z" fill="#2a1d14"/><rect x="-7" y="-10" width="14" height="20" fill="#ffd47a" stroke="#2a1d14" stroke-width="2"/><path d="M0-10V10M-7 0H7" stroke="#2a1d14" stroke-width="1"/><path d="M-9 10H9L6 14H-6Z" fill="#2a1d14"/></g>`;
  /* 5. кроны по углам и ветви сверху */
  s+=`<path d="M-10 ${f(40*u)}C${f(60*u)} ${f(20*u)} ${f(110*u)} ${f(50*u)} ${f(170*u)} ${f(10*u)}" stroke="#3b2a1d" stroke-width="${f(6*u)}" fill="none"/>`;
  s+=cluster(20*u,20*u,90*u,90,150,PAL)+cluster(-10,H*.3,70*u,40,90,DARK.concat(PAL.slice(2)))+cluster(W*.45,-20*u,60*u,30,180,PAL)+cluster(W-30*u,10*u,80*u,60,200,PAL);
  /* 6. левый пень: книги и чашка */
  const sx=wide?W*.1:W*.18,sy=H-(wide?40:34)*u,sr=(wide?70:52)*u;
  s+=`<g transform="translate(${f(sx)} ${f(sy)})"><path d="M${f(-sr)} 0V${f(60*u)}H${f(sr)}V0Z" fill="url(#fkS)"/><ellipse rx="${f(sr)}" ry="${f(sr*.28)}" fill="#c99b6a"/><ellipse rx="${f(sr*.7)}" ry="${f(sr*.19)}" fill="none" stroke="#9c7046" stroke-width="${f(1.2*u)}"/><ellipse rx="${f(sr*.4)}" ry="${f(sr*.11)}" fill="none" stroke="#9c7046" stroke-width="${f(1.2*u)}"/>
<path d="M${f(-sr)} 0c${f(-8*u)} ${f(10*u)} ${f(-14*u)} ${f(20*u)} ${f(-24*u)} ${f(24*u)}" stroke="#3d2a1c" stroke-width="${f(6*u)}" fill="none"/>
<g transform="translate(${f(-sr*.55)} ${f(-sr*.06)}) scale(${f(u)})"><rect x="-30" y="-14" width="62" height="14" rx="2" fill="#3f6b37"/><rect x="-28" y="-12" width="58" height="10" fill="#f3e6c8"/><rect x="-30" y="-14" width="6" height="14" fill="#2f5226"/>
<rect x="-26" y="-27" width="56" height="13" rx="2" fill="#7a3b2a"/><rect x="-24" y="-25" width="52" height="9" fill="#efe0bf"/><rect x="-26" y="-27" width="5" height="13" fill="#5a2a1d"/><path d="M-14-21H20" stroke="#d6b66a" stroke-width="1.2"/></g>
<g transform="translate(${f(sr*.25)} ${f(-sr*.12)}) scale(${f(u)})"><ellipse cy="4" rx="22" ry="5" fill="#e9e2d0"/><path d="M-14-16H14L11 2Q0 8-11 2Z" fill="#fbf7ec"/><path d="M14-12C22-12 22-2 12 0" fill="none" stroke="#fbf7ec" stroke-width="3"/><ellipse cy="-16" rx="14" ry="3.4" fill="#7a4a24"/><path d="M-9-8c3 2 6-2 9 0s6-2 9 0" stroke="#5f8a3a" stroke-width="1.3" fill="none"/></g></g>`;
  /* 7. правый пень с фонарём */
  const rx=wide?W*.9:W*.86,ry=H-(wide?46:30)*u,rr=(wide?44:30)*u;
  s+=`<g transform="translate(${f(rx)} ${f(ry)})"><path d="M${f(-rr)} 0V${f(50*u)}H${f(rr)}V0Z" fill="url(#fkS)"/><ellipse rx="${f(rr)}" ry="${f(rr*.3)}" fill="#6f8f3a"/>
<g transform="translate(0 ${f(-4*u)}) scale(${f(u*1.25)})"><path d="M-12-42H12M0-48V-42" stroke="#2a1d14" stroke-width="2"/><path d="M-12-42-14-36H14L12-42Z" fill="#2a1d14"/><rect x="-11" y="-36" width="22" height="30" fill="#ffd88a" opacity=".9"/><path d="M-11-36H11V-6H-11ZM0-36V-6" fill="none" stroke="#2a1d14" stroke-width="2"/><rect x="-3" y="-20" width="6" height="12" fill="#fff6dc"/><path d="M-14-6H14V0H-14Z" fill="#2a1d14"/></g></g>`;
  /* 8. папоротники и белые цветы */
  const fern=(x,y,l,a,c)=>{let p=`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})"><path d="M0 0Q${f(l*.1)} ${f(-l*.5)} 0 ${f(-l)}" stroke="${c}" stroke-width="${f(1.6*u)}" fill="none"/>`;for(let i=1;i<14;i++){const t=i/14,yy=-l*t,ll=l*.32*(1-t*.8);p+=leaf(0,yy,ll,-70+t*20,c)+leaf(0,yy,ll,70-t*20,c)}return p+'</g>'};
  s+=fern(-6,H+4,150*u,38,'#4f7d35')+fern(20*u,H+10,120*u,20,'#6c9a44')+fern(W+6,H+4,160*u,-40,'#4f7d35')+fern(W-26*u,H+10,120*u,-22,'#6c9a44');
  const flower=(x,y,R)=>`<g transform="translate(${f(x)} ${f(y)})">${[0,72,144,216,288].map(a=>`<ellipse cy="${f(-R)}" rx="${f(R*.55)}" ry="${f(R)}" fill="#fbf8ef" transform="rotate(${a+r()*10})"/>`).join('')}<circle r="${f(R*.45)}" fill="#e8c24a"/></g>`;
  for(let i=0;i<(wide?26:14);i++){const left=i%2,x=left?r()*W*.3:W-r()*W*.3,y=H-r()*H*.2;s+=flower(x,y,(3+r()*3.5)*u)}
  s+=`<rect width="${W}" height="${H}" fill="url(#fkV)"/>`;
  /* живой слой */
  let fx=`<defs><linearGradient id="fxR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff5c8" stop-opacity=".55"/><stop offset="1" stop-color="#fff5c8" stop-opacity="0"/></linearGradient><radialGradient id="fxF"><stop offset="0" stop-color="#fff6b0"/><stop offset=".35" stop-color="#ffe36a" stop-opacity=".8"/><stop offset="1" stop-color="#ffe36a" stop-opacity="0"/></radialGradient><radialGradient id="fxL"><stop offset="0" stop-color="#ffd27a" stop-opacity=".75"/><stop offset="1" stop-color="#ffb04a" stop-opacity="0"/></radialGradient></defs>`;
  for(let i=0;i<5;i++){const x0=W*(.42+i*.06),sp=W*(.1+i*.05);fx+=`<path class="fkR" style="animation-delay:-${f(i*1.7)}s" d="M${f(x0-8*u)} -10L${f(x0+8*u)} -10L${f(x0+sp+40*u)} ${f(H*.9)}L${f(x0+sp-30*u)} ${f(H*.9)}Z" fill="url(#fxR)" opacity=".5"/>`}
  fx+=`<circle class="fkWn" cx="${f(hx)}" cy="${f(hy)}" r="${f(hr*2.2)}" fill="url(#fxL)"/><circle class="fkWn" style="animation-delay:-1.3s" cx="${f(fx0)}" cy="${f(fy0)}" r="${f(40*u)}" fill="url(#fxL)"/><circle class="fkWn" style="animation-delay:-.6s" cx="${f(rx)}" cy="${f(ry-24*u)}" r="${f(56*u)}" fill="url(#fxL)"/>`;
  fx+=`<g fill="none" stroke="#f3efe2" stroke-width="${f(1.6*u)}" stroke-linecap="round" opacity=".7"><path class="fkSt" d="M${f(sx+sr*.2)} ${f(sy-sr*.2-14*u)}c-4-6 4-10 0-16s4-10 0-16"/><path class="fkSt" style="animation-delay:-1.4s" d="M${f(sx+sr*.32)} ${f(sy-sr*.2-14*u)}c-4-6 4-10 0-16s4-10 0-16"/></g>`;
  for(let i=0;i<(wide?26:16);i++){const x=r()*W,y=H*.3+r()*H*.65;fx+=`<circle class="fkFf" style="animation-delay:-${f(r()*8)}s;animation-duration:${f(5+r()*5)}s" cx="${f(x)}" cy="${f(y)}" r="${f((4+r()*4)*u)}" fill="url(#fxF)"/>`}
  fx+=`<g class="fkSw" style="transform-origin:${f(W*.45)}px 0">${cluster(W*.45,-20*u,40*u,10,180,PAL)}</g>`;
  return [s,h.rm?fx.replace(/class="fk\w+"/g,''):fx];
}
const M={
font:'Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600',
css:`[data-w=forest]{--ib:#f6efd9;--mb:#d9d3b9;--inbg:#fffaf0;--shbg:#f3ead3;--soft:#2c4a2a;--softink:#f6efd9;--fn:"Cormorant Garamond",Georgia,serif;--fns:1.15;--chip:#1c3320aa;--emp:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-20 -20 40 40'%3E%3Cpath d='M0 18V2M0 6C-9 6-14 0-14-8-5-8 0-2 0 6M0 2C0-8 6-14 15-14 15-5 9 2 0 2' fill='none' stroke='%23000' stroke-width='2.6' stroke-linecap='round'/%3E%3C/svg%3E")}
[data-w=forest] body{background:#1b3020}[data-w=forest] #sky{background:transparent}[data-w=forest] #sky::after{display:none}
[data-w=forest] .hero{padding-top:150px}@media(min-width:960px){[data-w=forest] .hero{padding-top:70px}}
[data-w=forest] h1{font-style:italic;font-weight:500;text-shadow:0 2px 18px #0008}[data-w=forest] .hero .sub,[data-w=forest] .sec>p,[data-w=forest] .sec>h2{text-shadow:0 1px 10px #000a}
@media(min-width:760px){[data-w=forest] .top .bar{background:#1d3a22cc;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-radius:999px;margin-top:12px;padding:0 10px 0 22px;box-shadow:inset 0 0 0 1px #f6efd933,0 10px 30px -12px #000c;min-height:62px}}
[data-w=forest] .card,[data-w=forest] .goal,[data-w=forest] .qt,[data-w=forest] .note,[data-w=forest] .mo,[data-w=forest] .sec .bd,[data-w=forest] .tree{position:relative;background:#f3ead3 var(--grain);color:#2b2a1f;border-radius:6px;box-shadow:0 18px 34px -18px #000d;clip-path:polygon(0 4px,6% 0,14% 3px,27% 0,39% 4px,52% 1px,66% 4px,79% 0,91% 3px,100% 1px,100% calc(100% - 3px),93% 100%,80% calc(100% - 4px),66% 100%,52% calc(100% - 3px),38% 100%,24% calc(100% - 4px),11% 100%,0 calc(100% - 3px))}
[data-w=forest] .card,[data-w=forest] .goal{padding:24px 20px}
[data-w=forest] .card::before,[data-w=forest] .note::before{content:"";position:absolute;right:0;bottom:0;width:58%;height:70%;pointer-events:none;opacity:.5;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 110'%3E%3Cg fill='none' stroke='%237a8a5a' stroke-width='1' stroke-linecap='round'%3E%3Cpath d='M0 92C40 80 70 90 110 78S180 70 220 76'/%3E%3Cpath d='M20 70C50 40 70 50 90 30 110 50 130 40 150 56'/%3E%3Cpath d='M150 96V60M150 60l-8 14h16ZM150 66l-10 16h20ZM150 74l-12 18h24Z'/%3E%3Cpath d='M175 98V50M175 50l-9 16h18ZM175 58l-11 18h22ZM175 68l-13 20h26Z'/%3E%3Cpath d='M196 98V66M196 66l-7 12h14ZM196 72l-9 14h18Z'/%3E%3Cpath d='M128 98V74M128 74l-6 10h12ZM128 80l-8 12h16Z'/%3E%3C/g%3E%3C/svg%3E") right bottom/contain no-repeat}
[data-w=forest] .card>*,[data-w=forest] .goal>*{position:relative}
[data-w=forest] .qt::after,[data-w=forest] .vcard::after,[data-w=forest] .card:has(.es)::after{content:"";position:absolute;right:14px;top:12px;width:48px;height:56px;pointer-events:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-24 -24 48 56'%3E%3Cpath d='M-4 18-10 30M4 18 9 31' stroke='%23b08a5a' stroke-width='2'/%3E%3Cpath d='M0-21C8-22 13-17 18-15 22-8 21-2 21 4 19 11 13 15 8 19 1 22-7 21-13 17-19 12-22 4-21-3-21-11-15-17-8-20Z' fill='%238f3a2a'/%3E%3Ccircle r='13' fill='%23a84a34'/%3E%3Ccircle r='13' fill='none' stroke='%236e2418' stroke-width='1.2'/%3E%3Cpath d='M0 8V-8M0-2C-5-3-7-7-6-9-2-8 0-5 0-2M0 3C5 2 7-2 6-4 2-3 0 0 0 3' stroke='%23e9b49a' stroke-width='1.3' fill='none'/%3E%3C/svg%3E") no-repeat}
[data-w=forest] .btn{background:#3f6b37;color:#fff;box-shadow:0 8px 18px -10px #000c}[data-w=forest] .btn.ghost{background:transparent;color:#3f6b37;box-shadow:inset 0 0 0 1.5px #3f6b37}
[data-w=forest] .chip,[data-w=forest] .day{background:#1c3320aa;color:#f6efd9;box-shadow:inset 0 0 0 1px #f6efd955}[data-w=forest] .chip.on,[data-w=forest] .day.on{background:#f3ead3;color:#1d3a22;box-shadow:none}
[data-w=forest] .card .chip,[data-w=forest] .goal .chip,[data-w=forest] .ideas button{background:#fffaf0;color:#2b2a1f;box-shadow:inset 0 0 0 1px #b9a880}
[data-w=forest] .sec .bd.lock{opacity:.8}
[data-w=forest] .yb{background:#ffffff22}[data-w=forest] .yb i,[data-w=forest] .pbar i{background:linear-gradient(90deg,#5f8a3a,#c9b45a)}
[data-w=forest] .pin{background:#f3ead3;color:#2b2a1f}[data-w=forest] .st.cur .pin{background:#e3b85a}[data-w=forest] .rd .rf{stroke:#f6efd966}[data-w=forest] .rd .rp{stroke:#e3b85a}
[data-w=forest] .vb{background:#efe4c8 var(--grain)}
.fkR{animation:fkR 7s ease-in-out infinite alternate}@keyframes fkR{from{opacity:.18}to{opacity:.62}}
.fkWn{animation:fkWn 2.4s ease-in-out infinite alternate}@keyframes fkWn{from{opacity:.55}to{opacity:1}}
.fkFf{animation:fkFf 7s ease-in-out infinite}@keyframes fkFf{0%,100%{opacity:0;transform:translate(0,0)}30%{opacity:1}60%{opacity:.7;transform:translate(14px,-18px)}80%{opacity:1}}
.fkSt{animation:fkSt 3.2s ease-in-out infinite}@keyframes fkSt{0%{opacity:0;transform:translateY(4px)}40%{opacity:.8}100%{opacity:0;transform:translateY(-12px)}}
.fkSw{animation:fkSw 6s ease-in-out infinite alternate}@keyframes fkSw{to{transform:rotate(2.5deg)}}
@media(prefers-reduced-motion:reduce){.fkR,.fkWn,.fkFf,.fkSt,.fkSw{animation:none}}`,
scene(W,H,h){return h.rit?forest(W,H,h)[0]:''},
bg(W,H,h){return forest(W,H,h)},
cells:`<symbol id="yc0" viewBox="0 0 20 20"><path d="M6 16H14" stroke="#8a6a3b" stroke-opacity=".45" stroke-width="1.4" stroke-linecap="round"/></symbol>
<symbol id="yc1" viewBox="0 0 20 20"><path d="M6 16H14M10 16V11" stroke="#8a6a3b" stroke-width="1.4" stroke-linecap="round" stroke-opacity=".7"/><path d="M10 12c-3 0-4-2-4-4 3 0 4 2 4 4zM10 11c0-3 2-4 4-4 0 3-2 4-4 4z" fill="#7ea86a"/></symbol>
<symbol id="yc2" viewBox="0 0 20 20"><path d="M10 17V12" stroke="#6b4f2a" stroke-width="1.6"/><path d="M10 3 14.5 9.5H12.2L15.5 13.5H4.5L7.8 9.5H5.5Z" fill="#6f9a5f"/></symbol>
<symbol id="yc3" viewBox="0 0 20 20"><path d="M10 19V14" stroke="#6b4f2a" stroke-width="1.8"/><path d="M10 .8 15.4 7.4H13L17.6 12.6H13.6L18 15.5H2L6.4 12.6H2.4L7 7.4H4.6Z" fill="#3f6b37"/><circle cx="13" cy="10" r="1.2" fill="#e6b84a"/></symbol>
<symbol id="ycf" viewBox="0 0 20 20"><circle cx="10" cy="15" r="1.1" fill="#5d6f62" opacity=".3"/></symbol>`
};(self.MW=self.MW||{}).forest=M})();
