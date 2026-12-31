/* Мой 2027 · берег огромного солнца: обрыв на краю поля, где всегда закат. Пока подходишь, солнце растёт на полнеба; над обрывом висят качели.
   Своих данных нет. Место (SUNP) и насыпь под ним — в m/world.js, сам диск — в шейдере неба там же (uniform BS). */
(function(A){
const{sin,cos,PI,min,max,hypot,atan2,pow,sqrt,abs}=Math,TAU=PI*2,T=(k,o)=>A.t(k,o),KEY=['sntree','snswing'],ss=(a,b,x)=>{x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
/* туда же садится солнце в palette(): [-.92, 0, -.42] */
const q0=hypot(.92,.42),FX=-.92/q0,FZ=-.42/q0,RX=-FZ,RZ=FX,YAW=atan2(FX,-FZ),D0=95,AT=[FX*D0,FZ*D0],PIV=5.1,LEN=4.55,TR=[-2.9,.5];
const at=(r,f)=>[AT[0]+RX*r+FX*f,AT[1]+RZ*r+FZ*f];
/* ---- солнце ---- */
const GOLD=.480;let k_=0,sd=0,hi=0;
/* сила места 0…1: издали обычный день, у обрыва закат */
const near=P=>ss(46,13,hypot(P.x-AT[0],P.z-AT[1]));
/* время суток для неба: плавно уходит к закату короткой дорогой, сторону посреди пути не меняет */
function tod(t,P,off){const k=near(P)*(1-off);let d=((GOLD-t+.5)%1+1)%1-.5;if(k_>0&&k>0&&abs(d)>.4&&d*sd<0)d+=sd>0?1:-1;else sd=d;k_=k;return((t+d*ss(0,.8,k))%1+1)%1}
/* радиус диска: на узком экране меньше, чтобы солнце помещалось целиком */
const size=C=>k_>0?[.028+(min(.40,sin(Math.atan(C.h*C.as))*.98)-.028)*pow(k_,1.5),ss(0,.12,k_)]:[0,0];
/* ---- дерево и качели ---- */
function mesh(k){const kit=A.MOD.intro.kit,{mesh,surf,vert,rn,ad,nm,sb,cx,mc,ns}=kit,m=mesh(),
  tube=(P,r,nu,nv,c)=>surf(m,(u,v)=>{const o=P(v),t=nm(sb(P(min(1.01,v+.01)),o)),a=nm(cx(t,[.2,.1,1])),b=cx(t,a),R=r(v);return ad(ad(o,a,cos(u*TAU)*R),b,sin(u*TAU)*R)},nu,nv,c,(u,v)=>P(v),()=>0),
  bark=(u,v)=>mc([.20,.12,.09],[.44,.29,.20],ns(u*9,v*16,1)*.85+.1);
  if(k==='sntree'){const[x0,z0]=TR,B=[],br=(a,b,l,r0,r1)=>{tube(v=>[a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v+l*sin(v*PI),a[2]+(b[2]-a[2])*v],v=>r0+(r1-r0)*v,9,10,bark)};
    tube(v=>[x0-.35*sin(v*PI),v*5.6-.25,z0+.2*sin(v*4)],v=>.36*(1-v*.5)+.26*pow(1-v,5),12,16,bark);
    /* сук, на котором висят верёвки */br([x0-.26,4.2,z0],[1.9,PIV+.10,-.02],.18,.18,.085);br([x0-.2,4.4,z0],[x0-2.1,6.3,z0-.5],.1,.13,.04);br([x0-.12,4.9,z0],[x0+.9,7.2,z0+1.1],.1,.12,.04);br([x0-.1,5.0,z0],[x0-.5,7.3,z0-1.2],.1,.12,.04);
    for(const a of[[x0,7.2,z0,1.6],[x0-1.9,6.5,z0-.4,1.35],[x0+1.3,7.0,z0+.9,1.35],[x0+2.4,6.5,z0-.5,1.15],[x0-.6,7.6,z0-1.2,1.2],[1.0,6.2,-.1,1.05],[2.1,5.8,.1,.8],[x0-.3,6.5,z0+1.1,1.2],[x0+1.9,7.4,z0-.2,1.1]])B.push(a);
    const small=innerWidth<900,n=small?5200:13000,f=small?1.0:.68;
    for(let i=0;i<n;i++){const c=B[(i*7+(i/7|0))%B.length],r=c[3],d=nm([rn()-.5,(rn()-.42)*.9,rn()-.5]),q=.66+.40*rn(),p=[c[0]+d[0]*r*q,c[1]+d[1]*r*q*.72,c[2]+d[2]*r*q],N=nm(ad(d,[0,.35,0])),s=nm(cx(ad(d,[rn()-.5,rn()-.5,rn()-.5],1.6),[.1,1,.3])),t=nm(ad(cx(s,d),d,.35)),z=(.05+rn()*.055)*f,l=.40+.30*max(0,min(1,(p[1]-5)/3))+.30*ns(p[0]*1.4,p[1]*1.4,p[2]*1.4)+(q-.86)*.8,b=m.n,C=[l,l,l],w=.04+.04*rn();
      vert(m,ad(p,t,-z*1.5),N,C,w);vert(m,ad(p,s,z),N,C,w);vert(m,ad(p,t,z*1.7),N,C.map(v=>v*1.12),w);vert(m,ad(p,s,-z),N,C,w);m.i.push(b,b+1,b+2,b,b+2,b+3)}}
  /* качели: начало координат там, где верёвки держатся за сук */
  if(k==='snswing'){const rope=(u,v)=>mc([.55,.40,.22],[.93,.76,.48],.5+.5*sin(v*150+u*TAU));
    for(const s of[-1,1]){tube(v=>[s*(.40+.02*v),.10-v*(LEN+.12),0],()=>.022,7,40,rope);tube(v=>{const a=v*TAU;return[s*.40+.03*sin(a*.5),.06+.11*cos(a),.11*sin(a)]},()=>.030,6,14,rope);tube(v=>[s*.42,-LEN-.02-.09*v,0],v=>.040-.01*v,7,3,rope)}
    const y=-LEN,box=(c,h,col)=>{for(let a=0;a<3;a++)for(const e of[-1,1]){const n=[0,0,0];n[a]=e;const b=m.n;for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const p=[0,0,0];p[a]=e*h[a];p[(a+1)%3]=i*h[(a+1)%3];p[(a+2)%3]=j*h[(a+2)%3];vert(m,ad(c,p),n,col,0)}m.i.push(b,b+1,b+2,b,b+2,b+3)}};
    for(const z of[-.125,0,.125])box([0,y,z],[.52,.022,.056],z?[.66,.42,.24]:[.74,.49,.29]);for(const s of[-1,1])box([s*.34,y-.036,0],[.03,.016,.17],[.42,.26,.15])}
  return m}
let on=false,am=.05,ph=0,lt=0,ang=0,said=0,SW=null;
A.reg('sun',{AT,KEY,mesh,tod,size,near,at,YAW,wall:[[...at(TR[0],-TR[1]),.62]],get on(){return on},get k(){return k_},
  /* sit — место, где сейчас сидят: пока это наши качели, двигаем его вместе с доской */
  lab:g=>{const p=at(TR[0],0);return[p[0],g(...AT)+1.9,p[1]]},
  /* fp — вид из глаз: верёвки чуть впереди, чтобы кулаки лежали на них */
  draw(D,sit,fp,fist){const d=min(.06,max(0,D.t-lt));lt=D.t;on=!!sit&&sit===SW;am+=((on?.27:.045)-am)*(1-Math.exp(-d*(on?.45:.8)));ph+=d*1.47;ang=am*sin(ph);
    const y=D.gnd(...AT),s=sin(ang),c=cos(ang);if(on){const p=at(0,LEN*s);sit[0]=p[0];sit[1]=p[1];sit[4]=PIV-LEN*c+.03}
    if(k_>.85&&!said){said=1;const u=A.MOD.world.w&&A.MOD.world.w.ui;if(u&&!u.pn&&!on)u.tell(T('sn_in'),7000)}
    if(!D.seen(AT[0],y+4,AT[1],8))return;D.need('sntree');D.need('snswing');D.B(.03);
    D.O(AT[0],y,AT[1],1,[[RX,0,RZ],[0,1,0],[-FX,0,-FZ]],[1.45,.70,.62]);D.draw('sntree',...AT);
    const w=on?fp*.82:0,n=on&&fp>.5&&fist&&fist[2]>.1?max(.2,min(1.3,abs(fist[0])/fist[2]*.82/.41)):on?.62:1;/* со стороны верёвки ближе друг к другу: принц до них достаёт */D.O(AT[0]+FX*w,y+PIV,AT[1]+FZ*w,1,[[RX*n,0,RZ*n],[-s*FX,c,-s*FZ],[-c*FX,-s,-c*FZ]]);D.draw('snswing',...AT)},
  /* золотая пыль над обрывом; издали место видно по тёплому свету */
  pts(add,a,D){const y=D.gnd(...AT),e=1-ss(.1,.6,k_);if(e>0&&D.seen(AT[0],y+4,AT[1],12))add(a,[AT[0]+FX*4,y+4,AT[1]+FZ*4],-13,0,[1,.52,.20,.34*e]);
    if(k_<.3)return;for(let i=0;i<30;i++){const k=(D.t*.045+i*.137)%1,r=((i*.618)%1-.5)*17,f=((i*.381)%1-.35)*13,p=at(r+sin(D.t*.4+i)*.7,f+cos(D.t*.3+i*2)*.6);add(a,[p[0],y+.3+k*5,p[1]],.028+.014*(i%3),0,[1,.74,.34,.75*sin(k*PI)*k_])}},
  go(){const w=A.MOD.world.w;SW=[...at(0,0),YAW,.10,.55];w.eng.sit(SW);w.eng.say('joy');w.ui.tell(T('sn_go'),4500)},shut(){on=false;k_=0;said=0;SW=null},
  i18n:{ru:{sn_l:'Берег огромного солнца',sn_a:'Встать на качели',sn_in:'Здесь всегда закат, а солнце на полнеба. Качели свободны.',sn_go:'Качайся сколько хочешь. Сойти можно любым шагом.'},
    uz:{sn_l:'Ulkan quyosh qirgʻogʻi',sn_a:'Argʻimchoqqa chiqish',sn_in:'Bu yerda doim shom, quyosh esa osmonning yarmicha. Argʻimchoq boʻsh.',sn_go:'Xohlagancha uching. Istagan tomonga qadam qoʻysangiz, tushasiz.'}}});
})(self.M27);
