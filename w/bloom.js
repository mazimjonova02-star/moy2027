/* Мир «Гербарий» — тайный сад за старой дверью, который оживает (по настроению «Тайного сада»).
   Десять рисунков-мотивов: садовая дверь, заросшие ворота-арка, старинный ключ, розы, гербарные листы,
   бабочки, дорожка из камней, фонари, цветочная арка, сад с тропинками. Всё SVG-кодом. */
(self.MWQ=self.MWQ||[]).push(K=>{
const f=K.f;
const SG='#9caf88',SG2='#7f9670',OL='#6b7445',OL2='#4c5530',IV='#f6f1e4',PK='#d9a5a0',PK2='#c4837e',TC='#c0694a',GD='#d4b062',ST='#cdc2a8',ST2='#b3a68b',WD='#86977a',WD2='#5f6e55';

/* ---- мотивы ---- */
function sprig(l,c,cf,r){/* веточка лаванды/колосок — для гербария и переднего плана */
 let s=`<path d="M0 0C${f(l*.05)} ${f(-l*.4)} ${f(-l*.04)} ${f(-l*.7)} 0 ${f(-l)}" stroke="${c}" stroke-width="${f(l*.025+.6)}" fill="none"/>`;
 for(let i=0;i<9;i++){const t=.45+i*.065,y=-l*t;s+=`<ellipse cx="${f(-l*.035)}" cy="${f(y)}" rx="${f(l*.03)}" ry="${f(l*.05)}" transform="rotate(-25 ${f(-l*.035)} ${f(y)})" fill="${cf}"/><ellipse cx="${f(l*.035)}" cy="${f(y-l*.02)}" rx="${f(l*.03)}" ry="${f(l*.05)}" transform="rotate(25 ${f(l*.035)} ${f(y-l*.02)})" fill="${cf}"/>`}
 return s}
function fern(l,c){let s=`<path d="M0 0Q${f(l*.1)} ${f(-l*.5)} 0 ${f(-l)}" stroke="${c}" stroke-width="${f(l*.02+.5)}" fill="none"/>`;
 for(let i=1;i<12;i++){const t=i/12,y=-l*t,x=l*.1*Math.sin(t*3)*.6,w=l*.28*(1-t*.8);s+=K.leaf(x,y,w,-62,c)+K.leaf(x,y,w,62,c)}return s}
function daisy(r,c,cc){let s='';for(let i=0;i<12;i++)s+=`<ellipse cy="${f(-r*.6)}" rx="${f(r*.2)}" ry="${f(r*.5)}" transform="rotate(${i*30})" fill="${c}"/>`;return s+`<circle r="${f(r*.3)}" fill="${cc}"/>`}
function butterfly(s,a,b,cl,st){return `<g transform="scale(${f(s)})"><g${cl?` class="${cl}"`:''}${st?` style="${st}"`:''}><path d="M0 0C-6-14-22-16-20-4-18 4-8 4 0 0Z" fill="${a}"/><path d="M0 0C-4 8-16 14-16 6-15 0-6-1 0 0Z" fill="${b}"/><path d="M0 0C6-14 22-16 20-4 18 4 8 4 0 0Z" fill="${a}"/><path d="M0 0C4 8 16 14 16 6 15 0 6-1 0 0Z" fill="${b}"/><circle cx="-12" cy="-6" r="2.2" fill="${IV}" opacity=".7"/><circle cx="12" cy="-6" r="2.2" fill="${IV}" opacity=".7"/></g><path d="M0-7V7" stroke="${OL2}" stroke-width="2" stroke-linecap="round"/><path d="M0-7C-2-11-4-12-6-12M0-7C2-11 4-12 6-12" stroke="${OL2}" stroke-width=".7" fill="none"/></g>`}
function key(s,c){return `<g transform="scale(${f(s)})"><circle r="11" fill="none" stroke="${c}" stroke-width="3.4"/><circle r="5" fill="none" stroke="${c}" stroke-width="2"/><path d="M-11 0C-15-6-15 6-11 0M11 0C15-6 15 6 11 0" fill="${c}"/><path d="M0 11V54" stroke="${c}" stroke-width="3.6" stroke-linecap="round"/><path d="M0 42h10v4H4v4h8v4H0M0 18h4" stroke="${c}" stroke-width="3" fill="none"/><path d="M-4 16h8" stroke="${c}" stroke-width="3"/></g>`}
function lantern(s,on){return `<g transform="scale(${f(s)})"><path d="M0-34V-24" stroke="${OL2}" stroke-width="2"/><circle cy="-36" r="3" fill="none" stroke="${OL2}" stroke-width="1.6"/><path d="M-12-14L-8-24H8L12-14Z" fill="${OL2}"/><path d="M-10-14H10V14H-10Z" fill="${on?'#ffe7a8':'#e8dcc0'}" opacity=".92"/><path d="M-10-14H10V14H-10ZM0-14V14M-10 0H10" fill="none" stroke="${OL2}" stroke-width="1.6"/><path d="M-13 14H13L10 20H-10Z" fill="${OL2}"/>${on?`<path d="M0 6C-3 2-2-3 0-6 2-3 3 2 0 6Z" fill="#f2a83a"/>`:''}</g>`}
function door(w,h,open){const r=w/2;let s=`<path d="M${f(-r-8)} ${h}V0A${f(r+8)} ${f(r+8)} 0 0 1 ${f(r+8)} 0V${h}Z" fill="${ST2}"/>`;
 for(let i=0;i<9;i++){const a=Math.PI+i*Math.PI/8;s+=`<path d="M${f(Math.cos(a)*(r+1))} ${f(Math.sin(a)*(r+1))}L${f(Math.cos(a)*(r+8))} ${f(Math.sin(a)*(r+8))}" stroke="${IV}" stroke-width="1.2" opacity=".7"/>`}
 s+=`<path d="M${-r} ${h}V0A${r} ${r} 0 0 1 ${r} 0V${h}Z" fill="#fff3c9"/><path d="M${-r} ${h}V0A${r} ${r} 0 0 1 ${r} 0V${h}Z" fill="url(#bmD)"/>`;
 /* за дверью видно цветы и тропинку */
 s+=`<path d="M${f(-r*.3)} ${h}L${f(-r*.06)} ${f(h*.55)}H${f(r*.12)}L${f(r*.5)} ${h}Z" fill="${ST}" opacity=".8"/>`;
 for(let i=0;i<10;i++){const x=-r+((i*37)%100)/100*w,y=h*.5+((i*53)%40)/100*h;s+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(w*.035)}" fill="${[PK,TC,GD,IV][i%4]}"/>`}
 const pw=open?w*.55:w;s+=`<g transform="translate(${-r} 0)${open?' skewY(8)':''}"><path d="M0 ${h}V0A${r} ${r} 0 0 1 ${f(pw)} ${f(open?-r*.3:0)}V${h}Z" fill="${WD}"/>`;
 for(let i=1;i<5;i++)s+=`<path d="M${f(pw*i/5)} ${f(-r*.9)}V${h}" stroke="${WD2}" stroke-width="1.2" opacity=".6"/>`;
 s+=`<path d="M0 ${f(h*.2)}H${f(pw*.6)}M0 ${f(h*.75)}H${f(pw*.6)}" stroke="#3d3a30" stroke-width="${f(w*.05)}" stroke-linecap="round"/><circle cx="${f(pw*.85)}" cy="${f(h*.5)}" r="${f(w*.04)}" fill="${GD}"/><path d="M${f(pw*.85)} ${f(h*.56)}v${f(h*.06)}" stroke="#3d3a30" stroke-width="${f(w*.035)}"/></g>`;
 return s}
function wall(x0,x1,y0,y1,r){let s=`<rect x="${f(x0)}" y="${f(y0)}" width="${f(x1-x0)}" height="${f(y1-y0)}" fill="${ST}"/>`;const bh=13;
 for(let y=y0,j=0;y<y1;y+=bh,j++){s+=`<path d="M${f(x0)} ${f(y)}H${f(x1)}" stroke="${ST2}" stroke-width="1"/>`;for(let x=x0+(j%2?14:0);x<x1;x+=28+r()*6)s+=`<path d="M${f(x)} ${f(y)}v${bh}" stroke="${ST2}" stroke-width="1"/>`}
 s+=`<rect x="${f(x0)}" y="${f(y0-8)}" width="${f(x1-x0)}" height="10" fill="${ST2}"/><rect x="${f(x0)}" y="${f(y0-10)}" width="${f(x1-x0)}" height="4" fill="#ddd3bb"/>`;return s}
function ivy(cx,cy,R,n,r,pal){let s='';for(let i=0;i<n;i++){const a=r()*6.283,d=Math.sqrt(r())*R;s+=K.leaf(cx+Math.cos(a)*d,cy+Math.sin(a)*d*.7,6+r()*8,r()*360,pal[Math.floor(r()*pal.length)],f(.8+r()*.2))}return s}
function sheet(w,c,r){/* гербарный лист: бумага, засушенный цветок, этикетка */
 const h=w*1.32;return `<rect x="2" y="3" width="${w}" height="${f(h)}" fill="${OL2}" opacity=".18"/><rect width="${w}" height="${f(h)}" fill="#fbf7ea"/><g transform="translate(${f(w*.48)} ${f(h*.8)})">${c==='f'?fern(h*.62,SG2):sprig(h*.66,OL,'#9c86b8')}</g>
<rect x="${f(w*.5)}" y="${f(h*.8)}" width="${f(w*.42)}" height="${f(h*.14)}" fill="${IV}" stroke="${ST2}" stroke-width=".6"/><path d="M${f(w*.55)} ${f(h*.85)}h${f(w*.3)}M${f(w*.55)} ${f(h*.89)}h${f(w*.2)}" stroke="${OL2}" stroke-width=".7" opacity=".6"/>
<rect x="${f(w*.3)}" y="-4" width="${f(w*.4)}" height="10" fill="${PK}" opacity=".75" transform="rotate(-4 ${f(w*.5)} 0)"/>`}

/* ---- сцена ---- */
const b_robin=()=>K.art('bloom/characters/robin','-22 -24 42 30'),b_robin0=()=>`<path d="M-10-6C-12-14-6-20 2-20 8-20 12-16 12-10 12-2 4 2-4 0L-14 2Z" fill="#8a6a4a"/><path d="M2-18C8-16 10-10 8-4 4 0-2 0-4-4-2-10-2-16 2-18Z" fill="#e46a3a"/><circle cx="5" cy="-15" r="1.3" fill="#1a1010"/><path d="M11-14l5 1.4-5 1.4Z" fill="#3a2a1a"/><path d="M-12 0l-6 2 4-5Z" fill="#6a4a30"/><path d="M-2 0v4M2 0v4" stroke="#5a3a20" stroke-width=".8"/><path d="M-8-10q6-4 10 2" stroke="#6a4a30" stroke-width="1.4" fill="none"/>`;;
/* герои «Таинственного сада» (книга 1911, общественное достояние): девочка с ключом, мальчик с лопатой, малиновка */
const mary=()=>K.art('bloom/characters/girl','-30 -104 60 108'),mary0=()=>{const [x,y]=K.hand(-1,50,60);return K.kid({skin:'#f1d3bd',hair:'#4a3024',hs:'bob',body:'coat',c:'#8a5a3e',c2:'#6a4230',collar:'#f2e6d0',leg:'#4a3a36',shoe:'#2a2020',aL:[50,60],aR:[20,10],look:.5,
 front:`<g transform="translate(${x} ${y}) rotate(-30)"><circle cx="0" cy="-6" r="3.6" fill="none" stroke="#c99a3a" stroke-width="1.8"/><path d="M0-2.4V10M0 7h3.4M0 10h2.4" stroke="#c99a3a" stroke-width="1.8"/></g>`})};
const dickon=()=>K.art('bloom/characters/gardener','-30 -104 60 150'),dickon0=()=>{const [x,y]=K.hand(-1,30,-50);return K.kid({skin:'#e8c0a0',hair:'#b5642e',hs:'spik',body:'shirt',c:'#d8c49a',c2:'#b8a478',leg:'#5a6a4a',lw:6,shoe:'#4a3424',belt:'#6a4a30',aL:[30,-50],aR:[15,20],slv:.6,look:-.4,
 front:`<g transform="translate(${x} ${y})"><path d="M0-14V36" stroke="#8a6034" stroke-width="2.4"/><path d="M-4-16h8" stroke="#8a6034" stroke-width="2.4" stroke-linecap="round"/><path d="M-5 34h10l-1 10q-4 4-8 0Z" fill="#9aa4a8"/></g>`})};
const at=(x,y,sc,body,cl='kSw')=>`<g transform="translate(${f(x)} ${f(y)}) scale(${f(sc)})"><g class="${cl}">${body}</g></g>`;
const sh=(x,y,w)=>`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(w)}" ry="${f(w*.22)}" fill="#4c5530" opacity=".22"/>`;
function bloom(W,H,h){const r=K.rng(41),wide=W>560,u=Math.max(.8,Math.min(1.25,Math.min(W,H*.9)/400));
 const hz=wide?H*.4:Math.min(H*.35,256*u),wt=hz-(wide?150:150)*u;
 let s=`<defs><linearGradient id="bmB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f0e2"/><stop offset=".5" stop-color="#e7e8d6"/><stop offset="1" stop-color="#d9dec8"/></linearGradient>
<radialGradient id="bmS" cx=".7" cy=".05" r=".8"><stop offset="0" stop-color="#fff6d8"/><stop offset=".5" stop-color="#fff6d8" stop-opacity=".25"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></radialGradient>
<radialGradient id="bmD" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#fffbe8"/><stop offset=".6" stop-color="#f4dc98" stop-opacity=".7"/><stop offset="1" stop-color="${SG}" stop-opacity=".9"/></radialGradient>
<linearGradient id="bmX"><stop offset="0" stop-color="#f4f0e2" stop-opacity=".78"/><stop offset=".7" stop-color="#f4f0e2" stop-opacity=".5"/><stop offset="1" stop-color="#f4f0e2" stop-opacity="0"/></linearGradient><linearGradient id="bmM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef0e0" stop-opacity="0"/><stop offset="1" stop-color="#eef0e0" stop-opacity=".9"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#bmB)"/><rect width="${W}" height="${H}" fill="url(#bmS)"/>`;
 /* дальние деревья за стеной, в дымке */
 for(let i=0;i<Math.round(W/40);i++){const x=r()*W,y=wt-10+r()*20,R=(30+r()*30)*u;s+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(R)}" fill="${i%2?'#b9c6a8':'#a9b996'}" opacity=".7"/>`}
 /* стена */
 s+=wall(-10,W+10,wt,hz,r);
 /* плющ на стене */
 const IP=['#6b7445','#7f9670','#56603a','#93a77f','#4c5530'];
 for(let i=0;i<(wide?9:5);i++){const x=r()*W,y=wt+r()*(hz-wt)*.6;s+=ivy(x,y,(26+r()*30)*u,30,r,IP)}
 s+=ivy(W*.02,wt,40*u,40,r,IP)+ivy(W*.98,wt+10,46*u,46,r,IP);
 /* гербарные листы, приколотые к стене */
 s+=`<g transform="translate(${f(wide?W*.655:W*.05)} ${f(wt+16*u)}) rotate(-5) scale(${f(u*(wide?1:.85))})">${sheet(54,'f',r)}</g>`;
 if(wide)s+=`<g transform="translate(${f(W*.735)} ${f(wt+30*u)}) rotate(4) scale(${f(u)})">${sheet(48,'l',r)}</g>`;
 else s+=`<g transform="translate(${f(W*.22)} ${f(wt+30*u)}) rotate(5) scale(${f(u*.75)})">${sheet(48,'l',r)}</g>`;
 /* ключ с биркой на гвоздике */
 const kx=wide?W*.86:W*.43,ky=wt+20*u;
 s+=`<circle cx="${f(kx)}" cy="${f(ky-6*u)}" r="${f(2*u)}" fill="${OL2}"/><path d="M${f(kx)} ${f(ky-6*u)}L${f(kx-8*u)} ${f(ky+4*u)}" stroke="${TC}" stroke-width="1.2"/><g transform="translate(${f(kx-8*u)} ${f(ky+14*u)}) rotate(14) scale(${f(.62*u)})">${key(1,'#9a7a38')}</g>
<g transform="translate(${f(kx+6*u)} ${f(ky+30*u)}) rotate(-8)"><path d="M0 0H${f(34*u)}V${f(18*u)}H0L${f(-6*u)} ${f(9*u)}Z" fill="#e9d3a8"/><circle cx="${f(-1*u)}" cy="${f(9*u)}" r="${f(1.6*u)}" fill="${OL2}"/><text x="${f(16*u)}" y="${f(13*u)}" font-size="${f(9*u)}" text-anchor="middle" fill="${OL2}" font-family="Georgia,serif" font-style="italic">2027</text></g>`;
 /* дверь в стене с цветочной аркой */
 const dx=wide?W*.555:W*.73,dw=(wide?64:52)*u,dh=(wide?104:84)*u;
 s+=`<g transform="translate(${f(dx)} ${f(hz-dh)})">${door(dw,dh,1)}</g>`;
 let arch='';for(let i=0;i<=16;i++){const a=Math.PI+i*Math.PI/16,R=dw*.5+14*u,x=dx+Math.cos(a)*R,y=hz-dh+Math.sin(a)*R;arch+=ivy(x,y,8*u,5,r,IP);if(i%3===1)arch+=K.rose(x,y,(5+r()*3)*u,i%2?PK2:TC,PK,'#9a4a3a')}
 for(let i=0;i<6;i++){const y=hz-dh+i*dh/6;arch+=ivy(dx-dw*.5-12*u,y,7*u,4,r,IP)+ivy(dx+dw*.5+12*u,y,7*u,4,r,IP);if(i%2)arch+=K.rose(dx+dw*.5+13*u,y,5*u,PK2,PK,'#9a4a3a')}
 s+=arch;
 /* фонарь на кронштейне у двери */
 const lx=dx-dw*.5-26*u,ly=hz-dh-4*u;
 s+=`<path d="M${f(lx+16*u)} ${f(ly-26*u)}H${f(lx)}V${f(ly-20*u)}" stroke="${OL2}" stroke-width="${f(2*u)}" fill="none"/><path d="M${f(lx+16*u)} ${f(ly-26*u)}q-6 6-14 4" stroke="${OL2}" stroke-width="1.2" fill="none"/><g transform="translate(${f(lx)} ${f(ly+10*u)})">${lantern(.7*u,1)}</g>`;
 /* лужайка и дорожка из камней от двери к нам */
 s+=`<rect y="${f(hz)}" width="${W}" height="${f(H-hz)}" fill="#dde3cb"/><rect y="${f(hz)}" width="${W}" height="${f(H-hz)}" fill="url(#bmM)"/>`;
 for(let i=0;i<9;i++){const t=i/8,y=hz+6+Math.pow(t,1.6)*(H-hz-20),x=dx+(W*.38-dx)*Math.pow(t,1.2)+Math.sin(t*5)*16*u,sz=(6+t*44)*u;s+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(sz)}" ry="${f(sz*.34)}" fill="${ST}" opacity="${f(.55+t*.2)}"/><ellipse cx="${f(x)}" cy="${f(y-sz*.06)}" rx="${f(sz*.85)}" ry="${f(sz*.25)}" fill="#e4dcc6" opacity="${f(.5+t*.2)}"/>`}
 /* сад с тропинками: кусты-шары и цветочные бордюры вдоль дорожки */
 for(let i=0;i<14;i++){const t=.12+i/14*.85,y=hz+6+Math.pow(t,1.6)*(H-hz-20),x0=dx+(W*.38-dx)*Math.pow(t,1.2)+Math.sin(t*5)*16*u,side=i%2?1:-1,off=(18+t*80)*u,x=x0+side*off,k=(.5+t*1.1)*u;
  if(x<-20||x>W+20)continue;
  if(i%3===0)s+=`<ellipse cx="${f(x)}" cy="${f(y+6*k)}" rx="${f(16*k)}" ry="${f(4*k)}" fill="${OL2}" opacity=".25"/><circle cx="${f(x)}" cy="${f(y-6*k)}" r="${f(10*k)}" fill="${OL2}" opacity=".5"/>`+ivy(x,y-7*k,12*k,22,r,['#7f9670','#93a77f','#6b7445','#a9b996'])+(i%2?K.rose(x+3*k,y-10*k,3.4*k,PK2,PK,'#9a4a3a'):'');
  else for(let j=0;j<7;j++){const fx2=x+(r()-.5)*30*k,fy2=y+(r()-.5)*8*k;s+=`<path d="M${f(fx2)} ${f(fy2+6*k)}v${f(-8*k)}" stroke="${OL}" stroke-width="1"/><circle cx="${f(fx2)}" cy="${f(fy2-3*k)}" r="${f((2+r()*1.6)*k)}" fill="${[PK,TC,IV,GD,'#9c86b8'][j%5]}"/>`}}
 /* клумбы вдоль стены */
 for(let i=0;i<Math.round(W/9);i++){const x=r()*W;if(Math.abs(x-dx)<dw*.7)continue;const y=hz-2+r()*8,l=(14+r()*26)*u;
  s+=`<path d="M${f(x)} ${f(y)}q${f((r()-.5)*6)} ${f(-l*.6)} ${f((r()-.5)*4)} ${f(-l)}" stroke="${r()<.5?SG2:OL}" stroke-width="1.3" fill="none"/>`;
  const fx=x+(r()-.5)*4,fy=y-l;s+=r()<.5?`<circle cx="${f(fx)}" cy="${f(fy)}" r="${f((2+r()*2.4)*u)}" fill="${[PK,TC,IV,GD,'#9c86b8'][Math.floor(r()*5)]}"/>`:`<g transform="translate(${f(fx)} ${f(fy)})">${daisy(5*u,IV,GD)}</g>`}
 /* дальние фонари вдоль тропы — на широком экране */
 if(wide)[.12,.9].forEach((p,i)=>{s+=`<path d="M${f(W*p)} ${f(H*.92)}V${f(H*.66)}" stroke="${OL2}" stroke-width="${f(2.4*u)}"/><g transform="translate(${f(W*p)} ${f(H*.66)})">${lantern(.9*u,1)}</g>`});
 if(wide)s+=`<rect width="${f(W*.55)}" height="${f(hz)}" fill="url(#bmX)"/>`;
 /* передний план: травы, лаванда, папоротник, крупная роза в углу */
 for(let i=0;i<Math.round(W/5);i++){const x=r()*W,y=H+4,l=(20+r()*50)*u*(Math.abs(x-W/2)>W*.3?1.4:.7);s+=`<path d="M${f(x)} ${f(y)}q${f((r()-.5)*10)} ${f(-l*.6)} ${f((r()-.5)*14)} ${f(-l)}" stroke="${['#7f9670','#6b7445','#93a77f'][i%3]}" stroke-width="${f(1+r()*1.2)}" fill="none"/>`}
 s+=`<g transform="translate(${f(W*.06)} ${f(H+4)}) scale(${f(u)})">${sprig(90,OL,'#9c86b8')}</g><g transform="translate(${f(W*.11)} ${f(H+4)}) rotate(10) scale(${f(u)})">${sprig(70,OL,'#b49ccc')}</g><g transform="translate(${f(W*.93)} ${f(H+6)}) rotate(-14) scale(${f(u)})">${fern(110,'#6b7a4f')}</g>`;
 s+=K.rose(W-18*u,H-40*u,16*u,TC,'#d98a6a','#8a3c2a')+K.rose(W-44*u,H-22*u,11*u,PK2,PK,'#9a4a3a')+K.leaf(W-30*u,H-58*u,18*u,-30,OL)+K.leaf(W-6*u,H-60*u,16*u,20,SG2);
 /* верхние ветки, свисающие сверху */
 s+=ivy(W*.15,0,60*u,50,r,['#93a77f','#7f9670','#b5c39f'])+ivy(W*.92,-6,50*u,40,r,['#93a77f','#7f9670','#b5c39f']);
 for(let i=0;i<5;i++){const x=W*(.05+i*.06);s+=`<path d="M${f(x)} 0q${f(6*u)} ${f(40*u)} ${f(-4*u)} ${f((60+i*18)*u)}" stroke="${OL}" stroke-width="1" fill="none"/>`+K.leaf(x-4*u,(60+i*18)*u,10*u,170+i*10,'#7f9670')}
 /* ---- живой слой ---- */
 let fx=`<defs><radialGradient id="bmL"><stop offset="0" stop-color="#ffe7a8" stop-opacity=".9"/><stop offset="1" stop-color="#ffe7a8" stop-opacity="0"/></radialGradient></defs>`;
 fx+=`<circle class="bmGl" cx="${f(lx)}" cy="${f(ly+10*u)}" r="${f(30*u)}" fill="url(#bmL)"/><ellipse class="bmGl" style="animation-delay:-1.6s" cx="${f(dx)}" cy="${f(hz-dh*.4)}" rx="${f(dw*.7)}" ry="${f(dh*.6)}" fill="url(#bmL)" opacity=".6"/>`;
 if(wide)[.12,.9].forEach((p,i)=>{fx+=`<circle class="bmGl" style="animation-delay:-${i}s" cx="${f(W*p)}" cy="${f(H*.66)}" r="${f(34*u)}" fill="url(#bmL)"/>`});
 const BF=[[PK,TC],[GD,TC],[IV,SG2],['#b49ccc','#8a73a8']];
 for(let i=0;i<(wide?6:4);i++){const x=W*(.1+r()*.8),y=hz-(30+r()*120)*u,c=BF[i%4];fx+=`<g transform="translate(${f(x)} ${f(y)})"><g class="bmFly" style="animation-delay:-${f(r()*14)}s;animation-duration:${f(12+r()*8)}s">${butterfly(.5*u,c[0],c[1],'bmWg','animation-delay:-'+f(r())+'s')}</g></g>`}
 for(let i=0;i<(wide?16:10);i++){const x=r()*W;fx+=`<g transform="translate(${f(x)} -20)"><path class="bmPt" style="animation-delay:-${f(r()*16)}s;animation-duration:${f(14+r()*8)}s" d="M0 0C4-5 10-4 10 0 7 5 3 5 0 0Z" fill="${i%3?PK:IV}" opacity=".85"/></g>`}
 /* герои у двери: девочка с ключом, мальчик с лопатой, малиновка на арке */
 {const my=hz+(wide?26:20)*u,mx=wide?W*.64:W*.47,ms=(wide?1.25:1.06)*u,kx2=wide?W*.76:W*.2,ks=(wide?1.25:1.02)*u;
 fx+=sh(mx,my,16*ms)+sh(kx2,my+4*u,16*ks)+at(kx2,my+4*u,ks,dickon())+at(mx,my,ms,mary());
 fx+=`<g transform="translate(${f(lx+8*u)} ${f(ly-27*u)}) scale(${f(.85*u)})"><g class="kBb">${b_robin()}</g></g>`}
 return [s,h.rm?fx.replace(/class="bm\w+"/g,''):fx]}

/* ---- интерфейс ---- */
const uRose=K.uri(`<g transform='translate(36 58) rotate(-20)'><path d='M0 0C2-20-2-34 0-44' stroke='${OL}' stroke-width='1.6' fill='none'/>${K.leaf(0,-18,16,-60,SG2)}${K.leaf(0,-26,14,55,OL)}${K.rose(0,-46,11,TC,'#d98a6a','#8a3c2a')}</g><rect x='18' y='44' width='30' height='9' fill='${PK}' opacity='.75' transform='rotate(-30 33 48)'/>`,'0 0 72 72');
const uLav=K.uri(`<g transform='translate(36 66) rotate(18)'>${sprig(62,OL,'#9c86b8')}</g><rect x='22' y='42' width='30' height='9' fill='${GD}' opacity='.6' transform='rotate(14 37 46)'/>`,'0 0 72 72');
const uFern=K.uri(`<g transform='translate(36 68) rotate(-12)'>${fern(64,SG2)}</g>`,'0 0 72 72');
const uBfly=K.uri(`<g transform='translate(36 30) rotate(-14)'>${butterfly(1.4,PK,TC)}</g>`,'0 0 72 60');
const uKey=K.uri(`<g transform='translate(18 14) rotate(-35)'>${key(.8,'#9a7a38')}</g>`,'0 0 60 60');
const uRule=K.uri(`<path d='M2 8C30 4 60 10 90 6S140 8 158 6' stroke='${OL}' stroke-width='1' fill='none'/>${[20,46,72,98,124].map((x,i)=>K.leaf(x,7,8,i%2?50:130,i%2?SG2:OL)).join('')}<circle cx='150' cy='6' r='3' fill='${TC}'/>`,'0 0 160 14');
const uBrand=K.uri(`<g transform='translate(12 21)'>${sprig(20,OL,'#9c86b8')}</g>${K.rose(17,7,5,TC,'#d98a6a','#8a3c2a')}`,'0 0 24 24');
const uFoot=K.uri(`${[0,1,2,3,4,5,6].map(i=>`<path d='M${10+i*16} 70q${i%2?4:-4} -${18+i*3} ${i%2?-2:2} -${30+i*5}' stroke='${i%2?SG2:OL}' stroke-width='1.2' fill='none'/>`).join('')}<g transform='translate(40 ${70-38})'>${daisy(5,IV,GD)}</g><circle cx='90' cy='30' r='3' fill='${PK}'/><circle cx='26' cy='38' r='2.4' fill='${TC}'/>`,'0 0 120 72');
const emp=K.uri(`<path d='M0 18V-4' stroke='#000' stroke-width='2.4' stroke-linecap='round'/>${K.leaf(0,4,12,-55,'#000')}${K.leaf(0,-2,12,55,'#000')}<circle cy='-10' r='6' fill='#000'/><circle cx='-6' cy='-15' r='4' fill='#000'/><circle cx='6' cy='-15' r='4' fill='#000'/>`,'-24 -24 48 48');
const tape=`linear-gradient(${PK}b0,${PK}b0) 50% 0/68px 14px no-repeat`;

const M={
font:'Cormorant+Garamond:ital,wght@0,600;1,500;1,600&family=Bad+Script',
css:K.skin('bloom',{
 vars:`--ib:#2f3524;--mb:#5a5f48;--inbg:#fffdf6;--shbg:#fbf8ef;--soft:#f3efdf;--softink:#2f3524;--fn:"Cormorant Garamond",Georgia,serif;--fns:1.16;--chip:#fbf8efd9;--shelf:#a79c82;--shelf2:#7d735c;--emp:${emp}`,
 body:`background:#e3e5d2`,ht:236,htd:232,
 surf:`background:${tape},#fbf8ef var(--grain);color:#2f3524;border-radius:2px;box-shadow:0 1px 0 #fff inset,0 0 0 1px #d8d0b8,0 18px 30px -20px #4c553088`,
 pad:'28px 22px 24px',ink:'#2f3524',head:OL2,
 corner:[uRose,64,64,'right:-2px;top:-14px'],cornerSpan:'top:-30px',
 corner2:uLav,corner3:uFern,
 foot:[uFoot,120,72,'right:10px;bottom:4px;opacity:.5'],foot2:uBfly,
 rule:[uRule,150,13],
 btn:`background:${OL};color:${IV};box-shadow:inset 0 0 0 1px #ffffff30,0 8px 16px -10px ${OL2};border-radius:999px`,
 ghost:`background:transparent;color:${OL2};box-shadow:inset 0 0 0 1.5px ${OL}`,
 chip:`background:#fbf8efd9;color:#2f3524;box-shadow:inset 0 0 0 1px #cfc6ad`,
 chipIn:`background:#fffdf6;color:#2f3524;box-shadow:inset 0 0 0 1px #d8d0b8`,
 chipOn:`background:${OL};color:${IV};box-shadow:0 6px 14px -8px ${OL2}`,
 bar:`linear-gradient(90deg,${SG},${OL})`,track:'#6b744522',acc:TC,road:'#6b744566',
 field:`background:#fffdf6;color:#2f3524;border-color:#d8d0b8`,
 brand:uBrand,
 qt:`background:${tape},#f6efdc var(--grain);color:#2f3524;border-radius:2px;box-shadow:0 0 0 1px #d8d0b8,0 18px 30px -20px #4c553088;padding:34px 96px 24px 22px`,
 dcf:`background:repeating-linear-gradient(60deg,transparent 0 16px,#ffffff14 16px 17px),${OL};color:${IV};box-shadow:inset 0 0 0 6px ${OL},inset 0 0 0 7px ${GD}`,
 pin:`background:#fbf8ef;color:#2f3524;box-shadow:inset 0 0 0 1px ${SG2}`,
 extra:`[data-w=bloom] h1{font-style:italic;letter-spacing:-.01em}
[data-w=bloom] .hero .sub,[data-w=bloom] .hero p{color:#3d4330}
[data-w=bloom] .qt::after{content:"";position:absolute;right:10px;top:50%;width:78px;height:78px;transform:translateY(-50%);background:${uBfly} center/contain no-repeat}
[data-w=bloom] .qt blockquote{font-weight:600}
[data-w=bloom] .note{background:${tape},#f3efdf var(--grain)}
[data-w=bloom] .ck{color:${SG2}}[data-w=bloom] .ck .s{fill:${TC}}[data-w=bloom] .ck .e{fill:${GD}}
[data-w=bloom] .tag{color:#4c5530}
@media(max-width:420px){[data-w=bloom] .qt{padding-right:80px}[data-w=bloom] .qt::after{width:62px;height:62px}}`,
 anim:`.bmGl{animation:bmGl 3.2s ease-in-out infinite alternate}@keyframes bmGl{from{opacity:.45}to{opacity:1}}
.bmFly{animation:bmFly 16s ease-in-out infinite}@keyframes bmFly{0%,100%{transform:translate(0,0)}25%{transform:translate(40px,-18px)}50%{transform:translate(10px,-46px)}75%{transform:translate(-30px,-14px)}}
.bmWg{transform-box:fill-box;transform-origin:center;animation:bmWg .5s ease-in-out infinite alternate}@keyframes bmWg{to{transform:scaleX(.35)}}
.bmPt{animation:bmPt 18s linear infinite}@keyframes bmPt{0%{transform:translate(0,0) rotate(0);opacity:0}10%{opacity:.9}100%{transform:translate(-60px,105vh) rotate(540deg);opacity:0}}
@media(prefers-reduced-motion:reduce){.bmGl,.bmFly,.bmWg,.bmPt{animation:none}}`
}),
scene(W,H,h){return h.rit?bloom(W,H,h)[0]:''},
bg(W,H,h){return bloom(W,H,h)},
cells:`<symbol id="yc0" viewBox="0 0 20 20"><path d="M10 16V10" stroke="#9caf88" stroke-width="1.2" stroke-linecap="round" opacity=".6"/></symbol>
<symbol id="yc1" viewBox="0 0 20 20"><path d="M10 17V9" stroke="#6b7445" stroke-width="1.3"/><path d="M10 12c-3 0-4-2-4-4 3 0 4 2 4 4z" fill="#9caf88"/></symbol>
<symbol id="yc2" viewBox="0 0 20 20"><path d="M10 18V10" stroke="#6b7445" stroke-width="1.3"/><circle cx="10" cy="8" r="4.2" fill="#d9a5a0"/><circle cx="10" cy="8" r="1.6" fill="#d4b062"/></symbol>
<symbol id="yc3" viewBox="0 0 20 20"><path d="M10 19V11" stroke="#6b7445" stroke-width="1.4"/><path d="M10 11c-4 0-5-3-4-5" stroke="#6b7445" stroke-width="1" fill="none"/><circle cx="10" cy="8" r="6" fill="#c0694a"/><circle cx="10" cy="8" r="3.6" fill="#d98a6a"/><path d="M8 8a2 2 0 1 1 2 2" stroke="#8a3c2a" fill="none"/></symbol>
<symbol id="ycf" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1" fill="#6b7445" opacity=".35"/></symbol>`
};
(self.MW=self.MW||{}).bloom=M;self.MWready&&self.MWready('bloom');
});
if(!self.MWK&&!document.querySelector('script[src="w/kit.js"]')){const s=document.createElement('script');s.src='w/kit.js';document.head.appendChild(s)}
