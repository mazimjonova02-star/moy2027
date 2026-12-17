/* Мир «Орбита»: глубокий космос, туманность, Млечный Путь, планета на горизонте. Грузится только если выбран. */
(()=>{
const POS=(W,H,h)=>{const wide=W>560,tall=!wide&&!!h.rit;return wide?{x:W*.665,y:H*.44,s:Math.min(1.1,H/250)}:tall?{x:W*.5,y:H*.42,s:Math.min(1.5,W/230)}:{x:W*.6,y:122,s:Math.min(1.08,W/330)}};
let HERO,EXTRA;
HERO=(W,H,h)=>{const f=h.f,p=POS(W,H,h),a=!h.rm;
const orbit='M-62 10A92 22 0 1 0 122 10A92 22 0 1 0-62 10';
return `<defs><linearGradient id="hsP" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7fe3ff"/><stop offset=".35" stop-color="#4a6cf0"/><stop offset=".7" stop-color="#3b2a8f"/><stop offset="1" stop-color="#1a1240"/></linearGradient>
<radialGradient id="hsSh" cx=".3" cy=".25" r=".9"><stop offset=".45" stop-color="#05040f" stop-opacity="0"/><stop offset="1" stop-color="#05040f" stop-opacity=".75"/></radialGradient>
<radialGradient id="hsGl"><stop offset=".55" stop-color="#6fd6ff" stop-opacity=".35"/><stop offset="1" stop-color="#6fd6ff" stop-opacity="0"/></radialGradient>
<linearGradient id="hsV" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe2a6"/><stop offset=".5" stop-color="#ff9fc8"/><stop offset="1" stop-color="#6a4ad0"/></linearGradient>
<clipPath id="hsC"><circle cx="30" cy="10" r="54"/></clipPath></defs>
<g transform="translate(${f(p.x)} ${f(p.y)}) scale(${f(p.s)})">
<circle cx="30" cy="10" r="74" fill="url(#hsGl)"/>
<path d="M-62 10A92 22 0 0 1 122 10" fill="none" stroke="#ffd7a8" stroke-width="5" opacity=".55" transform="rotate(-16 30 10)"/>
<circle cx="30" cy="10" r="54" fill="url(#hsP)"/>
<g clip-path="url(#hsC)" opacity=".5"><path d="M-30-14C0-6 40-22 90-10M-30 6C10 14 50 0 90 10M-30 26C10 34 50 22 90 30" stroke="#b9f0ff" stroke-width="5" fill="none" opacity=".45"/><path d="M-30-30C10-22 50-36 90-26" stroke="#ff9fc8" stroke-width="7" fill="none" opacity=".35"/></g>
<circle cx="30" cy="10" r="54" fill="url(#hsSh)"/>
<path d="M-62 10A92 22 0 0 0 122 10" fill="none" stroke="#ffe3bf" stroke-width="5" opacity=".9" transform="rotate(-16 30 10)"/><path d="M-50 10A80 16 0 0 0 110 10" fill="none" stroke="#ff9fc8" stroke-width="1.6" opacity=".7" transform="rotate(-16 30 10)"/>
<g transform="rotate(-16 30 10)"><circle r="7" fill="#ffe7cf">${a?`<animateMotion dur="16s" repeatCount="indefinite" path="${orbit}"/>`:''}</circle></g>
<path d="M-38-6C-20 10-2 4 6-8" fill="none" stroke="#e8ecff" stroke-width="1.2" stroke-dasharray="3 3" opacity=".7"/>
<g class="hsA"><g transform="translate(-70 -14) rotate(-14)">
<rect x="-17" y="-4" width="12" height="24" rx="4" fill="#cfd6ea"/>
<path d="M-10 0C-10-8 10-8 10 0V20C10 26-10 26-10 20Z" fill="#f4f6ff"/><path d="M-8 22-12 34M8 22 12 34" stroke="#f4f6ff" stroke-width="7" stroke-linecap="round"/><path d="M-12 34h-3M12 34h3" stroke="#9aa6c8" stroke-width="7" stroke-linecap="round"/>
<path d="M-9 4C-18 6-22 12-22 18M9 4C18 2 26-2 30-8" stroke="#f4f6ff" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="31" cy="-10" r="4" fill="#ffd36a"/>
<rect x="-5" y="6" width="10" height="7" rx="1.5" fill="#8fa0d8"/><circle cx="-2" cy="9.5" r="1.2" fill="#ff8fc8"/><circle cx="2" cy="9.5" r="1.2" fill="#6fd6ff"/>
<circle cy="-14" r="13" fill="#f4f6ff"/><ellipse cy="-14" rx="9.5" ry="8" fill="url(#hsV)"/><path d="M-6-18C-4-20-1-21 2-20" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".9"/>
</g></g>
<g class="sx" style="animation-delay:-1s"><path d="M78-60C79-54 80-53 86-52 80-51 79-50 78-44 77-50 76-51 70-52 76-53 77-54 78-60Z" fill="#fff4d6"/></g>
<g class="sx" style="animation-delay:-2.4s"><path d="M-92 40C-91.4 44-91 44.4-87 45-91 45.6-91.4 46-92 50-92.6 46-93 45.6-97 45-93 44.4-92.6 44-92 40Z" fill="#cfe0ff"/></g>
</g>`};
EXTRA=`.hsA{animation:hsA 7s ease-in-out infinite alternate}@keyframes hsA{from{transform:translate(0,-4px) rotate(-2deg)}to{transform:translate(4px,6px) rotate(3deg)}}@media(prefers-reduced-motion:reduce){.hsA{animation:none}}`;

const M={
font:'Unbounded:wght@400;500',
css:`[data-w=space] .yb{height:2px;overflow:visible;background:rgba(190,200,255,.2)}
[data-w=space] .yb i{position:relative;background:linear-gradient(90deg,#6fd6ff,#b78cff,#ff8fc8);overflow:visible}
[data-w=space] .yb i::after{content:"";position:absolute;right:-6px;top:-5px;width:12px;height:12px;border-radius:50%;background:#fff0f8;box-shadow:0 0 10px 3px rgba(255,143,200,.5)}
[data-w=space] .card,[data-w=space] .goal{box-shadow:inset 0 1px 0 rgba(190,180,255,.08)}
[data-w=space] .ck.pop .s{animation:mwFlash .55s cubic-bezier(.2,.8,.2,1.2)}[data-w=space] .ck.on .s{filter:drop-shadow(0 0 4px rgba(255,190,230,.7))}
@keyframes mwFlash{0%{transform:scale(.2) rotate(-45deg);opacity:0}60%{transform:scale(1.3) rotate(8deg);opacity:1}100%{transform:none}}
.tw{animation:mwTw 5s ease-in-out infinite}@keyframes mwTw{50%{opacity:.15}}
.sx{transform-box:fill-box;transform-origin:center;animation:mwSx 4s ease-in-out infinite}@keyframes mwSx{50%{transform:scale(.55) rotate(20deg);opacity:.5}}
.ss{animation:mwSs 9s linear infinite}@keyframes mwSs{0%,82%{transform:translate(0,0);opacity:0}84%{opacity:1}92%,100%{transform:translate(-170px,90px);opacity:0}}
@media(prefers-reduced-motion:reduce){.tw,.sx,.ss{animation:none}}`,
scene(W,H,h){const r=h.rng(7),f=h.f,wide=W>560,g=()=>(r()+r()+r()-1.5)/1.5;
const neb=[['n1','#ff4fa3',.78,.2,.5,.34,.42],['n2','#7b5cff',.56,.34,.55,.3,.42],['n3','#2ec5d6',.95,.5,.32,.24,.28],['n4','#3a6dff',.18,.12,.42,.22,.3],['n5','#ffb36b',.7,.3,.16,.1,.3]];
let gd='',nb='';neb.forEach(([id,c,x,y,a,b,o])=>{gd+=`<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset=".45" stop-color="${c}" stop-opacity="${f(o*.45)}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;nb+=`<ellipse cx="${f(W*x)}" cy="${f(H*y)}" rx="${f(W*a)}" ry="${f(H*b+30)}" transform="rotate(-24 ${f(W*x)} ${f(H*y)})" fill="url(#${id})"/>`});
nb+=`<ellipse cx="${f(W*.7)}" cy="${f(H*.3)}" rx="${f(W*.34)}" ry="${f(H*.05+8)}" transform="rotate(-24 ${f(W*.7)} ${f(H*.3)})" fill="url(#dl)"/><circle cx="${f(W*.74)}" cy="${f(H*.24)}" r="${f(Math.min(W,H)*.12)}" fill="url(#nc)"/>`;
const C=['#ffffff','#cfe0ff','#ffe6d0','#e8d8ff'];let st='';const n=Math.min(260,Math.round(W*H/650));
for(let i=0;i<n;i++){const big=r()>.93,rad=big?.9+r()*.6:.25+r()*.5;st+=`<circle cx="${f(r()*W)}" cy="${f(r()*H)}" r="${f(rad)}" fill="${C[i%4]}" opacity="${f(.3+r()*.7)}"${i%9==0?` class="tw" style="animation-delay:-${f(r()*5)}s"`:''}/>`}
// Milky Way: dense dust along a diagonal
const mx0=-W*.05,my0=H*.95,mx1=W*1.05,my1=-H*.05,L=Math.hypot(mx1-mx0,my1-my0),nx=(my0-my1)/L,ny=(mx1-mx0)/L;let mw='';
for(let i=0;i<Math.min(320,W*.8);i++){const t=r(),o=g()*H*.12;mw+=`<circle cx="${f(mx0+(mx1-mx0)*t+nx*o)}" cy="${f(my0+(my1-my0)*t+ny*o)}" r="${f(.2+r()*.45)}" fill="#e6ecff" opacity="${f(.25+r()*.5)}"/>`}
const ang=Math.atan2(my1-my0,mx1-mx0)*57.3;
let sx='';const sp=wide?[[.9,.12],[.42,.17],[.62,.5],[.5,.2],[.96,.72]]:[[.5,.13],[.66,.52],[.94,.58],[.3,.62]];sp.forEach(([x,y],i)=>{const s=3+r()*3;sx+=`<g transform="translate(${f(W*x)} ${f(H*y)})"><circle r="${f(s*1.8)}" fill="url(#sg)"/><path class="sx" style="animation-delay:-${f(i*.7)}s" d="M0-${f(s*2)}Q.5-.5 ${f(s*2)} 0Q.5 .5 0 ${f(s*2)}Q-.5 .5-${f(s*2)} 0Q-.5-.5 0-${f(s*2)}Z" fill="#fff"/></g>`});
const R=wide?H*.9:W*.5,cx=wide?W*.08:-W*.1,cy=wide?H+R*.62:Math.max(H*.7,540)+R;
const pl=`<g><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R+14)}" fill="url(#at)"/><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R)}" fill="url(#pb)"/><g clip-path="url(#pc)" opacity=".5">${[.15,.32,.48,.62].map((k,i)=>`<ellipse cx="${f(cx)}" cy="${f(cy-R+R*2*k)}" rx="${f(R*1.1)}" ry="${f(R*.06+i)}" fill="${i%2?'#9b7bff':'#2a1e66'}" opacity=".5"/>`).join('')}</g><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R)}" fill="url(#ps)"/><path d="M${f(cx+R*Math.cos(-2.1))} ${f(cy+R*Math.sin(-2.1))}A${f(R)} ${f(R)} 0 0 1 ${f(cx+R*Math.cos(-.15))} ${f(cy+R*Math.sin(-.15))}" stroke="#9fe6ff" stroke-width="1.6" fill="none" opacity=".9"/></g>`;
const mp=wide?[W*.66,H*.56]:[Math.min(W*.48,200),44],mr=wide?11:9;
const moon=`<g transform="translate(${f(mp[0])} ${f(mp[1])})"><ellipse rx="${f(mr*2)}" ry="${f(mr*.5)}" transform="rotate(-16)" fill="none" stroke="#ffcfa8" stroke-opacity=".35" stroke-width="1.6"/><circle r="${mr}" fill="url(#mo)"/><path d="M-${f(mr*2)} 0A${f(mr*2)} ${f(mr*.5)} 0 0 0 ${f(mr*2)} 0" transform="rotate(-16)" fill="none" stroke="#ffcfa8" stroke-opacity=".9" stroke-width="1.6"/></g>`;
return `<defs><linearGradient id="sk" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#0d0f33"/><stop offset=".5" stop-color="#110a2b"/><stop offset="1" stop-color="#06060f"/></linearGradient>${gd}
<radialGradient id="nc"><stop offset="0" stop-color="#fff2fb" stop-opacity=".9"/><stop offset=".25" stop-color="#ffb3dc" stop-opacity=".35"/><stop offset="1" stop-color="#ff8fc8" stop-opacity="0"/></radialGradient>
<radialGradient id="dl"><stop offset="0" stop-color="#05040f" stop-opacity=".5"/><stop offset="1" stop-color="#05040f" stop-opacity="0"/></radialGradient><radialGradient id="sg"><stop offset="0" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#bfd4ff" stop-opacity="0"/></radialGradient>
<linearGradient id="mwg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9d4ff" stop-opacity="0"/><stop offset=".5" stop-color="#c9d4ff" stop-opacity=".09"/><stop offset="1" stop-color="#c9d4ff" stop-opacity="0"/></linearGradient>
<radialGradient id="pb" cx=".8" cy=".15" r="1"><stop offset="0" stop-color="#6a5ad6"/><stop offset=".35" stop-color="#2b2470"/><stop offset=".75" stop-color="#0d0a2c"/><stop offset="1" stop-color="#05040f"/></radialGradient>
<radialGradient id="ps" cx=".85" cy=".1" r="1.05"><stop offset=".55" stop-color="#05040f" stop-opacity="0"/><stop offset="1" stop-color="#05040f" stop-opacity=".85"/></radialGradient>
<radialGradient id="at"><stop offset="${f(R/(R+14)-.02)}" stop-color="#5fd0ff" stop-opacity=".55"/><stop offset="1" stop-color="#5fd0ff" stop-opacity="0"/></radialGradient>
<radialGradient id="mo" cx=".3" cy=".3" r=".9"><stop offset="0" stop-color="#ffe7cf"/><stop offset=".5" stop-color="#f08aa0"/><stop offset="1" stop-color="#3a1a4a"/></radialGradient>
<clipPath id="pc"><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R)}"/></clipPath></defs>
<rect width="${W}" height="${H}" fill="url(#sk)"/><g transform="translate(${f(W/2)} ${f(H/2)}) rotate(${f(ang)})"><rect x="${f(-L/2)}" y="${f(-H*.2)}" width="${f(L)}" height="${f(H*.4)}" fill="url(#mwg)"/></g>${nb}${mw}${st}${sx}
<g class="ss"><path d="M${f(W*.8)} ${f(H*.08)}l46-24" stroke="url(#sg)" stroke-width="1.4"/><circle cx="${f(W*.8)}" cy="${f(H*.08)}" r="1.4" fill="#fff"/></g>${moon}${pl}`},
cells:`<symbol id="yc0" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1.6" fill="#8f8fc8" opacity=".55"/></symbol>
<symbol id="yc1" viewBox="0 0 20 20"><path d="M10 4.5C10.6 9 11 9.4 15.5 10 11 10.6 10.6 11 10 15.5 9.4 11 9 10.6 4.5 10 9 9.4 9.4 9 10 4.5Z" fill="#c9b8ff" opacity=".6"/></symbol>
<symbol id="yc2" viewBox="0 0 20 20"><circle cx="10" cy="10" r="6" fill="#b78cff" opacity=".18"/><path d="M10 2.5C10.8 8.6 11.4 9.2 17.5 10 11.4 10.8 10.8 11.4 10 17.5 9.2 11.4 8.6 10.8 2.5 10 8.6 9.2 9.2 8.6 10 2.5Z" fill="#ffd0ec" opacity=".9"/></symbol>
<symbol id="yc3" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#ff8fc8" opacity=".22"/><path d="M10 .8C11 8.4 11.6 9 19.2 10 11.6 11 11 11.6 10 19.2 9 11.6 8.4 11 .8 10 8.4 9 9 8.4 10 .8Z" fill="#fff4fb"/></symbol>
<symbol id="ycf" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1.1" fill="#8f8fc8" opacity=".3"/></symbol>`
};
const s0=M.scene;M.scene=(W,H,h)=>s0(W,H,h)+HERO(W,H,h);M.css+='\n'+EXTRA+'\n'+`[data-w=space]{--emp:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-20 -20 40 40'%3E%3Ccircle r='9'/%3E%3Cellipse rx='18' ry='5' fill='none' stroke='%23000' stroke-width='2.4' transform='rotate(-18)'/%3E%3C/svg%3E")}[data-w=space] .hero{padding-top:204px}@media(min-width:960px){[data-w=space] .hero{padding-top:110px}}`;
M.css+=`
[data-w=space] .card,[data-w=space] .goal,[data-w=space] .note,[data-w=space] .mo,[data-w=space] .sec .bd{background:linear-gradient(160deg,#241c4ccc,#120f2ecc);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);box-shadow:inset 0 0 0 1px #8fd8ff33,inset 0 1px 0 #ffffff22,0 18px 40px -22px #ff8fc855;border-radius:20px}
[data-w=space] .card::after,[data-w=space] .goal::after{content:"";position:absolute;right:14px;top:12px;width:6px;height:6px;border-radius:50%;background:#bff0ff;box-shadow:0 0 10px 3px #6fd6ff88;animation:mwTw 3s ease-in-out infinite;pointer-events:none}
[data-w=space] .card,[data-w=space] .goal{position:relative}
[data-w=space] .qt{background:linear-gradient(120deg,#2a1f5c,#3a1f4f 50%,#1f3a5c);box-shadow:inset 0 0 0 1px #ff9fc855,0 0 30px -10px #ff8fc8}`;
(self.MW=self.MW||{}).space=M})();
