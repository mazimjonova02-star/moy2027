/* Мой 2027 · «Спроси матрицу»: чат внутри блока «Моя матрица».
   На сервер (functions/api/ask.js) уходят переписка этого чата и числа матрицы (день и месяц по ним можно угадать). Цели и дневник не уходят.
   Переписка живёт до перезагрузки страницы, никуда не сохраняется. */
(function(A){
const t=A.t,esc=A.esc,MAX=600;
let L=[],busy=false,err='',left=null,draft='',ready=null,ctl=null,asked=0;
const bub=(m,i)=>`<div class="akm ${m.role==='user'?'u':'a'}"${i===L.length-1&&m.role!=='user'?' id="akLast"':''}><span class="vh">${esc(m.role==='user'?t('ak_you'):t('ak_ai'))}</span>${m.text?esc(m.text):`<span class="akw">${esc(t('ak_wait'))}</span>`}</div>`;
function inner(){
  if(!localStorage.getItem('moy2027.sb'))return `<p>${esc(t('ak_login'))}</p><div class="acts"><button type="button" class="btn" data-act="akIn">${esc(t('ak_login_b'))}</button></div>`;
  if(ready===false)return `<p>${esc(t('ak_nokey'))}</p>`;
  return `${L.length?`<div class="akl" id="akL" role="log" aria-live="polite" aria-busy="${busy}">${L.map(bub).join('')}</div>`:`<div class="akq">${A.D().ak_qs.map((q,i)=>`<button type="button" class="chip" data-act="akQ" data-i="${i}">${esc(q)}</button>`).join('')}</div>`}
  ${err?`<p class="ake" role="alert">${esc(t('ak_e_'+err))}</p>`:''}
  <form class="akf"><textarea id="akT" rows="2" maxlength="${MAX}" placeholder="${esc(t('ak_ph'))}" aria-label="${esc(t('ak_ph'))}">${esc(draft)}</textarea>${busy?`<button type="button" class="btn ghost" data-act="akStop">${esc(t('ak_stop'))}</button>`:`<button type="submit" class="btn">${esc(t('ak_send'))}</button>`}</form>
  <p class="hint">${left!=null?esc(t('ak_left',{n:left}))+' ':''}${esc(t('ak_note'))}</p>${L.length&&!busy?`<button type="button" class="mini" data-act="akNew">${esc(t('ak_new'))}</button>`:''}`}
const html=()=>{check();return `<section class="card akc" id="akC"><h2>${esc(t('ak_t'))}</h2><div id="akB">${inner()}</div></section>`};
function paint(focus){const el=document.getElementById('akB');if(!el)return;const had=document.activeElement&&document.activeElement.id==='akT';el.innerHTML=inner();
  const l=document.getElementById('akL');if(l)l.scrollTop=l.scrollHeight;if(had||focus){const i=document.getElementById('akT');if(i)i.focus({preventScroll:true})}}
/* ключ на сервере уже есть? спрашиваем один раз за загрузку */
function check(){if(asked)return;asked=1;fetch('/api/ask',{cache:'no-store'}).then(r=>r.ok?r.json():{ready:false}).then(j=>{ready=!!j.ready;paint()}).catch(()=>{asked=0})}
function nums(){const b=A.S.year&&A.S.year.birth,x=self.MTX&&MTX.calc(b);if(!x)return null;const y=A.YEAR,o={};
  ['E','A','B','C','D','tl','tr','br','bl','money','love','mid','sky','earth','self','ml','fm','soc','spirit','planet'].forEach(k=>o[k]=x[k]);
  o.age1=x.age(y-x.by-1);o.age2=x.age(y-x.by);o.year=A.arcana(b).n;return{nums:o,ch:x.ch}}
async function ask(q){q=(q||'').trim().slice(0,MAX);if(!q||busy)return;const N=nums();if(!N)return;
  if(!navigator.onLine){err='off';draft=q;paint();return}
  busy=true;err='';draft='';L.push({role:'user',text:q});const send=L.filter(m=>m.text).slice(-7).map(m=>({role:m.role,text:m.text})),m={role:'assistant',text:''};L.push(m);paint();
  const back=c=>{err=c;if(!m.text){L.splice(L.indexOf(m)-1,2);draft=q}};
  ctl=new AbortController();
  try{
    const c=A.MOD.cloud||await new Promise((ok,no)=>{const z=A.need('cloud',()=>ok(A.MOD.cloud),no);if(z)ok(z)}),at=await c.token();
    if(!at)back('login');
    else{
      const r=await fetch('/api/ask',{method:'POST',signal:ctl.signal,cache:'no-store',headers:{'content-type':'application/json',authorization:'Bearer '+at},body:JSON.stringify({lang:A.LANG,nums:N.nums,ch:N.ch,msgs:send})});
      if(!r.ok||!/ndjson/.test(r.headers.get('content-type')||'')){const j=await r.json().catch(()=>({}));back(j.e||'busy')}
      else{const rd=r.body.getReader(),dc=new TextDecoder();let buf='',end=false;
        const line=s=>{if(!s.trim())return;const j=JSON.parse(s);
          if(j.t){m.text+=j.t;const el=document.getElementById('akLast');if(el){el.innerHTML=`<span class="vh">${esc(t('ak_ai'))}</span>`+esc(m.text);const l=document.getElementById('akL');if(l.scrollHeight-l.scrollTop-l.clientHeight<140)l.scrollTop=l.scrollHeight}}
          else if(j.e){end=true;back(j.e)}else if('d'in j){end=true;left=j.d}};
        for(;;){const{done,value}=await rd.read();if(done)break;buf+=dc.decode(value,{stream:true});const p=buf.split('\n');buf=p.pop();p.forEach(line)}
        if(buf)line(buf);if(!end)back('cut');else if(!m.text&&!err)back('busy')}}
  }catch(e){if(e&&e.name==='AbortError'){if(!m.text)back('')}else back(m.text?'cut':navigator.onLine?'busy':'off')}
  busy=false;ctl=null;paint()}
A.reg('ask',{html,
  act(a,b){switch(a){
    case 'akQ':ask(A.D().ak_qs[+b.dataset.i]);return true;
    case 'akStop':if(ctl)ctl.abort();return true;
    case 'akNew':L=[];err='';paint(true);return true;
    case 'akIn':{const x=document.getElementById('acB')||document.querySelector('[data-act=acct]');if(x)x.click();return true}}
    return false},
  input(el){if(el.id==='akT'){draft=el.value;return true}return false},
  submit(f,e){if(!f.classList.contains('akf'))return false;e.preventDefault();ask(f.querySelector('textarea').value);return true},
  css:`.akc{margin-top:16px}.akc p{text-wrap:pretty}.akq{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}.akq .chip{text-align:left;color:var(--ink);background:var(--chip);min-height:44px}.akl{max-height:min(60vh,520px);overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column;gap:12px;margin-bottom:14px}.akm{max-width:65ch;font-size:16px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere;color:var(--ink)}.akm.u{align-self:flex-end;max-width:85%;padding:10px 14px;border-radius:14px;background:color-mix(in srgb,var(--acc) 26%,transparent)}.akw{color:var(--mute)}.akf{display:flex;gap:10px;align-items:flex-end}.akf textarea{flex:1;min-width:0;resize:vertical}.akf .btn{min-height:48px;flex:none}.ake{font-weight:600}.akc .hint{margin:10px 0 0}.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}@media(max-width:480px){.akf{flex-direction:column;align-items:stretch}}`,
  i18n:{
  ru:{ak_t:'Спроси матрицу',ak_ph:'Твой вопрос о матрице',ak_send:'Спросить',ak_stop:'Остановить',ak_wait:'Думаю…',ak_you:'Ты:',ak_ai:'Ответ:',ak_new:'Начать заново',ak_left:'Сегодня осталось вопросов: {n}.',
    ak_note:'Отвечает ИИ Claude, он может ошибаться. Ему уходят твой вопрос и числа матрицы, посчитанные из даты рождения. Цели и дневник не уходят.',
    ak_login:'Чат работает после входа в аккаунт.',ak_login_b:'Войти',ak_nokey:'Чат почти готов: осталось подключить ключ Claude.',
    ak_qs:['Что мне говорит число денег?','Как число любви связано с моими отношениями?','На что опереться в 2027 году?','Какой маленький шаг сделать на этой неделе?'],
    ak_e_login:'Вход устарел. Войди в аккаунт ещё раз.',ak_e_mine:'На сегодня вопросы закончились. Завтра будут новые 30.',ak_e_all:'Сегодня чат уже ответил на все вопросы. Приходи завтра.',ak_e_nokey:'Ключ Claude не подключён или не подошёл.',ak_e_money:'На счёте Claude закончились деньги. Чат заработает, когда его пополнят.',ak_e_busy:'Не получилось ответить. Подожди минуту и спроси ещё раз.',ak_e_off:'Нет интернета. Вопрос остался в поле, отправь его, когда появится связь.',ak_e_cut:'Ответ оборвался. Спроси ещё раз.',ak_e_refuse:'На этот вопрос чат не отвечает. Попробуй спросить иначе.',ak_e_bad:'Вопрос не отправился. Обнови страницу и попробуй снова.'},
  uz:{ak_t:'Matritsadan soʻrang',ak_ph:'Matritsa haqida savolingiz',ak_send:'Soʻrash',ak_stop:'Toʻxtatish',ak_wait:'Oʻylayapman…',ak_you:'Siz:',ak_ai:'Javob:',ak_new:'Qaytadan boshlash',ak_left:'Bugun qolgan savollar: {n}.',
    ak_note:'Claude sunʼiy intellekti javob beradi, u xato qilishi mumkin. Unga savolingiz va tugʻilgan sanadan hisoblangan matritsa sonlari yuboriladi. Maqsadlar va kundalik yuborilmaydi.',
    ak_login:'Chat akkauntga kirgandan keyin ishlaydi.',ak_login_b:'Kirish',ak_nokey:'Chat deyarli tayyor: Claude kalitini ulash qoldi.',
    ak_qs:['Pul soni menga nima deydi?','Sevgi soni munosabatlarimga qanday bogʻliq?','2027-yilda nimaga tayanay?','Bu hafta qanday kichik qadam qoʻyay?'],
    ak_e_login:'Kirish muddati tugadi. Akkauntga qayta kiring.',ak_e_mine:'Bugungi savollar tugadi. Ertaga yangi 30 ta boʻladi.',ak_e_all:'Chat bugun barcha savollarga javob berdi. Ertaga keling.',ak_e_nokey:'Claude kaliti ulanmagan yoki mos kelmadi.',ak_e_money:'Claude hisobida pul tugadi. Toʻldirilgach, chat ishlaydi.',ak_e_busy:'Javob berib boʻlmadi. Bir daqiqa kutib, qayta soʻrang.',ak_e_off:'Internet yoʻq. Savol maydonda qoldi, aloqa paydo boʻlganda yuboring.',ak_e_cut:'Javob uzilib qoldi. Qayta soʻrang.',ak_e_refuse:'Chat bu savolga javob bermaydi. Boshqacha soʻrab koʻring.',ak_e_bad:'Savol yuborilmadi. Sahifani yangilab, qayta urinib koʻring.'}}});
})(self.M27);
