/* Мир «Осеннее хюгге»: кремовая бумага, терракота, арка-окно, полароид с какао, кленовые листья, заметки от руки.
   Всё нарисовано SVG-кодом. Шрифты Forum и Bad Script (Google Fonts, OFL). */
(self.MW=self.MW||{}).hygge={
font:'Forum&family=Bad+Script',
css:`[data-w=hygge]{--emp:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-20 -20 40 40'%3E%3Cpath d='M0 18V6M0 6-13-2-8-4-14-12-6-11-6-18 0-12 6-18 6-11 14-12 8-4 13-2Z'/%3E%3C/svg%3E")}
[data-w=hygge]{--soft:#f3e0cb;--softink:#3a2a22;--inbg:#fffaf3;--fn:"Bad Script",cursive;--fns:1.02}
[data-w=hygge] body{background:#eee3d2 var(--grain)}
[data-w=hygge] #sky{background:transparent}
[data-w=hygge] .hero{padding-top:118px}@media(min-width:960px){[data-w=hygge] .hero{padding-top:130px}}
[data-w=hygge] h1,[data-w=hygge] h2,[data-w=hygge] .brand,[data-w=hygge] .word{text-transform:uppercase;letter-spacing:.03em}
[data-w=hygge] .hero h1{color:#b4532a}
[data-w=hygge] .card,[data-w=hygge] .goal,[data-w=hygge] .qt,[data-w=hygge] .bed,[data-w=hygge] .tree,[data-w=hygge] .mo{position:relative;background:#fbf5ec var(--grain);box-shadow:0 1px 0 #e5d4bf,0 14px 26px -18px #7a4a2a88}
[data-w=hygge] .grid{counter-reset:n}[data-w=hygge] .grid>*{counter-increment:n}
[data-w=hygge] .grid>.card>h2::before,[data-w=hygge] .grid>.goal>.gh>h2::before{content:"0" counter(n);display:block;flex-basis:100%;font:13px/1 Forum,serif;letter-spacing:.12em;color:#c4663b;margin-bottom:6px}
[data-w=hygge] .card::after,[data-w=hygge] .goal::after{content:"";position:absolute;right:-6px;top:-14px;width:46px;height:46px;pointer-events:none;transform:rotate(18deg);background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-24 -24 48 48'%3E%3Cpath d='M0-20 3.6-11.4 9-14.4 7.8-6 15.6-7.2 11.4-1.2 18 1.8 9.6 5.4 11.4 10.2 3 8.4 1.2 20H-1.2L-3 8.4-11.4 10.2-9.6 5.4-18 1.8-11.4-1.2-15.6-7.2-7.8-6-9-14.4-3.6-11.4Z' fill='%23c4663b'/%3E%3Cpath d='M0 20V-14M0 2 9 -6M0 2-9-6M0 9 8 6M0 9-8 6' stroke='%237d3316' stroke-width='.9' fill='none' opacity='.6'/%3E%3C/svg%3E") no-repeat}
[data-w=hygge] .grid>:nth-child(2n)::after{right:auto;left:-10px;top:-12px;transform:rotate(-24deg);background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Cpath d='M4 44C14 34 26 20 44 4' stroke='%23738a70' stroke-width='1.4' fill='none'/%3E%3Cg fill='%239bb197' stroke='%23738a70' stroke-width='.6'%3E%3Ccircle cx='12' cy='32' r='5'/%3E%3Ccircle cx='20' cy='28' r='4.4'/%3E%3Ccircle cx='22' cy='20' r='5'/%3E%3Ccircle cx='30' cy='17' r='4'/%3E%3Ccircle cx='31' cy='9' r='4.4'/%3E%3Ccircle cx='39' cy='8' r='3.4'/%3E%3C/g%3E%3C/svg%3E")}
[data-w=hygge] .grid>:nth-child(3n)::after{transform:rotate(-40deg);filter:hue-rotate(18deg) saturate(1.2)}
[data-w=hygge] .qt{padding-top:34px;transform:rotate(-.6deg);background-color:#fffaf2}
[data-w=hygge] .qt::before{content:"";position:absolute;left:50%;top:-10px;width:92px;height:22px;transform:translateX(-50%) rotate(-3deg);background:#e9c9a5cc;box-shadow:0 1px 2px #7a4a2a33;clip-path:polygon(2% 0,98% 6%,100% 30%,97% 60%,100% 100%,3% 94%,0 60%,4% 30%)}
[data-w=hygge] .qt blockquote{color:#4a2f22}[data-w=hygge] .qt figcaption::after{content:" ♡";color:#c4663b}
[data-w=hygge] .qt .qk{font-family:Forum,serif;letter-spacing:.14em;top:12px}
[data-w=hygge] .note{background:#f3e0cb;box-shadow:inset 0 0 0 1px #e2c4a3}
[data-w=hygge] .yb{height:4px;background:#e3d0b9}[data-w=hygge] .yb i{background:#c4663b}
[data-w=hygge] .day,[data-w=hygge] .chip,[data-w=hygge] .kpi,[data-w=hygge] .lang{background:#fbf5ecd9;box-shadow:inset 0 0 0 1px #e2cdb3}
[data-w=hygge] .day{border-radius:999px 999px 14px 14px}
[data-w=hygge] .day.on,[data-w=hygge] .chip.on,[data-w=hygge] .lang button.on{background:#b4532a;color:#fff8f0;box-shadow:none}
[data-w=hygge] .btn{border-radius:999px}[data-w=hygge] .wtr{border-radius:999px}
[data-w=hygge] .dcf{background:#b4532a;color:#fff8f0}
[data-w=hygge] .dcb{border:1.5px solid #fff8f0;inset:12px 14px;border-radius:999px 999px 10px 10px;opacity:.5;background:radial-gradient(circle at 50% 40%,#f3c58f 0 14px,transparent 15px)}
[data-w=hygge] .dcf b{font-family:Forum,serif;text-transform:uppercase;letter-spacing:.06em}
[data-w=hygge] .rd .rf{stroke:#d9bfa0}[data-w=hygge] .rd .rp{stroke:#c4663b}
[data-w=hygge] .pin{background:#f3e0cb;font-family:Forum,serif;letter-spacing:.04em}[data-w=hygge] .st.cur .pin{background:#b4532a;color:#fff8f0;box-shadow:0 0 0 3px var(--bg),0 0 0 5px #d98c3f}[data-w=hygge] .st.past .pin{background:#d98c3f;color:#fff}
[data-w=hygge] .pin em{background:#3a2a22;font-family:"Bad Script",cursive;font-size:13px}
[data-w=hygge] .gp i.on{background:#d98c3f}
[data-w=hygge] .ck{color:#cfae8d}[data-w=hygge] .ck .o{stroke-width:1.5}[data-w=hygge] .ck .s{fill:#c4663b}[data-w=hygge] .ck .e{fill:#fff8f0}[data-w=hygge] .ck.on .o{opacity:0}
[data-w=hygge] .ck.pop .s{animation:mwLf .55s cubic-bezier(.2,.8,.2,1.25)}[data-w=hygge] .ck.pop .e{animation:mwLe .7s ease-out}
[data-w=hygge] .ck .e{transform-box:fill-box;transform-origin:50% 60%}
@keyframes mwLf{0%{transform:scale(.2)}100%{transform:none}}@keyframes mwLe{0%{transform:rotate(-120deg) scale(.2);opacity:0}100%{transform:none}}
.hst{animation:mwSt 3.6s ease-in-out infinite}@keyframes mwSt{0%{opacity:0;transform:translateY(4px)}40%{opacity:.8}100%{opacity:0;transform:translateY(-10px)}}
.hfl{transform-box:fill-box;transform-origin:50% 100%;animation:mwFl 2.4s ease-in-out infinite alternate}@keyframes mwFl{to{transform:scale(.9,1.08) skewX(3deg)}}
.hlf{transform-box:fill-box;transform-origin:center;animation:mwLv 7s ease-in-out infinite alternate}@keyframes mwLv{to{transform:rotate(14deg) translateY(3px)}}
@media(prefers-reduced-motion:reduce){.hst,.hfl,.hlf{animation:none}}`,
scene(W,H,h){const r=h.rng(9),f=h.f,wide=W>560,tall=!wide&&!!h.rit,uz=h.L==='uz';
const maple=(x,y,s,rot,c,anim)=>`<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(s)})"><g${anim?` class="hlf" style="animation-delay:-${f(r()*7)}s"`:''}><path d="M0-20 3.6-11.4 9-14.4 7.8-6 15.6-7.2 11.4-1.2 18 1.8 9.6 5.4 11.4 10.2 3 8.4 1.2 20H-1.2L-3 8.4-11.4 10.2-9.6 5.4-18 1.8-11.4-1.2-15.6-7.2-7.8-6-9-14.4-3.6-11.4Z" fill="${c}"/><path d="M0 20V-14M0 2 9-6M0 2-9-6M0 9 8 6M0 9-8 6" stroke="#6e2b12" stroke-width=".8" fill="none" opacity=".5"/></g></g>`;
const euca=(x,y,s,rot)=>{let l='';for(let i=0;i<7;i++){const t=i/6,px=t*60,py=-Math.sin(t*2.4)*16;l+=`<ellipse cx="${f(px+(i%2?3:-3))}" cy="${f(py+(i%2?-5:5))}" rx="${f(6-t*2)}" ry="${f(5-t*1.6)}" fill="${i%2?'#9bb197':'#8aa486'}" stroke="#6d8569" stroke-width=".6"/>`}
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(s)})"><path d="M0 0C20-10 40-16 62-12" stroke="#6d8569" stroke-width="1.4" fill="none"/>${l}</g>`};
/* arch window with an autumn tree */
const arch=(x,y,w,hh)=>{const R=w/2,p=`M${f(x)} ${f(y+hh)}V${f(y+R)}A${f(R)} ${f(R)} 0 0 1 ${f(x+w)} ${f(y+R)}V${f(y+hh)}Z`;let tr='';
  for(let i=0;i<14;i++)tr+=`<circle cx="${f(x+w*.3+r()*w*.5)}" cy="${f(y+hh*.28+r()*hh*.34)}" r="${f(w*.08+r()*w*.08)}" fill="${['#d98c3f','#c4663b','#e8b05b','#a8461f'][i%4]}" opacity=".95"/>`;
  return `<path d="${p}" fill="#7a4a2a" opacity=".18" transform="translate(4 6)"/><clipPath id="hgA"><path d="${p}"/></clipPath><g clip-path="url(#hgA)"><rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="url(#hgS)"/><circle cx="${f(x+w*.3)}" cy="${f(y+hh*.62)}" r="${f(w*.2)}" fill="#ffe2a6" opacity=".8"/><path d="M${f(x)} ${f(y+hh*.8)}Q${f(x+w*.5)} ${f(y+hh*.7)} ${f(x+w)} ${f(y+hh*.78)}V${f(y+hh)}H${f(x)}Z" fill="#b9714a"/><path d="M${f(x+w*.56)} ${f(y+hh*.86)}C${f(x+w*.55)} ${f(y+hh*.7)} ${f(x+w*.6)} ${f(y+hh*.56)} ${f(x+w*.58)} ${f(y+hh*.44)}M${f(x+w*.57)} ${f(y+hh*.62)}L${f(x+w*.72)} ${f(y+hh*.5)}" stroke="#5a3322" stroke-width="${f(w*.035)}" fill="none" stroke-linecap="round"/>${tr}</g>
<path d="${p}" fill="none" stroke="#fbf5ec" stroke-width="${f(w*.07)}"/><path d="M${f(x+w/2)} ${f(y+4)}V${f(y+hh)}M${f(x)} ${f(y+hh*.52)}H${f(x+w)}" stroke="#fbf5ec" stroke-width="${f(w*.04)}"/><path d="${p}" fill="none" stroke="#b4532a" stroke-width="1.2" transform="translate(-5 -5)" opacity=".7"/>`};
/* polaroid with a mug */
const pol=(x,y,w,rot)=>{const hh=w*1.16,ph=w*.84;return `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot})"><rect x="3" y="5" width="${f(w)}" height="${f(hh)}" fill="#7a4a2a" opacity=".2"/><rect width="${f(w)}" height="${f(hh)}" fill="#fffdf8"/><rect x="${f(w*.08)}" y="${f(w*.08)}" width="${f(ph)}" height="${f(ph)}" fill="url(#hgP)"/>
<g transform="translate(${f(w*.5)} ${f(w*.62)}) scale(${f(w/90)})"><ellipse cy="18" rx="30" ry="6" fill="#5a3322" opacity=".35"/><path d="M-18-12H18V10C18 18 10 20 0 20-10 20-18 18-18 10Z" fill="#e9dccb"/><path d="M18-6C28-6 28 10 17 9" stroke="#e9dccb" stroke-width="4.4" fill="none"/><ellipse cy="-12" rx="18" ry="4.4" fill="#7b4528"/><ellipse cy="-12" rx="14" ry="3" fill="#a3653c"/>${maple(0,4,.42,8,'#c4663b')}<g class="hst"><path d="M-6-18C-10-26-2-30-6-38" stroke="#fffaf0" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/></g><g class="hst" style="animation-delay:-1.8s"><path d="M5-18C1-26 9-30 5-38" stroke="#fffaf0" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/></g></g>
<rect x="${f(w*.28)}" y="-8" width="${f(w*.44)}" height="15" fill="#e9c9a5" opacity=".85" transform="rotate(-4 ${f(w*.5)} 0)"/></g>`};
const candle=(x,y,s)=>`<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})"><circle cy="-34" r="22" fill="url(#hgG)"/><rect x="-7" y="-22" width="14" height="24" rx="2" fill="#f7ead6"/><ellipse cy="-22" rx="7" ry="2" fill="#eadbc3"/><path d="M0-22V-26" stroke="#3a2a22" stroke-width="1"/><path class="hfl" d="M0-37C-3-32-3-28 0-26 3-28 3-32 0-37Z" fill="#ffb347"/><ellipse cy="3" rx="11" ry="2.4" fill="#c99d72"/></g>`;
const note=(x,y,rot,size)=>`<text x="${f(x)}" y="${f(y)}" transform="rotate(${rot} ${f(x)} ${f(y)})" font-family="'Bad Script',cursive" font-size="${size}" fill="#6b4a3a">${uz?'oddiy narsalarda':'уют в простых'}<tspan x="${f(x+size*1.2)}" dy="${f(size*1.25)}">${uz?'shinamlik':'вещах'} <tspan fill="#c4663b">♡</tspan></tspan></text>`;
const swirl=(x,y,s)=>`<path d="M${f(x)} ${f(y)}c${f(14*s)} ${f(-8*s)} ${f(30*s)} ${f(4*s)} ${f(20*s)} ${f(12*s)}s${f(-14*s)} ${f(-2*s)} ${f(-4*s)} ${f(-12*s)} ${f(26*s)} ${f(-6*s)} ${f(40*s)} ${f(2*s)}" stroke="#b4532a" stroke-width="1" fill="none" opacity=".6"/>`;
let s=`<defs><linearGradient id="hgS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6c98f"/><stop offset=".6" stop-color="#f1a96a"/><stop offset="1" stop-color="#e08a52"/></linearGradient><radialGradient id="hgP" cx=".5" cy=".3" r=".9"><stop offset="0" stop-color="#e9b07a"/><stop offset=".7" stop-color="#9e5a35"/><stop offset="1" stop-color="#6e3a22"/></radialGradient><radialGradient id="hgG"><stop offset="0" stop-color="#ffd27f" stop-opacity=".6"/><stop offset="1" stop-color="#ffd27f" stop-opacity="0"/></radialGradient></defs>`;
if(wide){
  s+=euca(W*.01,30,1,-10)+note(W*.14,40,-5,14)+pol(W*.4,8,62,-6)+arch(W*.7,10,96,140)+candle(W*.66,150,.9)+maple(W*.55,30,.7,-20,'#c4663b',1)+maple(W*.92,130,.7,30,'#d98c3f',1)+maple(W*.32,70,.5,60,'#a8461f',1)+swirl(W*.24,20,.8);
}else if(tall){
  s+=euca(W*.6,30,1,-8)+note(W*.5,H*.3,-5,19)+arch(W*.52,H*.36,W*.42,H*.3)+pol(W*.12,H*.38,W*.42,-7)+candle(W*.84,H*.66,1.4)+maple(W*.7,H*.48,1,24,'#c4663b',1)+maple(W*.2,H*.7,1.1,-30,'#d98c3f',1)+maple(W*.6,H*.82,.8,50,'#a8461f',1)+maple(W*.9,H*.9,.7,10,'#e8b05b',1)+swirl(W*.3,H*.62,1.2);
}else{
  s+=euca(-8,74,.95,-14)+note(12,126,-6,15)+pol(W*.4,58,64,-7)+arch(W*.68,48,W*.27,124)+candle(W*.97,168,.72)+maple(W*.6,44,.62,-24,'#c4663b',1)+maple(W*.36,150,.5,40,'#d98c3f',1)+maple(W*.05,166,.42,-40,'#a8461f',1)+swirl(W*.15,60,.7);
}
return s},
cells:`<symbol id="yc0" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1.5" fill="#cfae8d"/></symbol>
<symbol id="yc1" viewBox="0 0 20 20"><path d="M10 4 11.4 7.6 13.6 6.8 13.2 9.6 15.8 9.4 14 11.4 15.2 12.6 11.2 12.8 10.6 16H9.4L8.8 12.8 4.8 12.6 6 11.4 4.2 9.4 6.8 9.6 6.4 6.8 8.6 7.6Z" fill="#e8b05b" opacity=".6"/></symbol>
<symbol id="yc2" viewBox="0 0 20 20"><path d="M10 2.6 12 7.3 15 6.2 14.4 9.9 18 9.6 15.6 12.4 17.2 14 11.6 14.3 10.8 18.4H9.2L8.4 14.3 2.8 14 4.4 12.4 2 9.6 5.6 9.9 5 6.2 8 7.3Z" fill="#d98c3f"/></symbol>
<symbol id="yc3" viewBox="0 0 20 20"><path d="M10 1.6 12.3 7 15.8 5.8 15.1 10 19.2 9.7 16.4 12.9 18.2 14.7 11.8 15 10.9 19.6H9.1L8.2 15 1.8 14.7 3.6 12.9.8 9.7 4.9 10 4.2 5.8 7.7 7Z" fill="#c4663b"/><path d="M10 19V7M10 11.6 13.4 8.6M10 11.6 6.6 8.6" stroke="#7d3316" stroke-width=".7" opacity=".6"/></symbol>
<symbol id="ycf" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1.1" fill="#cfae8d" opacity=".6"/></symbol>`
};
