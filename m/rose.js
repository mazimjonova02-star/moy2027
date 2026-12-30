/* Мой 2027 · роза в мире: раз в день колпак отъезжает, прилетает облачко, поливает её, и роза говорит что-то про твой год.
   Слова собираются из настоящих целей, дел и привычек. S.year.rw = {d: день последнего полива, n: сколько дней полито}. */
(function(A){
const{sin,cos,PI,min,max}=Math,TAU=PI*2,T=(k,o)=>A.t(k,o),esc=A.esc,ss=(a,b,x)=>{x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)},END=13;
let t0=-1,said=0;
const rw=()=>{const y=A.S.year;return y&&A.isObj(y.rw)?y.rw:{}},wet=()=>rw().d===A.todayK(),W=()=>A.MOD.world.w,at=()=>{const w=W();return t0<0||!w||!w.eng?-1:w.eng.tm-t0};
const cut=s=>{s=String(s);return s.length>34?s.slice(0,33).trim()+'…':s};
/* что роза скажет: сначала самое живое, иначе одна из спокойных фраз, своя на каждый день */
function words(){const S=A.S,k=A.todayK(),L=[],G=S.goals.filter(g=>g.st!=='dream'&&g.ms&&g.ms.length),t=S.tasks.filter(x=>x.date===k),h=A.dueHabits(k),n=t.length+h.length,d=t.filter(x=>x.done).length+h.filter(x=>x.log[k]).length;
  if(n&&d===n)L.push(T('rs_all'));
  const b=S.habits.map(x=>[A.streak(x),x]).sort((a,b)=>b[0]-a[0])[0];if(b&&b[0]>2)L.push(T('rs_run',{n:b[0],t:cut(b[1].title)}));
  const g=G.map(g=>[g.ms.filter(m=>!m.done).length,g]).filter(x=>x[0]&&x[0]<x[1].ms.length).sort((a,b)=>a[0]-b[0])[0];if(g)L.push(T('rs_goal',{n:g[0],t:cut(g[1].title)}));
  if(d&&d<n)L.push(T('rs_some',{n:d}));if(!G.length)L.push(T('rs_new'));
  const q=A.MOD.orb.hsh(k)%997;L.push(T('rs_'+q%5));return L[q%L.length]}
A.reg('rose',{
  html:()=>wet()?`<blockquote class="rsq">${esc(words())}</blockquote><p>${esc(T('rs_n',{n:rw().n||1}))}</p>`:`<div class="wrow rsw"><button type="button" class="wb go" data-w="rose">${esc(T('rs_go'))}</button></div>`,
  water(){const w=W(),e=w.eng;if(wet()||t0>=0)return;t0=e.tm;said=0;e.face_([0,e.world.gnd(0,0)+2.0,0]);e.say('go');const k=A.todayK();A.commit(['year'],()=>{const y=A.S.year;y.rw={d:k,n:(+rw().n||0)+1}})},
  /* сдвиг колпака и насколько роза раскрылась от воды */
  dome(){const t=at();if(t<0)return[0,0,0];const k=ss(.2,1.6,t)*(1-ss(END-2.2,END-.4,t));return[1.35*k,.95*sin(k*PI)*(k<1?1:0)+.02*k,.25*k]},
  open(){const t=at();return(wet()?.05:0)+(t<0?0:.16*ss(4.4,7.8,t)*(1-ss(END-4.4,END-2,t)))},
  draw(D){const t=at();if(t<0)return;const y=D.gnd(0,0),w=W();if(t>END){t0=-1;return}
    if(!said&&t>8.4){said=1;w.eng.say('joy');w.eng.puff([0,y+1.7,0],26,[1,.52,.62]);w.ui.tell(words(),9000)}
    const k=ss(.6,3,t)-ss(9.2,12.4,t);if(k>.01&&A.MOD.air){D.need('acl');D.B(.12);const x=(t<6?-1:1)*(1-k)*5,b=.04*sin(t*1.7);for(const[i,a,s]of[[0,0,.62],[1,-.42,.42],[2,.44,.46]]){D.O(x+a,y+2.75+b+(i?-.05:.03)+(1-k)*1.2,.06*i,s*(.35+.65*k),.6+i*1.9);D.draw('acl',0,0)}}},
  pts(add,a,D){const t=at();if(t<0)return;const y=D.gnd(0,0),k=ss(3,3.8,t)*(1-ss(8.2,9.2,t));if(k<=0)return;for(let i=0;i<64;i++){const q=(t*1.25+i*.6180)%1,b=i*2.39996,r=.62*Math.sqrt((i+.5)/64),h=2.62-q*2.55;for(let j=0;j<4;j++)add(a,[cos(b)*r,y+h+j*.05,sin(b)*r],.062-.011*j,0,[.62,.84,1,k*(1-.2*j)]);if(q>.93)add(a,[cos(b)*r*1.12,y+.10,sin(b)*r*1.12],.07,0,[.8,.93,1,k*.5])}
    add(a,[0,y+1.5,0],-1.5,0,[1,.45,.55,.22*k])},
  get on(){return t0>=0},shut(){t0=-1},
  css:`#wrld .wp .rsq{margin:12px 0 6px;padding:14px 16px;border-radius:14px;background:#fff0ea;box-shadow:inset 0 0 0 1px #e3b0a4;color:#5a1f2c;font:500 18px/1.45 var(--fb);overflow-wrap:anywhere}#wrld .wp .rsw{margin:14px 0 16px}`,
  i18n:{ru:{rs_go:'Полить розу',rs_n:'Роза полита сегодня. Всего дней: {n}.',rs_all:'«Сегодня сделано всё. Можно просто посидеть рядом».',rs_run:'«{t}» уже {n} дн. подряд. «Из такого упрямства и растут розы».',rs_goal:'До «{t}» осталось шагов: {n}. «Я уже чувствую тепло оттуда».',rs_some:'«Сегодня сделано: {n}. Мне хватает, чтобы держать лепестки».',rs_new:'«Посади в небе первую планету. Мне будет на что смотреть».',rs_0:'«Время, которое ты на меня тратишь, и делает меня твоей».',rs_1:'«У меня четыре шипа, и я никого не боюсь. Тебе тоже хватит».',rs_2:'«Не торопи меня. Лепестки раскрываются по одному».',rs_3:'«Сквозняков терпеть не могу, а твои шаги узнаю издалека».',rs_4:'«Самое важное глазами не увидишь. Но зайти проверить стоит».'},
    uz:{rs_go:'Atirgulga suv quyish',rs_n:'Atirgul bugun sugʻorildi. Jami kunlar: {n}.',rs_all:'«Bugun hammasi bajarildi. Yonimda shunchaki oʻtirsangiz boʻladi».',rs_run:'«{t}» ketma-ket {n} kun. «Atirgullar shunday qatʼiyatdan oʻsadi».',rs_goal:'«{t}» uchun {n} qadam qoldi. «Oʻsha yoqdan iliqlikni sezyapman».',rs_some:'«Bugun bajarildi: {n}. Barglarimni tutib turishga yetadi».',rs_new:'«Osmonga birinchi sayyorani eking. Tomosha qilgani narsam boʻladi».',rs_0:'«Menga ajratgan vaqtingiz meni sizniki qiladi».',rs_1:'«Toʻrtta tikanim bor, hech kimdan qoʻrqmayman. Sizga ham yetadi».',rs_2:'«Shoshiltirmang. Barglar bittalab ochiladi».',rs_3:'«Yelvizakni yoqtirmayman, qadamlaringizni esa uzoqdan taniyman».',rs_4:'«Eng muhimini koʻz bilan koʻrib boʻlmaydi. Lekin kelib qarab turing».'}}});
})(self.M27);
