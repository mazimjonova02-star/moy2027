/* Мир «Неверленд» — ночь, луна и полёт: мир, где ещё можно всё (по настроению «Питера Пэна», без персонажей).
   Десять рисунков-мотивов: ночное небо, большая луна, сказочный остров, летающие острова, звёздная пыль,
   волшебная пыльца, ночной город, облака, силуэты летящих, карта острова. Всё SVG-кодом. */
(self.MWQ=self.MWQ||[]).push(K=>{
const f=K.f;
const MN='#0e1a3d',NV='#1b2a5c',LV='#b8a6e6',LV2='#8a78c8',CB='#9cc6ee',SV='#d5dbe8',GD='#f2cc6b',GD2='#d8a840',INK='#eef0fb';

/* ---- мотивы ---- */
function moon(R){let s=`<circle r="${f(R)}" fill="url(#nvMo)"/>`;
 [[-.3,-.2,.18],[.25,.1,.12],[-.05,.38,.1],[.38,-.35,.07],[-.45,.2,.06]].forEach(([x,y,r])=>{s+=`<circle cx="${f(x*R)}" cy="${f(y*R)}" r="${f(r*R)}" fill="#b9bfd6" opacity=".45"/><circle cx="${f(x*R-r*R*.15)}" cy="${f(y*R-r*R*.15)}" r="${f(r*R*.8)}" fill="#e9ecf6" opacity=".35"/>`});
 return s}
function island(w,r,o={}){/* летающий остров: скальное днище слоями, трава, деревья, водопад */
 const h=w*.7;let s=`<path d="M${f(-w/2)} 0C${f(-w*.4)} ${f(h*.3)} ${f(-w*.2)} ${f(h*.5)} ${f(-w*.05)} ${f(h)}C${f(w*.08)} ${f(h*.6)} ${f(w*.3)} ${f(h*.4)} ${f(w/2)} 0Z" fill="#2c2f5c"/>`;
 for(let i=1;i<4;i++){const y=h*i*.2;s+=`<path d="M${f(-w/2+w*.1*i)} ${f(y)}Q0 ${f(y+6)} ${f(w/2-w*.1*i)} ${f(y-2)}" stroke="#454a86" stroke-width="2" fill="none" opacity=".7"/>`}
 s+=`<path d="M${f(-w/2)} 0C${f(-w*.4)} ${f(h*.3)} ${f(-w*.2)} ${f(h*.5)} ${f(-w*.05)} ${f(h)}" stroke="${LV2}" stroke-width="1.4" fill="none" opacity=".5"/>`;
 for(let i=0;i<5;i++){const x=-w*.3+r()*w*.6;s+=`<path d="M${f(x)} ${f(h*.2)}q${f(3)} ${f(10+r()*10)} ${f(-2)} ${f(18+r()*14)}" stroke="#4a6a5a" stroke-width="1" fill="none" opacity=".7"/>`}
 s+=`<path d="M${f(-w/2-4)} 1C${f(-w*.3)} ${f(-h*.12)} ${f(w*.3)} ${f(-h*.12)} ${f(w/2+4)} 1Q0 ${f(h*.06)} ${f(-w/2-4)} 1Z" fill="#3e6e66"/><path d="M${f(-w/2-4)} 1C${f(-w*.3)} ${f(-h*.12)} ${f(w*.3)} ${f(-h*.12)} ${f(w/2+4)} 1" stroke="#7cc0a8" stroke-width="1.4" fill="none"/>`;
 if(o.palm)s+=palm(w*.25,-w*.3,-h*.06);if(o.palm)s+=palm(w*.18,w*.05,-h*.08);
 if(o.hut)s+=`<g transform="translate(${f(w*.2)} ${f(-h*.08)})"><path d="M-10 0V-14H10V0Z" fill="#6a5a8a"/><path d="M-14-12L0-26 14-12Z" fill="#4a3e6e"/><rect x="-4" y="-10" width="8" height="8" fill="${GD}"/></g>`;
 return s}
function palm(h,x,y){let s=`<path d="M${f(x)} ${f(y)}c${f(h*.1)} ${f(-h*.4)} ${f(-h*.05)} ${f(-h*.7)} ${f(h*.08)} ${f(-h)}" stroke="#2a3050" stroke-width="${f(h*.07)}" fill="none"/>`;const tx=x+h*.08,ty=y-h;
 for(let i=0;i<6;i++){const a=-160+i*28;s+=`<path d="M${f(tx)} ${f(ty)}q${f(Math.cos(a*Math.PI/180)*h*.3)} ${f(Math.sin(a*Math.PI/180)*h*.3-h*.1)} ${f(Math.cos(a*Math.PI/180)*h*.55)} ${f(Math.sin(a*Math.PI/180)*h*.55+h*.1)}" stroke="#3e6e66" stroke-width="${f(h*.06)}" fill="none" stroke-linecap="round"/>`}return s}
function city(W,y0,H,r){/* ночной город: крыши, трубы, часовая башня, тёплые окна */
 let s='',x=0,win='';while(x<W){const w=24+r()*36,h=30+r()*60;s+=`<path d="M${f(x)} ${f(H)}V${f(y0-h)}${r()<.5?`l${f(w/2)} ${f(-14-r()*10)} ${f(w/2)} ${f(14+r()*10)}`:`h${f(w)}`}V${f(H)}Z"/>`;
  if(r()<.7)s+=`<rect x="${f(x+w*.2)}" y="${f(y0-h-14-r()*8)}" width="${f(5)}" height="12"/>`;
  for(let k=0;k<4;k++)if(r()<.45)win+=`<rect x="${f(x+4+r()*(w-10))}" y="${f(y0-h+8+r()*(h-14))}" width="3.4" height="4.6" rx=".6"/>`;x+=w}
 return `<g fill="#0a1026">${s}</g><g fill="${GD}" opacity=".8">${win}</g>`}
function tower(h){return `<path d="M-12 0V${f(-h*.72)}H12V0Z" fill="#0a1026"/><path d="M-15 ${f(-h*.72)}H15L10 ${f(-h*.8)}H-10Z" fill="#0a1026"/><path d="M-9 ${f(-h*.8)}L0 ${f(-h)} 9 ${f(-h*.8)}Z" fill="#0a1026"/><circle cy="${f(-h*.62)}" r="8" fill="#f6e7b0"/><path d="M0 ${f(-h*.62)}V${f(-h*.62-5)}M0 ${f(-h*.62)}l4 2" stroke="#0a1026" stroke-width="1.2"/>`}
function flyers(s){/* два силуэта держатся за руки и летят */
 return `<g transform="scale(${f(s)})" fill="#0b1330"><g transform="rotate(-18)"><circle cx="0" cy="-12" r="4"/><path d="M-3-8C-8-4-14 2-22 4L-20 7C-12 6-6 2-1-2L6 6 10 4 4-4C6-6 7-8 6-10Z"/><path d="M1-9 12-14 13-12 3-6Z"/><path d="M-4-14C-10-16-14-20-16-24-10-22-6-18-3-16Z" opacity=".9"/></g>
<g transform="translate(26 -8) rotate(-12)"><circle cx="0" cy="-12" r="3.6"/><path d="M-3-8C-10-6-14 4-18 12L-14 12C-10 6-6 2-2 0L-2 10C-4 14-2 16 0 16 2 16 4 14 2 10L3-2C5-5 5-8 4-10Z"/><path d="M-2-9L-13-7-13-5-2-6Z"/></g></g>`}
function ship(s){return `<g transform="scale(${f(s)})" fill="#0a1026"><path d="M-30 0H30L22 10H-24Z"/><path d="M-4 0V-40M12 0V-30" stroke="#0a1026" stroke-width="2"/><path d="M-3-38L16-20-3-6Z"/><path d="M13-28 26-14 13-6Z"/><path d="M-5-36-22-14-5-6Z"/><path d="M-4-40h8l-4 4Z"/></g>`}
function mapIsle(w,h){return `<rect width="${w}" height="${h}" rx="4" fill="#e9e4d4"/><path d="M${f(w*.2)} ${f(h*.6)}C${f(w*.15)} ${f(h*.3)} ${f(w*.45)} ${f(h*.15)} ${f(w*.65)} ${f(h*.25)}S${f(w*.9)} ${f(h*.6)} ${f(w*.7)} ${f(h*.8)}${f(w*.3)} ${f(h*.85)} ${f(w*.2)} ${f(h*.6)}Z" fill="#b9d4b0" stroke="#5a6a8a" stroke-width="1"/>
<path d="M${f(w*.3)} ${f(h*.6)}C${f(w*.4)} ${f(h*.45)} ${f(w*.5)} ${f(h*.7)} ${f(w*.62)} ${f(h*.42)}" fill="none" stroke="#c0503a" stroke-width="1.4" stroke-dasharray="3 2"/><path d="M${f(w*.6)} ${f(h*.38)}l5 5m0-5l-5 5" stroke="#c0503a" stroke-width="1.6"/>
<path d="M${f(w*.42)} ${f(h*.36)}l4-7 4 7Z" fill="#5a6a8a"/><g transform="translate(${f(w*.86)} ${f(h*.2)})">${K.star(0,0,6,'#d8a840')}</g>`}

/* ---- сцена ---- */
function never(W,H,h){const r=K.rng(19),wide=W>560,u=Math.max(.8,Math.min(1.25,Math.min(W,H*.9)/400));
 const hz=wide?H*.42:Math.min(H*.36,264*u);
 let s=`<defs><linearGradient id="nvS" x1="0" y1="0" x2="0" y2="${f(hz)}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#070e26"/><stop offset=".5" stop-color="#14224f"/><stop offset=".85" stop-color="#3a3f86"/><stop offset="1" stop-color="#6b5aa8"/></linearGradient>
<linearGradient id="nvSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2f6e"/><stop offset=".3" stop-color="#121c45"/><stop offset="1" stop-color="#070d22"/></linearGradient>
<radialGradient id="nvMo" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fbfaf2"/><stop offset=".7" stop-color="#e3e6f2"/><stop offset="1" stop-color="#bfc4dc"/></radialGradient>
<radialGradient id="nvHa" r=".5"><stop offset="0" stop-color="${LV}" stop-opacity=".55"/><stop offset=".5" stop-color="${LV2}" stop-opacity=".18"/><stop offset="1" stop-color="${LV2}" stop-opacity="0"/></radialGradient>
<linearGradient id="nvWf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${CB}" stop-opacity=".9"/><stop offset="1" stop-color="${CB}" stop-opacity="0"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#nvSea)"/><rect width="${W}" height="${f(hz)}" fill="url(#nvS)"/>`;
 /* звёзды */
 for(let i=0;i<Math.round(W*H/900);i++){const y=r()*hz;s+=`<circle cx="${f(r()*W)}" cy="${f(y)}" r="${f(.35+r()*.9)}" fill="${r()<.15?GD:INK}" opacity="${f(.35+r()*.6)}"/>`}
 /* млечная полоса */
 s+=`<path d="M${f(-20)} ${f(hz*.75)}C${f(W*.3)} ${f(hz*.3)} ${f(W*.6)} ${f(hz*.4)} ${f(W+20)} ${f(-10)}" stroke="${LV}" stroke-width="${f(46*u)}" fill="none" opacity=".08" stroke-linecap="round"/><path d="M${f(-20)} ${f(hz*.75)}C${f(W*.3)} ${f(hz*.3)} ${f(W*.6)} ${f(hz*.4)} ${f(W+20)} ${f(-10)}" stroke="${CB}" stroke-width="${f(16*u)}" fill="none" opacity=".08" stroke-linecap="round"/>`;
 /* луна */
 const mx=wide?W*.7:W-86*u,my=wide?H*.2:126*u,mR=(wide?58:62)*u;
 s+=`<circle cx="${f(mx)}" cy="${f(my)}" r="${f(mR*3.2)}" fill="url(#nvHa)"/><g transform="translate(${f(mx)} ${f(my)})">${moon(mR)}</g>`;
 /* далёкий остров в море и корабль */
 const ix=wide?W*.18:W*.2;s+=`<path d="M${f(ix-90*u)} ${f(hz+2)}C${f(ix-60*u)} ${f(hz-20*u)} ${f(ix-30*u)} ${f(hz-50*u)} ${f(ix-6*u)} ${f(hz-56*u)}C${f(ix+10*u)} ${f(hz-40*u)} ${f(ix+30*u)} ${f(hz-30*u)} ${f(ix+50*u)} ${f(hz-22*u)}C${f(ix+70*u)} ${f(hz-14*u)} ${f(ix+90*u)} ${f(hz-6*u)} ${f(ix+110*u)} ${f(hz+2)}Z" fill="#1a2350"/>${palm(26*u,ix+40*u,hz-24*u)}${palm(20*u,ix+60*u,hz-16*u)}`;
 s+=`<g transform="translate(${f(wide?W*.44:W*.6)} ${f(hz+4*u)})">${ship(.7*u)}</g>`;
 /* лунная дорожка на воде */
 for(let i=0;i<18;i++){const y=hz+6+i*i*1.4*u,w=(8+i*5)*u*(.6+r()*.6);s+=`<path d="M${f(mx-w/2+(r()-.5)*10)} ${f(y)}h${f(w)}" stroke="#e3e6f2" stroke-width="${f(1+i*.08)}" opacity="${f(.55-i*.025)}" stroke-linecap="round"/>`}
 /* ночной город внизу */
 const cy0=wide?H*.88:H*.92;s+=city(W,cy0,H,r);
 s+=`<g transform="translate(${f(wide?W*.82:W*.78)} ${f(cy0+6)})">${tower(110*u)}</g>`;
 /* облака: дальние слоем */
 for(let i=0;i<(wide?6:4);i++)s+=K.cloud(r()*W,hz*(.45+r()*.4),(80+r()*120)*u,i%2?'#5a5aa0':'#3e4486',.35);
 /* ---- живой слой: летающие острова, облака, полёт, пыльца ---- */
 let fx=`<defs><linearGradient id="nvWf2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${CB}" stop-opacity=".9"/><stop offset="1" stop-color="${CB}" stop-opacity="0"/></linearGradient><radialGradient id="nvFy"><stop offset="0" stop-color="#fff6c8"/><stop offset=".3" stop-color="${GD}" stop-opacity=".8"/><stop offset="1" stop-color="${GD}" stop-opacity="0"/></radialGradient></defs>`;
 const isl=[[wide?W*.14:W*.18,wide?H*.18:96*u,(wide?110:90)*u,{palm:1}],[wide?W*.42:W*.44,wide?H*.12:182*u,(wide?70:54)*u,{hut:1}]];
 if(wide)isl.push([W*.9,H*.32,60*u,{palm:1}]);
 isl.forEach(([x,y,w,o],i)=>{fx+=`<g transform="translate(${f(x)} ${f(y)})"><g class="nvBob" style="animation-delay:-${i*2.3}s">${island(w,r,o)}<path d="M${f(w*.34)} 2v${f(w*.9)}" stroke="url(#nvWf2)" stroke-width="${f(w*.05)}" class="nvWf"/></g></g>`});
 for(let i=0;i<(wide?4:3);i++){const y=hz*(.25+r()*.5);fx+=`<g class="nvCl" style="animation-delay:-${f(r()*60)}s;animation-duration:${f(70+r()*50)}s">${K.cloud(r()*W,y,(70+r()*90)*u,'#c9c6ea',.16)}</g>`}
 /* летящие на фоне луны и фея-огонёк со шлейфом пыльцы */
 fx+=`<g transform="translate(${f(mx-mR*.6)} ${f(my+mR*.2)})"><g class="nvFl">${flyers(.9*u)}</g></g>`;
 fx+=`<g class="nvFy"><circle cx="${f(W*.3)}" cy="${f(hz*.5)}" r="${f(10*u)}" fill="url(#nvFy)"/><circle cx="${f(W*.3)}" cy="${f(hz*.5)}" r="${f(2*u)}" fill="#fff"/></g>`;
 for(let i=0;i<(wide?26:16);i++){const x=r()*W,y=r()*hz;fx+=K.spark(x,y,(1.4+r()*2.6)*u,i%3?INK:GD,'nvTw" style="animation-delay:-'+f(r()*5)+'s;animation-duration:'+f(2.4+r()*3)+'s')}
 for(let i=0;i<(wide?14:9);i++){const x=r()*W,y=hz*.3+r()*(H-hz*.3);fx+=`<circle class="nvDu" style="animation-delay:-${f(r()*10)}s" cx="${f(x)}" cy="${f(y)}" r="${f((1+r())*u)}" fill="${GD}"/>`}
 fx+=`<path class="nvSh" d="M${f(W*.1)} ${f(hz*.2)}l${f(80*u)} ${f(26*u)}" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" opacity="0"/>`;
 return [s,h.rm?fx.replace(/class="nv\w+"/g,''):fx]}

/* ---- интерфейс ---- */
const uMoon=K.uri(`<path d='M40 8A24 24 0 1 0 56 46 20 20 0 0 1 40 8Z' fill='${SV}'/>${K.star(16,14,6,GD)}${K.spark(52,14,4,INK)}${K.spark(10,44,3,GD)}`,'0 0 64 64');
const uIsle=K.uri(`<g transform='translate(32 28)'>${island(46,K.rng(3),{palm:1})}</g>`.replace(/url\(#[a-zA-Z0-9]+\)/g,CB),'0 0 64 64');
const uStars=K.uri(`${K.star(22,24,10,GD)}${K.spark(46,14,6,INK)}${K.spark(44,44,4,LV)}${K.spark(12,48,3,INK)}`,'0 0 64 64');
const uCloud=K.uri(`${K.cloud(60,40,96,LV,.5)}${K.cloud(30,50,60,SV,.35)}`,'0 0 120 64');
const uFly=K.uri(`<circle cx='40' cy='40' r='30' fill='${SV}' opacity='.9'/><g transform='translate(30 44)'>${flyers(1)}</g>`,'0 0 80 80');
const uMap=K.uri(`<g transform='translate(4 6) rotate(-4 40 30)'>${mapIsle(80,56)}</g>`,'0 0 90 70');
const uRule=K.uri(`<path d='M2 9C40 3 80 13 130 6' stroke='${LV}' stroke-width='1' stroke-dasharray='1 5' stroke-linecap='round' fill='none'/>${K.star(144,6,5.4,GD)}${K.spark(132,10,2.4,INK)}`,'0 0 160 14');
const uBrand=K.uri(`<path d='M15 2A10 10 0 1 0 22 18 8 8 0 0 1 15 2Z' fill='${SV}'/>${K.spark(7,6,3,GD)}`,'0 0 24 24');
const emp=K.uri(`<path d='M6-18A16 16 0 1 0 18 8 13 13 0 0 1 6-18Z'/>${K.star(-8,-10,6,'#000')}`,'-24 -24 48 48');

const M={
font:'Amatic+SC:wght@700',
css:K.skin('never',{
 vars:`--ib:${INK};--mb:#c4c8e6;--inbg:#121c45;--shbg:#121c45;--soft:#1b2a5ccc;--softink:${INK};--fn:inherit;--fns:1;--chip:#0e1a3db3;--shelf:#3a4780;--shelf2:#1b2a5c;--emp:${emp}`,
 body:`background:#070d22`,ht:240,htd:232,
 surf:`background:linear-gradient(165deg,#24346ee6,#131d47e6);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);color:${INK};border-radius:22px;box-shadow:inset 0 0 0 1px #d5dbe838,inset 0 1px 0 #ffffff30,0 0 30px -12px #b8a6e655,0 24px 40px -24px #000`,
 pad:'24px 20px',ink:INK,head:'#fff',
 corner:[uMoon,54,54,'right:4px;top:-20px'],cornerSpan:'top:-34px',
 corner2:uIsle,corner3:uStars,
 foot:[uCloud,130,70,'right:0;bottom:0;opacity:.35'],foot2:uStars,
 rule:[uRule,150,13],
 btn:`background:linear-gradient(#f9e3a0,${GD} 60%,${GD2});color:#1b1838;box-shadow:0 0 0 1px #fff4c8 inset,0 0 26px -6px ${GD};border-radius:999px`,
 ghost:`background:#ffffff0a;color:${INK};box-shadow:inset 0 0 0 1.5px ${LV}`,
 chip:`background:#0e1a3db3;color:${INK};box-shadow:inset 0 0 0 1px #d5dbe833`,
 chipIn:`background:#ffffff10;color:${INK};box-shadow:inset 0 0 0 1px #d5dbe840`,
 chipOn:`background:linear-gradient(#ffffff,#e4dcff);color:#1b1838;box-shadow:0 0 22px -4px ${LV}`,
 bar:`linear-gradient(90deg,${LV},${CB},${GD})`,track:'#ffffff18',acc:GD,road:'#b8a6e677',
 field:`background:#0e1a3d;color:${INK};border-color:#3a4780`,
 brand:uBrand,
 qt:`background:linear-gradient(165deg,#2a3a78e6,#161f4ce6);color:${INK};border-radius:22px;box-shadow:inset 0 0 0 1px #d5dbe838,0 0 30px -12px #b8a6e655;padding:32px 112px 22px 20px`,
 qtStyle:'normal',
 dcf:`background:radial-gradient(circle at 70% 30%,#e3e6f2 0 12%,transparent 13%),radial-gradient(circle at 70% 30%,#b8a6e655 0 26%,transparent 40%),linear-gradient(#0a1230,#2a2f6e);color:${INK};box-shadow:inset 0 0 0 1px ${LV}`,
 pin:`background:#121c45;color:${INK};box-shadow:inset 0 0 0 1px ${LV}`,
 extra:`[data-w=never] h1{letter-spacing:.02em;text-shadow:0 0 24px #b8a6e688}
[data-w=never] .brand{font-size:26px}[data-w=never] :is(.day b,.ring b){font-family:var(--fb);font-weight:600}[data-w=never] .card h2,[data-w=never] .goal h2{letter-spacing:.03em}
[data-w=never] .qt blockquote{font-family:var(--fh);font-size:calc(26px*1.2);line-height:1.05;letter-spacing:.02em}
[data-w=never] .qt::after{content:"";position:absolute;right:12px;top:50%;width:92px;height:72px;transform:translateY(-50%);background:${uMap} center/contain no-repeat}
[data-w=never] .ck{color:#7f86b8}[data-w=never] .ck .s{fill:${GD}}[data-w=never] .ck .e{fill:#fff}
[data-w=never] .ck.on svg{filter:drop-shadow(0 0 6px ${GD})}
[data-w=never] .tag{color:#c4c8e6}
[data-w=never] .empty{color:#c4c8e6}
@media(max-width:420px){[data-w=never] .qt{padding-right:86px}[data-w=never] .qt::after{width:70px;height:56px}}`,
 anim:`.nvBob{animation:nvBob 7s ease-in-out infinite alternate}@keyframes nvBob{to{transform:translateY(-8px)}}
.nvWf{animation:nvWf 1.6s linear infinite;stroke-dasharray:6 4}@keyframes nvWf{to{stroke-dashoffset:-20}}
.nvCl{animation:nvCl 90s linear infinite}@keyframes nvCl{from{transform:translateX(-30%)}to{transform:translateX(30%)}}
.nvFl{animation:nvFl 16s ease-in-out infinite}@keyframes nvFl{0%{transform:translate(-120px,30px);opacity:0}15%{opacity:1}50%{transform:translate(0,0)}85%{opacity:1}100%{transform:translate(140px,-40px);opacity:0}}
.nvFy{animation:nvFy 14s ease-in-out infinite}@keyframes nvFy{0%,100%{transform:translate(0,0)}25%{transform:translate(60px,-30px)}50%{transform:translate(120px,10px)}75%{transform:translate(40px,40px)}}
.nvTw{transform-box:fill-box;transform-origin:center;animation:nvTw 3s ease-in-out infinite}@keyframes nvTw{50%{opacity:.15;transform:scale(.5)}}
.nvDu{animation:nvDu 9s linear infinite}@keyframes nvDu{0%{opacity:0;transform:translateY(0)}20%{opacity:1}100%{opacity:0;transform:translate(10px,-90px)}}
.nvSh{animation:nvSh 9s ease-in infinite}@keyframes nvSh{0%,86%{opacity:0;stroke-dasharray:0 200}90%{opacity:1;stroke-dasharray:40 200}100%{opacity:0;stroke-dasharray:40 200;transform:translate(120px,40px)}}
@media(prefers-reduced-motion:reduce){.nvBob,.nvWf,.nvCl,.nvFl,.nvFy,.nvTw,.nvDu,.nvSh{animation:none}.nvFl,.nvSh{opacity:0}}`
}),
scene(W,H,h){return h.rit?never(W,H,h)[0]:''},
bg(W,H,h){return never(W,H,h)},
chk:'<circle class="o" cx="14" cy="14" r="10"/><path class="s" d="M14 1C15.2 10 18 12.8 27 14 18 15.2 15.2 18 14 27 12.8 18 10 15.2 1 14 10 12.8 12.8 10 14 1Z"/><g class="e"><circle cx="24" cy="4" r="1.2"/><circle cx="4" cy="23" r="1"/><circle cx="26" cy="22" r=".9"/></g>',
cells:`<symbol id="yc0" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1.2" fill="#b8a6e6" opacity=".5"/></symbol>
<symbol id="yc1" viewBox="0 0 20 20"><path d="M10 4c.6 4 2 5.4 6 6-4 .6-5.4 2-6 6-.6-4-2-5.4-6-6 4-.6 5.4-2 6-6Z" fill="#b8a6e6"/></symbol>
<symbol id="yc2" viewBox="0 0 20 20"><path d="M10 2c.8 5.4 2.6 7.2 8 8-5.4.8-7.2 2.6-8 8-.8-5.4-2.6-7.2-8-8 5.4-.8 7.2-2.6 8-8Z" fill="#eef0fb"/></symbol>
<symbol id="yc3" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="#f2cc6b" opacity=".25"/><path d="M10 1c.9 6 2.9 8 9 9-6 .9-8 2.9-9 9-.9-6-2.9-8-9-9 6-.9 8-2.9 9-9Z" fill="#f2cc6b"/></symbol>
<symbol id="ycf" viewBox="0 0 20 20"><circle cx="10" cy="10" r=".9" fill="#eef0fb" opacity=".4"/></symbol>`
};
(self.MW=self.MW||{}).never=M;self.MWready&&self.MWready('never');
});
if(!self.MWK&&!document.querySelector('script[src="w/kit.js"]')){const s=document.createElement('script');s.src='w/kit.js';document.head.appendChild(s)}
