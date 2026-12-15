/* Мир «Тишина»: мягкий минимализм. */
(()=>{
const POS=(W,H,h)=>{const wide=W>560,tall=!wide&&!!h.rit;return wide?{x:W*.665,y:H*.44,s:Math.min(1.1,H/250)}:tall?{x:W*.5,y:H*.42,s:Math.min(1.5,W/230)}:{x:W*.6,y:122,s:Math.min(1.08,W/330)}};
let HERO,EXTRA;
HERO=(W,H,h)=>{const f=h.f,p=POS(W,H,h);
return `<defs><radialGradient id="hcS" cx=".4" cy=".35"><stop offset="0" stop-color="#f4b48c"/><stop offset="1" stop-color="#d9774c"/></radialGradient>
<linearGradient id="hcW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9ded0"/><stop offset="1" stop-color="#f5f2ec" stop-opacity="0"/></linearGradient>
<linearGradient id="hcK"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".25" stop-color="#fff"/><stop offset=".75" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="hcM" maskContentUnits="userSpaceOnUse"><rect x="-140" y="-20" width="280" height="120" fill="url(#hcK)"/></mask><clipPath id="hcU"><rect x="-140" y="-120" width="280" height="138"/></clipPath></defs>
<g transform="translate(${f(p.x)} ${f(p.y)}) scale(${f(p.s)})">
<g clip-path="url(#hcU)"><g class="hcB"><circle cx="20" cy="4" r="52" fill="url(#hcS)"/></g></g>
<g mask="url(#hcM)"><path d="M-130 18H130" stroke="#1d1b18" stroke-width="1.2" opacity=".55"/><rect x="-130" y="18" width="260" height="60" fill="url(#hcW)"/></g>
<g fill="none" stroke="#d9774c" stroke-width="1.2">${[0,1,2].map(i=>`<ellipse class="hcR" cx="20" cy="34" rx="20" ry="4" style="animation-delay:-${i*2}s"/>`).join('')}</g>
<g transform="translate(20 22)" opacity=".35"><path d="M-40 0H40M-30 6H30M-18 12H18" stroke="#d9774c" stroke-width="2.4" stroke-linecap="round"/></g>
<g transform="translate(-78 18)"><ellipse cy="-6" rx="24" ry="7" fill="#6a645b"/><ellipse cy="-18" rx="18" ry="6.4" fill="#8a8378"/><ellipse cy="-28" rx="12" ry="5" fill="#a39b8f"/><ellipse cy="-36" rx="7" ry="3.6" fill="#bdb5a9"/></g>
<g class="hcG"><path d="M98 18C96 0 92-20 84-40M98 18C100 2 104-12 112-26M98 18C97 6 96-4 94-14" stroke="#1d1b18" stroke-width="1.4" fill="none" stroke-linecap="round"/><ellipse cx="84" cy="-44" rx="2.2" ry="6" fill="#6a645b" transform="rotate(-24 84 -44)"/></g>
<g class="hcBd"><path d="M-40-58q5-5 10 0q5-5 10 0" stroke="#1d1b18" stroke-width="1.4" fill="none" stroke-linecap="round"/></g>
</g>`};
EXTRA=`.hcB{transform-box:fill-box;transform-origin:center;animation:hcB 8s ease-in-out infinite}@keyframes hcB{50%{transform:scale(1.06)}}
.hcR{transform-box:fill-box;transform-origin:center;animation:hcR 6s ease-out infinite}@keyframes hcR{0%{transform:scale(.4);opacity:.9}100%{transform:scale(3.2);opacity:0}}
.hcG{transform-box:fill-box;transform-origin:50% 100%;animation:hcG 5s ease-in-out infinite alternate}@keyframes hcG{to{transform:rotate(-5deg)}}
.hcBd{animation:hcBd 26s linear infinite}@keyframes hcBd{from{transform:translate(-60px,6px)}to{transform:translate(200px,-14px)}}
@media(prefers-reduced-motion:reduce){.hcB,.hcR,.hcG,.hcBd{animation:none}}`;

const M={
font:'',
css:`[data-w=calm] .yb{height:3px;background:#e0dbd1}[data-w=calm] .yb i{background:#1d1b18}
[data-w=calm] .card,[data-w=calm] .goal{background:transparent;border-top:1px solid var(--line);border-radius:0;padding-inline:4px}`,
scene(W,H,h){const f=h.f,hz=H*.82,sx=W-Math.min(110,W*.26);
return `<defs><radialGradient id="sn" cx="${f(sx)}" cy="${f(hz)}" r="110" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ee9a6d"/><stop offset=".55" stop-color="#f3bf9c"/><stop offset="1" stop-color="#f5f2ec" stop-opacity="0"/></radialGradient><clipPath id="hz"><rect width="${W}" height="${f(hz)}"/></clipPath></defs>
<rect width="${W}" height="${H}" fill="#f5f2ec"/><g clip-path="url(#hz)"><circle cx="${f(sx)}" cy="${f(hz)}" r="110" fill="url(#sn)"/><circle cx="${f(sx)}" cy="${f(hz)}" r="44" fill="#e8875a"/></g><path d="M0 ${f(hz)+.5}H${W}" stroke="#1d1b18" stroke-opacity=".14"/>`},
cells:`<symbol id="yc0" viewBox="0 0 20 20"><circle cx="10" cy="10" r="2.2" fill="#b5aea3" opacity=".6"/></symbol>
<symbol id="yc1" viewBox="0 0 20 20"><circle cx="10" cy="10" r="3.6" fill="#1d1b18" opacity=".35"/></symbol>
<symbol id="yc2" viewBox="0 0 20 20"><circle cx="10" cy="10" r="5" fill="#1d1b18" opacity=".7"/></symbol>
<symbol id="yc3" viewBox="0 0 20 20"><circle cx="10" cy="10" r="6.4" fill="#d9774c"/></symbol>
<symbol id="ycf" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1.2" fill="#b5aea3" opacity=".45"/></symbol>`
};
const s0=M.scene;M.scene=(W,H,h)=>s0(W,H,h)+HERO(W,H,h);M.css+='\n'+EXTRA+'\n'+`[data-w=calm]{--emp:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-20 -20 40 40'%3E%3Ccircle cy='-4' r='10'/%3E%3Cpath d='M-18 12H18M-12 17H12' stroke='%23000' stroke-width='2.4' stroke-linecap='round'/%3E%3C/svg%3E")}[data-w=calm] .hero{padding-top:204px}@media(min-width:960px){[data-w=calm] .hero{padding-top:110px}}`;
M.css+=`
[data-w=calm] .card,[data-w=calm] .goal,[data-w=calm] .qt{position:relative;background:#faf8f4;box-shadow:0 1px 0 #e0dbd1,0 18px 36px -26px #6a645b88;border-radius:14px}
[data-w=calm] .card::before,[data-w=calm] .goal::before{content:"";position:absolute;left:20px;top:0;width:28px;height:3px;border-radius:0 0 3px 3px;background:var(--acc)}`;
(self.MW=self.MW||{}).calm=M})();
