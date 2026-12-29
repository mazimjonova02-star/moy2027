/* Мой 2027 · живая планета: одна 3D-сцена под всеми экранами. Камера перелетает между местами планеты вместе с разделами,
   роза раскрыта по среднему прогрессу целей, каждое сделанное дело горит звездой, внизу страницы планета встречает ещё раз.
   Геометрия, шейдеры и обвязка общие с заставкой (m/intro.js → kit). Нет WebGL, экономия трафика, prefs.no3d — остаётся рисованная сцена w/prince.js. */
(function(A){
const {sin,cos,PI,abs,max,min,sqrt,exp,log,hypot,atan2}=Math,rad=PI/180;
const css=`#live{position:fixed;inset:0;z-index:-1;pointer-events:none;opacity:0;transition:opacity .9s ease-out}#live.on{opacity:1}#live canvas{width:100%;height:100%;display:block}
body.l3 #sky,body.l3 #wbg,body.l3 #wfx{opacity:0;visibility:hidden;transition:opacity .9s,visibility 0s .9s}body.l3 .hero{touch-action:pan-y}
#l3t{position:absolute;left:0;top:0;z-index:2;pointer-events:none}
#l3t a{position:absolute;left:0;top:0;display:grid;place-items:center;min-height:44px;padding:0 4px;color:#fff3d6;text-decoration:none;pointer-events:auto;opacity:0;transition:opacity .4s;will-change:transform}
#l3t.on a{opacity:1}#l3t:not(.on) a{pointer-events:none;visibility:hidden}
#l3t span{padding:6px 13px 7px;border-radius:99px;font:600 14px/1.1 var(--fb);background:linear-gradient(#3c4a86,#1d2752);box-shadow:inset 0 1px 0 #ffffff59,inset 0 -2px 3px #0006,0 3px 0 #111838,0 9px 14px -4px #000a}
#l3t a:active span{transform:translateY(3px);box-shadow:inset 0 1px 0 #ffffff40,0 0 0 #111838,0 3px 6px #000a}`;

let K,L=null;/* L — живая сцена, пока она есть */
const rm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const lowData=()=>{const c=navigator.connection;return !!(c&&(c.saveData||/2g/.test(c.effectiveType||'')))};
const off=()=>!!A.S.prefs.no3d||lowData();

/* места: t — куда смотрим, D — дальность, e/z — высота и азимут (градусы), y — где на экране держать точку (доля высоты сверху), f — дымка у горизонта, B — роза, dm — колпак поднят */
const FOX=[.44,.62],FK=.27,MEAD=[.6,-1.25];
let POSE;
function poses(){const g=(s,h)=>{const[d,p]=K.spot(...s);return K.ad(p,d,h)},fx=g(FOX,.62),pr=g(K.PR,.95),md=g(MEAD,.18);
  POSE={today:{t:[.12,.5,0],D:8.8,e:13,z:4,y:.285,f:1,B:0,dm:0},
    goals:{t:[-.1,1.2,0],D:5.5,e:16,z:-27,y:.17,f:1,B:1,dm:1},
    habits:{t:fx,D:3.5,e:9,z:58,y:.17,f:1,B:0,dm:0},
    stats:{t:[0,-K.R+.35,0],D:15.5,e:24,z:-40,y:.17,f:0,B:0,dm:0},
    year:{t:[0,-K.R+.2,0],D:18,e:38,z:120,y:.18,f:0,B:0,dm:0,ring:1},
    wins:{t:md,D:3.6,e:20,z:-76,y:.18,f:1,B:.5,dm:1},
    board:{t:[1.5,-K.R,0],D:30,e:16,z:200,y:.15,f:0,B:0,dm:0},
    mem:{t:pr,D:3.7,e:7,z:-16,y:.17,f:1,B:0,dm:0,look:1}};
  POSE.capsule=Object.assign({},POSE.mem,{z:150,D:6.4,e:10});POSE.letters=Object.assign({},POSE.mem,{z:-60,D:4.4});
  POSE.foot={t:[.1,.35,0],D:9.6,e:11,z:14,y:.86,f:.0,B:0,dm:0}}

function deeds(){const S=A.S;let n=0;S.tasks.forEach(x=>{if(x.done)n++});S.habits.forEach(h=>{n+=Object.keys(h.log).length});S.goals.forEach(g=>g.ms.forEach(m=>{if(m.done)n++}));return n}
const avg=()=>{const G=A.S.goals.filter(g=>g.st!=='dream');return G.length?G.reduce((a,g)=>a+A.gProg(g),0)/G.length:0};

function start(){
  const{VS,FS,SKY,LIT,R,HEAD,PR,PK,BEDS,ad,sb,dt,cx,nm,mix,cl,ss,mc,tr,ns,rn,mesh,vert,globe,craters,pit,spot,gr,boy,bed,rot,mul,m4,petals,glk}=K;
  const host=document.createElement('div');host.id='live';host.setAttribute('aria-hidden','true');const cv=document.createElement('canvas');host.appendChild(cv);
  const g=cv.getContext('webgl',{antialias:true,alpha:false,powerPreference:'high-performance'});if(!g)return null;
  document.body.prepend(host);
  const{prog,buf,attr,up,OB}=glk(g);
  /* дымка: там, где начинается текст шапки, планета тает в ночном небе; граница едет вместе с текстом */
  const FOG=`uniform float Z;uniform vec2 U;vec3 fog(vec3 c,vec3 p,vec3 e){float q=Z*smoothstep(U.x,U.y,gl_FragCoord.y);return mix(c,skyc(normalize(p-e)),q);}`;
  const fogged=f=>SKY+f.replace(LIT,LIT.replace('precision highp float;','')+FOG).replace('gl_FragColor=vec4(tone(c),1.);','gl_FragColor=vec4(fog(tone(c),P,E),1.);');
  /* тело с матрицей: 0 тело, 1 голова, 2 хвост (Y — мах) */
  const VFOX=`attribute vec3 a,n,c;attribute float w;uniform mat4 M,H,J;uniform float T,Y;varying vec3 N,C,P;varying float K;void main(){vec3 p=a;float br=sin(T*2.1)*.012*smoothstep(3.2,.8,a.z);p.xy*=1.+br;if(w>1.5){float q=smoothstep(.55,1.5,a.x);p.z+=q*(.10+.16*sin(T*Y))*1.4;p.y-=q*.22*sin(T*Y+.6);}mat4 G=(w>.5&&w<1.5)?J:H;vec4 o=G*vec4(p,1.);N=mat3(G[0].xyz,G[1].xyz,G[2].xyz)*n;C=c*(.86+.28*fract(sin(dot(floor(a*13.),vec3(12.9,78.2,37.7)))*4375.));P=o.xyz;K=w;gl_Position=M*o;}`;
  /* шар в космосе: центр, радиус, поворот */
  const VBALL=`attribute vec3 a,n,c;attribute float w;uniform mat4 M;uniform vec4 O;uniform float A;varying vec3 N,C,P;varying float K;void main(){float s=sin(A),k=cos(A);mat3 r=mat3(k,0.,-s,0.,1.,0.,s,0.,k);N=r*n;P=O.xyz+r*a*O.w;C=c;K=w;gl_Position=M*vec4(P,1.);}`;
  const FBALL=LIT+`varying vec3 N,C,P;varying float K;uniform vec3 E,G;uniform float B;void main(){vec3 n=normalize(N),v=normalize(E-P);float d=dot(n,S),l=smoothstep(-.35,1.,d);vec3 b=C*C*G,c=b*(l*vec3(1.75,1.5,1.22)+vec3(.14,.13,.30))+b*B;float f=pow(1.-max(dot(n,v),0.),3.);c+=f*vec3(.30,.26,.52)*(.3+l);gl_FragColor=vec4(tone(c),1.);}`;
  let X;try{X={sky:prog('sky'),obj:prog('obj',fogged(FS.obj)),boy:prog('boy',fogged(FS.obj)),fox:prog(VFOX,fogged(FS.obj)),ball:prog(VBALL,fogged(FBALL)),rose:prog('rose'),gls:prog('obj','gls'),spr:prog('spr')}}catch(e){console.warn('live',e);host.remove();return null}

  /* сетки едут в видеопамять по одной за кадр, чтобы не дёргать страницу */
  let wd,gl,pr,fx,gs=[],ball,ringM,rdy=0;
  const fs=buf(new Float32Array([-1,-1,3,-1,-1,3])),{rv,ri}=petals(),rb=buf(new Float32Array(rv)),rx=buf(new Uint16Array(ri),g.ELEMENT_ARRAY_BUFFER);
  const load=()=>{if(!wd){wd=up(K.world());return 1}if(!gl){gl=up(K.glass());return 1}
    if(!ball){const m=mesh(),cs=craters(20);globe(m,[0,0,0],1,d=>pit(cs,d)*.8,d=>{const n=ns(d[0]*4,d[1]*4,d[2]*4);return mc([.62,.62,.66],[1,1,1],cl(n+pit(cs,d)*4))},44,30,1);ball=up(m);
      const q=mesh();for(let i=0;i<=72;i++){const a=i/72*2*PI;for(const r of[1.45,1.72,2.05])vert(q,[cos(a)*r,0,sin(a)*r],[0,1,0],r>1.6&&r<1.8?[1,.88,.62]:[.86,.66,.42],0);if(i)for(const k of[0,1]){const b=(i-1)*3+k;q.i.push(b,b+3,b+1,b+1,b+3,b+4)}}ringM=up(q);return 1}
    if(gs.length<BEDS){gs.push(up(bed(gs.length)));return 1}return 0};
  const mods=()=>{if(!pr&&A.MOD.prince3d)try{pr=up(boy(A.MOD.prince3d))}catch(e){pr=0}if(!fx&&A.MOD.fox3d)try{fx=up(boy(A.MOD.fox3d))}catch(e){fx=0}};
  A.need('prince3d',()=>{mods();wake()},()=>{});A.need('fox3d',()=>{mods();wake()},()=>{});mods();

  /* поставить героя на планету лицом к точке to */
  const stand=(s,k,to,dy)=>{const[u,p]=spot(...s);let f=sb(to,p);f=nm(ad(f,u,-dt(f,u)));const b=nm(cx(u,f));return{r:[b,f.map(q=>-q),u].map(v=>v.map(q=>q*k)),t:ad(p,u,dy||0),u,f,b}};
  const BW=stand(PR,PK,[0,0,0],-.01),[,fp]=spot(...FOX);
  const FW=stand(FOX,FK,ad(fp,[.55,0,1]),-.02);

  /* звёзды: дальние серебряные и твои золотые; спрайт = 6 вершин по 11 чисел */
  const Q=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]],add=(a,p,z,w,c)=>{for(const[x,y]of Q)a.push(p[0],p[1],p[2],x,y,z,w,c[0],c[1],c[2],c[3])},SPR=[['a',3],['s',4],['c',4]];
  const sp=[];for(let i=0;i<760;i++){const d=nm([rn()-.5,rn()-.5,rn()-.5]);add(sp,ad([0,0,0],d,170+rn()*60),.30+pow4(rn())*1.5,0,[...(i%5?[.85,.9,1]:[1,.84,.6]),.3+rn()*.6])}
  function pow4(x){return x*x*x*x}
  const far=buf(new Float32Array(sp)),farN=sp.length/11,own=g.createBuffer(),dyn=g.createBuffer();let ownN=-1;
  const gold=n=>{const a=[];for(let i=0;i<n;i++){const h=i*2.39996,y=.08+.86*((i*.61803)%1),r=sqrt(1-y*y),p=[cos(h)*r*150,y*150,sin(h)*r*150];add(a,p,1.5+(i*7%5)*.28,0,[1,.76,.34,.95])}g.bindBuffer(g.ARRAY_BUFFER,own);g.bufferData(g.ARRAY_BUFFER,new Float32Array(a),g.DYNAMIC_DRAW);ownN=n};

  /* соседние планеты: висят на своей глубине и медленнее страницы едут мимо карточек. [x, y по длине страницы, z, r, цвет, кольцо] */
  const NB=[[.82,.55,-26,1.5,[.95,.55,.42],1],[-.86,1.15,-20,.9,[.55,.62,1],0],[.9,1.8,-32,2.1,[.62,.45,.85],0],[-.8,2.5,-30,1.7,[1,.78,.42],1],[.78,3.2,-20,.8,[.5,.85,.72],0]];

  /* состояние */
  let W0=1,H0=1,dp=min(devicePixelRatio||1,innerWidth<900?1.6:1.75),cur=null,from=null,to='',tT=0,view='',raf=0,last=0,slow=0,fr=0,act=0,dead=0,beds=BEDS,frz=0;
  let mx=0,my=0,tx=0,ty=0,spin=0,sv=0,scr=scrollY,docH=1,rose=0,dome=0,hop=-9,wave=-9,puff=-9,flies=[],T0=performance.now();
  const size=()=>{W0=innerWidth;H0=innerHeight;cv.width=W0*dp|0;cv.height=H0*dp|0;g.viewport(0,0,cv.width,cv.height);docH=document.documentElement.scrollHeight;wake()};
  const pose=v=>{const p=Object.assign({f:0,B:0,dm:0,look:0,ring:0},POSE[v]||POSE.today);if(p.B)p.B=v==='goals'?.42+.58*avg():p.B;
    if(W0>=960){p.x=v==='today'?(W0<1400?.70:.655):v==='goals'?.80:v==='wins'?.86:.74;/* справа колонка месяца */if(W0>=1400&&v!=='today')p.x-=v==='goals'?.05:.10;p.y=v==='today'||v==='goals'?.25:.30;p.D*=v==='today'?1.3:v==='goals'?1.45:v==='wins'?1.6:1.18;if(v==='goals')p.z=4}else p.x=v==='today'?.52:.62;return p};
  const go=(v,now)=>{if(v===view)return;view=v;const p=pose(v);if(!cur||rm()){cur=p;from=null}else{from=Object.assign({},cur);let dz=((p.z-from.z)%360+540)%360-180;p.z=from.z+dz;to=p;tT=performance.now();wave=-9}wake()};
  const lerp=(a,b,k)=>{const o={};for(const n of['e','z','y','x','f','B','dm','look','ring'])o[n]=mix(a[n],b[n],k);o.t=mc(a.t,b.t,k);o.D=exp(mix(log(a.D),log(b.D),k)+.42*sin(PI*k));return o};
  const camera=(p,ox,oy)=>{const e=(p.e+ty*5)*rad,z=(p.z+tx*9+spin)*rad,E=ad(p.t,[cos(e)*sin(z),sin(e),cos(e)*cos(z)],p.D),f=nm(sb(p.t,E)),r=[cos(z),0,-sin(z)],u=cx(r,f),h=Math.tan(21*rad*(W0<H0?1.28:1));return{E,f,r,u,h,as:W0/H0,ox,oy}};
  /* кадр со сдвигом: точка взгляда стоит не в центре экрана, а там, где просит экран */
  const mat=c=>{const n=.08,F=420,h=1/c.h,a=h/c.as,z=(F+n)/(n-F),w=2*F*n/(n-F),{r,u,f:q,E,ox,oy}=c,col=(x,y,k)=>[x*a+ox*k,y*h+oy*k,-k*z,k];return new Float32Array([...col(r[0],u[0],q[0]),...col(r[1],u[1],q[1]),...col(r[2],u[2],q[2]),-dt(r,E)*a-dt(q,E)*ox,-dt(u,E)*h-dt(q,E)*oy,dt(q,E)*z+w,-dt(q,E)])};
  const draw=(p,o,l)=>{attr(p,o.b,10,l||OB);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,o.i);g.drawElements(g.TRIANGLES,o.n,g.UNSIGNED_SHORT,0)};
  const scrPt=(M,p)=>{const w=M[3]*p[0]+M[7]*p[1]+M[11]*p[2]+M[15];return w<.1?null:[((M[0]*p[0]+M[4]*p[1]+M[8]*p[2]+M[12])/w*.5+.5)*W0,(.5-(M[1]*p[0]+M[5]*p[1]+M[9]*p[2]+M[13])/w*.5)*H0]};
  let hit={};

  /* таблички над героями: сцена на Главной работает как меню */
  const tags=document.createElement('nav');tags.id='l3t';document.body.appendChild(tags);
  const tagH=()=>{tags.setAttribute('aria-label',A.t('l3_nav'));tags.innerHTML=[['rose','#goals','nav_goals'],['fox','#habits','nav_habits'],['prince','#mem','nav_mem']].map(([k,h,n])=>`<a href="${h}" data-k="${k}"><span>${A.esc(A.t(n))}</span></a>`).join('')};
  let tl='';

  function frame(now){
    raf=0;if(dead)return;
    const busy=load(),t=(now-T0)/1000,calm=rm();
    if(document.hidden||frz){last=0;return}
    raf=requestAnimationFrame(frame);
    const fly=!!from,live=fly||now-act<3500||busy||flies.length;
    /* в покое 30 кадров, в движении все */
    if(!live&&last&&now-last<30){return}
    if(last&&!busy&&now-last<400){slow=slow*.92+(now-last)*.08;if(++fr>30&&slow>(live?30:48)){fr=0;slow=20;if(dp>1)dp=max(1,dp*.78),size();else if(beds>5)beds-=3;else if(slow>90){stop();return}}}
    const dtm=last?min(.1,(now-last)/1000):.016;last=now;
    if(!rdy&&!busy){rdy=1;host.classList.add('on');document.body.classList.add('l3')}
    tx+=(mx-tx)*min(1,dtm*4);ty+=(my-ty)*min(1,dtm*4);if(!drag){spin+=sv*dtm;sv*=exp(-dtm*2.2);if(!sv||abs(sv)<.4){sv=0;spin*=exp(-dtm*.5)}}
    scr=scrollY;
    if(from){const k=(now-tT)/1350;if(k>=1){cur=to;from=null}else cur=lerp(from,to,ss(0,1,k))}
    const swy=calm?0:1,vh=H0,toEnd=max(0,docH-vh-scr),foot=docH>vh*1.9&&toEnd<scr;
    /* прокрутка: сцена уходит вверх медленнее страницы, в конце страницы поднимается снизу */
    let P=cur,yy=cur.y-scr/vh*(W0<960?.72:.86);if(foot){P=footP;yy=P.y+toEnd/vh}
    const p=Object.assign({},P,{z:P.z+(foot?0:scr*.03)+swy*sin(t*.22)*3.2+(P.f<.5&&!foot?swy*t*1.6:0),e:P.e+swy*sin(t*.17)*.9});
    const c=camera(p,P.x*2-1,1-yy*2),M=mat(c),sees=P.f<.5&&!foot?yy>-.45:yy>-.32&&yy<1.35,fog=foot||W0>=960?0:.94,fl=(H0-heroT+scr)*dp;
    if(rose<0)rose=cur.B;rose+=((foot?.3:P.B)-rose)*min(1,dtm*2.2);dome+=((foot?0:P.dm)-dome)*min(1,dtm*1.8);if(calm){rose=foot?.3:P.B;dome=foot?0:P.dm}
    const use=p=>{g.useProgram(p.p);g.uniformMatrix4fv(p.u('M'),false,M);return p},mt=(p,n,v)=>g.uniformMatrix4fv(p.u(n),false,v);
    g.enable(g.DEPTH_TEST);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.disable(g.BLEND);g.depthMask(true);g.clear(g.DEPTH_BUFFER_BIT);g.depthMask(false);
    let q=X.sky;g.useProgram(q.p);const Zs=ad(ad(c.f,c.r,-c.ox*c.h*c.as),c.u,-c.oy*c.h);g.uniform3fv(q.u('X'),c.r.map(v=>v*c.h*c.as));g.uniform3fv(q.u('Y'),c.u.map(v=>v*c.h));g.uniform3fv(q.u('Z'),Zs);attr(q,fs,2,[['a',2]]);g.drawArrays(g.TRIANGLES,0,3);
    const spr=(b,n)=>{if(!n)return;const p=use(X.spr);g.uniform3f(p.u('V'),0,0,0);g.uniform2f(p.u('G'),c.as,1);attr(p,b,11,SPR);g.drawArrays(g.TRIANGLES,0,n)},now1=a=>{if(!a.length)return;g.bindBuffer(g.ARRAY_BUFFER,dyn);g.bufferData(g.ARRAY_BUFFER,new Float32Array(a),g.DYNAMIC_DRAW);spr(dyn,a.length/11)};
    g.enable(g.BLEND);const n=min(170,dn);if(ownN!==n)gold(n);
    if(sees)now1((a=>{add(a,[0,-R,0],-R*1.85,0,[.95,.5,.62,.34]);add(a,[.4,-R+.5,.3],-R*1.5,0,[1,.72,.5,.36]);return a})([]));
    spr(far,farN);spr(own,ownN*6);
    g.disable(g.BLEND);g.depthMask(true);
    /* соседи: своя камера, привязана к экрану и прокрутке */
    if(ball&&!foot){q=X.ball;g.useProgram(q.p);const C2={E:[tx*1.2,ty*-.8,0],f:[0,0,-1],r:[1,0,0],u:[0,1,0],h:c.h,as:c.as,ox:0,oy:0};g.uniformMatrix4fv(q.u('M'),false,mat(C2));g.uniform3fv(q.u('E'),C2.E);g.uniform1f(q.u('B'),.05);g.uniform1f(q.u('Z'),0);
      for(const[x,y,z,r,col,rg]of NB){const sy=y-scr/vh*(10/-z);if(sy<-.25||sy>1.25)continue;const py=(1-sy*2)*-z*c.h,px=x*-z*c.h*c.as;g.uniform3fv(q.u('G'),col);g.uniform4f(q.u('O'),px,py,z,r);g.uniform1f(q.u('A'),t*.12*swy+x*4);draw(q,ball);if(rg){g.uniform4f(q.u('O'),px,py,z,r);draw(q,ringM)}}
      g.clear(g.DEPTH_BUFFER_BIT)}
    if(sees&&wd){
      const bf=ss(.4,1,rose);
      q=use(X.obj);g.uniform3fv(q.u('E'),c.E);g.uniform1f(q.u('T'),t*swy);g.uniform1f(q.u('B'),bf*.5);g.uniform1f(q.u('Q'),0);g.uniform1f(q.u('Z'),fog);g.uniform3f(q.u('O'),0,0,0);const U=q=>g.uniform2f(q.u('U'),fl+H0*dp*.13,fl-H0*dp*.02);U(q);
      g.uniform1f(q.u('F'),1);draw(q,wd);g.uniform1f(q.u('F'),.25);const nb=p.D>12?min(5,beds):beds;for(let i=0;i<min(nb,gs.length);i++)draw(q,gs[i]);
      if(pr){const w=ss(0,.3,t-wave)*ss(1.8,1.3,t-wave),toC=sb(c.E,BW.t),ya=max(-1.15,min(1.15,atan2(dt(toC,BW.b),dt(toC,BW.f)))),lk=max(cur.look||0,w,foot?.8:0);
        const b=mul(BW,rot(.02*sin(t*1.6)*swy-.05*w,.10+ya*lk*.55+.02*sin(t*1.1)*swy,[0,0,0])),h=mul(b,rot(mix(.12,-.02,lk)+.02*sin(t*1.3)*swy+.10*w*sin(t*9),ya*lk*.45+.05*sin(t*.5)*swy,[0,.2,5.05]));
        q=use(X.boy);g.uniform3fv(q.u('E'),c.E);g.uniform1f(q.u('T'),t*swy);g.uniform1f(q.u('B'),0);g.uniform1f(q.u('F'),1);g.uniform1f(q.u('Z'),fog);U(q);mt(q,'H',m4(b));mt(q,'J',m4(h));draw(q,pr)}
      if(fx){const hq=(t-hop)/.55,jy=hq>0&&hq<2?abs(sin(hq*PI))*.42*(hq<1?1:.45):0,toC=sb(c.E,FW.t),ya=max(-.95,min(.95,atan2(dt(toC,FW.b),dt(toC,FW.f)))),ex=hq>0&&hq<5;
        const F2=Object.assign({},FW,{t:ad(FW.t,FW.u,jy)}),b=mul(F2,rot(0,ya*.35,[0,0,0])),h=mul(b,rot(.04*sin(t*.9)*swy,ya*.5+.16*sin(t*.37)*swy,[0,-.2,2.75]));
        q=use(X.fox);g.uniform3fv(q.u('E'),c.E);g.uniform1f(q.u('T'),t*swy);g.uniform1f(q.u('Y'),ex?11:2.2);g.uniform1f(q.u('B'),0);g.uniform1f(q.u('F'),1.2);g.uniform1f(q.u('Z'),fog);U(q);mt(q,'H',m4(b));mt(q,'J',m4(h));draw(q,fx)}
      q=use(X.rose);g.uniform3fv(q.u('E'),c.E);g.uniform1f(q.u('B'),mix(.22,1,cl(rose)));g.uniform1f(q.u('T'),t*swy);attr(q,rb,3,[['a',3]]);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,rx);g.drawElements(g.TRIANGLES,ri.length,g.UNSIGNED_SHORT,0);
      /* год: двенадцать лун-месяцев на орбите, прошедшие и текущая светятся */
      const ry=cur.ring||0;if(ry>.02&&ball){const d=new Date(),yr=d.getFullYear(),mo=yr<A.YEAR?-1:yr>A.YEAR?12:d.getMonth();q=X.ball;use(q);g.uniform3fv(q.u('E'),c.E);g.uniform1f(q.u('Z'),fog);U(q);
        for(let i=0;i<12;i++){const a=i/12*2*PI+t*.05*swy,rr=4.9,on=i<=mo||(mo<0&&i===0);g.uniform1f(q.u('B'),on?.9:.06);g.uniform3fv(q.u('G'),on?[1,.78,.36]:[.62,.66,.95]);g.uniform4f(q.u('O'),cos(a)*rr,-R+sin(a)*1.3,sin(a)*rr,(i===max(0,mo)?.62:.42)*ry);g.uniform1f(q.u('A'),t*.3*swy+i);draw(q,ball)}}
      g.enable(g.BLEND);g.depthMask(false);
      if(gl&&dome<.97){q=use(X.gls);g.uniform3fv(q.u('E'),c.E);g.uniform1f(q.u('T'),t);const l=dome*2.4;g.uniform3f(q.u('O'),l*.12,l+.0001,l*.1);g.uniform1f(q.u('Q'),-dome*.35+.00001);g.uniform1f(q.u('A'),1-ss(.35,.95,dome));draw(q,gl)}
      /* светлячки и пыльца */
      if(p.D<12){const a=[];for(let i=0;i<30;i++){const s=i*1.7,th=.12+(i*.37%1)*.62,ph=i*2.4+sin(t*.13+s)*.4*swy,[d,o]=spot(th,ph),h=.25+(i*.61%1)*1.5+.18*sin(t*.7+s);const al=.35+.65*(.5+.5*sin(t*1.8+s*3.1));add(a,ad(o,d,h),.045+(i%3)*.016,0,[1,.84,.45,al*.9])}
        const pq=(t-puff)/1.6;if(pq>0&&pq<1)for(let i=0;i<40;i++){const w=i*2.4,r=.2+pq*(.5+i%5*.25);add(a,[sin(w)*r,HEAD+.1+pq*(.4+i%7*.22),cos(w)*r],.03,0,[1,.6,.55,1-pq])}now1(a)}
    }
    g.enable(g.BLEND);g.depthMask(false);g.disable(g.DEPTH_TEST);
    /* дело сделано: звезда летит от галочки в небо */
    if(flies.length){const a=[];flies=flies.filter(s=>{const k=(now-s.at)/1500;if(k>=1)return false;const e=ss(0,1,k);for(let i=0;i<9;i++){const j=max(0,e-i*.022),x=mix(s.x,s.X,j)+sin(j*PI)*.35*(s.x<0?1:-1),y=mix(s.y,s.Y,j),d=8;const p=ad(ad(ad(c.E,c.f,d),c.r,(x-c.ox)*d*c.h*c.as),c.u,(y-c.oy)*d*c.h);add(a,p,(i?.10-.009*i:.20)*(1+sin(k*PI)),0,[1,.82,.42,(i?.55-.055*i:1)*ss(1,.85,k)])}return true});now1(a)}
    /* падающая звезда раз в 11 с */
    const sh=(t%11)/.9;if(sh<1&&swy){const a=[],sx=((t/11|0)*.37%1)*1.2-.5;for(let i=0;i<14;i++){const j=sh-i*.018,d=40,x=sx+j*.7,y=.92-j*.42;add(a,ad(ad(ad(c.E,c.f,d),c.r,(x-c.ox)*d*c.h*c.as),c.u,(y-c.oy)*d*c.h),.34-.02*i,0,[1,.95,.8,(1-i/14)*sin(PI*sh)])}now1(a)}
    /* таблички и точки касания */
    const top=k=>k==='rose'?[0,2.12,0]:k==='fox'?ad(FW.t,FW.u,1.24):ad(BW.t,BW.u,1.5);
    hit={};if(sees&&!foot)for(const k of['rose','fox','prince'])hit[k]=scrPt(M,k==='rose'?[0,1.3,0]:ad(k==='fox'?FW.t:BW.t,k==='fox'?FW.u:BW.u,.6));hit.r=H0*.13*7.6/p.D;
    const shw=view==='today'&&!from&&!foot&&sees&&rdy;if(tags.classList.contains('on')!==shw)tags.classList.toggle('on',shw);
    if(shw){if(tl!==A.LANG){tl=A.LANG;tagH()}for(const e of tags.children){const s=scrPt(M,top(e.dataset.k));if(s){e.style.visibility=s[1]<104?'hidden':'';const w=e.offsetWidth;e.style.transform=`translate(${max(6,min(W0-w-6,s[0]-w/2)).toFixed(1)}px,${(s[1]+scr-40).toFixed(1)}px)`}}}
    if(calm&&!busy&&!from){cancelAnimationFrame(raf);raf=0;last=0}
  }
  let dn=0,footP,heroT=300;const wake=()=>{act=performance.now();if(!raf&&!dead)raf=requestAnimationFrame(frame)};
  const sync=v=>{dn=deeds();docH=document.documentElement.scrollHeight;const he=document.querySelector('#app .hero');if(he)heroT=he.getBoundingClientRect().top+scrollY+parseFloat(getComputedStyle(he).paddingTop);footP=Object.assign({look:0,ring:0,x:W0>=960?.62:.5},POSE.foot);if(cur&&v==='goals'&&view===v){const b=.42+.58*avg();cur.B=b;if(to)to.B=b}go(v);frz=!document.getElementById('sheet').hidden;wake()};

  /* наклон телефона и мышь */
  let g0=null;const onO=e=>{if(e.gamma==null||rm())return;if(!g0)g0=[e.gamma,e.beta];g0[0]+=(e.gamma-g0[0])*.01;g0[1]+=(e.beta-g0[1])*.01;mx=max(-1,min(1,(e.gamma-g0[0])/22));my=max(-1,min(1,(e.beta-g0[1])/26));if(abs(mx-tx)+abs(my-ty)>.06)wake()};
  const onM=e=>{if(e.pointerType!=='mouse'||rm())return;mx=e.clientX/W0*2-1;my=e.clientY/H0*2-1;wake()};
  /* планету можно крутить пальцем по верхней сцене, а героев трогать */
  let drag=null;const free=e=>e.target.closest&&(e.target===document.body||e.target===document.documentElement||e.target.id==='app'||e.target.closest('.hero'))&&!e.target.closest('a,button,input,select,textarea,label,.scroll,.ring');
  const onD=e=>{if(!free(e)||e.button)return;drag={x:e.clientX,y:e.clientY,s:spin,t:performance.now(),l:e.clientX,v:0,id:e.pointerId}};
  const onMv=e=>{if(!drag||e.pointerId!==drag.id)return;const n=performance.now(),d=e.clientX-drag.x;if(abs(d)>6)drag.m=1;if(drag.m){spin=drag.s-d*.32;drag.v=mix(drag.v,-(e.clientX-drag.l)*.32/max(.008,(n-drag.t)/1000),.4);drag.l=e.clientX;drag.t=n;wake()}};
  const onU=e=>{if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;if(d.m){sv=max(-160,min(160,d.v));spin=((spin+180)%360+360)%360-180;wake();return}if(e.type!=='pointerup'||hypot(e.clientX-d.x,e.clientY-d.y)>8)return;
    let b='',m=hit.r||0;for(const k of['rose','fox','prince'])if(hit[k]){const r=hypot(hit[k][0]-e.clientX,hit[k][1]-e.clientY);if(r<m){m=r;b=k}}if(b)poke(b)};
  const poke=k=>{const t=(performance.now()-T0)/1000;if(rm())return;if(k==='fox')hop=t;else if(k==='prince')wave=t;else puff=t;if(A.MOD.sound&&!A.S.prefs.noclk)A.MOD.sound.fx('done');wake()};
  const onS=()=>wake(),onV=()=>{last=0;if(!document.hidden)wake()};
  /* сцена стоит, пока открыт лист или ритуал: видно всё равно не её */
  const mo=new MutationObserver(()=>{const f=!document.getElementById('sheet').hidden;if(f!==frz){frz=f;last=0;if(!f)wake()}});mo.observe(document.getElementById('sheet'),{attributes:true,attributeFilter:['hidden']});
  const ro=self.ResizeObserver?new ResizeObserver(()=>{docH=document.documentElement.scrollHeight;wake()}):null;if(ro)ro.observe(document.getElementById('app'),{box:'border-box'});
  const ev=[[window,'resize',size],[window,'scroll',onS,{passive:true}],[window,'deviceorientation',onO],[window,'pointermove',onM],[window,'pointerdown',onD],[window,'pointermove',onMv],[window,'pointerup',onU],[window,'pointercancel',onU],[document,'visibilitychange',onV]];
  ev.forEach(([o,n,f,q])=>o.addEventListener(n,f,q));
  function stop(){dead=1;cancelAnimationFrame(raf);ev.forEach(([o,n,f])=>o.removeEventListener(n,f));mo.disconnect();if(ro)ro.disconnect();document.body.classList.remove('l3');tags.remove();host.remove();L=null;const x=g.getExtension('WEBGL_lose_context');if(x)x.loseContext()}
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();if(!dead)stop()});
  size();
  return{sync,stop,poke,star(x,y){if(rm())return;flies.push({x:x/W0*2-1,y:1-y/H0*2,X:(Math.random()*1.2-.6),Y:1.15,at:performance.now()});wake()}}}

/* запуск: после заставки (или сразу, если её нет), когда страница уже нарисована */
let tried=0;
function boot(){if(L||tried||off()||document.getElementById('intro'))return;tried=1;const k=()=>{K=A.MOD.intro.kit;poses();L=start();if(L)L.sync(A.view())};A.MOD.intro?k():A.need('intro',k,()=>{tried=0})}
A.reg('live',{css,boot,after(v){if(L)L.sync(v)},star(x,y){if(L)L.star(x,y)},poke(k){if(L)L.poke(k)},get on(){return !!L},pause(){if(L)L.stop();tried=0},
  set(v){if(v){if(L)L.stop();tried=0}else{tried=0;const D=self.DeviceOrientationEvent;if(D&&D.requestPermission)D.requestPermission().catch(()=>{});boot()}},
  act(a,b){if(a!=='set3d')return false;const v=+b.dataset.v;A.setPrefs({no3d:v});this.set(v);return true},
i18n:{ru:{l3_nav:'Разделы на планете',l3_t:'Живая 3D-планета',l3_on:'Включена',l3_off:'Выключена',l3_h:'Проведи пальцем по планете, чтобы её повернуть. Тронь лиса, принца или розу.'},
uz:{l3_nav:'Sayyoradagi boʻlimlar',l3_t:'Jonli 3D sayyora',l3_on:'Yoqilgan',l3_off:'Oʻchirilgan',l3_h:'Sayyorani aylantirish uchun ustidan barmoq bilan surting. Tulki, shahzoda yoki atirgulga tegib koʻring.'}}});
})(self.M27);
