/* Мой 2027 · задания Лиса: три маленьких дела на день, отмечаются сами по данным планера. За все три Лис дарит звёзды на стройку.
   Хранится одно поле: S.year.fq = день, за который подарок уже получен. */
(function(A){
const T=(k,v)=>A.t(k,v),esc=A.esc,GIFT=5,day=()=>A.todayK();
const eng=()=>{const w=A.MOD.world.w;return w&&w.eng&&w.eng.ready?w.eng:null};
/* есть: можно ли такое сегодня; сделано; куда вести */
const Q={
  water:{has:()=>A.dueHabits(day()).length,ok:()=>A.S.habits.some(h=>h.log&&h.log[day()]),go:()=>{const h=A.dueHabits(day()).find(x=>!x.log[day()]);return h&&'h'+h.id}},
  star:{has:()=>!!A.MOD.yard,ok:()=>A.MOD.yard.today()>2,go:()=>'star'},
  lamp:{has:()=>!!A.MOD.lantern,ok:()=>{const d=A.S.days[day()]||{};return!!(d.win||d.note)||A.S.wins.some(w=>w.date===day())},go:()=>A.MOD.camp&&new Date().getHours()>16?'camp':'book'},
  rose:{has:()=>!!A.MOD.rose,ok:()=>((A.S.year||{}).rw||{}).d===day(),go:()=>'rose'},
  weed:{has:()=>!!A.MOD.b612,ok:()=>{const b=(A.S.year||{}).b6;return!!b&&b.d===day()&&(b.g||[]).length>2},go:()=>'gb612'},
  step:{has:()=>A.S.goals.some(g=>g.st!=='dream'&&g.ms.some(m=>!m.done||m.at===day())),ok:()=>A.S.goals.some(g=>g.ms.some(m=>m.done&&m.at===day())),go:()=>{const g=A.S.goals.find(g=>g.st!=='dream'&&g.ms.some(m=>!m.done));return g&&'g'+g.id}},
  task:{has:()=>A.S.tasks.some(t=>t.date===day()),ok:()=>A.S.tasks.some(t=>t.done&&(t.doneAt||t.date)===day()),go:()=>''}};
/* фонарик и ещё два по кругу: состав зависит от даты, в течение дня не меняется */
let mem={};const pick=()=>{const k=day();if(mem.k===k&&mem.q.every(x=>Q[x].has()))return mem.q;const n=+k.slice(8)+(+k.slice(5,7))*3,o=['water','rose','task','star','step','weed'],r=o.map((_,i)=>o[(i+n*2)%6]).filter(x=>Q[x].has()).slice(0,2);if(Q.lamp.has())r.push('lamp');mem={k,q:r};return r};
const got=()=>(A.S.year||{}).fq===day();
A.reg('quest',{pick,got,
  html(){const L=pick();if(L.length<2)return'';const n=L.filter(k=>Q[k].ok()).length;return`<h3>${esc(T('fq_t'))}</h3><p>${esc(T(got()?'fq_got':'fq_p',{n:GIFT}))}</p><ul class="fq">${L.map(k=>{const on=Q[k].ok(),to=on?'':Q[k].go();return`<li class="${on?'on':''}"><i aria-hidden="true">${on?'<svg viewBox="0 0 24 24"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>':''}</i><span>${esc(T('fq_'+k))}</span>${to?`<button type="button" class="wb pr" data-w="fq" data-v="${esc(to)}">${esc(T('fq_go'))}</button>`:''}</li>`}).join('')}</ul>`},
  star(g){const G=((A.S.year||{}).st||{}),f=G.d===day()?G.g||[]:[],P=g.P;return A.MOD.yard.spots(g).filter(s=>!s.p&&!f.includes(s.i)).sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z))[0]},
  check(){const g=eng();if(!g||got())return;const L=pick();if(L.length<2||!L.every(k=>Q[k].ok()))return;setTimeout(()=>{const g=eng();if(!g||got())return;A.commit(['year'],()=>{const y=A.S.year;y.fq=day();y.sb=(+y.sb||0)+GIFT});g.pet();g.say('open');g.salute(3,[g.F.x,g.F.y+2,g.F.z],.35);A.MOD.world.w.ui.tell(T('fq_all',{n:GIFT}),7000)},1600)},
  css:`#wrld .fq{display:grid;gap:8px;margin:0 0 6px}#wrld .wp .fq li{display:grid;grid-template-columns:30px 1fr auto;align-items:center;gap:12px;min-height:56px;padding:6px 8px 8px 12px;border:0;border-radius:12px;background:#fff8e6;box-shadow:inset 0 0 0 1px #d9c493}#wrld .fq i{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;box-shadow:inset 0 0 0 2px #c9a45c}#wrld .fq .on i{background:#3f8f4f;box-shadow:none}#wrld .fq svg{width:18px;height:18px;fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}#wrld .fq span{font:500 16px/1.35 var(--fb);text-decoration:none}#wrld .fq .on span{color:#5d6b52}#wrld .fq .wb{min-height:44px;padding:0 14px;font-size:14px}`,
  i18n:{ru:{fq_t:'Три задания от Лиса',fq_p:'Сделай все три, и я подарю {n} звёзд на стройку.',fq_got:'Все три сделаны, звёзды уже у тебя. Завтра придумаю новые.',fq_go:'Показать',fq_water:'Полей цветок привычки',fq_star:'Найди три звезды',fq_lamp:'Отпусти фонарик с хорошей новостью',fq_step:'Сделай шаг на любой планете',fq_task:'Закрой одно дело на сегодня',fq_rose:'Полей розу и послушай её',fq_weed:'Выдерни три ростка на Б-612',fq_all:'Все три задания готовы! Лис дарит {n} звёзд на стройку.'},uz:{fq_t:'Tulkidan uchta topshiriq',fq_p:'Uchalasini bajaring, qurilish uchun {n} ta yulduz sovgʻa qilaman.',fq_got:'Uchalasi bajarildi, yulduzlar sizda. Ertaga yangilarini oʻylab topaman.',fq_go:'Koʻrsat',fq_water:'Odat gulini sugʻoring',fq_star:'Uchta yulduz toping',fq_lamp:'Yaxshi xabar bilan fonus uchiring',fq_step:'Istalgan sayyorada bir qadam bajaring',fq_task:'Bugungi bitta ishni yoping',fq_rose:'Atirgulga suv quying va uni tinglang',fq_weed:'B-612 da uchta niholni sugʻuring',fq_all:'Uchta topshiriq ham tayyor! Tulki qurilish uchun {n} ta yulduz beradi.'}}});
})(self.M27);
