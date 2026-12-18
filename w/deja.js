/* Мир «Дежавю» — старинная сказка, где время потеряло смысл (по мотивам «Алисы», без персонажей).
   Десять рисунков-мотивов: карманные часы, чаепитие, чайник и чашки, игральные карты, нора, двери,
   странный лес, розы, старые книги, лестница в никуда. Всё SVG-кодом, статичный слой (#wbg) + живой (#wfx). */
(self.MWQ=self.MWQ||[]).push(K=>{
const f=K.f;
const CR='#f3e6cc',CR2='#e6d3ae',PK='#d8a3a0',PK2='#b9787a',BG='#7a2335',BG2='#561726',CH='#3b2420',CH2='#24140f',BL='#8fa4b8',BL2='#5d7389',GD='#c9a45c',GD2='#8c6a2c';

/* ---- мотивы (локальные координаты, центр в 0,0) ---- */
const ROM=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'];
function watch(r,id,face=true){
 let s=`<path d="M0 ${f(-r-6)}v-6" stroke="${GD2}" stroke-width="${f(r*.12)}"/><circle cy="${f(-r-22)}" r="${f(r*.13)}" fill="none" stroke="${GD}" stroke-width="${f(r*.045)}"/>
<rect x="${f(-r*.09)}" y="${f(-r-14)}" width="${f(r*.18)}" height="${f(r*.14)}" rx="2" fill="${GD}"/>
<circle r="${f(r)}" fill="url(#${id}g)"/><circle r="${f(r*.97)}" fill="none" stroke="${GD2}" stroke-width="${f(r*.02)}"/>`;
 if(face){s+=`<circle r="${f(r*.86)}" fill="${CR}"/><circle r="${f(r*.86)}" fill="url(#${id}v)"/><circle r="${f(r*.86)}" fill="none" stroke="${GD2}" stroke-width="${f(r*.025)}"/><circle r="${f(r*.62)}" fill="none" stroke="${CH}" stroke-width=".6" opacity=".35"/>`;
  for(let i=0;i<60;i++){const a=i*6*Math.PI/180,l=i%5?r*.04:r*.08,r0=r*.82;s+=`<path d="M${f(Math.sin(a)*r0)} ${f(-Math.cos(a)*r0)}L${f(Math.sin(a)*(r0-l))} ${f(-Math.cos(a)*(r0-l))}" stroke="${CH}" stroke-width="${i%5?.6:1.2}"/>`}
  /* цифры идут против часовой — здесь время течёт как хочет */
  ROM.forEach((n,i)=>{const a=-i*30*Math.PI/180,rr=r*.68;s+=`<text x="${f(Math.sin(a)*rr)}" y="${f(-Math.cos(a)*rr+r*.045)}" font-size="${f(r*.12)}" text-anchor="middle" fill="${CH}" font-family="Georgia,serif">${n}</text>`});
  s+=`<circle cy="${f(r*.34)}" r="${f(r*.13)}" fill="none" stroke="${CH}" stroke-width=".7" opacity=".6"/><path d="M0 ${f(r*.34)}l${f(r*.07)} ${f(-r*.08)}" stroke="${BG}" stroke-width="1"/>
<ellipse cx="${f(-r*.32)}" cy="${f(-r*.4)}" rx="${f(r*.42)}" ry="${f(r*.2)}" transform="rotate(-35 ${f(-r*.32)} ${f(-r*.4)})" fill="#fff" opacity=".28"/>`}
 return s}
const hands=(r,cl)=>`<g class="${cl}"><path d="M0 ${f(r*.1)}L${f(-r*.03)} 0 0 ${f(-r*.62)} ${f(r*.03)} 0Z" fill="${CH}"/><circle cy="${f(-r*.48)}" r="${f(r*.035)}" fill="none" stroke="${CH}" stroke-width="1"/></g>`;
const handH=(r,cl)=>`<g class="${cl}"><path d="M0 ${f(r*.08)}L${f(-r*.045)} 0 0 ${f(-r*.42)} ${f(r*.045)} 0Z" fill="${BG}"/><circle r="${f(r*.05)}" fill="${GD2}"/></g>`;
const heart=(x,y,s,c)=>`<path d="M${f(x)} ${f(y+s*.9)}C${f(x-s*1.2)} ${f(y+s*.1)} ${f(x-s*.9)} ${f(y-s*.8)} ${f(x)} ${f(y-s*.25)}C${f(x+s*.9)} ${f(y-s*.8)} ${f(x+s*1.2)} ${f(y+s*.1)} ${f(x)} ${f(y+s*.9)}Z" fill="${c}"/>`;
const spade=(x,y,s,c)=>`<path d="M${f(x)} ${f(y-s*.9)}C${f(x-s*1.2)} ${f(y-s*.1)} ${f(x-s*.9)} ${f(y+s*.8)} ${f(x)} ${f(y+s*.25)}C${f(x+s*.9)} ${f(y+s*.8)} ${f(x+s*1.2)} ${f(y-s*.1)} ${f(x)} ${f(y-s*.9)}ZM${f(x)} ${f(y+s*.2)}L${f(x-s*.35)} ${f(y+s)}H${f(x+s*.35)}Z" fill="${c}"/>`;
function card(w,kind){const h=w*1.4,x=-w/2,y=-h/2;let s=`<rect x="${f(x+1.5)}" y="${f(y+2.5)}" width="${f(w)}" height="${f(h)}" rx="${f(w*.08)}" fill="${CH2}" opacity=".35"/>`;
 if(kind==='back')return s+`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(w*.08)}" fill="${BG}" stroke="${CR}" stroke-width="${f(w*.04)}"/><rect x="${f(x+w*.12)}" y="${f(y+w*.12)}" width="${f(w*.76)}" height="${f(h-w*.24)}" rx="${f(w*.04)}" fill="none" stroke="${GD}" stroke-width="${f(w*.02)}"/><path d="M0 ${f(y+w*.25)}L${f(w*.28)} 0 0 ${f(-y-w*.25)} ${f(-w*.28)} 0Z" fill="none" stroke="${GD}" stroke-width="${f(w*.025)}"/><circle r="${f(w*.09)}" fill="${GD}"/>`;
 const red=kind==='h',c=red?'#a8283d':CH;s+=`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(w*.08)}" fill="#fbf4e4" stroke="${CR2}" stroke-width="${f(w*.02)}"/>`;
 s+=`<text x="${f(x+w*.1)}" y="${f(y+w*.26)}" font-size="${f(w*.2)}" fill="${c}" font-family="Georgia,serif">${red?'A':'7'}</text>`+(red?heart(x+w*.18,y+w*.42,w*.08,c):spade(x+w*.18,y+w*.42,w*.08,c));
 s+=red?heart(0,0,w*.22,c):spade(-w*.18,-h*.22,w*.09,c)+spade(w*.18,-h*.22,w*.09,c)+spade(0,-h*.06,w*.09,c)+spade(-w*.18,h*.1,w*.09,c)+spade(w*.18,h*.1,w*.09,c)+spade(-w*.18,h*.26,w*.09,c)+spade(w*.18,h*.26,w*.09,c);
 return s}
function teapot(s){return `<g transform="scale(${f(s)})"><ellipse cx="0" cy="40" rx="44" ry="6" fill="${CH2}" opacity=".25"/>
<path d="M38 2C56-6 64-26 70-30 72-26 68-22 64-14 58-2 50 12 34 18Z" fill="${PK2}"/><path d="M66-29C68-31 72-31 72-28" stroke="${GD}" stroke-width="2" fill="none"/>
<path d="M-40-6C-62-12-66 18-42 20" fill="none" stroke="${PK2}" stroke-width="7" stroke-linecap="round"/><path d="M-40-6C-62-12-66 18-42 20" fill="none" stroke="${GD}" stroke-width="1.2" stroke-linecap="round"/>
<path d="M-40 4C-42-22-22-34 0-34 22-34 42-22 40 4 38 26 22 38 0 38-22 38-38 26-40 4Z" fill="${PK}"/>
<path d="M-40 4C-42-22-22-34 0-34 22-34 42-22 40 4" fill="none" stroke="${CR}" stroke-width="2" opacity=".5"/>
<path d="M-38 10C-20 18 20 18 38 10" stroke="${GD}" stroke-width="3" fill="none"/><path d="M-38 16C-20 24 20 24 38 16" stroke="${GD2}" stroke-width="1" fill="none"/>
<path d="M-24-32C-22-44 22-44 24-32Z" fill="${PK2}"/><path d="M-24-32H24" stroke="${GD}" stroke-width="2.4"/><circle cy="-46" r="6" fill="${GD}"/><circle cx="-2" cy="-48" r="2" fill="#fff" opacity=".6"/>
${K.rose(-8,-4,9,BG,'#c4505f',BG2)}${K.rose(10,4,6,'#c4505f',PK2,BG2)}${K.leaf(-18,2,12,-70,'#6f7f5a')}${K.leaf(16,10,9,80,'#6f7f5a')}
<ellipse cx="-20" cy="-18" rx="10" ry="5" transform="rotate(-30 -20 -18)" fill="#fff" opacity=".35"/></g>`}
function cup(s,tilt=0){return `<g transform="scale(${f(s)}) rotate(${tilt})"><ellipse cy="20" rx="34" ry="7" fill="${CR2}"/><ellipse cy="18" rx="34" ry="7" fill="#fbf4e4" stroke="${GD}" stroke-width="1.2"/>
<path d="M18-6C32-8 34 10 18 10" fill="none" stroke="${CR2}" stroke-width="5"/><path d="M-22-10C-22 8-12 18 0 18 12 18 22 8 22-10Z" fill="#fbf4e4"/>
<path d="M-22-10C-22 8-12 18 0 18 12 18 22 8 22-10" fill="none" stroke="${GD}" stroke-width="1.2"/><ellipse cy="-10" rx="22" ry="5" fill="#7a4a2a"/><ellipse cy="-10" rx="22" ry="5" fill="none" stroke="${GD}" stroke-width="1.4"/>
${heart(0,3,5,'#c4505f')}<path d="M-20-2C-10 2 10 2 20-2" stroke="${PK}" stroke-width="2" fill="none"/></g>`}
function door(w,h,c,ajar){const r=w/2;let s=`<path d="M${f(-r-6)} ${f(h)}V0A${f(r+6)} ${f(r+6)} 0 0 1 ${f(r+6)} 0V${f(h)}Z" fill="${GD2}"/>`;
 s+=ajar?`<path d="M${-r} ${h}V0A${r} ${r} 0 0 1 ${r} 0V${h}Z" fill="#fff4d2"/><path d="M${-r} ${h}V0A${r} ${r} 0 0 1 ${r} 0V${h}Z" fill="url(#djL)"/><path d="M${f(-r)} ${f(h)}V0C${f(-r)} ${f(-r*.8)} ${f(-r*.6)} ${f(-r)} ${f(-r*.45)} ${f(-r*.95)}V${f(h+8)}Z" fill="${c}"/>`
 :`<path d="M${-r} ${h}V0A${r} ${r} 0 0 1 ${r} 0V${h}Z" fill="${c}"/><path d="M${f(-r*.7)} ${f(h*.45)}V${f(h*.08)}A${f(r*.7)} ${f(r*.7)} 0 0 1 ${f(r*.7)} ${f(h*.08)}V${f(h*.45)}ZM${f(-r*.7)} ${f(h*.92)}V${f(h*.55)}H${f(r*.7)}V${f(h*.92)}Z" fill="none" stroke="${GD}" stroke-width="${f(w*.025)}" opacity=".7"/><circle cx="${f(r*.62)}" cy="${f(h*.5)}" r="${f(w*.05)}" fill="${GD}"/><path d="M${f(r*.62)} ${f(h*.55)}v${f(h*.05)}" stroke="${CH}" stroke-width="${f(w*.03)}"/>`;
 return s}
function books(s){const B=[[64,12,BG,GD],[56,10,BL2,CR],[70,14,'#5b6b45',GD],[50,9,PK2,CR]];let y=0,o='';
 B.forEach(([w,h,c,g],i)=>{const x=(i%2?6:-4);y-=h;o+=`<rect x="${x-w/2}" y="${y}" width="${w}" height="${h}" rx="2" fill="${c}"/><rect x="${x-w/2+4}" y="${y+2}" width="${w-8}" height="${h-4}" fill="#fbf4e4" opacity=".14"/><path d="M${x-w/2+8} ${y}v${h}M${x+w/2-8} ${y}v${h}" stroke="${g}" stroke-width="1.6"/><rect x="${x-8}" y="${y+h/2-2}" width="16" height="4" fill="${g}" opacity=".8"/>`});
 o+=`<g transform="translate(12 ${y-2}) rotate(-8)"><path d="M-34 0Q-18-8 0-2 18-8 34 0V-3Q18-12 0-6-18-12-34-3Z" fill="#fbf4e4"/><path d="M0-6V-2" stroke="${CR2}"/><path d="M-28-4Q-16-9-4-5M4-5Q16-9 28-4" stroke="${CH}" stroke-width=".5" opacity=".4" fill="none"/></g>`;
 o+=`<g transform="translate(-30 ${y+8}) rotate(-20)"><circle r="6" fill="none" stroke="${GD}" stroke-width="2.4"/><path d="M6 0H28M22 0V6M26 0V5" stroke="${GD}" stroke-width="2.4"/></g>`;
 return `<g transform="scale(${f(s)})"><ellipse cx="0" cy="2" rx="52" ry="6" fill="${CH2}" opacity=".35"/>${o}</g>`}
function stairs(n,s,c){let o='';for(let i=0;i<n;i++){const a=i*.5,x=Math.sin(a)*38,y=-i*16,sc=1-i*.035,w=34*sc;
 o+=`<path d="M${f(x-w/2)} ${f(y)}h${f(w)}l${f(8*sc)} -6h${f(-w)}Z" fill="${CR2}" opacity="${f(.9-i*.04)}"/><path d="M${f(x-w/2)} ${f(y)}h${f(w)}v${f(8*sc)}h${f(-w)}Z" fill="${c}" opacity="${f(.95-i*.04)}"/>`}
 return `<g transform="scale(${f(s)})"><path d="M-4 8V${-n*16}M8 8V${-n*16+30}" stroke="${c}" stroke-width="2" opacity=".5"/>${o}</g>`}
function tree(h,c,r){let s=`<path d="M-4 0C-6 ${f(-h*.3)} 6 ${f(-h*.5)} -2 ${f(-h*.75)}" stroke="${c}" stroke-width="${f(h*.06)}" fill="none" stroke-linecap="round"/>`;
 for(let i=0;i<5;i++){const y=-h*(.55+i*.1),dir=i%2?1:-1,l=h*(.35-i*.05);s+=`<path d="M0 ${f(y)}c${f(dir*l*.4)} ${f(-l*.2)} ${f(dir*l*.9)} ${f(l*.1)} ${f(dir*l)} ${f(-l*.4)}" stroke="${c}" stroke-width="${f(h*.025)}" fill="none" stroke-linecap="round"/><circle cx="${f(dir*l*.95)}" cy="${f(y-l*.45)}" r="${f(h*.035)}" fill="none" stroke="${c}" stroke-width="${f(h*.012)}"/>`}
 s+=`<circle cx="${f(-2)}" cy="${f(-h*.92)}" r="${f(h*.16)}" fill="${c}"/><circle cx="${f(h*.12)}" cy="${f(-h*.82)}" r="${f(h*.11)}" fill="${c}"/><circle cx="${f(-h*.13)}" cy="${f(-h*.8)}" r="${f(h*.1)}" fill="${c}"/>`;return s}
function vine(x0,y0,len,dir,sc,r){let s=`<path d="M${f(x0)} ${f(y0)}c${f(dir*20*sc)} ${f(-len*.3)} ${f(-dir*14*sc)} ${f(-len*.6)} ${f(dir*8*sc)} ${f(-len)}" stroke="#4d5a3a" stroke-width="${f(2.4*sc)}" fill="none"/>`;
 for(let i=0;i<7;i++){const t=i/6,x=x0+dir*Math.sin(t*5)*12*sc,y=y0-len*t;s+=K.leaf(x,y,(10+r()*6)*sc,dir*(50+r()*60)*(i%2?1:-1),i%2?'#6f7f5a':'#56663f');
  if(i%2===0)s+=K.rose(x+dir*8*sc,y-4*sc,(7+r()*5)*sc,i%4?BG:'#a8283d',i%4?'#c4505f':PK,BG2)}return s}

/* ---- сцена ---- */
const b_rabbit=()=>K.art('deja/characters/white-rabbit','-28 -110 56 114'),b_rabbit0=()=>`<path d="M-6-62C-12-80-12-98-6-104-1-98-1-80-2-64Z" fill="#f4f1ee"/><path d="M-6-66C-9-80-9-94-6-99-4-94-4-80-4-66Z" fill="#f2b8c2"/>
<path d="M4-62C8-82 16-94 22-96 22-88 14-76 8-62Z" fill="#e6e2e0"/><path d="M6-64C10-78 15-87 19-90 18-84 12-74 8-63Z" fill="#f2b8c2"/>
<path d="M-4-30L-5-4M5-30L6-4" stroke="#f4f1ee" stroke-width="6" stroke-linecap="round"/><ellipse cx="-8" cy="-2" rx="6" ry="2.6" fill="#ebe7e4"/><ellipse cx="8" cy="-2" rx="6" ry="2.6" fill="#ebe7e4"/>
<path d="M-12-30C-14-44-12-56-8-60H8C12-56 14-44 12-30Q0-24-12-30Z" fill="#f4f1ee"/>
<path d="M-11-34C-12-44-10-54-6-58H6C10-54 12-44 11-34L0-28Z" fill="#c8434c"/><path d="M3-58H6C10-54 12-44 11-34L4-30C6-40 6-50 3-58Z" fill="#a0303a"/><path d="M0-58V-30" stroke="#f4f1ee" stroke-width="2.4"/><circle cy="-48" r="1" fill="#e8c060"/><circle cy="-40" r="1" fill="#e8c060"/>
<path d="M-3-58q3 4 6 0" stroke="#5a7ab8" stroke-width="2.4" fill="none"/>
<ellipse cy="-66" rx="11" ry="10" fill="#f4f1ee"/><path d="M5-74A10 10 0 0 1 5-57 12 12 0 0 0 5-74Z" fill="#c8c0c0" opacity=".45"/>
<g class="kBl"><circle cx="-4.4" cy="-68" r="1.8" fill="#d8485a"/><circle cx="4.4" cy="-68" r="1.8" fill="#d8485a"/></g><path d="M-1.6-63.4h3.2L0-61.6Z" fill="#e88a9a"/><path d="M0-61.6v1.6M-6-62l-6-1M-6-61l-6 1.4M6-62l6-1M6-61l6 1.4" stroke="#b0a8a8" stroke-width=".6"/>
<path d="M-11-52C-18-48-18-40-10-38" stroke="#f4f1ee" stroke-width="4.6" fill="none" stroke-linecap="round"/><path d="M11-52C17-44 14-40 8-39" stroke="#f4f1ee" stroke-width="4.6" fill="none" stroke-linecap="round"/>
<path d="M-8-38Q-2-30 4-38" stroke="#d8a840" stroke-width=".8" fill="none"/><circle cx="-8" cy="-38" r="5.4" fill="#e8bc4a"/><circle cx="-8" cy="-38" r="4" fill="#fbf4dc"/><path d="M-8-38v-3M-8-38l2.4 1" stroke="#5a4030" stroke-width=".8"/><rect x="-9" y="-45" width="2" height="2" fill="#e8bc4a"/>`;;
const b_cat=(cl='')=>K.art('deja/characters/cheshire-cat','-56 -68 128 96'),b_cat0=(cl='')=>`<g class="${cl}"><path d="M-30 4C-34-8-24-16-10-16H14C26-16 30-8 28 4Q0 10-30 4Z" fill="#9a6ab8"/>
<path d="M-22-14q2 8 0 16M-12-16q2 9 0 18M-2-16q2 9 0 18M8-16q2 9 0 18M18-15q2 8 0 16" stroke="#e898c8" stroke-width="3.2" fill="none"/><path d="M10-16H14C26-16 30-8 28 4Q20 6 12 6C16-2 16-10 10-16Z" fill="#000" opacity=".12"/>
<path d="M-30 0C-44 2-50 14-44 22-40 28-32 26-34 20-38 22-42 18-40 12-38 6-34 4-30 4Z" fill="#9a6ab8"/><path d="M-41 14l5 1M-42 20l5-1" stroke="#e898c8" stroke-width="2.6"/>
<path d="M14-14C10-30 14-40 22-44 18-52 20-60 24-62L32-50C40-52 48-50 52-46L56-60C62-56 64-48 62-40 66-34 64-24 58-18 50-12 34-10 24-12Z" fill="#9a6ab8"/>
<path d="M24-58L30-50 26-50Z M54-56 53-46 50-48Z" fill="#f2a8d0"/><path d="M24-36l-8-2M24-32l-8 1M58-36l8-2M58-32l8 1" stroke="#e8d8f0" stroke-width=".7"/>
<path d="M30-46q4-2 6 2M46-48q4-2 6 2" stroke="#e898c8" stroke-width="2.4" fill="none"/>
<g class="kBl"><ellipse cx="34" cy="-38" rx="4" ry="3.4" fill="#e8e070"/><ellipse cx="50" cy="-38" rx="4" ry="3.4" fill="#e8e070"/><ellipse cx="34" cy="-38" rx="1" ry="3" fill="#2a1a30"/><ellipse cx="50" cy="-38" rx="1" ry="3" fill="#2a1a30"/></g>
<path d="M24-28Q42-14 62-28Q42-20 24-28Z" fill="#fff" stroke="#3a1a40" stroke-width="1.2"/><path d="M28-26v3M33-24v4M38-23v4M43-22v4M48-23v4M53-24v4M58-26v3" stroke="#3a1a40" stroke-width=".7"/><path d="M40-31h4l-2 2Z" fill="#f2a8d0"/></g>`;;
/* герои книги Кэрролла (по Тенниелу, общественное достояние): девочка, Шляпник */
const alice=()=>K.art('deja/characters/alice','-30 -104 60 108'),alice0=()=>K.kid({skin:'#f6d6bd',hair:'#eac46e',hs:'long',c:'#79a6dc',c2:'#5a84c0',puff:'#8fb6e6',apron:'#fbf8f0',leg:'#f4f1ea',shoe:'#2a2530',hat:'band',hatC:'#24202c',aL:[30,30],aR:[15,5],look:.4});
const hatter=()=>K.art('deja/characters/hatter','-30 -116 60 120'),hatter0=()=>K.kid({skin:'#f3d8c4',hair:'#c86a3a',hs:'spik',body:'coat',c:'#3e6a5a',c2:'#2c4e42',collar:'#f2e6d0',leg:'#d8c27a',shoe:'#2a2228',hat:'top',hatC:'#5a3e5e',aL:[150,-30],aR:[20,10],mouth:'o'});
const sh=(x,y,w)=>`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(w)}" ry="${f(w*.22)}" fill="#1a0f18" opacity=".35"/>`;
const at=(x,y,sc,body,cl='kSw')=>`<g transform="translate(${f(x)} ${f(y)}) scale(${f(sc)})"><g class="${cl}">${body}</g></g>`;
function deja(W,H,h){const r=K.rng(31),wide=W>560,u=Math.max(.8,Math.min(1.25,Math.min(W,H*.9)/400));
 const D=`<radialGradient id="djwg" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#f7dfa0"/><stop offset=".55" stop-color="${GD}"/><stop offset="1" stop-color="${GD2}"/></radialGradient><radialGradient id="djwv" r=".55"><stop offset=".7" stop-color="${CR}" stop-opacity="0"/><stop offset="1" stop-color="#b08a5a" stop-opacity=".45"/></radialGradient>`;
 let s=`<defs>${D}
<linearGradient id="djB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6e5363"/><stop offset=".28" stop-color="#4a3040"/><stop offset=".62" stop-color="${CH}"/><stop offset="1" stop-color="${CH2}"/></linearGradient>
<radialGradient id="djG" cx=".7" cy=".12" r=".7"><stop offset="0" stop-color="${PK}" stop-opacity=".75"/><stop offset=".5" stop-color="${PK2}" stop-opacity=".22"/><stop offset="1" stop-color="${PK2}" stop-opacity="0"/></radialGradient>
<radialGradient id="djL" cx=".5" cy=".7" r=".7"><stop offset="0" stop-color="#fff8dc"/><stop offset="1" stop-color="#e8b96a"/></radialGradient>
<radialGradient id="djH" r=".5"><stop offset="0" stop-color="#000"/><stop offset=".6" stop-color="${CH2}"/><stop offset="1" stop-color="${CH}" stop-opacity="0"/></radialGradient>
<pattern id="djP" width="56" height="70" patternUnits="userSpaceOnUse"><path d="M28 8C34 18 40 22 28 34 16 22 22 18 28 8ZM28 34V50M20 44C24 40 32 40 36 44M0 43C6 53 12 57 0 69M56 43C50 53 44 57 56 69" fill="none" stroke="${PK}" stroke-width=".9"/><circle cx="28" cy="58" r="2" fill="${PK}"/></pattern>
<linearGradient id="djF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${CH2}" stop-opacity="0"/><stop offset="1" stop-color="${CH2}"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#djB)"/><rect width="${W}" height="${H}" fill="url(#djP)" opacity=".09"/><rect width="${W}" height="${H}" fill="url(#djG)"/>`;
 /* раскладка: на телефоне всё волшебное — в верхней полосе над заголовком, ниже только тёмный пол;
    на широком экране горизонт ниже, чаепитие стоит на полу */
 const hz=wide?H*.36:Math.min(H*.36,262*u);
 /* дальний план: странный лес на горизонте */
 let tr='';for(let i=0;i<Math.round(W/24);i++){const x=i*24+r()*14,th=(wide?40+r()*50:26+r()*30)*u;tr+=`<g transform="translate(${f(x)} ${f(hz+4)})">${tree(th,i%3?'#3d2a33':'#4a3240',r)}</g>`}
 s+=`<g opacity=".85">${tr}</g><rect y="${f(hz-24)}" width="${W}" height="48" fill="${PK}" opacity=".08"/>`;
 /* шахматный пол в перспективе */
 const fy=hz+6,vx=wide?W*.38:W*.55;let fl='';const rows=9,cols=14;
 for(let j=0;j<rows;j++){const t0=Math.pow(j/rows,1.8),t1=Math.pow((j+1)/rows,1.8),y0=fy+(H-fy)*t0,y1=fy+(H-fy)*t1;
  for(let i=-cols;i<cols;i++){if((i+j)&1)continue;const xa=k=>vx+(i+k)*(18+t0*W*.12),xb=k=>vx+(i+k)*(18+t1*W*.12);fl+=`<path d="M${f(xa(0))} ${f(y0)}L${f(xa(1))} ${f(y0)} ${f(xb(1))} ${f(y1)} ${f(xb(0))} ${f(y1)}Z"/>`}}
 s+=`<rect y="${f(fy)}" width="${W}" height="${f(H-fy)}" fill="${CR2}" opacity="${wide?.16:.1}"/><g fill="${CH2}" opacity="${wide?.55:.5}">${fl}</g><rect y="${f(fy)}" width="${W}" height="${f(H-fy)}" fill="url(#djF)" opacity="${wide?.3:.55}"/>`;
 /* кроличья нора: воронка в полу */
 const hx=wide?W*.24:W*.3,hy=wide?fy+(H-fy)*.42:H*.84,hw=(wide?120:90)*u;
 s+=`<ellipse cx="${f(hx)}" cy="${f(hy)}" rx="${f(hw)}" ry="${f(hw*.32)}" fill="#3a2a1f"/>`;
 for(let i=0;i<6;i++)s+=`<ellipse cx="${f(hx+i*1.5)}" cy="${f(hy+i*2)}" rx="${f(hw*(1-i*.15))}" ry="${f(hw*.32*(1-i*.15))}" fill="none" stroke="${i%2?PK2:GD2}" stroke-width="${f(1.2*u)}" opacity="${f(.55-i*.06)}"/>`;
 s+=`<ellipse cx="${f(hx+8)}" cy="${f(hy+10)}" rx="${f(hw*.35)}" ry="${f(hw*.11)}" fill="url(#djH)"/>`;
 for(let i=0;i<18;i++){const a=r()*Math.PI*2,x=hx+Math.cos(a)*hw*1.02,y=hy+Math.sin(a)*hw*.33;s+=`<path d="M${f(x)} ${f(y)}q${f((r()-.5)*5)} ${f(-6*u)} ${f((r()-.5)*7)} ${f(-(8+r()*8)*u)}" stroke="${r()<.5?'#5b6b45':'#78885a'}" stroke-width="1.4" fill="none"/>`}
 /* лестница в никуда */
 s+=`<g transform="translate(${f(wide?W*.9:W*.07)} ${f(hz+2)}) scale(${f(u*(wide?1.1:.66))})" opacity=".85">${stairs(wide?14:12,1,BL2)}</g>`;
 /* двери: одна приоткрытая со светом, маленькие на разной высоте */
 const dx=wide?W*.5:W*.27,dh=(wide?96:70),dw=(wide?52:38);
 s+=`<g transform="translate(${f(dx)} ${f(hz-dh*u)}) scale(${f(u)})"><ellipse cy="${dh}" rx="${dw*.8}" ry="5" fill="${CH2}" opacity=".5"/><path d="M${-dw/2} ${dh}L${-dw*1.4} ${dh+40}H${dw*1.4}L${dw/2} ${dh}Z" fill="#fff4d2" opacity=".14"/>${door(dw,dh,BL2,1)}</g>`;
 s+=`<g transform="translate(${f(dx+(wide?70:40)*u)} ${f(hz-22*u)}) scale(${f(u*.6)})">${door(20,36,BG,0)}</g>`;
 s+=`<g transform="translate(${f(wide?W*.06:W*.44)} ${f(wide?H*.18:hz-118*u)}) scale(${f(u*(wide?1:.55))}) rotate(-12)">${door(28,52,'#5b6b45',0)}</g>`;
 /* большие часы-луна */
 const wx=wide?W*.67:W-72*u,wy=wide?H*.19:142*u,wr=(wide?60:64)*u;
 s+=`<circle cx="${f(wx)}" cy="${f(wy)}" r="${f(wr*1.9)}" fill="${PK}" opacity=".12"/><path d="M${f(wx)} ${f(wy-wr-30)}C${f(wx-20)} ${f(wy-wr-80)} ${f(wx+30)} ${f(wy-wr-120)} ${f(wx+10)} -10" stroke="${GD}" stroke-width="${f(2*u)}" stroke-dasharray="${f(5*u)} ${f(3*u)}" fill="none"/>
<g transform="translate(${f(wx)} ${f(wy)}) rotate(8)">${watch(wr,'dj')}</g>`;
 /* розы по краю */
 s+=`<g>${vine(W-4,H*.96,H*(wide?.5:.34),-1,u,r)}${vine(6,H*.99,H*(wide?.36:.2),1,u*.9,r)}</g>`;
 /* чаепитие */
 let tx,ty;
 if(wide){tx=W*.68;ty=hz+50*u;
 s+=`<g transform="translate(${f(tx)} ${f(ty)})"><ellipse cy="${f(36*u)}" rx="${f(96*u)}" ry="${f(14*u)}" fill="${CH2}" opacity=".5"/><path d="M${f(-90*u)} 0H${f(90*u)}L${f(80*u)} ${f(10*u)}H${f(-80*u)}Z" fill="#fbf4e4"/><path d="M${f(-90*u)} 0H${f(90*u)}" stroke="${PK}" stroke-width="${f(2*u)}"/>${Array.from({length:9},(_,i)=>`<path d="M${f((-80+i*20)*u)} ${f(10*u)}q${f(10*u)} ${f(8*u)} ${f(20*u)} 0" fill="#fbf4e4"/>`).join('')}<path d="M${f(-60*u)} ${f(10*u)}V${f(40*u)}M${f(60*u)} ${f(10*u)}V${f(40*u)}" stroke="${CH}" stroke-width="${f(4*u)}"/>
<g transform="translate(${f(-30*u)} ${f(-36*u)}) rotate(-14)">${teapot(.62*u)}</g><g transform="translate(${f(44*u)} ${f(-12*u)})">${cup(.55*u)}</g><g transform="translate(${f(14*u)} ${f(-8*u)})">${cup(.4*u,-8)}</g></g>`;
 tx+=44*u;ty-=22*u}
 else{/* чайник летит и сам наливает чай в чашку, которая тоже летит */
  const px=W*.52,py=hz-150*u;
  s+=`<g transform="translate(${f(px)} ${f(py)}) rotate(-24)">${teapot(.5*u)}</g><path d="M${f(px+34*u)} ${f(py-8*u)}C${f(px+44*u)} ${f(py+10*u)} ${f(px+40*u)} ${f(py+40*u)} ${f(px+42*u)} ${f(py+62*u)}" stroke="#a0643a" stroke-width="${f(3*u)}" fill="none" stroke-linecap="round" opacity=".9"/>
<g transform="translate(${f(px+44*u)} ${f(py+76*u)}) rotate(6)">${cup(.48*u)}</g>`;
  tx=px+44*u;ty=py+66*u}
 /* книги внизу */
 s+=`<g transform="translate(${f(wide?W*.1:W*.82)} ${f(H-18*u)})">${books(u*(wide?1.1:.9))}</g>`;
 /* летящая чашка у часов */
 if(wide)s+=`<g transform="translate(${f(wx-wr*1.5)} ${f(wy+wr*.7)}) rotate(-24)">${cup(.5*u)}</g>`;
 s+=`<rect width="${W}" height="${H}" fill="url(#djV)" opacity="0"/>`;
 /* ---- живой слой ---- */
 let fx=`<g transform="translate(${f(wx)} ${f(wy)}) rotate(8)">${handH(wr,'djHh')}${hands(wr,'djHm')}<circle r="${f(wr*.04)}" fill="${GD}"/></g>`;
 /* пар над чашкой и чайником */
 fx+=`<g fill="none" stroke="#fbf4e4" stroke-width="${f(1.6*u)}" stroke-linecap="round" opacity=".55"><path class="djSt" d="M${f(tx)} ${f(ty)}c-4-6 4-10 0-16s4-10 0-16"/><path class="djSt" style="animation-delay:-1.4s" d="M${f(tx+6*u)} ${f(ty)}c-4-6 4-10 0-16s4-10 0-16"/></g>`;
 /* падающие карты */
 const kinds=['h','s','back'];for(let i=0;i<(wide?7:5);i++){const x=W*(.05+r()*.9),w=(16+r()*10)*u;
  fx+=`<g transform="translate(${f(x)} -40)"><g class="djCd" style="animation-delay:-${f(r()*18)}s;animation-duration:${f(16+r()*10)}s"><g transform="rotate(${f((r()-.5)*40)})">${card(w,kinds[i%3])}</g></g></g>`}
 /* искры-пылинки */
 for(let i=0;i<(wide?22:14);i++)fx+=K.spark(r()*W,r()*H*.7,(2+r()*3)*u,i%3?'#f7dfa0':PK,'djTw" style="animation-delay:-'+f(r()*4)+'s');
 /* герои: девочка, Белый Кролик с часами, Чеширский кот (тает и проявляется), на широком — Шляпник у стола */
 {const ay=hz+(wide?22:18)*u,as=(wide?1.3:1.08)*u,ax=wide?W*.42:W*.47,rx=wide?W*.33:W*.15,rs=(wide?1.02:.8)*u;
 fx+=sh(ax,ay,16*as)+sh(rx,ay-2*u,14*rs)+at(rx,ay-2*u,rs,b_rabbit())+at(ax,ay,as,alice());
 fx+=`<g transform="translate(${f(wide?W*.22:W*.03)} ${f(wide?H*.16:hz-122*u)}) scale(${f((wide?1:.62)*u)})"><g class="djCh">${b_cat()}</g></g>`;
 if(wide)fx+=at(W*.77,hz+42*u,1.2*u,hatter())}
 return [s,h.rm?fx.replace(/class="dj\w+"/g,''):fx]}

/* ---- для интерфейса: маленькие рисунки в data:URI ---- */
const D0=`<defs><radialGradient id='cg' cx='.35' cy='.3' r='.8'><stop offset='0' stop-color='#f7dfa0'/><stop offset='.55' stop-color='${GD}'/><stop offset='1' stop-color='${GD2}'/></radialGradient><radialGradient id='cv' r='.55'><stop offset='.7' stop-color='${CR}' stop-opacity='0'/><stop offset='1' stop-color='#b08a5a' stop-opacity='.45'/></radialGradient></defs>`;
const uWatch=K.uri(D0+`<g transform='translate(50 56)'>${watch(38,'c')}${handH(38,'')}${hands(38,'')}</g>`,'0 0 100 100');
const uCard=K.uri(`<g transform='translate(40 50) rotate(12)'>${card(44,'h')}</g>`,'0 0 80 100');
const uCup=K.uri(`<g transform='translate(50 50)'>${cup(1.1)}</g>`,'0 0 100 90');
const uBooks=K.uri(`<g transform='translate(60 92)'>${books(1)}</g>`,'0 0 120 100');
const uKey=K.uri(`<g fill='none' stroke='${GD}' stroke-width='3'><circle cx='14' cy='14' r='9'/><circle cx='14' cy='14' r='4'/><path d='M23 14H60M50 14v8M56 14v6'/></g>`,'0 0 64 28');
const uRule=K.uri(`<path d='M2 7H70M90 7H158' stroke='${BG}' stroke-width='1' opacity='.6'/><path d='M60 7c4-5 10-5 12 0-2 5-8 5-12 0M100 7c-4-5-10-5-12 0 2 5 8 5 12 0' fill='none' stroke='${BG}' stroke-width='1'/><circle cx='80' cy='7' r='5.5' fill='none' stroke='${GD2}' stroke-width='1.2'/><path d='M80 7V3.6M80 7l2.4 1.4' stroke='${BG}' stroke-width='1'/>`,'0 0 160 14');
const uVine=K.uri(vine(110,128,120,-1,1,K.rng(5)),'0 0 120 130');
const uBrand=K.uri(D0+`<g transform='translate(12 13.5)'><circle r='9' fill='url(#cg)'/><circle r='7' fill='${CR}'/><path d='M0 0V-5M0 0l3 2' stroke='${CH}' stroke-width='1.4'/><circle cy='-11' r='2' fill='none' stroke='${GD}'/></g>`,'0 0 24 26');
const emp=K.uri(`<path d='M-16-6C-16 8-8 14 0 14S16 8 16-6ZM14-2C22-3 22 8 14 7' fill='none' stroke='#000' stroke-width='2.6'/><path d='M-20 17H20' stroke='#000' stroke-width='2.6' stroke-linecap='round'/><path d='M-6-12c-3-4 3-6 0-10M4-12c-3-4 3-6 0-10' fill='none' stroke='#000' stroke-width='2' stroke-linecap='round'/>`,'-24 -24 48 48');
const tp='0 3px,8% 0,17% 2px,31% 0,46% 3px,60% 0,74% 2px,88% 0,100% 2px,100% calc(100% - 2px),91% 100%,77% calc(100% - 3px),63% 100%,48% calc(100% - 2px),33% 100%,19% calc(100% - 3px),6% 100%,0 calc(100% - 2px)';

const M={
font:'Alice',
css:K.skin('deja',{
 vars:`--ib:${CR};--mb:#dcc6b8;--inbg:#fbf4e4;--shbg:#f3e6cc;--soft:#f3e6cc;--softink:${CH};--fn:Alice,Georgia,serif;--fns:1.06;--chip:#3b2420aa;--shelf:#7a5a4a;--shelf2:#4a3028;--emp:${emp}`,
 body:`background:${CH2}`,ht:236,htd:232,
 surf:`background:radial-gradient(130% 90% at 50% 40%,transparent 55%,#b0805a2e),#f6ead2 var(--grain);color:${CH};border-radius:3px;box-shadow:inset 0 0 0 7px #f6ead2,inset 0 0 0 8px ${BG}66,inset 0 0 0 10px #f6ead2,inset 0 0 0 11px ${GD}88,0 22px 36px -22px #000e`,
 pad:'26px 22px',ink:CH,head:BG2,
 corner:[uWatch,56,56,'right:-4px;top:-18px;transform:rotate(10deg)'],cornerSpan:'top:-30px',
 corner2:uCard,corner3:uCup,
 foot:[uVine,84,92,'right:6px;bottom:6px;opacity:.38'],foot2:uBooks,
 rule:[uRule,150,13],
 btn:`background:linear-gradient(${BG},${BG2});color:${CR};box-shadow:inset 0 0 0 1.5px ${GD}aa,0 8px 18px -10px #000c;border-radius:999px`,
 ghost:`background:transparent;color:${BG};box-shadow:inset 0 0 0 1.5px ${BG}`,
 chip:`background:#2a1712b3;color:${CR};box-shadow:inset 0 0 0 1px ${GD}66`,
 chipIn:`background:#fffaf0;color:${CH};box-shadow:inset 0 0 0 1px ${CR2}`,
 chipOn:`background:linear-gradient(#fbf0d6,#ead2a6);color:${BG2};box-shadow:0 0 0 1.5px ${GD},0 6px 18px -8px ${GD}`,
 bar:`linear-gradient(90deg,${PK2},${BG})`,track:'#3b242022',acc:BG,road:'#f3e6cc77',
 field:`background:#fffaf0;color:${CH};border-color:${CR2}`,
 brand:uBrand,
 qt:`background:#f3e6cc var(--grain);color:${CH};clip-path:polygon(${tp});border-radius:0;box-shadow:none;padding:34px 96px 24px 22px`,
 dcf:`background:repeating-linear-gradient(45deg,transparent 0 13px,#c9a45c33 13px 14px),repeating-linear-gradient(-45deg,transparent 0 13px,#c9a45c33 13px 14px),${BG};color:${CR};box-shadow:inset 0 0 0 6px ${BG},inset 0 0 0 7px ${GD}`,
 pin:`background:#f6ead2;color:${CH};box-shadow:inset 0 0 0 1px ${GD}`,
 extra:`[data-w=deja] h1{letter-spacing:-.01em;text-shadow:0 2px 18px #24140f}
[data-w=deja] .hero .sub,[data-w=deja] .hero p{text-shadow:0 1px 10px #24140f}
[data-w=deja] .qt::after{content:"";position:absolute;right:8px;top:50%;width:84px;height:84px;transform:translateY(-50%) rotate(-8deg);background:${uWatch} center/contain no-repeat}
[data-w=deja] .qt .qr{z-index:2}
[data-w=deja] .card .yb,[data-w=deja] .goal .pbar{background:#3b242018}
[data-w=deja] .ck{color:${PK2}}[data-w=deja] .ck .s{fill:${BG}}[data-w=deja] .ck .e{fill:${GD}}
[data-w=deja] .empty{color:#6b5040}
[data-w=deja] .sec>.empty,[data-w=deja] .hero .empty{color:#dcc6b8}
@media(max-width:420px){[data-w=deja] .qt{padding-right:80px}[data-w=deja] .qt::after{width:66px;height:66px}}`,
 anim:`.djCh{animation:djCh 12s ease-in-out infinite}@keyframes djCh{0%,30%,100%{opacity:1}50%,62%{opacity:.08}}
.djHm{animation:djRot 60s linear infinite reverse}.djHh{animation:djRot 720s linear infinite reverse}@keyframes djRot{to{transform:rotate(360deg)}}
.djCd{animation:djCd 20s linear infinite}@keyframes djCd{0%{transform:translate(0,0) rotate(0);opacity:0}8%{opacity:.95}90%{opacity:.9}100%{transform:translate(-40px,110vh) rotate(260deg);opacity:0}}
.djSt{animation:djSt 3.4s ease-in-out infinite}@keyframes djSt{0%{opacity:0;transform:translateY(4px)}40%{opacity:.8}100%{opacity:0;transform:translateY(-14px)}}
.djTw{transform-box:fill-box;transform-origin:center;animation:djTw 3.6s ease-in-out infinite}@keyframes djTw{50%{opacity:.2;transform:scale(.6)}}
@media(prefers-reduced-motion:reduce){.djHm,.djHh,.djCd,.djSt,.djTw,.djCh{animation:none}}`
}),
scene(W,H,h){return h.rit?deja(W,H,h)[0]:''},
bg(W,H,h){return deja(W,H,h)},
card(W,H,h){return deja(W,H,h)},
chk:'<circle class="o" cx="14" cy="14" r="10"/><path class="s" d="M14 24C5 18 3.4 12 6.6 8.6 9.2 6 12.6 7 14 9.6 15.4 7 18.8 6 21.4 8.6 24.6 12 23 18 14 24Z"/><g class="e"><circle cx="14" cy="14" r="12.6" fill="none" stroke="#c9a45c" stroke-width="1"/><circle cx="14" cy="1.4" r="1.2" fill="#c9a45c"/></g>',
cells:`<symbol id="yc0" viewBox="0 0 20 20"><circle cx="10" cy="10" r="5" fill="none" stroke="#c9a45c" stroke-opacity=".45" stroke-width="1"/></symbol>
<symbol id="yc1" viewBox="0 0 20 20"><circle cx="10" cy="10" r="6" fill="#f3e6cc" stroke="#c9a45c" stroke-width="1"/><path d="M10 10V6" stroke="#3b2420" stroke-width="1.2"/></symbol>
<symbol id="yc2" viewBox="0 0 20 20"><path d="M10 16C4 12 3.4 8 6 6.2 7.8 5 9.4 6 10 7.4 10.6 6 12.2 5 14 6.2 16.6 8 16 12 10 16Z" fill="#c4505f"/></symbol>
<symbol id="yc3" viewBox="0 0 20 20"><circle cx="10" cy="10" r="7" fill="#7a2335"/><circle cx="10" cy="10" r="4.4" fill="#d8a3a0"/><circle cx="10" cy="10" r="2" fill="#7a2335"/><circle cx="10" cy="10" r="8.4" fill="none" stroke="#c9a45c" stroke-width="1"/></symbol>
<symbol id="ycf" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1" fill="#c9a45c" opacity=".5"/></symbol>`
};
(self.MW=self.MW||{}).deja=M;self.MWready&&self.MWready('deja');
});
if(!self.MWK&&!document.querySelector('script[src="w/kit.js"]')){const s=document.createElement('script');s.src='w/kit.js';document.head.appendChild(s)}
