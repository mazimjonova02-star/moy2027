/* Мой 2027 · баночка гаданий: расклады лежат свитками, читать можно в любой день, в конце года рядом с каждым пунктом отмечаешь, сбылось ли.
   Данные: S.diary.jar=[{id,t,at,b,m:{номер пункта:{v:1 сбылось|2 частично|3 нет,n:'как было'}}}]. b — текст слово в слово, на пункты и карты он
   делится только при показе. Сами тексты живут в данных человека, в код их не класть: репозиторий открытый.
   Один и тот же свиток открывается в планере (#jar) и в мире (банка на пеньке у розы). */
(function(A){
const{sin,cos,PI,min,max,pow,hypot}=Math,TAU=PI*2,T=(k,o)=>A.t(k,o),esc=A.esc,KEY=['jrin','jrgl'];
const L=()=>{const d=A.S.diary;return d&&Array.isArray(d.jar)?d.jar:[]},one=id=>L().find(x=>x.id===id);
const edit=(fn,k)=>A.commit(['diary'],()=>{if(!A.isObj(A.S.diary))A.S.diary={};if(!Array.isArray(A.S.diary.jar))A.S.diary.jar=[];fn(A.S.diary)},k);
let rd='',mk=0,nu=0;/* какой свиток открыт, режим сверки, только что развёрнут */

/* ---------- разбор текста ---------- */
const MAJ=['Шут','Маг','Верховная Жрица','Императрица','Император','Иерофант','Влюблённые','Колесница','Сила','Отшельник','Колесо Фортуны','Справедливость','Повешенный','Смерть','Умеренность','Дьявол','Башня','Звезда','Луна','Солнце','Суд','Мир'],
  ROM=['0','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI'],
  RNK=['туз','двойка','тройка','четверка','пятерка','шестерка','семерка','восьмерка','девятка','десятка','паж','рыцарь','королева','король'],
  RN=['Туз','Двойка','Тройка','Четвёрка','Пятёрка','Шестёрка','Семёрка','Восьмёрка','Девятка','Десятка','Паж','Рыцарь','Королева','Король'],
  SU=[['жезлов','посохов'],['кубков','чаш'],['мечей'],['пентаклей','монет','динариев']],SN=['Жезлов','Кубков','Мечей','Пентаклей'],
  ALT={'верховный жрец':5,'жрец':5,'жрица':2,'папесса':2,'фортуна':10,'правосудие':11,'страшный суд':20};
const low=s=>s.toLowerCase().replace(/ё/g,'е'),W_='(?<![а-я])',_W='(?![а-я])';
let RX=null;const rx=()=>RX||(RX=[new RegExp(W_+'('+RNK.join('|')+'|дама|валет|всадник) ('+SU.flat().join('|')+')'+_W,'g'),
  new RegExp(W_+'('+[...MAJ.map(low),...Object.keys(ALT)].sort((a,b)=>b.length-a.length).join('|')+')'+_W,'g')]);
/* карты в строке по порядку: старший аркан числом 0..21, младший [масть, ранг] */
function cards(s){const t=low(s),o=[];let m;const[a,b]=rx();a.lastIndex=b.lastIndex=0;
  while((m=a.exec(t))){const r={дама:12,валет:10,всадник:11}[m[1]];o.push([m.index,[SU.findIndex(x=>x.includes(m[2])),r!=null?r:RNK.indexOf(m[1])]])}
  while((m=b.exec(t)))o.push([m.index,ALT[m[1]]!=null?ALT[m[1]]:MAJ.findIndex(x=>low(x)===m[1])]);
  return o.sort((x,y)=>x[0]-y[0]).map(x=>x[1]).slice(0,4)}
const cname=c=>Array.isArray(c)?RN[c[1]]+' '+SN[c[0]]:MAJ[c];
/* «1. Вопрос — Карта и Карта», дальше текст; последний абзац «Если коротко…» идёт отдельно */
function parse(b){const r={pre:[],it:[],end:[]};let cur=null;
  for(const q of String(b||'').split(/\r?\n/)){const s=q.trim();if(!s)continue;const m=s.match(/^(\d{1,2})[.)]\s+(.+)$/);
    if(m&&+m[1]===r.it.length+1){const i=m[2].search(/\s[—–-]\s(?!.*\s[—–-]\s)/),tail=i>0?m[2].slice(i+3):'',c=cards(tail);cur={n:m[1],q:c.length?m[2].slice(0,i):m[2],k:c.length?tail:'',c,x:[]};r.it.push(cur)}
    else(cur?cur.x:r.pre).push(s)}
  if(cur){const i=cur.x.findIndex((s,j)=>j&&/^(если\s+(совсем\s+)?(коротко|кратко)|коротко|кратко|в двух словах|вывод|резюме)/i.test(s));if(i>0)r.end=cur.x.splice(i)}
  return r}
const prose=X=>{let h='',u=0;for(const s of X){const m=s.match(/^[*•\-–]\s+(.+)$/);if(m){h+=(u?'':'<ul>')+`<li>${esc(m[1])}</li>`;u=1}else{h+=(u?'</ul>':'')+`<p>${esc(s)}</p>`;u=0}}return h+(u?'</ul>':'')};

/* ---------- карты: золотом по синему, рисунок свой ---------- */
const ray=(n,a,b,w)=>Array.from({length:n},(_,i)=>{const q=i*TAU/n,s=sin(q),c=cos(q),d=w*(i%2?.6:1),e=i%2?a+(b-a)*.62:b,f=v=>v.toFixed(1);return`M${f(s*a-c*d)} ${f(-c*a-s*d)}L${f(s*e)} ${f(-c*e)}L${f(s*a+c*d)} ${f(-c*a+s*d)}Z`}).join('');
const star=(x,y,r,n,k)=>'M'+Array.from({length:n*2},(_,i)=>{const a=i*PI/n,q=i%2?r*(k||.42):r;return(x+sin(a)*q).toFixed(1)+' '+(y-cos(a)*q).toFixed(1)}).join('L')+'Z';
const g=d=>`<path class="g" d="${d}"/>`,l=d=>`<path class="l" d="${d}"/>`,r=d=>`<path class="r" d="${d}"/>`,o=(x,y,q,c)=>`<circle class="${c||'g'}" cx="${x}" cy="${y}" r="${q}"/>`;
const HRT='M0 9C-16-2-9-14 0-6 9-14 16-2 0 9Z',CRN='M-20 4-23-15-10-4 0-21 10-4 23-15 20 4Z',MOON='M8-24A25 25 0 1 0 8 24 20 20 0 1 1 8-24Z';
const PIC=[
  ()=>l('M-20 24 16-16')+r('M6-22c12-8 24 4 17 15-6 9-19 5-20-4-1-5 0-9 3-11Z')+g(star(-14,-14,9,5))+g('M-28 27h56v3h-56z'),
  ()=>l('M0-22c-7-9-18-8-18 0s11 9 18 0 18-8 18 0-11 9-18 0Z')+g('M-2.5-6h5v34h-5z')+r(star(0,-8,8,4,.35))+g('M-22 28h44v3h-44z'),
  ()=>g('M-26-26h9v52h-9zM17-26h9v52h-9z')+l('M-30-28h17M13-28h17M-30 28h17M13 28h17')+`<g transform="scale(.56)">${g(MOON)}</g>`+r(star(7,0,5,5)),
  ()=>`<g transform="translate(0 -12)">${g(CRN)}</g>`+`<g transform="translate(0 14) scale(1.35)">${r(HRT)}</g>`+l('M-26 24c-4-14-2-24 4-32M26 24c4-14 2-24-4-32'),
  ()=>g(CRN+'M-20 8h40v6h-40z')+o(0,-22,3.5,'r')+o(-10,-1,2.2,'r')+o(10,-1,2.2,'r')+l('M-15 32V20M15 32V20M-22 32h44'),
  ()=>l('M-16 26 14-12M16 26-14-12')+o(18,-18,8,'l')+o(-18,-18,8,'l')+g('M-20 20l6-2 3 5-5 4zM20 20l-6-2-3 5 5 4z')+r(star(0,-2,7,4,.4)),
  ()=>`<g transform="translate(-9 4) scale(1.5) rotate(-12)">${r(HRT)}</g><g transform="translate(10 0) scale(1.5) rotate(12)">${g(HRT)}</g>`+g(star(0,-26,6,8,.4)),
  ()=>o(0,8,19,'l')+o(0,8,4)+l('M0-11v38M-19 8h38M-13-5 13 21M13-5-13 21')+g('M-24-30h48l-5 12h-38z')+r(star(0,-23,4,5)),
  ()=>g(ray(16,15,28,4.5))+o(0,0,15,'r')+l('M-6-3v1M6-3v1M-4 6c2 3 6 3 8 0M0 1v3')+g('M-3 0h6l-3 4z'),
  ()=>l('M0-30v7M-8-23h16')+g('M-12-20h24l4 5h-32zM-14 20h28v6h-28z')+l('M-12-15v35M12-15v35')+r('M0 15c-9-5-6-14 0-22 6 8 9 17 0 22Z'),
  ()=>o(0,0,26,'l')+o(0,0,17,'l')+l('M0-26v52M-26 0h52M-18-18 18 18M18-18-18 18')+o(0,0,6,'r')+[0,1,2,3].map(i=>o((26*sin(i*PI/2)).toFixed(0),(26*cos(i*PI/2)).toFixed(0),3.5)).join(''),
  ()=>g('M-2-26h4v48h-4zM-14 22h28v5h-28z')+l('M-24-18h48M-24-18-32 4M-24-18-16 4M24-18 16 4M24-18 32 4')+r('M-33 4h18c-2 9-16 9-18 0ZM15 4h18c-2 9-16 9-18 0Z')+o(0,-27,4),
  ()=>g('M-24-29h48v5h-48z')+l('M0-24v22M0-2 0 12M-11 2 0 12 11 2')+o(0,19,7,'r')+l(star(0,19,13,10,.82)),
  ()=>l('M-16 30 12-22')+g('M10-25c-22-8-36 2-40 16 12-9 24-10 37-5z')+r(star(16,16,8,5,.6))+l('M16 24v8'),
  ()=>g('M-28-20h22c0 12-6 15-11 15s-11-3-11-15ZM6 8h22c0 12-6 15-11 15S6 20 6 8Z')+l('M-17-5v6M-23 2h12M17 23v6M11 30h12')+r('M-8-16c12 2 20 10 22 22l-5 1C6-2 0-9-9-12Z'),
  ()=>g('M-15-14c-12-2-14-12-11-17 3 7 9 8 15 8M15-14c12-2 14-12 11-17-3 7-9 8-15 8')+r('M-16-16h32L9 10 0 22-9 10Z')+l('M-7-5l5 3M7-5l-5 3')+o(-14,26,4,'l')+o(-6,28,4,'l')+o(6,28,4,'l')+o(14,26,4,'l'),
  ()=>g('M-13 30V-8h26v38zM-17-16h7v4h6v-4h8v4h6v-4h7v9h-34z')+r('M22-32 6-14h8L4 2 26-18h-9z')+`<path class="k" d="M-3 30V20a3 3 0 0 1 6 0v10zM-6 2h4v7h-4zM3 2h4v7H3z"/>`,
  ()=>g(star(0,-4,26,8,.36))+o(0,-4,5,'r')+[[-22,-26],[22,-26],[-25,18],[25,18],[0,30]].map(([x,y])=>g(star(x,y,4.5,5))).join(''),
  ()=>g(MOON)+r('M20-12c3 5 3 8 0 8s-3-3 0-8ZM27 4c3 5 3 8 0 8s-3-3 0-8ZM18 16c3 5 3 8 0 8s-3-3 0-8Z')+g(star(14,-25,5,5)),
  ()=>g(ray(24,15,31,3.4))+o(0,0,14,'r')+o(0,0,11.5)+`<path class="k" d="M-5-3a1.6 1.6 0 1 1 .1 0zM5-3a1.6 1.6 0 1 1 .1 0z"/><path class="d" d="M-5 3c3 4 7 4 10 0"/>`,
  ()=>g('M-28-12-4-4-6 4-30-4zM-5-5 22-22 28 2-7 5Z')+l('M6-10l4 12')+r('M-18 4h16v20l-8-6-8 6z')+g(star(18,20,7,8,.4)),
  ()=>l('M0-30C26-28 26 28 0 30-26 28-26-28 0-30Z')+[...Array(12)].map((_,i)=>{const a=i*PI/6+.26;return`<ellipse class="g" cx="${(20*sin(a)).toFixed(1)}" cy="${(-29*cos(a)).toFixed(1)}" rx="6.5" ry="2.8" transform="rotate(${Math.round(i*30+50)} ${(20*sin(a)).toFixed(1)} ${(-29*cos(a)).toFixed(1)})"/>`}).join('')+r(star(0,0,13,5))];
const EMB=[g('M-3-27h6l2 54h-10z')+r('M4-8c8-9 15-8 18-6-3 8-11 11-18 9ZM-4 6c-8-9-15-8-18-6 3 8 11 11 18 9Z')+o(0,-29,5),
  g('M-20-22h40c2 20-7 29-16 31v11h12v6h-32v-6h12V9c-9-2-18-11-16-31Z')+r('M-13-16h26c0 6-26 6-26 0Z'),
  g('M0-32 5-24V8H-5v-32ZM-16 8h32v6h-32zM-3 14h6v12h-6z')+o(0,28,4.5,'r')+`<path class="d" d="M0-25V6"/>`,
  o(0,0,25)+o(0,0,20,'d')+r(star(0,0,17,5,.45))];
const PIP=[[],[[0,0]],[[0,-20],[0,20]],[[0,-24],[-13,16],[13,16]],[[-13,-19],[13,-19],[-13,19],[13,19]],[[-14,-22],[14,-22],[0,0],[-14,22],[14,22]],[[-13,-26],[13,-26],[-13,0],[13,0],[-13,26],[13,26]],[[-14,-28],[14,-28],[0,-14],[-14,0],[14,0],[-14,27],[14,27]],[[-13,-30],[13,-30],[-13,-10],[13,-10],[-13,10],[13,10],[-13,30],[13,30]],[[-17,-26],[0,-26],[17,-26],[-17,0],[0,0],[17,0],[-17,26],[0,26],[17,26]],[[-17,-31],[17,-31],[0,-22],[-17,-10],[17,-10],[-17,11],[17,11],[0,23],[-17,32],[17,32]]];
function pic(c){if(!Array.isArray(c))return PIC[c]();const[s,n]=c,at=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${EMB[s]}</g>`;
  if(!n)return`<path class="l" d="${ray(12,34,42,1.2)}" opacity=".7"/>`+at(0,0,1.05);if(n<10)return PIP[n+1].map(([x,y])=>at(x,y,n<3?.52:n<6?.42:n<8?.33:.28)).join('');
  /* придворные: шапка по чину, под ней знак масти */const hat=[g('M-15 4c-2-16 8-20 15-20s17 4 15 20z')+r('M9-14c10-10 15-8 17-6-3 8-8 10-15 10Z'),g('M-14 5v-10a14 14 0 0 1 28 0V5h-9v-9H-5v9Z')+r('M0-19c4-10 14-10 17-6-5 1-9 5-11 9Z'),g('M-20 5c-3-8-3-13 0-17 3 5 7 6 9 1 3-5 6-8 11-13 5 5 8 8 11 13 2 5 6 4 9-1 3 4 3 9 0 17Z')+o(0,-5,3.5,'r'),g(CRN)+o(0,-3,3,'r')+o(-11,-1,2,'r')+o(11,-1,2,'r')][n-10];
  return`<g transform="translate(0 -23) scale(.95)">${hat}</g>`+at(0,19,.68)}
const card=(c,i)=>`<figure class="jcf" style="--i:${i||0}"><svg viewBox="0 0 100 150" aria-hidden="true"><rect width="100" height="150" rx="9" fill="#e9c46a"/><rect x="2.5" y="2.5" width="95" height="145" rx="7" fill="#1b2a5c"/><rect x="7" y="7" width="86" height="136" rx="4" fill="#24366f" stroke="#e9c46a" stroke-width="1.2"/><path class="l" d="M7 22q12-2 15-15M93 22q-12-2-15-15M7 128q12 2 15 15M93 128q-12 2-15 15" style="stroke-width:1.2"/><text x="50" y="25" text-anchor="middle">${Array.isArray(c)?c[1]>9?'':ROM[c[1]+1]:ROM[c]}</text><g transform="translate(50 80) scale(1.12)">${pic(c)}</g></svg><figcaption>${esc(cname(c))}</figcaption></figure>`;

/* ---------- свиток ---------- */
const VS=['','jr_v1','jr_v2','jr_v3'];
const tally=(x,p)=>{const n=[0,0,0,0];(p||parse(x.b)).it.forEach((_,i)=>n[+(((x.m||{})[i]||{}).v)||0]++);return n};
/* пора сверять: середина декабря того же года, если расклад лежит хотя бы месяц; после Нового года тоже */
const ripe=x=>{const k=A.todayK(),p=parse(x.b);if(!p.it.length||!tally(x,p)[0])return false;return k>=x.at.slice(0,4)+'-12-15'&&A.parse(k)-A.parse(x.at)>30*864e5};
function scroll(x){const p=parse(x.b),n=tally(x,p),any=n[1]+n[2]+n[3],B=(c,a,s,e)=>`<button type="button" class="${c}" data-act="${a}" ${e||''}>${esc(s)}</button>`;
  return`<article class="jl${nu?' nu':''}"><i class="rod" aria-hidden="true"></i><div class="jb"><p class="jd">${esc(A.fmtDate(x.at))}</p><h2>${esc(x.t||T('jr_no'))}</h2>${any?`<p class="jt">${esc(T('jr_sum',{a:n[1],b:n[2],c:n[3],d:n[0]}))}</p>`:''}
    ${p.pre.length?`<div class="jp">${prose(p.pre)}</div>`:''}
    ${p.it.map((s,i)=>{const m=(x.m||{})[i]||{};return`<section class="js"><div class="jc${s.c.length>2?' many':''}">${s.c.map(card).join('')}${m.v?`<b class="jv v${+m.v}">${esc(T(VS[m.v]||'jr_v1'))}</b>`:''}</div><div class="jx"><h3><span>${esc(s.n)}.</span> ${esc(s.q)}</h3>${prose(s.x)}
      ${mk?`<div class="jm" role="group" aria-label="${esc(T('jr_mk'))}">${[1,2,3].map(v=>B('',`jrV`,T(VS[v]),`data-i="${i}" data-v="${v}" aria-pressed="${+m.v===v}"`)).join('')}</div><label class="jn">${esc(T('jr_n'))}<textarea rows="2" maxlength="2000" data-ch="jrN" data-i="${i}">${esc(m.n||'')}</textarea></label>`:m.n?`<p class="jw"><b>${esc(T('jr_n'))}:</b> ${esc(m.n)}</p>`:''}</div></section>`}).join('')}
    ${p.end.length?`<div class="je">${prose(p.end)}</div>`:''}
    <div class="ja">${p.it.length?B('btn','jrM',T(mk?'jr_ok':any?'jr_mk2':'jr_mk')):''}${B('mini','jrE',T('edit'),`data-id="${esc(x.id)}"`)}${B('mini','jrD',T('del'),`data-id="${esc(x.id)}"`)}</div></div><i class="rod" aria-hidden="true"></i></article>`}
const list=()=>`<div class="jls">${L().slice().sort((a,b)=>a.at<b.at?1:-1).map((x,i)=>{const n=tally(x),a=n[1]+n[2]+n[3];return`<button type="button" class="ji" data-act="jrO" data-id="${esc(x.id)}" style="--r:${['#c8283c','#3f62c9','#c98a1e','#8b4fc0'][i%4]}"><i aria-hidden="true"></i><span><b>${esc(x.t||T('jr_no'))}</b><small>${esc(ripe(x)?T('jr_ripe'):a?T('jr_got',{a:n[1],n:a+n[0]}):A.fmtDate(x.at))}</small></span></button>`}).join('')}</div>`;

function view(){const x=rd&&one(rd);
  if(x)return`<section class="hero jrh"><div class="wrap"><button type="button" class="chip" data-act="jrB">← ${esc(T('jr_t'))}</button></div></section><div class="wrap jrw">${scroll(x)}</div>`;
  const X=L(),last=X.slice().sort((a,b)=>a.at<b.at?1:-1)[0];
  return`<section class="hero jrh"><div class="wrap"><h1>${esc(T('jr_t'))}</h1><p class="sub">${esc(T(X.length?'jr_s':'jr_e'))}</p><div class="acts"><button type="button" class="btn wh" data-act="jrA">${esc(T('jr_add'))}</button></div></div></section>
  <div class="wrap jrw jrg${X.length?' has':''}"><button type="button" class="jar" data-act="${last?'jrO':'jrA'}"${last?` data-id="${esc(last.id)}"`:''} aria-label="${esc(T(last?'jr_open':'jr_add'))}"><img src="assets/ui/jar-big.webp" width="417" height="640" alt="" decoding="async">${[0,1,2,3,4].map(i=>`<i style="--i:${i}"></i>`).join('')}</button>${X.length?list():''}</div>`}

function form(x){const q=x||{};
  A.sheet(T(x?'edit':'jr_add'),A.field(T('jr_ft'),`<input name="t" maxlength="120" autocomplete="off" value="${esc(q.t||'')}" placeholder="${esc(T('jr_ftp'))}">`)+A.field(T('date_l'),`<input type="date" name="at" value="${esc(q.at||A.todayK())}" required>`)+
    A.field(T('jr_fb'),`<textarea name="b" id="jrBody" rows="10" maxlength="20000" placeholder="${esc(T('jr_fbp'))}">${esc(q.b||'')}</textarea>`)+`<p class="hint">${esc(T('jr_fh'))}</p>`,
    fd=>{const b=String(fd.get('b')||'').trim();if(!b){document.getElementById('jrBody').focus();return false}
      const v={t:String(fd.get('t')||'').trim(),at:String(fd.get('at')||'')||A.todayK(),b},id=x?x.id:A.uid();rd=id;nu=!x;if(!x)mk=0;
      edit(d=>{const y=d.jar.find(q=>q.id===id);if(y)Object.assign(y,v);else d.jar.push(Object.assign({id},v))},x?'t_saved':'jr_in');nu=0;top()})}
/* после смены свитка читать с начала: и на странице, и в карточке мира */
function top(){const w=A.MOD.world&&A.MOD.world.w,e=w&&w.ui.pn&&w.ui.pn.e;if(e)e.scrollTop=0;else scrollTo(0,0)}
const show=(id,f)=>{rd=id;mk=0;nu=f;A.render();nu=0;top()};
function act(a,b){const id=b.dataset.id;switch(a){
  case'jrO':show(id,1);if(A.MOD.sound&&!A.S.prefs.noclk)try{A.MOD.sound.fx('open')}catch(e){}return true;
  case'jrB':show('',0);return true;
  case'jrA':form();return true;
  case'jrE':form(one(id));return true;
  case'jrM':mk=mk?0:1;A.render();return true;
  case'jrV':{const i=b.dataset.i,v=+b.dataset.v;edit(d=>{const x=d.jar.find(q=>q.id===rd);if(!x)return;x.m=x.m||{};const m=x.m[i]=x.m[i]||{};if(m.v===v)delete m.v;else m.v=v;if(!m.v&&!m.n)delete x.m[i]});return true}
  case'jrD':A.sheet(T('del')+'?',`<p>${esc(T('jr_del'))}</p><div class="acts" style="margin-top:16px"><button type="button" class="btn ghost" data-act="close">${esc(T('cancel'))}</button><button type="button" class="btn danger" data-act="jrX" data-id="${esc(id)}">${esc(T('del'))}</button></div>`);return true;
  case'jrX':A.closeSheet();rd='';mk=0;edit(d=>{d.jar=d.jar.filter(x=>x.id!==id)},'jr_gone');return true}
  return false}
/* заметка сохраняется без перерисовки, чтобы не сбить нажатие на соседнюю кнопку */
function change(el){if(el.dataset.ch!=='jrN')return false;const i=el.dataset.i,n=el.value.trim();A.quiet(['diary'],()=>{const x=one(rd);if(!x)return;x.m=x.m||{};const m=x.m[i]=x.m[i]||{};if(n)m.n=n;else delete m.n;if(!m.v&&!m.n)delete x.m[i]});return true}

/* ---------- банка в мире ---------- */
const SP=[[-2.5,2.5],[2.3,3.5],[-3.7,4.7],[1.9,-3.8]];let AT=SP[0];
const place=()=>{const O=((A.S.year||{}).land||[]).filter(Array.isArray).map(o=>[o[2],o[3]]);if(A.MOD.voice)O.push(A.MOD.voice.AT);return AT=SP.find(p=>!O.some(o=>hypot(o[0]-p[0],o[1]-p[1])<1.9))||SP[0]};
const Y0=.58,K_=.92;
function mesh(k){const kit=A.MOD.intro.kit,m=kit.mesh(),{surf,vert,mc,ns}=kit,
  lathe=(P,col,n)=>surf(m,(u,v)=>{const q=v*(P.length-1),i=min(P.length-2,q|0),f=q-i,r=P[i][0]+(P[i+1][0]-P[i][0])*f,y=P[i][1]+(P[i+1][1]-P[i][1])*f,a=u*TAU;return[sin(a)*r,y,cos(a)*r]},n||28,(P.length-1)*2,col,(u,v)=>{const q=v*(P.length-1),i=min(P.length-2,q|0);return[0,(P[i][1]+P[i+1][1])/2-(P[i+1][0]-P[i][0])*.05,0]});
  if(k==='jrgl'){lathe([[0,0],[.30,.005],[.345,.05],[.345,.56],[.32,.64],[.255,.70],[.25,.76]].map(p=>p.map(v=>v*K_)),[1,1,1],36);return m}
  const ring=(y,R,w,c)=>surf(m,(u,v)=>{const a=u*TAU,b=v*TAU,q=R+w*cos(b);return[sin(a)*q,y+w*sin(b),cos(a)*q]},30,8,c,u=>[sin(u*TAU)*R,y,cos(u*TAU)*R]);
  lathe([[0,.66],[.215,.665],[.24,.84],[.225,.86],[0,.862]],(u,v)=>mc([.46,.28,.15],[.80,.56,.34],ns(sin(u*TAU)*9,v*9,cos(u*TAU)*9)));
  /* дно и плечики чуть плотнее, чтобы банка читалась на снегу */ring(.018,.325,.010,[.62,.80,1.02]);ring(.768,.250,.010,[.70,.86,1.05]);
  ring(.735,.262,.020,[1.05,.76,.30]);ring(.705,.268,.011,[.80,.10,.18]);
  /* свитки: трубочка, на торце завиток, посередине лента */
  const RB=[[.80,.12,.20],[.22,.36,.82],[.98,.70,.20],[.54,.28,.76]];
  [[-.15,.10,.08,-.16,0],[.02,.17,-.03,.04,1],[.17,.08,.05,.19,2],[-.07,-.09,-.06,-.08,3],[.10,-.11,-.09,.11,0],[-.20,-.07,-.05,-.12,2]].forEach(([x,z,tz,tx,c],i)=>{const H=.50+.05*(i%3),R=.066,at=(r,a,y)=>[x+tx*y+sin(a)*r,.02+y,z+tz*y+cos(a)*r];
    surf(m,(u,v)=>at(R,u*TAU,v*H),14,3,(u,v)=>mc([.90,.78,.56],[1.02,.94,.78],.55+.45*sin(u*TAU+1)),(u,v)=>at(0,0,v*H));
    surf(m,(u,v)=>at(R*v,u*TAU+v*5,H+.004*(1-v)),14,8,(u,v)=>(u+v*2.6)%1<.22?[.60,.42,.24]:[1,.92,.74],{up:[0,1,0]});
    surf(m,(u,v)=>at(R+.008*sin(v*PI),u*TAU,H*.42+v*.05),14,4,RB[c],(u,v)=>at(0,0,H*.42+v*.05));
    for(const s of[-1,1])surf(m,(u,v)=>{const p=at(R+.012,.35*i+s*.45,H*.47),a=u*TAU,b=v*PI;return[p[0]+sin(b)*sin(a)*.030,p[1]+cos(b)*.020,p[2]+sin(b)*cos(a)*.016]},8,5,RB[c],at(R+.012,.35*i+s*.45,H*.47))});
  /* звёздочка на нитке */{const P=[];for(let i=0;i<10;i++){const a=i*PI/5,r=i%2?.034:.078;P.push([sin(a)*r,.58+cos(a)*r,.362])}const c=m.n;vert(m,[0,.58,.392],[0,0,1],[1.2,.95,.45],0);for(let i=0;i<=10;i++)vert(m,P[i%10],[0,.15,.98],[1.05,.76,.30],0);for(let i=1;i<=10;i++)m.i.push(c,c+i,c+i+1);surf(m,(u,v)=>[.004*sin(u*TAU),.65+v*.06,.345-v*.07+.004*cos(u*TAU)],5,1,[.80,.10,.18],(u,v)=>[0,.65+v*.06,.345-v*.07])}
  return m}

A.reg('jar',{KEY,mesh,view,act,change,place,cards,parse,get AT(){return AT},
  seen:()=>L().some(ripe),open(){rd='';mk=0;nu=0},
  body(){const x=rd&&one(rd);if(x)return`<button type="button" class="jbk" data-act="jrB">← ${esc(T('jr_t'))}</button>${scroll(x)}`;
    return`<h2>${esc(T('jr_t'))}</h2><p>${esc(T(L().length?'jr_s':'jr_e'))}</p>${list()}<div class="wrow" style="margin-top:18px"><button type="button" class="wb ${L().length?'pr':'go'}" data-act="jrA">${esc(T('jr_add'))}</button></div>`},
  draw(D){const[x,z]=AT,y=D.gnd(x,z);if(!D.seen(x,y+.8,z,1.5))return;if(A.MOD.voice){D.need('vxs');D.B(.02);D.O(x,y,z,.9,1.3);D.draw('vxs',x,z)}D.need('jrin');D.B(.16+.42*(1-D.dl));D.O(x,y+Y0,z,K_,.25);D.draw('jrin',x,z)},
  /* у шейдера стекла нет масштаба, он вшит в сетку; at ставит место */glass(D,at){const[x,z]=AT,y=D.gnd(x,z);if(!D.seen(x,y+.8,z,1.5))return 0;D.need('jrgl');at(x,y+Y0,z);D.draw('jrgl',x,z);return 1},
  pts(add,a,D){const[x,z]=AT,y=D.gnd(x,z)+Y0;if(!D.seen(x,y,z,1.5))return;const nt=1-D.dl;add(a,[x,y+.4,z],-(.75+.05*sin(D.t*1.7)),0,[1,.74,.34,.14+.34*nt]);
    for(let i=0;i<7;i++){const k=(D.t*.16+i/7)%1,b=i*2.4+D.t*.5,q=.10+.16*(i%3)/2;add(a,[x+sin(b)*q,y+.1+k*.55,z+cos(b)*q],.022,0,[1,.86,.5,sin(k*PI)*(.5+.5*nt)])}},
css:`.jrg{display:grid;gap:26px;justify-items:center;align-items:center}.jar{position:relative;width:min(56vw,230px);padding:0;border:0;background:none;cursor:pointer;border-radius:40px;animation:jrF 6s ease-in-out infinite alternate}.jar img{display:block;width:100%;height:auto;filter:drop-shadow(0 22px 20px #0009)}.jar:active img{transform:scale(.98)}
.jar::before{content:"";position:absolute;inset:-12%;border-radius:50%;background:radial-gradient(closest-side,#ffce6e55,#ffce6e1c 55%,transparent);pointer-events:none}.jar img{position:relative}.jar i{position:absolute;left:calc(22% + var(--i)*13%);top:62%;width:6px;height:6px;border-radius:50%;background:#ffe6a3;box-shadow:0 0 10px 3px #ffcf6b99;opacity:0;animation:jrS 5s calc(var(--i)*-1.1s) ease-in-out infinite}
@keyframes jrF{from{transform:translateY(4px) rotate(-1.2deg)}to{transform:translateY(-6px) rotate(1.2deg)}}@keyframes jrS{0%{opacity:0;transform:translateY(24px)}40%{opacity:.95}100%{opacity:0;transform:translate(8px,-120px)}}
@media(max-width:759px){.jrg.has .jls{order:-1}.jrg.has .jar{width:190px}}@media(min-width:760px){.jrg.has{grid-template-columns:250px minmax(0,1fr);gap:48px}.jar{width:250px}}
.jrw{padding-top:20px;padding-bottom:40px}.jls{display:grid;gap:14px;width:100%;max-width:640px}.ji{display:flex;align-items:center;gap:16px;width:100%;min-height:76px;padding:12px 18px 12px 14px;border:0;border-radius:18px;text-align:left;cursor:pointer;color:#2b2b45;background:#f7ecd3 var(--grain);box-shadow:inset 0 0 0 1.5px #d8ae5c,0 5px 0 #b78a45,0 16px 18px -10px #0009}.ji:active{transform:translateY(3px);box-shadow:inset 0 0 0 1.5px #d8ae5c,0 2px 0 #b78a45}
.ji>i{position:relative;flex:none;width:54px;height:24px;border-radius:5px;transform:rotate(-24deg);background:linear-gradient(90deg,transparent 42%,var(--r) 42% 58%,transparent 58%),linear-gradient(#fffaf0,#f0dcb0 60%,#cfae74);box-shadow:0 3px 5px #0004}.ji>i::after{content:"";position:absolute;right:-4px;top:0;width:9px;height:24px;border-radius:50%;background:radial-gradient(closest-side,#b98a4a 22%,#fbeccb 26% 48%,#b98a4a 52% 58%,#fbeccb 62%)}
.ji b{display:block;font:400 23px/1.15 var(--fn);overflow-wrap:anywhere}.ji small{display:block;margin-top:3px;font:500 14px/1.3 var(--fb);color:#5d5570}
.jl{max-width:720px;margin:0 auto;color:#2f2a3d;filter:drop-shadow(0 22px 22px #0008)}.jl .rod{display:block;position:relative;z-index:1;height:26px;margin:0 -7px;border-radius:13px;background:linear-gradient(#e0bf85,#fff6df 28%,#f0d9a8 55%,#a97c3f)}.jl .rod::before,.jl .rod::after{content:"";position:absolute;top:3px;width:13px;height:20px;border-radius:7px;background:linear-gradient(#ffe7a6,#e0a63c 45%,#8c5a17)}.jl .rod::before{left:-8px}.jl .rod::after{right:-8px}
.jl .jb{margin:-6px 0;padding:34px 20px 32px;background:radial-gradient(120% 60% at 50% 0,#fff8e6,transparent),linear-gradient(90deg,#e9d3a2,#faefd6 5% 95%,#e9d3a2)}
.jl.nu .jb{animation:jrU .9s cubic-bezier(.3,.7,.2,1)}.jl.nu .rod:last-child{animation:jrR .9s cubic-bezier(.3,.7,.2,1)}@keyframes jrU{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0)}}@keyframes jrR{from{opacity:0}30%{opacity:0}to{opacity:1}}
.jl .jd{margin:0;text-align:center;font:500 14px/1.3 var(--fb);color:#75603c}.jl h2{margin:4px 0 14px;text-align:center;font:400 calc(34px*var(--fns,1))/1.1 var(--fn);color:#22305f;text-wrap:balance;overflow-wrap:anywhere}.jl .jt{text-align:center;font:600 14.5px/1.4 var(--fb);color:#7a4b10;margin:-4px 0 14px}
.jl :is(.jp,.jx,.je) p,.jl li{margin:0 0 10px;font:500 17px/1.58 var(--fb);color:#2f2a3d;text-wrap:pretty;overflow-wrap:anywhere}.jl ul{display:block;list-style:none;margin:0 0 10px;padding:0}.jl li{position:relative;display:block;min-height:0;border:0;padding-left:24px}.jl li::before{content:"";position:absolute;left:3px;top:.5em;width:11px;height:11px;background:#c98a22;clip-path:polygon(50% 0,61% 38%,100% 50%,61% 62%,50% 100%,39% 62%,0 50%,39% 38%)}
.js{padding:24px 0 12px;border-top:1px solid #d9bf85}.jp+.js{margin-top:14px}.jc{position:relative;display:flex;justify-content:center;gap:14px;margin-bottom:16px}.jc:empty{display:none}.jcf{margin:0;width:112px;flex:0 1 112px;text-align:center}.jcf svg{display:block;width:100%;border-radius:10px;box-shadow:0 8px 14px -5px #3b260a99}.jc:not(.many) .jcf:nth-child(1):not(:only-of-type){transform:rotate(-3deg)}.jc:not(.many) .jcf:nth-child(2){transform:rotate(3deg)}.jcf figcaption{margin-top:9px;font:600 14px/1.2 var(--fb);color:#5b4016}
.jcf .g{fill:#f3cd6e}.jcf .r{fill:#e2637a}.jcf .k{fill:#24366f}.jcf .l{fill:none;stroke:#f3cd6e;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}.jcf .d{fill:none;stroke:#24366f;stroke-width:1.8;stroke-linecap:round}.jcf text{font:600 15px Cormorant Garamond,Georgia,serif;fill:#f3cd6e}
.js h3{margin:0 0 10px;font:600 20px/1.28 var(--fb);color:#22305f;text-wrap:balance;text-align:center;overflow-wrap:anywhere}.js h3 span{color:#a0630f}
.jv{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%) rotate(-11deg);padding:7px 14px;border-radius:9px;font:700 17px/1 var(--fb);white-space:nowrap;background:#fff8e6;color:#256a38;box-shadow:0 0 0 2.5px currentColor,0 6px 12px #0006}.jv.v2{color:#8f5a0a}.jv.v3{color:#a32a35}.jc:has(.jv:only-child){min-height:34px}
.jm{display:flex;flex-wrap:wrap;gap:6px;margin:14px 0 12px;padding:5px;border-radius:15px;background:#e6d3a6}.jm button{flex:1 1 auto;min-height:46px;padding:0 12px;border:0;border-radius:11px;background:none;color:#3a2606;font:600 15px/1 var(--fb);cursor:pointer}.jm button[aria-pressed=true]{background:#22305f;color:#fff3d0}.jn{display:block;font:600 14px/1.3 var(--fb);color:#5b4016;margin-bottom:12px}.jn textarea{display:block;width:100%;box-sizing:border-box;margin-top:6px;padding:11px 13px;border:0;border-radius:12px;background:#fffdf6;box-shadow:inset 0 0 0 1.5px #b98a3a;color:#2c2740;font:500 16px/1.45 var(--fb);resize:vertical}.jl .jx .jw{padding:12px 14px;border-radius:12px;background:#f1dfb4;white-space:pre-line}
.je{margin-top:12px;padding:20px 18px 10px;border-radius:14px;background:#22305f}.jl .je p{color:#fbeecb}.ja{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:10px;margin-top:24px}.ja .mini{min-height:44px;padding:0 14px;color:#5b4016;background:none}
.jl button:focus-visible,.ji:focus-visible,.jar:focus-visible{outline:3px solid #c98a22;outline-offset:3px}
@media(min-width:620px){.jl .jb{padding:44px 52px 40px}}
#wrld .wp:has(.jl){width:min(600px,calc(100vw - 28px));background:#1b2a5c;box-shadow:inset 0 0 0 1.5px #d8ae5c,var(--slab);padding:16px 20px 22px}#wrld .wp:has(.jl) .wx{color:#fbeecb}#wrld .jbk{min-height:44px;padding:0 6px;border:0;background:none;color:#fbeecb;font:600 16px/1 var(--fb);cursor:pointer;margin-bottom:8px}#wrld .wp .jl{filter:none}#wrld .wp .jl h2{margin:4px 0 14px;font-size:34px}#wrld .wp .js h3{margin:0 0 10px;font:600 20px/1.28 var(--fb);color:#22305f}#wrld .wp .jl li{display:block;border:0;min-height:0;font:500 17px/1.58 var(--fb)}#wrld .wp .jl .jb{padding:30px 18px}#wrld .wp .jl .jd,#wrld .wp .jl .jt{margin:0 0 6px}#wrld .wp .jl :is(.jp,.jx) p{margin:0 0 10px;font-size:17px;line-height:1.58;color:#2f2a3d}#wrld .wp .jl .je p{margin:0 0 10px;font-size:17px;line-height:1.58;color:#fbeecb}
@media(max-width:700px){#wrld .wp:has(.jl){max-height:82%}}@media(prefers-reduced-motion:reduce){.jar,.jar i,.jl.nu .jb,.jl.nu .rod:last-child{animation:none}}`,
i18n:{ru:{jr_t:'Баночка гаданий',jr_s:'Расклады лежат свитками. Открывай и перечитывай когда захочешь, а в конце года отметь, что сбылось.',jr_e:'Пока пусто. Вставь сюда расклад, и он ляжет в банку свитком. Перечитать можно в любой день.',jr_add:'Положить расклад',jr_open:'Развернуть последний свиток',jr_no:'Расклад без названия',
  jr_ft:'Название',jr_ftp:'Расклад на 2027',jr_fb:'Текст расклада',jr_fbp:'1. Вопрос — Карта\nЧто она сказала…',jr_fh:'Вставляй целиком. Если пункты пронумерованы, планер сам найдёт карты и нарисует их.',jr_in:'Расклад в баночке',jr_gone:'Расклад убран',jr_del:'Расклад и твои отметки исчезнут из баночки. Сразу после удаления можно нажать «Вернуть».',
  jr_mk:'Отметить, что сбылось',jr_mk2:'Изменить отметки',jr_ok:'Готово',jr_v1:'Сбылось',jr_v2:'Частично',jr_v3:'Не сбылось',jr_n:'Как было на самом деле',jr_sum:'Сбылось: {a}. Частично: {b}. Не сбылось: {c}. Ещё впереди: {d}.',jr_got:'Сбылось {a} из {n}',jr_ripe:'Год заканчивается, пора сверить',jr_a:'Открыть баночку',jr_call:'Год заканчивается. Загляни в баночку гаданий: что сбылось?'},
 uz:{jr_t:'Fol bankasi',jr_s:'Follar oʻram boʻlib turadi. Xohlagan payt oching va qayta oʻqing, yil oxirida esa nima roʻyobga chiqqanini belgilang.',jr_e:'Hozircha boʻsh. Folni shu yerga qoʻying, u bankaga oʻram boʻlib tushadi. Istalgan kuni qayta oʻqish mumkin.',jr_add:'Fol qoʻshish',jr_open:'Oxirgi oʻramni ochish',jr_no:'Nomsiz fol',
  jr_ft:'Nomi',jr_ftp:'2027-yil uchun fol',jr_fb:'Fol matni',jr_fbp:'1. Savol — Karta\nU nima dedi…',jr_fh:'Matnni toʻliq qoʻying. Bandlar raqamlangan boʻlsa, planer ruscha karta nomlarini topib, ularni chizadi.',jr_in:'Fol bankada',jr_gone:'Fol olib tashlandi',jr_del:'Fol va belgilaringiz bankadan yoʻqoladi. Oʻchirgandan keyin darhol «Qaytarish»ni bosish mumkin.',
  jr_mk:'Roʻyobga chiqqanini belgilash',jr_mk2:'Belgilarni oʻzgartirish',jr_ok:'Tayyor',jr_v1:'Roʻyobga chiqdi',jr_v2:'Qisman',jr_v3:'Chiqmadi',jr_n:'Aslida qanday boʻldi',jr_sum:'Roʻyobga chiqdi: {a}. Qisman: {b}. Chiqmadi: {c}. Hali oldinda: {d}.',jr_got:'{n} tadan {a} tasi chiqdi',jr_ripe:'Yil tugayapti, solishtirish vaqti',jr_a:'Bankani ochish',jr_call:'Yil tugayapti. Fol bankasiga qarang: nima roʻyobga chiqdi?'}}});
})(self.M27);
