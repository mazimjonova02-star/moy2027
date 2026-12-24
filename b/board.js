/* Карта желаний «Вселенная 2027». Грузится только при входе в #board, первую загрузку сайта не утяжеляет.
   Данные: St().board = {items:[] (пусто, для старых версий), ps:[планета]}; планета {id,k,n,d,c,t,pp,items}.
   Элемент: {id,k:img|txt|dec|stk|lnk,x,y,w,r,z,o,lk,gp, ...}; x,y,w в долях ширины листа (лист = 1000px).
   Весь рисунок — свой SVG-код. Фото лежат в IndexedDB (IMG), в интернет не уходят. */
(function(){
'use strict';
const X=self.BX,{TB,esc,t,uid,view,IMG,FS,catName,gProg,$,shrink}=X,St=()=>X.S;
const L=1000,PH=1250,T=TB;
const B={sel:[],crop:'',multi:false,z:{},H:{},hist:{},last:'',tap:{id:'',t:0},fresh:''};
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const r4=v=>+(+v).toFixed(4);

/* ---------- планеты-категории ---------- */
const PRE=[
 {k:'career',ru:'Карьера и деньги',uz:'Karyera va pul',dr:'Работа, доход, свои проекты и финансовая свобода.',du:'Ish, daromad, oʻz loyihalaring va moliyaviy erkinlik.',c:'#f5bd4c',t:'ring',cat:['money','work']},
 {k:'love',ru:'Любовь и отношения',uz:'Sevgi va munosabatlar',dr:'Близкие люди, нежность, семья, которую ты выбираешь.',du:'Yaqin odamlar, mehr, oʻzing tanlagan oila.',c:'#e58aa0',t:'rose',cat:['life']},
 {k:'health',ru:'Здоровье и тело',uz:'Salomatlik va tana',dr:'Сила, сон, движение, лёгкость в теле.',du:'Kuch, uyqu, harakat, tanadagi yengillik.',c:'#8fb07a',t:'forest',cat:['health']},
 {k:'travel',ru:'Путешествия',uz:'Sayohatlar',dr:'Города, дороги, моря и места, где хочется проснуться.',du:'Shaharlar, yoʻllar, dengizlar va uygʻonishni istagan joylar.',c:'#6fa3d8',t:'cloud',cat:['life']},
 {k:'study',ru:'Образование и развитие',uz:'Taʼlim va rivojlanish',dr:'Книги, курсы, языки, новые навыки.',du:'Kitoblar, kurslar, tillar, yangi koʻnikmalar.',c:'#a597d8',t:'moon',cat:['study']},
 {k:'home',ru:'Дом и комфорт',uz:'Uy va qulaylik',dr:'Уют, свой угол, красивые мелочи вокруг.',du:'Shinamlik, oʻz burchaging, atrofdagi goʻzal mayda narsalar.',c:'#c9a27e',t:'home',cat:['life']},
 {k:'soul',ru:'Духовность и внутренний мир',uz:'Maʼnaviyat va ichki dunyo',dr:'Тишина, вера, благодарность, разговор с собой.',du:'Sokinlik, eʼtiqod, shukronalik, oʻzing bilan suhbat.',c:'#5a6bb0',t:'star',cat:['life']},
 {k:'people',ru:'Окружение и впечатления',uz:'Muhit va taassurotlar',dr:'Друзья, праздники, концерты, новые знакомства.',du:'Doʻstlar, bayramlar, konsertlar, yangi tanishlar.',c:'#e08a5a',t:'lights',cat:['life']}];
const PREK=Object.fromEntries(PRE.map(p=>[p.k,p]));
const TYPES=['ring','rose','forest','cloud','moon','home','star','lights','crater'];
const PCOL=['#f5bd4c','#e58aa0','#8fb07a','#6fa3d8','#a597d8','#c9a27e','#5a6bb0','#e08a5a','#a3a77d','#b69a79'];
const PAPER={cream:['#f6e8c5','#2b2b45'],ivory:['#fff9ec','#2b2b45'],kraft:['#d8bf98','#3a2a1c'],night:['#182957','#f6e8c5']};
const pName=p=>p.n||(PREK[p.k]?T(PREK[p.k].ru,PREK[p.k].uz):p.k==='dream'?T('Мои мечты','Mening orzularim'):T('Моя планета','Mening sayyoram'));
const pDesc=p=>p.d!=null&&p.d!==''?p.d:(PREK[p.k]?T(PREK[p.k].dr,PREK[p.k].du):'');
const ps=()=>St().board.ps;
const hashId=()=>{const m=location.hash.match(/^#board\/([\w-]+)/);return m?m[1]:''};
const cur=()=>{const id=hashId();return id&&id!=='all'?ps().find(p=>p.id===id):null};
const isAll=()=>hashId()==='all';
const plural=(n,a,b,c)=>X.LANG==='uz'?`${n} ta element`:`${n} ${n%10===1&&n%100!==11?a:n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?b:c}`;
const cnt=n=>plural(n,'элемент','элемента','элементов');

/* ---------- иконки интерфейса ---------- */
const IC={photo:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/>',
text:'<path d="M5 7V5h14v2M12 5v14M9 19h6"/>',deco:'<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6-4.5-4.1 6-.7z"/>',
link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
undo:'<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',redo:'<path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/>',
layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',save:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17.5v.01"/>',
plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',fit:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
frame:'<rect x="4" y="3" width="16" height="18" rx="1"/><rect x="7" y="6" width="10" height="9"/>',crop:'<path d="M6 2v16h16M2 6h16v16"/>',
pen:'<path d="M4 20l4-1 11-11-3-3L5 16z"/>',dup:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
up:'<path d="M12 20V8M7 13l5-5 5 5M5 4h14"/>',down:'<path d="M12 4v12M7 11l5 5 5-5M5 20h14"/>',
del:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',rl:'<path d="M4 4v6h6"/><path d="M5.5 15a8 8 0 1 0 1.9-8.3L4 10"/>',rr:'<path d="M20 4v6h-6"/><path d="M18.5 15a8 8 0 1 1-1.9-8.3L20 10"/>',
open:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
more:'<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',
lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',unlock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/>',
group:'<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/><path d="M11 7h4a2 2 0 0 1 2 2v4"/>',ungroup:'<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/>',
multi:'<rect x="3" y="3" width="12" height="12" rx="2" stroke-dasharray="3 2"/><path d="M14 14l7 3-3 1-1 3z"/>',opac:'<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>',
goal:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".8"/>',check:'<path d="M5 12l5 5 9-10"/>',alL:'<path d="M4 6h16M4 10h10M4 14h16M4 18h10"/>',alC:'<path d="M4 6h16M7 10h10M4 14h16M7 18h10"/>',alR:'<path d="M4 6h16M10 10h10M4 14h16M10 18h10"/>',al0:'<path d="M4 6h16M4 10h16M4 14h16M4 18h16" stroke-dasharray="2 2.5"/>',lh0:'<path d="M8 6h12M8 12h12M8 18h12M3 9l1.5-3L6 9M3 15l1.5 3L6 15"/>',lh1:'<path d="M4 8h16M4 11h16M4 14h16M4 17h16"/>',lh2:'<path d="M4 6h16M4 11h16M4 16h16"/>',lh3:'<path d="M4 4h16M4 12h16M4 20h16"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',eyeoff:'<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3 3.8M6.2 6.3C3.6 8 2 12 2 12s3.6 7 10 7a9.7 9.7 0 0 0 4.6-1.2"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>'};
const ic=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
const tb=(act,k,lab,extra='')=>`<button type="button" class="bdi" data-act="${act}" aria-label="${esc(lab)}" title="${esc(lab)}"${extra}>${ic(k)}</button>`;

/* ---------- библиотека декора (свой SVG-код) ---------- */
const G='#f5bd4c',G2='#f9da8c',GD='#b9832a',R='#cf4a64',R2='#f29aab',LF='#6f8f5a',LF2='#a3a77d',C='#fff9ec',K='#2b2b45',SK='#9cc3e6',O='#e07b39',BR='#b69a79';
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const spark=(x,y,s,c)=>`<path d="M${x} ${y-s}C${x+s*.12} ${y-s*.12} ${x+s*.12} ${y-s*.12} ${x+s} ${y}C${x+s*.12} ${y+s*.12} ${x+s*.12} ${y+s*.12} ${x} ${y+s}C${x-s*.12} ${y+s*.12} ${x-s*.12} ${y+s*.12} ${x-s} ${y}C${x-s*.12} ${y-s*.12} ${x-s*.12} ${y-s*.12} ${x} ${y-s}Z" fill="${c}"/>`;
const star5=(x,y,r,c)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.42:r;d+=(i?'L':'M')+(x+Math.cos(a)*q).toFixed(1)+' '+(y+Math.sin(a)*q).toFixed(1)}return `<path d="${d}Z" fill="${c}" stroke="${c}" stroke-width="${(r*.12).toFixed(1)}" stroke-linejoin="round"/>`};
const shade=(cx,cy,r,o=.18)=>`<path d="M${cx} ${cy-r}A${r} ${r} 0 0 1 ${cx} ${cy+r}A${r*.62} ${r} 0 0 0 ${cx} ${cy-r}Z" fill="#101b3c" opacity="${o}"/>`;
const shine=(cx,cy,r)=>`<path d="M${cx-r*.62} ${cy-r*.2}A${r*.7} ${r*.7} 0 0 1 ${cx-r*.1} ${cy-r*.68}" stroke="#fff" stroke-width="${(r*.09).toFixed(1)}" stroke-linecap="round" fill="none" opacity=".55"/>`;
const tapeD='M4 6 156 3 152 11 158 19 153 27 157 35 154 41 6 40 10 32 3 24 8 16 2 9Z';
const DEC={
star:['s','0 0 100 100',star5(50,52,44,G)+star5(50,52,24,G2),.16,'Звезда','Yulduz'],
spark:['s','0 0 100 100',spark(50,50,46,G)+`<circle cx="50" cy="50" r="5" fill="${C}"/>`,.14,'Искра','Uchqun'],
stars3:['s','0 0 120 100',star5(30,32,22,G)+spark(88,62,22,G2)+`<circle cx="44" cy="82" r="4" fill="${G}"/><circle cx="104" cy="16" r="3" fill="${G2}"/><circle cx="12" cy="70" r="2.5" fill="${G2}"/>`,.2,'Россыпь звёзд','Yulduzlar'],
constel:['s','0 0 160 110',`<path d="M12 80 44 62 70 70 92 44 128 36 146 12M92 44 104 88" stroke="${G}" stroke-width="1.6" stroke-dasharray="3 4" fill="none" stroke-linecap="round"/>`+[[12,80],[44,62],[70,70],[92,44],[128,36],[146,12],[104,88]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="7" fill="${G}" opacity=".22"/>`+(i%3?`<circle cx="${x}" cy="${y}" r="3.4" fill="${G2}"/>`:spark(x,y,8,G2))).join(''),.3,'Созвездие','Yulduz turkumi'],
heartc:['s','0 0 120 108',`<path d="M60 94 28 64 16 38 30 16 50 18 60 34 70 18 90 16 104 38 92 64Z" stroke="${G}" stroke-width="1.4" stroke-dasharray="3 4" fill="none"/>`+[[60,94],[28,64],[16,38],[30,16],[50,18],[60,34],[70,18],[90,16],[104,38],[92,64]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%2?3:4}" fill="${G2}"/>`).join(''),.24,'Созвездие-сердце','Yurak turkumi'],
comet:['s','0 0 180 80',`<path d="M8 74C60 54 108 36 148 22" stroke="${G}" stroke-width="9" stroke-linecap="round" opacity=".2" fill="none"/><path d="M50 58C90 42 118 32 148 22" stroke="${G2}" stroke-width="4" stroke-linecap="round" fill="none" opacity=".8"/>`+star5(154,20,14,G),.3,'Комета','Kometa'],
rocket:['s','0 0 80 140',`<path d="M40 6C58 22 62 52 58 92H22C18 52 22 22 40 6Z" fill="${C}" stroke="${K}" stroke-width="2.5"/><circle cx="40" cy="48" r="10" fill="${SK}" stroke="${K}" stroke-width="2.5"/><path d="M22 74 8 98 22 94M58 74 72 98 58 94" fill="${R}" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/><path d="M40 8C50 16 55 26 57 36H23C25 26 30 16 40 8Z" fill="${R}"/><path d="M28 94 32 112 40 102 48 112 52 94Z" fill="${G}"/><path d="M34 98 40 128 46 98Z" fill="${O}" opacity=".85"/>`,.14,'Ракета','Raketa'],
cloud:['s','0 0 140 70',`<path d="M20 60C6 60 4 42 18 38 16 22 36 14 48 24 54 8 80 6 88 22 100 12 122 18 120 36 136 38 136 60 120 60Z" fill="${C}"/><path d="M20 60C10 60 6 52 10 46 20 52 110 54 132 48 134 56 128 60 120 60Z" fill="#dfe6f2" opacity=".8"/>`,.26,'Облако','Bulut'],
ringp:['p','0 0 140 100',`<g transform="rotate(-14 70 50)"><path d="M8 50A62 16 0 0 1 132 50" stroke="${G2}" stroke-width="6" fill="none"/></g><circle cx="70" cy="50" r="30" fill="${O}"/><path d="M42 42Q70 50 98 40M41 56Q70 64 99 54" stroke="#f3a866" stroke-width="5" fill="none"/>${shade(70,50,30)}${shine(70,50,30)}<g transform="rotate(-14 70 50)"><path d="M8 50A62 16 0 0 0 132 50" stroke="${G2}" stroke-width="6" fill="none"/></g>`,.3,'Планета с кольцом','Halqali sayyora'],
b612:['p','0 0 120 110',`<path d="M33 34l6-12h8l6 12z" fill="#7b6a8f"/><circle cx="43" cy="21" r="3" fill="${O}" opacity=".8"/><path d="M70 32l5-9h7l5 9z" fill="#7b6a8f"/><circle cx="60" cy="68" r="40" fill="#c9b8de"/><ellipse cx="44" cy="62" rx="8" ry="5" fill="#a796c2"/><ellipse cx="72" cy="86" rx="10" ry="6" fill="#a796c2"/><ellipse cx="78" cy="56" rx="5" ry="3" fill="#a796c2"/>${shade(60,68,40)}${shine(60,68,40)}`,.24,'Планета с вулканами','Vulqonli sayyora'],
moonf:['p','0 0 100 100',`<circle cx="50" cy="50" r="40" fill="#f1e4c3"/><circle cx="36" cy="40" r="8" fill="#ddcca3"/><circle cx="62" cy="62" r="11" fill="#ddcca3"/><circle cx="64" cy="32" r="5" fill="#ddcca3"/><circle cx="34" cy="68" r="4" fill="#ddcca3"/>${shade(50,50,40,.14)}`,.18,'Полная луна','Toʻlin oy'],
crescent:['p','0 0 100 100',`<path d="M62 8A44 44 0 1 0 94 68 36 36 0 1 1 62 8Z" fill="${G}"/><path d="M58 14A38 38 0 0 0 30 84" stroke="${G2}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>`+spark(82,22,9,G2),.16,'Месяц','Hilol'],
sun:['p','0 0 100 100',rep(12,i=>`<path d="M50 4v14" stroke="${G}" stroke-width="6" stroke-linecap="round" transform="rotate(${i*30} 50 50)"/>`)+`<circle cx="50" cy="50" r="22" fill="${G}"/><circle cx="44" cy="44" r="8" fill="${G2}" opacity=".7"/>`,.18,'Солнце','Quyosh'],
tinyp:['p','0 0 100 100',`<ellipse cx="50" cy="50" rx="46" ry="16" fill="none" stroke="${SK}" stroke-width="1.5" stroke-dasharray="3 4" transform="rotate(20 50 50)"/><circle cx="50" cy="50" r="26" fill="${SK}"/><path d="M26 44Q50 52 74 42M28 60Q50 66 72 58" stroke="#7fa9d6" stroke-width="5" fill="none"/>${shade(50,50,26)}<circle cx="90" cy="64" r="5" fill="#f1e4c3"/>`,.18,'Маленькая планета','Kichik sayyora'],
bell:['f','0 0 80 120',`<path d="M14 104h52l-4 9H18z" fill="#8b5a36"/><ellipse cx="40" cy="104" rx="28" ry="4" fill="#a06a40"/><path d="M40 103C40 92 41 82 40 68" stroke="${LF}" stroke-width="2.5" fill="none"/><path d="M40 90c-8-2-12-8-12-8s8-1 12 4z" fill="${LF}"/><path d="M40 82c8-3 11-9 11-9s-8 0-11 5z" fill="${LF2}"/><path d="M30 60c0-8 5-13 10-13s10 5 10 13c0 6-4 10-10 10s-10-4-10-10z" fill="${R}"/><path d="M33 56c3-5 11-5 14 0-2 4-5 5-7 5s-6-2-7-5z" fill="${R2}"/><path d="M35 64c3 3 7 3 10 0" stroke="#8f2740" fill="none" stroke-width="1.4" stroke-linecap="round"/><path d="M16 103V52a24 24 0 0 1 48 0v51" fill="#dff1ff" fill-opacity=".22" stroke="#eaf6ff" stroke-width="2"/><circle cx="40" cy="25" r="3.5" fill="#eaf6ff"/><path d="M22 96V56a18 18 0 0 1 9-15" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".6"/>`,.14,'Роза под колпаком','Qalpoq ostidagi atirgul'],
rose:['f','0 0 70 120',`<path d="M35 118C33 96 37 74 35 50" stroke="${LF}" stroke-width="3" fill="none"/><path d="M35 92c-12-2-18-12-18-12s12-2 18 6z" fill="${LF}"/><path d="M35 76c12-3 16-13 16-13s-12 0-16 7z" fill="${LF2}"/><path d="M20 36c0-12 8-20 15-20s15 8 15 20c0 10-7 16-15 16s-15-6-15-16z" fill="${R}"/><path d="M26 30c4-6 14-7 18 0-2 6-6 8-9 8s-8-3-9-8z" fill="${R2}"/><path d="M30 32c3-3 8-3 10 1M28 41c4 4 10 4 14 0" stroke="#8f2740" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M20 36c-4-4-4-10-1-13 1 6 4 9 8 10zM50 36c4-4 4-10 1-13-1 6-4 9-8 10z" fill="#b13a55"/>`,.1,'Роза','Atirgul'],
daisy:['f','0 0 100 100',rep(12,i=>`<ellipse cx="50" cy="25" rx="8" ry="20" fill="${C}" stroke="#e5d6b4" stroke-width="1" transform="rotate(${i*30} 50 50)"/>`)+`<circle cx="50" cy="50" r="12" fill="${G}"/><circle cx="46" cy="46" r="3" fill="${G2}"/>`,.14,'Ромашка','Moychechak'],
tulip:['f','0 0 70 120',`<path d="M35 118V56" stroke="${LF}" stroke-width="3"/><path d="M35 104C20 100 14 84 16 74 26 80 32 90 35 104Z" fill="${LF2}"/><path d="M20 26c0 20 6 30 15 30s15-10 15-30l-8 9-7-15-7 15z" fill="${R2}"/><path d="M28 35l7-15 7 15c-2 10-4 16-7 21-3-5-5-11-7-21z" fill="${R}" opacity=".7"/>`,.1,'Тюльпан','Lola'],
sprig:['f','0 0 120 70',`<path d="M8 62C40 52 80 34 114 8" stroke="${LF}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`+[[26,56,-60],[38,51,30],[52,45,-60],[64,38,30],[78,30,-62],[90,22,28],[104,14,-60]].map(([x,y,a],i)=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="11" fill="${i%2?LF2:LF}" transform="rotate(${a} ${x} ${y}) translate(0 -8)"/>`).join(''),.24,'Веточка','Novda'],
leaf:['f','0 0 80 100',`<path d="M40 96C40 70 40 40 40 10" stroke="${BR}" stroke-width="2"/><path d="M40 10C70 28 72 70 40 92 8 70 10 28 40 10Z" fill="${LF2}"/><path d="M40 30 54 22M40 50 58 40M40 70 56 62M40 30 26 22M40 50 22 40M40 70 24 62" stroke="#7c8058" stroke-width="1.5" fill="none"/>`,.12,'Лист','Barg'],
tapeG:['t','0 0 160 44',`<path d="${tapeD}" fill="${G}" opacity=".6"/>`+rep(9,i=>`<circle cx="${16+i*16}" cy="${i%2?16:28}" r="3" fill="#fff" opacity=".55"/>`),.26,'Золотой скотч','Oltin skotch'],
tapeP:['t','0 0 160 44',`<path d="${tapeD}" fill="${R2}" opacity=".6"/>`+rep(12,i=>`<path d="M${i*14} 44 ${i*14+22} 0" stroke="#fff" stroke-width="4" opacity=".4"/>`),.26,'Розовый скотч','Pushti skotch'],
tapeO:['t','0 0 160 44',`<path d="${tapeD}" fill="${LF2}" opacity=".65"/>`+rep(8,i=>star5(14+i*19,22,5,'#fff9ec')),.26,'Скотч со звёздами','Yulduzli skotch'],
note:['t','0 0 120 110',`<path d="M4 4h112v96l-8-4-8 5-8-4-8 5-8-4-8 5-8-4-8 5-8-4-8 5-8-4-8 5-8-4-8 3z" fill="${C}"/>`+rep(6,i=>`<path d="M14 ${24+i*12}H106" stroke="#c9d6e8" stroke-width="1"/>`)+`<path d="M24 4v94" stroke="${R2}" stroke-width="1" opacity=".7"/>`,.24,'Бумажная заметка','Qogʻoz eslatma'],
ticket:['t','0 0 160 70',`<path d="M6 6h148v20a9 9 0 0 0 0 18v20H6V44a9 9 0 0 0 0-18z" fill="${C}" stroke="${GD}" stroke-width="1.5"/><path d="M118 10v50" stroke="${GD}" stroke-dasharray="3 3"/><text x="62" y="44" text-anchor="middle" font-family="Georgia,serif" font-size="26" letter-spacing="3" fill="${R}">2027</text>`+star5(137,35,9,G),.3,'Билет 2027','2027 chiptasi'],
heart:['t','0 0 100 92',`<path d="M50 82C16 60 8 40 15 25 23 9 42 9 50 25 58 9 77 9 85 25 92 40 84 60 50 82Z" fill="#fff" stroke="#fff" stroke-width="12" stroke-linejoin="round"/><path d="M50 82C16 60 8 40 15 25 23 9 42 9 50 25 58 9 77 9 85 25 92 40 84 60 50 82Z" fill="${R}"/><path d="M24 30c2-8 10-12 16-8" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>`,.12,'Сердце','Yurak'],
tag:['t','0 0 140 70',`<path d="M136 20C120 8 108 26 96 30" stroke="${BR}" stroke-width="1.5" fill="none"/><path d="M30 8h102v54H30L6 35z" fill="#ead3a8" stroke="${GD}" stroke-width="1.5"/><circle cx="24" cy="35" r="4" fill="none" stroke="${GD}" stroke-width="1.5"/>`,.24,'Бирка','Yorliq'],
polar:['t','0 0 100 120',`<rect x="4" y="4" width="92" height="112" fill="#fffdf8" stroke="#e8dfcc"/><rect x="10" y="10" width="80" height="80" fill="#d9e3ee"/><circle cx="64" cy="34" r="9" fill="${G2}"/><path d="M10 90 36 58 52 74 66 62 90 90Z" fill="#9db58c"/>`,.2,'Пустой полароид','Boʻsh polaroid'],
corner:['c','0 0 100 100',`<path d="M6 94V22Q6 6 22 6h72" stroke="${G}" stroke-width="3" fill="none"/><path d="M15 80V28q0-13 13-13h52" stroke="${G}" stroke-width="1.3" fill="none"/><path d="M24 24c12 0 18 7 18 15s-9 11-13 6 0-11 7-9" stroke="${G}" stroke-width="2" fill="none" stroke-linecap="round"/>`+spark(6,6,6,G2)+`<circle cx="94" cy="6" r="3" fill="${G}"/><circle cx="6" cy="94" r="3" fill="${G}"/>`,.14,'Золотой уголок','Oltin burchak'],
pcorner:['c','0 0 60 60',`<path d="M0 0h60L0 60z" fill="#2b2530"/><path d="M6 6h34" stroke="#fff" stroke-width="1.5" opacity=".25"/>`,.07,'Фотоуголок','Foto burchagi'],
oval:['c','0 0 120 150',`<ellipse cx="60" cy="77" rx="50" ry="64" fill="none" stroke="${G}" stroke-width="6"/><ellipse cx="60" cy="77" rx="43" ry="57" fill="none" stroke="${GD}" stroke-width="1.4"/>`+rep(24,i=>{const a=i/24*Math.PI*2;return `<circle cx="${(60+Math.cos(a)*56).toFixed(1)}" cy="${(77+Math.sin(a)*70).toFixed(1)}" r="2" fill="${G2}"/>`})+star5(60,10,9,G),.3,'Овальная рамка','Oval ramka'],
rframe:['c','0 0 140 110',`<rect x="6" y="10" width="128" height="94" fill="none" stroke="${G}" stroke-width="3"/><rect x="13" y="17" width="114" height="80" fill="none" stroke="${G}" stroke-width="1"/>`+[[6,10],[134,10],[6,104],[134,104]].map(([x,y])=>`<path d="M${x} ${y-6}l6 6-6 6-6-6z" fill="${G}"/>`).join('')+star5(70,10,8,G),.4,'Винтажная рамка','Vintaj ramka'],
divider:['c','0 0 200 40',`<path d="M10 20H78M122 20H190" stroke="${G}" stroke-width="2" stroke-linecap="round"/><path d="M78 20c6-8 12-8 16 0M122 20c-6 8-12 8-16 0" stroke="${G}" stroke-width="2" fill="none"/>`+spark(100,20,12,G)+`<circle cx="10" cy="20" r="3" fill="${G}"/><circle cx="190" cy="20" r="3" fill="${G}"/>`,.36,'Разделитель','Ajratgich'],
boy:['i','0 0 80 130',`<path d="M33 96v24M47 96v24" stroke="#2f4f3a" stroke-width="7" stroke-linecap="round"/><ellipse cx="31" cy="122" rx="7" ry="4" fill="#3a2a1c"/><ellipse cx="49" cy="122" rx="7" ry="4" fill="#3a2a1c"/><path d="M24 100 28 58h24l4 42z" fill="#4a7d5a"/><path d="M28 64 18 84M52 64l10 20" stroke="#4a7d5a" stroke-width="7" stroke-linecap="round"/><circle cx="18" cy="86" r="4" fill="#f4d7b8"/><circle cx="62" cy="86" r="4" fill="#f4d7b8"/><circle cx="40" cy="44" r="13" fill="#f4d7b8"/><path d="M27 41c0-12 8-17 13-17s14 5 14 17c-3-4-5-6-7-6l-3 4-3-5-4 5-3-4c-3 1-5 3-7 6z" fill="${G}"/><circle cx="35" cy="46" r="1.4" fill="${K}"/><circle cx="45" cy="46" r="1.4" fill="${K}"/><circle cx="32" cy="50" r="2.4" fill="${R2}" opacity=".6"/><circle cx="48" cy="50" r="2.4" fill="${R2}" opacity=".6"/><path d="M29 57c6 4 15 4 22 0l2 5c10 1 18-3 24-10-3 13-15 19-28 17-7-1-15-5-20-12z" fill="${G}"/>`,.14,'Мальчик с шарфом','Sharfli bola'],
fox:['i','0 0 110 100',`<path d="M74 90c22 2 32-14 26-30-2 10-12 18-26 16z" fill="${O}"/><path d="M100 60c2 6 0 12-4 16-2-6 0-12 4-16z" fill="${C}"/><path d="M60 94c-26 0-30-30-14-46l4-4h22l4 6c12 16 8 44-16 44z" fill="${O}"/><path d="M52 66c4 14 4 24 8 28 4-4 4-14 8-28-4 4-12 4-16 0z" fill="${C}"/><path d="M44 46l-6-26 14 12h20l14-12-6 26c-4 10-12 15-18 15s-14-5-18-15z" fill="${O}"/><path d="M42 26l7 7M80 26l-7 7" stroke="#7a3a1a" stroke-width="4" stroke-linecap="round"/><path d="M50 48c4 7 8 9 12 9s8-2 12-9c-4 2-8 3-12 3s-8-1-12-3z" fill="${C}"/><circle cx="62" cy="57" r="2.6" fill="${K}"/><path d="M51 43q3 2 6 0M67 43q3 2 6 0" stroke="${K}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,.18,'Лис','Tulki'],
baobab:['i','0 0 100 100',`<path d="M6 96Q50 74 94 96" fill="#c9b8de"/><path d="M44 86c2-16 0-30-2-40h16c-2 10-4 24-2 40z" fill="#8a6a4a"/><circle cx="34" cy="40" r="16" fill="${LF}"/><circle cx="66" cy="40" r="16" fill="${LF}"/><circle cx="50" cy="28" r="18" fill="${LF2}"/><circle cx="44" cy="22" r="5" fill="#c3c7a0" opacity=".6"/>`,.18,'Баобаб','Baobab'],
volcano:['i','0 0 100 80',`<circle cx="60" cy="14" r="8" fill="#d8d2e4" opacity=".7"/><circle cx="70" cy="6" r="5" fill="#d8d2e4" opacity=".5"/><path d="M14 76 38 28h24l24 48z" fill="#8c6f9e"/><path d="M38 28h24l-4 8H42z" fill="${O}"/><path d="M42 40 30 70" stroke="#a48bb5" stroke-width="4" stroke-linecap="round"/>`,.16,'Вулкан','Vulqon'],
plane:['i','0 0 160 80',`<path d="M4 54C20 50 30 52 40 48" stroke="${BR}" stroke-width="2" stroke-dasharray="4 5" fill="none"/><ellipse cx="88" cy="44" rx="42" ry="11" fill="${C}" stroke="${K}" stroke-width="2"/><path d="M76 20h24l-4 50H80z" fill="${R}" stroke="${K}" stroke-width="2"/><path d="M50 36 40 24h10l12 12" fill="${R}" stroke="${K}" stroke-width="2"/><circle cx="104" cy="40" r="5" fill="${SK}" stroke="${K}" stroke-width="1.5"/><path d="M132 30v28" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`,.3,'Самолётик','Samolyot'],
lamp:['i','0 0 60 140',`<circle cx="30" cy="30" r="24" fill="${G}" opacity=".22"/><path d="M30 46v88M20 134h20" stroke="${K}" stroke-width="4" stroke-linecap="round"/><path d="M20 22h20l-4 24H24z" fill="${G2}" stroke="${K}" stroke-width="2.5"/><path d="M16 22 30 10 44 22z" fill="${K}"/>`,.1,'Фонарь','Fonar'],
box:['i','0 0 100 80',`<path d="M10 22 50 8l40 14v44L50 78 10 66z" fill="#c9a074"/><path d="M10 22l40 12 40-12M50 34v44" stroke="#9a7450" stroke-width="2" fill="none"/><circle cx="28" cy="46" r="3" fill="#5a4030"/><circle cx="34" cy="58" r="3" fill="#5a4030"/><circle cx="70" cy="48" r="3" fill="#5a4030"/>`,.16,'Коробка с барашком','Qoʻzichoqli quti'],
nightsky:['i','0 0 160 100',`<rect width="160" height="100" rx="10" fill="#182957"/>`+[[20,20,2],[50,60,1.5],[90,18,2.2],[130,40,1.6],[110,80,1.4],[30,84,1.8],[70,40,1.2],[146,14,1.4]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${G2}"/>`).join('')+`<path d="M120 20A16 16 0 1 0 136 42 13 13 0 1 1 120 20Z" fill="${G}"/>`+spark(60,24,7,G)+`<path d="M0 92Q80 70 160 92V100H0Z" fill="#101b3c"/>`,.36,'Звёздное небо','Yulduzli osmon']};
/* акварельные наклейки: файлы assets/scrap/<ключ>.svg, их рисует node tools/art/scrap.js. [ключ, viewBox, ширина на листе, ru, uz] */
const ART=[['daisy','0 0 120 150',.2,'Ромашки','Romashkalar'],['lavender','0 0 90 160',.13,'Лаванда','Lavanda'],['rose','0 0 92 130',.14,'Роза','Atirgul'],['branch','0 0 140 70',.24,'Веточка','Novda'],['bow','0 0 140 112',.2,'Бант','Bant'],['butterfly','0 0 120 100',.16,'Бабочка','Kapalak'],
 ['washi','0 0 160 50',.26,'Лента васи','Vashi lenta'],['clip','0 0 70 80',.07,'Скрепка','Qisqich'],['paper','0 0 160 130',.42,'Рваная бумага','Yirtiq qogʻoz'],['envelope','0 0 120 90',.18,'Конверт','Konvert'],['moonstamp','0 0 100 120',.14,'Марка с луной','Oyli marka'],['landstamp','0 0 130 100',.2,'Марка с пейзажем','Manzarali marka'],
 ['books','0 0 130 104',.2,'Стопка книг','Kitoblar'],['cup','0 0 110 100',.16,'Чашка','Piyola'],['saturn','0 0 140 104',.2,'Планета с кольцом','Halqali sayyora'],['moon','0 0 96 100',.12,'Полумесяц','Hilol'],['stars','0 0 120 100',.16,'Звёзды','Yulduzlar'],['heart','0 0 80 80',.09,'Сердечко','Yurakcha']];
const ARTK=Object.fromEntries(ART.map(a=>[a[0],a]));
const artAR=k=>{const v=(ARTK[k]?ARTK[k][1]:'0 0 1 1').split(' ');return v[3]/v[2]};
const artImg=(k,cls='ag')=>ARTK[k]?`<img class="${cls}" src="assets/scrap/${k}.svg" alt="" draggable="false" style="aspect-ratio:${ARTK[k][1].split(' ')[2]}/${ARTK[k][1].split(' ')[3]}">`:'';
const DCAT=[['mine','Мои','Meniki'],['w','Акварель','Akvarel'],['s','Космос','Koinot'],['p','Планеты и луны','Sayyoralar'],['i','Маленький принц','Kichkina shahzoda'],['f','Цветы и листья','Gullar'],['t','Ленты и стикеры','Lenta va stikerlar'],['c','Рамки и уголки','Ramkalar'],['k','Значки','Belgilar']];
const DPRINCE=['bell','rose','boy','fox','b612','baobab','volcano','box','lamp','nightsky','tinyp'];
const decSVG=(k,cls='')=>{const d=DEC[k];return d?`<svg viewBox="${d[1]}" xmlns="http://www.w3.org/2000/svg" class="dg${cls}" aria-hidden="true">${d[2]}</svg>`:''};
const decAR=k=>{const v=(DEC[k]?DEC[k][1]:'0 0 1 1').split(' ');return v[3]/v[2]};
/* старые наклейки (до вселенной) — остаются как «Значки» */
const STK=['<path d="M0-18 5.3-7.3 17.1-5.6 8.6 2.7 10.6 14.5 0 9-10.6 14.5-8.6 2.7-17.1-5.6-5.3-7.3Z"/>','<path d="M0 16C-18 2-18-12-8-12-3-12 0-7 0-5 0-7 3-12 8-12 18-12 18 2 0 16Z"/>','<path d="M0-18C1.6-4 4-1.6 18 0 4 1.6 1.6 4 0 18-1.6 4-4 1.6-18 0-4-1.6-1.6-4 0-18Z"/>','<path d="M6-16A16 16 0 1 0 16 6 12 12 0 1 1 6-16Z"/>','<circle r="8"/><path d="M0-18V-12M0 12V18M-18 0H-12M12 0H18M-13-13-9-9M9 9 13 13M-13 13-9 9M9-9 13-13" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>','<path d="M-16 4C-16-6-8-12 0-6 8-12 16-6 16 4 16 12 8 16 0 10-8 16-16 12-16 4Z" opacity=".9"/><path d="M0-6V14" stroke="#0003" stroke-width="2"/>'];
const stkSVG=i=>`<svg viewBox="-20 -20 40 40" xmlns="http://www.w3.org/2000/svg" class="dg" aria-hidden="true" fill="currentColor">${STK[i%STK.length]}</svg>`;

/* ---------- планета как рисунок для вселенной ---------- */
function planetSVG(p,i,ghost){const c=p.c||'#a597d8',t=p.t||'crater',id='pg'+i;let back='',top='',surf='';
  if(t==='ring'){back=`<g transform="rotate(-16)"><path d="M-66 0A66 17 0 0 1 66 0" stroke="${G2}" stroke-width="6" fill="none" opacity=".9"/></g>`;top=`<g transform="rotate(-16)"><path d="M-66 0A66 17 0 0 0 66 0" stroke="${G2}" stroke-width="6" fill="none"/></g>`;surf=`<path d="M-42-10Q0 2 42-12M-40 14Q0 24 40 10" stroke="#fff" stroke-width="5" fill="none" opacity=".22"/>`}
  else if(t==='rose')top=`<path d="M4-43C4-52 5-58 4-64" stroke="${LF}" stroke-width="2.5"/><path d="M4-52c-6-1-9-5-9-5s6 0 9 3z" fill="${LF}"/><circle cx="4" cy="-68" r="7" fill="${R}"/><path d="M-1-70c2-4 8-4 10 0-2 3-8 3-10 0z" fill="${R2}"/><path d="M-12-42V-76a16 16 0 0 1 32 0v34" fill="#dff1ff" fill-opacity=".18" stroke="#eaf6ff" stroke-width="1.5"/>`;
  else if(t==='forest')top=[[-24,-36,9],[0,-46,12],[24,-36,9]].map(([x,y,r])=>`<path d="M${x} ${y+r*1.6}v${-r}" stroke="#7a5a3a" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r}" fill="${LF}"/>`).join('');
  else if(t==='cloud')surf=`<path d="M-44 2c10-8 24-2 30-8 8-8 24-4 30 2 8-4 18 0 26 4" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".5"/><path d="M-36-20c8-4 16 0 22-4" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".4"/>`,top=`<path d="M-64-40C-40-62 30-70 60-44" stroke="${BR}" stroke-width="1.5" stroke-dasharray="3 4" fill="none"/><path d="M52-52l10 6-10 4 2-5z" fill="${C}"/>`;
  else if(t==='moon')surf=`<circle cx="-14" cy="-12" r="8" fill="#000" opacity=".1"/><circle cx="16" cy="16" r="11" fill="#000" opacity=".1"/><circle cx="18" cy="-20" r="5" fill="#000" opacity=".1"/>`,top=`<path d="M40-58A14 14 0 1 0 54-38 11 11 0 1 1 40-58Z" fill="${G}"/>`;
  else if(t==='home')top=`<path d="M-16-42v-16h28v16" fill="${C}"/><path d="M-20-56l18-14 18 14z" fill="${R}"/><rect x="-6" y="-52" width="8" height="10" fill="${G}"/><path d="M8-64v-8h5v12" fill="#7a5a3a"/>`;
  else if(t==='star')top=spark(0,-58,13,G)+spark(-36,-48,6,G2)+spark(34,-50,7,G2);
  else if(t==='lights')top=`<path d="M-52-24Q0-58 52-24" stroke="${K}" stroke-width="1.2" fill="none" opacity=".6"/>`+[[-40,-34,G],[-20,-44,R2],[0,-48,G2],[20,-44,SK],[40,-34,G]].map(([x,y,f])=>`<circle cx="${x}" cy="${y+5}" r="4.5" fill="${f}"/>`).join('');
  else top=`<path d="M-26-36l5-10h7l5 10z" fill="#000" opacity=".35"/><path d="M14-38l4-8h6l4 8z" fill="#000" opacity=".35"/><circle cx="-17" cy="-48" r="2.5" fill="${O}"/>`,surf=`<ellipse cx="-14" cy="-6" rx="9" ry="5" fill="#000" opacity=".12"/><ellipse cx="14" cy="20" rx="11" ry="6" fill="#000" opacity=".12"/>`;
  return `<svg viewBox="-80 -86 160 160" aria-hidden="true"${ghost?' class="gh"':''}><defs><radialGradient id="${id}" cx="34%" cy="30%" r="78%"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#101b3c" stop-opacity=".55"/></radialGradient></defs>${back}<circle r="44" fill="${c}"/>${surf}<circle r="44" fill="url(#${id})"/>${top}</svg>`}

/* ---------- данные ---------- */
function planetFor(id,create){let p=ps().find(q=>q.id===id);if(p||!create)return p;const pr=PREK[id];if(!pr)return null;
  p={id,k:id,n:'',d:'',c:pr.c,t:pr.t,pp:'cream',items:[]};seedPlanet(p);return p}
function seedPlanet(p){const deco={ring:'sun',rose:'bell',forest:'sprig',cloud:'plane',moon:'crescent',home:'lamp',star:'constel',lights:'stars3',crater:'b612'}[p.t]||'stars3';let z=1;
  p.items.push({id:uid(),k:'txt',t:pName(p),st:'h',c:'',fz:76,x:.1,y:.07,r:0,z:z++},
    {id:uid(),k:'dec',d:'divider',x:.1,y:.2,w:.36,r:0,z:z++},
    {id:uid(),k:'dec',d:'constel',x:.64,y:.07,w:.3,r:0,z:z++},
    {id:uid(),k:'dec',d:deco,x:.72,y:1.0,w:.2,r:0,z:z++},
    {id:uid(),k:'dec',d:'corner',x:.025,y:.025,w:.14,r:0,z:z++})}
const items=()=>{const p=cur();return p?p.items:[]};
const byId=id=>items().find(x=>x.id===id);
const top=()=>items().reduce((m,x)=>Math.max(m,x.z||0),0)+1;
const hist=()=>{const id=hashId();return B.hist[id]||(B.hist[id]={U:[],R:[]})};
const snap=()=>JSON.stringify(items());
function bc(fn){const p=cur();if(!p)return;B.saved=Date.now();const h=hist();h.U.push(snap());if(h.U.length>60)h.U.shift();h.R=[];commit(['board'],()=>fn(p))}
function undo(){const h=hist(),p=cur();if(!p||!h.U.length)return;h.R.push(snap());const s=JSON.parse(h.U.pop());B.sel=B.sel.filter(id=>s.some(x=>x.id===id));commit(['board'],()=>{p.items=s})}
function redo(){const h=hist(),p=cur();if(!p||!h.R.length)return;h.U.push(snap());const s=JSON.parse(h.R.pop());B.sel=B.sel.filter(id=>s.some(x=>x.id===id));commit(['board'],()=>{p.items=s})}
const selItems=()=>B.sel.map(byId).filter(Boolean);
/* выделение с учётом групп */
function expand(ids){const its=items(),out=new Set(ids);ids.forEach(id=>{const x=its.find(q=>q.id===id);if(x&&x.gp)its.forEach(q=>{if(q.gp===x.gp)out.add(q.id)})});return [...out]}

/* ---------- отрисовка элемента ---------- */
const FR=[['pol','Polaroid','Polaroid'],['ins','Instant','Instant'],['vin','Винтаж','Vintaj'],['none','Без рамки','Ramkasiz']];
const TST=[['h','Заголовок','Sarlavha'],['p','Текст','Matn'],['q','Цитата','Iqtibos'],['note','Рукописная заметка','Qoʻlda yozilgan'],['sticky','Цветной стикер','Rangli stiker'],['ribbon','Лента','Lenta'],['tape','Скотч','Skotch'],['stamp','Штамп','Muhr'],['card','Карточка','Kartochka'],['list','Список с галочками','Belgili roʻyxat']];
const TCOL=['','#2b2b45','#182957','#b9832a','#cf4a64','#6f8f5a','#5d86b8','#b69a79','#fff9ec'];
const STKC=['#f9da8c','#f6c7cf','#cfe0c3','#c9dcef','#e6d6f2','#f6e8c5'];
/* список с галочками: «+ дело» или «[x] дело» — сделано, остальные строки — пустой квадрат */
const listText=t=>String(t||'').split('\n').map(l=>{l=l.trim();if(!l)return '';const d=/^(\+|\[x\]|☑|✓|v )/i.test(l);return (d?'☑ ':'☐ ')+l.replace(/^(\+|\[[x ]?\]|☑|☐|✓|-|•|v )\s*/i,'')}).join('\n');
function photoTag(x,cls){return `<img alt="${esc(x.cap||T('Фото желания','Orzu surati'))}" ${x.src?`src="${esc(x.src)}" referrerpolicy="no-referrer"`:`data-im="${x.im}"`}${cls?` class="${cls}"`:''} draggable="false">`}
function itemHTML(x,ro){const lk=(x.lk?' lk':'')+(x.hi?' hi':''),sel=!ro&&B.sel.includes(x.id)?' sel':'',k=x.k;
  let st=`left:${(x.x*L).toFixed(1)}px;top:${(x.y*L).toFixed(1)}px;--r:${x.r||0}deg;z-index:${x.z||1}`;if(x.o!=null&&x.o<1)st+=`;opacity:${x.o}`;
  let inner='';const g=x.g&&St().goals.find(q=>q.id===x.g);
  if(k==='img'){const f=x.f||'none',fa=x.fa||x.ar||1,ox=x.ox!=null?x.ox:50,oy=x.oy!=null?x.oy:50,zm=x.zm||1;st+=`;width:${(x.w*L).toFixed(1)}px`;
    const gl=g&&g.title!==x.cap?`<small>◎ ${esc(g.title)}</small>`:'',cap=x.cap||g?`<span class="vc">${esc(x.cap||(g?'◎ '+g.title:''))}${x.cap?gl:''}</span>`:'';
    inner=`<div class="fr f-${f}">${f==='pol'?'<i class="tp"></i>':''}<div class="ph" style="aspect-ratio:1/${fa}">${photoTag(x)}</div>${f==='vin'?'<i class="cn a"></i><i class="cn b"></i><i class="cn c"></i><i class="cn d"></i>':''}${cap}</div>`;
    inner=inner.replace('<img ',`<img style="object-position:${ox}% ${oy}%;transform-origin:${ox}% ${oy}%;transform:scale(${zm})" `)}
  else if(k==='txt'){const s=x.st||'card';st+=`;font-size:${x.fz||56}px;width:max-content;max-width:${((x.tw||.6)*L).toFixed(0)}px`;if(x.c)st+=`;--tc:${x.c}`;let ts='';if(x.al)ts+=`text-align:${x.al};`;if(x.b)ts+='font-weight:700;';if(x.it)ts+='font-style:italic;';if(x.sk)ts+='text-decoration:line-through;text-decoration-thickness:.06em;';if(x.lh)ts+=`line-height:${x.lh};`;inner=`<div class="tx t-${s}"${ts?` style="${ts}"`:''}>${esc(s==='list'?listText(x.t):x.t||'')}</div>`}
  else if(k==='dec'){st+=`;width:${(x.w*L).toFixed(1)}px`;inner=decSVG(x.d)}
  else if(k==='art'){st+=`;width:${(x.w*L).toFixed(1)}px`;inner=artImg(x.a)}
  else if(k==='stk'){st+=`;width:${(x.w*L).toFixed(1)}px`;inner=stkSVG(x.s||0)}
  else if(k==='lnk'){st+=`;width:${(x.w*L).toFixed(1)}px`;let h='';try{h=new URL(x.u).hostname.replace(/^www\./,'')}catch(e){}inner=`<div class="lkc"><span class="lki">${star5(12,12,10,G).replace('<path','<svg viewBox="0 0 24 24" aria-hidden="true"><path')}</svg></span><b>${esc(x.t||h)}</b><small>${esc(h)}</small></div>`}
  const hd=ro||x.lk?'':'<i class="hd hd-s" data-hd="s"></i><i class="hd hd-r" data-hd="r"></i>'+(k==='txt'?'<i class="hd hd-w" data-hd="w" title="'+esc(T('Ширина строки','Qator kengligi'))+'"></i>':'');
  return `<div class="vi vi-${k}${sel}${lk}${B.fresh===x.id?' new':''}${B.crop===x.id?' crop':''}" data-bid="${x.id}" style="${st}">${inner}${hd}${x.lk&&!ro?'<i class="lkb">'+ic('lock')+'</i>':''}</div>`}

/* ---------- экран вселенной ---------- */
function universe(){const all=PRE.map(pr=>ps().find(p=>p.id===pr.k)||{id:pr.k,k:pr.k,c:pr.c,t:pr.t,items:[],v:1}).concat(ps().filter(p=>!PREK[p.id])),list=all.filter(p=>p.items.length).concat(all.filter(p=>!p.items.length));
  const total=list.reduce((a,p)=>a+p.items.length,0);
  const tile=(p,i)=>{const ph=p.im?{im:p.im}:p.items.find(x=>x.k==='img');const n=p.items.length;
    return `<a class="pl${p.v?' ghost':''}" href="#board/${esc(p.id)}" style="--c:${esc(p.c||'#a597d8')};--dy:${Math.round((Math.sin(i*1.9)+1)*13)}px;--d:${(i%5)*.7}s">${planetSVG(p,i,p.v)}${ph?`<span class="pth${p.im?' big':''}">${photoTag(ph)}</span>`:''}<b>${esc(pName(p))}</b><small>${p.v?esc(T('Открыть и начать','Ochib boshlash')):esc(cnt(n))}</small></a>`};
  return `<section class="hero bdh"><div class="wrap"><p class="sub" style="margin:0"><a class="bk" href="#year">← ${esc(t('nav_year'))}</a></p><h1>${esc(T('Карта желаний','Orzular xaritasi'))}</h1>
  <p class="sub">${esc(T('Вселенная 2027: у каждой сферы жизни своя планета. Открой планету и собери её из фото, слов и наклеек.','2027 koinoti: hayotning har bir sohasi oʻz sayyorasiga ega. Sayyorani och va uni rasmlar, soʻzlar va stikerlardan yigʻ.'))}</p>
  <div class="vbt"><a class="btn" href="#board/all">${esc(T('Все желания на одной карте','Barcha orzular bitta xaritada'))}</a><button type="button" class="chip" data-act="bdNew">${ic('plus')}${esc(T('Своя планета','Oʻz sayyoram'))}</button></div></div></section>
  <div class="wrap"><div class="uv"><svg class="uvl" aria-hidden="true"></svg><div class="ugrid">${list.map(tile).join('')}</div></div>
  <p class="uvn">${esc(total?T(`Во вселенной ${cnt(total)}.`,`Koinotda ${total} ta element.`):T('Вселенная пока пустая. Начни с любой планеты.','Koinot hozircha boʻsh. Istalgan sayyoradan boshla.'))}</p></div>`}

/* ---------- экран планеты ---------- */
function canvasHTML(p,ro,h){const pp=PAPER[p.pp]||PAPER.cream,its=p.items.slice().sort((a,b)=>(a.z||0)-(b.z||0));
  return `<div class="bdv${ro?' ro':''}" id="bdv"><div class="bds pp-${esc(p.pp||'cream')}" id="bds" style="--pp:${pp[0]};--pi:${pp[1]};height:${B.H[p.id]||PH}px">${its.filter(x=>!ro||!x.hi).map(x=>itemHTML(x,ro)).join('')}</div>
  ${ro?'':`<div class="bdz bdu">${tb('bdUndo','undo',T('Отменить (Ctrl+Z)','Bekor qilish (Ctrl+Z)'),h.U.length?'':' disabled')}${tb('bdRedo','redo',T('Повторить (Ctrl+Shift+Z)','Qaytarish (Ctrl+Shift+Z)'),h.R.length?'':' disabled')}<span class="bdsv${B.saved&&Date.now()-B.saved<2500?' on':''}" role="status" title="${esc(T('Всё сохраняется само на этом устройстве и в аккаунте, если ты вошла','Hammasi oʻzi shu qurilmada va akkauntga kirgan boʻlsang, akkauntda saqlanadi'))}">${ic('check')}<span>${esc(T('Сохранено','Saqlandi'))}</span></span></div>`}
  <div class="bdz">${tb('bdZo','minus',T('Отдалить','Uzoqlashtirish'))}<button type="button" class="bdi bdzl" data-act="bdFit" title="${esc(T('Вписать в экран','Ekranga sigʻdirish'))}">100%</button>${tb('bdZi','plus',T('Приблизить','Yaqinlashtirish'))}</div>
  ${!ro&&!localStorage.getItem('moy2027.bdtip')?`<div class="bdtip" role="note"><p>${esc(T('Один палец двигает холст, два пальца меняют масштаб. Нажми на элемент, чтобы выбрать его: тяни, а уголки меняют размер и поворот. Двойное касание открывает подпись или текст.','Bir barmoq xolstni suradi, ikki barmoq masshtabni oʻzgartiradi. Elementni tanlash uchun bos: sur, burchaklar oʻlcham va burilishni oʻzgartiradi. Ikki marta bosish imzo yoki matnni ochadi.'))}</p>${tb('bdTipX','x',T('Понятно','Tushunarli'))}</div>`:''}
  ${ro?'':`<div class="bdsel" id="bdsel" role="toolbar" aria-label="${esc(T('Выбранный элемент','Tanlangan element'))}"${B.sel.length?'':' hidden'}>${selBar()}</div><div class="bdsel bdtx" id="bdtx" role="toolbar" aria-label="${esc(T('Текст','Matn'))}"${txtBar()?'':' hidden'}>${txtBar()}</div>`}</div>`}
function planetView(p){const h=hist();
  return `<section class="hero bdh"><div class="wrap"><p class="sub" style="margin:0"><a class="bk" href="#board">← ${esc(T('Вселенная','Koinot'))}</a></p>
  <div class="bdt"><span class="bdp" style="--c:${esc(p.c)}">${planetSVG(p,99)}</span><div><h1>${esc(pName(p))}</h1>${pDesc(p)?`<p class="sub">${esc(pDesc(p))}</p>`:''}</div>${self.M27.phH('planet',p.id,p.im,'phq',pName(p),p.c)}${tb('bdMenu','more',T('Планета: название, цвет, бумага','Sayyora: nomi, rangi, qogʻoz'))}</div></div></section>
  <div class="wrap bdwrap"><div class="bdbar" role="toolbar" aria-label="${esc(T('Инструменты','Asboblar'))}">
   <label class="bdb main" title="${esc(T('Фото с устройства','Qurilmadan rasm'))}"><input type="file" accept="image/*" multiple hidden data-bdf="1">${ic('photo')}<span>${esc(T('Фото','Rasm'))}</span></label>
   ${[['bdText','text','Текст','Matn','Текст, заголовок, цитата, стикер','Matn, sarlavha, iqtibos, stiker'],['bdLib','deco','Декор','Bezak','Звёзды, планеты, цветы, ленты, рамки','Yulduzlar, sayyoralar, gullar, lentalar, ramkalar'],['bdLink','link','Ссылка','Havola','Картинка или закладка по ссылке','Havola orqali rasm yoki xatcho‘p'],['bdLayers','layers','Слои','Qatlam','Порядок элементов','Elementlar tartibi'],['bdExp','save','Скачать','Saqlash','PNG, PDF, A4, A3, обои','PNG, PDF, A4, A3, fon'],['bdTip','help','Помощь','Yordam','Как пользоваться','Qanday foydalaniladi']].map(([a,k,ru,uz,tr,tu])=>`<button type="button" class="bdb" data-act="${a}" title="${esc(T(tr,tu))}">${ic(k)}<span>${esc(T(ru,uz))}</span></button>`).join('')}</div>
  <div class="bdgrid"><aside class="bdside bdleft" aria-label="${esc(T('Украшения','Bezaklar'))}">${libPanel()}</aside>${canvasHTML(p,false,h)}<aside class="bdside bdright" aria-label="${esc(T('Слои','Qatlamlar'))}">${layersPanel()}</aside></div>
</div>`}
/* общая карта: все планеты в уменьшенном виде на одном листе, только просмотр */
function allPlanet(){const list=ps().filter(p=>p.items.length);const k=.5,its=[];let col=0,yy=[.04,.04];
  list.forEach(p=>{const c=yy[0]<=yy[1]?0:1,ox=c*.5,oy0=yy[c],oy=oy0+.07;let maxY=0;its.push({id:p.id+'~_h',k:'txt',t:pName(p),st:'ribbon',c:p.c,fz:30,x:ox+.02,y:oy0,r:-1,pl:p.id});
    p.items.filter(x=>!x.hi).forEach(x=>{const n=Object.assign({},x,{id:p.id+'~'+x.id,x:ox+x.x*k,y:oy+x.y*k,pl:p.id});if(n.w)n.w=x.w*k;if(x.k==='txt')n.fz=(x.fz||56)*k;its.push(n);
      const hh=x.k==='img'?(x.fa||x.ar||1)*x.w*1.25:x.k==='txt'?(x.fz||56)/L*1.6:x.k==='art'?x.w*artAR(x.a):x.w*decAR(x.d||'star');maxY=Math.max(maxY,x.y+hh)});
    yy[c]=oy+Math.max(.4,maxY*k)+.06;col++});
  let z=1;its.forEach(x=>x.z=z++);
  return {id:'all',n:T('Все желания','Barcha orzular'),c:'#f5bd4c',t:'star',pp:'cream',items:its}}
function allView(){const p=allPlanet();
  return `<section class="hero bdh"><div class="wrap"><p class="sub" style="margin:0"><a class="bk" href="#board">← ${esc(T('Вселенная','Koinot'))}</a></p><h1>${esc(T('Все желания','Barcha orzular'))}</h1>
  <p class="sub">${esc(T('Все планеты на одном листе. Нажми на элемент, чтобы перейти к его планете.','Barcha sayyoralar bitta varaqda. Elementning sayyorasiga oʻtish uchun uni bos.'))}</p>
  <div class="vbt"><button type="button" class="chip" data-act="bdExp">${ic('save')}${esc(T('Сохранить картинкой или PDF','Rasm yoki PDF qilib saqlash'))}</button></div></div></section>
  <div class="wrap">${p.items.length?canvasHTML(p,true):`<div class="card"><p class="empty">${esc(T('Пока ни на одной планете нет элементов.','Hozircha hech bir sayyorada element yoʻq.'))}</p></div>`}</div>`}

/* #board/pin/<id цели>: открыть цель на карте (из карточки цели). Если её там ещё нет, добавить на планету её желания или сферы. */
function pinRoute(){const m=location.hash.match(/^#board\/pin\/([\w-]+)/);if(!m)return false;const g=St().goals.find(q=>q.id===m[1]);
  let pid=g&&g.wish&&ps().some(p=>p.id===g.wish.p)?g.wish.p:null;if(g&&!pid){const hit=ps().find(p=>p.items.some(x=>x.g===g.id));pid=hit?hit.id:(PRE.find(pr=>pr.cat.includes(g.cat))||PRE[0]).k}
  history.replaceState(null,'',g?'#board/'+pid:'#board');if(g)B.pin=g.id;return true}
function vBoardM(){fixBoard(St());pinRoute();
  /* раньше каждое фото получало рамку-полароид само; теперь фото чистые, рамка — по желанию. Один раз снимаем старую рамку по умолчанию */
  {const bd=St().board;if(!bd.nf){bd.nf=1;ps().forEach(p=>p.items.forEach(x=>{if(x.k==='img'&&(x.f==='pol'||!x.f))x.f='none'}));Promise.resolve().then(()=>commit(['board'],()=>{}))}}const id=hashId();
  if(id!==B.last){B.last=id;B.sel=[];B.crop='';B.multi=false}
  let html;
  if(!id)html=universe();
  else if(id==='all')html=allView();
  else{let p=cur();if(!p&&PREK[id]){p=planetFor(id,true);ps().push(p);Promise.resolve().then(()=>commit(['board'],()=>{}))}
    html=p?planetView(p):universe()}
  Promise.resolve().then(after);return html}

/* ---------- панель выбранного ---------- */
function selBar(){const xs=selItems();if(!xs.length)return '';
  if(B.crop){const x=byId(B.crop);if(!x)return '';const fa=x.fa?String(x.fa):'o';
    return `<span class="bdsl">${esc(T('Кадр','Kadr'))}</span>${[['o',T('Целиком','Toʻliq')],['1','1:1'],['1.25','4:5'],['0.75','4:3'],['0.5625','16:9'],['1.7778','9:16']].map(([v,l])=>`<button type="button" class="bdi bdw${fa===v?' on':''}" data-act="bdFa" data-v="${v}">${esc(l)}</button>`).join('')}${tb('bdZm','minus',T('Меньше','Kichikroq'),' data-d="-1"')}${tb('bdZm','plus',T('Крупнее','Kattaroq'),' data-d="1"')}<button type="button" class="bdi bdw ok" data-act="bdCropOk">${ic('check')}${esc(T('Готово','Tayyor'))}</button>`}
  const one=xs.length===1?xs[0]:null,locked=xs.some(x=>x.lk),grp=xs.length>1&&xs[0].gp&&xs.every(x=>x.gp===xs[0].gp);let h='';
  if(xs.length>1)h+=`<span class="bdsl">${esc(T(`Выбрано: ${xs.length}`,`Tanlandi: ${xs.length}`))}</span>`;
  if(locked)return h+tb('bdLock','unlock',T('Разблокировать','Qulfdan chiqarish'))+tb('bdDup','dup',T('Дублировать','Nusxa olish'))+tb('bdLayers','layers',T('Слои','Qatlamlar'));
  if(one&&one.k==='img')h+=tb('bdFrame','frame',T('Рамка','Ramka'))+tb('bdCrop','crop',T('Кадр: обрезка и положение фото','Kadr: qirqish va rasm holati'))+tb('bdCap','pen',T('Подпись','Imzo'))+tb('bdGoal','goal',one.g?T('Цель этого желания','Shu orzuning maqsadi'):T('Превратить в цель','Maqsadga aylantirish'));
  if(one&&one.k==='txt')h+=tb('bdEdit','pen',T('Изменить текст','Matnni oʻzgartirish'));
  if(one&&one.k==='lnk')h+=`<a class="bdi" href="${esc(one.u)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(T('Открыть ссылку','Havolani ochish'))}" title="${esc(T('Открыть ссылку','Havolani ochish'))}">${ic('open')}</a>`+tb('bdEdit','pen',T('Изменить','Oʻzgartirish'));
  if(xs.length>1)h+=grp?tb('bdGrp','ungroup',T('Разгруппировать','Guruhdan chiqarish')):tb('bdGrp','group',T('Сгруппировать','Guruhlash'));
  h+=tb('bdMulti','multi',T('Выбрать ещё элементы','Yana element tanlash'),B.multi?' aria-pressed="true"':' aria-pressed="false"')+tb('bdDup','dup',T('Дублировать','Nusxa olish'))+tb('bdZ','up',T('На слой выше','Bir qatlam yuqoriga'),' data-d="1"')+tb('bdZ','down',T('На слой ниже','Bir qatlam pastga'),' data-d="-1"')+tb('bdOp','opac',T('Прозрачность','Shaffoflik'))
   +tb('bdSz','minus',T('Меньше','Kichikroq'),' data-d="-1"')+tb('bdSz','plus',T('Больше','Kattaroq'),' data-d="1"')+tb('bdRot','rl',T('Повернуть влево','Chapga burish'),' data-d="-1"')+tb('bdRot','rr',T('Повернуть вправо','Oʻngga burish'),' data-d="1"')
   +tb('bdLock','lock',T('Закрепить на месте','Joyida qulflash'))+tb('bdDel','del',T('Удалить','Oʻchirish'));
  return h}
/* панель текста: размер числом, жирный, курсив, зачёркнутый, цвет, выравнивание */
function txtBar(){const xs=selItems(),one=xs.length===1?xs[0]:null;if(!one||one.k!=='txt'||one.lk||B.crop)return '';const al=one.al||'',fz=one.fz||56,on=v=>v?' aria-pressed="true"':' aria-pressed="false"';
    return `<span class="bdtt" role="group" aria-label="${esc(T('Текст','Matn'))}">${tb('bdFz','minus',T('Шрифт меньше','Shrift kichikroq'),' data-d="-1"')}<input class="bdfz" type="number" inputmode="numeric" min="12" max="400" value="${fz}" data-bdfz="1" aria-label="${esc(T('Размер шрифта','Shrift oʻlchami'))}" title="${esc(T('Размер шрифта','Shrift oʻlchami'))}">${tb('bdFz','plus',T('Шрифт больше','Shrift kattaroq'),' data-d="1"')}</span><span class="bdsep"></span>`
     +`<button type="button" class="bdi bdfb${one.b?' on':''}" data-act="bdFmt" data-k="b" title="${esc(T('Жирный','Qalin'))}" aria-label="${esc(T('Жирный','Qalin'))}"${on(one.b)}><b>B</b></button><button type="button" class="bdi bdfb${one.it?' on':''}" data-act="bdFmt" data-k="it" title="${esc(T('Курсив','Kursiv'))}" aria-label="${esc(T('Курсив','Kursiv'))}"${on(one.it)}><i>I</i></button><button type="button" class="bdi bdfb${one.sk?' on':''}" data-act="bdFmt" data-k="sk" title="${esc(T('Зачёркнутый','Ustidan chizilgan'))}" aria-label="${esc(T('Зачёркнутый','Ustidan chizilgan'))}"${on(one.sk)}><s>S</s></button>`
     +`<label class="bdi bdfb bdcol" title="${esc(T('Цвет текста','Matn rangi'))}"><span style="--cc:${esc(one.c||'#2b2b45')}">A</span><input type="color" value="${esc(/^#[0-9a-f]{6}$/i.test(one.c||'')?one.c:'#2b2b45')}" data-bdcol="1" aria-label="${esc(T('Цвет текста','Matn rangi'))}"></label>`
     +tb('bdAl',al==='left'?'alL':al==='right'?'alR':al==='center'?'alC':'al0',T('Выравнивание: нажми, чтобы сменить','Tekislash: almashtirish uchun bos'))}
function paintSel(){const st=$('#bds');if(st)st.classList.toggle('ms',B.sel.length>1);document.querySelectorAll('#bds .vi').forEach(el=>el.classList.toggle('sel',B.sel.includes(el.dataset.bid)));const s=$('#bdsel');if(s){s.innerHTML=selBar();s.hidden=!B.sel.length}const tx=$('#bdtx');if(tx){const h=txtBar();tx.innerHTML=h;tx.hidden=!h}paintLayers()}
function select(ids,add){ids=expand(ids);if(add){const set=new Set(B.sel);const on=ids.every(id=>set.has(id));ids.forEach(id=>on?set.delete(id):set.add(id));B.sel=[...set]}else B.sel=ids;if(B.crop&&!B.sel.includes(B.crop))B.crop='';paintSel()}

/* ---------- зум и панорама ---------- */
const zs=()=>B.z[hashId()];
function applyT(){const st=$('#bds'),Z=zs();if(!st||!Z)return;st.style.transform=`translate(${Z.x.toFixed(1)}px,${Z.y.toFixed(1)}px) scale(${Z.z})`;st.style.setProperty('--hz',(1/Z.z).toFixed(3));
  const lb=$('.bdzl');if(lb)lb.textContent=Math.round(Z.z/(Z.f||Z.z)*100)+'%'}
function clampPan(){const vp=$('#bdv'),st=$('#bds'),Z=zs();if(!vp||!st||!Z)return;const vw=vp.clientWidth,vh=vp.clientHeight,w=L*Z.z,h=st.offsetHeight*Z.z,m=80;
  Z.x=cl(Z.x,m-w,vw-m);Z.y=cl(Z.y,m-h,vh-m)}
function zoomAt(cx,cy,f){const vp=$('#bdv'),Z=zs();if(!vp||!Z)return;const r=vp.getBoundingClientRect(),mx=cx-r.left,my=cy-r.top,nz=cl(Z.z*f,.08,4),lx=(mx-Z.x)/Z.z,ly=(my-Z.y)/Z.z;Z.z=nz;Z.x=mx-lx*nz;Z.y=my-ly*nz;clampPan();applyT()}
function bbox(sel){const st=$('#bds');if(!st)return null;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,n=0;
  st.querySelectorAll(sel||'.vi').forEach(el=>{const w=el.offsetWidth,h=el.offsetHeight,cx=el.offsetLeft+w/2,cy=el.offsetTop+h/2,a=(parseFloat(el.style.getPropertyValue('--r'))||0)*Math.PI/180,c=Math.abs(Math.cos(a)),s=Math.abs(Math.sin(a)),hw=(w*c+h*s)/2,hh=(w*s+h*c)/2;
    x0=Math.min(x0,cx-hw);y0=Math.min(y0,cy-hh);x1=Math.max(x1,cx+hw);y1=Math.max(y1,cy+hh);n++});
  return n?{x0,y0,x1,y1}:null}
function fit(){const vp=$('#bdv'),st=$('#bds');if(!vp||!st)return;const vw=vp.clientWidth,vh=vp.clientHeight,b=bbox();let Z;
  if(!b)Z={z:vw/L,x:0,y:12};else{const m=36,bw=Math.max(b.x1-b.x0+2*m,520),bh=b.y1-b.y0+2*m,z=Math.max(Math.min(vw/bw,vh/bh,vw/L*1.6),vw/L*.55),cx=(b.x0+b.x1)/2,cy=(b.y0+b.y1)/2;
    Z={z,x:vw/2-cx*z,y:bh*z<=vh?vh/2-cy*z:-(b.y0-m)*z}}
  Z.f=Z.z;B.z[hashId()]=Z;clampPan();applyT()}
function sizeStage(){const st=$('#bds');if(!st)return;let mb=0;st.querySelectorAll('.vi').forEach(el=>{mb=Math.max(mb,el.offsetTop+el.offsetHeight)});const H=Math.round(Math.max(PH,mb+260));B.H[hashId()]=H;st.style.height=H+'px'}
function after(){if(view()!=='board')return;const id=hashId();
  if(!id){drawOrbit();return}
  if(!$('#bds'))return;if(B.pin){const gid=B.pin;B.pin='';const ex=items().find(x=>x.g===gid);if(ex){select([ex.id])}else{const g=St().goals.find(q=>q.id===gid);if(g){Promise.resolve().then(()=>{if(g.im)add([place({k:'img',im:g.im,ar:1,w:.34,f:'none',cap:g.title,g:g.id},1.15)]);else add([place({k:'txt',t:'◎ '+g.title,st:'sticky',c:'#f9da8c',fz:40,g:g.id},.2)])})}}}
  sizeStage();const first=!zs();if(first){fit();const vp=$('#bdv').getBoundingClientRect(),nav=$('#nav'),nr=nav&&nav.getBoundingClientRect(),bottom=nr&&nr.top>innerHeight/2?nr.top:innerHeight,bar=($('.bdbar')||$('#bdv')).getBoundingClientRect(),hd=$('header');
    const need=vp.bottom-(bottom-8),maxUp=bar.top-((hd&&hd.getBoundingClientRect().bottom)||0)-6;if(need>0)window.scrollBy(0,Math.min(need,maxUp))}else{clampPan();applyT()}B.fresh=''}
function drawOrbit(){const g=$('.ugrid'),sv=$('.uvl');if(!g||!sv)return;const R=g.getBoundingClientRect(),pts=[...g.querySelectorAll('.pl svg')].map(s=>{const r=s.getBoundingClientRect();return[r.left-R.left+r.width/2,r.top-R.top+r.height/2]});
  if(pts.length<2)return;let d=`M${pts[0][0].toFixed(0)} ${pts[0][1].toFixed(0)}`;for(let i=1;i<pts.length;i++){const[a,b]=pts[i-1],[c,e]=pts[i];d+=` Q${((a+c)/2+(i%2?30:-30)).toFixed(0)} ${((b+e)/2).toFixed(0)} ${c.toFixed(0)} ${e.toFixed(0)}`}
  sv.setAttribute('viewBox',`0 0 ${R.width.toFixed(0)} ${R.height.toFixed(0)}`);sv.innerHTML=`<path d="${d}" pathLength="1"/>`}
addEventListener('resize',()=>{if(view()!=='board')return;if(!hashId())drawOrbit();else{clampPan();applyT()}});

/* ---------- добавление ---------- */
function center(){const vp=$('#bdv'),Z=zs();if(!vp||!Z)return{x:L/2,y:PH/3};return{x:(vp.clientWidth/2-Z.x)/Z.z,y:(vp.clientHeight/2-Z.y)/Z.z}}
/* новое ставим в свободное место видимой части листа, а не стопкой в центре */
function place(it,hw){const vp=$('#bdv'),st=$('#bds'),Z=zs();let w=(it.w||.4)*L,h=w*hw;
  if(st){const tm=document.createElement('div');tm.style.cssText='position:absolute;visibility:hidden;left:0;top:0';tm.innerHTML=itemHTML(Object.assign({},it,{id:'_m',x:0,y:0,r:0}),true);st.appendChild(tm);const e=tm.firstElementChild;if(e&&e.offsetWidth){w=e.offsetWidth;h=e.offsetHeight}tm.remove()}
  if(!vp||!st||!Z){const c=center();it.x=r4(c.x/L-w/L/2);it.y=r4(Math.max(0,c.y/L-h/L/2));return it}
  const H=st.offsetHeight,x0=cl(-Z.x/Z.z,0,L),y0=cl(-Z.y/Z.z,0,H),x1=cl((vp.clientWidth-Z.x)/Z.z,0,L),y1=cl((vp.clientHeight-Z.y)/Z.z,0,H);
  const rs=[...st.querySelectorAll('.vi')].map(el=>[el.offsetLeft,el.offsetTop,el.offsetLeft+el.offsetWidth,el.offsetTop+el.offsetHeight]).concat(B.pend||[]);
  const cx=(x0+x1)/2,cy=(y0+y1)/2;let best=null;
  for(let i=0;i<=6;i++)for(let k=0;k<=6;k++){const px=x0+(x1-x0-w)*i/6,py=y0+(y1-y0-h)*k/6,a=[px,py,px+w,py+h];let ov=0;
    rs.forEach(r=>{const ix=Math.min(a[2],r[2])-Math.max(a[0],r[0]),iy=Math.min(a[3],r[3])-Math.max(a[1],r[1]);if(ix>0&&iy>0)ov+=ix*iy});
    const sc=ov+Math.hypot(px+w/2-cx,py+h/2-cy)*w*.02;if(!best||sc<best[0])best=[sc,px,py]}
  it.x=r4(cl(best[1]/L,-.1,.95));it.y=r4(Math.max(0,best[2]/L));(B.pend=B.pend||[]).push([best[1],best[2],best[1]+w,best[2]+h]);return it}
function add(list){B.pend=[];const p=cur();if(!p||!list.length)return;let z=top();list.forEach(it=>{it.id=uid();it.z=z++;if(it.r==null)it.r=0});
  B.fresh=list[list.length-1].id;B.sel=list.map(x=>x.id);B.crop='';bc(()=>{p.items.push(...list)})}
async function addFiles(files,own){const out=[];for(const f of files){if(!f||!f.type||!f.type.startsWith('image/'))continue;
  try{const {b,ar}=await shrink(f),id=uid();await IMG.put(id,b);out.push(place({k:'img',im:id,ar,w:own?.28:.38,f:'none',own:own?1:undefined},ar))}catch(e){}}
  if(!out.length){toast(T('Не получилось добавить фото','Rasmni qoʻshib boʻlmadi'),false);return}
  add(out);FS.photos()}
async function addUrl(u,title){u=(u||'').trim();if(!/^https?:\/\//.test(u)){toast(T('Нужна ссылка, которая начинается с http','http bilan boshlanadigan havola kerak'),false);return}
  try{const M=self.M27,m=M.MOD.photo||await new Promise((ok,no)=>{const z=M.need('photo',()=>ok(M.MOD.photo),no);if(z)ok(z)});await addFiles([await m.fromUrl(u)]);return}catch(e){}
  const ar=await new Promise(res=>{const i=new Image();i.onload=()=>res(i.naturalHeight/i.naturalWidth||1);i.onerror=()=>res(0);i.src=u;setTimeout(()=>res(0),8000)});
  if(ar){add([place({k:'img',src:u,ar,w:.38,f:'none'},ar)]);toast(T('Картинка по ссылке грузится из интернета. Надёжнее сохранить её и добавить файлом.','Havoladagi rasm internetdan yuklanadi. Saqlab, fayl qilib qoʻshish ishonchliroq.'),false);return}
  add([place({k:'lnk',u,t:(title||'').trim(),w:.42,r:0},.3)]);toast(T('Это не картинка, поэтому она добавлена как закладка.','Bu rasm emas, shuning uchun xatcho‘p sifatida qo‘shildi.'),false)}

/* ---------- листы (sheet) ---------- */
const opt=(name,val,cur,label,extra='')=>`<label${extra}><input type="radio" name="${name}" value="${esc(val)}"${String(cur)===String(val)?' checked':''}><span>${label}</span></label>`;
function textSheet(x){const s=x?x.st||'card':'h',c=x?x.c||'':'';
  sheet(x?T('Изменить текст','Matnni oʻzgartirish'):T('Текст на холст','Xolstga matn'),
   `<label class="fl">${esc(T('Текст','Matn'))}<textarea name="t" rows="4" maxlength="1200" required>${esc(x?x.t:'')}</textarea></label>
   <fieldset class="bdf"><legend>${esc(T('Формат','Format'))}</legend><div class="bdo bdfm">${[['','al0',T('Как в стиле','Uslubdagidek')],['left','alL',T('По левому краю','Chapga')],['center','alC',T('По центру','Markazga')],['right','alR',T('По правому краю','Oʻngga')]].map(([v,k,l])=>opt('al',v,x?x.al||'':'',ic(k),` aria-label="${esc(l)}" title="${esc(l)}"`)).join('')}<span class="bdsep"></span><label title="${esc(T('Жирный','Qalin'))}"><input type="checkbox" name="b" value="1"${x&&x.b?' checked':''}><span><b>Ж</b></span></label><label title="${esc(T('Курсив','Kursiv'))}"><input type="checkbox" name="it" value="1"${x&&x.it?' checked':''}><span><i style="font-family:serif">К</i></span></label><label title="${esc(T('Зачёркнутый','Ustidan chizilgan'))}"><input type="checkbox" name="sk" value="1"${x&&x.sk?' checked':''}><span><s>З</s></span></label><span class="bdsep"></span>${[['',T('Интервал авто','Oraliq avto')],['1',T('Плотно','Zich')],['1.35',T('Средне','Oʻrtacha')],['1.7',T('Свободно','Keng')]].map(([v,l],i)=>opt('lh',v,x?String(x.lh||''):'',i?ic('lh'+i):ic('lh0'),` aria-label="${esc(l)}" title="${esc(l)}"`)).join('')}</div><p class="hint">${esc(T('Текст сам переносится по ширине блока. Ширину меняет боковая точка справа, размер шрифта — уголок.','Matn blok kengligi boʻyicha oʻzi koʻchadi. Kenglikni oʻngdagi yon nuqta, shrift oʻlchamini burchak oʻzgartiradi.'))}</p></fieldset>
   <fieldset class="bdf"><legend>${esc(T('Вид','Koʻrinish'))}</legend><div class="bdo bdts">${TST.map(([v,ru,uz])=>opt('st',v,s,`<i class="t-${v}">${esc(T(ru,uz))}</i>`)).join('')}</div></fieldset>
   <fieldset class="bdf"><legend>${esc(T('Цвет','Rang'))}</legend><div class="bdo">${TCOL.map(v=>opt('c',v,c,v?`<i class="sw" style="background:${v}"></i>`:`<i class="sw au">A</i>`,` aria-label="${esc(v||T('Авто','Avto'))}"`)).concat(STKC.map(v=>opt('c',v,c,`<i class="sw" style="background:${v}"></i>`))).join('')}</div><p class="hint">${esc(T('Для стикера, ленты и скотча цвет означает цвет бумаги.','Stiker, lenta va skotch uchun rang qogʻoz rangini bildiradi.'))}</p></fieldset>`,
   fd=>{const tt=String(fd.get('t')||'').trim().slice(0,1200);if(!tt)return false;const st=String(fd.get('st')||'h'),cc=String(fd.get('c')||''),fm={al:String(fd.get('al')||''),b:fd.get('b')?1:0,it:fd.get('it')?1:0,sk:fd.get('sk')?1:0,lh:+fd.get('lh')||0};
     const setF=y=>{['al','b','it','sk','lh'].forEach(k=>{if(fm[k])y[k]=fm[k];else delete y[k]})};
     if(x)bc(()=>{const y=byId(x.id);if(y){y.t=tt;y.st=st;y.c=cc;setF(y)}});
     else{const fz={h:80,p:40,q:48,list:40,note:44,sticky:42,ribbon:52,tape:46,stamp:42,card:56}[st]||56;{const it={k:'txt',t:tt,st,c:cc,fz,w:.5,tw:.6,r:0};setF(it);add([place(it,.15)])}}},x?t('save'):T('Добавить','Qoʻshish'))}
function libGrid(cat){let grid='';
  if(cat==='mine'){const seen=new Set(),own=[];ps().forEach(p=>p.items.forEach(x=>{if(x.own&&x.im&&!seen.has(x.im)){seen.add(x.im);own.push(x)}}));
    grid=`<label class="bdlu"><input type="file" accept="image/*" multiple hidden data-bdf="own">${ic('plus')}<span>${esc(T('Загрузить своё изображение','Oʻz rasmingni yuklash'))}</span></label>`+own.map(x=>`<button type="button" data-act="bdOwn" data-im="${esc(x.im)}" aria-label="${esc(T('Добавить ещё раз','Yana qoʻshish'))}"><img alt="" src="${esc(IMG.u[x.im]||'')}"></button>`).join('');
    grid+=`<p class="hint" style="grid-column:1/-1">${esc(T('Свои картинки (PNG с прозрачным фоном, рисунки, наклейки) встают без рамки.','Oʻz rasmlaring (shaffof fonli PNG, chizmalar, stikerlar) ramkasiz qoʻyiladi.'))}</p>`}
  else if(cat==='w')grid=ART.map(a=>`<button type="button" data-act="bdArt" data-a="${a[0]}" aria-label="${esc(T(a[3],a[4]))}" title="${esc(T(a[3],a[4]))}">${artImg(a[0],'')}</button>`).join('');
  else if(cat==='k')grid=STK.map((_,i)=>`<button type="button" data-act="bdStk" data-i="${i}" aria-label="${i+1}" style="color:var(--acc)">${stkSVG(i)}</button>`).join('');
  else{const keys=cat==='i'?DPRINCE:Object.keys(DEC).filter(k=>DEC[k][0]===cat);grid=keys.map(k=>`<button type="button" data-act="bdDec" data-d="${k}" aria-label="${esc(T(DEC[k][4],DEC[k][5]))}" title="${esc(T(DEC[k][4],DEC[k][5]))}">${decSVG(k)}</button>`).join('')}
  return grid}
function libSheet(cat){cat=cat||B.lc||'w';B.lc=cat;const tabs=DCAT.map(([k,ru,uz])=>`<button type="button" class="chip${k===cat?' on':''}" data-act="bdLibC" data-c="${k}" aria-pressed="${k===cat}">${esc(T(ru,uz))}</button>`).join('');
  sheet(T('Декор','Bezak'),`<div class="bdtabs" role="group">${tabs}</div><div class="bdlib">${libGrid(cat)}</div>`)}
/* боковая панель украшений (широкий экран) */
function libPanel(){const cat=B.lc||'w';return `<div class="bdph"><h2>${esc(T('Украшения','Bezaklar'))}</h2></div><div class="bdcat" role="group">${DCAT.map(([k,ru,uz])=>`<button type="button" class="${k===cat?'on':''}" data-act="bdLibP" data-c="${k}" aria-pressed="${k===cat}">${esc(T(ru,uz))}</button>`).join('')}</div><div class="bdlib">${libGrid(cat)}</div>`}
/* быстрое добавление: фото, текст, украшение, ссылка */
function addSheet(){sheet(T('Добавить на страницу','Sahifaga qoʻshish'),`<div class="bdadd"><label><input type="file" accept="image/*" multiple hidden data-bdf="1">${ic('photo')}<span>${esc(T('Фото с устройства','Qurilmadan rasm'))}</span></label>${[['bdText','text','Текст или список','Matn yoki roʻyxat'],['bdLib','deco','Украшение','Bezak'],['bdLink','link','Картинка по ссылке','Havola orqali rasm']].map(([a,k,ru,uz])=>`<button type="button" data-act="${a}">${ic(k)}<span>${esc(T(ru,uz))}</span></button>`).join('')}</div>`)}
function linkSheet(x){sheet(x?T('Ссылка','Havola'):T('Картинка или ссылка','Rasm yoki havola'),`<label class="fl">${esc(T('Адрес','Manzil'))}<input name="u" type="url" inputmode="url" placeholder="https://" value="${esc(x?x.u:'')}" required></label><label class="fl">${esc(T('Название (для закладки)','Nomi (xatcho‘p uchun)'))}<input name="t" maxlength="60" value="${esc(x?x.t||'':'')}"></label><p class="hint">${esc(T('Если это адрес картинки, она встанет как фото. Любая другая ссылка станет бумажной закладкой, её можно открыть из панели. Ссылка на пин Pinterest тоже подойдёт.','Agar bu rasm manzili boʻlsa, u foto boʻlib qoʻyiladi. Boshqa havola qogʻoz xatcho‘p boʻladi, uni paneldan ochish mumkin. Pinterest pini havolasi ham boʻladi.'))}</p>${x?'':`<div class="acts"><button type="button" class="btn ghost" data-act="bdGoalL">${ic('goal')}${esc(T('Прикрепить цель к карте','Maqsadni xaritaga biriktirish'))}</button></div>`}`,
  fd=>{const u=String(fd.get('u')||'').trim(),tt=String(fd.get('t')||'').trim();if(x){if(!/^https?:\/\//.test(u))return false;bc(()=>{const y=byId(x.id);if(y){y.u=u;y.t=tt}})}else addUrl(u,tt)},x?t('save'):T('Добавить','Qoʻshish'))}
function capSheet(x){sheet(T('Подпись','Imzo'),`<label class="fl">${esc(T('Подпись','Imzo'))}<input name="c" maxlength="60" value="${esc(x.cap||'')}"></label><label class="fl">${esc(T('Связать с целью','Maqsad bilan bogʻlash'))}<select name="g"><option value="">—</option>${St().goals.map(g=>`<option value="${g.id}"${x.g===g.id?' selected':''}>${esc(g.title)}</option>`).join('')}</select></label>`,
  fd=>{bc(()=>{const y=byId(x.id);if(y){y.cap=String(fd.get('c')||'').trim();y.g=String(fd.get('g')||'')}})})}
function frameSheet(x){sheet(T('Рамка','Ramka'),`<div class="bdo bdfr">${FR.map(([v,ru,uz])=>`<button type="button" class="${(x.f||'none')===v?'on':''}" data-act="bdFr" data-f="${v}" aria-pressed="${(x.f||'none')===v}"><span class="fr f-${v}">${v==='pol'?'<i class="tp"></i>':''}<span class="ph"></span>${v==='vin'?'<i class="cn a"></i><i class="cn b"></i><i class="cn c"></i><i class="cn d"></i>':''}</span>${esc(T(ru,uz))}</button>`).join('')}</div><p class="hint">${esc(T('Фото не обрезается само: чтобы выбрать кадр и сдвинуть фото внутри рамки, нажми «Кадр» на панели.','Rasm oʻzi qirqilmaydi: kadrni tanlash va rasmni ramka ichida surish uchun paneldagi «Kadr»ni bos.'))}</p>`)}
function opSheet(){const xs=selItems();if(!xs.length)return;const v=Math.round((xs[0].o!=null?xs[0].o:1)*100);
  sheet(T('Прозрачность','Shaffoflik'),`<label class="fl">${esc(T('Видимость','Koʻrinish'))}: <output id="bdOpV">${v}%</output><input type="range" name="o" min="10" max="100" step="5" value="${v}" data-bdop="1"></label>`,fd=>{const o=+fd.get('o')/100;bc(()=>selItems().forEach(x=>{if(o>=1)delete x.o;else x.o=o}))})}
function layersList(){const its=items().slice().sort((a,b)=>(b.z||0)-(a.z||0));
  const lab=x=>x.k==='img'?(x.cap||T('Фото','Rasm')):x.k==='txt'?(x.st==='list'?listText(x.t):x.t):x.k==='lnk'?(x.t||x.u):x.k==='dec'?T(DEC[x.d]?DEC[x.d][4]:'Декор',DEC[x.d]?DEC[x.d][5]:'Bezak'):x.k==='art'?(ARTK[x.a]?T(ARTK[x.a][3],ARTK[x.a][4]):T('Наклейка','Stiker')):T('Значок','Belgi');
  const th=x=>x.k==='img'?`<img alt="" src="${esc(x.src||IMG.u[x.im]||'')}">`:x.k==='dec'?decSVG(x.d):x.k==='art'?artImg(x.a,''):x.k==='stk'?stkSVG(x.s||0):x.k==='txt'?'<b>Aa</b>':ic('link');
  if(!its.length)return `<p class="empty">${esc(T('На странице пока пусто.','Sahifada hozircha boʻsh.'))}</p>`;
  return `<ul class="bdl">${its.map((x,i)=>`<li class="${B.sel.includes(x.id)?'on':''}${x.hi?' off':''}" draggable="true" data-lid="${x.id}"><button type="button" class="bdls" data-act="bdLSel" data-id="${x.id}"><span class="th">${th(x)}</span><span class="lt">${esc(String(lab(x)||'').slice(0,40))}</span>${x.lk?ic('lock'):''}${x.o!=null&&x.o<1?`<small>${Math.round(x.o*100)}%</small>`:''}</button>${tb('bdHide',x.hi?'eyeoff':'eye',x.hi?T('Показать','Koʻrsatish'):T('Спрятать','Yashirish'),` data-id="${x.id}" aria-pressed="${!x.hi}"`)}${tb('bdLz','up',T('Выше','Yuqoriroq'),` data-id="${x.id}" data-d="1"${i===0?' disabled':''}`)}${tb('bdLz','down',T('Ниже','Pastroq'),` data-id="${x.id}" data-d="-1"${i===its.length-1?' disabled':''}`)}</li>`).join('')}</ul>`}
function layersSheet(){sheet(T('Слои','Qatlamlar'),`<p class="hint">${esc(T('Сверху то, что лежит выше всего. Глаз прячет слой, не удаляя его.','Eng yuqorida turgani tepada. Koʻz qatlamni oʻchirmasdan yashiradi.'))}</p><div id="bdls">${layersList()}</div>`)}
function layersPanel(){return `<div class="bdph"><h2>${esc(T('Слои','Qatlamlar'))}</h2></div><div id="bdlp">${layersList()}</div><button type="button" class="btn bdlad" data-act="bdAdd">${ic('plus')}${esc(T('Добавить слой','Qatlam qoʻshish'))}</button>`}
const paintLayers=()=>{['#bdlp','#bdls'].forEach(q=>{const e=$(q);if(e)e.innerHTML=layersList()})};
function planetSheet(p){sheet(T('Планета','Sayyora'),`<label class="fl">${esc(T('Название','Nomi'))}<input name="n" maxlength="40" value="${esc(pName(p))}" required></label>
  <label class="fl">${esc(T('Описание','Tavsif'))}<textarea name="d" rows="2" maxlength="160">${esc(pDesc(p))}</textarea></label>
  <fieldset class="bdf"><legend>${esc(T('Цвет планеты','Sayyora rangi'))}</legend><div class="bdo">${PCOL.map(c=>opt('c',c,p.c,`<i class="sw" style="background:${c}"></i>`,` aria-label="${c}"`)).join('')}</div></fieldset>
  <fieldset class="bdf"><legend>${esc(T('Вид','Koʻrinish'))}</legend><div class="bdo bdpt">${TYPES.map((tp,i)=>opt('t',tp,p.t,planetSVG({c:p.c,t:tp},200+i),` aria-label="${tp}"`)).join('')}</div></fieldset>
  <fieldset class="bdf"><legend>${esc(T('Бумага','Qogʻoz'))}</legend><div class="bdo">${[['cream','Кремовая','Krem'],['ivory','Светлая','Oq'],['kraft','Крафт','Kraft'],['night','Ночное небо','Tungi osmon']].map(([v,ru,uz])=>opt('pp',v,p.pp||'cream',`<i class="sw" style="background:${PAPER[v][0]}"></i>${esc(T(ru,uz))}`)).join('')}</div></fieldset>
  <div class="acts"><button type="button" class="btn ghost bad" data-act="bdPDel">${ic('del')}${esc(T('Удалить планету','Sayyorani oʻchirish'))}</button></div>`,
  fd=>{const n=String(fd.get('n')||'').trim().slice(0,40);if(!n)return false;const d=String(fd.get('d')||'').trim();commit(['board'],()=>{const q=ps().find(y=>y.id===p.id);if(!q)return;
    const pr=PREK[q.k];q.n=pr&&n===T(pr.ru,pr.uz)?'':n;q.d=pr&&d===T(pr.dr,pr.du)?'':d;q.c=String(fd.get('c')||q.c);q.t=String(fd.get('t')||q.t);q.pp=String(fd.get('pp')||'cream')})})}
function newPlanetSheet(){sheet(T('Новая планета','Yangi sayyora'),`<label class="fl">${esc(T('Название','Nomi'))}<input name="n" maxlength="40" placeholder="${esc(T('Например, «Моя музыка»','Masalan, «Mening musiqam»'))}" required></label>
  <label class="fl">${esc(T('Описание','Tavsif'))}<textarea name="d" rows="2" maxlength="160"></textarea></label>
  <fieldset class="bdf"><legend>${esc(T('Цвет','Rang'))}</legend><div class="bdo">${PCOL.map((c,i)=>opt('c',c,PCOL[(ps().length+3)%PCOL.length],`<i class="sw" style="background:${c}"></i>`,` aria-label="${c}"`)).join('')}</div></fieldset>
  <fieldset class="bdf"><legend>${esc(T('Вид','Koʻrinish'))}</legend><div class="bdo bdpt">${TYPES.map((tp,i)=>opt('t',tp,'crater',planetSVG({c:'#a597d8',t:tp},300+i),` aria-label="${tp}"`)).join('')}</div></fieldset>`,
  fd=>{const n=String(fd.get('n')||'').trim().slice(0,40);if(!n)return false;const p={id:uid(),k:'',n,d:String(fd.get('d')||'').trim(),c:String(fd.get('c')||'#a597d8'),t:String(fd.get('t')||'crater'),pp:'cream',items:[]};seedPlanet(p);
    commit(['board'],()=>ps().push(p));setTimeout(()=>{location.hash='#board/'+p.id},0)},T('Создать','Yaratish'))}
/* желание → цель: та же модель цели {id,title,cat,ms}, плюс im (фото) и wish (откуда) */
function goalFromWish(x){const p=cur();if(x.g){const g=St().goals.find(q=>q.id===x.g);if(g){location.hash='#goals';return}}
  const pr=p&&PREK[p.k],cat=(pr&&pr.cat.map(c=>St().cats.find(q=>q.id===c)).find(Boolean))||St().cats[0];
  sheet(T('Превратить в цель','Maqsadga aylantirish'),`<div class="bdgw">${photoTag(x)}</div>
   <label class="fl">${esc(t('goal_l'))}<input name="title" maxlength="80" value="${esc(x.cap||'')}" placeholder="${esc(t('goal_ph'))}" required></label>
   <label class="fl">${esc(t('sphere'))}<select name="cat">${St().cats.map(c=>`<option value="${esc(c.id)}"${cat&&c.id===cat.id?' selected':''}>${esc(catName(c))}</option>`).join('')}</select></label>
   <label class="fl">${esc(t('ms_l'))}<textarea name="ms" rows="4" placeholder="${esc(t('ms_ph'))}"></textarea></label>`,
   fd=>{const title=String(fd.get('title')||'').trim();if(!title)return false;const ms=String(fd.get('ms')||'').split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{const m=l.match(/^([^\s:\-—]+)\s*[:\-—]\s*(.+)$/);let mi=1,tx=l;if(m){const i=monthIdx(m[1]);if(i>=0){mi=i+1;tx=m[2]}}return{id:uid(),m:mi,title:tx,done:false}});
     const gid=uid(),h=hist();h.U.push(snap());h.R=[];
     commit(['goals','board'],()=>{const g={id:gid,title,cat:String(fd.get('cat')||''),ms};if(x.im)g.im=x.im;else if(x.src)g.src=x.src;g.wish={p:p.id,i:x.id};St().goals.push(g);const y=byId(x.id);if(y){y.g=gid;if(!y.cap)y.cap=title}},'t_goal_add')},T('Создать цель','Maqsad yaratish'));
  setTimeout(()=>{const im=$('#shB img[data-im]');if(im)IMG.url(im.dataset.im).then(u=>{if(u)im.src=u})},0)}
function goalLinkSheet(){sheet(T('Цель на карту','Maqsad xaritaga'),St().goals.length?`<ul class="bdl">${St().goals.map(g=>`<li><button type="button" class="bdls" data-act="bdGoalPin" data-id="${g.id}"><span class="th">${ic('goal')}</span><span class="lt">${esc(g.title)}</span><small>${Math.round(gProg(g)*100)}%</small></button></li>`).join('')}</ul>`:`<p class="empty">${esc(T('Целей пока нет.','Hozircha maqsad yoʻq.'))}</p>`)}

/* ---------- экспорт PNG / PDF ---------- */
function expSheet(){sheet(T('Сохранить карту','Xaritani saqlash'),`<fieldset class="bdf"><legend>${esc(T('Размер','Oʻlcham'))}</legend><div class="bdo">${[['fit',T('По композиции','Kompozitsiya boʻyicha')],['a4','A4'],['a3','A3'],['phone',T('Обои для телефона','Telefon foni')]].map(([v,l])=>opt('sz',v,'fit',esc(l))).join('')}</div></fieldset>
  <fieldset class="bdf"><legend>${esc(T('Формат','Format'))}</legend><div class="bdo">${opt('fm','png','png','PNG')}${opt('fm','pdf','png','PDF')}</div></fieldset>
  <p class="hint">${esc(T('PNG в высоком разрешении, A4 и A3 для печати (300 и 250 точек на дюйм), обои 1290×2796. Сохраняются фото, текст и декор.','PNG yuqori sifatda, A4 va A3 chop etish uchun, fon 1290×2796. Rasmlar, matn va bezak saqlanadi.'))}</p>`,
  fd=>{exportMap(String(fd.get('sz')||'fit'),String(fd.get('fm')||'png'))},T('Сохранить','Saqlash'))}
const rel=(el,root)=>{let x=0,y=0,e=el;while(e&&e!==root){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}return{x,y,w:el.offsetWidth,h:el.offsetHeight}};
const loadImg=src=>new Promise(res=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>res(i);i.onerror=()=>res(null);i.src=src});
function noise(){const c=document.createElement('canvas');c.width=c.height=160;const g=c.getContext('2d'),d=g.createImageData(160,160);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255|0;d.data[i]=d.data[i+1]=d.data[i+2]=v>128?255:60;d.data[i+3]=Math.random()*16|0}g.putImageData(d,0,0);return c}
function textLines(ctx,el,box){const cs=getComputedStyle(el),fs=parseFloat(cs.fontSize),lh=parseFloat(cs.lineHeight)||fs*1.15,pl=parseFloat(cs.paddingLeft),pr=parseFloat(cs.paddingRight),pt=parseFloat(cs.paddingTop);
  ctx.font=`${cs.fontStyle} ${cs.fontWeight} ${fs}px ${cs.fontFamily}`;ctx.fillStyle=cs.color;ctx.textBaseline='middle';
  const al=cs.textAlign,mw=box.w-pl-pr+1,lines=[];el.textContent.split('\n').forEach(par=>{if(cs.whiteSpace==='pre'){lines.push(par);return}let ln='';par.split(/(\s+)/).forEach(wd=>{const tr=ln+wd;if(ln&&ctx.measureText(tr.trimEnd()).width>mw){lines.push(ln.trimEnd());ln=wd.trimStart()}else ln=tr});lines.push(ln)});ctx.textAlign=al==='left'||al==='start'?'left':al==='right'?'right':'center';
  const ls=parseFloat(cs.letterSpacing);if('letterSpacing' in ctx&&ls)ctx.letterSpacing=ls+'px';
  const tx=ctx.textAlign==='left'?box.x+pl:ctx.textAlign==='right'?box.x+box.w-pr:box.x+(pl+box.w-pr)/2;
  const sk=/line-through/.test(cs.textDecorationLine||cs.textDecoration||'');lines.forEach((ln,i)=>{const yy=box.y+pt+lh*(i+.5),tt=cs.textTransform==='uppercase'?ln.toUpperCase():ln;ctx.fillText(tt,tx,yy);if(sk&&tt){const w=ctx.measureText(tt).width,x0=ctx.textAlign==='left'?tx:ctx.textAlign==='right'?tx-w:tx-w/2;ctx.fillRect(x0,yy-fs*.03,w,Math.max(1,fs*.06))}});if('letterSpacing' in ctx)ctx.letterSpacing='0px'}
const bgOf=el=>{const c=getComputedStyle(el).backgroundColor;return c&&c!=='rgba(0, 0, 0, 0)'&&c!=='transparent'?c:''};
async function drawItem(ctx,el,x,S2){const w=el.offsetWidth,h=el.offsetHeight,r=(parseFloat(el.style.getPropertyValue('--r'))||0)*Math.PI/180;
  ctx.save();ctx.globalAlpha=x.o!=null?x.o:1;ctx.translate(el.offsetLeft+w/2,el.offsetTop+h/2);ctx.rotate(r);ctx.translate(-w/2,-h/2);
  const shadow=(b,y)=>{ctx.shadowColor='rgba(16,27,60,.32)';ctx.shadowBlur=b;ctx.shadowOffsetY=y},noSh=()=>{ctx.shadowColor='transparent';ctx.shadowBlur=0;ctx.shadowOffsetY=0};
  if(x.k==='img'){const fr=el.querySelector('.fr'),f=x.f||'none',ph=el.querySelector('.ph'),im=el.querySelector('.ph img'),pr=rel(ph,el),frr=rel(fr,el);
    const bg=bgOf(fr);if(bg){shadow(26,12);ctx.fillStyle=bg;ctx.fillRect(frr.x,frr.y,frr.w,frr.h);noSh()}
    let src=im&&(im.currentSrc||im.src);let img=src?await loadImg(src):null;
    ctx.save();ctx.beginPath();ctx.rect(pr.x,pr.y,pr.w,pr.h);ctx.clip();
    if(img){const iw=img.naturalWidth,ih=img.naturalHeight,s0=Math.max(pr.w/iw,pr.h/ih),zm=x.zm||1,ox=(x.ox!=null?x.ox:50)/100,oy=(x.oy!=null?x.oy:50)/100;
      const bx=(pr.w-iw*s0)*ox,by=(pr.h-ih*s0)*oy,px=pr.w*ox,py=pr.h*oy;if(f==='vin'&&'filter' in ctx)ctx.filter='sepia(.35) saturate(.85) contrast(.95)';
      ctx.drawImage(img,pr.x+px+(bx-px)*zm,pr.y+py+(by-py)*zm,iw*s0*zm,ih*s0*zm);ctx.filter='none'}
    else if(f!=='none'){ctx.fillStyle='#e8e2d6';ctx.fillRect(pr.x,pr.y,pr.w,pr.h)}ctx.restore();
    el.querySelectorAll('.cn').forEach(c=>{const q=rel(c,el),cl2=c.classList;ctx.fillStyle='#2b2530';ctx.beginPath();
      const a=cl2.contains('a'),b=cl2.contains('b'),d=cl2.contains('d');const X=q.x,Y=q.y,W=q.w,H=q.h;
      if(a){ctx.moveTo(X,Y);ctx.lineTo(X+W,Y);ctx.lineTo(X,Y+H)}else if(b){ctx.moveTo(X,Y);ctx.lineTo(X+W,Y);ctx.lineTo(X+W,Y+H)}else if(d){ctx.moveTo(X+W,Y);ctx.lineTo(X+W,Y+H);ctx.lineTo(X,Y+H)}else{ctx.moveTo(X,Y);ctx.lineTo(X+W,Y+H);ctx.lineTo(X,Y+H)}ctx.fill()});
    const tp=el.querySelector('.tp');if(tp){const q=rel(tp,el);ctx.save();ctx.translate(q.x+q.w/2,q.y+q.h/2);ctx.rotate(-4*Math.PI/180);ctx.fillStyle=getComputedStyle(tp).backgroundColor;ctx.fillRect(-q.w/2,-q.h/2,q.w,q.h);ctx.restore()}
    const vc=el.querySelector('.vc');if(vc&&vc.textContent.trim()){const q=rel(vc,el),bgc=bgOf(vc);if(bgc){ctx.fillStyle=bgc;ctx.fillRect(q.x,q.y,q.w,q.h)}
      const sm=vc.querySelector('small');const cs=getComputedStyle(vc);ctx.font=`${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;ctx.fillStyle=cs.color;ctx.textAlign='center';ctx.textBaseline='middle';
      const main=[...vc.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim();const fs=parseFloat(cs.fontSize);
      if(main)ctx.fillText(main,q.x+q.w/2,q.y+(sm?fs*.7:q.h/2),q.w);if(sm){const c2=getComputedStyle(sm);ctx.font=`${c2.fontWeight} ${c2.fontSize} ${c2.fontFamily}`;ctx.globalAlpha*=.65;ctx.fillText(sm.textContent,q.x+q.w/2,q.y+q.h-parseFloat(c2.fontSize)*.8,q.w)}}}
  else if(x.k==='txt'){const tx=el.querySelector('.tx'),q=rel(tx,el),s=x.st||'card',bg=bgOf(tx);
    if(bg){if(s==='card'||s==='sticky')shadow(18,8);ctx.fillStyle=bg;ctx.beginPath();
      if(s==='ribbon'){const n=q.h*.32;ctx.moveTo(q.x,q.y);ctx.lineTo(q.x+q.w,q.y);ctx.lineTo(q.x+q.w-n,q.y+q.h/2);ctx.lineTo(q.x+q.w,q.y+q.h);ctx.lineTo(q.x,q.y+q.h);ctx.lineTo(q.x+n,q.y+q.h/2)}
      else if(s==='tape'){const n=q.h*.12;ctx.moveTo(q.x,q.y);ctx.lineTo(q.x+q.w,q.y);for(let i=1;i<=6;i++)ctx.lineTo(q.x+q.w-(i%2?n:0),q.y+q.h*i/6);ctx.lineTo(q.x,q.y+q.h);for(let i=5;i>=0;i--)ctx.lineTo(q.x+(i%2?n:0),q.y+q.h*i/6)}
      else ctx.rect(q.x,q.y,q.w,q.h);ctx.fill();noSh()}
    if(s==='note'){ctx.strokeStyle='rgba(120,150,200,.35)';ctx.lineWidth=1.5;const cs=getComputedStyle(tx),lh=parseFloat(cs.lineHeight)||40;for(let yy=q.y+parseFloat(cs.paddingTop)+lh;yy<q.y+q.h-4;yy+=lh){ctx.beginPath();ctx.moveTo(q.x+8,yy);ctx.lineTo(q.x+q.w-8,yy);ctx.stroke()}}
    if(s==='stamp'){const cs=getComputedStyle(tx);ctx.strokeStyle=cs.color;ctx.lineWidth=parseFloat(cs.borderTopWidth)||4;const b=ctx.lineWidth/2;ctx.strokeRect(q.x+b,q.y+b,q.w-2*b,q.h-2*b)}
    if(s==='q'){const cs=getComputedStyle(tx);ctx.fillStyle=cs.color;ctx.globalAlpha*=.5;ctx.fillRect(q.x,q.y,parseFloat(cs.borderLeftWidth)||4,q.h);ctx.globalAlpha=x.o!=null?x.o:1}
    textLines(ctx,tx,q)}
  else if(x.k==='lnk'){const c=el.querySelector('.lkc'),q=rel(c,el);shadow(16,8);ctx.fillStyle=bgOf(c)||'#fff9ec';ctx.fillRect(q.x,q.y,q.w,q.h);noSh();
    const b=c.querySelector('b'),sm=c.querySelector('small'),bq=rel(b,el),sq=rel(sm,el);[[b,bq],[sm,sq]].forEach(([e,qq])=>{const cs=getComputedStyle(e);ctx.font=`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;ctx.fillStyle=cs.color;ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(e.textContent,qq.x,qq.y+qq.h/2,qq.w)});
    const ii=c.querySelector('.lki svg');if(ii){const q2=rel(c.querySelector('.lki'),el);const im=await loadImg('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(ii.outerHTML.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ')));if(im)ctx.drawImage(im,q2.x,q2.y,q2.w,q2.h)}}
  else if(x.k==='art'){const im=el.querySelector('img'),img=im?await loadImg(im.src):null;if(img)ctx.drawImage(img,0,0,w,h)}
  else{const sv=el.querySelector('svg');if(sv){const col=getComputedStyle(el).color,q={x:0,y:0,w,h};let s=sv.outerHTML.replace(/currentColor/g,col);if(!/xmlns=/.test(s))s=s.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ');
    s=s.replace('<svg ',`<svg width="${Math.ceil(q.w*S2)}" height="${Math.ceil(q.h*S2)}" `);const im=await loadImg('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s));if(im){if(x.k==='stk'){ctx.shadowColor='rgba(0,0,0,.25)';ctx.shadowBlur=6;ctx.shadowOffsetY=3}ctx.drawImage(im,q.x,q.y,q.w,q.h)}}}
  ctx.restore()}
function pdfBlob(jpg,w,h,pw,ph){const enc=new TextEncoder(),parts=[],offs=[];let len=0;const add=v=>{const b=typeof v==='string'?enc.encode(v):v;parts.push(b);len+=b.length};
  const obj=(n,body)=>{offs[n]=len;add(n+' 0 obj\n');body.forEach(add);add('\nendobj\n')};
  add('%PDF-1.4\n');obj(1,['<< /Type /Catalog /Pages 2 0 R >>']);obj(2,['<< /Type /Pages /Kids [3 0 R] /Count 1 >>']);
  obj(3,[`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw.toFixed(2)} ${ph.toFixed(2)}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`]);
  obj(4,[`<< /Type /XObject /Subtype /Image /Width ${w} /Height ${h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>\nstream\n`,jpg,'\nendstream']);
  const cs=`q ${pw.toFixed(2)} 0 0 ${ph.toFixed(2)} 0 0 cm /Im0 Do Q`;obj(5,[`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`]);
  const xr=len;add('xref\n0 6\n0000000000 65535 f \n'+[1,2,3,4,5].map(n=>String(offs[n]).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xr}\n%%EOF`);
  return new Blob(parts,{type:'application/pdf'})}
function dl(blob,name){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;a.hidden=true;document.body.appendChild(a);a.click();setTimeout(()=>{a.remove();URL.revokeObjectURL(u)},8000)}
async function exportMap(sz,fm){const st=$('#bds');if(!st)return;toast(T('Готовлю файл…','Fayl tayyorlanmoqda…'),false);
  try{await (document.fonts&&document.fonts.ready);
  const p=isAll()?allPlanet():cur(),els=[...st.querySelectorAll('.vi')],b=bbox()||{x0:0,y0:0,x1:L,y1:PH},m=48;
  const x0=b.x0-m,y0=b.y0-m,bw=b.x1-b.x0+2*m,bh=b.y1-b.y0+2*m;let W,H,s,ox,oy;
  if(sz==='fit'){s=Math.min(3,Math.sqrt(16e6/(bw*bh)),8000/bw,8000/bh);W=Math.round(bw*s);H=Math.round(bh*s);ox=0;oy=0}
  else{const land=sz!=='phone'&&bw>bh*1.15;[W,H]=sz==='a4'?[2480,3508]:sz==='a3'?[2923,4134]:[1290,2796];if(land)[W,H]=[H,W];
    const top=sz==='phone'?H*.24:H*.05,bot=sz==='phone'?H*.08:H*.05,side=W*.05;s=Math.min((W-2*side)/bw,(H-top-bot)/bh);ox=(W-bw*s)/2;oy=top+(H-top-bot-bh*s)/2}
  const c=document.createElement('canvas');c.width=W;c.height=H;const ctx=c.getContext('2d');const pp=PAPER[p.pp]||PAPER.cream;
  ctx.fillStyle=pp[0];ctx.fillRect(0,0,W,H);const g=ctx.createRadialGradient(W*.3,H*.2,0,W*.3,H*.2,Math.max(W,H)*.9);g.addColorStop(0,'rgba(255,255,255,.18)');g.addColorStop(1,'rgba(60,40,20,.08)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  if(p.pp==='night'){for(let i=0;i<W*H/9000;i++){ctx.fillStyle=`rgba(249,218,140,${(Math.random()*.6+.2).toFixed(2)})`;ctx.beginPath();ctx.arc(Math.random()*W,Math.random()*H,Math.random()*1.6*s+.5,0,7);ctx.fill()}}
  ctx.fillStyle=ctx.createPattern(noise(),'repeat');ctx.fillRect(0,0,W,H);
  ctx.setTransform(s,0,0,s,ox-x0*s,oy-y0*s);
  const its=p.items;for(const el of els){const x=its.find(q=>q.id===el.dataset.bid);if(x&&!x.hi)await drawItem(ctx,el,x,s)}
  ctx.setTransform(1,0,0,1,0,0);
  const name='moy2027-'+(p.id==='all'?'vse-zhelaniya':PREK[p.k]||p.k==='dream'?p.k:'planeta')+(sz==='fit'?'':'-'+sz);
  if(fm==='pdf'){const jb=await new Promise(r=>c.toBlob(r,'image/jpeg',.92)),jpg=new Uint8Array(await jb.arrayBuffer());
    const [pw,ph]=sz==='a4'?[595.28,841.89]:sz==='a3'?[841.89,1190.55]:[595.28,595.28*H/W];const land=W>H&&sz!=='fit'&&sz!=='phone';dl(pdfBlob(jpg,W,H,land?ph:pw,land?pw:ph),name+'.pdf')}
  else{const pb=await new Promise(r=>c.toBlob(r,'image/png'));dl(pb,name+'.png')}
  toast(T('Готово, файл сохранён','Tayyor, fayl saqlandi'),false)}catch(e){toast(T('Не получилось сохранить. Если на холсте есть картинки по ссылке, сохрани их и добавь файлом.','Saqlab boʻlmadi. Xolstda havoladagi rasmlar boʻlsa, ularni saqlab, fayl qilib qoʻsh.'),false)}}

/* ---------- действия ---------- */
function act(a,b){const p=cur(),xs=selItems(),one=xs.length===1?xs[0]:null;
  switch(a){
   case 'bdNew':newPlanetSheet();return;
   case 'bdMenu':if(p)planetSheet(p);return;
   case 'bdPDel':if(!p)return;closeSheet();sheet(T('Удалить планету?','Sayyorani oʻchirasizmi?'),`<p>${esc(T(`«${pName(p)}» и всё, что на ней (${cnt(p.items.length)}), исчезнет. Фото останутся в памяти устройства. Сразу после удаления можно нажать «Отменить».`,`«${pName(p)}» va undagi hamma narsa oʻchadi. Rasmlar qurilmada qoladi. Oʻchirgandan soʻng darhol «Bekor qilish»ni bosish mumkin.`))}</p>`,
     ()=>{const id=p.id;location.hash='#board';commit(['board'],()=>{St().board.ps=ps().filter(q=>q.id!==id)},null);toast(T('Планета удалена','Sayyora oʻchirildi'))},T('Удалить','Oʻchirish'));return;
   case 'bdText':textSheet();return;
   case 'bdLib':libSheet();return;
   case 'bdLibP':B.lc=b.dataset.c;{const e=$('.bdleft');if(e)e.innerHTML=libPanel()}return;
   case 'bdArt':closeSheet();{const a=b.dataset.a;if(ARTK[a])add([place({k:'art',a,w:ARTK[a][2],r:0},artAR(a))])}return;
   case 'bdAdd':addSheet();return;
   case 'bdHide':{const id=b.dataset.id;bc(()=>{const y=byId(id);if(y){if(y.hi)delete y.hi;else{y.hi=1;B.sel=B.sel.filter(q=>q!==id)}}})}return;
   case 'bdLibC':libSheet(b.dataset.c);return;
   case 'bdDec':closeSheet();{const d=b.dataset.d,w=DEC[d][3];add([place({k:'dec',d,w,r:0},decAR(d))])}return;
   case 'bdStk':closeSheet();add([place({k:'stk',s:+b.dataset.i,w:.14},1)]);return;
   case 'bdOwn':closeSheet();{const src=ps().flatMap(q=>q.items).find(x=>x.im===b.dataset.im);if(src)add([place({k:'img',im:src.im,ar:src.ar,w:.28,f:'none',own:1},src.ar)])}return;
   case 'bdLink':linkSheet();return;
   case 'bdUndo':undo();return;case 'bdRedo':redo();return;
   case 'bdMulti':B.multi=!B.multi;paintSel();toast(B.multi?T('Нажимай на элементы, чтобы выбрать несколько','Bir nechtasini tanlash uchun elementlarni bos'):T('Выбор по одному','Bittadan tanlash'),false);return;
   case 'bdLayers':layersSheet();return;
   case 'bdLSel':select([b.dataset.id]);return;
   case 'bdLz':{const id=b.dataset.id,d=+b.dataset.d,its=items().slice().sort((q,w)=>(q.z||0)-(w.z||0)),i=its.findIndex(x=>x.id===id),j=i+d;if(j<0||j>=its.length)return;
     bc(()=>{[its[i],its[j]]=[its[j],its[i]];its.forEach((x,k)=>x.z=k+1)});paintLayers();return}
   case 'bdExp':expSheet();return;
   case 'bdTip':localStorage.removeItem('moy2027.bdtip');render();return;
   case 'bdTipX':localStorage.setItem('moy2027.bdtip','1');{const tp=$('.bdtip');if(tp)tp.remove()}return;
   case 'bdZi':{const vp=$('#bdv').getBoundingClientRect();zoomAt(vp.left+vp.width/2,vp.top+vp.height/2,1.25)}return;
   case 'bdZo':{const vp=$('#bdv').getBoundingClientRect();zoomAt(vp.left+vp.width/2,vp.top+vp.height/2,.8)}return;
   case 'bdFit':fit();return;
   case 'bdGoalL':goalLinkSheet();return;
   case 'bdGoalPin':closeSheet();{const g=St().goals.find(q=>q.id===b.dataset.id);if(!g)return;const it={k:'txt',t:'◎ '+g.title,st:'sticky',c:'#f9da8c',fz:40,g:g.id};
     if(g.im){add([place({k:'img',im:g.im,ar:1,w:.34,f:'none',cap:g.title,g:g.id},1.15)]);return}add([place(it,.2)])}return;
  }
  if(!xs.length)return;
  switch(a){
   case 'bdDel':{const ids=new Set(B.sel);B.sel=[];B.crop='';bc(q=>{q.items=q.items.filter(x=>!ids.has(x.id))});toast(T('Удалено. Вернуть можно кнопкой «Отменить» в панели.','Oʻchirildi. Paneldagi «Bekor qilish» bilan qaytarish mumkin.'),false);return}
   case 'bdDup':{let z=top();const gm={},cp=xs.map(x=>{const n=JSON.parse(JSON.stringify(x));n.id=uid();n.x=r4(x.x+.04);n.y=r4(x.y+.04);n.z=z++;delete n.lk;if(x.gp)n.gp=gm[x.gp]||(gm[x.gp]=uid());return n});
     B.sel=cp.map(x=>x.id);bc(q=>q.items.push(...cp));return}
   case 'bdZ':{const d=+b.dataset.d,ids=new Set(B.sel);bc(q=>{const its=q.items.slice().sort((u,v)=>(u.z||0)-(v.z||0));
     if(d>0){for(let i=its.length-2;i>=0;i--)if(ids.has(its[i].id)&&!ids.has(its[i+1].id))[its[i],its[i+1]]=[its[i+1],its[i]]}else{for(let i=1;i<its.length;i++)if(ids.has(its[i].id)&&!ids.has(its[i-1].id))[its[i],its[i-1]]=[its[i-1],its[i]]}
     its.forEach((x,k)=>x.z=k+1)});return}
   case 'bdSz':{const f=+b.dataset.d>0?1.12:.89;bc(()=>selItems().forEach(x=>{if(x.k==='txt')x.fz=cl(Math.round((x.fz||56)*f),12,400);else{const ow=x.w;x.w=r4(cl(x.w*f,.04,1.6));x.x=r4(x.x-(x.w-ow)/2)}}));return}
   case 'bdRot':bc(()=>selItems().forEach(x=>{x.r=Math.round((x.r||0)+(+b.dataset.d)*5)}));return;
   case 'bdLock':{const on=!xs.some(x=>x.lk);bc(()=>selItems().forEach(x=>{if(on)x.lk=1;else delete x.lk}));toast(on?T('Закреплено: теперь не сдвинется случайно','Qulflandi: endi tasodifan siljimaydi'):T('Можно двигать','Surish mumkin'),false);return}
   case 'bdGrp':{const grp=xs.length>1&&xs[0].gp&&xs.every(x=>x.gp===xs[0].gp),gid=uid();bc(()=>selItems().forEach(x=>{if(grp)delete x.gp;else x.gp=gid}));toast(grp?T('Группа разобрана','Guruh ajratildi'):T('Сгруппировано: двигаются вместе','Guruhlandi: birga siljiydi'),false);return}
   case 'bdOp':opSheet();return;
  }
  if(!one)return;
  switch(a){
   case 'bdFrame':frameSheet(one);return;
   case 'bdFr':closeSheet();bc(()=>{const y=byId(one.id);if(y)y.f=b.dataset.f});return;
   case 'bdCrop':B.crop=one.id;paintSel();toast(T('Двигай фото пальцем внутри рамки или выбери формат кадра','Rasmni barmoq bilan ramka ichida sur yoki kadr formatini tanla'),false);{const el=$(`.vi[data-bid="${one.id}"]`);if(el)el.classList.add('crop')}return;
   case 'bdCropOk':B.crop='';render();return;
   case 'bdFa':{const v=b.dataset.v;bc(()=>{const y=byId(one.id);if(!y)return;if(v==='o')delete y.fa;else y.fa=+v;y.ox=50;y.oy=50})}return;
   case 'bdZm':bc(()=>{const y=byId(one.id);if(y)y.zm=r4(cl((y.zm||1)*(+b.dataset.d>0?1.15:.87),1,4))});return;
   case 'bdCap':capSheet(one);return;
   case 'bdGoal':goalFromWish(one);return;
   case 'bdFz':if(one.k==='txt')bc(()=>{const y=byId(one.id);if(y)y.fz=cl((y.fz||56)+(+b.dataset.d)*2,12,400)});return;
   case 'bdFmt':if(one.k==='txt'){const k=b.dataset.k;bc(()=>{const y=byId(one.id);if(y){if(y[k])delete y[k];else y[k]=1}})}return;
   case 'bdAl':if(one.k==='txt'){const seq=['','left','center','right'],n=seq[(seq.indexOf(one.al||'')+1)%4];bc(()=>{const y=byId(one.id);if(y){if(n)y.al=n;else delete y.al}});toast(n==='left'?T('По левому краю','Chapga'):n==='center'?T('По центру','Markazga'):n==='right'?T('По правому краю','Oʻngga'):T('Как в стиле','Uslubdagidek'),false)}return;
   case 'bdEdit':if(one.k==='txt')textSheet(one);else if(one.k==='lnk')linkSheet(one);return;
  }}
function edit(x){if(x.k==='txt')textSheet(x);else if(x.k==='img')capSheet(x);else if(x.k==='lnk')linkSheet(x)}

/* ---------- жесты: палец, мышь, стилус ---------- */
const P=new Map();let D=null;
const onPl=()=>view()==='board'&&!!$('#bdv');
document.addEventListener('pointerdown',e=>{if(!onPl())return;const vp=$('#bdv');if(!vp.contains(e.target)||e.target.closest('.bdz,.bdsel,.bdtip'))return;
  e.preventDefault();P.set(e.pointerId,{x:e.clientX,y:e.clientY});try{vp.setPointerCapture(e.pointerId)}catch(_){}
  const Z=zs();if(!Z)return;const ro=vp.classList.contains('ro');
  if(P.size===1){const el=e.target.closest('.vi'),hd=e.target.closest('[data-hd]');
    if(ro){D={m:'pan',x0:Z.x,y0:Z.y,sx:e.clientX,sy:e.clientY,moved:false,el};return}
    if(el){const id=el.dataset.bid,x=byId(id);if(!x)return;
      if(!B.sel.includes(id)||B.multi||e.shiftKey)select([id],B.multi||e.shiftKey);
      if(x.lk||!B.sel.includes(id)){D={m:'pan',x0:Z.x,y0:Z.y,sx:e.clientX,sy:e.clientY,moved:false,tapItem:id};return}
      const r=el.getBoundingClientRect();
      if(hd&&hd.dataset.hd==='w'){D={m:'wid',id,el,x,cx:r.left+r.width/2,cy:r.top+r.height/2,X0:x.x,ow:el.offsetWidth,moved:false};el.style.width=el.offsetWidth+'px';return}
      if(hd){D={m:hd.dataset.hd==='s'?'scale':'rot',id,el,x,cx:r.left+r.width/2,cy:r.top+r.height/2,w0:x.w,fz0:x.fz||56,r0:x.r||0,X0:x.x,Y0:x.y,ow:el.offsetWidth,oh:el.offsetHeight,
        d0:Math.hypot(e.clientX-(r.left+r.width/2),e.clientY-(r.top+r.height/2))||1,a0:Math.atan2(e.clientY-(r.top+r.height/2),e.clientX-(r.left+r.width/2)),moved:false};return}
      if(B.crop===id){const im=el.querySelector('.ph img');D={m:'crop',id,el,im,x,sx:e.clientX,sy:e.clientY,ox0:x.ox!=null?x.ox:50,oy0:x.oy!=null?x.oy:50,moved:false};return}
      const grp=selItems().filter(q=>!q.lk);D={m:'move',id,shift:e.shiftKey,sx:e.clientX,sy:e.clientY,moved:false,its:grp.map(q=>({q,x:q.x,y:q.y,el:$(`.vi[data-bid="${q.id}"]`)}))};return}
    D={m:'pan',x0:Z.x,y0:Z.y,sx:e.clientX,sy:e.clientY,moved:false,empty:true};return}
  if(P.size===2){const [a,c]=[...P.values()],d0=Math.hypot(c.x-a.x,c.y-a.y)||1,a0=Math.atan2(c.y-a.y,c.x-a.x);
    if(D&&(D.m==='move'||D.m==='scale'||D.m==='rot')&&D.id){const x=byId(D.id),el=$(`.vi[data-bid="${D.id}"]`);if(!x||!el)return;
      if(D.its)D.its.forEach(o=>{o.el&&(o.el.style.left=o.x*L+'px',o.el.style.top=o.y*L+'px')});
      const r=el.getBoundingClientRect();D={m:'pinch',id:D.id,el,x,cx:r.left+r.width/2,cy:r.top+r.height/2,w0:x.w,fz0:x.fz||56,r0:x.r||0,X0:x.x,Y0:x.y,ow:el.offsetWidth,oh:el.offsetHeight,d0,a0,moved:true}}
    else D={m:'zoom',z0:Z.z,x0:Z.x,y0:Z.y,d0,mx:(a.x+c.x)/2,my:(a.y+c.y)/2,moved:true}}},{passive:false});
function resizeTo(D,k,ang){const x=D.x,el=D.el,Z=zs();if(x.k==='txt'){D.nfz=cl(Math.round(D.fz0*k),12,400);el.style.fontSize=D.nfz+'px'}else{D.nw=cl(D.w0*k,.04,1.6);el.style.width=(D.nw*L)+'px'}
  const cxL=(x.x*L+D.ow/2),cyL=(x.y*L+D.oh/2),nw=D.ow*k,nh=D.oh*k;D.nx=(cxL-nw/2)/L;D.ny=(cyL-nh/2)/L;el.style.left=(D.nx*L)+'px';el.style.top=(D.ny*L)+'px';
  if(ang!=null){let r=D.r0+ang;const sn=Math.round(r/90)*90;if(Math.abs(r-sn)<4)r=sn;D.nr=Math.round(r);el.style.setProperty('--r',D.nr+'deg')}}
document.addEventListener('pointermove',e=>{if(!P.has(e.pointerId)||!D)return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});const Z=zs();if(!Z)return;const pt=[...P.values()];
  if(D.m==='pan'){const dx=e.clientX-D.sx,dy=e.clientY-D.sy;if(Math.abs(dx)+Math.abs(dy)>5)D.moved=true;if(!D.moved)return;Z.x=D.x0+dx;Z.y=D.y0+dy;clampPan();applyT()}
  else if(D.m==='zoom'&&pt.length>=2){const d=Math.hypot(pt[1].x-pt[0].x,pt[1].y-pt[0].y),mx=(pt[0].x+pt[1].x)/2,my=(pt[0].y+pt[1].y)/2,r=$('#bdv').getBoundingClientRect();
    const nz=cl(D.z0*d/D.d0,.08,4),lx=(D.mx-r.left-D.x0)/D.z0,ly=(D.my-r.top-D.y0)/D.z0;Z.z=nz;Z.x=mx-r.left-lx*nz;Z.y=my-r.top-ly*nz;clampPan();applyT()}
  else if(D.m==='move'){const dx=(e.clientX-D.sx)/Z.z,dy=(e.clientY-D.sy)/Z.z;if(Math.abs(dx)+Math.abs(dy)>3/Z.z)D.moved=true;if(!D.moved)return;
    D.its.forEach(o=>{o.nx=o.x+dx/L;o.ny=o.y+dy/L;if(o.el){o.el.style.left=(o.nx*L)+'px';o.el.style.top=(o.ny*L)+'px'}})}
  else if(D.m==='crop'){const im=D.im;if(!im)return;const W=D.el.querySelector('.ph').offsetWidth,H=D.el.querySelector('.ph').offsetHeight,ar=D.x.ar||1,zm=D.x.zm||1,s0=Math.max(W,H/ar),ovX=s0*zm-W,ovY=s0*ar*zm-H;
    const dx=(e.clientX-D.sx)/Z.z,dy=(e.clientY-D.sy)/Z.z;D.moved=true;D.nox=ovX>1?cl(D.ox0-dx/ovX*100,0,100):50;D.noy=ovY>1?cl(D.oy0-dy/ovY*100,0,100):50;
    im.style.objectPosition=`${D.nox}% ${D.noy}%`;im.style.transformOrigin=`${D.nox}% ${D.noy}%`}
  else if(D.m==='scale'){const d=Math.hypot(e.clientX-D.cx,e.clientY-D.cy);D.moved=true;resizeTo(D,d/D.d0)}
  else if(D.m==='wid'){const a=-(D.x.r||0)*Math.PI/180,dx=e.clientX-D.cx,dy=e.clientY-D.cy,lx=dx*Math.cos(a)-dy*Math.sin(a);D.moved=true;
    const nw=cl(2*Math.abs(lx)/Z.z,80,L*1.4),cxL=D.x.x*L+D.ow/2;D.nw=nw;D.nx=(cxL-nw/2)/L;D.el.style.width=nw+'px';D.el.style.maxWidth=nw+'px';D.el.style.left=(D.nx*L)+'px'}
  else if(D.m==='rot'){const a=Math.atan2(e.clientY-D.cy,e.clientX-D.cx);D.moved=true;resizeTo(D,1,(a-D.a0)*180/Math.PI)}
  else if(D.m==='pinch'&&pt.length>=2){const d=Math.hypot(pt[1].x-pt[0].x,pt[1].y-pt[0].y),a=Math.atan2(pt[1].y-pt[0].y,pt[1].x-pt[0].x);resizeTo(D,d/D.d0,(a-D.a0)*180/Math.PI)}},{passive:false});
function pEnd(e){if(!P.has(e.pointerId))return;P.delete(e.pointerId);if(P.size||!D)return;const d=D;D=null;
  if(d.m==='pan'&&!d.moved){if(d.tapItem){tapCheck(d.tapItem);return}if(d.empty&&B.sel.length&&!B.multi){B.sel=[];B.crop='';render()}
    if(d.el&&isAll()){const id=d.el.dataset.bid.split('~');location.hash='#board/'+id[0]}return}
  if(d.m==='move'&&!d.moved){if(B.sel.length>1&&!B.multi&&!d.shift){const nx=expand([d.id]);if(nx.length!==B.sel.length)select([d.id])}tapCheck(d.id);return}
  if(!d.moved)return;
  if(d.m==='move')bc(()=>d.its.forEach(o=>{const y=byId(o.q.id);if(y&&o.nx!=null){y.x=r4(o.nx);y.y=r4(o.ny)}}));
  else if(d.m==='crop')bc(()=>{const y=byId(d.id);if(y){y.ox=Math.round(d.nox);y.oy=Math.round(d.noy)}});
  else if(d.m==='wid')bc(()=>{const y=byId(d.id);if(y){y.tw=r4(d.nw/L);y.x=r4(d.nx)}});
  else if(d.m==='scale'||d.m==='rot'||d.m==='pinch')bc(()=>{const y=byId(d.id);if(!y)return;if(d.nfz!=null)y.fz=d.nfz;if(d.nw!=null)y.w=r4(d.nw);if(d.nx!=null){y.x=r4(d.nx);y.y=r4(d.ny)}if(d.nr!=null)y.r=d.nr})}
function tapCheck(id){const n=Date.now();if(B.tap.id===id&&n-B.tap.t<380){B.tap={id:'',t:0};const x=byId(id);if(x)edit(x)}else B.tap={id,t:n}}
document.addEventListener('pointerup',pEnd);document.addEventListener('pointercancel',pEnd);
document.addEventListener('wheel',e=>{if(!onPl())return;const vp=$('#bdv');if(!vp.contains(e.target))return;e.preventDefault();const Z=zs();if(!Z)return;
  if(e.ctrlKey||e.metaKey)zoomAt(e.clientX,e.clientY,Math.exp(-cl(e.deltaY,-60,60)*.006));else{Z.x-=e.deltaX;Z.y-=e.deltaY;clampPan();applyT()}},{passive:false});
document.addEventListener('keydown',e=>{if(!onPl()||!$('#sheet').hidden||(e.target.closest&&e.target.closest('input,textarea,select')))return;const k=e.key,mod=e.ctrlKey||e.metaKey;
  if(mod&&k.toLowerCase()==='z'){e.preventDefault();e.shiftKey?redo():undo();return}if(mod&&k.toLowerCase()==='y'){e.preventDefault();redo();return}
  if(!B.sel.length)return;
  if(mod&&k.toLowerCase()==='d'){e.preventDefault();act('bdDup',{dataset:{}});return}
  if(k==='Delete'||k==='Backspace'){e.preventDefault();act('bdDel',{dataset:{}});return}
  if(k==='Escape'){B.sel=[];B.crop='';render();return}
  const mv={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[k];if(mv){e.preventDefault();const st=e.shiftKey?.02:.004;bc(()=>selItems().forEach(x=>{if(!x.lk){x.x=r4(x.x+mv[0]*st);x.y=r4(x.y+mv[1]*st)}}))}});
document.addEventListener('input',e=>{if(e.target.dataset&&e.target.dataset.bdop){const v=+e.target.value;const o=$('#bdOpV');if(o)o.textContent=v+'%';B.sel.forEach(id=>{const el=$(`.vi[data-bid="${id}"]`);if(el)el.style.opacity=v/100})}});
document.addEventListener('input',e=>{const d=e.target.dataset||{};if(!(d.bdcol||d.bdfz)||B.sel.length!==1)return;const el=$(`.vi[data-bid="${B.sel[0]}"]`);if(!el)return;
  if(d.bdcol){el.style.setProperty('--tc',e.target.value);const sp=e.target.previousElementSibling;if(sp)sp.style.setProperty('--cc',e.target.value)}else{const v=+e.target.value;if(v>=12&&v<=400)el.style.fontSize=v+'px'}});
document.addEventListener('change',e=>{const d=e.target.dataset||{};if((d.bdcol||d.bdfz)&&B.sel.length===1){const id=B.sel[0],v=e.target.value;bc(()=>{const y=byId(id);if(!y)return;if(d.bdcol)y.c=v;else y.fz=cl(Math.round(+v)||y.fz||56,12,400)});return}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset&&e.target.dataset.bdfz){e.preventDefault();e.target.blur()}});
document.addEventListener('change',e=>{const f=e.target.dataset&&e.target.dataset.bdf;if(!f)return;const fs=[...e.target.files];e.target.value='';if(f==='own')closeSheet();addFiles(fs,f==='own')});
document.addEventListener('paste',e=>{if(!onPl()||isAll()||!$('#sheet').hidden||e.target.closest('input,textarea'))return;const fs=[...(e.clipboardData&&e.clipboardData.items||[])].filter(i=>i.type.startsWith('image/')).map(i=>i.getAsFile()).filter(Boolean);
  if(fs.length){e.preventDefault();addFiles(fs)}else{const tx=e.clipboardData&&e.clipboardData.getData('text');if(tx&&/^https?:\/\//.test(tx.trim())){e.preventDefault();addUrl(tx)}}});
document.addEventListener('dragstart',e=>{const li=e.target.closest&&e.target.closest('.bdl li[data-lid]');if(!li)return;B.drag=li.dataset.lid;e.dataTransfer.effectAllowed='move';try{e.dataTransfer.setData('text/x-bdl',B.drag)}catch(_){}});
document.addEventListener('dragover',e=>{if(B.drag){if(e.target.closest&&e.target.closest('.bdl')){e.preventDefault();document.querySelectorAll('.bdl li.dz').forEach(q=>q.classList.remove('dz'));const li=e.target.closest('li[data-lid]');if(li)li.classList.add('dz')}return}if(onPl()&&!isAll()){e.preventDefault();$('#bdv').classList.add('over')}});
document.addEventListener('dragleave',()=>{const v=$('#bdv');v&&v.classList.remove('over')});
document.addEventListener('dragend',()=>{B.drag='';document.querySelectorAll('.bdl li.dz').forEach(q=>q.classList.remove('dz'))});
document.addEventListener('drop',e=>{if(B.drag){e.preventDefault();const li=e.target.closest&&e.target.closest('.bdl li[data-lid]'),from=B.drag;B.drag='';if(!li||li.dataset.lid===from)return paintLayers();
  const its=items().slice().sort((a,b)=>(b.z||0)-(a.z||0)),fi=its.findIndex(x=>x.id===from),ti=its.findIndex(x=>x.id===li.dataset.lid);if(fi<0||ti<0)return;
  bc(()=>{const [m]=its.splice(fi,1);its.splice(ti,0,m);its.forEach((x,k)=>x.z=its.length-k)});return}
  if(!onPl()||isAll())return;e.preventDefault();$('#bdv').classList.remove('over');const fs=[...(e.dataTransfer&&e.dataTransfer.files||[])];if(fs.length)addFiles(fs);else{const u=e.dataTransfer&&(e.dataTransfer.getData('text/uri-list')||e.dataTransfer.getData('text'));if(u)addUrl(u.split('\n')[0])}});

/* ---------- стили ---------- */
const css=`
.bdh{padding-bottom:10px}.bdh h1{margin:2px 0 0}.bdh .sub{margin-top:6px}
.vbt{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.vbt .btn,.vbt .chip{cursor:pointer;min-height:44px;display:inline-flex;align-items:center;gap:6px;padding:0 16px;margin:0;text-decoration:none;border:0;font:inherit;font-weight:600}.vbt svg,.bdb svg,.bdi svg,.bdtabs svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}.hero .sub a{color:inherit;text-underline-offset:3px}
.uv{position:relative;margin-top:8px}.uvl{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}.uvl path{fill:none;stroke:color-mix(in srgb,var(--acc) 35%,transparent);stroke-width:1.5;stroke-dasharray:.006 .012}
.ugrid{position:relative;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:30px 10px;padding-bottom:60px}@media(min-width:720px){.ugrid{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(min-width:1000px){.ugrid{grid-template-columns:repeat(4,minmax(0,1fr))}}
.pl{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;text-decoration:none;color:var(--ib);padding:6px 4px 12px;border-radius:24px;transform:translateY(var(--dy));transition:background-color .2s;-webkit-tap-highlight-color:transparent}
.pl:hover,.pl:focus-visible{background:color-mix(in srgb,var(--ib) 7%,transparent)}
.pl svg{width:min(170px,88%);height:auto;overflow:visible;filter:drop-shadow(0 12px 22px color-mix(in srgb,var(--c) 40%,transparent));animation:plf 7s ease-in-out var(--d) infinite alternate}
.pl svg.gh{opacity:.55;filter:saturate(.6)}
@keyframes plf{to{transform:translateY(-7px)}}
.pl b{font:var(--dw) calc(20px*var(--hs))/1.1 var(--fh);margin-top:2px;text-wrap:balance}.pl small{font-size:13px;color:var(--mb);margin-top:3px}
.pl.ghost b{opacity:.85}
.pth{position:absolute;top:4%;right:10%;width:30%;background:#fffdf8;padding:3% 3% 8%;transform:rotate(8deg);box-shadow:0 8px 14px -8px #000a}.pth.big{top:0;right:4%;width:54%}.pth img{display:block;width:100%;aspect-ratio:1;object-fit:cover;background:#e8e2d6}
.uvn{text-align:center;color:var(--mb);font-size:14px;margin:0 0 8px}
.bdt{display:flex;align-items:center;gap:10px;margin-top:4px}.bdt>div{flex:1;min-width:0}.bdp{flex:none;width:58px}.bdp svg{width:100%;height:auto;overflow:visible;display:block}
.bdi{display:inline-grid;place-items:center;min-width:44px;height:44px;padding:0;border:0;border-radius:12px;background:transparent;color:inherit;cursor:pointer;flex:none;font:600 14px var(--fb);text-decoration:none}
.bdi:disabled{opacity:.35;cursor:default}.bdi[aria-pressed=true],.bdi.on{background:color-mix(in srgb,var(--acc) 30%,transparent)}
.bdt .bdi{color:var(--ib);background:color-mix(in srgb,var(--ib) 10%,transparent)}
.bdbar{display:flex;gap:6px;align-items:center;overflow-x:auto;scrollbar-width:none;padding:2px 0 4px;color:var(--ib)}.bdbar::-webkit-scrollbar{display:none}
.bdbar{gap:4px}.bdb{flex:1 0 44px;max-width:120px;display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:52px;padding:4px 2px;border-radius:12px;border:0;background:color-mix(in srgb,var(--ib) 10%,transparent);color:var(--ib);font:600 11px/1.1 var(--fb);cursor:pointer;white-space:nowrap}
.bdb.main{background:var(--main);color:var(--onm)}
@media(min-width:720px){.bdb{flex-direction:row;gap:8px;font-size:14px;min-height:44px;padding:0 14px}}
.bdv{position:relative;height:clamp(380px,calc(100dvh - 210px),1100px);margin-top:8px;border-radius:var(--r);overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;
 background:radial-gradient(circle at 20% 15%,#f5bd4c14,transparent 40%),radial-gradient(circle at 85% 80%,#a597d81a,transparent 45%),color-mix(in srgb,#101b3c 82%,var(--bg));box-shadow:inset 0 0 0 1px color-mix(in srgb,#f6e8c5 14%,transparent)}
.bdv.over{box-shadow:inset 0 0 0 3px var(--acc)}
.bds{position:absolute;left:0;top:0;width:${L}px;transform-origin:0 0;border-radius:16px;color:var(--pi);--hz:1;
 background-color:var(--pp);background-image:var(--grain),radial-gradient(ellipse at 28% 18%,#ffffff40,transparent 55%),radial-gradient(ellipse at 80% 95%,#5a3a1a14,transparent 60%);
 box-shadow:0 40px 80px -40px #000c,0 0 0 1px #0000000d}
.bds.pp-night{background-image:var(--grain),radial-gradient(1.5px 1.5px at 20% 30%,#f9da8c,transparent),radial-gradient(1px 1px at 70% 12%,#f9da8c,transparent),radial-gradient(1.2px 1.2px at 45% 70%,#fff9ec,transparent),radial-gradient(1px 1px at 85% 55%,#f9da8c,transparent);background-size:auto,240px 240px,310px 310px,270px 270px,190px 190px}
.vi{position:absolute;transform:rotate(var(--r));transform-origin:center;touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none}
.vi.new{animation:vin .32s cubic-bezier(.2,.8,.3,1.2)}@keyframes vin{from{opacity:0;transform:rotate(var(--r)) scale(.85)}}
.vi.lk{cursor:default}.lkb{position:absolute;right:calc(-10px*var(--hz));top:calc(-10px*var(--hz));width:calc(26px*var(--hz));height:calc(26px*var(--hz));border-radius:50%;background:#182957;color:#f6e8c5;display:none;place-items:center}.lkb svg{width:60%;height:60%;fill:none;stroke:currentColor;stroke-width:2.2}.vi.lk.sel .lkb{display:grid}
.vi.sel{outline:calc(2px*var(--hz)) dashed #f5bd4c;outline-offset:calc(6px*var(--hz))}
.vi.crop{outline-style:solid;cursor:move}
.hd{position:absolute;width:calc(24px*var(--hz));height:calc(24px*var(--hz));border-radius:50%;background:#fff9ec;border:calc(2.5px*var(--hz)) solid #f5bd4c;box-shadow:0 2px 6px #0004;display:none;z-index:2}
.hd::after{content:"";position:absolute;inset:calc(-10px*var(--hz))}
.vi.sel .hd{display:block}.bds.ms .hd{display:none}
.hd-s{right:calc(-18px*var(--hz));bottom:calc(-18px*var(--hz));cursor:nwse-resize}
.hd-r{left:50%;top:calc(-46px*var(--hz));margin-left:calc(-12px*var(--hz));cursor:grab}.hd-r::before{content:"";position:absolute;left:50%;top:100%;width:calc(2px*var(--hz));height:calc(20px*var(--hz));background:#f5bd4c;transform:translateX(-50%)}
.fr{position:relative;container-type:inline-size}
.ph{position:relative;overflow:hidden;background:#e8e2d6}.ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}
.f-pol{background:#fffdf8;padding:5% 5% 19%;box-shadow:0 18px 30px -16px #101b3c99,0 1px 2px #0002}
.f-ins{background:linear-gradient(180deg,#fbfaf7,#f1eee6);padding:7% 7% 25%;border-radius:2.5cqw;box-shadow:0 16px 28px -16px #101b3c99,0 1px 2px #0002}.f-ins .ph{border-radius:1cqw}
.f-vin{background:#efe2c4;padding:7%;box-shadow:0 14px 24px -14px #5a3a1a99;outline:1px solid #c9b48a;outline-offset:-3.5%}.f-vin .ph img{filter:sepia(.35) saturate(.85) contrast(.95)}
.f-none .ph{box-shadow:none;border-radius:0}
.f-none .ph{background:transparent}
.tp{position:absolute;left:30%;top:-4%;width:40%;height:9%;background:#f9da8cb8;transform:rotate(-4deg);z-index:1}
.cn{position:absolute;width:12%;aspect-ratio:1;background:#2b2530;z-index:1}.cn.a{left:3%;top:3%;clip-path:polygon(0 0,100% 0,0 100%)}.cn.b{right:3%;top:3%;clip-path:polygon(0 0,100% 0,100% 100%)}.cn.c{left:3%;bottom:3%;clip-path:polygon(0 0,100% 100%,0 100%)}.cn.d{right:3%;bottom:3%;clip-path:polygon(100% 0,100% 100%,0 100%)}
.vc{position:absolute;left:5%;right:5%;bottom:3%;height:14%;display:flex;flex-direction:column;justify-content:center;font:calc(7cqw*var(--fns)) var(--fn);color:#2b2b45;text-align:center;line-height:1.1;overflow:hidden;white-space:nowrap}
.vc small{display:block;font:600 3.6cqw var(--fb);opacity:.65;overflow:hidden;text-overflow:ellipsis}
.f-ins .vc{bottom:4%;height:18%}
.f-vin .vc,.f-none .vc{position:relative;left:auto;right:auto;bottom:auto;height:auto;margin:3% auto 0;width:max-content;max-width:100%;padding:1.5cqw 4cqw;background:#fff9ec;box-shadow:0 4px 8px -6px #0006;font-size:6cqw}
.tx{white-space:pre-wrap;overflow-wrap:break-word;line-height:1.12;text-align:center;color:var(--tc,var(--pi));font-family:var(--fh)}
.t-h{font-weight:var(--dw);letter-spacing:.01em}
.t-p{font:400 1em/1.35 var(--fb);text-align:left}
.t-q{font-family:var(--fn);font-style:italic;text-align:left;border-left:.12em solid currentColor;padding:.1em 0 .1em .6em}
.t-note{font-family:var(--fn);text-align:left;line-height:1.5;padding:.4em .8em;background:#fff9ec;color:var(--tc,#2b2b45);box-shadow:0 10px 18px -12px #0008;background-image:repeating-linear-gradient(transparent 0 calc(1.5em - 1.5px),#7896c859 calc(1.5em - 1.5px) 1.5em);background-position:0 .4em}
.t-sticky{font-family:var(--fn);padding:.7em .8em;min-width:4em;background:var(--tc,#f9da8c);color:#2b2b45;box-shadow:0 12px 18px -12px #0009}
.t-ribbon{background:var(--tc,#cf4a64);color:#fff9ec;padding:.2em 1.3em;clip-path:polygon(0 0,100% 0,calc(100% - .32em) 50%,100% 100%,0 100%,.32em 50%)}
.t-tape{background:color-mix(in srgb,var(--tc,#f5bd4c) 60%,transparent);color:#2b2b45;padding:.25em 1em;font-family:var(--fn);clip-path:polygon(0 0,100% 0,calc(100% - .12em) 16.6%,100% 33.3%,calc(100% - .12em) 50%,100% 66.6%,calc(100% - .12em) 83.3%,100% 100%,0 100%,.12em 83.3%,0 66.6%,.12em 50%,0 33.3%,.12em 16.6%)}
.t-stamp{font:700 1em/1.1 Georgia,serif;text-transform:uppercase;letter-spacing:.12em;border:.09em solid currentColor;padding:.25em .6em;color:var(--tc,#cf4a64);opacity:.9}
.t-card{background:#fff9ec;color:var(--tc,#2b2b45);padding:.2em .6em;box-shadow:0 10px 18px -12px #0008}
.vi-dec .dg,.vi-stk .dg{display:block;width:100%;height:auto;overflow:visible}.vi-dec .dg{filter:drop-shadow(0 3px 3px #101b3c26)}.vi-stk{color:var(--acc)}.vi-stk .dg{filter:drop-shadow(0 3px 4px #0004)}
.lkc{display:grid;grid-template-columns:auto 1fr;gap:0 14px;align-items:center;background:#fff9ec;padding:18px 22px;border-left:3px dashed #b9832a;box-shadow:0 12px 20px -14px #0009;color:#2b2b45}.lkc b{font:600 28px/1.2 var(--fb);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lkc small{grid-column:2;font:500 20px var(--fb);color:#6b6274;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lki{grid-row:span 2;width:40px;height:40px}.lki svg{width:100%;height:100%}
.bdz.bdu{right:auto;left:8px}.bdz{position:absolute;z-index:3;right:8px;top:8px;display:flex;gap:2px;padding:3px;border-radius:14px;background:#101b3ce0;color:#f6e8c5;backdrop-filter:blur(8px)}.bdzl{min-width:56px;font-variant-numeric:tabular-nums}
.bdsel{position:absolute;left:8px;right:8px;bottom:8px;width:fit-content;max-width:calc(100% - 16px);margin:0 auto;z-index:3;display:flex;gap:2px;align-items:center;overflow-x:auto;scrollbar-width:none;padding:4px;border-radius:16px;background:#101b3ce8;color:#f6e8c5;backdrop-filter:blur(10px);justify-content:safe center;animation:bdup .18s ease-out}.bdsel::-webkit-scrollbar{display:none}.bdsel[hidden]{display:none}
@keyframes bdup{from{opacity:0;transform:translateY(6px)}}
.bdsl{flex:none;font:600 13px var(--fb);padding:0 8px;white-space:nowrap;opacity:.85}.bdw{padding:0 10px;gap:6px;display:inline-flex;align-items:center}.bdw.ok{background:#f5bd4c;color:#2a1d05}
.bdtip{position:absolute;left:8px;top:8px;right:120px;max-width:340px;display:flex;gap:4px;align-items:flex-start;padding:10px 4px 10px 14px;border-radius:14px;background:#fff9ecf2;color:#2b2b45;box-shadow:0 10px 24px -12px #000a;font-size:14px;line-height:1.4}.bdtip p{margin:0;flex:1}
@media(max-width:620px){.bdtip{right:8px;top:62px}}.bdtip{z-index:3}

.bdf{border:0;padding:0;margin:14px 0 0;min-width:0}.bdf legend{font-size:14px;color:var(--mute);margin-bottom:6px;padding:0}
.bdo{display:flex;flex-wrap:wrap;gap:8px}.bdo label,.bdo>button{position:relative;min-height:44px;min-width:44px;display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:0 12px;border-radius:12px;background:color-mix(in srgb,var(--ink) 6%,transparent);cursor:pointer;border:0;color:inherit;font:inherit}
.bdo input{position:absolute;inset:0;opacity:0;margin:0;cursor:pointer}.bdo label:has(input:checked),.bdo>button.on{box-shadow:inset 0 0 0 2px var(--main)}.bdo label:has(input:focus-visible){outline:2px solid var(--main);outline-offset:2px}
.sw{width:24px;height:24px;border-radius:50%;box-shadow:inset 0 0 0 1px #0002;display:inline-grid;place-items:center;font:700 12px var(--fb);font-style:normal}.sw.au{background:conic-gradient(#2b2b45 0 50%,#fff9ec 0)}.sw.au{color:transparent}
.bdts i{font-style:normal;font-size:15px}.bdts .t-h{font-family:var(--fh);font-size:18px}.bdts .t-q{font-family:var(--fn);border-left:2px solid currentColor;padding-left:6px}.bdts .t-note,.bdts .t-sticky,.bdts .t-tape{font-family:var(--fn);padding:2px 8px;background-image:none}.bdts .t-ribbon{padding:2px 14px}.bdts .t-stamp{font-size:12px;border-width:2px}.bdts .t-card{padding:2px 8px}
.bdpt label{padding:4px}.bdpt svg{width:48px;height:48px;overflow:visible}
.bdfr{display:grid;grid-template-columns:repeat(4,1fr)}.bdfr>button{flex-direction:column;padding:10px 6px;font-size:13px;min-height:96px}.bdfr .fr{width:46px;display:block}.bdfr .ph{display:block;aspect-ratio:1;background:#c9d6e8}.bdfr .tp{height:7px}
.bdtabs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding-bottom:4px;margin:0 -2px}.bdtabs::-webkit-scrollbar{display:none}.bdtabs .chip{min-height:40px;background:color-mix(in srgb,var(--ink) 6%,transparent);color:var(--ink);border:0;font:600 14px var(--fb);cursor:pointer;white-space:nowrap}.bdtabs .chip.on{background:var(--main);color:var(--onm)}
.bdlib{display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:8px;margin-top:10px;min-height:180px;align-content:start}
.bdlib>button,.bdlu{height:84px;border:0;border-radius:14px;background:color-mix(in srgb,#182957 6%,#fff9ec);display:grid;place-items:center;padding:10px;cursor:pointer;color:inherit}.bdlib svg,.bdlib img{max-width:100%;max-height:62px;width:auto;height:auto;overflow:visible}.bdlib svg.dg{width:100%;height:62px}
.bdlu{grid-column:span 2;display:flex;gap:8px;font:600 14px var(--fb);background:color-mix(in srgb,var(--main) 18%,transparent)}.bdlu svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2}
.bdl{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:4px}.bdl li{display:flex;align-items:center;gap:2px;border-radius:12px}.bdl li.on{background:color-mix(in srgb,var(--main) 16%,transparent)}
.bdls{flex:1;min-width:0;display:flex;align-items:center;gap:10px;min-height:48px;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer;padding:2px 6px;border-radius:12px}.bdls .lt{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bdls svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8}
.bdl .th{flex:none;width:40px;height:40px;display:grid;place-items:center;border-radius:8px;background:color-mix(in srgb,#182957 6%,#fff9ec);overflow:hidden}.bdl .th img{width:100%;height:100%;object-fit:cover}.bdl .th svg{width:30px;height:30px}.bdl .th b{font-family:var(--fh);color:#2b2b45}.bdl .th img[src*=scrap]{object-fit:contain;padding:3px}
.bdl .bdi svg,.bdsel .bdi svg,.bdz .bdi svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.bdgw{display:flex;justify-content:center;margin-bottom:6px}.bdgw img{max-height:140px;max-width:70%;border:6px solid #fffdf8;border-bottom-width:20px;box-shadow:0 10px 20px -12px #0009;transform:rotate(-2deg)}
.btn.bad,#shB .acts .btn{display:inline-flex;align-items:center;justify-content:center;gap:6px}.btn.bad{color:var(--bad)}#shB .acts .btn svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8}.btn.bad svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8}
@media(prefers-reduced-motion:reduce){.pl svg,.vi.new,.bdsel{animation:none}}
.vi-art .ag{display:block;width:100%;height:auto;filter:drop-shadow(0 3px 3px #101b3c22)}
.vi.hi{visibility:hidden}
.hd-w{right:calc(-14px*var(--hz));top:50%;margin-top:calc(-12px*var(--hz));border-radius:calc(8px*var(--hz));width:calc(14px*var(--hz));cursor:ew-resize}.vi.sel .hd-w{display:block}
.bdtt{display:inline-flex;align-items:center;gap:2px;flex:none}.bdsel .bdsep{flex:none;width:1px;align-self:stretch}.bdsel.bdtx{bottom:64px;gap:0}.bdtx .bdi{min-width:38px}.bdtx .bdfz{width:46px}.bdfz{width:56px;height:36px;border:1px solid #f6e8c566;border-radius:10px;background:#0000;color:inherit;text-align:center;font:600 16px var(--fb);-moz-appearance:textfield}.bdfz::-webkit-inner-spin-button,.bdfz::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}
.bdsel .bdsep{background:#f6e8c533;margin:8px 3px}.bdfb{font:700 17px/1 Georgia,serif}.bdfb.on{background:#f5bd4c;color:#182957}.bdcol{position:relative}.bdcol span{font:700 17px/1 Georgia,serif;padding-bottom:3px;border-bottom:4px solid var(--cc)}.bdcol input{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%}
.bdfm{align-items:center}.bdfm svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.bdfm b,.bdfm i{font-size:17px}.bdfm label input{position:absolute;opacity:0;pointer-events:none}.bdsep{width:1px;align-self:stretch;margin:6px 2px;background:color-mix(in srgb,var(--ink) 18%,transparent)}
.t-list{font-family:var(--fn);text-align:left;line-height:1.5;padding:.5em .9em .6em;background:#f6ecd6;color:var(--tc,#2b2b45);box-shadow:0 10px 18px -12px #0008;clip-path:polygon(0 2%,8% 0,22% 1.5%,40% 0,58% 1.2%,76% 0,92% 1.6%,100% 0,99% 50%,100% 100%,84% 98.5%,64% 100%,44% 98.4%,24% 100%,6% 98.6%,0 100%,1% 50%)}
.bdts .t-list{padding:2px 8px;clip-path:none}
.bdsv{display:inline-flex;align-items:center;gap:4px;padding:0 10px 0 6px;font:600 12px/1 var(--fb);opacity:.72;white-space:nowrap}.bdsv svg{width:15px;height:15px;fill:none;stroke:#9fd49a;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.bdsv.on{opacity:1;animation:bdsv .9s ease-out}@keyframes bdsv{0%{transform:scale(.9);opacity:.4}40%{transform:scale(1.06);opacity:1}100%{transform:none}}
.bdl .bdi[data-act=bdHide]{background:transparent;color:inherit}.bdl li.off .th,.bdl li.off .lt{opacity:.4}.bdl li.dz{box-shadow:inset 0 3px 0 var(--acc)}.bdl li[draggable]{cursor:grab}
.bdadd{display:grid;grid-template-columns:1fr 1fr;gap:8px}.bdadd>*{min-height:84px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;border:0;border-radius:14px;background:color-mix(in srgb,#182957 6%,#fff9ec);color:inherit;font:600 14px var(--fb);cursor:pointer;text-align:center;padding:8px}.bdadd svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.bdside{display:none}
@media(min-width:1100px){
 .bdwrap{max-width:1600px}
 .bdgrid{display:grid;grid-template-columns:250px minmax(0,1fr) 250px;gap:16px;align-items:start;margin-top:10px}.bdgrid .bdv{margin-top:0}
 .bdside{display:flex;flex-direction:column;gap:10px;position:sticky;top:12px;max-height:clamp(380px,calc(100dvh - 210px),1100px);overflow:auto;scrollbar-width:thin;padding:14px 12px;border-radius:var(--r);color:var(--ib);background:color-mix(in srgb,var(--ib) 6%,transparent);border:1px solid color-mix(in srgb,var(--acc) 30%,transparent);backdrop-filter:blur(6px)}
 .bdph h2{margin:0 4px;font:var(--dw) 22px/1.1 var(--fh);color:var(--ib)}
 .bdcat{display:flex;flex-wrap:wrap;gap:4px;padding-bottom:10px;border-bottom:1px solid color-mix(in srgb,var(--ib) 14%,transparent)}
 .bdcat button{min-height:34px;padding:0 11px;border:1px solid color-mix(in srgb,var(--ib) 14%,transparent);border-radius:999px;background:transparent;color:inherit;font:500 13px var(--fb);cursor:pointer}
 .bdcat button:hover{background:color-mix(in srgb,var(--ib) 8%,transparent)}.bdcat button.on{background:var(--main);color:var(--onm);font-weight:600}
 .bdside .bdlib{grid-template-columns:1fr 1fr;margin-top:0;min-height:0}
 .bdside .bdlib>button,.bdside .bdlu{height:96px;background:color-mix(in srgb,var(--ib) 9%,transparent);color:var(--ib);border:1px solid color-mix(in srgb,var(--ib) 10%,transparent);transition:transform .15s}
 .bdside .bdlib>button:hover{transform:translateY(-2px);border-color:color-mix(in srgb,var(--acc) 55%,transparent)}
 .bdside .bdlib img,.bdside .bdlib svg{max-height:72px}.bdside .hint{color:var(--mb)}
 .bdright .bdl li{border:1px solid color-mix(in srgb,var(--ib) 12%,transparent);padding:2px}.bdright .bdl li.on{border-color:var(--acc)}
 .bdright .bdls{color:var(--ib)}.bdright .bdl .bdi{min-width:34px;height:40px;background:transparent}
 .bdright .bdl .bdi[data-act=bdLz]{display:none}.bdright .bdl li:hover .bdi[data-act=bdLz],.bdright .bdl li.on .bdi[data-act=bdLz]{display:inline-grid}
 .bdright .empty{color:var(--mb)}
 .bdlad{display:flex;align-items:center;justify-content:center;gap:8px;min-height:46px;width:100%;margin:4px 0 0;border:0;cursor:pointer;font:600 15px var(--fb)}.bdlad svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}
}
@media(max-width:519px){.bdsv{padding:0 8px}.bdsv>span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}}
@media(prefers-reduced-motion:reduce){.bdsv.on{animation:none}}
`;
const s=document.createElement('style');s.id='bdcss';s.textContent=css;document.head.appendChild(s);
window.BOARD={view:vBoardM,act};
})();
