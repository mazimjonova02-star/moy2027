/* Мир «Дежавю»: ночной сюрреалистичный коллаж по референсу Мафтуны.
   Фрагменты (статуя, арка, дверь, часы, плёнка, спираль, шахматные волны, облака, полароид, глаз) вырезаны из её же макета
   и лежат в w/deja/*.webp с мягкими краями; грузятся только когда выбран этот мир. Остальное — SVG и CSS. */
(()=>{
const A='w/deja/';
/* рваный край бумажной полосы для цитаты */
let tp='';{let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;const top=[],bot=[];for(let i=0;i<=40;i++){const x=(i/40*100).toFixed(1);top.push(`${x}% ${(r()*7).toFixed(1)}px`);bot.unshift(`${x}% calc(100% - ${(r()*7).toFixed(1)}px)`)}tp=top.concat(bot).join(',')}
const stamp=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 60'%3E%3Cg fill='none' stroke='%235b4a3a' stroke-width='1.1' opacity='.55'%3E%3Ccircle cx='88' cy='30' r='22'/%3E%3Ccircle cx='88' cy='30' r='17' stroke-dasharray='2 2'/%3E%3Cpath d='M2 20c10-5 20 5 30 0s20-5 30 0M2 28c10-5 20 5 30 0s20-5 30 0M2 36c10-5 20 5 30 0s20-5 30 0M2 44c10-5 20 5 30 0s20-5 30 0'/%3E%3Cpath d='M80 24h16M78 30h20M80 36h16'/%3E%3C/g%3E%3C/svg%3E")`;
(self.MW=self.MW||{}).deja={
font:'Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Marck+Script',
css:`[data-w=deja]{--emp:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-20 -20 40 40'%3E%3Cpath d='M-18 0C-9-11 9-11 18 0 9 11-9 11-18 0ZM0-6A6 6 0 1 0 0 6 6 6 0 1 0 0-6Z' fill-rule='evenodd'/%3E%3Ccircle r='2.6'/%3E%3C/svg%3E")}
[data-w=deja]{--soft:#2c3753;--softink:#f3e9d8;--ib:#f3e9d8;--mb:#c3bbb0;--inbg:#2b3552;--shbg:#222b43;--fn:"Cormorant Garamond",Georgia,serif;--fns:1.18}
[data-w=deja] body{background:#1b2438 radial-gradient(1200px 700px at 70% 10%,#5b4d4a55,transparent 60%) no-repeat;background-attachment:fixed}
[data-w=deja] body::before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;opacity:.55;background:url(${A}chkL.webp) left -30px bottom -20px/190px no-repeat,url(${A}chkR.webp) right -20px bottom -10px/140px no-repeat,url(${A}cloud.webp) left 30% bottom -60px/260px no-repeat,url(${A}cloud.webp) right 20% bottom -80px/240px no-repeat}
@media(min-width:960px){[data-w=deja] body::before{background:url(${A}chkL.webp) left -30px bottom -20px/300px no-repeat,url(${A}chkR.webp) right -20px bottom -10px/220px no-repeat,url(${A}cloud.webp) left 25% bottom -80px/340px no-repeat,url(${A}cloud.webp) right 25% bottom -90px/320px no-repeat,url(${A}door.webp) right -10px top 46%/150px no-repeat,url(${A}spiral.webp) left -70px top 52%/220px no-repeat}}
[data-w=deja] .hero{padding-top:232px}@media(min-width:960px){[data-w=deja] .hero{padding-top:110px}}
[data-w=deja] #sky{-webkit-mask-image:linear-gradient(#000 72%,transparent);mask-image:linear-gradient(#000 72%,transparent)}
[data-w=deja] h1{font-weight:500;letter-spacing:-.01em}
[data-w=deja] .card,[data-w=deja] .goal,[data-w=deja] .bed,[data-w=deja] .tree,[data-w=deja] .mo,[data-w=deja] .note,[data-w=deja] .sec .bd{position:relative;background:linear-gradient(160deg,#2d3958d9,#1d2640d9);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);box-shadow:inset 0 0 0 1px #e3bf8a55,inset 0 1px 0 #fff2,0 24px 40px -24px #000d;border-radius:18px}
[data-w=deja] .card,[data-w=deja] .goal{padding:22px 20px}
[data-w=deja] .card::before{content:"";position:absolute;left:14px;top:14px;width:14px;height:14px;pointer-events:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-10 -10 20 20'%3E%3Cpath d='M0-10C1 -2 2-1 10 0 2 1 1 2 0 10-1 2-2 1-10 0-2-1-1-2 0-10Z' fill='%23e8c690'/%3E%3C/svg%3E") no-repeat;opacity:.9;animation:djTw 3.4s ease-in-out infinite}
[data-w=deja] .card>h2,[data-w=deja] .card>.k:first-child,[data-w=deja] .gw>h2{padding-left:22px}
[data-w=deja] .qt{position:relative;background:#efe4d0 var(--grain);color:#2a2620;clip-path:polygon(${tp});padding:36px 120px 26px 22px;box-shadow:none;border-radius:0}
[data-w=deja] .qt .qk{color:#7a6a55;top:14px;left:22px}[data-w=deja] .qt .qr{top:auto;bottom:8px;right:10px;color:#5b4a3a;z-index:1}[data-w=deja] .qt blockquote{color:#2a2620;font-style:italic;font-weight:600}[data-w=deja] .qt figcaption{color:#6b5f50}
[data-w=deja] .qt::before{content:"";position:absolute;right:96px;top:50%;width:110px;height:56px;transform:translateY(-50%) rotate(-6deg);background:${stamp} no-repeat;pointer-events:none}
[data-w=deja] .qt::after{content:"";position:absolute;right:6px;top:8px;width:96px;height:78px;background:url(${A}pola.webp) center/contain no-repeat;transform:rotate(5deg);pointer-events:none}
@media(max-width:420px){[data-w=deja] .qt{padding-right:92px}[data-w=deja] .qt::before{display:none}[data-w=deja] .qt::after{width:78px;height:64px}}
[data-w=deja] .dc::after{content:"";position:absolute;right:12px;top:-14px;width:86px;height:58px;background:url(${A}eye.webp) center/contain no-repeat;transform:rotate(-4deg);pointer-events:none}
[data-w=deja] .dcf{background:linear-gradient(160deg,#3a4568,#232c48);color:#f3e9d8;box-shadow:inset 0 0 0 1px #e3bf8a66}
[data-w=deja] .dcb{background:url(${A}spiral.webp) center/120px no-repeat;border:0;border-radius:50%;animation:djSp 30s linear infinite;opacity:.9}
[data-w=deja] .day,[data-w=deja] .chip,[data-w=deja] .kpi,[data-w=deja] .lang{background:#ffffff12;box-shadow:inset 0 0 0 1px #e3bf8a33}
[data-w=deja] .day.on,[data-w=deja] .chip.on{background:linear-gradient(#f4dcb4,#ddb987);color:#2a2131;box-shadow:0 0 18px #e3bf8a66}
[data-w=deja] .btn,[data-w=deja] .note .btn{background:linear-gradient(#f4dcb4,#dcb784);color:#2a2131;box-shadow:0 8px 22px -10px #e3bf8a}
[data-w=deja] .yb{background:#ffffff1a}[data-w=deja] .yb i,[data-w=deja] .pbar i{background:linear-gradient(90deg,#f4dcb4,#c9a06a)}
[data-w=deja] .rd .rf{stroke:#e3bf8a55}[data-w=deja] .rd .rp{stroke:#e3bf8a}
[data-w=deja] .pin{background:#2b3552;color:#f3e9d8;box-shadow:inset 0 0 0 1px #e3bf8a77}[data-w=deja] .st.cur .pin{background:#ecd2a8;color:#2a2131}[data-w=deja] .pin em{background:#f3e9d8;color:#1b2438}
[data-w=deja] .gp i.on{background:#e3bf8a}
[data-w=deja] input,[data-w=deja] select,[data-w=deja] textarea,[data-w=deja] .datef{color:#f3e9d8;box-shadow:inset 0 0 0 1px #e3bf8a44}
[data-w=deja] .bed::after{box-shadow:inset 0 0 0 1px #e3bf8a88}
[data-w=deja]{--shelf:#7d7a8c;--shelf2:#4a475a}
[data-w=deja] .brand{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:22px;display:flex;align-items:center;gap:8px}[data-w=deja] .brand::before{content:"";width:16px;height:16px;flex:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-10 -10 20 20'%3E%3Cpath d='M0-10C1 -2 2-1 10 0 2 1 1 2 0 10-1 2-2 1-10 0-2-1-1-2 0-10Z' fill='%23e8c690'/%3E%3C/svg%3E") no-repeat;animation:djTw 3s ease-in-out infinite}
.djsp{transform-box:fill-box;transform-origin:center;animation:djSp 40s linear infinite}@keyframes djSp{to{transform:rotate(360deg)}}
.djcl{transform-box:fill-box;transform-origin:50% 0;animation:djCl 5s ease-in-out infinite alternate}@keyframes djCl{from{transform:rotate(-3deg)}to{transform:rotate(3deg) scaleY(1.03)}}
.djdr{animation:djDr 30s ease-in-out infinite alternate}@keyframes djDr{to{transform:translateX(-30px)}}
.djey{animation:djEy 14s ease-in-out infinite alternate}@keyframes djEy{from{transform:translateX(-14px)}to{transform:translateX(16px)}}
.djfl{animation:djFl 7s ease-in-out infinite alternate}@keyframes djFl{to{transform:translateY(-6px) rotate(1.5deg)}}
.djtw{animation:djTw 3.6s ease-in-out infinite}@keyframes djTw{50%{opacity:.25;transform:scale(.7)}}
.djst{transform-box:fill-box;transform-origin:center}
.djdu{animation:djDu 10s linear infinite}@keyframes djDu{0%{transform:translateY(0);opacity:0}20%{opacity:.9}100%{transform:translateY(-80px);opacity:0}}
.djgl{animation:djGl 6s ease-in-out infinite alternate}@keyframes djGl{to{opacity:.55}}
@media(prefers-reduced-motion:reduce){.djsp,.djcl,.djdr,.djey,.djfl,.djtw,.djdu,.djgl{animation:none}}`,
scene(W,H,h){const r=h.rng(11),f=h.f,wide=W>560,tall=!wide&&!!h.rit;
const N={statue:[290,266],arch:[210,220],clock:[200,227],door:[173,322],film:[300,150],spiral:[232,280],chkL:[255,188],chkR:[180,178],cloud:[235,225],eye:[125,85],pola:[190,155]};
const im=(n,x,y,w,o,cls,rot)=>{const[a,b]=N[n],hh=w*b/a;const g=`<image href="${A}${n}.webp" x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(hh)}"${o?` opacity="${o}"`:''}${cls?` class="${cls}"`:''} preserveAspectRatio="xMidYMid meet"/>`;return rot?`<g transform="rotate(${rot} ${f(x+w/2)} ${f(y+hh/2)})">${g}</g>`:g};
const spark=(x,y,R,dl)=>`<path d="M0 ${-R}C${f(R*.1)} ${f(-R*.2)} ${f(R*.2)} ${f(-R*.1)} ${R} 0 ${f(R*.2)} ${f(R*.1)} ${f(R*.1)} ${f(R*.2)} 0 ${R} ${f(-R*.1)} ${f(R*.2)} ${f(-R*.2)} ${f(R*.1)} ${-R} 0 ${f(-R*.2)} ${f(-R*.1)} ${f(-R*.1)} ${f(-R*.2)} 0 ${-R}Z" transform="translate(${f(x)} ${f(y)})" fill="#f2d39c" class="djtw djst" style="animation-delay:-${dl}s"/>`;
let dots='';for(let i=0;i<70;i++)dots+=`<circle cx="${f(r()*W)}" cy="${f(r()*H*.8)}" r="${f(.4+r()*.9)}" fill="${r()<.5?'#f2d39c':'#e9ecff'}" opacity="${f(.25+r()*.5)}"${i%4?'':` class="djtw" style="animation-delay:-${f(r()*4)}s"`}/>`;
let dust='';for(let i=0;i<26;i++)dust+=`<circle cx="${f(r()*W)}" cy="${f(H*.3+r()*H*.6)}" r="${f(.6+r()*1.2)}" fill="#ffdca0" class="djdu" style="animation-delay:-${f(r()*10)}s;animation-duration:${f(8+r()*6)}s"/>`;
const title=(x,y,s,sub)=>`<g class="djfl" style="animation-duration:9s"><text x="${f(x)}" y="${f(y)}" font-family="Marck Script,cursive" font-size="${s}" fill="#e8c690" transform="rotate(-8 ${f(x)} ${f(y)})">Déjà vu</text><path d="M${f(x+s*.4)} ${f(y+s*.42)}C${f(x+s*1.6)} ${f(y+s*.1)} ${f(x+s*3.4)} ${f(y+s*.1)} ${f(x+s*3.6)} ${f(y+s*.3)} ${f(x+s*3.2)} ${f(y+s*.55)} ${f(x+s*1.4)} ${f(y+s*.62)} ${f(x+s*1.1)} ${f(y+s*.5)}" fill="none" stroke="#e8c690" stroke-width="1" opacity=".7"/>${sub?sub.map((l,i)=>`<text x="${f(x+s*.6)}" y="${f(y+s*1.2+i*15)}" font-family="Cormorant Garamond,Georgia,serif" font-style="italic" font-size="12.5" fill="#cbb79a">${l}</text>`).join(''):''}</g>`;
const subs=h.L==='uz'?['Bu allaqachon boʻlgandek…','Lekin endi — boshqacha.']:['Ощущение, что это уже было…','Но теперь — по-другому.'];
let L='';
if(wide){const k=Math.min(1.15,H/300);
  L=`<ellipse cx="${f(W*.62)}" cy="${f(H*.3)}" rx="${f(W*.32)}" ry="${f(H*.42)}" fill="url(#djG)" class="djgl"/>`+
  im('spiral',-70,H-190,190,.55,'djsp')+im('film',-14,30,215*k,0,'djfl',-6)+im('arch',W*.43,38,150*k,.95)+
  `<g class="djfl" style="animation-duration:11s">${im('statue',W*.58,28,215*k)}</g>`+`<g class="djey">${im('cloud',W*.6+60*k,40*k,90*k,.75)}</g>`+
  `<g class="djcl" style="transform-origin:${f(W-60)}px 30px">${im('clock',W-112,26,100*k)}</g>`+
  `<g class="djdr">${im('cloud',W*.3,H-95,200,.8)+im('cloud',W*.72,H-110,220,.75)}</g>`+im('chkL',-40,H-110,200,.85)+im('chkR',W-120,H-120,140,.85)+
  title(W*.25,72,34)+spark(W*.42,42,9,1)+spark(W*.86,H*.62,7,2)+spark(W*.56,H*.7,5,3)+spark(W*.2,H*.18,6,0);
}else{const tp=tall?H*.2:0;
  L=`<ellipse cx="${f(W*.68)}" cy="${f(150+tp)}" rx="${f(W*.55)}" ry="150" fill="url(#djG)" class="djgl"/>`+
  im('spiral',-70,120+tp,175,.45,'djsp')+im('film',-30,52+tp,178,0,'djfl',-8)+im('arch',W*.26,78+tp,112,.9)+
  `<g class="djfl" style="animation-duration:11s">${im('statue',W-182,62+tp,184)}</g>`+`<g class="djey">${im('cloud',W-150,70+tp,84,.7)}</g>`+
  `<g class="djcl" style="transform-origin:${f(W-40)}px ${f(40+tp)}px">${im('clock',W-80,36+tp,72)}</g>`+
  title(14,186+tp,32,W>340?null:null)+
  `<g class="djdr">${im('cloud',-60,H-120,190,.75)+im('cloud',W*.42,H-110,180,.7)}</g>`+im('chkL',-46,H-96,160,.75)+im('chkR',W-92,H-100,112,.75)+
  spark(W*.22,40+tp,7,1)+spark(W*.6,52+tp,6,2)+spark(W*.9,220+tp,5,3);
  if(tall)L+=im('door',W*.06,H*.62,90,.9);
}
return `<defs><linearGradient id="djK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#161e31"/><stop offset=".6" stop-color="#1e2840"/><stop offset="1" stop-color="#2a3149"/></linearGradient>
<radialGradient id="djG"><stop offset="0" stop-color="#c9a07a" stop-opacity=".32"/><stop offset=".6" stop-color="#8a6b62" stop-opacity=".12"/><stop offset="1" stop-color="#8a6b62" stop-opacity="0"/></radialGradient></defs>
<rect width="${W}" height="${H}" fill="url(#djK)"/>${dots}${L}${dust}`},
cells:`<symbol id="yc0" viewBox="0 0 20 20"><path d="M5 10C8 12.6 12 12.6 15 10" fill="none" stroke="#8d93a3" stroke-width="1.1" stroke-linecap="round"/></symbol>
<symbol id="yc1" viewBox="0 0 20 20"><path d="M3.5 10C7 13 13 13 16.5 10" fill="none" stroke="#e9dcc4" stroke-width="1.2" stroke-linecap="round"/><path d="M6 11.8 5.2 13.6M10 12.6V14.6M14 11.8 14.8 13.6" stroke="#e9dcc4" stroke-width=".9" stroke-linecap="round"/></symbol>
<symbol id="yc2" viewBox="0 0 20 20"><path d="M3 10C7 6.6 13 6.6 17 10 13 13.4 7 13.4 3 10Z" fill="#f4f1ea" stroke="#1c2230" stroke-width="1"/><circle cx="10" cy="10" r="2.6" fill="#6584ab"/><circle cx="10" cy="10" r="1.1" fill="#0f141e"/></symbol>
<symbol id="yc3" viewBox="0 0 20 20"><path d="M1.6 10C6 4.6 14 4.6 18.4 10 14 15.4 6 15.4 1.6 10Z" fill="#f4f1ea" stroke="#1c2230" stroke-width="1.1"/><circle cx="10" cy="10" r="3.8" fill="#c9a56a"/><circle cx="10" cy="10" r="1.6" fill="#0f141e"/><circle cx="8.8" cy="8.6" r=".8" fill="#fff"/></symbol>
<symbol id="ycf" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1" fill="#8d93a3" opacity=".5"/></symbol>`
};})();
