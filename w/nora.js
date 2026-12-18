/* Мир «Нора» — уютный дом в холме, куда возвращаешься после большого пути (по настроению Шира, без персонажей).
   Десять рисунков-мотивов: круглая дверь в холме, гостиная, камин, книжные полки, карта путешествий, компас,
   кружка чая, маленький сад, лесная тропинка, спальня с круглым окном. Всё SVG-кодом. */
(self.MWQ=self.MWQ||[]).push(K=>{
const f=K.f;
const DG='#2e4a2f',DG2='#1f3320',BR='#5b3a24',BR2='#3a2516',TC='#b5563a',CR='#f3e6c8',CR2='#e3cfa4',HN='#d99a3c',GD='#c9a24a',GR='#5f8a3e',GR2='#46702f';

/* ---- мотивы ---- */
function rdoor(R,c){let s=`<circle r="${f(R+R*.28)}" fill="#8a7a62"/>`;for(let i=0;i<14;i++){const a=i*Math.PI*2/14;s+=`<path d="M${f(Math.cos(a)*(R+2))} ${f(Math.sin(a)*(R+2))}L${f(Math.cos(a)*(R+R*.28))} ${f(Math.sin(a)*(R+R*.28))}" stroke="#6e604c" stroke-width="${f(R*.05)}"/>`}
 s+=`<circle r="${f(R)}" fill="${c}"/>`;for(let i=-3;i<=3;i++)s+=`<path d="M${f(i*R*.27)} ${f(-Math.sqrt(R*R-(i*R*.27)**2))}V${f(Math.sqrt(R*R-(i*R*.27)**2))}" stroke="${DG2}" stroke-width="${f(R*.025)}" opacity=".6"/>`;
 return s+`<circle r="${f(R*.12)}" fill="${GD}"/><circle cx="${f(-R*.03)}" cy="${f(-R*.03)}" r="${f(R*.04)}" fill="#fff6cc" opacity=".8"/><circle r="${f(R)}" fill="none" stroke="${BR2}" stroke-width="${f(R*.04)}"/>`}
function rwin(R,lit){return `<circle r="${f(R*1.22)}" fill="#8a7a62"/><circle r="${f(R)}" fill="${lit?'#ffd98a':'#9fb3b8'}"/>${lit?`<circle r="${f(R*.6)}" fill="#fff0c0" opacity=".7"/>`:''}<path d="M0 ${f(-R)}V${f(R)}M${f(-R)} 0H${f(R)}" stroke="${BR}" stroke-width="${f(R*.14)}"/><circle r="${f(R)}" fill="none" stroke="${BR}" stroke-width="${f(R*.14)}"/>`}
function compass(R){let s=`<circle r="${f(R)}" fill="${GD}"/><circle r="${f(R*.86)}" fill="${CR}"/><circle r="${f(R*.86)}" fill="none" stroke="${BR}" stroke-width="${f(R*.04)}"/>`;
 for(let i=0;i<16;i++){const a=i*Math.PI/8,l=i%4?R*.08:R*.16;s+=`<path d="M${f(Math.sin(a)*R*.8)} ${f(-Math.cos(a)*R*.8)}L${f(Math.sin(a)*(R*.8-l))} ${f(-Math.cos(a)*(R*.8-l))}" stroke="${BR}" stroke-width="${f(R*.03)}"/>`}
 s+=`<path d="M0 ${f(-R*.62)}L${f(R*.12)} 0 0 ${f(R*.62)} ${f(-R*.12)} 0Z" fill="${BR}"/><path d="M0 ${f(-R*.62)}L${f(R*.12)} 0H${f(-R*.12)}Z" fill="${TC}"/><path d="M${f(-R*.62)} 0L0 ${f(R*.1)} ${f(R*.62)} 0 0 ${f(-R*.1)}Z" fill="${BR}" opacity=".5"/><circle r="${f(R*.06)}" fill="${GD}"/>`;
 return s+`<circle cy="${f(-R*1.1)}" r="${f(R*.12)}" fill="none" stroke="${GD}" stroke-width="${f(R*.05)}"/>`}
function mug(s){return `<g transform="scale(${f(s)})"><path d="M10-14C22-14 22 4 10 4" stroke="${TC}" stroke-width="4" fill="none"/><path d="M-14-20H12V8C12 14 8 16 4 16H-6C-10 16-14 14-14 8Z" fill="${TC}"/><path d="M-14-14H12" stroke="${CR}" stroke-width="2" opacity=".7"/><ellipse cy="-20" rx="13" ry="3" fill="#6b3a1e"/><path d="M-10-4C-6-1 2-1 8-4" stroke="${CR}" stroke-width="1.4" fill="none" opacity=".6"/></g>`}
function books(n,s,r){let o='',x=0;const C=[TC,DG,'#7a4a5a',HN,'#4a5a7a',BR];for(let i=0;i<n;i++){const w=6+r()*5,h=26+r()*12;o+=`<rect x="${f(x)}" y="${f(-h)}" width="${f(w)}" height="${f(h)}" fill="${C[i%6]}"/><path d="M${f(x)} ${f(-h+4)}h${f(w)}M${f(x)} ${f(-6)}h${f(w)}" stroke="${GD}" stroke-width=".8"/>`;x+=w+.6}return `<g transform="scale(${f(s)})">${o}</g>`}
function fire(s){return `<g transform="scale(${f(s)})"><path d="M-46 0V-56H46V0" fill="#8a7a62"/><path d="M-52-56H52V-64H-52Z" fill="${BR}"/><path d="M-30 0V-34A30 30 0 0 1 30-34V0Z" fill="#241510"/>
<g class="nrFl"><path d="M-16 0C-22-14-10-20-12-32-2-24 0-16 2-26 10-18 18-12 14 0Z" fill="${HN}"/><path d="M-8 0C-10-8-4-12-4-18 2-12 4-10 6-14 10-8 10-4 8 0Z" fill="#ffe08a"/></g>
<path d="M-24 0H24" stroke="${BR2}" stroke-width="5" stroke-linecap="round"/><g transform="translate(-30 -64)">${books(5,.7,K.rng(4))}</g><g transform="translate(28 -64)">${mug(.6)}</g></g>`}
function mapScroll(w,h){return `<path d="M0 0H${w}V${h}H0Z" fill="${CR}"/><path d="M0 0H${w}V${h}H0Z" fill="url(#nrPa)"/><path d="M${f(w*.08)} ${f(h*.8)}C${f(w*.3)} ${f(h*.5)} ${f(w*.4)} ${f(h*.9)} ${f(w*.6)} ${f(h*.5)}S${f(w*.85)} ${f(h*.2)} ${f(w*.9)} ${f(h*.25)}" fill="none" stroke="${TC}" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M${f(w*.86)} ${f(h*.2)}l${f(w*.08)} ${f(h*.1)}M${f(w*.94)} ${f(h*.2)}l${f(-w*.08)} ${f(h*.1)}" stroke="${TC}" stroke-width="2"/>
<path d="M${f(w*.2)} ${f(h*.4)}l6-10 6 10ZM${f(w*.28)} ${f(h*.38)}l5-8 5 8Z" fill="${BR}" opacity=".6"/><circle cx="${f(w*.08)}" cy="${f(h*.8)}" r="3" fill="${DG}"/><rect x="-4" y="-3" width="8" height="${h+6}" rx="4" fill="${BR}"/><rect x="${w-4}" y="-3" width="8" height="${h+6}" rx="4" fill="${BR}"/>`}
function oak(h){let s=`<path d="M-8 0C-6-20-10-40-4-${f(h*.5)}H6C8-40 4-20 10 0Z" fill="${BR}"/>`;const C=['#3f6a2a','#4f7d36','#365c25','#5f8a3e'];
 [[0,-.82,.34],[-.28,-.66,.26],[.3,-.66,.27],[-.14,-.96,.22],[.18,-.92,.22],[0,-.6,.24]].forEach(([x,y,r],i)=>{s+=`<circle cx="${f(x*h)}" cy="${f(y*h)}" r="${f(r*h)}" fill="${C[i%4]}"/>`});
 return s+`<circle cx="${f(-.1*h)}" cy="${f(-.9*h)}" r="${f(.1*h)}" fill="#7da34e" opacity=".7"/>`}
function sunflower(h){return `<path d="M0 0V${f(-h)}" stroke="${GR2}" stroke-width="2"/>${K.leaf(0,-h*.4,h*.3,-60,GR)}${K.leaf(0,-h*.55,h*.26,60,GR2)}<g transform="translate(0 ${f(-h)})">${Array.from({length:12},(_,i)=>`<ellipse cy="-7" rx="2.6" ry="6" transform="rotate(${i*30})" fill="#f2b632"/>`).join('')}<circle r="5" fill="#6b4423"/></g>`}

/* ---- сцена ---- */
const b_dragon=()=>K.art('nora/characters/dragon','-40 -44 84 48'),b_dragon0=()=>`<path d="M-26-4C-34-4-38-12-32-16-28-18-24-14-26-10" stroke="#5f9a5a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-30-17l-4-4 6 1Z" fill="#e0a040"/>
<path d="M-24 0C-28-16-12-26 4-24 16-22 22-14 20 0Z" fill="#6aaa5e"/><path d="M6-24C16-22 22-14 20 0H10C14-10 12-18 6-24Z" fill="#4e8a48"/><path d="M-12-6C-8-12 4-12 10-6" stroke="#e8d890" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M-14-22l2-6 3 5 2-7 3 6 3-6 2 6" fill="#e0a040"/>
<path d="M-6-22C-12-34-2-40 4-30Z" fill="#8ac07a"/><path d="M-6-22C-14-32-14-40-8-40-6-34-2-28-6-22Z" fill="#a8d498" opacity=".8"/>
<path d="M12-16C12-28 20-34 28-32 36-30 38-22 32-18 26-14 18-12 12-16Z" fill="#6aaa5e"/><path d="M22-33l-2-6 5 4ZM28-33l2-6 2 6Z" fill="#e0a040"/>
<g class="kBl"><ellipse cx="26" cy="-25" rx="2.2" ry="2.6" fill="#2a3020"/><circle cx="26.6" cy="-26" r=".8" fill="#fff"/></g><circle cx="35" cy="-21" r=".9" fill="#2a4020"/><path d="M28-18q3 1 6-1" stroke="#2a4020" stroke-width=".9" fill="none"/>
<path d="M-18 0v-3M-10 0v-3M8 0v-3M14 0v-3" stroke="#3e6e38" stroke-width="2.4" stroke-linecap="round"/>`;;
/* свои жители Норы: хозяин-коротышка в жилетке с кружкой, странствующий волшебник с посохом, дракончик на крыше */
const host=()=>K.art('nora/characters/host','-30 -110 60 114'),host0=()=>{const [x,y]=K.hand(-1,30,70);return K.kid({skin:'#f2cfa8',hair:'#8a5a32',hs:'spik',body:'shirt',c:'#f0e6cc',c2:'#d0c4a6',mid:'<path d="M-8.6-66H-3L-4-40H-9.6ZM8.6-66H3L4-40H9.6Z" fill="#b8552e"/><circle cx="-6" cy="-52" r="1" fill="#e8c060"/><circle cx="-6" cy="-46" r="1" fill="#e8c060"/>',leg:'#6a7a4a',lw:5.6,shoe:'#5a3a22',aL:[30,70],aR:[20,15],look:.3,
 front:`<g transform="translate(${x} ${y})"><rect x="-4" y="-9" width="8" height="10" rx="1.6" fill="#c9a24a"/><path d="M4-6q4 0 4 3t-4 3" stroke="#c9a24a" stroke-width="1.6" fill="none"/><path d="M-4-9q4-3 8 0" fill="#fff8e8"/></g>`})};
const wizard=()=>K.art('nora/characters/wizard','-34 -130 68 134'),wizard0=()=>{const [x,y]=K.hand(-1,25,-20);return K.kid({skin:'#f0d4bc',hair:'#e8e8ee',hs:'none',body:'robe',c:'#5a62a8',c2:'#434a8a',leg:'#333',shoe:'#333',hat:'wiz',hatC:'#4a5298',beard:'#eceef4',aL:[25,-20],aR:[20,20],slv:.9,
 front:`<g transform="translate(${x} ${y})"><path d="M0-34V50" stroke="#7a5232" stroke-width="2.6" stroke-linecap="round"/><circle cy="-36" r="3.4" fill="#fff4c0"/></g>`})};
const at=(x,y,sc,body,cl='kSw')=>`<g transform="translate(${f(x)} ${f(y)}) scale(${f(sc)})"><g class="${cl}">${body}</g></g>`;
const sh=(x,y,w)=>`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(w)}" ry="${f(w*.22)}" fill="#1a1208" opacity=".35"/>`;
function nora(W,H,h){const r=K.rng(57),wide=W>560,u=Math.max(.8,Math.min(1.25,Math.min(W,H*.9)/400));
 const hz=wide?H*.3:Math.min(H*.3,224*u);
 let s=`<defs><linearGradient id="nrS" x1="0" y1="0" x2="0" y2="${f(hz)}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#2e2436"/><stop offset=".45" stop-color="#6e4048"/><stop offset=".8" stop-color="#c8704a"/><stop offset="1" stop-color="#f0b45e"/></linearGradient>
<radialGradient id="nrSun" r=".5"><stop offset="0" stop-color="#fff0c0"/><stop offset=".25" stop-color="#ffcf6a" stop-opacity=".8"/><stop offset="1" stop-color="#f0a040" stop-opacity="0"/></radialGradient>
<linearGradient id="nrH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f9a3e"/><stop offset=".5" stop-color="#4f7a32"/><stop offset="1" stop-color="#2f4d22"/></linearGradient>
<linearGradient id="nrPa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset="1" stop-color="#b08a5a" stop-opacity=".3"/></linearGradient>
<linearGradient id="nrG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3a22"/><stop offset="1" stop-color="#160f0a"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#nrG)"/><rect width="${W}" height="${f(hz+2)}" fill="url(#nrS)"/>`;
 /* закатное солнце и облака-полоски */
 const sx=wide?W*.3:W*.3,sy=hz-6*u;s+=`<circle cx="${f(sx)}" cy="${f(sy)}" r="${f(90*u)}" fill="url(#nrSun)"/><circle cx="${f(sx)}" cy="${f(sy)}" r="${f(16*u)}" fill="#fff0c0"/>`;
 for(let i=0;i<6;i++){const y=hz*(.25+r()*.55),x=r()*W,w=(60+r()*120)*u;s+=`<path d="M${f(x)} ${f(y)}h${f(w)}" stroke="${i%2?'#e8956a':'#c66a52'}" stroke-width="${f((2+r()*3)*u)}" stroke-linecap="round" opacity=".55"/>`}
 for(let i=0;i<14;i++){const y=r()*hz*.35;s+=`<circle cx="${f(r()*W)}" cy="${f(y)}" r="${f(.5+r()*.8)}" fill="#fff0d0" opacity=".6"/>`}
 /* дальние холмы-лоскуты с живыми изгородями */
 const hill=(y,amp,c,ph)=>{let d=`M0 ${f(y)}`;for(let i=0;i<=20;i++)d+=`L${f(i/20*W)} ${f(y-Math.sin(i*.6+ph)*amp)}`;return `<path d="${d}V${H}H0Z" fill="${c}"/>`};
 s+=hill(hz-4*u,10*u,'#7a7a52',0)+hill(hz+6*u,8*u,'#5f7040',1.6)+hill(hz+16*u,7*u,'#4a5f33',3);
 for(let i=0;i<10;i++){const y=hz+(4+r()*30)*u,x=r()*W;s+=`<path d="M${f(x)} ${f(y)}q${f(30*u)} ${f(-4*u)} ${f(60*u)} ${f(2*u)}" stroke="#3a4a26" stroke-width="${f(2.4*u)}" fill="none" opacity=".7" stroke-linecap="round"/>`}
 for(let i=0;i<Math.round(W/30);i++){const x=r()*W,y=hz+(r()*10-2)*u;s+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f((4+r()*5)*u)}" fill="#3f5a2c"/>`}
 /* дорога вдаль — к приключениям */
 s+=`<path d="M${f(W*.1)} ${f(H)}C${f(W*.3)} ${f(H*.8)} ${f(W*.12)} ${f(hz+60*u)} ${f(W*.4)} ${f(hz+14*u)}" stroke="#a98a5a" stroke-width="${f(16*u)}" fill="none" opacity=".35" stroke-linecap="round"/><path d="M${f(W*.4)} ${f(hz+14*u)}C${f(W*.48)} ${f(hz+6*u)} ${f(W*.52)} ${f(hz+4*u)} ${f(W*.6)} ${f(hz)}" stroke="#a98a5a" stroke-width="${f(3*u)}" fill="none" opacity=".4"/>`;
 /* большой холм с норой */
 const cx=wide?W*.78:W*.74,R=(wide?112:118)*u,cy=hz+R*.62;
 s+=`<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(R*1.5)}" ry="${f(R)}" fill="url(#nrH)"/>`;
 for(let i=0;i<70;i++){const a=Math.PI+r()*Math.PI,d=R*(.75+r()*.25),x=cx+Math.cos(a)*d*1.5,y=cy+Math.sin(a)*d;s+=`<path d="M${f(x)} ${f(y)}q${f((r()-.5)*4)} ${f(-5*u)} ${f((r()-.5)*5)} ${f(-(6+r()*6)*u)}" stroke="${r()<.5?'#86b04a':'#5f8a3e'}" stroke-width="1.2" fill="none"/>`}
 /* дуб на вершине */
 s+=`<g transform="translate(${f(cx+R*.7)} ${f(cy-R*.82)})">${oak(120*u)}</g>`;
 /* труба с дымом */
 const chx=cx-R*.5,chy=cy-R*.92;s+=`<rect x="${f(chx-5*u)}" y="${f(chy-22*u)}" width="${f(10*u)}" height="${f(24*u)}" fill="#8a7a62"/><rect x="${f(chx-7*u)}" y="${f(chy-26*u)}" width="${f(14*u)}" height="${f(5*u)}" fill="#6e604c"/>`;
 /* дверь и окна */
 const dR=(wide?34:28)*u,dy=cy-R*.38;
 s+=`<g transform="translate(${f(cx)} ${f(dy)})">${rdoor(dR,DG)}</g><g transform="translate(${f(cx-dR*2.3)} ${f(dy-dR*.2)})">${rwin(dR*.42,1)}</g><g transform="translate(${f(cx+dR*2.3)} ${f(dy-dR*.2)})">${rwin(dR*.42,1)}</g>`;
 /* фонарик у двери */
 s+=`<path d="M${f(cx+dR*1.45)} ${f(dy-dR*.9)}h${f(8*u)}v${f(6*u)}" stroke="${BR2}" stroke-width="${f(1.6*u)}" fill="none"/><rect x="${f(cx+dR*1.45+4*u)}" y="${f(dy-dR*.9+6*u)}" width="${f(8*u)}" height="${f(10*u)}" fill="#ffe08a" stroke="${BR2}" stroke-width="1"/>`;
 /* садик: забор, подсолнухи, клумба, лавочка, почтовый ящик */
 const gy=dy+dR*1.4;
 s+=`<path d="M${f(cx-dR*.6)} ${f(gy)}C${f(cx-dR)} ${f(gy+30*u)} ${f(cx-R*.6)} ${f(gy+60*u)} ${f(cx-R*1.6)} ${f(H)}" stroke="#c9a874" stroke-width="${f(14*u)}" fill="none" opacity=".6" stroke-linecap="round"/>`;
 let fence='';for(let i=0;i<9;i++){const x=cx+dR*1.2+i*9*u;fence+=`<path d="M${f(x)} ${f(gy+8*u)}V${f(gy-8*u)}l${f(2*u)} ${f(-3*u)} ${f(2*u)} ${f(3*u)}V${f(gy+8*u)}" fill="#e9dcc0" stroke="${BR}" stroke-width=".6"/>`}
 s+=fence+`<path d="M${f(cx+dR*1.1)} ${f(gy-2*u)}h${f(84*u)}" stroke="#e9dcc0" stroke-width="${f(2*u)}"/>`;
 for(let i=0;i<3;i++)s+=`<g transform="translate(${f(cx-dR*1.7-i*12*u)} ${f(gy+6*u)}) scale(${f(u)})">${sunflower(30+i*6)}</g>`;
 for(let i=0;i<16;i++){const x=cx+dR*1.1+r()*80*u,y=gy+6*u+r()*10*u;s+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f((2+r()*2)*u)}" fill="${[TC,'#f2b632','#e9a0b4',CR][i%4]}"/>`}
 s+=`<g transform="translate(${f(cx-dR*.9)} ${f(gy+16*u)})"><path d="M0 0V${f(-18*u)}" stroke="${BR}" stroke-width="${f(2*u)}"/><rect x="${f(-7*u)}" y="${f(-26*u)}" width="${f(14*u)}" height="${f(9*u)}" rx="${f(4*u)}" fill="${TC}"/></g>`;
 /* на широком экране — дорожный указатель */
 if(wide){const px=W*.46,py=hz+40*u;s+=`<path d="M${f(px)} ${f(py+40*u)}V${f(py-30*u)}" stroke="${BR}" stroke-width="${f(4*u)}"/><path d="M${f(px)} ${f(py-26*u)}h${f(40*u)}l${f(8*u)} ${f(6*u)}-${f(8*u)} ${f(6*u)}h${f(-40*u)}Z" fill="${CR2}" stroke="${BR}" stroke-width="1.2"/><path d="M${f(px)} ${f(py-8*u)}h${f(-34*u)}l${f(-8*u)} ${f(6*u)} ${f(8*u)} ${f(6*u)}h${f(34*u)}Z" fill="${CR2}" stroke="${BR}" stroke-width="1.2"/>`}
 /* передний план: травы, грибы, тёплый отблеск камина снизу */
 for(let i=0;i<Math.round(W/4);i++){const x=r()*W,l=(12+r()*30)*u*(Math.abs(x-W/2)>W*.3?1.4:.7);s+=`<path d="M${f(x)} ${f(H+2)}q${f((r()-.5)*8)} ${f(-l*.6)} ${f((r()-.5)*10)} ${f(-l)}" stroke="${['#3f5a2c','#4f6f36','#2f4a22'][i%3]}" stroke-width="${f(1+r())}" fill="none"/>`}
 /* ---- живой слой ---- */
 let fx=`<defs><radialGradient id="nrL"><stop offset="0" stop-color="#ffcf6a" stop-opacity=".9"/><stop offset="1" stop-color="#ffcf6a" stop-opacity="0"/></radialGradient><radialGradient id="nrF" cx=".5" cy="1" r=".9"><stop offset="0" stop-color="#ff9a3a" stop-opacity=".35"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient></defs>`;
 fx+=`<rect class="nrHe" x="0" y="${f(H*.55)}" width="${W}" height="${f(H*.45)}" fill="url(#nrF)"/>`;
 [[cx-dR*2.3,dy-dR*.2],[cx+dR*2.3,dy-dR*.2],[cx+dR*1.45+8*u,dy-dR*.9+11*u]].forEach(([x,y],i)=>fx+=`<circle class="nrFk" style="animation-delay:-${i*.7}s" cx="${f(x)}" cy="${f(y)}" r="${f(dR*.9)}" fill="url(#nrL)"/>`);
 fx+=`<g fill="none" stroke="#e9e0d0" stroke-width="${f(2.4*u)}" stroke-linecap="round" opacity=".45"><path class="nrSm" d="M${f(chx)} ${f(chy-28*u)}c-5-8 5-12 0-20s5-12 0-20"/><path class="nrSm" style="animation-delay:-2s" d="M${f(chx+2)} ${f(chy-28*u)}c-5-8 5-12 0-20s5-12 0-20"/></g>`;
 for(let i=0;i<(wide?14:8);i++){const x=r()*W,y=hz+r()*(H-hz);fx+=`<circle class="nrFf" style="animation-delay:-${f(r()*8)}s" cx="${f(x)}" cy="${f(y)}" r="${f(1.4*u)}" fill="#ffe08a"/>`}
 /* жители: хозяин у порога, волшебник пришёл с дороги, дракончик греется у трубы */
 {const fy=wide?hz+58*u:hz+50*u,k=(wide?1.15:1.05)*u;
 const hx=cx-dR*(wide?2.9:2.6),wx=wide?W*.58:W*.2;
 fx+=sh(wx,fy,18*k)+at(wx,fy,k*1.05,wizard())+sh(hx,gy+4*u,15*k)+at(hx,gy+4*u,k*.92,host());
 fx+=at(chx+20*u,chy+4*u,(wide?.8:.7)*u,b_dragon(),'kBb')}
 return [s,h.rm?fx.replace(/class="nr\w+"/g,''):fx]}

/* ---- интерфейс ---- */
const uComp=K.uri(`<g transform='translate(32 34)'>${compass(24)}</g>`,'0 0 64 64');
const uMug=K.uri(`<g transform='translate(30 40) scale(1.3)'>${mug(1)}</g><path d='M24 14c-3-4 3-6 0-10M32 14c-3-4 3-6 0-10' stroke='${CR2}' stroke-width='1.6' fill='none' stroke-linecap='round'/>`,'0 0 64 64');
const uBooks=K.uri(`<g transform='translate(8 58)'>${books(7,1.1,K.rng(9))}</g>`,'0 0 64 64');
const uFire=K.uri(`<g transform='translate(60 72)'>${fire(1)}</g>`.replace(' class="nrFl"','').replace(" class='nrFl'",''),'0 0 120 76');
const uDoor=K.uri(`<g transform='translate(32 32)'>${rdoor(22,DG)}</g>`,'0 0 64 64');
const uMap=K.uri(`<g transform='translate(8 10)'>${mapScroll(84,56).replace(/<path d="[^"]*" fill="url\(#nrPa\)"\/>/,'')}</g>`,'0 0 100 76');
const uRule=K.uri(`<path d='M2 7H64M96 7H158' stroke='${BR}' stroke-width='1.2' stroke-dasharray='5 3'/><g transform='translate(80 7)'>${compass(6)}</g>`,'0 0 160 16');
const uBrand=K.uri(`<g transform='translate(12 12)'>${rdoor(8.5,DG)}</g>`,'0 0 24 24');
const emp=K.uri(`<circle r='16' fill='none' stroke='#000' stroke-width='3'/><circle r='11'/><circle cx='4' r='1.6' fill='#fff'/><path d='M-20 18H20' stroke='#000' stroke-width='3' stroke-linecap='round'/>`,'-24 -24 48 48');
/* деревянная рамка: тёмная планка + светлая кромка */
const wood=`inset 0 0 0 5px #6e4a2e,inset 0 0 0 6px #3a2516,inset 0 0 0 7px #c9a24a66`;

const M={
font:'Old+Standard+TT:ital,wght@0,400;0,700;1,400',
css:K.skin('nora',{
 vars:`--ib:${CR};--mb:#e0cfb0;--inbg:#fffaf0;--shbg:#f3e6c8;--soft:#f3e6c8;--softink:#3a2a1a;--fn:"Old Standard TT",Georgia,serif;--fns:1.04;--chip:#160f0ab3;--shelf:#6e4a2e;--shelf2:#3a2516;--emp:${emp}`,
 body:`background:#160f0a`,ht:226,htd:232,
 surf:`background:radial-gradient(120% 90% at 50% 50%,transparent 60%,#a0703a26),#f3e6c8 var(--grain);color:#3a2a1a;border-radius:10px;box-shadow:${wood},0 22px 36px -22px #000e`,
 pad:'28px 24px',ink:'#3a2a1a',head:DG2,
 corner:[uComp,56,56,'right:0;top:-18px'],cornerSpan:'top:-32px',
 corner2:uMug,corner3:uBooks,
 foot:[uFire,104,66,'right:14px;bottom:10px;opacity:.32'],foot2:uDoor,
 rule:[uRule,150,15],
 btn:`background:linear-gradient(${DG},${DG2});color:${CR};box-shadow:inset 0 0 0 1.5px ${GD}88,0 8px 18px -10px #000c;border-radius:999px`,
 ghost:`background:transparent;color:${DG};box-shadow:inset 0 0 0 1.5px ${DG}`,
 chip:`background:#160f0ab3;color:${CR};box-shadow:inset 0 0 0 1px ${GD}55`,
 chipIn:`background:#fffaf0;color:#3a2a1a;box-shadow:inset 0 0 0 1px ${CR2}`,
 chipOn:`background:linear-gradient(#ffe7b0,${HN});color:${BR2};box-shadow:0 0 0 1.5px ${GD},0 0 24px -6px ${HN}`,
 bar:`linear-gradient(90deg,${TC},${HN})`,track:'#3a2a1a1c',acc:HN,road:'#f3e6c866',
 field:`background:#fffaf0;color:#3a2a1a;border-color:${CR2}`,
 brand:uBrand,
 qt:`background:#f3e6c8 var(--grain);color:#3a2a1a;border-radius:10px;box-shadow:${wood},0 22px 36px -22px #000e;padding:34px 112px 24px 24px`,
 dcf:`background:radial-gradient(circle at 50% 110%,#ff9a3a66,transparent 60%),${BR2};color:${CR};box-shadow:${wood}`,
 pin:`background:#f3e6c8;color:#3a2a1a;box-shadow:inset 0 0 0 1px ${BR}`,
 extra:`[data-w=nora] h1{text-shadow:0 2px 16px #160f0a}
[data-w=nora] .hero .sub,[data-w=nora] .hero p{text-shadow:0 1px 8px #160f0a}
[data-w=nora] .qt::after{content:"";position:absolute;right:12px;top:50%;width:96px;height:72px;transform:translateY(-50%) rotate(-4deg);background:${uMap} center/contain no-repeat}
[data-w=nora] .ck{color:#a08a68}[data-w=nora] .ck .s{fill:${TC}}[data-w=nora] .ck .e{fill:${HN}}
[data-w=nora] .day.on::after,[data-w=nora] .chip.on::after{content:none}
@media(max-width:420px){[data-w=nora] .qt{padding-right:86px}[data-w=nora] .qt::after{width:72px;height:54px}}`,
 anim:`.nrFk{animation:nrFk 1.9s steps(6,jump-none) infinite alternate}@keyframes nrFk{0%{opacity:.6}30%{opacity:1}55%{opacity:.75}80%{opacity:.95}100%{opacity:.7}}
.nrHe{animation:nrHe 4s ease-in-out infinite alternate}@keyframes nrHe{from{opacity:.6}to{opacity:1}}
.nrFl{transform-box:fill-box;transform-origin:50% 100%;animation:nrFl .9s ease-in-out infinite alternate}@keyframes nrFl{to{transform:scale(.92,1.08) skewX(3deg)}}
.nrSm{animation:nrSm 5s ease-in-out infinite}@keyframes nrSm{0%{opacity:0;transform:translateY(4px)}40%{opacity:.7}100%{opacity:0;transform:translate(6px,-22px)}}
.nrFf{animation:nrFf 7s ease-in-out infinite}@keyframes nrFf{0%,100%{opacity:0;transform:translate(0,0)}30%{opacity:1}60%{opacity:.6;transform:translate(12px,-16px)}}
@media(prefers-reduced-motion:reduce){.nrFk,.nrHe,.nrFl,.nrSm,.nrFf{animation:none}}`
}),
scene(W,H,h){return h.rit?nora(W,H,h)[0]:''},
bg(W,H,h){return nora(W,H,h)},
chk:'<circle class="o" cx="14" cy="14" r="10"/><circle class="s" cx="14" cy="14" r="11"/><circle class="e" cx="14" cy="14" r="2.6"/><path class="e" d="M14 5.6 15.4 12.6 14 22.4 12.6 12.6Z" opacity=".9"/>',
cells:`<symbol id="yc0" viewBox="0 0 20 20"><circle cx="10" cy="10" r="4" fill="none" stroke="#c9a24a" stroke-opacity=".4"/></symbol>
<symbol id="yc1" viewBox="0 0 20 20"><circle cx="10" cy="10" r="5.4" fill="#2e4a2f"/><circle cx="10" cy="10" r="1.2" fill="#c9a24a"/></symbol>
<symbol id="yc2" viewBox="0 0 20 20"><circle cx="10" cy="10" r="7" fill="#8a7a62"/><circle cx="10" cy="10" r="5.6" fill="#ffd98a"/><path d="M10 4.4V15.6M4.4 10H15.6" stroke="#5b3a24" stroke-width="1.2"/></symbol>
<symbol id="yc3" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="#c9a24a"/><circle cx="10" cy="10" r="6.4" fill="#f3e6c8"/><path d="M10 4.6 11.3 10 10 15.4 8.7 10Z" fill="#5b3a24"/><path d="M10 4.6 11.3 10H8.7Z" fill="#b5563a"/></symbol>
<symbol id="ycf" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1" fill="#c9a24a" opacity=".5"/></symbol>`
};
(self.MW=self.MW||{}).nora=M;self.MWready&&self.MWready('nora');
});
if(!self.MWK&&!document.querySelector('script[src="w/kit.js"]')){const s=document.createElement('script');s.src='w/kit.js';document.head.appendChild(s)}
