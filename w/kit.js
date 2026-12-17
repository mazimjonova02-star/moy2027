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
${c.anim||''}`;
 return s};
self.MWK=K;
/* миры, которые ждали kit, регистрируются сейчас */
(self.MWQ||[]).forEach(fn=>fn(K));self.MWQ={push:fn=>fn(K)};
})();
