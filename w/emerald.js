/* Мир «Изумрудный» — дорога к своему городу: смелость, мечта, путь (по настроению «Волшебника страны Оз», без персонажей).
   Десять рисунков-мотивов: изумрудный город, дорога из золотистого кирпича, волшебный лес, изумрудные ворота,
   сказочный замок, волшебные цветы, золотые звёзды, сказочные облака, магический фонарь, карта страны. */
(self.MWQ=self.MWQ||[]).push(K=>{
const f=K.f;
const EM='#1f8a5c',EM2='#14684a',DK='#0d3b2b',DK2='#082419',IV='#f7f2e2',GD='#d4af37',GD2='#a8842a',TQ='#5cc1b0',MT='#c9efdd';

/* ---- мотивы ---- */
function spire(w,h,c,gl){/* башня ар-деко: ступенчатый корпус, луковица-шпиль, золотые грани */
 let s=`<path d="M${f(-w/2)} 0V${f(-h*.55)}L${f(-w*.38)} ${f(-h*.62)}V${f(-h*.72)}L${f(-w*.22)} ${f(-h*.78)}C${f(-w*.2)} ${f(-h*.9)} ${f(-w*.06)} ${f(-h*.94)} 0 ${f(-h)}C${f(w*.06)} ${f(-h*.94)} ${f(w*.2)} ${f(-h*.9)} ${f(w*.22)} ${f(-h*.78)}L${f(w*.38)} ${f(-h*.72)}V${f(-h*.62)}L${f(w/2)} ${f(-h*.55)}V0Z" fill="${c}"/>`;
 s+=`<path d="M0 ${f(-h)}V0" stroke="#ffffff" stroke-opacity=".12" stroke-width="${f(w*.5)}"/><path d="M${f(-w/2)} ${f(-h*.55)}H${f(w/2)}M${f(-w*.38)} ${f(-h*.72)}H${f(w*.38)}" stroke="${GD}" stroke-width="${f(Math.max(1,w*.04))}"/>`;
 for(let i=0;i<4;i++)for(let j=0;j<2;j++)s+=`<rect x="${f(-w*.3+j*w*.42)}" y="${f(-h*.5+i*h*.11)}" width="${f(w*.18)}" height="${f(h*.06)}" rx="${f(w*.09)}" fill="${gl}" opacity="${f(.5+((i+j)%3)*.2)}"/>`;
 return s+`<path d="M0 ${f(-h)}V${f(-h-h*.08)}" stroke="${GD}" stroke-width="${f(Math.max(1,w*.05))}"/><circle cy="${f(-h-h*.09)}" r="${f(Math.max(1.4,w*.07))}" fill="${GD}"/>`}
function gem(R){return `<path d="M${f(-R)} ${f(-R*.3)}L${f(-R*.5)} ${f(-R)}H${f(R*.5)}L${f(R)} ${f(-R*.3)} 0 ${f(R)}Z" fill="${EM}"/><path d="M${f(-R)} ${f(-R*.3)}H${f(R)}M${f(-R*.5)} ${f(-R)}L${f(-R*.25)} ${f(-R*.3)} 0 ${f(R)} ${f(R*.25)} ${f(-R*.3)} ${f(R*.5)} ${f(-R)}" stroke="${MT}" stroke-width="${f(R*.06)}" fill="none" opacity=".7"/><path d="M${f(-R*.5)} ${f(-R)}H${f(R*.5)}L${f(R*.25)} ${f(-R*.3)}H${f(-R*.25)}Z" fill="${MT}" opacity=".45"/><path d="M${f(-R)} ${f(-R*.3)}L${f(-R*.5)} ${f(-R)}H${f(R*.5)}L${f(R)} ${f(-R*.3)} 0 ${f(R)}Z" fill="none" stroke="${GD}" stroke-width="${f(R*.08)}"/>`}
function swirl(x,y,w,o=1){/* облако в стиле модерн: завитки с золотым контуром */
 const h=w*.34;return `<g opacity="${o}"><path d="M${f(x-w/2)} ${f(y)}C${f(x-w/2)} ${f(y-h)} ${f(x-w*.2)} ${f(y-h*1.2)} ${f(x-w*.1)} ${f(y-h*.6)}C${f(x-w*.05)} ${f(y-h*1.5)} ${f(x+w*.3)} ${f(y-h*1.4)} ${f(x+w*.25)} ${f(y-h*.5)}C${f(x+w*.45)} ${f(y-h*.8)} ${f(x+w*.55)} ${f(y-h*.1)} ${f(x+w/2)} ${f(y)}Z" fill="${IV}" opacity=".9"/><path d="M${f(x-w/2)} ${f(y)}C${f(x-w/2)} ${f(y-h)} ${f(x-w*.2)} ${f(y-h*1.2)} ${f(x-w*.1)} ${f(y-h*.6)}C${f(x-w*.05)} ${f(y-h*1.5)} ${f(x+w*.3)} ${f(y-h*1.4)} ${f(x+w*.25)} ${f(y-h*.5)}C${f(x+w*.45)} ${f(y-h*.8)} ${f(x+w*.55)} ${f(y-h*.1)} ${f(x+w/2)} ${f(y)}" fill="none" stroke="${GD}" stroke-width="1.2"/><path d="M${f(x-w*.1)} ${f(y-h*.6)}c${f(w*.05)} ${f(h*.2)} ${f(w*.15)} ${f(h*.2)} ${f(w*.14)} ${f(-h*.05)}M${f(x+w*.25)} ${f(y-h*.5)}c${f(-w*.02)} ${f(h*.2)} ${f(w*.1)} ${f(h*.25)} ${f(w*.12)} ${f(h*.05)}" stroke="${GD}" stroke-width="1" fill="none"/><path d="M${f(x-w/2)} ${f(y)}H${f(x+w/2)}" stroke="${GD}" stroke-width="1.2"/></g>`}
function lantern(s){return `<g transform="scale(${f(s)})"><path d="M0 0V-44" stroke="${DK2}" stroke-width="3"/><path d="M-6 0H6" stroke="${DK2}" stroke-width="4"/><path d="M-9-46L0-58 9-46Z" fill="${GD}"/><path d="M-7-46H7L5-30H-5Z" fill="${MT}"/><path d="M-7-46H7L5-30H-5Z" fill="none" stroke="${GD2}" stroke-width="1.4"/><path d="M0-46V-30" stroke="${GD2}"/><circle cy="-40" r="3" fill="#fff"/><path d="M-6-30H6L4-26H-4Z" fill="${GD}"/></g>`}
function flower(s,c,cc){return `<g transform="scale(${f(s)})"><path d="M0 0V-18" stroke="${EM2}" stroke-width="1.4"/>${K.leaf(0,-6,8,-60,EM)}<g transform="translate(0 -20)">${Array.from({length:6},(_,i)=>`<ellipse cy="-4" rx="2.6" ry="4.4" transform="rotate(${i*60})" fill="${c}"/>`).join('')}<circle r="2.4" fill="${cc}"/></g></g>`}
function bell(s){return `<g transform="scale(${f(s)})"><path d="M0 0C2-10-2-18 4-26" stroke="${EM2}" stroke-width="1.3" fill="none"/><path d="M4-26C10-26 10-18 8-14 6-18 2-18 0-14-2-18-6-18-8-14-10-18-6-26 4-26Z" fill="${TQ}" transform="translate(4 8)"/><circle cx="8" cy="-4" r="1.6" fill="${MT}"/></g>`}
function castle(s){return `<g transform="scale(${f(s)})" fill="${DK}"><path d="M-40 0V-40H-30V-46H-24V-40H-14V-30H14V-40H24V-46H30V-40H40V0Z"/><path d="M-36-40V-70L-30-86-24-70V-40Z"/><path d="M24-40V-70L30-86 36-70V-40Z"/><path d="M-8-30V-80L0-104 8-80V-30Z"/><circle cx="0" cy="-62" r="4" fill="${GD}"/><path d="M-30-86V-96M30-86V-96M0-104V-116" stroke="${GD}" stroke-width="1.6"/><path d="M-30-96l6 3-6 3M30-96l6 3-6 3M0-116l7 3-7 3" fill="${GD}"/><rect x="-4" y="-16" width="8" height="16" rx="4" fill="${GD2}"/></g>`}
function gate(w,h){return `<path d="M${f(-w/2)} 0V${f(-h*.6)}A${f(w/2)} ${f(w/2)} 0 0 1 ${f(w/2)} ${f(-h*.6)}V0H${f(w*.3)}V${f(-h*.55)}A${f(w*.3)} ${f(w*.3)} 0 0 0 ${f(-w*.3)} ${f(-h*.55)}V0Z" fill="${EM2}"/><path d="M${f(-w*.3)} 0V${f(-h*.55)}A${f(w*.3)} ${f(w*.3)} 0 0 1 ${f(w*.3)} ${f(-h*.55)}V0" fill="none" stroke="${GD}" stroke-width="${f(w*.025)}"/>${Array.from({length:7},(_,i)=>{const a=Math.PI+i*Math.PI/6;return `<path d="M${f(Math.cos(a)*w*.3)} ${f(-h*.55+Math.sin(a)*w*.3)}L${f(Math.cos(a)*w*.5)} ${f(-h*.6+Math.sin(a)*w*.5)}" stroke="${GD}" stroke-width="${f(w*.015)}"/>`}).join('')}<g transform="translate(0 ${f(-h*.6-w*.5)})">${gem(w*.1)}</g>`}

/* ---- сцена ---- */
const b_toto=()=>K.art('emerald/characters/toto','-24 -32 52 36'),b_toto0=()=>`<path d="M-14-10C-16-16-10-20-2-20H8C12-24 18-24 20-20 24-18 24-12 20-10L18-2H14L12-6H-6L-8-2H-12Z" fill="#2a2528"/><path d="M14-24l-2-6 6 4ZM20-23l3-6 2 6Z" fill="#2a2528"/><circle cx="17" cy="-17" r="1.2" fill="#fff"/><circle cx="23" cy="-15" r="1.4" fill="#5a3a3a"/><path d="M-14-12C-20-16-20-22-16-24" stroke="#2a2528" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M-4-20q4-2 8 0" stroke="#5a5058" stroke-width="1.2" fill="none"/>`;;
const b_tin=()=>K.art('emerald/characters/tin-woodman','-26 -104 60 108'),b_tin0=()=>{const M='#b8c2cc',D='#8a96a4',L='#e2e8ee';return `<path d="M-5-30V-4M5-30V-4" stroke="${M}" stroke-width="6"/><path d="M-9-6h8v6h-10ZM1-6h8l2 6H1Z" fill="${D}"/>
<rect x="-11" y="-62" width="22" height="34" rx="5" fill="${M}"/><path d="M3-62h3a5 5 0 0 1 5 5v24a5 5 0 0 1-5 5H3Z" fill="${D}"/><path d="M-7-58v26" stroke="${L}" stroke-width="2.4" stroke-linecap="round"/><path d="M-11-44h22" stroke="${D}" stroke-width="1"/><path d="M-3-54l3 5 3-5-3-3Z" fill="#d84a5a"/>
<circle cx="-12" cy="-58" r="3" fill="${D}"/><circle cx="12" cy="-58" r="3" fill="${D}"/><path d="M-13-56L-17-38-15-30M13-56L18-42 14-36" stroke="${M}" stroke-width="4.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M14-36L22-74" stroke="#8a5a32" stroke-width="2.2"/><path d="M18-74C24-82 30-78 30-70 26-70 22-70 21-68Z" fill="${D}"/>
<rect x="-9" y="-82" width="18" height="18" rx="4" fill="${M}"/><path d="M3-82h2a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H3Z" fill="${D}"/><path d="M-6-82L0-96 6-82Z" fill="${D}"/><path d="M-1-96h2v-4h-2Z" fill="${D}"/>
<g class="kBl"><circle cx="-3.6" cy="-74" r="1.5" fill="#2a3040"/><circle cx="3.6" cy="-74" r="1.5" fill="#2a3040"/></g><path d="M-2-68.6q2 1.4 4 0" stroke="#2a3040" stroke-width="1" fill="none"/><path d="M-5-79v8" stroke="${L}" stroke-width="1.6" stroke-linecap="round"/>`};;
const b_lion=()=>K.art('emerald/characters/lion','-36 -70 72 74'),b_lion0=()=>`<path d="M14-6C24-4 30-12 28-20" stroke="#d8a24a" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="28" cy="-22" r="4" fill="#9a5a24"/>
<path d="M-16-2C-18-20-12-36 0-38 12-36 18-20 16-2Z" fill="#e4b25a"/><path d="M4-38C12-34 18-20 16-2H6C8-16 8-28 4-38Z" fill="#c8923e"/><ellipse cx="-8" cy="-2" rx="7" ry="3.4" fill="#e4b25a"/><ellipse cx="8" cy="-2" rx="7" ry="3.4" fill="#d8a24a"/>
<path d="M-6-30v24M6-30v24" stroke="#c8923e" stroke-width="1"/>
<g transform="translate(0 -50)">${[...Array(14)].map((_,i)=>{const a=i/14*Math.PI*2;return `<circle cx="${f(Math.cos(a)*15)}" cy="${f(Math.sin(a)*15)}" r="8" fill="${i%2?'#9a5a24':'#b0682a'}"/>`}).join('')}
<circle r="13" fill="#e8bc66"/><path d="M5-12A13 13 0 0 1 5 12 15 15 0 0 0 5-12Z" fill="#c8923e" opacity=".5"/><circle cx="-11" cy="-12" r="4" fill="#e4b25a"/><circle cx="11" cy="-12" r="4" fill="#e4b25a"/>
<g class="kBl"><path d="M-7-3q2.4-2 4.8 0M2.4-3q2.4-2 4.8 0" stroke="#3a2418" stroke-width="1.6" fill="none" stroke-linecap="round"/></g><path d="M-3 2h6l-3 3Z" fill="#6a3a2a"/><path d="M0 5v2.4M-4 8q4 2.4 8 0" stroke="#6a3a2a" stroke-width="1" fill="none"/><ellipse cx="-8" cy="4" rx="3" ry="2" fill="#f0907a" opacity=".5"/><ellipse cx="8" cy="4" rx="3" ry="2" fill="#f0907a" opacity=".5"/>
<path d="M-6-8l-2-3M6-8l2-3" stroke="#3a2418" stroke-width=".8"/></g>
<path d="M-14-22C-20-20-16-12-8-14" stroke="#e4b25a" stroke-width="5" fill="none" stroke-linecap="round"/>`;;
/* герои книги Баума (1900, иллюстрации Денслоу — общественное достояние): девочка в серебряных башмачках с корзинкой, Страшила */
const dorothy=()=>K.art('emerald/characters/dorothy','-30 -104 60 108'),dorothy0=()=>{const [x,y]=K.hand(-1,25,35);return K.kid({skin:'#f6d6bd',hair:'#6a3e22',hs:'braids',bow:'#5a86d0',c:'#6f9ad6',c2:'#5078b8',apron:'#fbf8f0',puff:'#fbf8f0',leg:'#f4f1ea',shoe:'#d8e0ea',aL:[25,35],aR:[15,10],look:.3,
 mid:'<path d="M-8-50h16M-9-42h18M-10-34h20M-3-64v34M3-64v34" stroke="#fff" stroke-width=".8" opacity=".35"/>',
 front:`<g transform="translate(${x} ${y+4})"><path d="M-7-6Q0-16 7-6" stroke="#8a5a2a" stroke-width="1.6" fill="none"/><path d="M-8-6H8L6 4H-6Z" fill="#c8954e"/><path d="M-7-2H7M-6 1H6" stroke="#9a6a34" stroke-width=".8"/></g>`})};
const scare=()=>K.art('emerald/characters/scarecrow','-34 -122 68 126'),scare0=()=>K.kid({skin:'#f0e2bc',hair:'#e8c45a',hs:'spik',body:'coat',c:'#6a8acb',c2:'#4f6aa8',leg:'#6a8acb',lw:5.6,shoe:'#5a4030',hat:'cone',hatC:'#4a6ab8',aL:[75,5],aR:[75,5],look:-.3,
 mid:'<path d="M-4-58l3 4m3-6l-2 5m-8 16l4-2m6 8l3 2" stroke="#e8c45a" stroke-width="1.4"/><circle cx="-4" cy="-46" r="2" fill="#c8443a"/>',
 front:'<path d="M-30-60l-4-3m4 3l-5 1m5-1l-3 4M30-60l4-3m-4 3l5 1m-5-1l3 4" stroke="#e8c45a" stroke-width="1.2"/>'});
const at=(x,y,sc,body,cl='kSw')=>`<g transform="translate(${f(x)} ${f(y)}) scale(${f(sc)})"><g class="${cl}">${body}</g></g>`;
const sh=(x,y,w)=>`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(w)}" ry="${f(w*.22)}" fill="#03140c" opacity=".45"/>`;
function emerald(W,H,h){const r=K.rng(88),wide=W>560,u=Math.max(.8,Math.min(1.25,Math.min(W,H*.9)/400));
 const hz=wide?H*.36:Math.min(H*.34,252*u);
 let s=`<defs><linearGradient id="emS" x1="0" y1="0" x2="0" y2="${f(hz)}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#061c15"/><stop offset=".45" stop-color="#0e3b30"/><stop offset=".8" stop-color="#1f6a5a"/><stop offset="1" stop-color="#8fd6c0"/></linearGradient>
<radialGradient id="emG" r=".5"><stop offset="0" stop-color="${MT}" stop-opacity=".85"/><stop offset=".4" stop-color="${TQ}" stop-opacity=".3"/><stop offset="1" stop-color="${TQ}" stop-opacity="0"/></radialGradient>
<linearGradient id="emT" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2fae74"/><stop offset=".5" stop-color="${EM}"/><stop offset="1" stop-color="#0f5a3e"/></linearGradient>
<linearGradient id="emT2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5fd39a"/><stop offset=".55" stop-color="#25a06a"/><stop offset="1" stop-color="#127a50"/></linearGradient>
<linearGradient id="emR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3d77a"/><stop offset="1" stop-color="#c9952a"/></linearGradient>
<linearGradient id="emV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#061a12" stop-opacity="0"/><stop offset=".4" stop-color="#061a12" stop-opacity=".38"/><stop offset="1" stop-color="#061a12" stop-opacity="0"/></linearGradient><linearGradient id="emM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d5a42"/><stop offset="1" stop-color="#061a12"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#emM)"/><rect width="${W}" height="${f(hz)}" fill="url(#emS)"/>`;
 /* звёзды и золотые звёзды */
 for(let i=0;i<Math.round(W/5);i++){const y=r()*hz*.7;s+=`<circle cx="${f(r()*W)}" cy="${f(y)}" r="${f(.4+r()*.8)}" fill="${IV}" opacity="${f(.25+r()*.5)}"/>`}
 for(let i=0;i<(wide?9:6);i++)s+=K.star(r()*W,r()*hz*.55,(3+r()*5)*u,GD,r()*30);
 /* облака-завитки */
 s+=swirl(wide?W*.3:W*.2,hz*(wide?.62:.52),(wide?120:96)*u,.85)+swirl(wide?W*.88:W*.62,hz*(wide?.5:.2),(wide?100:70)*u,.7);
 /* изумрудный город на горизонте */
 const cx=wide?W*.62:W*.66,cw=(wide?230:180)*u;
 s+=`<ellipse cx="${f(cx)}" cy="${f(hz-40*u)}" rx="${f(cw*1.1)}" ry="${f(110*u)}" fill="url(#emG)"/>`;
 const T=[[-.42,.34,.16],[-.3,.52,.14],[-.17,.7,.13],[-.05,1,.17],[.08,.78,.13],[.2,.6,.14],[.32,.44,.12],[.43,.3,.12]];
 T.forEach(([x,hh,ww],i)=>{s+=`<g transform="translate(${f(cx+x*cw)} ${f(hz+4)})">${spire(ww*cw*.55,hh*(wide?118:150)*u,i%2?'url(#emT)':'url(#emT2)',MT)}</g>`});
 /* стена города и ворота */
 s+=`<path d="M${f(cx-cw*.55)} ${f(hz+4)}V${f(hz-14*u)}${Array.from({length:12},(_,i)=>`h${f(cw*1.1/24)}v${f(i%2?6*u:-6*u)}`).join('')}h${f(cw*1.1/2-cw*1.1/24*12+cw*.55)}V${f(hz+4)}Z" fill="${EM2}"/>`;
 s+=`<path d="M${f(cx-cw*.55)} ${f(hz-14*u)}H${f(cx+cw*.55)}" stroke="${GD}" stroke-width="1"/><g transform="translate(${f(cx-cw*.02)} ${f(hz+4)})">${gate(34*u,44*u)}</g>`;
 /* замок на скале слева */
 if(wide)s+=`<path d="M${f(W*.02)} ${f(hz+10)}L${f(W*.06)} ${f(hz-40*u)} ${f(W*.14)} ${f(hz-46*u)} ${f(W*.2)} ${f(hz+10)}Z" fill="#0a2e22"/><g transform="translate(${f(W*.1)} ${f(hz-44*u)})">${castle(.6*u)}</g>`;
 else s+=`<path d="M${f(-10)} ${f(hz+10)}L${f(W*.05)} ${f(hz-34*u)} ${f(W*.18)} ${f(hz-38*u)} ${f(W*.26)} ${f(hz+10)}Z" fill="#0a2e22"/><g transform="translate(${f(W*.11)} ${f(hz-36*u)})">${castle(.45*u)}</g>`;
 /* холмы */
 const hill=(y,amp,c,ph)=>{let d=`M0 ${f(y)}`;for(let i=0;i<=20;i++)d+=`L${f(i/20*W)} ${f(y-Math.sin(i*.55+ph)*amp)}`;return `<path d="${d}V${H}H0Z" fill="${c}"/>`};
 s+=hill(hz+6*u,6*u,'#1f6a4a',0)+hill(hz+16*u,8*u,'#175a3e',2);
 /* волшебный лес по краям: деревья-спирали */
 const tree=(x,y,hh,c)=>`<path d="M${f(x)} ${f(y)}V${f(y-hh*.5)}" stroke="#0a2a1c" stroke-width="${f(hh*.06)}"/><circle cx="${f(x)}" cy="${f(y-hh*.68)}" r="${f(hh*.26)}" fill="${c}"/><path d="M${f(x)} ${f(y-hh*.68)}m${f(-hh*.14)} 0a${f(hh*.14)} ${f(hh*.14)} 0 1 1 ${f(hh*.14)} ${f(hh*.14)}a${f(hh*.08)} ${f(hh*.08)} 0 1 1 ${f(-hh*.06)} ${f(-hh*.1)}" fill="none" stroke="${TQ}" stroke-width="${f(hh*.02)}" opacity=".6"/>`;
 for(let i=0;i<(wide?10:6);i++){const left=i%2,x=left?r()*W*.2:W-r()*W*.2,hh=(50+r()*60)*u;s+=tree(x,hz+20*u+r()*40*u,hh,left?'#1a5a3e':'#0f4a32')}
 /* дорога из золотистого кирпича: из угла к воротам */
 const gx=cx-cw*.02,gy=hz+4,sx=wide?W*.3:W*.88,sy=H+10;
 const P=t=>{const it=1-t;return[it*it*sx+2*it*t*(wide?W*.05:W*.1)+t*t*gx,it*it*sy+2*it*t*(hz+(H-hz)*.45)+t*t*gy]},wd=t=>(2+(1-t)*(1-t)*70)*u;
 let rd='',L='',Rr='';for(let i=0;i<=30;i++){const t=i/30,[x,y]=P(t),[x2,y2]=P(Math.min(1,t+.01)),a=Math.atan2(y2-y,x2-x)+Math.PI/2,w=wd(t);L+=(i?'L':'M')+f(x+Math.cos(a)*w)+' '+f(y+Math.sin(a)*w);Rr=`L${f(x-Math.cos(a)*w)} ${f(y-Math.sin(a)*w)}`+Rr}
 s+=`<path d="${L}${Rr}Z" fill="url(#emR)"/>`;
 for(let i=1;i<30;i++){const t=i/30,[x,y]=P(t),[x2,y2]=P(t+.01),a=Math.atan2(y2-y,x2-x)+Math.PI/2,w=wd(t);rd+=`<path d="M${f(x+Math.cos(a)*w)} ${f(y+Math.sin(a)*w)}L${f(x-Math.cos(a)*w)} ${f(y-Math.sin(a)*w)}" stroke="${GD2}" stroke-width="${f(.4+(1-t)*1.2)}" opacity=".7"/>`;
  for(let k=-1;k<=1;k+=2){const o=(i%2?.33:.66)*k;rd+=`<path d="M${f(x+Math.cos(a)*w*o)} ${f(y+Math.sin(a)*w*o)}L${f(x2+Math.cos(a)*w*o-(x2-x)*1.6)} ${f(y2+Math.sin(a)*w*o-(y2-y)*1.6)}" stroke="${GD2}" stroke-width="${f(.3+(1-t))}" opacity=".6"/>`}}
 s+=rd;
 s+=`<rect y="${f(hz+10)}" width="${W}" height="${f(240*u)}" fill="url(#emV)"/>`;
 /* фонари вдоль дороги */
 const LP=[.35,.6].map(t=>{const[x,y]=P(t),w=wd(t);return[x+w+8*u,y,1-t*.6]});
 LP.forEach(([x,y,k])=>{s+=`<g transform="translate(${f(x)} ${f(y)})">${lantern(.8*u*k)}</g>`});
 /* волшебные цветы на лугах */
 for(let i=0;i<(wide?40:24);i++){const x=r()*W,y=hz+20*u+r()*(H-hz-20*u),k=.5+(y-hz)/(H-hz)*.9;s+=`<g transform="translate(${f(x)} ${f(y)})">${r()<.5?flower(k*u,r()<.5?GD:'#e8eecf',r()<.5?EM:'#e28a3a'):bell(k*u)}</g>`}
 /* передний план: травы */
 for(let i=0;i<Math.round(W/5);i++){const x=r()*W,l=(14+r()*34)*u*(Math.abs(x-W/2)>W*.3?1.4:.7);s+=`<path d="M${f(x)} ${f(H+2)}q${f((r()-.5)*8)} ${f(-l*.6)} ${f((r()-.5)*10)} ${f(-l)}" stroke="${['#1f6a4a','#2a8a5a','#175a3e'][i%3]}" stroke-width="${f(1+r())}" fill="none"/>`}
 /* ---- живой слой ---- */
 let fx=`<defs><radialGradient id="emL"><stop offset="0" stop-color="${MT}" stop-opacity=".95"/><stop offset="1" stop-color="${TQ}" stop-opacity="0"/></radialGradient><linearGradient id="emSh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`;
 fx+=`<ellipse class="emPu" cx="${f(cx)}" cy="${f(hz-60*u)}" rx="${f(cw*.7)}" ry="${f(90*u)}" fill="url(#emL)" opacity=".5"/>`;
 fx+=`<g transform="translate(${f(cx-cw*.05)} ${f(hz-(wide?126:158)*u)})"><g class="emGm">${gem(9*u)}</g></g>`;
 LP.forEach(([x,y,k],i)=>{fx+=`<circle class="emPu" style="animation-delay:-${i*1.3}s" cx="${f(x)}" cy="${f(y-40*u*k*.8)}" r="${f(22*u*k)}" fill="url(#emL)"/>`});
 for(let i=0;i<(wide?14:9);i++)fx+=`<g class="emTw" style="animation-delay:-${f(r()*4)}s">${K.star(r()*W,r()*hz*.6,(2+r()*3)*u,GD,r()*30)}</g>`;
 for(let i=0;i<(wide?18:12);i++){const x=r()*W,y=hz+r()*(H-hz);fx+=`<circle class="emDu" style="animation-delay:-${f(r()*9)}s" cx="${f(x)}" cy="${f(y)}" r="${f((1+r()*1.2)*u)}" fill="${i%2?GD:MT}"/>`}
 /* компания на дороге в Изумрудный город: Страшила, девочка с собачкой, Железный Дровосек, Лев */
 {const y=hz+(wide?16:22)*u,k=(wide?1.15:.84)*u,X=wide?[.5,.6,.665,.72,.81]:[.13,.37,.5,.65,.86];
 const C=[[scare(),k*1.05],[dorothy(),k],[b_toto(),k*.95],[b_tin(),k*1.08],[b_lion(),k*1.05]];
 C.forEach(([b,sc],i)=>{const x=W*X[i];fx+=sh(x,y,18*sc)+at(x,y+(i===2?3*u:0),sc,b,i===2?'kBb':'kSw')})}
 return [s,h.rm?fx.replace(/class="em\w+"/g,''):fx]}

/* ---- интерфейс ---- */
const uGem=K.uri(`<g transform='translate(32 32)'>${gem(20)}</g>`,'0 0 64 64');
const uStar=K.uri(`${K.star(30,30,18,GD,8)}${K.spark(52,12,5,MT)}${K.spark(12,52,4,GD)}`,'0 0 64 64');
const uLamp=K.uri(`<g transform='translate(32 62)'>${lantern(1)}</g>`,'0 0 64 64');
const uGate=K.uri(`<g transform='translate(60 98)'>${gate(80,90)}</g>`,'0 0 120 100');
const uCity=K.uri(`${[[-.42,.34,.16],[-.3,.52,.14],[-.17,.7,.13],[-.05,1,.17],[.08,.78,.13],[.2,.6,.14],[.32,.44,.12],[.43,.3,.12]].map(([x,hh,ww],i)=>`<g transform='translate(${f(60+x*110)} 78)'>${spire(ww*60,hh*70,i%2?EM:'#25a06a',MT)}</g>`).join('')}`,'0 0 120 80');
const uRule=K.uri(`<path d='M2 7H66M94 7H158' stroke='${GD}' stroke-width='1'/><path d='M8 10H60M100 10H152' stroke='${EM}' stroke-width='.8'/><path d='M80 1l6 6-6 6-6-6Z' fill='${EM}' stroke='${GD}'/><circle cx='68' cy='7' r='1.6' fill='${GD}'/><circle cx='92' cy='7' r='1.6' fill='${GD}'/>`,'0 0 160 14');
const uBrand=K.uri(`<g transform='translate(12 12.5)'>${gem(10)}</g>`,'0 0 24 24');
const deco=K.uri(`<path d='M0 22V8L8 0H22M4 22V10L10 4H22' fill='none' stroke='${GD}' stroke-width='1.2'/><path d='M0 0l5 0 0 5Z' fill='${EM}'/>`,'0 0 22 22');
const decoR=K.uri(`<g transform='rotate(180 11 11)'><path d='M0 22V8L8 0H22M4 22V10L10 4H22' fill='none' stroke='${GD}' stroke-width='1.2'/><path d='M0 0l5 0 0 5Z' fill='${EM}'/></g>`,'0 0 22 22');
const emp=K.uri(`<path d='M-18-5L-9-17H9L18-5 0 18Z'/><path d='M-24 21H24' stroke='#000' stroke-width='2.4'/>`,'-24 -24 48 48');

const M={
font:'Poiret+One',
css:K.skin('emerald',{
 vars:`--ib:${IV};--mb:#cfe6da;--inbg:#fffdf4;--shbg:#f7f2e2;--soft:#f7f2e2;--softink:#123326;--fn:"Poiret One",Georgia,serif;--fns:1.1;--chip:#082419b3;--shelf:#1f6a4a;--shelf2:#0d3b2b;--emp:${emp}`,
 body:`background:#061a12`,ht:236,htd:232,
 surf:`background:${deco} 8px 8px/22px no-repeat,${decoR} right 8px bottom 8px/22px no-repeat,radial-gradient(120% 90% at 50% 0%,#c9efdd40,transparent 60%),#f7f2e2 var(--grain);color:#123326;border-radius:6px;box-shadow:inset 0 0 0 1px #d4af3799,inset 0 0 0 4px #f7f2e2,inset 0 0 0 5px #1f8a5c88,0 22px 36px -22px #000e,0 0 30px -18px #5cc1b0`,
 pad:'28px 24px',ink:'#123326',head:DK,
 corner:[uGem,48,48,'right:6px;top:-18px'],cornerSpan:'top:-30px',
 corner2:uStar,corner3:uLamp,
 foot:[uCity,120,80,'right:12px;bottom:10px;opacity:.28'],foot2:uGate,
 rule:[uRule,150,13],
 btn:`background:linear-gradient(#2fae74,${EM} 55%,${EM2});color:#fff;box-shadow:inset 0 0 0 1.5px ${GD},0 0 22px -8px ${TQ},0 8px 18px -10px #000c;border-radius:999px`,
 ghost:`background:transparent;color:${EM2};box-shadow:inset 0 0 0 1.5px ${EM}`,
 chip:`background:#082419b3;color:${IV};box-shadow:inset 0 0 0 1px ${GD}55`,
 chipIn:`background:#fffdf4;color:#123326;box-shadow:inset 0 0 0 1px #d9cfa8`,
 chipOn:`background:linear-gradient(#f6df8a,${GD});color:${DK2};box-shadow:0 0 22px -4px ${GD}`,
 bar:`linear-gradient(90deg,${TQ},${EM},${GD})`,track:'#12332618',acc:GD,road:'#d4af3777',
 field:`background:#fffdf4;color:#123326;border-color:#d9cfa8`,
 brand:uBrand,
 qt:`background:radial-gradient(120% 90% at 50% 0%,#c9efdd40,transparent 60%),#f7f2e2 var(--grain);color:#123326;border-radius:6px;box-shadow:inset 0 0 0 1px #d4af3799,inset 0 0 0 4px #f7f2e2,inset 0 0 0 5px #1f8a5c88,0 22px 36px -22px #000e;padding:34px 112px 24px 24px`,
 qtStyle:'normal',
 dcf:`background:repeating-conic-gradient(from 0deg at 50% 42%,#d4af3726 0 6deg,transparent 6deg 12deg),radial-gradient(circle at 50% 42%,#5cc1b066,transparent 60%),${DK};color:${IV};box-shadow:inset 0 0 0 1px ${GD},inset 0 0 0 5px ${DK},inset 0 0 0 6px ${EM}`,
 pin:`background:#f7f2e2;color:#123326;box-shadow:inset 0 0 0 1px ${GD}`,
 extra:`[data-w=emerald] h1{letter-spacing:.01em;text-shadow:0 0 26px #5cc1b066,0 2px 10px #061a12}
[data-w=emerald] .hero .sub,[data-w=emerald] .hero p{text-shadow:0 1px 8px #061a12}
[data-w=emerald] :is(.card,.goal) h2{font-size:calc(22px*var(--hs));letter-spacing:.02em;font-weight:400}
[data-w=emerald] .qt blockquote{font-weight:400;letter-spacing:.01em;font-size:1.15em}
[data-w=emerald] .qt::after{content:"";position:absolute;right:14px;top:50%;width:90px;height:60px;transform:translateY(-50%);background:${uCity} center/contain no-repeat}
[data-w=emerald] .ck{color:#7aa892}[data-w=emerald] .ck .s{fill:${EM}}[data-w=emerald] .ck .e{fill:${GD}}
@media(max-width:420px){[data-w=emerald] .qt{padding-right:88px}[data-w=emerald] .qt::after{width:68px;height:46px}}`,
 anim:`.emPu{animation:emPu 4s ease-in-out infinite alternate}@keyframes emPu{from{opacity:.35}to{opacity:.85}}
.emGm{transform-box:fill-box;transform-origin:center;animation:emGm 6s ease-in-out infinite}@keyframes emGm{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-5px) rotate(6deg)}}
.emTw{transform-box:fill-box;transform-origin:center;animation:emTw 3.4s ease-in-out infinite}@keyframes emTw{50%{opacity:.25;transform:scale(.6) rotate(20deg)}}
.emDu{animation:emDu 9s linear infinite}@keyframes emDu{0%{opacity:0;transform:translateY(0)}20%{opacity:1}100%{opacity:0;transform:translate(-8px,-70px)}}
@media(prefers-reduced-motion:reduce){.emPu,.emGm,.emTw,.emDu{animation:none}}`
}),
scene(W,H,h){return h.rit?emerald(W,H,h)[0]:''},
bg(W,H,h){return emerald(W,H,h)},
chk:'<circle class="o" cx="14" cy="14" r="10"/><path class="s" d="M3 10.5 8.5 3.5H19.5L25 10.5 14 25Z"/><path class="e" d="M3 10.5H25M8.5 3.5 11 10.5 14 25 17 10.5 19.5 3.5" fill="none" stroke="#d4af37" stroke-width="1.2"/>',
cells:`<symbol id="yc0" viewBox="0 0 20 20"><path d="M10 7l3 3-3 3-3-3Z" fill="none" stroke="#d4af37" stroke-opacity=".45"/></symbol>
<symbol id="yc1" viewBox="0 0 20 20"><path d="M10 5l5 5-5 5-5-5Z" fill="#5cc1b0"/></symbol>
<symbol id="yc2" viewBox="0 0 20 20"><path d="M4 8.5 7 4.5H13L16 8.5 10 16Z" fill="#1f8a5c" stroke="#d4af37" stroke-width=".8"/></symbol>
<symbol id="yc3" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#d4af37" opacity=".25"/><path d="M3 8 6.5 3.5H13.5L17 8 10 17Z" fill="#1f8a5c" stroke="#d4af37" stroke-width="1.1"/><path d="M6.5 3.5 8.5 8 10 17 11.5 8 13.5 3.5M3 8H17" stroke="#c9efdd" stroke-width=".6" fill="none"/></symbol>
<symbol id="ycf" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1" fill="#d4af37" opacity=".5"/></symbol>`
};
(self.MW=self.MW||{}).emerald=M;self.MWready&&self.MWready('emerald');
});
if(!self.MWK&&!document.querySelector('script[src="w/kit.js"]')){const s=document.createElement('script');s.src='w/kit.js';document.head.appendChild(s)}
