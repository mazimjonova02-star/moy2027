/* Мир «Цветение»: яркий сад, цветы вокруг всего. Только SVG-код. */
(self.MW=self.MW||{}).bloom={
font:'Yeseva+One',
css:`[data-w=bloom] .hero{padding-top:84px}
[data-w=bloom] .yb{background:#ffd3e4}[data-w=bloom] .yb i{background:linear-gradient(90deg,#ffb000,#ff3d8b,#8b3dff)}
[data-w=bloom] .card,[data-w=bloom] .goal{position:relative;box-shadow:0 1px 0 #ffd3e4,0 10px 30px -18px #d4157f}
[data-w=bloom] .card::before,[data-w=bloom] .goal::before{content:"";position:absolute;left:-10px;top:-12px;width:34px;height:34px;pointer-events:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 34 34'%3E%3Cpath d='M17 22C9 30 3 26 4 20 8 20 13 20 17 22Z' fill='%2331b85a'/%3E%3Cg fill='%23ff3d8b'%3E%3Ccircle cx='17' cy='8' r='6'/%3E%3Ccircle cx='26' cy='14' r='6'/%3E%3Ccircle cx='23' cy='24' r='6'/%3E%3Ccircle cx='11' cy='24' r='6'/%3E%3Ccircle cx='8' cy='14' r='6'/%3E%3C/g%3E%3Ccircle cx='17' cy='17' r='4.6' fill='%23ffd23f'/%3E%3C/svg%3E") no-repeat}
[data-w=bloom] .card:nth-child(3n+2)::before,[data-w=bloom] .goal:nth-child(3n+2)::before{filter:hue-rotate(-75deg) saturate(1.2)}
[data-w=bloom] .card:nth-child(3n)::before,[data-w=bloom] .goal:nth-child(3n)::before{filter:hue-rotate(60deg)}
[data-w=bloom] .ck.pop .s{animation:mwBl .6s cubic-bezier(.2,.8,.2,1.3)}[data-w=bloom] .ck.pop .e{animation:mwBc .6s ease-out}
@keyframes mwBl{0%{transform:scale(.1) rotate(-120deg)}70%{transform:scale(1.15) rotate(10deg)}100%{transform:none}}@keyframes mwBc{0%,40%{opacity:0}}
.bf{transform-box:fill-box;transform-origin:center;animation:mwWg .5s ease-in-out infinite alternate}@keyframes mwWg{to{transform:scaleX(.25)}}
.bfl{animation:mwFly 11s ease-in-out infinite}@keyframes mwFly{25%{transform:translate(18px,-10px)}50%{transform:translate(34px,4px)}75%{transform:translate(14px,12px)}}
.bpt{animation:mwPt 9s linear infinite}@keyframes mwPt{0%{transform:translate(0,-20px) rotate(0);opacity:0}15%{opacity:.9}100%{transform:translate(-30px,220px) rotate(260deg);opacity:0}}
.bsw{transform-box:fill-box;transform-origin:50% 100%;animation:mwSw 4s ease-in-out infinite alternate}@keyframes mwSw{to{transform:rotate(4deg)}}
@media(prefers-reduced-motion:reduce){.bf,.bfl,.bpt,.bsw{animation:none}}`,
scene(W,H,h){const r=h.rng(5),f=h.f,wide=W>560,z=wide?.72:1,P=['#ff3d8b','#ff7a00','#8b3dff','#ff2d55','#ffb000','#e8198b','#14b8c9'];
const pc=()=>P[Math.floor(r()*P.length)];
const ring=(n,R,fn)=>{let s='';for(let i=0;i<n;i++){const a=i/n*360;s+=fn(a,R)}return s};
const daisy=s=>ring(12,0,a=>`<ellipse cx="0" cy="${f(-s*.55)}" rx="${f(s*.16)}" ry="${f(s*.42)}" transform="rotate(${f(a)})" fill="#fff"/>`)+`<circle r="${f(s*.26)}" fill="#ffc21a"/>`;
const five=(s,c)=>ring(5,0,a=>`<circle cy="${f(-s*.46)}" r="${f(s*.36)}" transform="rotate(${f(a)})" fill="${c}"/>`)+`<circle r="${f(s*.22)}" fill="#ffe14d"/><circle r="${f(s*.1)}" fill="#ff7a00"/>`;
const sun=s=>ring(16,0,a=>`<path d="M0 ${f(-s*.95)}L${f(s*.15)} ${f(-s*.4)}H${f(-s*.15)}Z" transform="rotate(${f(a)})" fill="#ffb000"/>`)+`<circle r="${f(s*.42)}" fill="#7a3b12"/><circle r="${f(s*.28)}" fill="#a65a1e"/>`;
const tulip=(s,c)=>`<path d="M${f(-s*.5)} ${f(-s*.6)}Q${f(-s*.55)} ${f(s*.35)} 0 ${f(s*.35)}Q${f(s*.55)} ${f(s*.35)} ${f(s*.5)} ${f(-s*.6)}L${f(s*.25)} ${f(-s*.25)}L0 ${f(-s*.7)}L${f(-s*.25)} ${f(-s*.25)}Z" fill="${c}"/>`;
const rose=(s,c)=>ring(8,0,a=>`<ellipse cy="${f(-s*.38)}" rx="${f(s*.3)}" ry="${f(s*.36)}" transform="rotate(${f(a)})" fill="${c}"/>`)+`<circle r="${f(s*.36)}" fill="#fff" opacity=".35"/>`+ring(5,0,a=>`<ellipse cy="${f(-s*.16)}" rx="${f(s*.14)}" ry="${f(s*.18)}" transform="rotate(${f(a+18)})" fill="${c}"/>`);
const leaf=(x,y,a,s)=>`<path d="M0 0Q${f(s*.5)} ${f(-s*.5)} ${f(s)} 0Q${f(s*.5)} ${f(s*.5)} 0 0Z" transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})" fill="${r()>.5?'#2fbf5a':'#1e9e4a'}"/>`;
const fl=(x,y,s,t)=>{const k=t%5,c=pc(),g=k==0?daisy(s):k==1?five(s,c):k==2?sun(s):k==3?tulip(s,c):rose(s,c);return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(r()*60-30)})">${g}</g>`};
// garland across the band under the header
const tall=!wide&&H>W*1.4,yv=tall?t=>10+8*Math.sin(Math.PI*3*t):wide?t=>64+12*Math.sin(Math.PI*t)-4*Math.sin(Math.PI*3*t):t=>78+30*Math.sin(Math.PI*t)-8*Math.sin(Math.PI*3*t);
let vine='M-10 '+f(yv(0));for(let i=1;i<=24;i++){const t=i/24;vine+='L'+f(t*(W+20)-10)+' '+f(yv(t))}
let gl='',gf='';const n=Math.max(12,Math.round(W/27));
for(let i=0;i<=n*2;i++){const t=i/(n*2),x=t*(W+20)-10,y=yv(t);gl+=leaf(x,y,r()*360,(12+r()*8)*z)}
for(let i=0;i<=n;i++){const t=(i+r()*.5)/n,x=t*(W+20)-10,y=yv(t)+r()*10-5,big=i%3==0;gf+=fl(x,y,(big?21+r()*6:12+r()*6)*z,i+Math.floor(r()*3));if(i%2)gf+=`<circle cx="${f(x+9)}" cy="${f(y+12)}" r="3" fill="${pc()}"/><circle cx="${f(x-8)}" cy="${f(y-11)}" r="2.4" fill="#fff"/>`}
// side bouquets and meadow
let md='';for(let i=0;i<W/6;i++){const x=r()*W,hh=18+r()*34;md+=`<path d="M${f(x)} ${H}Q${f(x+r()*10-5)} ${f(H-hh*.6)} ${f(x+r()*14-7)} ${f(H-hh)}" stroke="${r()>.5?'#2fbf5a':'#1e9e4a'}" stroke-width="2" fill="none"/>`}
let mf='';for(let i=0;i<W/22;i++)mf+=fl(r()*W,H-12-r()*40,7+r()*9,Math.floor(r()*5));
let side='';[[W+6,H*.62],[-6,H*.7]].forEach(([x,y],j)=>{for(let i=0;i<5;i++){const a=r()*6.28,d=r()*26;side+=leaf(x+Math.cos(a)*d,y+Math.sin(a)*d,r()*360,14)}for(let i=0;i<4;i++)side+=fl(x+(j?1:-1)*r()*16,y-20+i*14,11+r()*7,i+j)});
let bfly='';[[W*.44,wide?100:34,'#8b3dff'],[W*.9,H*.34,'#14b8c9']].forEach(([x,y,c],i)=>{bfly+=`<g class="bfl" style="animation-delay:-${i*3.5}s"><g transform="translate(${f(x)} ${f(y)}) scale(1.35)"><g class="bf"><path d="M0 0C-9-12-15-4-9 1-15 6-8 12 0 2 8 12 15 6 9 1 15-4 9-12 0 0Z" fill="${c}"/><circle cx="-6" cy="-3" r="1.6" fill="#fff" opacity=".8"/><circle cx="6" cy="-3" r="1.6" fill="#fff" opacity=".8"/></g><path d="M0-4V5" stroke="#33082c" stroke-width="1.4" stroke-linecap="round"/></g></g>`});
let pt='';for(let i=0;i<4;i++)pt+=`<ellipse cx="${f(W*.74+r()*W*.26)}" cy="${f(60+r()*50)}" rx="3" ry="1.8" fill="${pc()}" class="bpt" style="animation-delay:-${f(r()*9)}s"/>`;
return `<defs><linearGradient id="bs" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#ffe36e"/><stop offset=".5" stop-color="#ffb8d2"/><stop offset="1" stop-color="#fff3f7"/></linearGradient><radialGradient id="bg"><stop offset="0" stop-color="#fffbe0"/><stop offset=".4" stop-color="#fff3a8" stop-opacity=".7"/><stop offset="1" stop-color="#fff3a8" stop-opacity="0"/></radialGradient></defs>
<rect width="${W}" height="${H}" fill="url(#bs)"/><circle cx="${f(W*.72)}" cy="${f(H*.42)}" r="${f(Math.min(W,H)*.5)}" fill="url(#bg)"/>${side}${md}${mf}
<path d="${vine}" stroke="#1e9e4a" stroke-width="2.4" fill="none" stroke-linecap="round"/>${gl}${gf}${pt}${bfly}`},
cells:`<symbol id="yc0" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1.8" fill="#e7a0c0" opacity=".6"/></symbol>
<symbol id="yc1" viewBox="0 0 20 20"><path d="M10 18V11" stroke="#2fbf5a" stroke-width="1.5"/><ellipse cx="10" cy="9" rx="3" ry="4" fill="#ff8ab8"/></symbol>
<symbol id="yc2" viewBox="0 0 20 20"><g fill="#ff3d8b"><circle cx="10" cy="5.2" r="3.6"/><circle cx="14.6" cy="8.5" r="3.6"/><circle cx="12.8" cy="14" r="3.6"/><circle cx="7.2" cy="14" r="3.6"/><circle cx="5.4" cy="8.5" r="3.6"/></g><circle cx="10" cy="10" r="2.6" fill="#ffd23f"/></symbol>
<symbol id="yc3" viewBox="0 0 20 20"><g fill="#ff7a00"><circle cx="10" cy="3.6" r="4.2"/><circle cx="16.1" cy="8" r="4.2"/><circle cx="13.8" cy="15.2" r="4.2"/><circle cx="6.2" cy="15.2" r="4.2"/><circle cx="3.9" cy="8" r="4.2"/></g><circle cx="10" cy="10" r="3.4" fill="#ffe14d"/><circle cx="10" cy="10" r="1.4" fill="#d4157f"/></symbol>
<symbol id="ycf" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1.2" fill="#e7a0c0" opacity=".4"/></symbol>`
};
