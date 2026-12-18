/* Общий набор для сказочных миров (Дежавю, Гербарий, Чаща, Нора, Неверленд, Изумрудный).
   Грузится лениво вместе с миром. Мир описывает палитру, поверхности и орнаменты, а kit собирает из этого
   CSS для всех разделов приложения: карточки, цели, грядки, заметки, кнопки, чипы, поля, пустые состояния.
   Рисунки — функции, которые возвращают SVG-строку; из них же делаются data:URI для CSS, поэтому стиль един. */
(()=>{
const f=n=>Math.round(n*10)/10;
const K={f,
 /* svg → url("data:...") для CSS; одинарные кавычки внутри, чтобы строка была короче */
 uri(svg,vb){return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='${vb}'>${svg.replace(/"/g,"'")}</svg>`).replace(/%20/g,' ').replace(/%3D/g,'=').replace(/%3A/g,':').replace(/%2F/g,'/').replace(/%2C/g,',').replace(/%3B/g,';')}")`},
 rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}},
 /* звезда-искра с 4 лучами */
 /* акварельный герой из assets/worlds: те же координаты, что у плоского (ступни в 0,0) */
 art:(p,vb)=>{const[x,y,w,h]=vb.split(' ');return `<image href="assets/worlds/${p}.svg" x="${x}" y="${y}" width="${w}" height="${h}"/>`},
 spark:(x,y,r,c,cl)=>`<path${cl?` class="${cl}"`:''} d="M${f(x)} ${f(y-r)}C${f(x+r*.12)} ${f(y-r*.12)} ${f(x+r*.12)} ${f(y-r*.12)} ${f(x+r)} ${f(y)}C${f(x+r*.12)} ${f(y+r*.12)} ${f(x+r*.12)} ${f(y+r*.12)} ${f(x)} ${f(y+r)}C${f(x-r*.12)} ${f(y+r*.12)} ${f(x-r*.12)} ${f(y+r*.12)} ${f(x-r)} ${f(y)}C${f(x-r*.12)} ${f(y-r*.12)} ${f(x-r*.12)} ${f(y-r*.12)} ${f(x)} ${f(y-r)}Z" fill="${c}"/>`,
 /* пятиконечная звезда */
 star(x,y,R,c,rot=0){let d='';for(let i=0;i<10;i++){const a=(rot-90+i*36)*Math.PI/180,r=i%2?R*.42:R;d+=(i?'L':'M')+f(x+Math.cos(a)*r)+' '+f(y+Math.sin(a)*r)}return `<path d="${d}Z" fill="${c}"/>`},
 /* облако из кругов */
 cloud(x,y,w,c,o=1,cl=''){const h=w*.32;return `<g${cl?` class="${cl}"`:''} opacity="${o}"><ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(w/2)}" ry="${f(h*.42)}" fill="${c}"/><circle cx="${f(x-w*.2)}" cy="${f(y-h*.25)}" r="${f(h*.48)}" fill="${c}"/><circle cx="${f(x+w*.05)}" cy="${f(y-h*.45)}" r="${f(h*.62)}" fill="${c}"/><circle cx="${f(x+w*.27)}" cy="${f(y-h*.2)}" r="${f(h*.42)}" fill="${c}"/></g>`},
 /* лист: основание в (x,y), длина l, угол a */
 leaf:(x,y,l,a,c,o)=>`<path d="M0 0C${f(l*.42)} ${f(-l*.25)} ${f(l*.3)} ${f(-l*.8)} 0 ${f(-l)}C${f(-l*.3)} ${f(-l*.8)} ${f(-l*.42)} ${f(-l*.25)} 0 0Z" transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})" fill="${c}"${o!=null?` opacity="${o}"`:''}/>`,
 /* роза сверху: слоёные лепестки */
 rose(x,y,r,a,b,c2){let s=`<g transform="translate(${f(x)} ${f(y)})"><circle r="${f(r)}" fill="${a}"/>`;
  for(let i=0;i<6;i++){const t=i*60;s+=`<path d="M0 0C${f(-r*.9)} ${f(-r*.3)} ${f(-r*.7)} ${f(-r*1.05)} 0 ${f(-r*.98)}" transform="rotate(${t})" fill="${b}" opacity=".55"/>`}
  s+=`<circle r="${f(r*.62)}" fill="${b}"/><path d="M${f(-r*.45)} 0A${f(r*.45)} ${f(r*.45)} 0 1 1 ${f(r*.2)} ${f(r*.38)}" fill="none" stroke="${c2}" stroke-width="${f(r*.12)}"/><path d="M${f(-r*.15)} ${f(-r*.05)}A${f(r*.2)} ${f(r*.2)} 0 1 1 ${f(r*.12)} ${f(r*.14)}" fill="none" stroke="${c2}" stroke-width="${f(r*.1)}"/></g>`;return s},
 /* фон «бумага» с волокнами — без фильтров, дёшево */
 fibers(W,H,n,c,o,r){let s='';for(let i=0;i<n;i++){const x=r()*W,y=r()*H,l=4+r()*14;s+=`<path d="M${f(x)} ${f(y)}q${f(l/2)} ${f((r()-.5)*3)} ${f(l)} ${f((r()-.5)*2)}" stroke="${c}" stroke-width=".5" fill="none" opacity="${f(o*(.4+r()*.6))}"/>`}return s},
 /* частицы для живого слоя: класс анимации + случайная задержка */
 dots(n,r,fn){let s='';for(let i=0;i<n;i++)s+=fn(i,r);return s}
};

/* CSS мира из описания. c:
   vars — строка переменных; body — фон body; ht/htd — отступ героя (моб./десктоп) под сцену;
   surf — стиль поверхностей; pad — внутренний отступ карточек; ink/mute — текст на поверхностях;
   corner — [uri,w,h,css] орнамент в углу карточки; corner2 — второй вариант для чётных;
   foot — [uri,w,h,css] рисунок внизу карточки; rule — [uri,w,h] росчерк под заголовком;
   btn, ghost, chip, chipOn, bar, brand — стили; anim — keyframes и классы живого слоя; extra — сырой CSS */
K.skin=(id,c)=>{const P=`[data-w=${id}]`,S=`:is(.card,.goal,.bed,.tree,.mo,.note,.sec .bd,.vb)`;
 let s=`${P}{${c.vars}}
${P} body{${c.body}}
${P} .hero{padding-top:${c.ht}px}@media(min-width:960px){${P} .hero{padding-top:${c.htd}px}}
${P} #sky{background:transparent}${P} #sky::after{display:none}
${P} ${S}{position:relative;${c.surf}}
${P} :is(.card,.goal){padding:${c.pad||'22px 20px'}}@media(max-width:420px){${P} :is(.card,.goal){padding:24px 16px 20px}}
${P} :is(.card,.goal)>*{position:relative}
${P} .note{color:${c.ink}}${P} .note p{color:inherit}
${P} :is(.card,.goal) :is(h2,h3){color:${c.head||c.ink}}
${P} :is(.card>h2,.gh>h2,.gw>h2){padding-bottom:${c.rule?c.rule[2]+8:0}px;${c.rule?`background:${c.rule[0]} left bottom/${c.rule[1]}px ${c.rule[2]}px no-repeat;`:''}}
`;
 if(c.corner)s+=`${P} :is(.card,.goal)::before{content:"";position:absolute;z-index:1;pointer-events:none;width:${c.corner[1]}px;height:${c.corner[2]}px;background:${c.corner[0]} center/contain no-repeat;${c.corner[3]}}
${P} :is(.card,.goal):has(>h2>span,.gh .pct)::before{${c.cornerSpan||''}}\n`;
 if(c.corner2)s+=`${P} .grid>:is(.card,.goal):nth-child(2n)::before{background-image:${c.corner2}}\n`;
 if(c.corner3)s+=`${P} .grid>:is(.card,.goal):nth-child(3n)::before{background-image:${c.corner3}}\n`;
 if(c.foot)s+=`${P} :is(.card,.goal)::after{content:"";position:absolute;pointer-events:none;width:${c.foot[1]}px;height:${c.foot[2]}px;background:${c.foot[0]} center bottom/contain no-repeat;${c.foot[3]}}\n`;
 if(c.foot2)s+=`${P} .grid>:is(.card,.goal):nth-child(2n)::after{background-image:${c.foot2}}\n`;
 s+=`${P} .btn,${P} .note .btn{${c.btn}}
${P} .btn.ghost{${c.ghost}}
${P} :is(.chip,.day,.kpi,.lang){${c.chip}}
${P} :is(.chip.on,.day.on){${c.chipOn}}
${P} :is(.card,.goal,.note) :is(.chip,.ideas button){${c.chipIn||c.chip}}
${P} :is(.yb i,.pbar i){background:${c.bar}}
${P} .yb{background:${c.track||'#ffffff22'}}
${P} :is(input,select,textarea,.datef){${c.field}}
${P} .brand{font-family:var(--fh);font-weight:var(--dw);font-size:calc(19px*var(--hs));display:flex;align-items:center;gap:8px}@media(min-width:960px) and (max-width:1320px),(max-width:380px){${P} .brand::before{display:none}}
${P} .brand::before{content:"";width:20px;height:20px;flex:none;background:${c.brand} center/contain no-repeat}
${P} .qt{${c.qt||c.surf};position:relative}
${P} .qt :is(blockquote,.qk,figcaption,.qr){color:${c.ink}}${P} .qt blockquote{font-family:var(--fn,var(--fh));font-style:${c.qtStyle||'italic'}}
${P} .dcf{${c.dcf||''}}
${P} .pin{${c.pin||c.chip}}${P} .st.cur .pin{${c.chipOn}}
${P} .rd .rf{stroke:${c.road||'#ffffff55'}}${P} .rd .rp{stroke:${c.acc}}
${P} .gp i.on{background:${c.acc}}
${P} .empty{border-color:color-mix(in srgb,${c.acc} 60%,transparent);background:color-mix(in srgb,${c.acc} 9%,transparent)}
${P} .empty::before{width:46px;height:46px}
${c.extra||''}
${c.anim||''}
.kBl{transform-box:fill-box;transform-origin:center;animation:kBl 5.5s infinite}@keyframes kBl{0%,94%,100%{transform:none}97%{transform:scaleY(.1)}}
.kBb{animation:kBb 3.6s ease-in-out infinite alternate}@keyframes kBb{to{transform:translateY(-5px)}}
.kSw{transform-box:fill-box;transform-origin:50% 100%;animation:kSw 4.6s ease-in-out infinite alternate}@keyframes kSw{from{transform:rotate(-2.5deg)}to{transform:rotate(2.5deg)}}
@media(prefers-reduced-motion:reduce){.kBl,.kBb,.kSw{animation:none}}`;
 return s};
/* ---- герои: общий каркас фигурки (ступни в 0,0, рост ~100), свет слева сверху ----
   Манера плоской гуаши: база, тень формы справа, блик слева, немного деталей. Классы k* живут в CSS всех миров. */
const rad=a=>a*Math.PI/180;
function arm(sd,a,b,o){const sx=sd*8,sy=-62,ex=sx+Math.sin(rad(a))*13*sd,ey=sy+Math.cos(rad(a))*13,hx=ex+Math.sin(rad(a+b))*12*sd,hy=ey+Math.cos(rad(a+b))*12;
 return `<path d="M${f(sx)} ${f(sy)}L${f(ex)} ${f(ey)}L${f(hx)} ${f(hy)}" stroke="${o.arm||o.skin}" stroke-width="4.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`+
 (o.slv?`<path d="M${f(sx)} ${f(sy)}L${f(sx+(ex-sx)*(o.slv))} ${f(sy+(ey-sy)*(o.slv))}" stroke="${o.c}" stroke-width="6.4" stroke-linecap="round"/>`:'')+
 `<circle cx="${f(hx)}" cy="${f(hy)}" r="2.7" fill="${o.skin}"/>`}
K.hand=(sd,a,b)=>{const ex=sd*8+Math.sin(rad(a))*13*sd,ey=-62+Math.cos(rad(a))*13;return [f(ex+Math.sin(rad(a+b))*12*sd),f(ey+Math.cos(rad(a+b))*12)]};
const HAIR={
 cap:`M-13.6-78C-14.4-92-4-96.5 0-95.6 8-95.6 14.4-90 13.6-78 10.6-84 6.4-86.4 3-85.4-.2-82.6-6-83.4-8.2-85.6-10.4-83.2-12.2-81-13.6-78Z`,
 long:`M-14-82C-17-66-16-50-12-42-6-40 6-40 12-42 16-50 17-66 14-82Z`,
 bob:`M-15-82C-16.5-72-15.6-66-13-62.6H13C15.6-66 16.5-72 15-82Z`,
 spik:`M-13.8-77C-17-84-13-88-12-90-14-94-6-97-2-99 0-96 6-99 8-96 12-97 13-92 17-90 14-84 13.8-77 10-84 5-86 1-83-4-86L-9-84-13.8-77Z`};
const BODY={
 dress:[`M-7-66C-9-60-11-48-18-29Q0-24 18-29C11-48 9-60 7-66Z`,`M2-66C5-55 9-44 18-29Q11-26.6 4-26.4C6-42 5-55 2-66Z`],
 gown:[`M-7-66C-10-50-14-26-19-6Q-2 0 17-6C13-26 10-50 7-66Z`,`M2-66C6-48 11-26 17-6Q10-3.6 4-3C6-26 5-48 2-66Z`],
 tunic:[`M-8.6-66H8.6L11-36 7-31.6 4-35.4 0-30.4-4-35.4-7-31.6-11-36Z`,`M2-66H8.6L11-36 7-31.6 4-35.4C5-46 4-56 2-66Z`],
 coat:[`M-8-66C-10-58-12-46-15-24H15C12-46 10-58 8-66Z`,`M2-66C5-55 8-42 15-24H6C6-40 5-55 2-66Z`],
 shirt:[`M-8.6-66H8.6L9.6-38H-9.6Z`,`M2-66H8.6L9.6-38H4C4.6-48 4-58 2-66Z`],
 robe:[`M-8-66C-12-50-17-24-21 0H21C17-24 12-50 8-66Z`,`M2-66C6-48 12-24 21 0H9C7-24 6-48 2-66Z`]};
const HAT={
 band:c=>`<path d="M-12.6-85Q0-97 12.6-85" stroke="${c}" stroke-width="2.6" fill="none"/><path d="M8-90l7-5-1 8Zm0 0l-1-8 6 3Z" fill="${c}"/>`,
 cap:c=>`<path d="M-15-83Q-6-103 15-85Q2-91-15-83Z" fill="${c}"/><path d="M-15-83Q2-91 15-85" stroke="#0004" stroke-width="1.4" fill="none"/><path d="M6-93C12-98 18-108 26-110 21-104 16-96 8-91Z" fill="#c8442e"/>`,
 top:c=>`<path d="M-10.6-88L-13.4-116H13.4L10.6-88Z" fill="${c}"/><path d="M3-116H13.4L10.6-88H5Z" fill="#0003"/><path d="M-11.4-95H11.4L11-91H-11Z" fill="#b64a6a"/><ellipse cy="-88" rx="18" ry="3.6" fill="${c}"/><g transform="translate(7.6 -98) rotate(14)"><rect width="7" height="5" fill="#f7efd8"/><path d="M1.4 1.8h4M1.4 3.4h3" stroke="#7a5030" stroke-width=".7"/></g>`,
 cone:c=>`<path d="M-17-85Q0-91 17-85L3-114Q-1-117-2-112Z" fill="${c}"/><path d="M5-87L3-114Q8-100 17-85Z" fill="#0003"/>`,
 wiz:c=>`<path d="M-22-84Q0-92 22-84Q0-80-22-84Z" fill="${c}"/><path d="M-11-87Q-2-110 2-122 12-130 20-124 10-124 7-112 8-100 11-87Z" fill="${c}"/><path d="M4-88Q4-104 7-112 9-100 11-87Z" fill="#0003"/>`+'<path d="M-2-106l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1Z" fill="#f2d27a"/>'};
/* o: skin, hair, hs (cap/long/bob/spik/braids/none), body, c, c2, leg, shoe, aL/aR [угол, сгиб], legs (st|walk|fly|sit), hat, hatC, look (-1..1),
   apron, mouth (smile|o|grin), beard, front (svg поверх), back (svg позади), blink (класс глаз) */
K.kid=o=>{const lk=(o.look||0)*2.6,sk=o.skin,ink=o.ink||'#3a2a2e';let s=o.back||'';
 if(o.hs==='long')s+=`<path d="${HAIR.long}" fill="${o.hair}"/>`;if(o.hs==='bob')s+=`<path d="${HAIR.bob}" fill="${o.hair}"/>`;
 /* ноги */
 const L=o.legs||'st',lw=o.lw||4.6;let lg='';
 const leg=(x1,y1,x2,y2,x3,y3)=>`<path d="M${x1} ${y1}L${x2} ${y2}L${x3} ${y3}" stroke="${o.leg}" stroke-width="${lw}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="${f(x3+(x3>=x2?1.6:-1.6))}" cy="${f(y3+1)}" rx="4.2" ry="2.5" fill="${o.shoe}"/>`;
 if(L==='st')lg=leg(-4,-32,-4.6,-16,-5,-3)+leg(4,-32,4.6,-16,5,-3);
 if(L==='walk')lg=leg(-3,-32,-7,-17,-11,-4)+leg(3,-32,6,-17,9,-3);
 if(L==='fly')lg=leg(-3,-30,-7,-16,-6,-3)+leg(3,-30,10,-18,4,-8);
 if(L==='sit')lg=leg(-4,-30,-14,-28,-14,-12)+leg(4,-30,-6,-29,-6,-12);
 s+=lg;
 const B=BODY[o.body||'dress'];s+=arm(1,...(o.aR||[12,10]),{...o,slv:o.slv})+`<path d="${B[0]}" fill="${o.c}"/><path d="${B[1]}" fill="${o.c2||'#0002'}"/>`;
 if(o.apron)s+=`<path d="M-6-58h12l3.4 26Q0-28.6-9.4-32Z" fill="${o.apron}"/><path d="M-5-66h10v9h-10Z" fill="${o.apron}"/><path d="M-6-58h12" stroke="#0001"/>`;
 if(o.belt)s+=`<path d="M-9.4-44H9.6V-40H-9.6Z" fill="${o.belt}"/>`;
 if(o.puff)s+=`<circle cx="-8" cy="-62.4" r="4.4" fill="${o.puff}"/><circle cx="8" cy="-62.4" r="4.4" fill="${o.puff}"/>`;
 s+=o.mid||'';
 s+=`<rect x="-2.6" y="-68" width="5.2" height="4" fill="${sk}"/>`+(o.collar?`<path d="M-6-66.6Q0-61 6-66.6L4.4-63Q0-60-4.4-63Z" fill="${o.collar}"/>`:'');
 /* голова */
 s+=`<circle cy="-79" r="13" fill="${sk}"/><path d="M4-91.4A13 13 0 0 1 4-66.6 15 15 0 0 0 4-91.4Z" fill="#7a3a3a" opacity=".1"/>`;
 if(o.beard)s+=`<path d="M-10-74C-12-62-6-52 0-48 6-52 12-62 10-74 6-70-6-70-10-74Z" fill="${o.beard}"/><path d="M3-70C5-62 4-55 0-48 6-52 12-62 10-74 8-72 5-71 3-70Z" fill="#0002"/>`;
 s+=`<g class="${o.blink||'kBl'}"><ellipse cx="${f(-4.6+lk)}" cy="-78.6" rx="1.6" ry="2.1" fill="${ink}"/><ellipse cx="${f(4.6+lk)}" cy="-78.6" rx="1.6" ry="2.1" fill="${ink}"/><circle cx="${f(-4.1+lk)}" cy="-79.4" r=".6" fill="#fff"/><circle cx="${f(5.1+lk)}" cy="-79.4" r=".6" fill="#fff"/></g>`;
 if(!o.beard)s+=`<circle cx="${f(-7.4+lk)}" cy="-74" r="2.3" fill="#ef8f8f" opacity=".45"/><circle cx="${f(7.4+lk)}" cy="-74" r="2.3" fill="#ef8f8f" opacity=".45"/>`;
 s+=o.mouth==='o'?`<ellipse cx="${f(lk)}" cy="-72.4" rx="1.4" ry="1.7" fill="${ink}"/>`:o.beard?'':`<path d="M${f(-2.2+lk)}-73q2.2 2 4.4 0" stroke="${ink}" stroke-width="1.1" fill="none" stroke-linecap="round"/>`;
 if(o.hs&&o.hs!=='none')s+=`<path d="${o.hs==='spik'?HAIR.spik:HAIR.cap}" fill="${o.hair}"/><path d="M-9-88Q-4-93 2-92.6" stroke="#fff" stroke-width="1.4" opacity=".35" fill="none" stroke-linecap="round"/>`;
 if(o.hs==='braids')s+=[-1,1].map(d=>`<path d="M${12*d}-78q${3*d} 5 0 9q${-3*d} 5 0 9q${3*d} 4 0 7" stroke="${o.hair}" stroke-width="4.6" fill="none" stroke-linecap="round"/><path d="M${12*d}-55l${3*d} 3l${-6*d} 0Z" fill="${o.bow||o.c}"/>`).join('');
 if(o.hat)s+=HAT[o.hat](o.hatC||'#333');
 s+=arm(-1,...(o.aL||[12,10]),o)+(o.front||'');
 return s};
self.MWK=K;
/* миры, которые ждали kit, регистрируются сейчас */
(self.MWQ||[]).forEach(fn=>fn(K));self.MWQ={push:fn=>fn(K)};
})();
