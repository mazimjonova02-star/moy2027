/* Мир «Орбита»: глубокий космос, туманность, Млечный Путь, планета на горизонте. Грузится только если выбран. */
(self.MW=self.MW||{}).space={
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
let sx='';const sp=wide?[[.9,.12],[.3,.06],[.62,.5],[.5,.2],[.96,.72]]:[[.5,.035],[.66,.52],[.94,.58],[.3,.62]];sp.forEach(([x,y],i)=>{const s=3+r()*3;sx+=`<g transform="translate(${f(W*x)} ${f(H*y)})"><circle r="${f(s*1.8)}" fill="url(#sg)"/><path class="sx" style="animation-delay:-${f(i*.7)}s" d="M0-${f(s*2)}Q.5-.5 ${f(s*2)} 0Q.5 .5 0 ${f(s*2)}Q-.5 .5-${f(s*2)} 0Q-.5-.5 0-${f(s*2)}Z" fill="#fff"/></g>`});
const R=wide?H*.9:W*.5,cx=wide?W*.08:-W*.1,cy=wide?H+R*.62:H*.53+R;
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
