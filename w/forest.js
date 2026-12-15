/* Мир «Чаща»: лес в утреннем тумане. */
(()=>{
const POS=(W,H,h)=>{const wide=W>560,tall=!wide&&!!h.rit;return wide?{x:W*.665,y:H*.44,s:Math.min(1.1,H/250)}:tall?{x:W*.5,y:H*.42,s:Math.min(1.5,W/230)}:{x:W*.6,y:122,s:Math.min(1.08,W/330)}};
let HERO,EXTRA;
HERO=(W,H,h)=>{const f=h.f,p=POS(W,H,h),r=h.rng(41);
const pine=(x,y,s,c)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-40 9-24H4L14-10H6L18 4H-18L-6-10H-14L-4-24H-9Z" fill="${c}"/>`;
let ff='';for(let i=0;i<14;i++){const x=-110+r()*220,y=-50+r()*110;ff+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(1.4+r()*1.4)}" fill="#ffe98a" class="hfF" style="animation-delay:-${f(r()*6)}s;animation-duration:${f(4+r()*4)}s"/>`}
return `<defs><radialGradient id="hfM"><stop offset="0" stop-color="#fff6d0"/><stop offset=".55" stop-color="#f4e3a0" stop-opacity=".6"/><stop offset="1" stop-color="#f4e3a0" stop-opacity="0"/></radialGradient>
<linearGradient id="hfK" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="hfK2"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".18" stop-color="#fff"/><stop offset=".82" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="hfMk" maskContentUnits="userSpaceOnUse"><rect x="-140" y="-120" width="280" height="220" fill="url(#hfK)"/></mask><mask id="hfMk2" maskContentUnits="userSpaceOnUse"><rect x="-140" y="-120" width="280" height="220" fill="url(#hfK2)"/></mask><radialGradient id="hfFg"><stop offset="0" stop-color="#ffe98a" stop-opacity=".9"/><stop offset="1" stop-color="#ffe98a" stop-opacity="0"/></radialGradient></defs>
<g transform="translate(${f(p.x)} ${f(p.y)}) scale(${f(p.s)})">
<circle cx="30" cy="-28" r="62" fill="url(#hfM)"/><circle cx="30" cy="-28" r="26" fill="#fbf1c8"/>
<g mask="url(#hfMk2)"><g mask="url(#hfMk)"><path d="M-130 30C-80 6-40 14 0 2S80-6 130 16V90H-130Z" fill="#9fb59a" opacity=".8"/>
${pine(-96,18,.9,'#7f9b7c')}${pine(-74,12,1.1,'#7f9b7c')}${pine(94,8,1.2,'#7f9b7c')}${pine(114,16,.9,'#7f9b7c')}
<g class="hfFog"><path d="M-140 26C-90 18-40 30 0 22S90 18 140 26V36H-140Z" fill="#fff" opacity=".45"/></g>
<path d="M-130 54C-70 30-20 40 20 30S90 30 130 44V90H-130Z" fill="#56775a"/>
${pine(-58,40,1.5,'#3d5c43')}${pine(-30,46,1.1,'#3d5c43')}${pine(70,38,1.6,'#3d5c43')}</g></g>
<g transform="translate(4 32)" fill="#2b3d30"><path d="M-14-2C-14-12 10-14 16-6L18-2 16 0H-12Z"/><path d="M-11-2-13 14H-10L-7-2ZM-4-2-5 14H-2L0-2ZM8-2 7 14H10L12-2ZM13-3 15 14H18L17-3Z"/>
<path d="M14-6C16-12 18-18 22-20 26-20 28-18 27-16L22-14 20-6Z"/><path d="M27-17 30-17 30-15 26-14Z"/>
<g class="hfE"><path d="M21-20C19-26 14-30 12-36M14-30 9-32M13-33 16-38M22-21C24-28 28-31 32-36M28-30 33-30M30-33 29-38" stroke="#2b3d30" stroke-width="1.4" fill="none" stroke-linecap="round"/></g>
<path d="M-14-6-18-10" stroke="#2b3d30" stroke-width="2" stroke-linecap="round"/></g>
<g transform="translate(-88 66)"><path d="M0 0V-8" stroke="#efe3cc" stroke-width="4"/><path d="M-9-7C-9-16 9-16 9-7Z" fill="#c9503a"/><circle cx="-3" cy="-11" r="1.4" fill="#fff"/><circle cx="3" cy="-9" r="1.1" fill="#fff"/></g>
<g transform="translate(-74 70) scale(.7)"><path d="M0 0V-8" stroke="#efe3cc" stroke-width="4"/><path d="M-9-7C-9-16 9-16 9-7Z" fill="#c9503a"/><circle cx="2" cy="-11" r="1.4" fill="#fff"/></g>
<path class="hfG" d="M96 76C92 60 86 52 78 46M96 76C98 60 104 52 112 46M96 76C95 64 96 56 98 44" stroke="#3d5c43" stroke-width="2.2" fill="none" stroke-linecap="round"/>
<g fill="url(#hfFg)">${ff.replace(/fill="#ffe98a"/g,'')}</g>
</g>`};
EXTRA=`.hfF{animation:hfF 6s ease-in-out infinite}@keyframes hfF{0%,100%{opacity:.1;transform:translate(0,0)}50%{opacity:1;transform:translate(6px,-8px)}}
.hfFog{animation:hfFog 18s ease-in-out infinite alternate}@keyframes hfFog{to{transform:translateX(-24px)}}
.hfE{transform-box:fill-box;transform-origin:50% 100%;animation:hfE 7s ease-in-out infinite}@keyframes hfE{0%,88%,100%{transform:none}93%{transform:rotate(-6deg)}}
.hfG{transform-box:fill-box;transform-origin:50% 100%;animation:hfG 4s ease-in-out infinite alternate}@keyframes hfG{to{transform:rotate(4deg)}}
@media(prefers-reduced-motion:reduce){.hfF,.hfFog,.hfE,.hfG{animation:none}}`;

const M={
font:'Lora:wght@500',
css:`[data-w=forest] .yb{background:#cfd8c6}[data-w=forest] .yb i{background:linear-gradient(90deg,#7ea86a,#4f7d43)}
[data-w=forest] .ck.pop .s{animation:mwLeaf .5s cubic-bezier(.2,.8,.2,1.2)}
@keyframes mwLeaf{0%{transform:scale(.2) rotate(-40deg)}100%{transform:none}}
.fl{animation:mwFl 9s ease-in-out infinite}@keyframes mwFl{50%{transform:translate(6px,-10px);opacity:.3}}`,
scene(W,H,h){const r=h.rng(11),f=h.f;
const tr=(x,b,hh)=>{const w=hh*.42,pts=[[x,b-hh]],rp=[];for(let i=1;i<=4;i++){const y=b-hh+hh*i/4.6,o=w*i/8,n=o*.55;pts.push([x-o,y],[x-n,y-hh*.03]);rp.unshift([x+n,y-hh*.03],[x+o,y])}pts.push([x-w*.06,b],[x+w*.06,b],...rp);return 'M'+pts.map(p=>f(p[0])+' '+f(p[1])).join('L')+'Z'};
const k=Math.min(1.3,H/300),lay=[[.5,30,55,'#c6d3bf'],[.64,36,70,'#a9bfa9'],[.8,42,84,'#86a28b'],[.98,60,104,'#5e8069']];let g='';
lay.forEach(([bf,h0,h1,c],j)=>{const b=H*bf;let d='';for(let x=-10;x<W+20;x+=9+r()*14){if(j==3&&x>W*.18&&x<W*.7)continue;d+=tr(x,b,(h0+r()*(h1-h0))*k)}
g+=`<path d="${d}M-10 ${f(b-2)}Q${W*.25} ${f(b-8)} ${W*.5} ${f(b-3)}T${W+10} ${f(b-4)}V${H}H-10Z" fill="${c}"/>`;if(j<3)g+=`<rect y="${f(b-26)}" width="${W}" height="34" fill="url(#fg)"/>`});
let mo='';for(let i=0;i<14;i++)mo+=`<circle cx="${f(r()*W)}" cy="${f(H*.25+r()*H*.6)}" r="${f(.8+r()*1.2)}" fill="#fffbe6" class="fl" style="animation-delay:-${f(r()*9)}s"/>`;
const sx=W-Math.min(90,W*.22),sy=Math.min(70,H*.22);
return `<defs><linearGradient id="fs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f1de"/><stop offset=".55" stop-color="#e8ecd9"/><stop offset="1" stop-color="#d5e0cf"/></linearGradient><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f4e8" stop-opacity="0"/><stop offset=".6" stop-color="#f4f4e8" stop-opacity=".75"/><stop offset="1" stop-color="#f4f4e8" stop-opacity="0"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#fs)"/><circle cx="${f(sx)}" cy="${f(sy)}" r="58" fill="#fffaf0" opacity=".4"/><circle cx="${f(sx)}" cy="${f(sy)}" r="26" fill="#fffaf0"/>
<path d="M${f(sx-70)} ${f(sy-24)} q5 -5 10 0 q5 -5 10 0 M${f(sx-46)} ${f(sy-38)} q4 -4 8 0 q4 -4 8 0" fill="none" stroke="#46604f" stroke-width="1.2" stroke-linecap="round"/>${g}${mo}`},
cells:`<symbol id="yc0" viewBox="0 0 20 20"><path d="M6 16H14" stroke="#8a6a3b" stroke-opacity=".45" stroke-width="1.4" stroke-linecap="round"/></symbol>
<symbol id="yc1" viewBox="0 0 20 20"><path d="M6 16H14M10 16V11" stroke="#8a6a3b" stroke-width="1.4" stroke-linecap="round" stroke-opacity=".7"/><path d="M10 12c-3 0-4-2-4-4 3 0 4 2 4 4zM10 11c0-3 2-4 4-4 0 3-2 4-4 4z" fill="#7ea86a"/></symbol>
<symbol id="yc2" viewBox="0 0 20 20"><path d="M10 17V12" stroke="#6b4f2a" stroke-width="1.6"/><path d="M10 3 14.5 9.5H12.2L15.5 13.5H4.5L7.8 9.5H5.5Z" fill="#6f9a5f"/></symbol>
<symbol id="yc3" viewBox="0 0 20 20"><path d="M10 19V14" stroke="#6b4f2a" stroke-width="1.8"/><path d="M10 .8 15.4 7.4H13L17.6 12.6H13.6L18 15.5H2L6.4 12.6H2.4L7 7.4H4.6Z" fill="#3f6b37"/><circle cx="13" cy="10" r="1.2" fill="#e6b84a"/></symbol>
<symbol id="ycf" viewBox="0 0 20 20"><circle cx="10" cy="15" r="1.1" fill="#5d6f62" opacity=".3"/></symbol>`
};
const s0=M.scene;M.scene=(W,H,h)=>s0(W,H,h)+HERO(W,H,h);M.css+='\n'+EXTRA+'\n'+`[data-w=forest]{--emp:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-20 -20 40 40'%3E%3Cpath d='M0-18 10-4H5L14 8H-14L-5-4H-10Z'/%3E%3Crect x='-2' y='8' width='4' height='9'/%3E%3C/svg%3E")}[data-w=forest] .hero{padding-top:204px}@media(min-width:960px){[data-w=forest] .hero{padding-top:110px}}`;
M.css+=`
[data-w=forest] .card,[data-w=forest] .goal,[data-w=forest] .qt{position:relative;background:#f6f7ef var(--grain);box-shadow:inset 0 0 0 1px #cdd6c3,0 14px 26px -18px #2b3d3088}
[data-w=forest] .card::after,[data-w=forest] .goal::after,[data-w=forest] .qt::after{content:"";position:absolute;right:-6px;top:-10px;width:40px;height:40px;pointer-events:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-20 -20 40 40'%3E%3Cpath d='M-14 14C-14-6 0-16 16-16 16 2 4 14-14 14Z' fill='%236f9a5f'/%3E%3Cpath d='M-14 14C-4 4 4-4 12-12' stroke='%233d5c43' stroke-width='1.4' fill='none'/%3E%3C/svg%3E") no-repeat;transform-origin:20% 80%;animation:fLf 5s ease-in-out infinite alternate}
@keyframes fLf{to{transform:rotate(8deg)}}[data-w=forest] .grid>.card:nth-child(2n)::after{right:auto;left:-6px;transform:scaleX(-1)}`;
(self.MW=self.MW||{}).forest=M})();
