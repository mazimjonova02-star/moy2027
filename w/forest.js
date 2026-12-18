/* Мир «Чаща» — тихая лесная долина летним вечером (по настроению долины Туве Янссон, без её персонажей).
   Десять рисунков-мотивов: долина, уютный дом, лодка на реке, мостик, фонарь, грибные поляны, деревья,
   звёздное небо, деревянный домик на сваях, осенняя тропинка. Свой житель — Шуршик с фонариком на мостике. */
(self.MWQ=self.MWQ||[]).push(K=>{
const f=K.f;
const FG='#2f5a3c',FG2='#1f3d2b',MS='#7d9a4e',CR='#f4ecd8',BL='#8fa9bf',BL2='#5f7d96',BR='#7a5236',BR2='#4e3322',YL='#e2c46a',YL2='#c9a24a',RD='#b4533a';

/* ---- мотивы ---- */
function spruce(h,c){let s=`<path d="M0 0V${f(-h*.15)}" stroke="${BR2}" stroke-width="${f(h*.05)}"/>`;for(let i=0;i<4;i++){const y=-h*(.12+i*.22),w=h*(.34-i*.07);s+=`<path d="M${f(-w)} ${f(y)}L0 ${f(y-h*.36)} ${f(w)} ${f(y)}Q0 ${f(y-h*.05)} ${f(-w)} ${f(y)}Z" fill="${c}"/>`}return s}
function birch(h,c){let s=`<path d="M0 0C${f(h*.02)} ${f(-h*.4)} ${f(-h*.02)} ${f(-h*.7)} 0 ${f(-h*.95)}" stroke="#e9e4d4" stroke-width="${f(h*.045)}" fill="none"/>`;for(let i=0;i<5;i++)s+=`<path d="M${f(-h*.02)} ${f(-h*(.15+i*.15))}h${f(h*.03)}" stroke="#3a3a30" stroke-width="${f(h*.012)}"/>`;
 return s+`<ellipse cx="${f(-h*.08)}" cy="${f(-h*.82)}" rx="${f(h*.2)}" ry="${f(h*.17)}" fill="${c}"/><ellipse cx="${f(h*.1)}" cy="${f(-h*.92)}" rx="${f(h*.17)}" ry="${f(h*.15)}" fill="${c}" opacity=".9"/><ellipse cx="${f(h*.02)}" cy="${f(-h*1.02)}" rx="${f(h*.13)}" ry="${f(h*.1)}" fill="${c}" opacity=".85"/>`}
function shroom(s,cap,dots){return `<g transform="scale(${f(s)})"><path d="M-4 0C-5-6-4-12-3-14H3C4-12 5-6 4 0Z" fill="#efe6d0"/><path d="M-3-12C-1-10 1-10 3-12" stroke="#d6c9a8" fill="none"/><path d="M-13-12C-13-22-6-26 0-26 6-26 13-22 13-12Q0-9-13-12Z" fill="${cap}"/>${dots?'<circle cx="-6" cy="-18" r="1.8" fill="#f4ecd8"/><circle cx="2" cy="-22" r="1.5" fill="#f4ecd8"/><circle cx="7" cy="-16" r="1.6" fill="#f4ecd8"/><circle cx="-1" cy="-15" r="1.1" fill="#f4ecd8"/>':''}<path d="M-10-14C-6-20 0-23 5-23" stroke="#fff" stroke-width="1.2" opacity=".3" fill="none"/></g>`}
function lantern(s){return `<g transform="scale(${f(s)})"><path d="M-7-10H7L5-16H-5Z" fill="${BR2}"/><circle cy="-19" r="3" fill="none" stroke="${BR2}" stroke-width="1.5"/><rect x="-7" y="-10" width="14" height="18" rx="2" fill="#ffe4a0"/><path d="M-7-10V8M7-10V8M0-10V8" stroke="${BR2}" stroke-width="1.3"/><path d="M-8 8H8L6 12H-6Z" fill="${BR2}"/><path d="M0 4C-2.5 1-2-2.5 0-5 2-2.5 2.5 1 0 4Z" fill="#f0a238"/></g>`}
function house(s){/* приземистый каменно-деревянный дом с мшистой крышей и круглой дверью */
 return `<g transform="scale(${f(s)})"><ellipse cy="2" rx="62" ry="8" fill="${FG2}" opacity=".5"/>
<path d="M-46 0V-40H46V0Z" fill="#cdbf9e"/><path d="M-46-40H46V0H-46Z" fill="none" stroke="${BR2}" stroke-width="1.5"/>
${[-30,-10,10,30].map(x=>`<path d="M${x} -40V0" stroke="#b5a582" stroke-width="1"/>`).join('')}
<path d="M-46-20H46" stroke="#b5a582" stroke-width="1"/>
<path d="M-58-36C-50-74-20-96 0-96 20-96 50-74 58-36Q0-46-58-36Z" fill="#5f7a3e"/><path d="M-58-36C-50-74-20-96 0-96" fill="none" stroke="#7d9a4e" stroke-width="4" stroke-linecap="round"/>
${[[-34,-50],[-14,-70],[18,-62],[36,-46],[0,-86]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="9" ry="5" fill="#8fae5a" opacity=".8"/>`).join('')}
<rect x="22" y="-104" width="12" height="30" fill="#8a7a62"/><rect x="20" y="-108" width="16" height="6" fill="#6e604c"/>
<path d="M-12 0V-18A12 12 0 0 1 12-18V0Z" fill="${BR}"/><path d="M-12 0V-18A12 12 0 0 1 12-18V0" fill="none" stroke="${BR2}" stroke-width="2"/><circle cx="7" cy="-10" r="1.6" fill="${YL}"/>
<circle cx="-30" cy="-22" r="8" fill="#ffe4a0"/><circle cx="-30" cy="-22" r="8" fill="none" stroke="${BR2}" stroke-width="2.4"/><path d="M-30-30V-14M-38-22H-22" stroke="${BR2}" stroke-width="1.4"/>
<circle cx="30" cy="-22" r="8" fill="#ffe4a0"/><circle cx="30" cy="-22" r="8" fill="none" stroke="${BR2}" stroke-width="2.4"/><path d="M30-30V-14M22-22H38" stroke="${BR2}" stroke-width="1.4"/>
<path d="M-34-12h8v4h-8zM26-12h8v4h-8z" fill="${RD}"/><circle cx="-31" cy="-12" r="2" fill="${RD}"/><circle cx="31" cy="-12" r="2" fill="#e9a0b4"/></g>`}
function hut(s){/* деревянный домик на сваях у воды */
 return `<g transform="scale(${f(s)})"><path d="M-18 0V18M18 0V18M0 0V20" stroke="${BR2}" stroke-width="3"/><path d="M-24 0H24V-26H-24Z" fill="${BR}"/>${[-18,-12,-6,0,6,12,18].map(x=>`<path d="M${x} 0V-26" stroke="${BR2}" stroke-width=".8"/>`).join('')}
<path d="M-30-24L0-46 30-24Z" fill="${BR2}"/><path d="M-30-24L0-46 30-24" fill="none" stroke="#6e5a3c" stroke-width="2"/><rect x="-6" y="-18" width="12" height="10" fill="#ffe4a0"/><path d="M0-18V-8M-6-13H6" stroke="${BR2}" stroke-width="1.2"/><path d="M24-8H40" stroke="${BR2}" stroke-width="2.4"/></g>`}
function boat(s){return `<g transform="scale(${f(s)})"><path d="M-34-6H34L26 6H-26Z" fill="${RD}"/><path d="M-34-6H34" stroke="#f4ecd8" stroke-width="2"/><path d="M-26 6H26" stroke="#7a2e1e" stroke-width="2"/><path d="M-14-6L-20 2M10-6L14 2" stroke="#7a2e1e" stroke-width="1.2"/><path d="M18-6V-30" stroke="${BR2}" stroke-width="1.6"/><path d="M18-30H24" stroke="${BR2}" stroke-width="1.6"/><g transform="translate(24 -22) scale(.5)">${lantern(1)}</g><path d="M-36-2L-56 10" stroke="${BR}" stroke-width="2"/></g>`}
function bridge(w,s){const h=w*.28;return `<g transform="scale(${f(s)})"><path d="M${-w/2} 0Q0 ${-h*2} ${w/2} 0" fill="none" stroke="${BR2}" stroke-width="7"/><path d="M${-w/2} 0Q0 ${-h*2} ${w/2} 0" fill="none" stroke="${BR}" stroke-width="4"/>
${Array.from({length:9},(_,i)=>{const t=(i+.5)/9,x=-w/2+w*t,y=-4*h*t*(1-t)*2/2*2;return `<path d="M${f(x)} ${f(y)}v${f(-h*.7)}" stroke="${BR2}" stroke-width="2"/>`}).join('')}
<path d="M${-w/2} ${f(-h*.7)}Q0 ${f(-h*2.7)} ${w/2} ${f(-h*.7)}" fill="none" stroke="${BR}" stroke-width="2.4"/></g>`}
function critter(s){/* Шуршик: круглый пушистый лесной житель с фонариком */
 return `<g transform="scale(${f(s)})"><ellipse cy="1" rx="11" ry="3" fill="#000" opacity=".25"/><path d="M-11 0C-14-14-8-24 0-24 8-24 14-14 11 0Z" fill="#8c7a6a"/><path d="M-9-2C-11-12-6-20 0-20" stroke="#a8978a" stroke-width="2" fill="none"/>
<path d="M-7-22L-9-30-3-25M7-22 9-30 3-25" fill="#8c7a6a"/><ellipse cx="-4" cy="-14" rx="3.4" ry="4" fill="#fff"/><ellipse cx="4" cy="-14" rx="3.4" ry="4" fill="#fff"/><circle cx="-3.4" cy="-13.4" r="2" fill="#2a2420"/><circle cx="4.6" cy="-13.4" r="2" fill="#2a2420"/><circle cx="-2.8" cy="-14.2" r=".7" fill="#fff"/><circle cx="5.2" cy="-14.2" r=".7" fill="#fff"/>
<path d="M-2-8Q0-6 2-8" stroke="#2a2420" fill="none" stroke-width=".9"/><path d="M8-6L16-12" stroke="#8c7a6a" stroke-width="3" stroke-linecap="round"/><g transform="translate(17 -6) scale(.42)">${lantern(1)}</g></g>`}

/* ---- сцена ---- */
const b_hedge=()=>`<path d="M-18 0C-22-14-14-26 0-26 12-26 20-18 20-8L22 0Z" fill="#7a5a44"/>${[...Array(9)].map((_,i)=>`<path d="M${-16+i*4}-${f(14+Math.sin(i/8*3.1)*10)}l${-4} -7 6 4Z" fill="#5a4030"/>`).join('')}
<path d="M10-22C20-22 28-14 30-8L34-6 30-2H12Z" fill="#e8c8a4"/><circle cx="34" cy="-6" r="2" fill="#3a2a2a"/><g class="kBl"><circle cx="22" cy="-14" r="1.6" fill="#2a1a1a"/></g><circle cx="20" cy="-9" r="2.2" fill="#ef8f8f" opacity=".45"/>
<path d="M8-20C12-14 16-12 22-12" stroke="#c8443a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M10-15l-4 10 4 0 2-8" fill="#c8443a"/><path d="M8-12h4M7-8h4" stroke="#f2d8a0" stroke-width=".9"/>
<path d="M-6 0v-4M10 0v-4" stroke="#5a4030" stroke-width="3" stroke-linecap="round"/>
<path d="M-2-6h14l-2 7H0Z" fill="#c8954e"/><path d="M0-6Q5-16 10-6" stroke="#9a6a34" stroke-width="1.4" fill="none"/><circle cx="3" cy="-7" r="2.2" fill="#d8443a"/><circle cx="7" cy="-7.4" r="2" fill="#e8a83a"/>`;;
const b_shroom=()=>`<path d="M8-22L30-44" stroke="#8a6a42" stroke-width="1.4"/><path d="M30-44Q40-30 36-4" stroke="#e8e0c8" stroke-width=".6" fill="none" opacity=".7"/>
<path d="M-8 0C-10-10-8-20 0-20 8-20 10-10 8 0Z" fill="#f0e2c4"/><path d="M3-20C8-18 10-10 8 0H3C5-8 5-14 3-20Z" fill="#d8c6a2"/>
<path d="M-18-18C-18-30-8-36 0-36 10-36 18-30 18-18Q0-14-18-18Z" fill="#c8443a"/><path d="M6-35C14-32 18-26 18-18Q12-16.6 8-16.4C10-24 9-30 6-35Z" fill="#a0302a"/><circle cx="-8" cy="-28" r="2.6" fill="#f7efe0"/><circle cx="4" cy="-31" r="2" fill="#f7efe0"/><circle cx="11" cy="-24" r="1.8" fill="#f7efe0"/><circle cx="-13" cy="-21" r="1.5" fill="#f7efe0"/>
<g class="kBl"><circle cx="-3" cy="-11" r="1.4" fill="#2a2020"/><circle cx="3" cy="-11" r="1.4" fill="#2a2020"/></g><path d="M-1.4-7.6q1.4 1.2 2.8 0" stroke="#2a2020" stroke-width=".9" fill="none"/><circle cx="-5" cy="-8.4" r="1.6" fill="#ef8f8f" opacity=".5"/><circle cx="5" cy="-8.4" r="1.6" fill="#ef8f8f" opacity=".5"/>
<path d="M6-12L10-18" stroke="#f0e2c4" stroke-width="3" stroke-linecap="round"/>`;;
const b_puff=()=>K.art('forest/characters/puff','-34 -48 60 52'),b_puff0=()=>`<path d="M-16-2C-22-10-20-24-12-28-8-34 4-36 10-30 18-28 22-16 18-6 16 0-12 2-16-2Z" fill="#cfd8e6"/>${[...Array(10)].map((_,i)=>{const a=-3.1+i*.35;return `<path d="M${f(Math.cos(a)*16)} ${f(-16+Math.sin(a)*16)}l${f(Math.cos(a)*5)} ${f(Math.sin(a)*5)}" stroke="#cfd8e6" stroke-width="3" stroke-linecap="round"/>`}).join('')}
<path d="M6-30C16-26 20-16 16-6L8-2C14-12 12-22 6-30Z" fill="#a8b4c8"/><path d="M-12-34l-3-8 7 5ZM8-35l4-8 1 9Z" fill="#a8b4c8"/>
<ellipse cx="-5" cy="-18" rx="4.4" ry="5" fill="#fff"/><ellipse cx="6" cy="-18" rx="4.4" ry="5" fill="#fff"/><g class="kBl"><circle cx="-4" cy="-17" r="2.2" fill="#2a3040"/><circle cx="7" cy="-17" r="2.2" fill="#2a3040"/></g><path d="M0-11l2 2 2-2" fill="#e8a83a"/>
<path d="M-20-14L-26-12" stroke="#a8b4c8" stroke-width="3" stroke-linecap="round"/><path d="M-26-22V-12" stroke="#5a4a3a" stroke-width="1"/><rect x="-30" y="-12" width="8" height="10" rx="2" fill="#f2c060"/><rect x="-30" y="-12" width="8" height="10" rx="2" fill="none" stroke="#5a4a3a" stroke-width="1.2"/>`;;
const at=(x,y,sc,body,cl='kSw',m=1)=>`<g transform="translate(${f(x)} ${f(y)}) scale(${f(sc*m)} ${f(sc)})"><g class="${cl}">${body}</g></g>`;
const sh=(x,y,w)=>`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(w)}" ry="${f(w*.22)}" fill="#0d1a14" opacity=".35"/>`;
function forest(W,H,h){const r=K.rng(73),wide=W>560,u=Math.max(.8,Math.min(1.25,Math.min(W,H*.9)/400));
 const hz=wide?H*.38:Math.min(H*.34,250*u);
 let s=`<defs><linearGradient id="chB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#24384a"/><stop offset=".22" stop-color="#4f6f86"/><stop offset=".42" stop-color="#a7b6a8"/><stop offset=".52" stop-color="#e9dca0"/><stop offset=".6" stop-color="#3c5a5a"/><stop offset="1" stop-color="#16231f"/></linearGradient>
<radialGradient id="chM" r=".5"><stop offset="0" stop-color="#fff8dc" stop-opacity=".8"/><stop offset="1" stop-color="#fff8dc" stop-opacity="0"/></radialGradient>
<linearGradient id="chR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8dfb0"/><stop offset=".4" stop-color="${BL}"/><stop offset="1" stop-color="${BL2}"/></linearGradient></defs>`;
 /* небо: градиент привязан к горизонту */
 const sky=`<linearGradient id="chS" x1="0" y1="0" x2="0" y2="${f(hz+20)}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#1e3046"/><stop offset=".45" stop-color="#4f6f86"/><stop offset=".8" stop-color="#b9c0a0"/><stop offset="1" stop-color="#ead9a0"/></linearGradient>`;
 s=s.replace('</defs>',sky+'</defs>')+`<rect width="${W}" height="${H}" fill="#16231f"/><rect width="${W}" height="${f(hz+20)}" fill="url(#chS)"/>`;
 /* звёзды (статичные мелкие) и луна */
 for(let i=0;i<Math.round(W/6);i++){const y=r()*hz*.55;s+=`<circle cx="${f(r()*W)}" cy="${f(y)}" r="${f(.4+r()*.9)}" fill="#f4ecd8" opacity="${f(.3+r()*.5*(1-y/hz))}"/>`}
 const mx=wide?W*.56:W*.22,my=wide?H*.11:72*u,mr=(wide?17:22)*u;
 s+=`<circle cx="${f(mx)}" cy="${f(my)}" r="${f(mr*3)}" fill="url(#chM)" opacity=".5"/><circle cx="${f(mx)}" cy="${f(my)}" r="${f(mr)}" fill="#f6eed2"/><circle cx="${f(mx+mr*.42)}" cy="${f(my-mr*.2)}" r="${f(mr*.92)}" fill="#2a3e52" opacity=".96"/>`;
 /* холмы долины: три слоя */
 const hill=(y,amp,c,ph,o=1)=>{let d=`M0 ${f(y)}`;for(let i=0;i<=24;i++){const x=i/24*W;d+=`L${f(x)} ${f(y-Math.sin(i*.5+ph)*amp-Math.sin(i*1.3+ph*2)*amp*.3)}`}return `<path d="${d}V${H}H0Z" fill="${c}" opacity="${o}"/>`};
 s+=hill(hz-22*u,14*u,'#6f8a96',1,.75)+hill(hz-8*u,12*u,'#4f6e6a',2.2)+hill(hz+8*u,9*u,'#35564a',.4);
 /* ели на дальних холмах */
 for(let i=0;i<Math.round(W/14);i++){const x=r()*W,y=hz-6*u+r()*14*u;s+=`<g transform="translate(${f(x)} ${f(y)})">${spruce((12+r()*16)*u,i%2?'#2c4a3c':'#33533f')}</g>`}
 /* река: вьётся от горизонта к нам */
 const rv=t=>{const x=(wide?W*.42:W*.48)+Math.sin(t*3.4+.6)*W*.2*t,w=(4+t*t*W*.5);return[x,w]};let L='',Rr='';
 for(let i=0;i<=20;i++){const t=i/20,y=hz+6+t*(H-hz-6),[x,w]=rv(t);L+=(i?'L':'M')+f(x-w/2)+' '+f(y);Rr=`L${f(x+w/2)} ${f(y)}`+Rr}
 s+=`<path d="${L}${Rr}Z" fill="url(#chR)" opacity=".85"/>`;
 for(let i=0;i<16;i++){const t=.1+r()*.85,y=hz+6+t*(H-hz-6),[x,w]=rv(t);s+=`<path d="M${f(x-w*.3+r()*w*.3)} ${f(y)}h${f(w*.2)}" stroke="#f4ecd8" stroke-width="1" opacity=".4"/>`}
 /* мостик через реку */
 const bt=.16,by=hz+6+bt*(H-hz-6),[bx,bw]=rv(bt);
 s+=`<g transform="translate(${f(bx)} ${f(by+2)})">${bridge(Math.max(bw*1.9,60*u),1)}</g>`;
 /* Шуршик на мостике */
 s+=`<g transform="translate(${f(bx-6*u)} ${f(by-Math.max(bw*1.9,60*u)*.28*1.0)})">${critter(.8*u)}</g>`;
 /* дом на холме справа и домик на сваях */
 const hx=wide?W*.66:W*.78,hy=hz+2*u;
 s+=`<g transform="translate(${f(hx)} ${f(hy)})">${house(.62*u*(wide?1.15:1))}</g>`;
 const ht=.32,hy2=hz+6+ht*(H-hz-6),[hx2,hw2]=rv(ht);
 if(wide)s+=`<g transform="translate(${f(hx2-hw2*.6-30*u)} ${f(hy2)})">${hut(.8*u)}</g>`;
 /* лодка на реке */
 const bo=wide?.5:.42,boy=hz+6+bo*(H-hz-6),[box]=rv(bo);
 /* деревья-рамка по бокам */
 for(let i=0;i<(wide?6:3);i++){const x=i%2?W-r()*W*.12:r()*W*.12,hh=(90+r()*80)*u;s+=`<g transform="translate(${f(x)} ${f(hz+20*u+r()*30*u)})">${r()<.5?spruce(hh,FG2):birch(hh*.8,'#3f6a45')}</g>`}
 /* луг с осенней тропинкой и грибами */
 let tp='';for(let i=0;i<=14;i++){const t=i/14,y=hz+20*u+t*(H-hz-20*u),x=(wide?W*.82:W*.8)-t*W*.25+Math.sin(t*4)*20*u,w=4+t*40*u;tp+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(w)}" ry="${f(w*.18+2)}" fill="#8a6a3a" opacity="${f(.25+t*.3)}"/>`;if(i%2)for(let k=0;k<3;k++)tp+=K.leaf(x+(r()-.5)*w*2,y+(r()-.5)*6,(4+t*8)*u,r()*360,['#c98a3a','#b4533a','#e2c46a'][k],.85)}
 s+=tp;
 const gx=wide?W*.16:W*.12,gy=H*.9;
 for(let i=0;i<(wide?7:5);i++)s+=`<g transform="translate(${f(gx+i*16*u+r()*10)} ${f(gy+r()*20*u)})">${shroom((.7+r()*.6)*u,i%3?RD:'#b8875a',i%3)}</g>`;
 s+=`<g transform="translate(${f(W*.86)} ${f(H*.96)})">${shroom(1.1*u,RD,1)}</g><g transform="translate(${f(W*.92)} ${f(H*.98)})">${shroom(.7*u,'#b8875a',0)}</g>`;
 /* фонарь на столбике у тропы */
 const lx=wide?W*.9:W*.9,ly=hz+60*u;
 s+=`<path d="M${f(lx)} ${f(ly+70*u)}V${f(ly)}" stroke="${BR2}" stroke-width="${f(3*u)}"/><path d="M${f(lx)} ${f(ly)}h${f(-10*u)}" stroke="${BR2}" stroke-width="${f(2*u)}"/><g transform="translate(${f(lx-10*u)} ${f(ly+18*u)})">${lantern(.9*u)}</g>`;
 /* трава переднего плана */
 for(let i=0;i<Math.round(W/4);i++){const x=r()*W,l=(10+r()*30)*u*(Math.abs(x-W/2)>W*.32?1.5:.8);s+=`<path d="M${f(x)} ${f(H+2)}q${f((r()-.5)*8)} ${f(-l*.6)} ${f((r()-.5)*10)} ${f(-l)}" stroke="${['#3f6a45','#4f7d43','#2f5a3c','#7d9a4e'][i%4]}" stroke-width="${f(1+r())}" fill="none"/>`}
 /* ---- живой слой ---- */
 let fx=`<defs><radialGradient id="chL"><stop offset="0" stop-color="#ffe4a0" stop-opacity=".95"/><stop offset="1" stop-color="#ffe4a0" stop-opacity="0"/></radialGradient></defs>`;
 fx+=`<g transform="translate(${f(box)} ${f(boy)})"><g class="chBt">${boat(.62*u)}<circle cx="${f(15*u)}" cy="${f(-14*u)}" r="${f(16*u)}" fill="url(#chL)" class="chGl"/></g></g>`;
 fx+=`<circle class="chGl" cx="${f(lx-10*u)}" cy="${f(ly+18*u)}" r="${f(28*u)}" fill="url(#chL)"/><circle class="chGl" style="animation-delay:-1s" cx="${f(hx-18*u)}" cy="${f(hy-14*u)}" r="${f(30*u)}" fill="url(#chL)" opacity=".7"/>`;
 fx+=`<g fill="none" stroke="#f4ecd8" stroke-width="${f(1.6*u)}" stroke-linecap="round" opacity=".5"><path class="chSm" d="M${f(hx+17*u)} ${f(hy-68*u)}c-4-6 4-10 0-16s4-10 0-16"/><path class="chSm" style="animation-delay:-1.8s" d="M${f(hx+19*u)} ${f(hy-68*u)}c-4-6 4-10 0-16s4-10 0-16"/></g>`;
 for(let i=0;i<(wide?10:6);i++)fx+=K.spark(r()*W,r()*hz*.5,(1.6+r()*2.4)*u,'#f6eed2','chTw" style="animation-delay:-'+f(r()*4)+'s');
 for(let i=0;i<(wide?26:16);i++){const x=r()*W,y=hz*.7+r()*(H-hz*.7);fx+=`<circle class="chFf" style="animation-delay:-${f(r()*8)}s;animation-duration:${f(5+r()*5)}s" cx="${f(x)}" cy="${f(y)}" r="${f((1.4+r()*1.6)*u)}" fill="#f7e27a"/>`}
 /* жители долины (свои, не из книг): ёжик с корзинкой, грибной рыбак, пушок с фонариком */
 {const y=hz+(wide?20:16)*u,k=(wide?1.25:1.18)*u,X=wide?[.5,.585,.8]:[.13,.4,.62];
 fx+=sh(W*X[0],y,22*k)+at(W*X[0],y,k,b_hedge());
 fx+=sh(W*X[1],y+2*u,14*k)+at(W*X[1],y+2*u,k,b_shroom(),'kSw',-1);
 fx+=sh(W*X[2],y,18*k)+at(W*X[2],y,k*.95,b_puff(),'kBb')}
 return [s,h.rm?fx.replace(/class="ch\w+"/g,''):fx]}

/* ---- интерфейс ---- */
const uShroom=K.uri(`<g transform='translate(30 54)'>${shroom(1.5,RD,1)}</g><g transform='translate(50 56)'>${shroom(.9,'#b8875a',0)}</g>${K.leaf(14,56,12,-70,MS)}`,'0 0 64 64');
const uLant=K.uri(`<path d='M32 0V20' stroke='${BR2}' stroke-width='2'/><g transform='translate(32 40) scale(1.5)'>${lantern(1)}</g>`,'0 0 64 64');
const uLeaves=K.uri(`${K.leaf(30,50,26,-40,'#c98a3a')}${K.leaf(32,52,22,30,RD)}${K.leaf(30,50,18,-5,YL)}<path d='M30 50l6 8' stroke='${BR2}' stroke-width='1.4'/>`,'0 0 64 64');
const uCrit=K.uri(`<g transform='translate(30 54)'>${critter(1.6)}</g>`,'0 0 64 64');
const uRule=K.uri(`<path d='M2 8C40 4 90 10 150 6' stroke='${BR}' stroke-width='2' stroke-linecap='round' fill='none'/>${K.leaf(40,6,9,-60,MS)}${K.leaf(70,7,8,60,FG)}${K.leaf(108,6,8,-50,MS)}<g transform='translate(150 10) scale(.4)'>${shroom(1,RD,1)}</g>`,'0 0 160 14');
const uBrand=K.uri(`<g transform='translate(12 22)'>${shroom(.8,RD,1)}</g>`,'0 0 24 24');
const uFoot=K.uri(`${Array.from({length:12},(_,i)=>`<path d='M${6+i*9} 72q${i%2?3:-3} -${10+i%4*6} ${i%2?-2:2} -${18+i%5*6}' stroke='${i%2?MS:FG}' stroke-width='1.2' fill='none'/>`).join('')}<g transform='translate(84 72)'>${shroom(.9,RD,1)}</g><g transform='translate(100 72)'>${shroom(.6,'#b8875a',0)}</g>`,'0 0 120 74');
const emp=K.uri(`<g transform='translate(0 18) scale(1.3)'><path d='M-4 0C-5-6-4-12-3-14H3C4-12 5-6 4 0Z'/><path d='M-13-12C-13-22-6-26 0-26 6-26 13-22 13-12Q0-9-13-12Z'/></g>`,'-24 -24 48 48');

const M={
font:'Kurale',
css:K.skin('forest',{
 vars:`--ib:${CR};--mb:#cfd3bd;--inbg:#fffaf0;--shbg:#f4ecd8;--soft:#f4ecd8;--softink:#2e2a1f;--fn:Kurale,Georgia,serif;--fns:1.04;--chip:#16231fb3;--shelf:#7a5236;--shelf2:#4e3322;--emp:${emp}`,
 body:`background:#16231f`,ht:232,htd:232,
 surf:`background:radial-gradient(120% 80% at 100% 100%,#e2c46a1f,transparent 60%),#f4ecd8 var(--grain);color:#2e2a1f;border-radius:18px;box-shadow:inset 0 0 0 1.5px #dccfae,0 20px 34px -22px #000d`,
 pad:'24px 20px',ink:'#2e2a1f',head:FG2,
 corner:[uShroom,58,58,'right:2px;top:-20px'],cornerSpan:'top:-34px',
 corner2:uLant,corner3:uLeaves,
 foot:[uFoot,120,74,'right:8px;bottom:2px;opacity:.42'],foot2:uCrit,
 rule:[uRule,150,13],
 btn:`background:${FG};color:${CR};box-shadow:inset 0 -2px 0 #00000030,0 8px 18px -10px #000c;border-radius:999px`,
 ghost:`background:transparent;color:${FG};box-shadow:inset 0 0 0 1.5px ${FG}`,
 chip:`background:#16231fb3;color:${CR};box-shadow:inset 0 0 0 1px #f4ecd844`,
 chipIn:`background:#fffaf0;color:#2e2a1f;box-shadow:inset 0 0 0 1px #d9cba8`,
 chipOn:`background:${CR};color:${FG2};box-shadow:0 0 0 2px ${YL},0 0 22px -6px ${YL}`,
 bar:`linear-gradient(90deg,${MS},${YL})`,track:'#2e2a1f1a',acc:YL2,road:'#f4ecd866',
 field:`background:#fffaf0;color:#2e2a1f;border-color:#d9cba8`,
 brand:uBrand,
 qt:`background:#f4ecd8 var(--grain);color:#2e2a1f;border-radius:18px;box-shadow:inset 0 0 0 1.5px #dccfae,0 20px 34px -22px #000d;padding:32px 96px 22px 22px`,
 dcf:`background:radial-gradient(circle at 50% 120%,${MS} 0 30%,transparent 31%),linear-gradient(#24384a,#4f6f86 60%,#a7b6a8);color:${CR};box-shadow:inset 0 0 0 6px ${FG2},inset 0 0 0 7px ${YL2}`,
 pin:`background:#f4ecd8;color:#2e2a1f;box-shadow:inset 0 0 0 1px ${BR}`,
 extra:`[data-w=forest] h1{text-shadow:0 2px 16px #0b1410}
[data-w=forest] .hero .sub,[data-w=forest] .hero p{text-shadow:0 1px 8px #0b1410}
[data-w=forest] .qt::after{content:"";position:absolute;right:10px;top:50%;width:76px;height:76px;transform:translateY(-50%);background:${uCrit} center/contain no-repeat}
[data-w=forest] .ck{color:#9a8e6a}[data-w=forest] .ck .s{fill:${FG}}[data-w=forest] .ck .e{fill:${YL}}
@media(max-width:420px){[data-w=forest] .qt{padding-right:80px}[data-w=forest] .qt::after{width:60px;height:60px}}`,
 anim:`.chGl{animation:chGl 2.6s ease-in-out infinite alternate}@keyframes chGl{from{opacity:.5}to{opacity:1}}
.chBt{animation:chBt 5s ease-in-out infinite alternate}@keyframes chBt{from{transform:translate(-6px,0) rotate(-1.5deg)}to{transform:translate(6px,2px) rotate(1.5deg)}}
.chSm{animation:chSm 4s ease-in-out infinite}@keyframes chSm{0%{opacity:0;transform:translateY(4px)}40%{opacity:.7}100%{opacity:0;transform:translateY(-16px)}}
.chTw{transform-box:fill-box;transform-origin:center;animation:chTw 3.4s ease-in-out infinite}@keyframes chTw{50%{opacity:.2;transform:scale(.6)}}
.chFf{animation:chFf 7s ease-in-out infinite}@keyframes chFf{0%,100%{opacity:0;transform:translate(0,0)}30%{opacity:1}60%{opacity:.6;transform:translate(14px,-18px)}80%{opacity:1}}
@media(prefers-reduced-motion:reduce){.chGl,.chBt,.chSm,.chTw,.chFf{animation:none}}`
}),
scene(W,H,h){return h.rit?forest(W,H,h)[0]:''},
bg(W,H,h){return forest(W,H,h)},
cells:`<symbol id="yc0" viewBox="0 0 20 20"><path d="M6 16H14" stroke="#7d9a4e" stroke-opacity=".45" stroke-width="1.4" stroke-linecap="round"/></symbol>
<symbol id="yc1" viewBox="0 0 20 20"><path d="M6 16H14M10 16V11" stroke="#7d9a4e" stroke-width="1.4" stroke-linecap="round"/><path d="M10 12c-3 0-4-2-4-4 3 0 4 2 4 4zM10 11c0-3 2-4 4-4 0 3-2 4-4 4z" fill="#7d9a4e"/></symbol>
<symbol id="yc2" viewBox="0 0 20 20"><path d="M8.5 17c-.5-2-.4-4 0-5h3c.4 1 .5 3 0 5z" fill="#efe6d0"/><path d="M4 12c0-4 3-6 6-6s6 2 6 6q-6-1.5-12 0z" fill="#b8875a"/></symbol>
<symbol id="yc3" viewBox="0 0 20 20"><path d="M8.5 18c-.5-2-.4-4 0-5h3c.4 1 .5 3 0 5z" fill="#efe6d0"/><path d="M3 13c0-5 3.5-8 7-8s7 3 7 8q-7-1.6-14 0z" fill="#b4533a"/><circle cx="7.5" cy="9.5" r="1" fill="#f4ecd8"/><circle cx="12" cy="8" r="1" fill="#f4ecd8"/><circle cx="13.5" cy="11" r=".8" fill="#f4ecd8"/></symbol>
<symbol id="ycf" viewBox="0 0 20 20"><circle cx="10" cy="15" r="1.1" fill="#7d9a4e" opacity=".35"/></symbol>`
};
(self.MW=self.MW||{}).forest=M;self.MWready&&self.MWready('forest');
});
if(!self.MWK&&!document.querySelector('script[src="w/kit.js"]')){const s=document.createElement('script');s.src='w/kit.js';document.head.appendChild(s)}
