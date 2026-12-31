/* Мой 2027 · фон мира: своя тихая музыка и звуки природы. Ни одного аудиофайла, всё считает Web Audio поверх m/sound.js.
   Музыка сочиняется на ходу: днём светлее, ночью медленнее и ниже, иногда возвращается песенка принца из заставки.
   Природа слушает мир: ветер и листва за порывом, водопад громче вблизи и с той стороны, где он стоит, днём птицы, ночью сверчки и сова.
   В планере музыка остаётся, природа стихает. prefs.nomus и prefs.nonat выключают половины, общий регулятор в m/sound.js. */
(function(A){
const S=A.MOD.sound;if(!S)return;
const {sin,cos,min,max,hypot,random:R}=Math,pf=()=>A.S.prefs;
let C=null,k=null,mu,na,hi,W=null,on=0,L={},tm=0,bar=0,at=0,nx={},night=0,mel=74,gone=0;
const G=(v,to)=>{const g=C.createGain();g.gain.value=v;g.connect(to);return g},soft=(p,v,t)=>p.setTargetAtTime(v,C.currentTime,t||.5);
const panner=to=>{if(!C.createStereoPanner)return{n:to,p:null};const p=C.createStereoPanner();p.connect(to);return{n:p,p:p.pan}};
/* ---- шумы по кругу: ветер, листва, вода, трава под ногами ---- */
let nz=null;const noise=()=>{const n=C.sampleRate*4,b=C.createBuffer(1,n,C.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){l=l*.6+(R()*2-1)*.4;d[i]=l*1.4}for(let i=0;i<6000;i++)d[i]=d[i]*i/6000+d[n-6000+i]*(1-i/6000);return b};
const loop=(ty,f,q,rate)=>{const s=C.createBufferSource(),b=C.createBiquadFilter(),g=C.createGain(),p=panner(na.dry);s.buffer=nz;s.loop=true;s.loopEnd=nz.duration-6000/C.sampleRate;s.playbackRate.value=rate||1;b.type=ty;b.frequency.value=f;b.Q.value=q;g.gain.value=0;s.connect(b);b.connect(g);g.connect(p.n);s.start(0,R()*3);return{f:b.frequency,g:g.gain,p:p.p}};
const puff=(t,f,q,v,d,pan)=>{const s=C.createBufferSource(),b=C.createBiquadFilter(),g=C.createGain(),p=panner(na.dry);s.buffer=nz;b.type='bandpass';b.frequency.value=f;b.Q.value=q;if(p.p)p.p.value=pan||0;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*.2);g.gain.exponentialRampToValueAtTime(v*.01,t+d);s.connect(b);b.connect(g);g.connect(p.n);s.start(t,R()*3,d+.05)};
/* свист: частота скользит по точкам [доля времени, герцы] */
const tone=(t,d,P,v,pan,wet,type)=>{const o=C.createOscillator(),g=C.createGain(),p=panner(na.dry),w=G(wet||0,na.wet);o.type=type||'sine';o.frequency.setValueAtTime(P[0][1],t);for(const[q,f]of P.slice(1))o.frequency.exponentialRampToValueAtTime(f,t+d*q);if(p.p)p.p.value=pan;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+min(.03,d*.3));g.gain.setValueAtTime(v,t+d*.6);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g);g.connect(p.n);g.connect(w);o.start(t);o.stop(t+d+.02)};
/* голоса птиц и ночи */
const BIRD=[(t,p)=>{const f=2500+R()*500;for(let i=0;i<3+R()*3;i++)tone(t+i*.16,.10,[[0,f],[.5,f*1.35],[1,f*1.05]],.013,p,.5)},
 (t,p)=>{const f=3300+R()*600;for(let i=0;i<7+R()*6;i++)tone(t+i*.062,.045,[[0,f*1.2],[1,f*.86]],.008,p,.4)},
 (t,p)=>{const f=1900+R()*250;tone(t,.42,[[0,f],[.4,f*1.18],[1,f*1.12]],.012,p,.8);tone(t+.5,.55,[[0,f*.94],[1,f*.78]],.012,p,.8)},
 (t,p)=>{tone(t,.24,[[0,690],[1,640]],.016,p,.9);tone(t+.38,.40,[[0,545],[1,520]],.016,p,.9)}],
 owl=(t,p)=>{tone(t,.34,[[0,330],[.4,362],[1,340]],.020,p,1);tone(t+.62,.16,[[0,340],[1,335]],.012,p,1);tone(t+.86,.62,[[0,345],[.3,366],[1,318]],.022,p,1)},
 cricket=(t,p,f)=>{for(let j=0;j<2+R()*2;j++)for(let i=0;i<3;i++)tone(t+j*.42+i*.038,.026,[[0,f],[1,f*1.01]],.0052,p,.1)},
 frog=(t,p)=>{for(let i=0;i<2;i++)tone(t+i*.3,.17,[[0,170],[.5,235],[1,190]],.010,p,.2,'triangle')},
 baa=(t,p,v)=>{for(let i=0;i<4;i++)tone(t+i*.12,.13,[[0,310-i*8],[.5,345-i*9],[1,300-i*8]],v,p,.4,'sawtooth')},
 /* дикие гуси: мягкий двойной клич, стая отвечает вразнобой */
 honk=(t,p,v)=>{const f=.92+R()*.2;tone(t,.13,[[0,400*f],[.4,470*f],[1,440*f]],v,p,.7,'triangle');tone(t+.15,.24,[[0,520*f],[.35,590*f],[1,470*f]],v*1.15,p,.8,'triangle')},
 chime=(n,v)=>{const t=C.currentTime;for(let i=0;i<n;i++)k.pluck(C,na,t+i*.12+R()*.3,k.hz([86,88,90,93,95,98][R()*6|0]),v||.010,k.BELL,1,R()*1.4-.7)};
/* ---- музыка: аккорд на такт, поверх шкатулка ходит по ре-мажорной пентатонике и садится на аккордовые ноты ---- */
const DAY=[[[50,57,66],[47,54,62],[43,59,62],[45,57,64]],[[50,57,66],[42,57,61],[43,55,62],[45,59,64]],[[43,59,66],[45,57,64],[47,54,62],[43,55,62]]],
 NIGHT=[[[47,54,62],[43,55,62],[50,57,66],[45,57,64]],[[43,55,59],[50,57,66],[40,55,59],[45,52,61]]],PENTA=[62,64,66,69,71,74,76,78,81,83,86,88],
 RH=[[0,1,2,3.5],[0,1.5,2,3,4],[0,2,3,4,5.5],[1,2,3,4],[0,3,4],[0,.5,1,3]];
const near=(n,A_)=>A_.reduce((b,x)=>Math.abs(x-n)<Math.abs(b-n)?x:b);
function music(){const n=C.currentTime;if(at<n)at=n+.4;while(at<n+3){const nt=night>.5,bt=nt?.92:.76,P=nt?NIGHT:DAY,pr=P[(bar>>2)%P.length],xm=bar%16===4&&W&&A.MOD.ny&&A.MOD.ny.on(),ch=xm?[50,57,66]:pr[bar%4],d=bt*8,ph=bar%8;
    ch.forEach((q,i)=>k.strings(C,mu,at,d*.96,q+(i?0:0),i?.0066:.0088,(i-1)*.6,d*.35,nt?620:900));
    k.pluck(C,mu,at,k.hz(ch[0]),.030,k.HARP,.5,-.2);k.pluck(C,mu,at+bt*4,k.hz(ch[1]),.018,k.HARP,.5,.2);if(!nt)k.pluck(C,mu,at+bt*2,k.hz(ch[2]),.014,k.HARP,.5,.3);
    if(bar%16===12){/* песенка принца, медленнее и тише, чем в заставке */const b=k.SONG[0][0];k.SONG.slice(0,8).forEach(([t,q,v])=>k.pluck(C,mu,at+(t-b)*2.2,k.hz(q-(nt?12:0)),v*.045,k.BOX,.9,.1))}
    else if(xm){/* под Новый год: Jingle Bells (1857, общественное достояние) на шкатулке, с бубенцами */[[0,78],[.5,78],[1,78],[2,78],[2.5,78],[3,78],[4,78],[4.5,81],[5,74],[5.75,76],[6,78]].forEach(([b,q])=>k.pluck(C,mu,at+b*bt,k.hz(q),.036,k.BOX,.9,.1));for(let i=0;i<14;i++)k.pluck(C,mu,at+i*.5*bt,k.hz(98+(i%2)*2),.004,k.BELL,.6,i%2?.4:-.4)}
    else if(ph!==3&&ph!==7&&bar%16!==13){const tn=PENTA.filter(x=>ch.some(c=>(x-c)%12===0)),r=RH[R()*RH.length|0];r.forEach((b,i)=>{const last=i===r.length-1;let q=mel+[-5,-3,-2,2,3,5][R()*6|0];q=near(max(66,min(nt?81:88,q)),last||!i?tn:PENTA);mel=q;k.pluck(C,mu,at+b*bt+R()*.015,k.hz(q-(nt?12:0)),(last?.034:.028)*(.8+R()*.35),nt?k.BELL:R()<.25?k.KAL:k.BOX,.85,R()*.7-.35)})}
    else if(ph===7)[0,2,4].forEach((i,j)=>k.pluck(C,mu,at+bt*(4+j*.5),k.hz(near(78+i*3,PENTA)),.013,k.BELL,1,j*.4-.4));
    at+=d;bar++}}
/* ---- раз в полсекунды: громкости по месту, редкие голоса ---- */
const due=(n,a,b)=>{const t=C.currentTime;if(nx[n]===undefined)nx[n]=t+a*R();if(t<nx[n])return false;nx[n]=t+a+R()*(b-a);return true};
function beat(){if(!C||document.hidden||S.muted||C.state!=='running')return;const p=pf(),e=W&&W.eng;
  soft(mu.g,p.nomus?0:W?2.3:1.5,.8);soft(na.g,p.nonat||!e?0:2,W?.8:.5);if(!p.nomus)music();if(!e||!e.ready||p.nonat)return;
  const g=e.gust,P=e.P,dx=20-P.x,dz=-70-P.z,d=hypot(dx,dz),pan=max(-.8,min(.8,(dx*cos(P.yaw)+dz*sin(P.yaw))/max(d,6)));night=e.dl>.4?0:1;const air=min(1,max(0,(P.y+8)/12)),sky=e.skT;
  soft(L.wind.g,.016+.085*g+.03*air+.03*sky,.7);soft(L.wind.f,260+430*g,.8);soft(L.leaf.g,.004+.05*g*g,.6);
  soft(L.rain.g,(A.MOD.voice?A.MOD.voice.rain:0)*.035*(1-sky),1.2);soft(L.fall.g,.30/(1+Math.pow(d/11,2))*(1-sky*.7),.4);soft(L.fall.f,700+2600/(1+d/14),.5);soft(L.deep.g,.42/(1+Math.pow(d/9,2))*(1-sky*.8),.4);if(L.fall.p){soft(L.fall.p,pan,.3);soft(L.deep.p,pan*.6,.3)}
  /* костёр рядом, ветер в ушах в полёте, барашек вдалеке */
  const Y=A.MOD.yard,it=Y?Y.things():[];if(A.MOD.camp)it.push(['fire',...A.MOD.camp.AT]);let fd=99,fp=0,sd=99,sp=0;for(const[o,x,z]of it){const a=x-P.x,b=z-P.z,h=hypot(a,b),n=max(-.8,min(.8,(a*cos(P.yaw)+b*sin(P.yaw))/max(h,2)));if(o==='fire'&&h<fd){fd=h;fp=n}if(o==='sheep'&&h<sd){sd=h;sp=n}}
  soft(L.fire.g,fd<16?.16/(1+Math.pow(fd/2.6,2)):0,.4);if(L.fire.p)soft(L.fire.p,fp,.3);if(fd<14)for(let i=0;i<3;i++)if(R()<.55)puff(C.currentTime+R()*.5,1400+R()*2600,2.5,.16*R()/(1+fd*.5),.03+R()*.03,fp);
  soft(L.fly.g,(P.glide||0)*.11,.25);soft(L.fly.f,500+(P.glide||0)*700,.4);if(sd<22&&due('baa',9,20))baa(C.currentTime+.05,sp,.030/(1+sd*.18));
  const bd=A.MOD.birds&&A.MOD.birds.ear();if(bd&&bd.d<45&&sky<.5){const v=.018/(1+max(0,bd.d-5)*.09);if(bd.air){for(let i=0;i<3;i++)puff(C.currentTime+.02+i*.165+R()*.04,360+R()*160,.8,.055/(1+max(0,bd.d-5)*.22),.15,R()*.8-.4);if(due('hk',3.5,8)){const n=1+(R()*3|0);for(let i=0;i<n;i++)honk(C.currentTime+.05+i*(.42+R()*.2),i?R()*1.2-.6:bd.pan,v)}}else if(bd.d<16&&due('hq',7,16))honk(C.currentTime+.05,bd.pan,v*.6)}
  const t=C.currentTime+.05,q=()=>R()*1.6-.8;if(sky>.5){if(due('star',4,9))chime(3,.008);return}
  if(night){if(due('cr1',.9,1.5))cricket(t,-.6,4250);if(due('cr2',1.3,2.4))cricket(t,.5,4620);if(due('owl',16,34))owl(t,q());if(d<30&&due('frog',3,8))frog(t,pan)}
  else{if(due('b1',2.2,6))BIRD[R()*2|0](t,q());if(due('b2',7,16))BIRD[2+(R()*2|0)](t,q())}
  if(g>.75&&due('ch',3,6))chime(4);if(P.on&&due('hum',5,9))chime(2,.012)}
function boot(){if(C)return;k=S.kit();if(!k.C)return;C=k.C;nz=noise();const pair=()=>{const d=G(0,k.bus.dry),w=G(0,k.bus.wet);return{dry:d,wet:w,g:{setTargetAtTime(v,t,c){d.gain.setTargetAtTime(v,t,c);w.gain.setTargetAtTime(v,t,c)}}}};mu=pair();na=pair();
  L={wind:loop('bandpass',400,.7),leaf:loop('highpass',2600,.3),fall:loop('lowpass',1800,.3,1.3),rain:loop('highpass',3400,.3,.8),deep:loop('lowpass',260,.4,.7),fire:loop('lowpass',420,.6,.8),fly:loop('bandpass',700,.9,1.2)}}
A.reg('amb',{world(w){W=w;S.bg(1);S.wake().then(()=>{if(W===w){boot();S.show()}}).catch(()=>{});clearInterval(tm);tm=setInterval(()=>{if(!C&&S.state()==='running')boot();beat()},500)},
  leave(){W=null},stop(){W=null;clearInterval(tm);S.bg(0)},
  foot(v){if(!C||pf().nonat||S.muted||C.state!=='running')return;const t=C.currentTime+.005;puff(t,1500+R()*900,.8,.05*(v||1),.10,R()*.4-.2);puff(t,190,.9,.10*(v||1),.07,0)},splash(){if(C&&C.state==='running'&&!pf().nonat)puff(C.currentTime+.005,2600,.5,.07,.3,0)},
  get peek(){return{C,mu,na,L,bar}}});
})(self.M27);
