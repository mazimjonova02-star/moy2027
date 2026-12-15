/* Мир «Маленький принц»: ночное небо, золотые звёзды на нитках, крошечная планета, бумажные карточки в золотой рамке.
   Рисунок свой, только SVG-код. Персонажи нарисованы заново, не по кадрам фильма и не по иллюстрациям книги. */
(self.MW=self.MW||{}).prince={
font:'Marck+Script',
css:`[data-w=prince]{--soft:#223463;--softink:#f8ecd0;--ib:#f8ecd0;--mb:#c9c3d6;--inbg:#fffaf0;--shbg:#f7ecd3;--fn:"Marck Script",cursive;--fns:1.12}
[data-w=prince] body{background:#152241 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='300'%3E%3Cg fill='%23f6c453'%3E%3Ccircle cx='20' cy='30' r='1'/%3E%3Ccircle cx='140' cy='70' r='.8' opacity='.6'/%3E%3Ccircle cx='230' cy='20' r='1.2' opacity='.8'/%3E%3Ccircle cx='90' cy='160' r='.9' opacity='.5'/%3E%3Ccircle cx='200' cy='210' r='1' opacity='.7'/%3E%3Ccircle cx='40' cy='250' r='.8' opacity='.6'/%3E%3Cpath d='M170 130l1.6 3.6 3.9.3-3 2.5.9 3.8-3.4-2-3.4 2 .9-3.8-3-2.5 3.9-.3z' opacity='.55'/%3E%3Cpath d='M60 95l1 2.3 2.5.2-1.9 1.6.6 2.4-2.2-1.3-2.2 1.3.6-2.4-1.9-1.6 2.5-.2z' opacity='.4'/%3E%3C/g%3E%3C/svg%3E")}
[data-w=prince] .hero{padding-top:104px}@media(min-width:960px){[data-w=prince] .hero{padding-top:120px}}
[data-w=prince] .card,[data-w=prince] .goal,[data-w=prince] .qt,[data-w=prince] .bed,[data-w=prince] .sp,[data-w=prince] .tree,[data-w=prince] .mo{position:relative;background:#f7ecd3 var(--grain);box-shadow:inset 0 0 0 5px #f7ecd3,inset 0 0 0 6.5px #d8ae5c,inset 0 0 0 8px #f7ecd3,inset 0 0 0 8.8px #e7c98c,0 14px 30px -16px #000a}
[data-w=prince] .card,[data-w=prince] .goal{padding:22px 20px}
[data-w=prince] .card::after,[data-w=prince] .goal::after,[data-w=prince] .qt::after{content:"";position:absolute;right:-8px;top:-10px;width:30px;height:30px;pointer-events:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-16 -16 32 32'%3E%3Cpath d='M0-14 4.1-5.6 13.3-4.3 6.6 2.1 8.2 11.3 0 7 -8.2 11.3-6.6 2.1-13.3-4.3-4.1-5.6Z' fill='%23f2b84b' stroke='%23c98a22' stroke-width='1'/%3E%3Cpath d='M0-9.6 2.8-3.8 9-2.9 4.5 1.4 5.6 7.7 0 4.8-5.6 7.7-4.5 1.4-9-2.9-2.8-3.8Z' fill='none' stroke='%23fff3c4' stroke-width='1' stroke-dasharray='1.6 1.6'/%3E%3C/svg%3E") no-repeat}
[data-w=prince] .grid>:nth-child(2n)::after{right:auto;left:-8px;transform:rotate(-18deg) scale(.8)}
[data-w=prince] .note{box-shadow:inset 0 0 0 1px #f6c45355}
[data-w=prince] .yb{background:#ffffff22}[data-w=prince] .yb i{background:linear-gradient(90deg,#f6c453,#f39a4a)}
[data-w=prince] .day,[data-w=prince] .chip,[data-w=prince] .kpi,[data-w=prince] .lang{background:#ffffff14}
[data-w=prince] .day.on,[data-w=prince] .chip.on{background:#f6c453;color:#2a1d05}
[data-w=prince] .qt blockquote{color:#2b2b45}
[data-w=prince] .dcf{background:#f2b84b;color:#3a2606}
[data-w=prince] .dcb{border-style:dashed;opacity:.55;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-30 -30 60 60'%3E%3Cpath d='M0-26 7.6-10.4 24.7-8 12.3 4 15.3 21 0 13 -15.3 21-12.3 4-24.7-8-7.6-10.4Z' fill='%23fbd77a' stroke='%23a8701a' stroke-width='1.2' stroke-dasharray='2.4 2'/%3E%3C/svg%3E") center 34%/88px no-repeat}
[data-w=prince] .rd .rf{stroke:#f6c45366}[data-w=prince] .rd .rp{stroke:#f6c453}
[data-w=prince] .pin{background:#f7ecd3}[data-w=prince] .st.cur .pin{background:#f6c453;color:#2a1d05}[data-w=prince] .st.past .pin{background:#e39a4b;color:#fff}
[data-w=prince] .pin em{background:#f8ecd0;color:#152241}
[data-w=prince] .gp i.on{background:#f6c453}
[data-w=prince] .ck.pop .s{animation:mwStar .65s cubic-bezier(.2,.8,.2,1.3)}
[data-w=prince] .ck.on .e{opacity:0}[data-w=prince] .ck.pop .e{animation:mwSpk .7s ease-out}
@keyframes mwStar{0%{transform:scale(.1) rotate(-150deg)}70%{transform:scale(1.18) rotate(8deg)}100%{transform:none}}
@keyframes mwSpk{0%{opacity:1;transform:scale(.5)}100%{opacity:0;transform:scale(1.5)}}
[data-w=prince] .ck .e{transform-box:view-box;transform-origin:14px 14px}
.pt{animation:mwTw 4s ease-in-out infinite}@keyframes mwTw{50%{opacity:.2}}
.phs{transform-box:view-box;animation:mwSw 5s ease-in-out infinite alternate}@keyframes mwSw{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}
.psc{transform-box:fill-box;transform-origin:0 50%;animation:mwSc 3.2s ease-in-out infinite}@keyframes mwSc{50%{transform:rotate(-9deg) scaleX(1.08)}}
.pss{animation:mwSs 11s linear infinite}@keyframes mwSs{0%,86%{transform:translate(0,0);opacity:0}88%{opacity:1}96%,100%{transform:translate(-150px,70px);opacity:0}}
@media(prefers-reduced-motion:reduce){.pt,.phs,.psc,.pss{animation:none}}`,
scene(W,H,h){const r=h.rng(27),f=h.f,wide=W>560,tall=!wide&&!!h.rit;
const st5=(R,k)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?R*k:R;d+=(i?'L':'M')+f(Math.cos(a)*q)+' '+f(Math.sin(a)*q)}return d+'Z'};
const gold=(x,y,R,rot,o)=>`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})" opacity="${o||1}"><path d="${st5(R,.45)}" fill="url(#pgS)" stroke="#b97a1e" stroke-width="${f(R*.05)}" stroke-linejoin="round"/><path d="${st5(R*.72,.45)}" fill="none" stroke="#fff1bf" stroke-width="${f(Math.max(.8,R*.045))}" stroke-dasharray="${f(R*.12)} ${f(R*.1)}" opacity=".9"/><circle cx="${f(-R*.25)}" cy="${f(-R*.3)}" r="${f(R*.12)}" fill="#fff8dc" opacity=".7"/></g>`;
let dots='';for(let i=0;i<70;i++){const x=r()*W,y=r()*H*.95,rr=r()<.12?1.4:.5+r()*.7;dots+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr)}" fill="${r()<.3?'#f6c453':'#e9ecff'}" opacity="${f(.35+r()*.6)}"${i%5==0?` class="pt" style="animation-delay:-${f(r()*4)}s"`:''}/>`}
let tiny='';for(let i=0;i<9;i++)tiny+=`<path d="${st5(2.4+r()*2.2,.42)}" transform="translate(${f(r()*W)} ${f(12+r()*H*.7)}) rotate(${f(r()*60)})" fill="#f6c453" opacity="${f(.55+r()*.4)}" class="pt" style="animation-delay:-${f(r()*4)}s"/>`;
/* hanging stars on threads, swing from the top edge */
const hs=(x,L,R,dl)=>`<g class="phs" style="transform-origin:${f(x)}px 0;animation-delay:-${dl}s"><path d="M${f(x)} -2V${f(L-R*.9)}" stroke="#e8c77d" stroke-width="1" opacity=".8"/>${gold(x,L,R,r()*24-12)}</g>`;
const hang=wide?hs(W*.3,58,17,1)+hs(W*.4,30,11,3)+hs(W*.5,80,14,2)+hs(W*.6,44,10,4):hs(W*.37,34,10,3)+hs(W*.5,84,15,1)+hs(W*.07,118,9,2);
/* moon */
const mx=wide?W*.7:W*.2,my=wide?40:92,mR=wide?20:13;
const moon=`<circle cx="${f(mx)}" cy="${f(my)}" r="${mR*2.6}" fill="url(#pgM)"/><path d="M${f(mx-mR*.3)} ${f(my-mR)}A${mR} ${mR} 0 1 0 ${f(mx+mR*.95)} ${f(my+mR*.25)} ${mR*.82} ${mR*.82} 0 0 1 ${f(mx-mR*.3)} ${f(my-mR)}Z" fill="#fbe3a4"/>`;
/* the planet with the boy */
const pr=wide?26:tall?46:30,px=wide?W*.64:tall?W*.6:W*.76,py=wide?80:tall?H*.5:124;
const sp=(a,g,k)=>{const tt=a*Math.PI/180;return `<g transform="translate(${f(px+Math.sin(tt)*pr*.98)} ${f(py-Math.cos(tt)*pr*.98)}) rotate(${a}) scale(${f(k*pr/30)})">${g}</g>`};
const boy=`<path d="M-2.6 0V-9M2.6 0V-9" stroke="#2f4a5c" stroke-width="2.3" stroke-linecap="round"/><path d="M-7.2-8.4-4.6-22H4.6L7.2-8.4Q0-6.4-7.2-8.4Z" fill="#4f9a7d"/><path d="M-4.6-22-6.8-12.6M4.6-22 6.6-13" stroke="#3d8169" stroke-width="2" stroke-linecap="round"/><path d="M-1.2-17.6H1.2" stroke="#f6c453" stroke-width="1.4"/>
<path class="psc" d="M-1-22.6C6-25 11-20.6 22-26 18-20 11-18 1.6-19.4Z" fill="#f2b84b"/><path d="M8-22.6C13-23 17-24 22-26" stroke="#d48f1f" stroke-width=".7" fill="none"/><circle cy="-27.6" r="5.4" fill="#f9e2cb"/><path d="M-5.8-28.2-5-33.8-2.6-30.8-1.4-35.6.6-31.2 2.8-34.8 3.6-30.6 6.1-32.6 5.6-27.6C2-30.2-2-30.2-5.8-28.2Z" fill="#f2c048"/><circle cx="1.8" cy="-27" r=".75" fill="#2f4a5c"/><circle cx="3.8" cy="-25.6" r="1.1" fill="#f2a08e" opacity=".7"/>`;
const rose=`<path d="M0 0V-9" stroke="#4f8a4a" stroke-width="1.3"/><path d="M0-4C-3-4-4-6-4-7-1-7 0-5 0-4Z" fill="#6aa35c"/><path d="M-3-9.5C-3-13 3-13 3-9.5 2-8-2-8-3-9.5Z" fill="#e0483f"/><path d="M-1.6-12.6 0-14 1.6-12.6 0-10.4Z" fill="#b5302f"/><path d="M-6.2 0V-10A6.2 6.2 0 0 1 6.2-10V0" fill="#dff1ff" fill-opacity=".18" stroke="#bcd8ea" stroke-width=".9"/><path d="M-3.8-12.2A4 4 0 0 1-1.2-15" stroke="#fff" stroke-width="1.1" stroke-linecap="round" fill="none"/>`;
const volc=`<path d="M-7 1.5C-5 .5-4-4-2.8-6.2Q0-7.2 2.8-6.2C4-4 5 .5 7 1.5Z" fill="#8f5d4a"/><ellipse cy="-6.2" rx="2.8" ry=".9" fill="#4e3029"/><circle cx="1" cy="-8.8" r="1.6" fill="#ffb070" opacity=".6"/>`;
const fox=`<g transform="scale(1.1)"><path d="M3.5-1.5C13-1 15-9 10.6-13 11-7 8.6-3.8 3-4.6Z" fill="#e2783a"/><path d="M10.6-13C13-11 13.6-8.6 13.2-6.6 12-8.6 11-10 10.6-13Z" fill="#fff6ea"/><path d="M-5 0C-7-5-5-12 0-13 5-12 7-5 5 0Z" fill="#e2783a"/><path d="M-2.2-9.6C-2.6-4.6 2.6-4.6 2.2-9.6 1.2-8.2-1.2-8.2-2.2-9.6Z" fill="#fff6ea"/><path d="M-5.2-13.6-6-21.6-2.4-17.4H2.4L6-21.6 5.2-13.6C4.4-10.6 1.2-9.2 0-9.2-1.2-9.2-4.4-10.6-5.2-13.6Z" fill="#ea8642"/><path d="M-4.8-20-3.2-17.6M4.8-20 3.2-17.6" stroke="#5e3324" stroke-width="1.1"/><circle cx="-2" cy="-14" r=".8" fill="#2b1e1a"/><circle cx="2" cy="-14" r=".8" fill="#2b1e1a"/><circle cy="-11" r=".9" fill="#2b1e1a"/></g>`;
const planet=`<circle cx="${f(px)}" cy="${f(py)}" r="${f(pr*2.4)}" fill="url(#pgG)"/><circle cx="${f(px)}" cy="${f(py)}" r="${pr}" fill="url(#pgP)"/>
<ellipse cx="${f(px-pr*.3)}" cy="${f(py+pr*.35)}" rx="${f(pr*.2)}" ry="${f(pr*.12)}" fill="#8f5a44" opacity=".5"/><ellipse cx="${f(px+pr*.38)}" cy="${f(py+pr*.05)}" rx="${f(pr*.12)}" ry="${f(pr*.08)}" fill="#8f5a44" opacity=".45"/><ellipse cx="${f(px-pr*.05)}" cy="${f(py+pr*.7)}" rx="${f(pr*.14)}" ry="${f(pr*.07)}" fill="#8f5a44" opacity=".4"/>
<path d="M${f(px-pr)} ${f(py)}A${pr} ${pr} 0 0 1 ${f(px+pr)} ${f(py)}" fill="none" stroke="#ffe2a8" stroke-width="1.6" opacity=".45"/>
${sp(-60,volc,1)}${sp(52,rose,1.1)}${sp(-8,boy,1)}${sp(-30,fox,.8)}`;
/* constellation thread across the sky */
const cx0=wide?W*.08:W*.3,cy0=wide?54:tall?H*.3:130;
const con=[[0,0],[34,-14],[66,-6],[92,-24],[120,-12]].map(([x,y])=>[cx0+x*(wide?1.3:.9),cy0+y]);
const cl=`<path d="M${con.map(p=>p.map(f).join(' ')).join('L')}" stroke="#f6c453" stroke-width=".8" stroke-dasharray="2 3" fill="none" opacity=".45"/>`+con.map(([x,y])=>`<circle cx="${f(x)}" cy="${f(y)}" r="1.8" fill="#fbe3a4"/>`).join('');
const shoot=`<g class="pss"><path d="M${f(W*.9)} 20l-40 18" stroke="url(#pgT)" stroke-width="1.6" stroke-linecap="round"/></g>`;
let extra='';if(tall){extra=gold(W*.2,H*.72,22,-12,.9)+gold(W*.82,H*.8,14,18,.8)+gold(W*.4,H*.86,10,6,.7)}
return `<defs><linearGradient id="pgK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1733"/><stop offset=".55" stop-color="#18295a"/><stop offset="1" stop-color="#22366b"/></linearGradient>
<radialGradient id="pgS" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fde7a0"/><stop offset=".6" stop-color="#f4bb47"/><stop offset="1" stop-color="#e09a2a"/></radialGradient>
<radialGradient id="pgM"><stop offset="0" stop-color="#fbe3a4" stop-opacity=".35"/><stop offset="1" stop-color="#fbe3a4" stop-opacity="0"/></radialGradient>
<radialGradient id="pgG"><stop offset=".4" stop-color="#ffcf7a" stop-opacity=".28"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>
<radialGradient id="pgP" cx=".35" cy=".28" r=".85"><stop offset="0" stop-color="#f6d3a2"/><stop offset=".6" stop-color="#d79a6e"/><stop offset="1" stop-color="#9c6650"/></radialGradient>
<linearGradient id="pgT" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6d8"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></linearGradient>
<radialGradient id="pgW" cx=".3" cy=".2" r=".9"><stop offset="0" stop-color="#3a4f92" stop-opacity=".55"/><stop offset="1" stop-color="#3a4f92" stop-opacity="0"/></radialGradient></defs>
<rect width="${W}" height="${H}" fill="url(#pgK)"/><ellipse cx="${f(W*.3)}" cy="${f(H*.3)}" rx="${f(W*.7)}" ry="${f(H*.35)}" fill="url(#pgW)"/>
${dots}${tiny}${cl}${moon}${shoot}${hang}${extra}${planet}`},
cells:`<symbol id="yc0" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1.6" fill="#b9a487" opacity=".55"/></symbol>
<symbol id="yc1" viewBox="0 0 20 20"><path d="M10 5.6 11.1 8.6 14.2 8.7 11.7 10.6 12.6 13.6 10 11.8 7.4 13.6 8.3 10.6 5.8 8.7 8.9 8.6Z" fill="#e9a93b" opacity=".5"/></symbol>
<symbol id="yc2" viewBox="0 0 20 20"><path d="M10 2 11.9 7.4 17.6 7.5 13 11 14.7 16.5 10 13.2 5.3 16.5 7 11 2.4 7.5 8.1 7.4Z" fill="#e9a93b"/></symbol>
<symbol id="yc3" viewBox="0 0 20 20"><path d="M10 1 12.2 7.1 18.6 7.2 13.5 11.1 15.4 17.4 10 13.7 4.6 17.4 6.5 11.1 1.4 7.2 7.8 7.1Z" fill="#f2b84b" stroke="#b97a1e" stroke-width=".6"/><path d="M10 4.6 11.3 8.3 15.2 8.4 12.1 10.7 13.2 14.5 10 12.3 6.8 14.5 7.9 10.7 4.8 8.4 8.7 8.3Z" fill="none" stroke="#fff1bf" stroke-width=".6" stroke-dasharray=".9 .9"/></symbol>
<symbol id="ycf" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1.1" fill="#b9a487" opacity=".35"/></symbol>`
};
