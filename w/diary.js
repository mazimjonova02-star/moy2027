/* Мир «Тетрадь»: дневник на бумаге. */
(()=>{
const POS=(W,H,h)=>{const wide=W>560,tall=!wide&&!!h.rit;return wide?{x:W*.665,y:H*.44,s:Math.min(1.1,H/250)}:tall?{x:W*.5,y:H*.42,s:Math.min(1.5,W/230)}:{x:W*.6,y:122,s:Math.min(1.08,W/330)}};
let HERO,EXTRA;
HERO=(W,H,h)=>{const f=h.f,p=POS(W,H,h),uz=h.L==='uz';
let lines='';for(let i=0;i<7;i++){lines+=`<path d="M-92 ${-38+i*12}H-6M6 ${-38+i*12}H92" stroke="#9fb4dc" stroke-width=".8" opacity=".7"/>`}
const ring=x=>`<ellipse cx="0" cy="${x}" rx="5" ry="2.6" fill="none" stroke="#7a7f8f" stroke-width="1.6"/>`;
return `<defs><pattern id="hdW" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#f2b8c6"/><rect width="4" height="8" fill="#f7d3dc"/></pattern>
<pattern id="hdW2" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#b8d8c9"/><circle cx="3" cy="3" r="1.2" fill="#fff"/></pattern></defs>
<g transform="translate(${f(p.x)} ${f(p.y)}) scale(${f(p.s)})">
<g transform="rotate(-4)"><path d="M-100-56 0-50 100-56 104 62 0 68-104 62Z" fill="#2b3f8f" opacity=".9"/>
<path d="M-96-52Q-48-56 0-48V64Q-48 56-98 58Z" fill="#fffaf0"/><path d="M96-52Q48-56 0-48V64Q48 56 98 58Z" fill="#fdf6e8"/>
${lines}<path d="M-82-48V60" stroke="#e58a8a" stroke-width=".9" opacity=".8"/>
${[-40,-24,-8,8,24,40].map(ring).join('')}
<text x="-74" y="-16" font-family="Neucha,cursive" font-size="26" fill="#2b3f8f">2027</text><path d="M-76-10C-56-6-36-8-20-12" stroke="#c0504d" stroke-width="2" fill="none" stroke-linecap="round"/>
<g font-family="Neucha,cursive" font-size="10" fill="#262a3a"><text x="-70" y="10">${uz?'orzular':'мечты'}</text><text x="-70" y="22">${uz?'maqsadlar':'цели'}</text><text x="-70" y="34">${uz?'odatlar':'привычки'}</text></g>
<path d="M-80 6l3 3 5-6M-80 18l3 3 5-6" stroke="#3a9a5a" stroke-width="1.6" fill="none" stroke-linecap="round"/><rect x="-81" y="27" width="7" height="7" rx="1" fill="none" stroke="#262a3a" stroke-width="1.1"/>
<g class="hdS"><path d="M40-30 44-20 55-19 47-12 49-1 40-7 31-1 33-12 25-19 36-20Z" fill="#ffd35a" stroke="#262a3a" stroke-width="1.2" stroke-linejoin="round"/></g>
<path d="M18 22C14 14 26 10 28 18 30 10 42 14 38 22L28 32Z" fill="#f07a8a" stroke="#262a3a" stroke-width="1.1"/>
<path d="M58 24C64 30 76 30 82 22" stroke="#262a3a" stroke-width="1.2" fill="none" stroke-dasharray="3 2"/><path d="M80 18 83 23 77 24" stroke="#262a3a" stroke-width="1.2" fill="none"/>
<rect x="-108" y="-62" width="44" height="13" fill="url(#hdW)" opacity=".92" transform="rotate(-24 -86 -56)"/><rect x="70" y="48" width="40" height="12" fill="url(#hdW2)" opacity=".92" transform="rotate(-20 90 54)"/>
</g>
<g transform="translate(-112 58)"><ellipse cy="14" rx="22" ry="5" fill="#000" opacity=".12"/><path d="M-16-10H16L13 12Q0 18-13 12Z" fill="#fff" stroke="#262a3a" stroke-width="1.3"/><path d="M16-4C24-4 24 8 14 7" fill="none" stroke="#262a3a" stroke-width="1.3"/><ellipse cy="-10" rx="16" ry="3.6" fill="#7a4a2a" stroke="#262a3a" stroke-width="1.3"/><path d="M-8 2C-4 6 4 6 8 2" stroke="#c0504d" stroke-width="1.4" fill="none"/>
<g class="hdT" fill="none" stroke="#9aa0b0" stroke-width="1.6" stroke-linecap="round"><path d="M-6-16C-10-22-2-26-6-32"/><path d="M4-16C0-22 8-26 4-34" style="animation-delay:-1.2s"/></g></g>
<g class="hdP"><g transform="translate(98 34) rotate(-38)"><rect x="-4" y="-46" width="8" height="40" fill="#f2c94c" stroke="#262a3a" stroke-width="1.1"/><path d="M-4-6 0 6 4-6Z" fill="#f1d9b5" stroke="#262a3a" stroke-width="1.1"/><path d="M-1.4 2 0 6 1.4 2Z" fill="#262a3a"/><rect x="-4" y="-52" width="8" height="6" fill="#e58a8a" stroke="#262a3a" stroke-width="1.1"/></g></g>
</g>`};
EXTRA=`.hdT path{animation:hdT 3s ease-in-out infinite}@keyframes hdT{0%{opacity:0;transform:translateY(4px)}40%{opacity:.9}100%{opacity:0;transform:translateY(-8px)}}
.hdP{animation:hdP 2.4s ease-in-out infinite}@keyframes hdP{0%,100%{transform:translate(0,0)}25%{transform:translate(-3px,1px)}50%{transform:translate(1px,-1px)}75%{transform:translate(-2px,2px)}}
.hdS{transform-box:fill-box;transform-origin:center;animation:hdS 4s ease-in-out infinite}@keyframes hdS{50%{transform:rotate(14deg) scale(1.08)}}
@media(prefers-reduced-motion:reduce){.hdT path,.hdP,.hdS{animation:none}}`;

const M={
font:'Neucha',
css:`[data-w=diary] body{background-image:repeating-linear-gradient(180deg,transparent 0 31px,rgba(60,90,160,.09) 31px 32px)}
[data-w=diary] .card,[data-w=diary] .goal{box-shadow:0 1px 1px rgba(60,40,10,.06),0 8px 16px -10px rgba(60,40,10,.28)}
[data-w=diary] .yb{height:12px;border-radius:255px 15px 225px 15px/15px 225px 15px 255px;background:none;border:1.5px solid #2b3f8f;padding:2px}
[data-w=diary] .yb i{background:repeating-linear-gradient(-55deg,#2b3f8f 0 2px,transparent 2px 5px);border-radius:2px}
[data-w=diary] .ck.pop .s{animation:mwInk .45s ease}
@keyframes mwInk{from{stroke-dasharray:28;stroke-dashoffset:28}to{stroke-dasharray:28;stroke-dashoffset:0}}
[data-w=diary] .it.done .t{text-decoration-color:#2b3f8f;text-decoration-thickness:2px}`,
scene(W,H,h){const r=h.rng(3),f=h.f,ink='#2b3f8f';
let lines='';for(let y=40;y<H;y+=32)lines+=`M0 ${y}H${W}`;
let rays='';const sx=W-Math.min(64,W*.16),sy=Math.min(60,H*.18);for(let i=0;i<10;i++){const a=i*Math.PI/5+r()*.2,r1=19,r2=25+r()*4;rays+=`M${f(sx+r1*Math.cos(a))} ${f(sy+r1*Math.sin(a))}L${f(sx+r2*Math.cos(a))} ${f(sy+r2*Math.sin(a))}`}
let pet='';for(let i=0;i<5;i++)pet+=`<ellipse cx="0" cy="-9" rx="5" ry="9" transform="rotate(${i*72})" fill="#e3a0a0" fill-opacity=".55" stroke="#8a3d4a" stroke-opacity=".5" stroke-width=".8"/>`;
const fx=W-26,fy=H*.42;
return `<defs><pattern id="tp" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="4" height="8" fill="#fff" opacity=".35"/></pattern></defs>
<rect width="${W}" height="${H}" fill="#f3ecdd"/><path d="${lines}" stroke="#3c5aa0" stroke-opacity=".12"/><path d="M30 0V${H}" stroke="#d66e6e" stroke-opacity=".4" stroke-width="1.5"/>
<g transform="translate(${f(W*.52)} ${f(Math.min(26,H*.08))}) rotate(-4)"><path d="M0 0 L6 2 L0 5 L5 8 L0 11 L6 14 L0 17 L5 20 L0 24 H110 L116 21 L110 18 L115 15 L110 12 L116 9 L110 6 L115 3 L110 0Z" fill="#e7b39e" opacity=".6"/><rect width="116" height="24" fill="url(#tp)"/></g>
<g fill="none" stroke="#a87a4c" stroke-linecap="round"><circle cx="${f(W*.8)}" cy="${f(H*.62)}" r="28" stroke-width="5" stroke-opacity=".1"/></g>
<g fill="none" stroke="${ink}" stroke-width="1.6" stroke-linecap="round"><circle cx="${f(sx)}" cy="${f(sy)}" r="14" opacity=".75"/><path d="${rays}" opacity=".75"/><path d="M${f(sx-80)} ${f(sy-14)} l3 8 l8 1 l-6 5 l2 8 l-7-4 l-7 4 l2-8 l-6-5 l8-1z" opacity=".45"/></g>
<g transform="translate(${f(fx)} ${f(fy)})"><path d="M0 0 C -6 24 4 40 -2 64" fill="none" stroke="#5b6b3a" stroke-width="1.4"/><path d="M-2 30 C -16 26 -20 18 -18 12 C -10 14 -4 20 -2 30Z M-1 44 C 12 42 18 34 16 28 C 8 30 2 36 -1 44Z" fill="#8fa06a" fill-opacity=".6" stroke="#5b6b3a" stroke-width=".8"/>${pet}<circle r="3.5" fill="#d9a441"/></g>`},
cells:`<symbol id="yc0" viewBox="0 0 20 20"><path d="M5 5.4C8.5 4.8 12 5 15.2 5.3 15.4 8.6 15 12 15.3 15.1 12 15.5 8.5 15.2 4.8 15.3 4.6 12 5 8.6 5 5.4Z" fill="none" stroke="#2b3f8f" stroke-opacity=".35" stroke-width="1.1"/></symbol>
<symbol id="yc1" viewBox="0 0 20 20"><use href="#yc0"/><path d="M6.5 13.5 13.5 6.5" stroke="#2b3f8f" stroke-width="1.6" stroke-linecap="round"/></symbol>
<symbol id="yc2" viewBox="0 0 20 20"><use href="#yc0"/><path d="M6.5 13.5 13.5 6.5M6.5 9.5 9.5 6.5M10.5 13.5 13.5 10.5" stroke="#2b3f8f" stroke-width="1.6" stroke-linecap="round"/></symbol>
<symbol id="yc3" viewBox="0 0 20 20"><path d="M5 5.4C8.5 4.8 12 5 15.2 5.3 15.4 8.6 15 12 15.3 15.1 12 15.5 8.5 15.2 4.8 15.3 4.6 12 5 8.6 5 5.4Z" fill="#2b3f8f" fill-opacity=".12" stroke="#2b3f8f" stroke-width="1.3"/><path d="M6.8 10.2 9.4 13 15.5 4.5" fill="none" stroke="#c0504d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="ycf" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1" fill="#2b3f8f" opacity=".25"/></symbol>`
};
const s0=M.scene;M.scene=(W,H,h)=>s0(W,H,h)+HERO(W,H,h);M.css+='\n'+EXTRA+'\n'+`[data-w=diary]{--emp:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-20 -20 40 40'%3E%3Cpath d='M-14 16-10 4 8-14 14-8-4 10Z'/%3E%3Cpath d='M-16 18H16' stroke='%23000' stroke-width='2.4'/%3E%3C/svg%3E")}[data-w=diary] .hero{padding-top:204px}@media(min-width:960px){[data-w=diary] .hero{padding-top:110px}}`;
M.css+=`
[data-w=diary] .card,[data-w=diary] .goal,[data-w=diary] .qt{position:relative;background:#fffdf6 repeating-linear-gradient(transparent 0 25px,#c9d6ef 25px 26px);box-shadow:0 1px 0 #e2d8c4,0 12px 24px -16px #5a4a2a66;border-radius:4px}
[data-w=diary] .card::before,[data-w=diary] .goal::before,[data-w=diary] .qt::before{content:"";position:absolute;left:50%;top:-9px;width:86px;height:20px;transform:translateX(-50%) rotate(-3deg);background:repeating-linear-gradient(45deg,#f2b8c6cc 0 6px,#f7d3dccc 6px 12px);pointer-events:none}
[data-w=diary] .grid>.card:nth-child(2n)::before{background:repeating-linear-gradient(90deg,#b8d8c9cc 0 5px,#d9ecdfcc 5px 10px);transform:translateX(-30%) rotate(4deg)}
[data-w=diary] .grid>.card:nth-child(3n){transform:rotate(-.4deg)}[data-w=diary] .grid>.card:nth-child(3n+1){transform:rotate(.35deg)}`;
(self.MW=self.MW||{}).diary=M})();
