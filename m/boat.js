/* Мой 2027 · бумажный кораблик на озере: пишешь то, что пора отпустить, кораблик уплывает к водопаду и тает.
   Текст нигде не сохраняется. S.year.bt — только сколько корабликов отпущено. */
(function(A){
const{sin,cos,PI,min,max,hypot,atan2}=Math,TAU=PI*2,T=(k,o)=>A.t(k,o),esc=A.esc,ss=(a,b,x)=>{x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const L=hypot(20,70),DX=-20/L,DZ=70/L,PX=20+DX*14,PZ=-70+DZ*14,q=.52,RX=DX*cos(q)-DZ*sin(q),RZ=DX*sin(q)+DZ*cos(q),AT=[PX+RX*14.4,PZ+RZ*14.4],DUR=17;
/* путь: от берега дугой через озеро к подножию водопада */
const A0=[PX+RX*10.5,PZ+RZ*10.5],A1=[PX+RX*3-RZ*5,PZ+RZ*3+RX*5],A2=[PX-DX*7.6,PZ-DZ*7.6],at=k=>[0,1].map(i=>(1-k)*(1-k)*A0[i]+2*k*(1-k)*A1[i]+k*k*A2[i]);
let t0=-1,said=0;const W=()=>A.MOD.world.w,n=()=>+(A.S.year||{}).bt||0;
function mesh(){const kit=A.MOD.intro.kit,m=kit.mesh(),P=[.84,.81,.75],tri=(a,b,c,col)=>{const u=kit.nm(kit.cx(kit.sb(b,a),kit.sb(c,a)));for(const s of[1,-1]){const o=m.n;for(const p of[a,b,c])kit.vert(m,p,u.map(v=>v*s),col||P,0);m.i.push(o,o+1,o+2)}},quad=(a,b,c,d,col)=>{tri(a,b,c,col);tri(a,c,d,col)};
  /* сложенный лист: дно, два борта с отворотом, поднятые нос и корма, треугольник-парус */
  const F=[0,.34,.78],B=[0,.34,-.78],K=[[0,-.04,.40],[0,-.04,-.40]],S=s=>[s*.30,.20,0],D=[.62,.61,.66];
  for(const s of[1,-1]){tri(F,S(s),K[0]);tri(S(s),K[1],K[0],D);tri(S(s),B,K[1]);const s2=[s*.335,.10,0];tri([0,.35,.79],[s*.32,.215,0],s2,[.90,.87,.81]);tri([0,.35,-.79],[s*.32,.215,0],s2,[.78,.76,.73])}
  for(const s of[1,-1])tri([s*.012,.60,0],[s*.05,.10,.42],[s*.05,.10,-.42],s>0?P:D);
  /* сердечко на парусе */for(const s of[1,-1]){const c=[.95,.30,.38],x=s*.052,h=.27;for(let i=0;i<14;i++){const p=j=>{const a=j/14*TAU,r=.0062;return[x*(1.02-.55*((h+(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))*r)-.1)/.5)+s*.006,h+(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))*r,16*Math.pow(sin(a),3)*r]};tri([x*.82+s*.006,h,0],p(i),p(i+1),c)}}
  return m}
const pos=t=>{if(t0<0)return null;const k=ss(0,1,min(1,(t-t0)/DUR));return[at(k),at(min(1,k+.02)),k]};
A.reg('boat',{AT,mesh,
  draw(D){const y=D.yw,p=pos(D.t),z=p?p[0]:A0,b=.035*sin(D.t*1.7)+.015*sin(D.t*2.9);if(p&&D.t-t0>DUR+.2){done();return}if(!D.seen(z[0],y+.4,z[1],1.4))return;
    const yaw=p?(p[2]>.96?atan2(at(1)[0]-at(.96)[0],at(1)[1]-at(.96)[1]):atan2(p[1][0]-z[0],p[1][1]-z[1])):atan2(PX-A0[0],PZ-A0[1])+1.35+.12*sin(D.t*.5),r=.06*sin(D.t*1.3),c=cos(yaw),e=sin(yaw),cr=cos(r),sr=sin(r),s=1.9*(p?1-ss(.93,1,p[2]):1);
    D.need('boat');D.B(.03+.30*(1-D.dl));D.O(z[0],y+.03+b,z[1],max(.01,s),[[c*cr,sr,-e*cr],[-c*sr,cr,e*sr],[e,0,c]]);D.draw('boat',z[0],z[1])},
  pts(add,a,D){const p=pos(D.t),y=D.yw,z=p?p[0]:A0,nt=1-D.dl;if(!D.seen(z[0],y+.4,z[1],3))return;add(a,[z[0],y+.5,z[1]],-1.1,0,[1,.86,.55,.10+.35*nt]);
    if(p){const v=[z[0]-p[1][0],z[1]-p[1][1]],l=hypot(...v)||1;for(let i=0;i<12;i++){const k=(D.t*.5+i/12)%1,s=i%2?1:-1;add(a,[z[0]+v[0]/l*k*2.4-v[1]/l*s*k*.7,y+.04,z[1]+v[1]/l*k*2.4+v[0]/l*s*k*.7],.07*(1-k)+.02,0,[.85,.95,1,.7*(1-k)])}}},
  get on(){return t0>=0},
  go(){const w=W(),e=w.eng;if(t0>=0)return;t0=e.tm;said=0;const m=at(.3);e.face_([m[0],e.world.yw+.3,m[1]]);e.say('drop');w.ui.tell(T('bt_off'),6000);A.commit(['year'],()=>{A.S.year.bt=n()+1})},
  body:()=>`<h2>${esc(T('bt_t'))}</h2><p>${esc(T('bt_p'))}</p><form data-w="boat" class="btf"><textarea name="t" rows="3" maxlength="600" autocomplete="off" aria-label="${esc(T('bt_ph'))}" placeholder="${esc(T('bt_ph'))}"></textarea><button class="wb go">${esc(T('bt_go'))}</button></form>${n()?`<p>${esc(T('bt_n',{n:n()}))}</p>`:''}`,
  shut(){t0=-1},
  css:`#wrld .wp form.btf{display:grid;gap:12px;margin:14px 0 10px}#wrld .wp .btf textarea{width:100%;box-sizing:border-box;padding:12px 14px;border:0;border-radius:12px;background:#fffaf0;box-shadow:inset 0 0 0 1.5px #b98a3a;color:#2c2740;font:500 16px/1.5 var(--fb);resize:none}#wrld .btf textarea:focus-visible{outline:3px solid #ffd982;outline-offset:2px}#wrld .btf .go{justify-self:start}`,
  i18n:{ru:{bt_l:'Бумажный кораблик',bt_a:'Отпустить кораблик',bt_t:'Бумажный кораблик',bt_p:'Напиши то, что тянет вниз. Кораблик унесёт это к водопаду. Слова нигде не сохранятся.',bt_ph:'Мне пора отпустить…',bt_go:'Пустить по воде',bt_n:'Уплыло корабликов: {n}.',bt_off:'Уплывает. Можно просто посмотреть вслед.',bt_end:'Всё, этого больше нет. Дыши.'},
    uz:{bt_l:'Qogʻoz qayiqcha',bt_a:'Qayiqchani suvga qoʻyish',bt_t:'Qogʻoz qayiqcha',bt_p:'Sizni qiynayotgan narsani yozing. Qayiqcha uni sharsharaga olib ketadi. Soʻzlar hech qayerda saqlanmaydi.',bt_ph:'Menga qoʻyib yuborish kerak…',bt_go:'Suvga qoʻyish',bt_n:'Suzib ketgan qayiqchalar: {n}.',bt_off:'Suzib ketyapti. Ortidan shunchaki qarab turing.',bt_end:'Boʻldi, endi u yoʻq. Nafas oling.'}}});
function done(){const w=W(),y=w.eng.world.yw;t0=-1;w.eng.puff([A2[0],y+.4,A2[1]],50,[.75,.9,1]);w.eng.say('joy');w.ui.tell(T('bt_end'),6000)}
})(self.M27);
