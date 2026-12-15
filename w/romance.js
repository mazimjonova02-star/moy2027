/* Мир «Письмо»: романтика при свечах. */
(()=>{
const POS=(W,H,h)=>{const wide=W>560,tall=!wide&&!!h.rit;return wide?{x:W*.665,y:H*.44,s:Math.min(1.1,H/250)}:tall?{x:W*.5,y:H*.42,s:Math.min(1.5,W/230)}:{x:W*.6,y:122,s:Math.min(1.08,W/330)}};
let HERO,EXTRA;
HERO=(W,H,h)=>{const f=h.f,p=POS(W,H,h),r=h.rng(5),uz=h.L==='uz';
const heart=(x,y,s,c)=>`<path transform="translate(${f(x)} ${f(y)}) scale(${f(s)})" d="M0 6C-10-2-10-10-4-10-1-10 0-7 0-6 0-7 1-10 4-10 10-10 10-2 0 6Z" fill="${c}"/>`;
let hs='';for(let i=0;i<9;i++)hs+=`<g class="hrH" style="animation-delay:-${f(r()*8)}s;animation-duration:${f(6+r()*4)}s">${heart(-90+r()*190,40-r()*30,.6+r()*.7,r()<.5?'#f2a7b3':'#e2b77a')}</g>`;
return `<defs><linearGradient id="hrE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6e4d4"/><stop offset="1" stop-color="#e3c6ad"/></linearGradient>
<radialGradient id="hrW" cx=".35" cy=".35"><stop offset="0" stop-color="#e0485e"/><stop offset="1" stop-color="#8e1730"/></radialGradient>
<radialGradient id="hrC"><stop offset="0" stop-color="#ffd98a" stop-opacity=".7"/><stop offset="1" stop-color="#ffb86b" stop-opacity="0"/></radialGradient></defs>
<g transform="translate(${f(p.x)} ${f(p.y)}) scale(${f(p.s)})">
<circle cx="92" cy="-14" r="46" fill="url(#hrC)" class="hrG"/>
<g transform="rotate(-6)">
<path d="M-70-6 0-52 70-6Z" fill="#d9b89a"/>
<g class="hrL"><rect x="-56" y="-64" width="112" height="86" rx="2" fill="#fffaf2"/><text x="-44" y="-40" font-family="Cormorant Garamond,Georgia,serif" font-style="italic" font-size="15" fill="#6a1a2a">${uz?'Aziz 2027-yil,':'Дорогой 2027,'}</text>
<path d="M-44-28H40M-44-18H32M-44-8H38" stroke="#c9a2a2" stroke-width="1"/></g>
<path d="M-70-6V50H70V-6L0 26Z" fill="url(#hrE)"/><path d="M-70 50 -8 16M70 50 8 16" stroke="#cfa98a" stroke-width="1.2"/><path d="M-70-6 0 26 70-6" fill="none" stroke="#cfa98a" stroke-width="1.2"/>
<circle cy="24" r="13" fill="url(#hrW)"/><circle cy="24" r="13" fill="none" stroke="#6e0f22" stroke-width="1.4" stroke-dasharray="2 2.4"/>${heart(0,22,.9,'#f6c7cf')}
</g>
<g transform="translate(-92 58) rotate(-24)"><path d="M0 0C14-2 30-6 44-12" stroke="#3f6b47" stroke-width="2.4" fill="none"/><path d="M22-6C26-14 34-14 36-10 30-8 26-6 22-6Z" fill="#4f7d55"/>
<circle cx="-4" cy="0" r="10" fill="#b23a4f"/><path d="M-10-2C-8-8 0-8 2-2-2 2-6 2-10-2Z" fill="#e0485e"/><path d="M-6-4C-4-6 0-6 0-3" stroke="#7a1428" stroke-width="1" fill="none"/></g>
<g transform="translate(96 54)"><rect x="-8" y="-30" width="16" height="34" rx="2" fill="#f6e4d4"/><path d="M-8-30C-4-27 4-27 8-30" stroke="#e3c6ad" stroke-width="2" fill="none"/><path d="M0-30V-36" stroke="#3a2a22" stroke-width="1.4"/>
<path class="hrF" d="M0-37C-5-43-2-50 0-56 3-50 6-43 0-37Z" fill="#ffc46b"/><path d="M0-39C-2-42-1-46 0-49 1-46 2-42 0-39Z" fill="#fff4d0"/><ellipse cy="5" rx="16" ry="3.6" fill="#000" opacity=".25"/></g>
${hs}
</g>`};
EXTRA=`.hrH{animation:hrH 8s linear infinite}@keyframes hrH{0%{transform:translateY(10px);opacity:0}15%{opacity:.9}100%{transform:translateY(-110px);opacity:0}}
.hrF{transform-box:fill-box;transform-origin:50% 100%;animation:hrF .9s ease-in-out infinite alternate}@keyframes hrF{from{transform:scale(1,1) skewX(-3deg)}to{transform:scale(.9,1.08) skewX(4deg)}}
.hrG{animation:hrG 1.6s ease-in-out infinite alternate}@keyframes hrG{to{opacity:.6}}
.hrL{animation:hrL 5s ease-in-out infinite alternate}@keyframes hrL{to{transform:translateY(-8px)}}
@media(prefers-reduced-motion:reduce){.hrH,.hrF,.hrG,.hrL{animation:none}}`;

const M={
font:'Cormorant+Garamond:wght@500;600',
css:`[data-w=romance] .card,[data-w=romance] .goal{box-shadow:inset 0 0 0 4px var(--card),inset 0 0 0 5px rgba(226,183,122,.16)}
[data-w=romance] .yb{height:1px;overflow:visible;background:rgba(226,183,122,.4)}
[data-w=romance] .yb i{height:3px;margin-top:-1px;background:#f2a7b3}
[data-w=romance] .ck.pop .s{animation:mwSeal .45s cubic-bezier(.2,.8,.2,1.3)}
@keyframes mwSeal{0%{transform:scale(1.8);opacity:0}100%{transform:none;opacity:1}}
.fa{animation:mwFa 14s linear infinite}@keyframes mwFa{0%{transform:translate(0,-30px) rotate(0);opacity:0}15%{opacity:.85}100%{transform:translate(-40px,300px) rotate(260deg);opacity:0}}`,
scene(W,H,h){const r=h.rng(5),f=h.f,gold='#e2b77a';
const rose=(cx,cy,s)=>{let d='',T=Math.PI*5.2;for(let t=0;t<=T;t+=.22){const k=s*(.08+.92*t/T)*(1+.1*Math.sin(5*t));d+=(t?'L':'M')+f(cx+k*Math.cos(t))+' '+f(cy+k*.82*Math.sin(t))}let p='';for(let i=0;i<5;i++){const a=i*1.257+.4,a2=a+1.1,R=s*1.18;p+=`M${f(cx+s*.9*Math.cos(a))} ${f(cy+s*.8*Math.sin(a))}Q${f(cx+R*1.15*Math.cos(a+.55))} ${f(cy+R*Math.sin(a+.55))} ${f(cx+s*.9*Math.cos(a2))} ${f(cy+s*.8*Math.sin(a2))}`}return d+p};
let pe='';for(let i=0;i<9;i++)pe+=`<path class="fa" style="animation-delay:-${f(r()*14)}s;animation-duration:${f(11+r()*7)}s" d="M${f(W*.3+r()*W*.7)} ${f(r()*60)} c4 -6 12 -4 10 4 c-2 6 -8 4 -10 -4Z" fill="${r()>.5?'#e8a3ad':'#c45a6b'}"/>`;
const ox=W-70,oy=H-96,mx=W*.6,my=Math.min(50,H*.15);
return `<defs><linearGradient id="rs" x1="0" y1="0" x2=".2" y2="1"><stop offset="0" stop-color="#4a1426"/><stop offset=".65" stop-color="#2c0a15"/><stop offset="1" stop-color="#1d070d"/></linearGradient><radialGradient id="cg" cx="${f(W-90)}" cy="70" r="170" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#f7c59f" stop-opacity=".2"/><stop offset="1" stop-color="#f7c59f" stop-opacity="0"/></radialGradient><mask id="mn"><circle cx="${f(mx)}" cy="${f(my)}" r="14" fill="#fff"/><circle cx="${f(mx+7)}" cy="${f(my-5)}" r="12" fill="#000"/></mask></defs>
<rect width="${W}" height="${H}" fill="url(#rs)"/><rect width="${W}" height="${H}" fill="url(#cg)"/><circle cx="${f(mx)}" cy="${f(my)}" r="14" fill="#f6dcc0" mask="url(#mn)"/>
<g transform="translate(${f(ox-318)} ${f(oy-122)})" fill="none" stroke="${gold}" stroke-width="1.1" stroke-linecap="round" opacity=".9"><path d="M318 152 C 322 190 340 214 372 240 M364 110 C 372 150 392 170 410 180 M288 98 C 270 130 262 160 268 200"/><path d="M330 192 c 14 -12 30 -10 36 -2 c -12 8 -26 10 -36 2Z M276 160 c -14 -8 -26 -2 -30 6 c 12 4 24 2 30 -6Z" fill="#e2b77a" fill-opacity=".08"/><path d="${rose(318,122,28)}"/><path d="${rose(364,84,20)}"/><path d="${rose(288,80,15)}"/></g>${pe}`},
cells:`<symbol id="yc0" viewBox="0 0 20 20"><path d="M10 15.5C6.5 13 4.5 11 4.5 8.6 4.5 7 5.8 5.7 7.3 5.7 8.5 5.7 9.4 6.4 10 7.3 10.6 6.4 11.5 5.7 12.7 5.7 14.2 5.7 15.5 7 15.5 8.6 15.5 11 13.5 13 10 15.5Z" fill="none" stroke="#e2b77a" stroke-opacity=".4" stroke-width="1"/></symbol>
<symbol id="yc1" viewBox="0 0 20 20"><use href="#yc0"/><path d="M10 15.5C7.6 13.8 5.9 12.3 5.1 10.8H14.9C14.1 12.3 12.4 13.8 10 15.5Z" fill="#f2a7b3" opacity=".8"/></symbol>
<symbol id="yc2" viewBox="0 0 20 20"><path d="M10 15.5C6.5 13 4.5 11 4.5 8.6 4.5 7 5.8 5.7 7.3 5.7 8.5 5.7 9.4 6.4 10 7.3 10.6 6.4 11.5 5.7 12.7 5.7 14.2 5.7 15.5 7 15.5 8.6 15.5 11 13.5 13 10 15.5Z" fill="#f2a7b3"/></symbol>
<symbol id="yc3" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8.6" fill="#b23a4f"/><circle cx="10" cy="10" r="6" fill="none" stroke="#e2b77a" stroke-width=".9"/><path d="M10 13.2C8 11.8 7 10.8 7 9.6 7 8.8 7.6 8.2 8.4 8.2 9 8.2 9.6 8.6 10 9.1 10.4 8.6 11 8.2 11.6 8.2 12.4 8.2 13 8.8 13 9.6 13 10.8 12 11.8 10 13.2Z" fill="#e2b77a"/></symbol>
<symbol id="ycf" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1" fill="#e2b77a" opacity=".3"/></symbol>`
};
const s0=M.scene;M.scene=(W,H,h)=>s0(W,H,h)+HERO(W,H,h);M.css+='\n'+EXTRA+'\n'+`[data-w=romance]{--emp:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-20 -20 40 40'%3E%3Cpath d='M0 16C-18 2-18-12-8-12-3-12 0-7 0-5 0-7 3-12 8-12 18-12 18 2 0 16Z'/%3E%3C/svg%3E")}[data-w=romance] .hero{padding-top:204px}@media(min-width:960px){[data-w=romance] .hero{padding-top:110px}}`;
M.css+=`
[data-w=romance] .card,[data-w=romance] .goal,[data-w=romance] .qt{position:relative;background:linear-gradient(170deg,#331019,#24090f);box-shadow:inset 0 0 0 4px #24090f,inset 0 0 0 5px #e2b77a88,0 18px 30px -18px #000}
[data-w=romance] .card::after,[data-w=romance] .goal::after,[data-w=romance] .qt::after{content:"";position:absolute;right:12px;bottom:-12px;width:30px;height:30px;pointer-events:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-15 -15 30 30'%3E%3Ccircle r='13' fill='%23a3203a'/%3E%3Ccircle r='13' fill='none' stroke='%236e0f22' stroke-width='1.4' stroke-dasharray='2 2'/%3E%3Cpath d='M0 6C-8 0-8-6-3-6-1-6 0-4 0-3 0-4 1-6 3-6 8-6 8 0 0 6Z' fill='%23f6c7cf'/%3E%3C/svg%3E") no-repeat}`;
(self.MW=self.MW||{}).romance=M})();
