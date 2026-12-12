/* Мир «Маленький принц»: акварельный закат, крошечная планета, роза, лис. Рисунок свой, только SVG-код. */
(self.MW=self.MW||{}).prince={
font:'Marck+Script',
css:`[data-w=prince] .hero{padding-top:92px}
[data-w=prince] .yb{background:#ead9bc}[data-w=prince] .yb i{background:linear-gradient(90deg,#f0b84a,#e07a52)}
[data-w=prince] .ck.pop .s{animation:mwStar .65s cubic-bezier(.2,.8,.2,1.3)}
[data-w=prince] .ck.on .e{opacity:0}[data-w=prince] .ck.pop .e{animation:mwSpk .7s ease-out}
@keyframes mwStar{0%{transform:scale(.1) rotate(-150deg)}70%{transform:scale(1.18) rotate(8deg)}100%{transform:none}}
@keyframes mwSpk{0%{opacity:1;transform:scale(.5)}100%{opacity:0;transform:scale(1.5)}}
[data-w=prince] .ck .e{transform-box:view-box;transform-origin:14px 14px}
.pt{animation:mwTw 4s ease-in-out infinite}@keyframes mwTw{50%{opacity:.15}}
.psc{transform-box:fill-box;transform-origin:0 50%;animation:mwSc 3.2s ease-in-out infinite}@keyframes mwSc{50%{transform:rotate(-9deg) scaleX(1.08)}}
.pbd{animation:mwBd 14s linear infinite}@keyframes mwBd{to{transform:translateX(-60px)}}
@media(prefers-reduced-motion:reduce){.pt,.psc,.pbd{animation:none}}`,
scene(W,H,h){const r=h.rng(27),f=h.f,wide=W>560;
const blob=(cx,cy,rx,ry,c,o)=>{const n=9,p=[];for(let i=0;i<n;i++){const a=i/n*6.283,k=.78+r()*.4;p.push([cx+Math.cos(a)*rx*k,cy+Math.sin(a)*ry*k])}
let d='';for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];d+=(i?'':'M'+f(m[0])+' '+f(m[1]))+'Q'+f(b[0])+' '+f(b[1])+' '+f((b[0]+p[(i+2)%n][0])/2)+' '+f((b[1]+p[(i+2)%n][1])/2)}
return `<path d="${d}Z" fill="url(#${c})" opacity="${o}"/>`};
const star=(x,y,s,o,tw)=>`<path d="M0-5 1.2-1.6 4.8-1.5 1.9.6 2.9 4 0 2 -2.9 4-1.9.6-4.8-1.5-1.2-1.6Z" transform="translate(${f(x)} ${f(y)}) scale(${f(s)})" fill="#e9a93b" opacity="${f(o)}"${tw?` class="pt" style="animation-delay:-${f(r()*4)}s"`:''}/>`;
const WC=['#f4b393','#a9c6dc','#fbd3a0','#ee a596'.replace(' ',''),'#f6c48e'];let wash='',wg='';WC.forEach((c,i)=>wg+=`<radialGradient id="pw${i}"><stop offset="0" stop-color="${c}"/><stop offset=".55" stop-color="${c}" stop-opacity=".75"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`);
[[.12,.1,.55,.16,0,.55],[.82,.06,.5,.14,1,.6],[.55,.3,.65,.14,2,.55],[.18,.52,.55,.12,3,.4],[.86,.48,.45,.12,4,.5],[.45,.02,.35,.1,1,.35]].forEach(([x,y,a,b,c,o])=>wash+=blob(W*x,H*y,W*a,H*b+24,'pw'+c,o));
let st='';for(let i=0;i<22;i++)st+=star(r()*W,8+r()*H*.6,.35+r()*.45,.35+r()*.5,i%3==0);
const tall=!wide&&H>W*1.4,pr=wide?26:31,px=wide?W*.58:Math.max(96,W*.3),py=wide?110:tall?H-120:114;
const sp=(a,g)=>{const t=a*Math.PI/180;return `<g transform="translate(${f(px+Math.sin(t)*pr)} ${f(py-Math.cos(t)*pr)}) rotate(${a})">${g}</g>`};
const prince=`<path d="M-2.6 0V-9M2.6 0V-9" stroke="#3b5566" stroke-width="2.2" stroke-linecap="round"/><path d="M-7 -8.5 -4.4 -22H4.4L7 -8.5Q0 -6.6-7 -8.5Z" fill="#4f9a86"/><path d="M-4.4 -22 -6.4 -13M4.4 -22 6.2 -13.5" stroke="#3f8572" stroke-width="2" stroke-linecap="round"/>
<path class="psc" d="M-1 -22.6C5 -24.6 10 -21 19 -25.4 15.6 -20.6 9.6 -18.8 1.6 -19.6Z" fill="#f2b33d"/><circle cy="-27.4" r="5.3" fill="#f8e0c9"/><path d="M-5.6-28.2-4.7-33.6-2.6-30.6-1.4-35.4.5-31 2.6-34.6 3.4-30.4 5.9-32.4 5.5-27.6C2-30-2-30-5.6-28.2Z" fill="#f1bd45"/><circle cx="1.6" cy="-27" r=".7" fill="#3b5566"/><circle cx="3.6" cy="-25.6" r="1.1" fill="#f2a08e" opacity=".7"/>`;
const rose=`<path d="M0 0V-9" stroke="#4f8a4a" stroke-width="1.3"/><path d="M0-4C-3-4-4-6-4-7-1-7 0-5 0-4Z" fill="#6aa35c"/><path d="M-3-9.5C-3-13 3-13 3-9.5 2-8 -2-8-3-9.5Z" fill="#d9463f"/><path d="M-1.6-12.6 0-14 1.6-12.6 0-10.4Z" fill="#b5302f"/>
<path d="M-6.2 0V-10A6.2 6.2 0 0 1 6.2-10V0" fill="#fff" fill-opacity=".28" stroke="#8fb3c4" stroke-width=".9"/><path d="M-3.8-12.2A4 4 0 0 1-1.2-15" stroke="#fff" stroke-width="1.2" stroke-linecap="round" fill="none"/><circle cy="-16.8" r="1.2" fill="#8fb3c4"/>`;
const volc=`<path d="M-7 1.5C-5 .5-4-4-2.8-6.2Q0-7.2 2.8-6.2C4-4 5 .5 7 1.5Z" fill="#a56f55"/><ellipse cy="-6.2" rx="2.8" ry=".9" fill="#5e3d33"/><circle cx="1" cy="-8.6" r="1.8" fill="#d8cfc6" opacity=".7"/><circle cx="3" cy="-11.4" r="1.3" fill="#d8cfc6" opacity=".5"/>`;
const bao=`<path d="M-1.4 1.5 -.8-6H.8L1.4 1.5Z" fill="#8a6446"/><path d="M-.6-5-3.4-8M.6-5.4 3.2-9" stroke="#8a6446" stroke-width="1.1" stroke-linecap="round"/><circle cx="-4" cy="-9" r="2.6" fill="#5f9152"/><circle cx="3.6" cy="-10" r="2.9" fill="#6fa25c"/><circle cy="-10.6" r="2.4" fill="#57894a"/>`;
const fx=wide?W*.8:W-58,fy=wide?156:tall?H-40:150;
const fox=`<path d="M3.5-1.5C13-1 15-9 10.6-13 11-7 8.6-3.8 3-4.6Z" fill="#e2783a"/><path d="M10.6-13C13-11 13.6-8.6 13.2-6.6 12-8.6 11-10 10.6-13Z" fill="#fff6ea"/><path d="M-5 0C-7-5-5-12 0-13 5-12 7-5 5 0Z" fill="#e2783a"/>
<path d="M-2.2-9.6C-2.6-4.6 2.6-4.6 2.2-9.6 1.2-8.2-1.2-8.2-2.2-9.6Z" fill="#fff6ea"/><path d="M-5.2-13.6-6-21.6-2.4-17.4H2.4L6-21.6 5.2-13.6C4.4-10.6 1.2-9.2 0-9.2-1.2-9.2-4.4-10.6-5.2-13.6Z" fill="#e8823f"/><path d="M-4.8-20-3.2-17.6M4.8-20 3.2-17.6" stroke="#5e3324" stroke-width="1.2"/><circle cx="-2" cy="-14" r=".8" fill="#3b2a26"/><circle cx="2" cy="-14" r=".8" fill="#3b2a26"/><circle cy="-11" r=".9" fill="#3b2a26"/>`;
const snake=`<path d="M-30 1C-26-3-22 4-18 0S-11-3-8 0" stroke="#8f8a3e" stroke-width="1.5" fill="none" stroke-linecap="round"/><ellipse cx="-7" cy="-.2" rx="2" ry="1.3" fill="#8f8a3e"/>`;
let birds='';for(let i=0;i<4;i++){const bx=(wide?W*.62:W*.56)+i*9+r()*6,by=(wide?80:74)+r()*14-i*3;birds+=`<path d="M${f(bx-3.4)} ${f(by)}Q${f(bx-1.6)} ${f(by-2.4)} ${f(bx)} ${f(by)}Q${f(bx+1.6)} ${f(by-2.4)} ${f(bx+3.4)} ${f(by)}" stroke="#55627a" stroke-width="1" fill="none" stroke-linecap="round"/>`}
return `<defs>${wg}<linearGradient id="ps" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c3d9e2"/><stop offset=".45" stop-color="#f4e1c6"/><stop offset=".8" stop-color="#f6d0ae"/><stop offset="1" stop-color="#f6eedf"/></linearGradient><radialGradient id="pg"><stop offset="0" stop-color="#ffe0a8" stop-opacity=".95"/><stop offset=".5" stop-color="#ffd59a" stop-opacity=".35"/><stop offset="1" stop-color="#ffd59a" stop-opacity="0"/></radialGradient><radialGradient id="pp" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#f7d6a8"/><stop offset=".7" stop-color="#e5a878"/><stop offset="1" stop-color="#c98866"/></radialGradient></defs>
<rect width="${W}" height="${H}" fill="url(#ps)"/>${wash}${st}
<path d="M-10 ${f(H*.9)}Q${f(W*.3)} ${f(H*.8)} ${f(W*.6)} ${f(H*.88)}T${W+10} ${f(H*.86)}V${H}H-10Z" fill="#f0cf9e" opacity=".8"/><path d="M-10 ${f(H*.95)}Q${f(W*.45)} ${f(H*.86)} ${W+10} ${f(H*.94)}V${H}H-10Z" fill="#ebc08c" opacity=".7"/>
<g class="pbd">${birds}</g>
<circle cx="${f(px)}" cy="${f(py)}" r="${pr*2.7}" fill="url(#pg)"/><circle cx="${f(px+pr*.92)}" cy="${f(py+pr*.12)}" r="${f(pr*.34)}" fill="#f0875a"/>
<circle cx="${f(px)}" cy="${f(py)}" r="${pr}" fill="url(#pp)"/><path d="M${f(px-pr)} ${f(py)}A${pr} ${pr} 0 0 0 ${f(px+pr)} ${f(py)}" fill="none" stroke="#b97a5c" stroke-width="2" opacity=".35"/>
<ellipse cx="${f(px-pr*.3)}" cy="${f(py+pr*.35)}" rx="${f(pr*.18)}" ry="${f(pr*.11)}" fill="#c98a66" opacity=".55"/><ellipse cx="${f(px+pr*.35)}" cy="${f(py+pr*.55)}" rx="${f(pr*.12)}" ry="${f(pr*.07)}" fill="#c98a66" opacity=".5"/>
${sp(-70,bao)}${sp(-38,volc)}${sp(46,rose)}${sp(-6,prince)}
<g transform="translate(${f(fx)} ${f(fy)})"><path d="M-34 6C-20-6 22-6 40 6Z" fill="#efc893"/>${snake}<g transform="translate(4 -2)">${fox}</g></g>`},
cells:`<symbol id="yc0" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1.6" fill="#b9a487" opacity=".55"/></symbol>
<symbol id="yc1" viewBox="0 0 20 20"><path d="M10 5.6 11.1 8.6 14.2 8.7 11.7 10.6 12.6 13.6 10 11.8 7.4 13.6 8.3 10.6 5.8 8.7 8.9 8.6Z" fill="#e9a93b" opacity=".5"/></symbol>
<symbol id="yc2" viewBox="0 0 20 20"><path d="M10 2 11.9 7.4 17.6 7.5 13 11 14.7 16.5 10 13.2 5.3 16.5 7 11 2.4 7.5 8.1 7.4Z" fill="#e9a93b"/></symbol>
<symbol id="yc3" viewBox="0 0 20 20"><path d="M10 19V11" stroke="#4f8a4a" stroke-width="1.4"/><path d="M10 15C6.6 15 5.6 13 5.6 12 8.6 12 10 13.6 10 15Z" fill="#6aa35c"/><path d="M4.6 6.6C4.6 1.6 15.4 1.6 15.4 6.6 14 10.6 6 10.6 4.6 6.6Z" fill="#d9463f"/><path d="M7.4 4 10 1.8 12.6 4 10 7.6Z" fill="#b5302f"/></symbol>
<symbol id="ycf" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1.1" fill="#b9a487" opacity=".35"/></symbol>`
};
