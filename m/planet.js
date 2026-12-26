/* Мой 2027 · «Планета принца»: живая карточка на Главной.
   Отметил спорт — принц тренируется, пробежку — обегает планету, воду — пьёт, книгу — читает, деньги — кладёт звезду в банку.
   После любого дела он идёт к розе и поливает её. Роза раскрывается по числу сделанного сегодня и никогда не вянет.
   Своих данных у игры нет: всё считается из задач, привычек, шагов и фокуса дня.
   Принц всегда стоит наверху, под ним крутится планета (W — её угол). Один rAF, поза = углы суставов. */
(A=>{
const{esc,t}=A,S=()=>A.S,{sin,cos,PI,abs,max,min,round}=Math,RD=PI/180,R=150,CX=180,CY=332;
const rm=matchMedia('(prefers-reduced-motion: reduce)');
const n1=x=>round(x*10)/10;
/* ---- рисунок ---- */
const at=(a,g,k)=>`<g transform="rotate(${a}) translate(0 ${-R})${k?` scale(${k})`:''}">${g}</g>`;
const limb=(id,x,y,L,w,c1,c2,end)=>`<g id="pp${id}A"><path d="M0 0V${L}" stroke="${c1}" stroke-width="${w}" stroke-linecap="round"/><g id="pp${id}B"><path d="M0 0V${L-1}" stroke="${c2}" stroke-width="${w-1}" stroke-linecap="round"/>${end}</g></g>`;
const shoe=`<path d="M-3.4 10.6C-3.4 8.6 2 8.6 3.4 10.2 6 10.8 7.4 12 7 13.6H-3.4Z" fill="#7a4a2c"/>`,hand=`<circle cy="11.6" r="3.3" fill="#f6d3b3"/>`;
const bell=`<g class="ppP" data-p="bell"><path d="M-7 13H7" stroke="#d9d3c4" stroke-width="2.4"/><rect x="-10" y="8.6" width="4.4" height="8.8" rx="1.6" fill="#a8324a"/><rect x="5.6" y="8.6" width="4.4" height="8.8" rx="1.6" fill="#a8324a"/></g>`;
const can=`<g class="ppP" data-p="can" id="ppCan"><path d="M2 2 15-7" stroke="#b8862e" stroke-width="3" stroke-linecap="round"/><path d="M12.6-9.6 17.6-3.4" stroke="#e3b45a" stroke-width="3.4" stroke-linecap="round"/><path d="M-11-8H3L4 6H-12Z" fill="#e3b45a"/><path d="M-11-8H-6L-6.6 6H-12Z" fill="#f6d68e"/><path d="M-10-8C-9-16 1-16 2-8" stroke="#b8862e" stroke-width="2" fill="none"/></g>`;
const cup=`<g class="ppP" data-p="cup" transform="translate(1 13)"><path d="M-4-5H4L3 5H-3Z" fill="#dff1fb" stroke="#8dbbd6" stroke-width="1"/><path d="M-3.6-1H3.6L3 5H-3Z" fill="#6db7e0"/></g>`;
const star=(r,c)=>{let d='';for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,q=i%2?r*.46:r;d+=(i?'L':'M')+n1(cos(a)*q)+' '+n1(sin(a)*q)}return `<path d="${d}Z" fill="${c}" stroke="${c}" stroke-width="${n1(r*.22)}" stroke-linejoin="round"/>`};
const prince=`<ellipse id="ppSh" cy="1" rx="17" ry="3" fill="#2b2147" opacity=".28"/><g id="ppM"><g id="ppBody">
${limb('L',0,0,13,6.4,'#3f7a4e','#3f7a4e',shoe)}
<g id="ppTop"><g id="ppTail"><path d="M-2-24C-12-30-20-22-32-29-34-26-34-23-32-20-21-15-12-21-2-17Z" fill="#d99a2c"/><path d="M-2-23C-12-27-20-20-31-26" stroke="#fbe09a" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>
${limb('F',0,0,11.5,6.2,'#356b46','#356b46',hand+bell)}
<path d="M-7-24H7C10-14 12-4 13.5 6 6 9.4-6 9.4-13.5 6-12-4-10-14-7-24Z" fill="#4f9a5e"/><path d="M2-24H7C10-14 12-4 13.5 6 9.4 8 5 8.6 1 8.5 6-2 6-14 2-24Z" fill="#397a4c"/><path d="M-7-19C-9-11-10-4-10.6 3" stroke="#8cc98f" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/><path d="M-10.6-5.4C-4-3 4-3 10.8-5.4L11.4-2C4 .6-4 .6-11.2-2Z" fill="#e3b45a"/>
<g id="ppBook" class="ppP" data-p="book"><path d="M2-12 12-16 22-12 22-1 12-5 2-1Z" fill="#a8324a"/><path d="M3.4-13.4 12-17 20.6-13.4V-3L12-6.6 3.4-3Z" fill="#fff6e0"/><path d="M12-17V-6.6M5.6-10 10-11.8M5.6-7.4 10-9.2M14-11.8 18.4-10M14-9.2 18.4-7.4" stroke="#c9a978" stroke-width=".9"/></g>
${limb('N',0,0,11.5,6.2,'#4a9159','#4a9159',hand+bell+can+cup+`<g class="ppP" data-p="star" transform="translate(0 17)">${star(7,'#f6c453')}</g>`)}
<g id="ppHead"><path d="M-9-14C-20-20-19-36-8-41-2-46 10-45 14-38 20-32 18-20 11-14Z" fill="#c98a24"/><ellipse cx="1.6" cy="-24" rx="12.6" ry="12" fill="#f9dcc0"/><path d="M7-34C15-31 16-19 8-13 12-14 14.4-18 14.3-24 14.2-29 11-33 7-34Z" fill="#eebf9c"/><path d="M-9-22C-13-21-12-15-8.4-16.6Z" fill="#f3cba8"/>
<g id="ppEyes"><ellipse cx="0" cy="-23" rx="1.7" ry="2.5" fill="#33241c"/><ellipse cx="8.4" cy="-23" rx="1.7" ry="2.5" fill="#33241c"/><circle cx=".6" cy="-24" r=".6" fill="#fff"/><circle cx="9" cy="-24" r=".6" fill="#fff"/></g><path d="M1.6-17.4C3-15.6 5.8-15.6 7.2-17.4" stroke="#9c5038" stroke-width="1.5" fill="none" stroke-linecap="round"/><ellipse cx="-3" cy="-18.6" rx="2.4" ry="1.5" fill="#ee9a8c" opacity=".7"/><ellipse cx="11" cy="-18.8" rx="1.9" ry="1.4" fill="#ee9a8c" opacity=".7"/>
<path d="M-12-22C-18-30-14-40-7-42-8-46-3-47-1-44 1-49 6-48 7-44 11-47 15-44 13-40 19-39 19-33 15.6-29 14-33 10-34 7-32 5-36 0-35-1-31-5-34-9-29-9-25Z" fill="#f2bf45"/><path d="M-11-32C-10-37-6-40-2-40M3-41C7-42 10-40 12-37" stroke="#fff0b8" stroke-width="1.8" fill="none" stroke-linecap="round"/>
<path class="ppP" data-p="bell run" d="M-12.4-29C-5-34 8-35.6 15.6-31L15.4-27.6C8-32-5-30.6-12.4-25.4Z" fill="#a8324a"/></g>
<path d="M-9-17C-4-12.6 5-12.6 10-17 13-22 8-24 5-22.6 0-20.6-4-20.6-7-22.6-11-23-12-20-9-17Z" fill="#efb43f"/><path d="M-8-18.6C-3-15 4-15 9-18.6" stroke="#c98a22" stroke-width="1.2" fill="none" stroke-linecap="round"/>
</g>${limb('K',0,0,13,6.4,'#4f9160','#4f9160',shoe)}</g></g>`;
const petal='M0 1C-7-1-10-9-6-14-3-17 3-17 6-14 10-9 7-1 0 1Z';
const rose=`<ellipse cy="1" rx="15" ry="4" fill="#6b4630"/><ellipse cy="0" rx="13" ry="2.8" fill="#8a5d3c"/><circle id="ppGl" cy="-42" r="30" fill="url(#ppRg)" opacity="0"/><g id="ppRs"><path d="M0 0C-3-12 2-22 0-36" stroke="#3f7d45" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M-1-10C-10-10-14-17-14-21-6-21-1-17-1-10Z" fill="#5fa35e"/><path d="M0-17C8-17 13-23 13-28 5-27 0-23 0-17Z" fill="#4a8d4f"/><path d="M-12-20-2-11M11-27 1-18" stroke="#2f6b3b" stroke-width=".9"/>
<g id="ppFl" transform="translate(0 -40)"><g id="ppO">${[-104,-52,0,52,104].map((a,i)=>`<path d="${petal}" transform="rotate(${a})" fill="${i%2?'#b8283f':'#c93549'}"/>`).join('')}</g><g id="ppI">${[-70,0,70].map((a,i)=>`<path d="${petal}" transform="rotate(${a}) scale(.72)" fill="${i%2?'#e2596a':'#d63f55'}"/>`).join('')}</g><path d="M-6 3C-9-4-6-12 0-13 6-12 9-4 6 3 2 6-2 6-6 3Z" fill="#d8405a"/><path d="M-3.6 0C-5-6 2-9 4-4 5 0-1 2-1-2" stroke="#8f1c33" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M-6 3-9.4 6.6-3.4 5.6 0 9.6 3.4 5.6 9.4 6.6 6 3C2 6-2 6-6 3Z" fill="#4a8d4f"/></g></g>`;
const fox=`<ellipse cy="1" rx="17" ry="3" fill="#2b2147" opacity=".25"/><g id="ppFt"><path d="M-8-2C-26 2-33-9-26-20-22-12-14-8-5-8Z" fill="#d9702f"/><path d="M-26-20C-30-15-30-9-26-6-26-11-25-15-22-17Z" fill="#fff1dc"/></g><path d="M-12 0C-15-13-11-26 0-31 11-26 14-13 11 0Z" fill="#e58440"/><path d="M4-26C9-18 9-8 6 0H11C14-13 11-26 4-30Z" fill="#fff1dc"/><path d="M-8-22C-10-14-10-7-9-2" stroke="#f6ad72" stroke-width="2" fill="none" stroke-linecap="round"/><g id="ppFh" transform="translate(2 -35)"><path d="M-9-6-10-19-1-11Z" fill="#d9702f"/><path d="M1-10 6-21 9-9Z" fill="#e58440"/><path d="M2.6-11 6-17 7.4-10Z" fill="#5e3324"/><path d="M-10 1C-11-7-6-12 2-12 9-11 13-6 20-2 14 2 8 5 1 5-6 6-9 5-10 1Z" fill="#e58440"/><path d="M6 1C12 0 16-1 20-2 14 2 9 5 3 5Z" fill="#fff1dc"/><circle cx="19.6" cy="-2.4" r="1.8" fill="#33241c"/><path d="M6-5.6Q8.6-8 11-5.6" stroke="#33241c" stroke-width="1.4" fill="none" stroke-linecap="round"/></g>`;
const mat=`<path d="M-33 1C-20-3 20-3 33 1L31 5C18 1.6-18 1.6-31 5Z" fill="#a8324a"/><path d="M-31 2.4C-18-1 18-1 31 2.4" stroke="#e48aa0" stroke-width="1.2" fill="none"/>`;
const stump=`<path d="M-11-13H11L14 2H-14Z" fill="#8a5d3c"/><path d="M2-13H11L14 2H5Z" fill="#6b4630"/><ellipse cy="-13" rx="11" ry="3.4" fill="#d9b382"/><ellipse cy="-13" rx="6" ry="1.7" fill="none" stroke="#a87b4f" stroke-width="1"/>`;
const lamp=`<path d="M0 0V-46C0-54 10-54 10-47" stroke="#6b5a48" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="10" cy="-38" r="17" fill="url(#ppLg)"/><path d="M5-46H15L17-32H3Z" fill="#f6c453"/><path d="M5-46H9L7.6-32H3Z" fill="#fff0b8"/><path d="M4-47H16M3-31H17" stroke="#6b5a48" stroke-width="2.2" stroke-linecap="round"/>`;
const well=`<path d="M-13-1V-17H13V-1C8 3-8 3-13-1Z" fill="#a89bb0"/><path d="M3-17H13V-1C10 1 6 2 3 2Z" fill="#83769a"/><path d="M-13-9H13M-5-17V-9M5-9V1" stroke="#6b5f84" stroke-width="1"/><ellipse cy="-17" rx="13" ry="3.8" fill="#6db7e0"/><path d="M-12-17V-37M12-17V-37" stroke="#7a4a2c" stroke-width="2.6"/><path d="M-18-35 0-48 18-35Z" fill="#a8324a"/><path d="M0-48 18-35H6Z" fill="#7f2439"/>`;
const jar=`<path d="M-11 0C-14-4-14-20-9-24H9C14-20 14-4 11 0Z" fill="#dff1fb" fill-opacity=".5" stroke="#f4fbff" stroke-width="1.6"/><g transform="translate(-4 -5)">${star(4.6,'#f6c453')}</g><g transform="translate(5 -6) rotate(20)">${star(4.6,'#e3a53a')}</g><g transform="translate(-1 -13) rotate(-14)">${star(4.6,'#f9d57c')}</g><path d="M-10-25H10" stroke="#a87b4f" stroke-width="3.6" stroke-linecap="round"/>`;
const tuft=c=>`<path d="M-5 1C-5-4-7-7-8-9M-1 1C-1-5-1-8-1-12M3 1C3-4 5-7 7-9" stroke="${c}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,bud=c=>`<path d="M0 1V-9" stroke="#3f7d45" stroke-width="1.6"/><g transform="translate(0 -11)">${[0,72,144,216,288].map(a=>`<ellipse cy="-3" rx="2.1" ry="3" transform="rotate(${a})" fill="${c}"/>`).join('')}<circle r="1.8" fill="#f6c453"/></g>`;
let ground='';[[-20,0],[-37,1],[-73,0],[-88,2],[-128,0],[-145,1],[-163,2],[31,2],[41,1],[78,0],[92,1],[134,0],[150,2],[166,1]].forEach(([a,k])=>ground+=at(a,k?bud(k>1?'#f3b6c6':'#fff1dc'):tuft('#6fae6a')));
let blobs='';[[20,90,26],[80,118,16],[130,70,30],[190,112,20],[240,84,26],[300,116,18],[340,60,20],[60,40,24]].forEach(([a,d,r])=>{const x=n1(cos(a*RD)*d),y=n1(sin(a*RD)*d);blobs+=`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${n1(r*.72)}" transform="rotate(${a} ${x} ${y})" fill="#3f8358" opacity=".35"/>`});
let stars='';for(let i=0;i<46;i++){const x=n1((i*173.7)%1300-470),y=n1((i*61.3)%150+64);stars+=i%6?`<circle cx="${x}" cy="${y}" r="${n1(.7+i%4*.35)}"/>`:`<path d="M${x} ${y-5}q.7 4.3 5 5-4.3.7-5 5-.7-4.3-5-5 4.3-.7 5-5z"/>`}
const SKY=[['#141c40','#4a3f7a',1],['#f7c9a8','#fbe9d2',0],['#9fcbe6','#f6ead2',0],['#5a4a86','#f0a58e',.6]];
const cloud=(x,y,k)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M-34 8C-42 8-42-3-32-3-30-14-14-16-9-8-3-17 14-15 15-5 26-9 36 0 30 8Z"/>`;
const svg=()=>{const h=new Date().getHours(),k=SKY[h<6||h>21?0:h<11?1:h<18?2:3];return `<svg class="ppS" viewBox="45 62 270 190" preserveAspectRatio="xMidYMax meet" aria-hidden="true" style="background:linear-gradient(${k[0]},${k[1]})"><defs><radialGradient id="ppG" cx=".42" cy=".12" r=".95"><stop offset="0" stop-color="#7cba78"/><stop offset=".45" stop-color="#4f9665"/><stop offset="1" stop-color="#24555a"/></radialGradient><radialGradient id="ppRg"><stop offset="0" stop-color="#ffe3a0" stop-opacity=".95"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient><radialGradient id="ppLg"><stop offset="0" stop-color="#ffe3a0" stop-opacity=".8"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs>
${k[2]?`<g fill="#ffe9b0" opacity="${k[2]}">${stars}</g><circle cx="272" cy="96" r="13" fill="#fbe7b0"/><circle cx="268" cy="93" r="2.6" fill="#e6cb87"/><circle cx="276" cy="100" r="1.9" fill="#e6cb87"/>`:`<circle cx="270" cy="98" r="14" fill="#fff3c9"/><circle cx="270" cy="98" r="21" fill="#fff3c9" opacity=".35"/><g fill="#fff" opacity=".7">${cloud(88,96,.75)+cloud(216,84,.45)+cloud(-140,80,1.2)+cloud(490,70,1.1)}</g>`}
<g transform="translate(${CX} ${CY})"><circle r="${R+5}" fill="#fff3c9" opacity=".22"/><g id="ppW"><circle r="${R}" fill="url(#ppG)"/>${blobs}${ground}${at(-55,mat)}${at(17,rose)}${at(-25,fox)}${at(55,stump)}${at(67,lamp)}${at(118,well,1.1)}${at(-104,jar,1.1)}${at(180,lamp)}</g><circle r="${R-1}" fill="none" stroke="#c9e6a8" stroke-width="2.4" opacity=".6"/></g>
<g transform="translate(${CX} ${CY-R+1})">${prince}</g><g id="ppFx"></g></svg>`};
/* ---- позы: углы суставов в градусах, + = назад (принц смотрит вправо) ---- */
const K=['lT','lS','kT','kS','fA','fB','nA','nB','hd','ln','up'];
const P=o=>Object.assign({lT:3,lS:0,kT:-3,kS:0,fA:14,fB:-12,nA:10,nB:-14,hd:0,ln:0,up:0},o);
const pose={
  idle:s=>P({hd:sin(s*1.1)*2.5,fA:14+sin(s*1.6)*2,nA:10-sin(s*1.6)*2}),
  walk:s=>{const a=sin(s*9),b=cos(s*9);return P({lT:-26*a,lS:max(0,b)*38,kT:26*a,kS:max(0,-b)*38,fA:24*a,fB:-18,nA:-24*a,nB:-18,ln:3,hd:a})},
  run:s=>{const a=sin(s*13),b=cos(s*13);return P({lT:-46*a-8,lS:max(0,b)*74+8,kT:46*a-8,kS:max(0,-b)*74+8,fA:46*a,fB:-84,nA:-46*a,nB:-84,ln:11,hd:-4,up:abs(b)*5})},
  jack:s=>{const q=(1-cos(s*7))/2;return P({lT:26*q,kT:-26*q,fA:18+132*q,fB:8*q,nA:-18-132*q,nB:-8*q,up:sin(q*PI)*9})},
  squat:s=>{const q=(1-cos(s*4.4))/2;return P({lT:-62*q,lS:104*q,kT:-66*q,kS:104*q,fA:-88*q,fB:-6,nA:-88*q,nB:-6,ln:12*q,hd:-8*q})},
  pour:s=>P({nA:-88,nB:-22,fA:18,ln:5,hd:9+sin(s*2)*2}),
  read:s=>P({lT:-82,lS:84,kT:-78,kS:78,fA:-40,fB:-62,nA:-34,nB:-66,hd:13+sin(s*1.3)*3}),
  drink:s=>P({nA:-62-10*sin(s*2),nB:-104,hd:-9}),
  coin:s=>s<.8?P({nA:-158,nB:-10,hd:-10}):P({nA:-58,nB:-16,ln:9,hd:9}),
  rest:s=>P({lT:-82,lS:84,kT:-78,kS:78,fA:-24,fB:-22,nA:-24,nB:-22,hd:sin(s)*2,up:7+sin(s*1.8)*3}),
  joy:s=>{const q=abs(sin(s*6));return P({fA:140+12*sin(s*12),nA:-140-12*sin(s*12),fB:0,nB:0,up:q*15,lT:10*q,kT:-10*q})},
  wave:s=>P({nA:-142,nB:-14+26*sin(s*9),hd:-4})};
const PROP={jack:'bell',squat:'bell',run:'run',pour:'can',read:'book',drink:'cup',coin:'star'};
/* ---- что делает принц: по словам в названии, потом по сфере ---- */
/* ^ в начале куска = с начала слова, $ в конце = до конца слова (\b кириллицу не понимает) */
const re=(...L)=>new RegExp(L.map(w=>(w[0]==='^'?"(?:^|[^а-яёa-zʻ'])":'')+w.replace(/^\^|\$$/g,'')+(w.slice(-1)==='$'?"(?![а-яёa-zʻ'])":'')).join('|'),'i');
const KIND=[['run',re('^бег','пробеж','^марафон','полумарафон','ходьб','прогул','^шаг','^yugur','piyoda','^sayr','^qadam')],['sport',re('^спорт','^трен(?!д)','заряд[ку]','^йог','^зал$','^в зал','фитнес','растяж','присед','отжим','^планк[аиу]$','пилатес','^танц','^плава','бассейн','^sport','^mashq','^mashg','^yoga','fitnes','^raqs','^suzish','^gym$','^workout')],['drink',re('^вод[аыу]$','^выпить','^пить$','^стакан','^suv$','^water$')],['rest',re('^сон$','^спать$','медит','^дыха','^отдых','^отдох','^лечь','^uyqu','^uxla','medit','^nafas','^dam ol')],['money',re('^деньг','расход','бюдж','^копил','накоп','^отложить','^сч[её]т','^долг(?!о)','кредит','^pul$','xarajat','byudjet','jamgʻ','^hisob','^qarz')],['read',re('^книг','^чита','прочит','страниц','^глав[уы]$','^англ','язык','^урок','^учи','^выучи','^курс','^kitob','^oʻqi','^ingliz','^dars','^kurs')]];
const kindOf=(title,c)=>{for(const[k,r]of KIND)if(r.test(title||''))return k;return{study:'read',money:'money'}[c]||''};
const ACT={run:[['spin','run',3.4]],sport:[['go',-55],['do','jack',2.7],['do','squat',2.8]],drink:[['go',104],['do','drink',2]],rest:[['go',55],['do','rest',3]],money:[['go',-116],['do','coin',1.7]],read:[['go',55],['do','read',3.2]]};
/* ---- состояние ---- */
let el=null,E={},W=0,cur=P({}),q=[],st=null,s0=0,last=0,raf=0,face=1,flip=1,open=0,busy='',vis=false,pip=null,idleAt=0,snap=null,fx=[],pop=0,io=null,capT='';
const done=()=>{const k=A.todayK(),s=S();let n=0,T=0;s.tasks.forEach(x=>{if(x.done&&(x.doneAt||x.date)===k)n++;else if(!x.done&&x.date===k)T++});A.dueHabits(k).forEach(h=>{h.log[k]?n++:T++});s.goals.forEach(g=>g.ms.forEach(m=>{if(m.done&&m.at===k)n++}));const d=s.days[k]||{};for(const f in d.fd||{})if(d.fd[f]&&d[f])n++;return[n,n+T?min(5,n+T):3]};
const lvl=()=>{const[a,b]=done();return min(1,a/b)};
/* снимок отметок: сравниваем с прошлым, поэтому игра видит отметку с любого экрана, а отмену и новые записи не путает с делом */
function shot(){const m=new Map(),s=S(),k=A.todayK();
  s.tasks.forEach(x=>m.set('t'+x.id,[x.done?1:0,x.title,x.cat]));
  s.habits.forEach(h=>{let n=0;for(const d in h.log)if(h.log[d])n++;m.set('h'+h.id,[n,h.title,h.cat])});
  s.goals.forEach(g=>{m.set('g'+g.id,[A.goalDone(g)?1:0,'','goal']);g.ms.forEach(x=>m.set('m'+x.id,[x.done?1:0,x.title,g.cat]))});
  const d=s.days[k]||{};for(const f in d)if(typeof d[f]==='string'&&f!=='win')m.set('f'+k+f,[(d.fd||{})[f]?1:0,d[f],'']);return m}
function watch(){const m=shot(),old=snap;snap=m;if(!old)return;const ev=[];let big=0;
  m.forEach((v,k)=>{const o=old.get(k);if(o&&v[0]>o[0]){if(k[0]==='g')big=1;else ev.push(v)}});
  if(!ev.length&&!big)return;
  if(ev.length>3){play('',big);return} /* пришло пачкой из аккаунта */
  ev.forEach((v,i)=>play(kindOf(v[1],v[2]),big&&i===ev.length-1))}
function play(kind,big){
  if(rm.matches||!el){paintStill();return}
  /* несколько отметок подряд: полив остаётся один, в конце */
  if(busy){const i=q.findIndex(x=>x[0]==='rose');if(i>=0)q.splice(i)}else q=[]; /* прогулка от нечего делать отменяется */
  if(kind&&!q.some(x=>x[3]===kind))q.push(...ACT[kind].map((x,i)=>[x[0],x[1],x[2],kind]));
  q.push(['rose'],['go',0],['do','pour',2.1],['grow']);if(big)q.push(['do','joy',2.6]);q.push(['end']);
  if(!busy){busy=kind||'rose';st=null}
  if(!vis)pipOn();wake()}
/* ---- маленькое окошко, если карточка не на экране ---- */
function pipOn(){if(pip||!$1('#sheet').hidden)return;pip=document.createElement('div');pip.className='ppip';pip.setAttribute('aria-hidden','true');pip.appendChild(el);document.body.appendChild(pip)}
function pipOff(now){if(!pip)return;const p=pip,fin=()=>{home();p.remove()};pip=null;if(now)fin();else{p.classList.add('out');setTimeout(fin,320)}}
const $1=s=>document.querySelector(s);
function home(){const s=$1('#ppl');if(s&&el&&!pip&&el.parentNode!==s)s.prepend(el)}
/* ---- кадр ---- */
const setT=(id,v)=>E[id]&&E[id].setAttribute('transform',v);
function apply(p){
  const L1=13*cos(p.lT*RD)+13*cos((p.lT+p.lS)*RD),L2=13*cos(p.kT*RD)+13*cos((p.kT+p.kS)*RD),hip=max(L1,L2)+1+p.up;
  setT('ppM',`scale(${n1(flip*100)/100||.1} 1)`);setT('ppBody',`translate(0 ${n1(-hip)})`);
  const J=(id,x,y,L,a,b)=>{setT('pp'+id+'A',`translate(${x} ${y}) rotate(${n1(a)})`);setT('pp'+id+'B',`translate(0 ${L}) rotate(${n1(b)})`)};
  J('L',-4,0,13,p.lT,p.lS);J('K',4,0,13,p.kT,p.kS);J('F',-7,-20,11.5,p.fA,p.fB);J('N',7,-20,11.5,p.nA,p.nB);
  setT('ppTop',`rotate(${n1(p.ln)})`);setT('ppHead',`translate(0 -7) rotate(${n1(p.hd)} 0 -16)`);
  setT('ppCan',`translate(0 14) rotate(${n1(-(p.ln+p.nA+p.nB)+(st&&st[1]==='pour'?28:0))})`);
  E.ppSh.setAttribute('rx',n1(max(9,17-p.up*.4)))}
function props(n){if(E.pr===n)return;E.pr=n;el.querySelectorAll('.ppP').forEach(x=>{x.style.display=n&&x.dataset.p.split(' ').includes(n)?'':'none'})}
function bloom(o){setT('ppO',`scale(${n1((.2+.8*o)*100)/100} ${n1((.45+.55*o)*100)/100})`);setT('ppI',`scale(${n1((.35+.65*o)*100)/100} ${n1((.6+.4*o)*100)/100})`);const k=(.72+.46*o)*(1+.16*sin(min(1,pop)*PI));setT('ppFl',`translate(0 -40) scale(${n1(k*100)/100})`);E.ppGl.setAttribute('opacity',n1(max(o>=1?.55:0,sin(min(1,pop)*PI))))}
function spark(x,y,vx,vy,g,life,html){const n=document.createElementNS('http://www.w3.org/2000/svg','g');n.innerHTML=html;E.ppFx.appendChild(n);fx.push({n,x,y,vx,vy,g,life,t:0})}
const drop='<path d="M0-4C-3 0-2.4 3 0 3 2.4 3 3 0 0-4Z" fill="#7cc4ea"/>';
function next(now){st=q.shift()||null;s0=now;
  if(!st){props('');return}
  if(st[3])cap(st[3]);
  if(st[0]==='go'){st.from=W;let d=-st[1]-W;d=((d+180)%360+360)%360-180;st.d=d;st.T=max(.25,abs(d)/62);if(abs(d)>1)face=d<0?1:-1;if(st.slow)st.T*=1.7;props('')}
  else if(st[0]==='spin'){st.from=W;st.T=st[2];face=1;props('run')}
  else if(st[0]==='do'){st.T=st[2];face=1;props(PROP[st[1]]||'')}
  else if(st[0]==='rose'){cap('rose');st.T=0}
  else if(st[0]==='grow'){st.T=1;pop=.001;props('');for(let i=0;i<9;i++)spark(CX+46,CY-R-36,cos(i*.7)*42,sin(i*.7)*42-22,34,1.1,star(2.6+i%3,i%2?'#f6c453':'#fbe3a0'));cap(lvl()>=1?'full':'')}
  else{busy='';st.T=.9;idleAt=now+5}}
function frame(ms){raf=0;const now=ms/1000,dt=min(.05,max(.001,now-last));last=now;
  if(!st&&!busy&&now>idleAt){idleAt=now+9+(now*7%6);const a=[-20,30,-12,22][floor4(now)];const g=['go',a];g.slow=1;const b=['go',0];b.slow=1;q.push(g,['do','idle',1.6],b)}
  if(st&&now-s0>=st.T){if(st[0]==='go')W=st.from+st.d;else if(st[0]==='spin')W=st.from-360;W%=360;const end=st[0]==='end';st=null;if(end)pipOff();next(now)}else if(!st&&q.length)next(now);
  const s=now-s0;let name='idle';
  if(st){const k=min(1,s/st.T);if(st[0]==='go'){W=st.from+st.d*(k<.5?2*k*k:1-2*(1-k)*(1-k));if(abs(st.d)>1)name='walk'}
    else if(st[0]==='spin'){W=st.from-360*(k*k*(3-2*k));name='run'}
    else if(st[0]==='do'){name=st[1];if(name==='pour'&&s>.45&&(st.n=st.n||0)<(s-.45)*11){st.n++;spark(CX+42+(st.n%3)*2.4,CY-R-50,6,14,150,.42,drop)}
      if(name==='coin'&&s>.95&&!st.n){st.n=1;props('');spark(CX+22,CY-R-34,8,-10,190,.42,star(6,'#f6c453'))}}}
  if(!st||st[0]==='go'||st[0]==='end')if(!st&&!busy)face=1;
  const p=pose[name](name==='idle'?now:s),e=1-Math.exp(-dt*(name==='run'||name==='walk'?18:15));K.forEach(k=>cur[k]+=(p[k]-cur[k])*e);
  flip+=(face-flip)*(1-Math.exp(-dt*30));
  apply(cur);
  E.ppW.setAttribute('transform',`rotate(${Math.round(W*100)/100})`);
  open+=(lvlC-open)*(1-Math.exp(-dt*3));if(pop){pop+=dt/1.1;if(pop>=1)pop=0}bloom(open>.995?1:open);
  setT('ppRs',`rotate(${n1(sin(now*1.3)*2)})`);setT('ppFt',`rotate(${n1(sin(now*1.7)*5)} -6 -4)`);
  setT('ppTail',`rotate(${n1(sin(now*3)*5+(name==='run'?14:0))} -2 -20) scale(${n1((1+.06*sin(now*2.2))*100)/100} 1)`);
  E.ppEyes.setAttribute('transform',now%4.6<.13?'translate(0 -21) scale(1 .1)':name==='rest'?'translate(0 -21) scale(1 .12)':'');
  fx=fx.filter(f=>{f.t+=dt;if(f.t>=f.life){f.n.remove();return false}f.vy+=f.g*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.n.setAttribute('transform',`translate(${n1(f.x)} ${n1(f.y)})`);f.n.setAttribute('opacity',n1(min(1,(f.life-f.t)*4)));return true});
  wake()}
const floor4=x=>Math.floor(x*3)%4;
let lvlC=0;
function wake(){if(raf||rm.matches||document.hidden||!el||!(vis||pip))return;raf=requestAnimationFrame(m=>{if(m/1000-last>.3){const gap=m/1000-last;if(last){s0+=gap;idleAt+=gap}last=m/1000-.016}frame(m)})}
function paintStill(){if(!el)return;open=lvlC;W=0;props('can');apply(pose.pour(0));bloom(open);E.ppW.setAttribute('transform','rotate(0)');cap('')}
/* ---- подпись ---- */
function cap(k){const c=$1('#ppc');capT=k;if(!c)return;const[a,b]=done(),x=k?t('pp_'+k):a?(a>=b?t('pp_full'):t('pp_n',{a,b})):t('pp_0');if(c.textContent!==x)c.textContent=x}
function build(){const d=document.createElement('div');d.innerHTML=svg();el=d.firstChild;el.querySelectorAll('[id]').forEach(x=>E[x.id]=x);
  open=lvlC=lvl();idleAt=performance.now()/1000+4;props('');apply(cur);bloom(open);
  el.addEventListener('click',()=>{if(!busy&&!rm.matches){q=[['do','wave',1.5]];st=null;wake()}})}
function after(v){watch();
  if(!el)build();lvlC=lvl();
  const s=v==='today'&&$1('#ppl');
  if(io)io.disconnect();vis=false;
  if(s){home();io=new IntersectionObserver(L=>{vis=L[L.length-1].isIntersecting;if(vis){pipOff(true);wake()}},{threshold:.35});io.observe(s);const r=s.getBoundingClientRect();vis=!pip&&r.top<innerHeight*.7&&r.bottom>90}
  if(!busy)cap('');else cap(capT);
  if(rm.matches)paintStill();else wake()}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake()});
rm.addEventListener('change',()=>rm.matches?paintStill():wake());
A.reg('planet',{after,kindOf,
i18n:{ru:{pp_0:'Роза ещё в бутоне. Отметь любое дело, и принц её польёт',pp_n:'Роза раскрылась на {a} из {b}',pp_full:'Роза раскрылась полностью',pp_rose:'Принц поливает розу',pp_run:'Принц бежит вокруг планеты',pp_sport:'Принц тренируется',pp_drink:'Принц пьёт воду',pp_rest:'Принц отдыхает',pp_money:'Принц кладёт звезду в копилку',pp_read:'Принц читает'},
uz:{pp_0:'Atirgul hali gʻuncha. Bitta ishni belgila, shahzoda uni sugʻoradi',pp_n:'Atirgul ochildi: {a}/{b}',pp_full:'Atirgul toʻliq ochildi',pp_rose:'Shahzoda atirgulni sugʻoryapti',pp_run:'Shahzoda sayyora atrofida yuguryapti',pp_sport:'Shahzoda mashq qilyapti',pp_drink:'Shahzoda suv ichyapti',pp_rest:'Shahzoda dam olyapti',pp_money:'Shahzoda yulduzni jamgʻarmaga solyapti',pp_read:'Shahzoda kitob oʻqiyapti'}},
css:`.ppS{display:block;width:100%;height:100%;overflow:hidden}
.ppip{position:fixed;z-index:55;right:12px;bottom:calc(88px + env(safe-area-inset-bottom,0px));width:196px;height:150px;border-radius:20px;overflow:hidden;pointer-events:none;box-shadow:0 0 0 3px var(--card),0 0 0 4.5px var(--gold,var(--acc)),0 18px 34px -12px #0009;animation:ppIn .32s cubic-bezier(.2,.8,.3,1.1)}
.ppip.out{opacity:0;transform:translateY(14px);transition:opacity .3s,transform .3s}
@keyframes ppIn{from{opacity:0;transform:translateY(18px)}}`});
})(self.M27);
