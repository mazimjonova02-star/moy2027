/* Мой 2027 · мир от первого лица: ты сама Маленький принц. Поле, водопад, ветер, день и ночь; каждая цель — планета, на которую можно запрыгнуть.
   Сырой WebGL без библиотек, геометрия считается здесь; детали и розу берём из kit в m/intro.js, руки, принц и лис — сетки из Blender (m/*3d.js).
   Открывается после заставки и по адресу #world, prefs.nowr = 1 — сразу планер. Нет WebGL — остаётся обычный сайт.
   Планеты (рельеф, скорлупа, предметы) — m/orb.js, мастерская в руках — m/bench.js, фоновые звуки — m/amb.js.
   Части файла: земля и расстановка · сетки · шейдеры · движок · управление · надписи, кнопки и карточки · вход и выход. */
(function(A){
const {sin,cos,PI,abs,max,min,sqrt,pow,exp,floor,hypot,atan2}=Math,TAU=PI*2;
let K=null,Z=null,W=null;/* K детали заставки, Z планеты, W открытый мир */
const rm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const T=(k,v)=>A.t(k,v),esc=A.esc;

/* ================= земля ================= */
const SZ=264,N=241,CW=[20,-70],DW=(l=>[-CW[0]/l,-CW[1]/l])(hypot(...CW)),PW=[CW[0]+DW[0]*14,CW[1]+DW[1]*14],EDGE=106;
const base=(x,z)=>-(x*x+z*z)/860;
let YW=0,HT=null;
const loc=(x,z)=>{const a=x-CW[0],b=z-CW[1];return[a*DW[0]+b*DW[1],a*DW[1]-b*DW[0]]};/* [к розе, вбок] от водопада */
function hgt(x,z){const{ns,ss,mix}=K,d=hypot(x,z);
  let h=base(x,z)+(ns(x*.028+40,3,z*.028+9)-.5)*8*ss(12,52,d)+(ns(x*.09+5,8,z*.09)-.5)*1.2*ss(4,16,d);
  const dp=hypot(x-PW[0],z-PW[1])+(ns(x*.25,1,z*.25)-.5)*3.2;h=mix(h,YW+.32,ss(22,12.5,dp)*.94);
  const[q,r]=loc(x,z),j=q+(ns(x*.2+3,2,z*.2)-.5)*3.4*ss(2.5,6,abs(r)),ar=abs(r)+(ns(x*.12,5,z*.12)-.5)*7;
  const c=ss(1.6,-2.2,j)*ss(25,14,ar)*ss(-36,-17,j);h=mix(h,YW+12.4+(ns(x*.15,7,z*.15)-.5)*1.4-ss(4.4,2.2,abs(r))*.7,c);
  if(j>-1)h=max(h,mix(-60,YW+.24+(ns(x*.3,4,z*.3)-.5)*.2,ss(10.2,11.2,dp)*ss(24,17,dp)));h=mix(h,YW-1.7,ss(11.2,6.5,dp));
  if(d>110)h-=pow(d-110,2)*.10;return max(-39.9,h)}
const bakeH=()=>{HT=new Float32Array(N*N);for(let j=0;j<N;j++)for(let i=0;i<N;i++)HT[j*N+i]=hgt((i/(N-1)-.5)*SZ,(j/(N-1)-.5)*SZ)};
function gnd(x,z){const u=max(0,min(N-1.001,(x/SZ+.5)*(N-1))),v=max(0,min(N-1.001,(z/SZ+.5)*(N-1))),i=u|0,j=v|0,f=u-i,g=v-j,a=j*N+i;return(HT[a]*(1-f)+HT[a+1]*f)*(1-g)+(HT[a+N]*(1-f)+HT[a+N+1]*f)*g}

/* места: планеты целей двумя кольцами вокруг розы, водопад оставляем открытым */
const PLN=[];(()=>{const wa=atan2(CW[0],-CW[1]);for(const[n,d,o]of[[7,25,.62],[11,45,.36],[15,68,.5]])for(let i=0;i<n;i++){const a=(i%2?-1:1)*(o+floor(i/2)*(TAU-.9)/n+(i%2?.12:0));let q=a-wa;q=atan2(sin(q),cos(q));if(d>30&&abs(q)<.42)continue;PLN.push([sin(a)*d,-cos(a)*d,3.5+((i*7+n)%5)*.24])}})();
/* грядки сада привычек: два ряда справа от розы */
const BED=Array.from({length:10},(_,i)=>[3.9+(i%5)*1.25+(i>4?.6:0),1.5-(i%5)*.16-(i>4?1.45:0)]);
const TEL=[-6.2,-5.4],BOOK=[6.6,-4.2];
let TREES=[],SHADE=[];
function plant(){const{rn,ns}=K;TREES=[];
  for(let k=0;k<900&&TREES.length<42;k++){const a=rn()*TAU,d=15+pow(rn(),.7)*84,x=sin(a)*d,z=-cos(a)*d,[q,r]=loc(x,z);
    if(hypot(x-PW[0],z-PW[1])<16||(q>-6&&q<8&&abs(r)<20)||(q<=-6&&q>-40&&abs(r)<5))continue;if(PLN.some(p=>hypot(p[0]-x,p[1]-z)<p[2]+3.6)||TREES.some(t=>hypot(t[0]-x,t[1]-z)<6.4))continue;
    if(abs(x)<7&&z<0&&z>-60)continue;
    const g=ns(x*.03+7,2,z*.03);TREES.push([x,z,.8+rn()*.75,rn()*TAU,g>.56?0:g>.40?1:2])}
  SHADE=[...TREES.map(t=>[t[0],t[1],2.9*t[2]]),[0,0,1],[...TEL,1],[...BOOK,1]]}

/* ================= сетки ================= */
function terrain(){const{mesh,ns,mix,mc,ss,cl}=K,m=mesh(),tx=new Uint8Array(N*N*4),s=SZ/(N-1);
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i/(N-1)-.5)*SZ,z=(j/(N-1)-.5)*SZ,a=j*N+i,h=HT[a],hx=HT[a+(i<N-1?1:0)]-HT[a-(i?1:0)],hz=HT[a+(j<N-1?N:0)]-HT[a-(j?N:0)],l=1/hypot(hx,2*s,hz),ny=2*s*l,d=hypot(x,z);
    const n1=ns(x*.06,1,z*.06),n2=ns(x*.55,4,z*.55),dp=hypot(x-PW[0],z-PW[1]);let sh=1;for(const q of SHADE){const e=hypot(q[0]-x,q[1]-z)/q[2];if(e<1.6)sh=min(sh,mix(.42,1,ss(.35,1.6,e)))}
    const wet=ss(YW+.42,YW+.10,h)*(dp<17?1:0),rock=ss(.80,.66,ny),rim=ss(100,112,d+n2*8);let c=mc([.13,.30,.10],[.30,.47,.15],n1*.7+n2*.3);
    c=mc(c,[.66,.55,.40],wet);c=mc(c,mc([.30,.27,.36],[.52,.47,.55],n2),rock);c=mc(c,mc([.33,.27,.62],[.56,.46,.78],n2),rim);
    const gd=mix(1,.80,(1-wet)*(1-rock)*(1-rim));K.vert(m,[x,h,z],[-hx*l,ny,-hz*l],[c[0]*sh*gd,c[1]*sh*gd,c[2]*sh*gd],0);
    const e=floor((h+40)/80*65535),g=(1-wet)*(1-rock)*(1-rim)*(hypot(x,z)<1?0:1);tx[a*4]=e>>8;tx[a*4+1]=e&255;tx[a*4+2]=g*255;tx[a*4+3]=cl((n1*.65+n2*.35)*sh)*254+1;
    if(i<N-1&&j<N-1&&hypot(x,z)<131)m.i.push(a,a+N,a+1,a+1,a+N,a+N+1)}
  return[m,tx]}
/* травинки: x,z в квадрате 0…1, случай, сторона, высота; место на земле считает шейдер */
function blades(n){const r=K.rn,v=new Float32Array(n*5*5),ix=new Uint16Array(n*9);for(let i=0,o=0;i<n;i++){const x=r(),z=r(),q=r(),b=i*5;for(const[s,t]of[[-1,0],[1,0],[-.8,.5],[.8,.5],[0,1]]){v[o++]=x;v[o++]=z;v[o++]=q;v[o++]=s;v[o++]=t}ix.set([b,b+1,b+2,b+1,b+3,b+2,b+2,b+3,b+4],i*9)}return{v,i:ix}}
/* цветы: стебель и пять лепестков; вершина = x,z,случай, (вбок, вверх, вдаль), что это */
function blooms(n){const r=K.rn,v=[],ix=[];let b=0;for(let i=0;i<n;i++){const x=r(),z=r(),q=r(),V=(a,h,d,k)=>{v.push(x,z,q,a,h,d,k);return b++};
  const s=V(-.05,0,0,0);V(.05,0,0,0);V(-.035,1,0,0);V(.035,1,0,0);ix.push(s,s+1,s+2,s+1,s+3,s+2);
  for(let k=0;k<5;k++){const a=k*TAU/5+q*6,c=cos(a),e=sin(a),p=V(0,1,0,1);for(const[l,w,h,q]of[[.50,.34,1.20,1.5],[.92,.36,1.26,1.8],[1.16,.0,1.14,2],[.92,-.36,1.26,1.8],[.50,-.34,1.20,1.5]])V(c*l-e*w,h,e*l+c*w,q);ix.push(p,p+1,p+5,p+1,p+2,p+5,p+2,p+4,p+5,p+2,p+3,p+4)}
  const p=V(-.2,1.16,-.2,3);V(.2,1.16,-.2,3);V(.2,1.16,.2,3);V(-.2,1.16,.2,3);ix.push(p,p+1,p+2,p,p+2,p+3)}return{v:new Float32Array(v),i:new Uint16Array(ix)}}
const tubeOf=(m,P,r,nu,nv,c,w)=>{const{surf,ad,nm,sb,cx}=K;surf(m,(u,v)=>{const o=P(v),t=nm(sb(P(min(1.01,v+.01)),o)),a=nm(cx(t,[.2,.1,1])),b=cx(t,a),k=typeof r==='function'?r(v):r;return ad(ad(o,a,cos(u*TAU)*k),b,sin(u*TAU)*k)},nu,nv,c,(u,v)=>P(v),w)};
function tree(leaves,fine){const{mesh,vert,rn,ad,nm,cx,mc,ns}=K,m=mesh(),B=[];
  const lean=v=>[.22*sin(v*2.2),v*2.5,.16*sin(v*3+1)-.13];tubeOf(m,lean,v=>.17*(1-v*.55)+.12*pow(1-v,6),8,9,(u,v)=>mc([.20,.12,.09],[.42,.28,.20],ns(u*9,v*14,1)*.8+v*.2),()=>0);
  for(let i=0;i<7;i++){const a=i*2.4,o=lean(.5+i*.07),e=[sin(a)*(1.15-i*.05),2.35+i*.27,cos(a)*(1.15-i*.05)];tubeOf(m,v=>[o[0]+(e[0]-o[0])*v,o[1]+(e[1]-o[1])*pow(v,.8),o[2]+(e[2]-o[2])*v],v=>.065*(1-v*.7),5,4,[.36,.24,.17],()=>0);B.push([e,.95+.25*(i%3)*.5])}
  B.push([[.1,3.5,0],1.25],[[-.25,4.25,.15],.85]);
  for(let i=0;i<leaves;i++){const[c,r]=B[i%B.length],d=nm([rn()-.5,(rn()-.42)*.9,rn()-.5]),q=.72+.34*rn(),p=[c[0]+d[0]*r*q,c[1]+d[1]*r*q*.82,c[2]+d[2]*r*q],n=nm(ad(ad(d,[0,.35,0]),nm([p[0],p[1]-3,p[2]]),.7)),s=nm(cx(ad(d,[rn()-.5,rn()-.5,rn()-.5],1.6),[.1,1,.3])),t=nm(ad(cx(s,d),d,.35)),z=(.08+rn()*.08)*(fine||1),o=ns(p[0]*1.4,p[1]*1.4,p[2]*1.4),l=.42+.42*max(0,min(1,(p[1]-2)/2.6))+.28*o+(q-.9)*.8,b=m.n,k=[l,l,l],w=.05+.05*rn();
    vert(m,ad(p,t,-z*1.5),n,k,w);vert(m,ad(p,s,z),n,k,w);vert(m,ad(p,t,z*1.7),n,[l*1.12,l*1.12,l*1.12],w);vert(m,ad(p,s,-z),n,k,w);m.i.push(b,b+1,b+2,b,b+2,b+3)}
  return m}
/* ядро под скорлупой: светится сквозь трещины */
function core(){const{mesh,globe,mc,ns}=K,m=mesh();globe(m,[0,0,0],.95,()=>0,d=>mc([1.05,.48,.12],[1.3,.85,.32],ns(d[0]*4,d[1]*4,d[2]*4)),20,14,1);return m}
function ringMesh(){const{mesh,vert}=K,m=mesh();for(let i=0;i<=72;i++){const a=i/72*TAU;for(const r of[1.42,1.62,1.95])vert(m,[cos(a)*r,0,sin(a)*r],[0,1,0],r>1.5&&r<1.7?[1,.86,.55]:[.85,.62,.36],0);if(i)for(const k of[0,1]){const b=(i-1)*3+k;m.i.push(b,b+3,b+1,b+1,b+3,b+4)}}return m}
/* скалы водопада и валуны в поле: шары, помятые шумом, сверху мох */
function rocks(){const{mesh,globe,ns,mc,ss,rn}=K,m=mesh();
  const one=(x,y,z,r,fy)=>{const s=rn()*90,o=m.n;globe(m,[0,0,0],1,d=>{const c=ns(d[0]*1.7+s,d[1]*1.7,d[2]*1.7),e=ns(d[0]*4+s,d[1]*4,d[2]*4);return(floor(c*5)/5*.55+c*.45-.5)*.75+(e-.5)*.16},d=>{const n=ns(d[0]*7+s,d[1]*7,d[2]*7),k=mc([.30,.27,.36],[.60,.55,.62],n),g=ss(.55,.85,d[1]+(n-.5)*.7);return mc(k,[.22,.38,.14],g)},18,13,1);for(let i=o;i<m.n;i++){const b=i*10;m.v[b]=x+m.v[b]*r;m.v[b+1]=y+m.v[b+1]*r*fy;m.v[b+2]=z+m.v[b+2]*r}};
  const at=(q,r)=>[CW[0]+DW[0]*q+DW[1]*r,CW[1]+DW[1]*q-DW[0]*r];
  for(let i=0;i<46;i++){const r=(i%2?1:-1)*(3.9+pow((i>>1)/23,1.1)*15+rn()),lv=(i*.381)%1,[x,z]=at(1.3+(1-lv)*2.6+rn(),r);one(x,YW+lv*11.2*(1-abs(r)/44),z,1.7+rn()*1.5,.8+rn()*.5)}
  for(let i=0;i<8;i++){const[x,z]=at(-.9,(i%4-1.5)*1.9);one(x,YW+1.5+(i>>2)*5.2,z,2.3,1.5)}
  for(let i=0;i<20;i++){const a=rn()*TAU,d=9.6+rn()*3.2,x=PW[0]+cos(a)*d,z=PW[1]+sin(a)*d;if(loc(x,z)[0]<3)continue;one(x,gnd(x,z)+.05,z,.25+rn()*.6,.65)}
  for(let i=0;i<34;i++){const a=rn()*TAU,d=14+rn()*82,x=cos(a)*d,z=sin(a)*d;if(hypot(x-PW[0],z-PW[1])<14)continue;one(x,gnd(x,z)+.04,z,.25+pow(rn(),3)*1.1,.7)}
  return m}
/* роза: стебель, листья, земля под колпаком */
function stem(){const{mesh,mc,ns}=K,{surf}=K,m=mesh(),H=K.HEAD,sx=y=>[.05*sin(y*2.6),y,.04*sin(y*3.4+1)-.034],x0=sx(H);
  tubeOf(m,v=>{const p=sx(v*H);return[p[0]-x0[0]*v,p[1],p[2]-x0[2]*v]},v=>.026-.006*v,8,24,(u,v)=>mc([.10,.25,.14],[.25,.46,.2],v),()=>0);
  const leaf=(y,az,L,w,dr)=>{const f=[sin(az),0,cos(az)],s=[cos(az),0,-sin(az)];surf(m,(u,v)=>{const q=(u-.5)*2,k=w*pow(sin(PI*min(1,v*.97+.015)),.8)*(1-v*.35),o=[f[0]*L*v,y+L*(.75*v-dr*v*v)-abs(q)*-.05*k/w-.02*sin(v*22)*abs(q)*.3,f[2]*L*v];return K.ad(o,s,q*k)},10,14,(u,v)=>mc([.12,.32,.16],[.38,.6,.27],abs(u-.5)<.06?1:.25+.5*v),{up:[f[0]*-.3,1,f[2]*-.3]})};
  leaf(.52,1.15,.52,.15,.5);leaf(.8,-1.75,.46,.13,.55);leaf(.34,-.1,.36,.1,.6);leaf(1.04,2.9,.34,.09,.6);
  for(let i=0;i<5;i++){const a=i*TAU/5+.3;surf(m,(u,v)=>{const q=(u-.5)*2,k=.055*(1-v)*(.5+v*1.5),r=.02+.17*sin(v*1.7),an=a+q*k/(r+.03);return[sin(an)*r,H-.05+.02*v-.1*v*v,cos(an)*r]},6,8,[.2,.42,.2],{up:[0,1,0]})}
  surf(m,(u,v)=>[sin(u*TAU)*v*.66,.02+.03*(1-v)*ns(u*20,v*9,1),cos(u*TAU)*v*.66],40,5,(u,v)=>mc([.16,.10,.07],[.13,.27,.09],v*v),{up:[0,1,0]});return m}
/* телескоп и книга дневника на камне */
function props(){const{mesh,mc}=K,{surf}=K,box=(m,c,s,col,ry,rx)=>{const cy=cos(ry||0),sy=sin(ry||0),cq=cos(rx||0),sq=sin(rx||0),R=p=>{const y=p[1]*cq-p[2]*sq,z=p[1]*sq+p[2]*cq;return[p[0]*cy+z*sy,y,z*cy-p[0]*sy]};for(let a=0;a<3;a++)for(const e of[-1,1]){const n=[0,0,0];n[a]=e;const b=m.n;for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const p=[0,0,0];p[a]=e*s[a];p[(a+1)%3]=i*s[(a+1)%3];p[(a+2)%3]=j*s[(a+2)%3];const q=R(p);K.vert(m,[q[0]+c[0],q[1]+c[1],q[2]+c[2]],R(n),col,0)}m.i.push(b,b+1,b+2,b,b+2,b+3)}};
  const t=mesh(),br=(u,v)=>mc([.62,.38,.12],[1,.80,.38],.5+.5*sin(v*40)*.25+.3*u);for(let i=0;i<3;i++){const a=i*TAU/3+.4;tubeOf(t,v=>[sin(a)*.42*(1-v),v*1.0,cos(a)*.42*(1-v)],.028,8,3,[.34,.20,.12],()=>0)}
  const ax=[.30,.52,-.80],P=k=>[ax[0]*k,1.06+ax[1]*k,ax[2]*k];for(const[a,b,r]of[[-.52,-.40,.045],[-.42,.02,.062],[0,.52,.082],[.50,.60,.10]])tubeOf(t,v=>P(a+(b-a)*v),r,16,4,br,()=>0);
  surf(t,(u,v)=>{const q=P(.598),r=.09*v,s=[.936,0,.351],w=[.183,.843,.505];return[q[0]+(s[0]*cos(u*TAU)+w[0]*sin(u*TAU))*r,q[1]+w[1]*sin(u*TAU)*r,q[2]+(s[2]*cos(u*TAU)+w[2]*sin(u*TAU))*r]},16,2,[.35,.55,.9],[0,0,0]);
  const b=mesh();K.globe(b,[0,.30,0],.5,d=>(K.ns(d[0]*2+3,d[1]*2,d[2]*2)-.5)*.5,d=>mc([.34,.31,.40],[.62,.57,.64],K.ns(d[0]*7,d[1]*7,d[2]*7)),20,14,1);
  box(b,[0,.84,0],[.40,.025,.28],[.48,.08,.12],0,.35);for(const s of[-1,1])surf(b,(u,v)=>{const x=s*u*.37,y=.07*sin(u*PI*.9)+.015,z=(v-.5)*.5;return[x,.87+y*cos(.35)-z*sin(-.35)*-1,z*cos(.35)+y*sin(.35)]},12,3,(u,v)=>(v*3%1>.2?mc([.98,.92,.78],[.90,.80,.62],u<.08?1:0):[.9,.84,.7]),{up:[0,1,.3]});return[t,b]}
function pondM(){const{mesh,vert}=K,m=mesh();vert(m,[PW[0],YW,PW[1]],[0,1,0],[1,1,1],0);for(let r=1;r<=6;r++)for(let i=0;i<=40;i++){const a=i/40*TAU;vert(m,[PW[0]+cos(a)*r*2.7,YW,PW[1]+sin(a)*r*2.7],[0,1,0],[1,1,1],0);if(i){const b=m.n-1;if(r===1)m.i.push(0,b-1,b);else m.i.push(b-1,b,b-42,b,b-41,b-42)}}return m}
const HF=12.2;
function fallM(){const{mesh,vert}=K,m=mesh();for(let j=0;j<=44;j++)for(let i=0;i<=16;i++){const u=i/8-1,v=j/44,s=max(0,(v-.24)/.76),q=v<.24?-10+v/.24*10.4:.4+s*2.5,w=(2.9+s*.5+.25*sin(v*9+u*2)),r=u*w,y=YW+HF-s*s*(HF+.1)+(v<.24?.0:.0)-u*u*.18+.05*sin(u*8);vert(m,[CW[0]+DW[0]*(q+.35*(1-u*u))+DW[1]*r,y,CW[1]+DW[1]*(q+.35*(1-u*u))-DW[0]*r],[DW[0],.3,DW[1]],[u,v,s],0);if(i&&j){const b=m.n-1;m.i.push(b-18,b-17,b-1,b-17,b,b-1)}}return m}

/* ================= шейдеры ================= */
const CM=`precision highp float;uniform vec3 S,S0,LC,AC,GC,ZC,HC,SC,E;uniform float T,G,FG,DL;uniform vec3 SN;uniform vec4 SE;
vec3 tone(vec3 c){c*=1.12;c=c*(1.+c*.12)/(1.+c*.42);return sqrt(clamp(c,0.,1.));}
float hh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
/* шум берём из картинки 256×256 (NO): одно чтение вместо восьми хешей, телефону втрое легче; G = R со сдвигом (37,17), это следующий слой по z */
uniform sampler2D NO;float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture2D(NO,(i+f+.5)/256.).r;}
float v3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 t=texture2D(NO,(i.xy+vec2(37.,17.)*i.z+f.xy+.5)/256.).rg;return mix(t.x,t.y,f.z);}
vec3 skyl(vec3 d){float y=max(d.y,0.),k=max(dot(d,S0),0.);vec3 c=mix(HC,ZC,1.-exp(-y*3.4));c+=SC*(pow(k,5.)*.45*(1.-y*.8)+pow(k,60.)*.55);return mix(c,ZC*.55+HC*.12,smoothstep(0.,-.5,d.y));}
vec3 fog(vec3 c,vec3 p){vec3 d=p-E;float l=length(d);return mix(c,skyl(d/l),1.-exp(-pow(l*FG,1.6)));}
float csh(vec2 p){float n=vn(p*.035+T*vec2(.05,.03))*.65+vn(p*.09+T*vec2(.08,.03))*.35;return mix(1.,.50,smoothstep(.48,.68,n)*DL);}
vec3 lit(vec3 b,vec3 n,vec3 p){float l=smoothstep(-.35,1.,dot(n,S));return b*(l*LC*csh(p.xz)+mix(GC,AC,n.y*.5+.5));}
/* тени-пятна под планетами, тобой и лисом (SH: x, z, радиус, сила) и тёплый свет ёлки и розы ночью */
uniform vec4 SH[6];float shd(vec2 p){float s=1.;for(int i=0;i<6;i++){vec4 h=SH[i];if(h.w>0.)s*=1.-h.w*smoothstep(h.z*1.25,h.z*.35,length(p-h.xy));}return s;}
uniform vec4 LP[6];vec3 glow(vec2 p){vec2 e=p-SN.xy;vec3 l=vec3(0.);for(int i=0;i<6;i++){vec4 h=LP[i];if(h.w>0.){vec2 a=p-h.xy;l+=h.w*exp(-dot(a,a)/(h.z*h.z))*vec3(1.75,.98,.42);}}return (1.-DL)*(l+SN.z*exp(-dot(e,e)/70.)*vec3(1.35,.70,.30)+exp(-dot(p,p)/6.)*vec3(1.1,.36,.40));}
/* снег: сугроб вокруг ёлки (SN.xy) и редкие пятна по полю */
float snow(vec2 p){if(SN.z<=0.)return 0.;float d=length(p-SN.xy);return SN.z*clamp(smoothstep(12.5,6.,d+(vn(p*.45)-.5)*7.)+.75*smoothstep(.60,.74,vn(p*.10+60.)*.8+vn(p*.6)*.2)*smoothstep(4.,9.,length(p)),0.,1.);}
vec2 gust(vec2 p){float w=sin(dot(p,vec2(.22,.31))-T*2.1)+.6*sin(dot(p,vec2(.61,-.27))-T*2.9);float f=sin(T*4.6+p.x*2.7+p.y*1.9);return normalize(vec2(1.,.45))*(G*(.55+.35*w)+.10*f*(.35+G));}
`;
const HM=`uniform sampler2D HM;vec4 tx(vec2 i){return texture2D(HM,(i+.5)/${N}.);}float th(vec4 t){return(t.r*65280.+t.g*255.)/65535.*80.-40.;}
vec3 land(vec2 p){vec2 g=clamp((p/${SZ}.+.5)*${N-1}.,0.,${N-1}.001),i=floor(g),f=g-i;vec4 a=tx(i),b=tx(i+vec2(1.,0.)),c=tx(i+vec2(0.,1.)),d=tx(i+1.);return mix(mix(vec3(th(a),a.ba),vec3(th(b),b.ba),f.x),mix(vec3(th(c),c.ba),vec3(th(d),d.ba),f.x),f.y);}`;
const VSo=CM+`attribute vec3 a,n,c;attribute float w;uniform mat4 M;uniform vec4 O;uniform mat3 R;uniform vec3 C1,C2;varying vec3 N,C,P,L;varying float K;
void main(){L=a;mat3 r=R;vec3 p=r*a*O.w+O.xyz;if(w>0.){vec2 g=gust(p.xz);float e=w*O.w;p.xz+=g*e*3.2;p.y+=sin(T*5.+a.x*9.+a.z*7.)*e*(.3+G)*.5;}N=r*n;C=c*(w>.001?C2:w<0.?C1:vec3(1.));P=p;K=w;gl_Position=M*vec4(p,1.);}`;
const FSo=CM+`varying vec3 N,C,P,L;varying float K;uniform float X,B,DT;void main(){vec3 n=normalize(N),v=normalize(E-P);if(K>.001&&X>.5&&dot(n,v)<-.3)n=-n;vec3 b=C*C;
if(X<.5){/* луг: пятна света, проплешины посуше, полосы травы и цветочные россыпи, которые видно и с высоты */
float l=length(P-E),q=vn(P.xz*3.1)*.6+vn(P.xz*11.)*.4,g=smoothstep(.02,.09,C.g-max(C.r,C.b)),a=vn(P.xz*.085+3.),e=vn(P.xz*.31+11.),far=smoothstep(14.,70.,l);
vec3 w=mix(vec3(.050,.155,.030),vec3(.205,.335,.060),smoothstep(.25,.80,a*.6+e*.4));w=mix(w,vec3(.36,.36,.10),smoothstep(.66,.92,vn(P.xz*.13+40.))*.45);w*=SE.rgb*SE.rgb;w*=.62+.76*q;w*=mix(1.,.72+.56*vn(vec2(dot(P.xz,vec2(.8,.6))*7.,dot(P.xz,vec2(-.6,.8))*1.3)),.6);
vec2 c2=floor(P.xz*1.35),f2=fract(P.xz*1.35)-.5;float r=hh(c2),m=smoothstep(.50,.72,vn(P.xz*.075+108.5));vec2 o2=vec2(hh(c2+7.),hh(c2+19.))-.5;float s2=smoothstep(.20,.12,length(f2-o2*.55))*step(.58,r)*m*smoothstep(120.,30.,l);vec3 fc=r<.72?vec3(.95,.30,.48):r<.84?vec3(.98,.86,.80):r<.93?vec3(.96,.60,.12):vec3(.46,.28,.85);
b=mix(b*(.72+.56*q),mix(b*(.72+.56*q),w*mix(.85,1.25,far)*mix(.55,1.,smoothstep(.05,.22,C.g)),.85),g);b=mix(b,fc,s2*g*far*.9);float sw=snow(P.xz)*smoothstep(.55,.8,n.y)*smoothstep(.0,.05,g+.02);b=mix(b,vec3(.54,.60,.72)*(.86+.2*q),sw*.94);}
else if(SN.z>0.&&K>=0.)b=mix(b,vec3(.74,.80,.92),smoothstep(.62,.95,n.y)*SN.z*(K>.02?.45:.62)*step(.5,DT+K*30.));
if(DT>0.&&K<=0.){vec3 z=L*DT;float q=v3(z),e=v3(z*2.7+3.),f=v3(z*7.);b*=.40+.55*q+.50*e+.30*f;n=normalize(n+(vec3(e,v3(z*2.7+9.),v3(z*2.7+15.))-.5)*.75+(vec3(f,v3(z*7.+4.),q)-.5)*.35);}
vec3 c=lit(b,n,P);if(X<.5)c=c*shd(P.xz)+b*glow(P.xz);else c+=b*glow(P.xz)*.45*step(P.y,9.);if(K>.001)c+=b*LC*pow(max(dot(-v,S),0.),4.)*.9;c+=b*B;float f=pow(1.-max(dot(n,v),0.),3.);if(K<.001&&X>.5)c+=f*AC*.35;gl_FragColor=vec4(tone(fog(c,P)),1.);}`;
/* тела: KD 1 принц, 2 лис, 0 рука */
const VSc=CM+`attribute vec3 a,n,c;attribute float w;uniform mat4 M,H,J;uniform float Y,KD,LG;varying vec3 N,C,P;varying float K;
void main(){vec3 p=a;if(KD<.5)p.y-=max(0.,-1.1-a.y)*9.;if(KD>1.5){if(w>1.5){float q=smoothstep(.55,1.5,a.x);p.z+=q*(.10+.16*sin(T*Y))*1.4;p.y-=q*.22*sin(T*Y+.6);}}
else if(KD>.5){if(w>1.5){float q=max(0.,-a.x-.35);p+=q*vec3(0.,(.16+G*.2)*sin(T*4.2+a.x*1.7),(.13+G*.2)*sin(T*5.1+a.x*2.1));}else if(w<.5&&a.z<2.7){float q=smoothstep(2.7,1.5,a.z)*sign(a.x)*LG;p.y+=q*(2.7-a.z)*.42;p.z+=max(0.,q)*.45;}}
mat4 g=(w>.5&&w<1.5)?J:H;vec4 o=g*vec4(p,1.);N=mat3(g[0].xyz,g[1].xyz,g[2].xyz)*n;C=c;P=o.xyz;K=w;gl_Position=M*o;}`;
const FSc=CM+`varying vec3 N,C,P;varying float K;uniform float X;void main(){vec3 n=normalize(N),v=normalize(E-P);vec3 b=C*C*mix(1.,.62,X),c=lit(b,n,P);float f=pow(1.-max(dot(n,v),0.),3.);c+=f*(AC*.55+LC*.12)*(.4+b);c+=b*vec3(.5,.12,.06)*smoothstep(.35,-.35,dot(n,S))*.35*LC*X;gl_FragColor=vec4(tone(X>.5?c:fog(c,P)),1.);}`;
/* трава: квадрат LL метров едет вместе с тобой, травинки остаются на своих местах */
const VSg=CM+HM+`attribute vec3 a;attribute vec2 b;uniform mat4 M;uniform vec4 L;uniform vec3 PP;uniform vec2 BD[10];varying vec3 C,P;varying float K;
void main(){vec2 c=E.xz,p=c+mod(a.xy*L.x+vec2(L.w)-c,L.x)-L.x*.5;vec3 h=land(p);float d=length(p-c)/L.x,r=a.z,q=fract(r*17.31),s=fract(r*91.7);
float k=step(.55,h.y+q*.25)*(1.-smoothstep(.36,.49,d))*smoothstep(L.z,L.z*1.5+.001,length(p-c)+q*2.*L.z);if(length(p-vec2(6.7,.6))<5.)for(int i=0;i<10;i++)k*=smoothstep(.34,.60,length(p-BD[i]));float sw=snow(p);k*=1.-.62*sw;float tall=.55+.9*vn(p*.23+7.);
float H=L.y*(.55+.75*q)*tall*k;float an=r*61.;vec2 f=vec2(cos(an),sin(an)),sd=vec2(-f.y,f.x);float t=b.y;
vec2 g=gust(p)*1.25+f*(.18+.42*s);vec2 u=p-PP.xz;float o=length(u);g+=u/max(o,.05)*smoothstep(.75,.15,o)*1.4*step(abs(PP.y-h.x),1.);float m=length(g);g*=min(1.,1.1/max(m,.001));m=min(m,1.1);
vec3 z=vec3(p.x,h.x-.02,p.y);z.xz+=g*H*t*t*.75+sd*b.x*(.0062+.0040*q)*L.x*.055*(1.-t*.25);z.y+=H*t*(1.-.32*m*m*t);
vec3 dk=mix(vec3(.055,.165,.045),vec3(.13,.27,.07),h.z),li=mix(vec3(.17,.43,.12),vec3(.47,.64,.22),clamp(h.z*.8+s*.35,0.,1.));li=mix(li,vec3(.78,.70,.38),step(.94,s)*.5);li*=SE.rgb;dk*=mix(vec3(1.),SE.rgb,.7);vec3 e=mix(dk,li,t*(.35+.65*t));e=mix(e,vec3(.70,.76,.86),sw*(.55+.4*t));
vec3 n=normalize(vec3(f.x*.35+g.x*.3,1.,f.y*.35+g.y*.3)),v=normalize(E-z);C=lit(e*e,n,z);C+=e*e*LC*t*pow(max(dot(-v,S),0.),3.)*1.5;C+=LC*.028*t*smoothstep(.55,1.,m)*DL;C=C*shd(p)+e*e*glow(p);P=z;K=t;gl_Position=k<.02?vec4(2.,2.,2.,1.):M*vec4(z,1.);}`;
const FSg=CM+`varying vec3 C,P;varying float K;void main(){gl_FragColor=vec4(tone(fog(C,P)),1.);}`;
const VSf=CM+HM+`attribute vec3 a;attribute vec4 b;uniform mat4 M;uniform vec4 L;varying vec3 C,P;varying float K;
void main(){vec2 c=E.xz,p=c+mod(a.xy*L.x-c,L.x)-L.x*.5;vec3 h=land(p);float d=length(p-c)/L.x,r=a.z,q=fract(r*17.31),s=fract(r*91.7),fl=vn(p*.075+108.5);float k=step(snow(p),.35)*step(.6,h.y)*(1.-smoothstep(.36,.49,d))*step(.62-fl*.55,q);
float H=(.20+.26*s)*k,z=(.040+.036*fract(r*7.7))*k;vec2 g=gust(p)*.55;float t=min(b.y,1.);float an=r*50.;vec2 cs=vec2(cos(an),sin(an));vec2 o=vec2(b.x*cs.x-b.z*cs.y,b.x*cs.y+b.z*cs.x);
vec3 w=vec3(p.x,h.x-.01,p.y);w.xz+=g*H*t*t+o*(b.w<.5?.11*k:z);w.y+=H*t+(b.y-1.)*step(1.,b.y)*z+(b.w>.5?(b.x*.45*sin(r*30.)+b.z*.45*cos(r*30.))*z:0.);
float u=fract(vn(p*.05+3.)*2.3+q*.55);vec3 pc=u<.28?vec3(.98,.56,.70):u<.52?vec3(1.,.95,.90):u<.70?vec3(.99,.77,.32):u<.86?vec3(.70,.52,.92):vec3(.93,.25,.24);
vec3 e=b.w<.5?vec3(.24,.42,.14):b.w>2.5?vec3(1.,.74,.20):mix(pc*.62,pc,smoothstep(1.,1.8,b.w));C=(lit(e*e,vec3(0.,1.,0.),w)+e*e*LC*.22)*shd(p)+e*e*glow(p);P=w;K=0.;gl_Position=k<.02?vec4(2.,2.,2.,1.):M*vec4(w,1.);}`;
const VSs=`attribute vec2 a;varying vec2 q;void main(){q=a;gl_Position=vec4(a,.9999,1.);}`;
const FSs=CM+`varying vec2 q;uniform vec3 X,Y,Z;uniform float NT;float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*vn(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
void main(){vec3 d=normalize(Z+X*q.x+Y*q.y),c=skyl(d);float y=d.y;
/* ночью: млечный путь и луна */
if(y>-.15){float m=fbm(d.xz*3.+d.y*2.)*smoothstep(.55,.0,abs(dot(d,normalize(vec3(.6,.35,-.7)))))*smoothstep(-.12,.12,y);c+=vec3(.10,.07,.20)*m*NT;
vec3 ld=-S0;float k=dot(d,ld);if(k>.9968){vec2 u=vec2(dot(d,normalize(cross(ld,vec3(0.,1.,0.)))),d.y-ld.y)*13.;float r=(1.-k)/.0032,e=vn(u*3.+4.)*.6+vn(u*8.)*.4;c=mix(c,vec3(1.,.93,.76)*(.62+.5*e)*sqrt(max(0.,1.-r*.6)),smoothstep(1.,.93,r)*smoothstep(-.1,.05,y));}c+=vec3(.45,.45,.75)*pow(max(k,0.),180.)*.4*NT;}
float s=dot(d,S0);c+=vec3(3.,2.4,1.5)*smoothstep(.99925,.9996,s)*step(-.06,y);
if(y>.0){vec2 u=d.xz/(y+.16);float f=fbm(u*.85+T*vec2(.010,.006)),g=fbm(u*.85+S0.xz*.14+T*vec2(.010,.006)),o=smoothstep(.47,.78,f)*smoothstep(.0,.22,y)*(1.-.5*NT);vec3 b=mix(AC*.9+LC*.42,LC*.72+AC*.7,clamp((f-g)*3.+.55,0.,1.));b+=SC*pow(max(s,0.),3.)*.5;c=mix(c,b*.86,o*.88);}
/* под землёй море облаков: край мира не обрывается в пустоту */
else{vec2 u=d.xz/(.10-y)*.55;float f=fbm(u+T*vec2(.008,.005)),g=fbm(u+S0.xz*.16+T*vec2(.008,.005)),o=smoothstep(.36,.60,f)*smoothstep(-.005,-.13,y);vec3 b=mix(AC*.80+LC*.22,LC*.66+AC*.72,clamp((f-g)*3.2+.5,0.,1.));c=mix(c,b*mix(.92,.70,NT),o*.94);}
gl_FragColor=vec4(tone(c)+(hh(gl_FragCoord.xy)-.5)*.012,1.);}`;
const VSw=CM+`attribute vec3 a,n,c;attribute float w;uniform mat4 M;varying vec3 C,P;void main(){P=a;C=c;gl_Position=M*vec4(a,1.);}`;
const FSw=CM+HM+`varying vec3 C,P;void main(){float d=YWX-land(P.xz).x;if(d<-.02)discard;vec2 p=P.xz,fp=vec2(${(CW[0]+DW[0]*3).toFixed(2)},${(CW[1]+DW[1]*3).toFixed(2)});float r=length(p-fp);vec2 rd=(p-fp)/max(r,.1);
vec2 n=(vec2(vn(p*1.7+T*.6),vn(p*1.7-T*.5+9.))-.5)*.30+(vec2(vn(p*4.3-T*1.1),vn(p*4.3+T*.9+5.))-.5)*.16+rd*cos(r*2.6-T*4.5)*.20*exp(-r*.13);vec3 N=normalize(vec3(n.x,1.,n.y)),v=normalize(E-P),R=reflect(-v,N);R.y=abs(R.y);
float f=.05+.95*pow(1.-max(dot(N,v),0.),4.);vec3 dp=mix(vec3(.20,.55,.52),vec3(.03,.17,.26),smoothstep(.0,1.3,d))*(LC*.38+AC*.5);vec3 c=mix(dp,skyl(R),f*.85);c+=LC*pow(max(dot(R,S),0.),140.)*2.2;
float e=smoothstep(.16,.0,d+.05*sin(T*1.3+p.x*2.))+smoothstep(4.6,1.2,r+vn(p*2.5-T*1.6)*2.6)*.9;c=mix(c,(LC*.55+AC*.7)*.9,clamp(e,0.,1.)*.75);gl_FragColor=vec4(tone(fog(c,P)),mix(.80,1.,clamp(f+e,0.,1.)));}`;
const FSl=CM+`varying vec3 C,P;void main(){float u=C.x,v=C.y,s=C.z;float y=sqrt(s)*3.2+v*2.;float a=vn(vec2(u*9.,y*2.2-T*3.1))*.55+vn(vec2(u*23.+4.,y*3.4-T*4.4))*.45,b=vn(vec2(u*4.,y-T*2.2));float th=vn(vec2(u*38.+vn(vec2(u*6.,y))*2.,y*1.1-T*3.6)),bn=vn(vec2(u*3.+9.,y*.8-T*1.5));vec3 w=(LC*.36+AC*.62);vec3 c=mix(vec3(.16,.46,.62)*w,vec3(.96,1.,1.04)*w,smoothstep(.34,.80,a*.62+th*.34+.16*s));c*=(.74+.36*bn)*mix(1.,.72,u*u);c+=w*.55*smoothstep(.80,1.,s);
float al=smoothstep(1.,.80,abs(u)+(a-.5)*.35*(s+.2))*mix(.80,.94,b);c+=SC*.10;gl_FragColor=vec4(tone(fog(c,P)),al);}`;
/* лепестки на ветру (KD 0) и бабочки (KD 1) */
const VSa=CM+HM+`attribute vec4 a;attribute vec2 b;uniform mat4 M;uniform float KD,GP;varying vec4 C;varying vec2 q;
void main(){float r=a.w;vec3 p;vec3 o;q=b;if(KD<.5){vec3 L=vec3(26.,9.,26.);vec3 w=a.xyz*L+vec3(GP*(1.+r*.5),-T*(.35+r*.3),GP*.45);w.xz+=sin(T*1.3+r*40.)*.5;p=E+mod(w-E,L)-L*.5;float an=T*(2.+r*3.)+r*30.;vec3 x=vec3(cos(an),sin(an*.7)*.6,sin(an)),y=normalize(cross(x,vec3(.3,1.,.2)));o=(x*b.x+y*b.y*1.4)*(.030+.022*r);C=vec4(mix(mix(vec3(1.,.62,.72),vec3(1.,.90,.88),fract(r*9.7)),mix(vec3(1.,.42,.10),vec3(1.,.80,.22),fract(r*9.7)),SE.w)*(LC*.55+AC*.6),max(smoothstep(.45,.9,G),SE.w*step(.55,fract(r*5.3)))*(1.-smoothstep(9.,13.,length(p-E))));}
else if(KD>1.5){vec3 L=vec3(24.,12.,24.);vec3 w=a.xyz*L+vec3(GP*(.5+r*.3),-T*(.75+r*.55),GP*.2);w.xz+=sin(vec2(T*.7+r*40.,T*.6+r*71.))*.6;p=E+mod(w-E,L)-L*.5;float l=length(p-E);vec3 x=normalize(cross(p-E,vec3(0.,1.,0.))),y=vec3(0.,1.,0.);o=(x*b.x+y*b.y)*(.012+.016*r)*(1.+l*.05);C=vec4(min(vec3(1.),(LC*.5+AC*.9)),.92*smoothstep(.5,1.6,l)*(1.-smoothstep(9.,12.,l))*step(land(p.xz).x,p.y));}
else{vec2 L=vec2(34.);vec2 w=a.xy*L+vec2(sin(T*.31+r*20.),cos(T*.27+r*33.))*4.+vec2(sin(T*1.1+r*9.),cos(T*.9+r*5.))*.9;vec2 g=E.xz+mod(w-E.xz,L)-L*.5;p=vec3(g.x,land(g).x+.55+.4*sin(T*1.7+r*11.)+r*.5,g.y);float an=T*.6+r*40.+sin(T*.9+r*7.),f=abs(sin(T*(9.+r*3.)+r*9.))*1.25;vec2 dr=vec2(cos(an),sin(an));vec3 sd=vec3(-dr.y*cos(f),sin(f),dr.x*cos(f));sd.xz*=sign(b.x);o=(sd*abs(b.x)*.105+vec3(dr.x,0.,dr.y)*b.y*.07);float h=fract(r*7.3);C=vec4((h<.35?vec3(1.,.72,.25):h<.7?vec3(.55,.70,1.):vec3(1.,.62,.78))*(LC*.6+AC*.6),DL*step(-14.,-length(p-E)));}
gl_Position=C.a<.02?vec4(2.,2.,2.,1.):M*vec4(p+o,1.);}`;
const FSa=CM+`varying vec4 C;varying vec2 q;uniform float KD;void main(){float d=KD<.5?length(vec2(q.x*(1.+.35*q.y),q.y)):length(vec2(abs(q.x)*1.25-.62,q.y*.95-.12*sign(q.y)));if(KD>1.5){float s=smoothstep(1.,.35,length(q));gl_FragColor=vec4(tone(C.rgb),1.)*C.a*s;return;}if(d>(KD<.5?1.:.72))discard;vec3 c=C.rgb*(KD<.5?1.-.25*d:mix(1.,.25,smoothstep(.5,.72,d)));gl_FragColor=vec4(tone(c*c*1.1),1.)*C.a;}`;
/* ================= движок ================= */
/* цвета неба и света по высоте солнца: [синус высоты, зенит, горизонт, сияние у солнца, свет, рассеянный сверху, отблеск снизу] */
const DAY=[[-.35,[.010,.014,.062],[.034,.032,.115],[0,0,0],[.21,.27,.54],[.135,.165,.37],[.05,.07,.11]],[-.12,[.03,.03,.14],[.21,.09,.24],[.28,.08,.08],[.22,.22,.42],[.19,.19,.40],[.07,.08,.12]],
 [.02,[.10,.10,.32],[.86,.37,.34],[1,.42,.15],[1.0,.56,.36],[.42,.33,.52],[.20,.15,.17]],[.20,[.13,.25,.58],[.95,.68,.54],[.85,.50,.24],[1.75,1.22,.80],[.45,.47,.68],[.24,.22,.16]],[.55,[.10,.32,.78],[.60,.77,.94],[.42,.36,.26],[1.95,1.74,1.42],[.48,.60,.86],[.25,.28,.17]]];
const PC=[[.66,.56,1],[1,.62,.74],[.42,.80,.82],[1,.78,.42],[.58,.74,1],[1,.60,.46]],PG=[[1,1,1],[1.05,.95,.9],[.8,1.1,1.05],[1.2,1.05,.7],[.85,1.05,1.2],[1.1,.95,.8]],LF=[[1.16,.62,.80],[.52,.86,.30],[1.35,.92,.32]];/* камень, трава, крона: розовая, зелёная, золотая */

function start(host){
  const{ad,sb,dt,cx,nm,mix,cl,ss,rot,mul,m4,HEAD,PK,petals,glk,boy}=K;
  const cv=document.createElement('canvas');cv.setAttribute('role','img');cv.setAttribute('aria-label',T('w_cv'));cv.tabIndex=0;host.prepend(cv);
  const g=cv.getContext('webgl',{antialias:true,alpha:false,powerPreference:'high-performance'});if(!g||!g.getParameter(g.MAX_VERTEX_TEXTURE_IMAGE_UNITS)){host.remove();return null}
  const{prog,buf,attr,up,OB}=glk(g),small=innerWidth<900||matchMedia('(pointer:coarse)').matches;
  let X={},me={},pr=0,fx=0,hd=0,ready=0,dead=0,raf=0,qual=small?1:3,dp=min(devicePixelRatio||1,small?1.35:1.6),fixQ=0;
  /* устройство уже подобрало себе качество в прошлый раз: начинаем с него, раз в неделю пробуем заново лучшее */
  try{const m=JSON.parse(localStorage.getItem('moy2027.gq'));if(m&&Date.now()-m.t<6048e5&&m.q>=0&&m.d>.3){qual=min(qual,m.q);dp=min(dp,m.d)}}catch(e){}
  const fs=buf(new Float32Array([-1,-1,3,-1,-1,3]));let rb,rx,rn_,hm,gb=[],fb,ab,starB,starN;
  const SP=[['a',3],['s',4],['c',4]],QD=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]],add=(a,p,z,w,c)=>{for(const[x,y]of QD)a.push(p[0],p[1],p[2],x,y,z,w,c[0],c[1],c[2],c[3])},dyn=g.createBuffer();
  const kitF=(f,x)=>f.replace(K.LIT,CM).replace('uniform vec3 E;','').replace(/uniform float B,F;/,'uniform float B,F;').replace(/gl_FragColor=vec4\(tone\(c\),1\.\);/,'gl_FragColor=vec4(tone(fog(c*(.12+.88*DL)+c*LC*.12,P)),1.);');
  /* шаги сборки: по одному за кадр, пока на экране подложка */
  {const n=256,d=new Uint8Array(n*n*4),r=new Uint8Array(n*n);let z=20270101;for(let i=0;i<n*n;i++){z^=z<<13;z^=z>>>17;z^=z<<5;r[i]=z>>>24}for(let j=0;j<n;j++)for(let i=0;i<n;i++){const k=(j*n+i)*4;d[k]=r[j*n+i];d[k+1]=r[((j+17)%n)*n+(i+37)%n];d[k+3]=255}g.activeTexture(g.TEXTURE3);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGBA,n,n,0,g.RGBA,g.UNSIGNED_BYTE,d);for(const k of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,k,g.LINEAR);g.activeTexture(g.TEXTURE0)}
  const steps=[()=>{YW=0;YW=base(...PW)-.9;plant();bakeH()},()=>{const[m,t]=terrain();me.land=up(m);hm=g.createTexture();g.bindTexture(g.TEXTURE_2D,hm);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,N,N,0,g.RGBA,g.UNSIGNED_BYTE,t);for(const[k,v]of[[g.TEXTURE_MIN_FILTER,g.NEAREST],[g.TEXTURE_MAG_FILTER,g.NEAREST],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v)},
   ()=>{X.sky=prog(VSs,FSs);X.obj=prog(VSo,FSo)},()=>{X.chr=prog(VSc,FSc);X.grass=prog(VSg,FSg);X.flw=prog(VSf,FSg)},()=>{X.wat=prog(VSw,FSw.replace('YWX',YW.toFixed(3)));X.fall=prog(VSw,FSl);X.air=prog(VSa,FSa)},
   ()=>{X.pl=prog(CM+Z.VS,CM+Z.FS);X.plg=prog(CM+Z.VSg,FSg);X.plf=prog(CM+Z.VSf,FSg)},()=>{X.spr=prog('spr');X.rose=prog('rose',kitF(K.FS.rose));X.gls=prog('obj',kitF(K.FS.gls))},
   ()=>{const n=A.MOD.ny;if(n&&n.on()){NY=n;me.fir=up(n.fir(small));me.toys=up(n.balls());me.ball=up(n.ball());me.nst=up(n.star());me.gift=up(n.gifts())}{const a=[];for(let i=0;i<1100;i++){const s=[K.rn(),K.rn(),K.rn(),K.rn()];for(const[x,y]of QD)a.push(...s,x,y)}sb_=buf(new Float32Array(a))}},()=>{me.tree=up(tree(small?1900:3900));me.tree2=up(tree(small?6500:13500,small?.62:.50))},()=>{me.rock=up(rocks())},()=>{const b=(n,k)=>{const o=Z.ball(n);me[k]={b:buf(o.v),i:buf(o.i,g.ELEMENT_ARRAY_BUFFER),n:o.i.length}};Z.init();b(small?73:97,'orb');b(33,'orb2');me.ring=up(ringMesh());me.shell=up(Z.shell());me.core=up(core())},()=>{const m=Z.puts();for(const k in m)me[k]=up(m[k])},()=>{const m=Z.blooms5();for(const k in m)me[k]=up(m[k])},()=>{FAR.forEach((f,i)=>{const D=Z.gen(i*97+11,f[5]);D.C=PC[i%PC.length];f.D=D;dress(D)})},()=>{me.stem=up(stem());const[a,b]=props();me.tel=up(a);me.book=up(b);me.glass=up(K.glass())},
   ()=>{me.pond=up(pondM());me.fall=up(fallM());const{rv,ri}=petals();rb=buf(new Float32Array(rv));rx=buf(new Uint16Array(ri),g.ELEMENT_ARRAY_BUFFER);rn_=ri.length},
   ()=>{const b=blades(13000);gb.push({b:buf(b.v),i:buf(b.i,g.ELEMENT_ARRAY_BUFFER),n:b.i.length})},()=>{const b=blades(13000);gb.push({b:buf(b.v),i:gb[0].i,n:b.i.length})},()=>{const b=blades(13000);gb.push({b:buf(b.v),i:gb[0].i,n:b.i.length})},
   ()=>{const b=blooms(small?1100:1700);fb={b:buf(b.v),i:buf(b.i,g.ELEMENT_ARRAY_BUFFER),n:b.i.length};const a=[];for(let i=0;i<320;i++){const s=[K.rn(),K.rn(),K.rn(),K.rn()];for(const[x,y]of QD)a.push(...s,x,y)}ab=buf(new Float32Array(a));
     const st=[];for(let i=0;i<1300;i++){const d=nm([K.rn()-.5,K.rn()-.36,K.rn()-.5]);if(d[1]<-.12)continue;add(st,ad([0,0,0],d,300),.45+pow(K.rn(),5)*2.2,0,[...(i%5?[.86,.9,1]:[1,.86,.62]),.35+K.rn()*.65])}starB=buf(new Float32Array(st));starN=st.length/11}];
  const NS=steps.length;
  const mods=()=>{const M=A.MOD;if(!pr&&M.prince3d)pr=up(boy(M.prince3d));if(!fx&&M.fox3d)fx=up(boy(M.fox3d));if(!hd&&M.hand3d)hd=up(boy(M.hand3d))};
  for(const n of['prince3d','fox3d','hand3d'])A.need(n,()=>{if(!dead)mods()},()=>{});mods();/* после заставки модули уже в памяти, и need их обработчик не зовёт */

  /* соседние миры в небе: место, радиус, кольцо, характер */
  const FAR=[[-190,118,-210,26,1,'peaks'],[215,86,-150,15,0,'dunes'],[60,190,-250,11,0,'winter'],[-120,96,230,19,1,'autumn'],[170,140,190,13,0,'isles']];
  /* рельеф планеты → две картинки для видеокарты и расставленные предметы */
  const tex=(t,d)=>{const n=t||g.createTexture();g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,n);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,Z.B,Z.B,0,g.RGBA,g.UNSIGNED_BYTE,d);if(!t)for(const[k,v]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);g.activeTexture(g.TEXTURE0);return n};
  const stand=(D,d,s,a)=>{const n=nm(mix3(d,Z.nat(D,d),.3)),x=nm(cx(n,[sin(a)+.01,.02,cos(a)])),z=cx(x,n);return{p:d.map(v=>v*(1+Z.hat(D,d)-.006)),R:[x,n,z],s}};
  const mix3=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k)];
  const objs=D=>{D.P=D.o.map(([k,d,s,a])=>{const[m,z,l]=Z.PUT[k];return Object.assign(stand(D,d,s*z/4.2,a),{m,l:l==null?null:LF[l]})})};
  const dress=D=>{Z.bake(D);D.t1=tex(D.t1,D.nh);D.t2=tex(D.t2,D.cl);objs(D)},undress=D=>{if(D&&D.t1){g.deleteTexture(D.t1);g.deleteTexture(D.t2);D.t1=D.t2=null}};
  const yR=q=>{const k=cos(q),e=sin(q);return[[k,0,-e],[0,1,0],[e,0,k]]},rv=(R,v)=>[0,1,2].map(i=>R[0][i]*v[0]+R[1][i]*v[1]+R[2][i]*v[2]),rm3=(A_,B_)=>B_.map(v=>rv(A_,v)),tv=(R,v)=>R.map(c=>dt(c,v)),fl9=R=>new Float32Array([...R[0],...R[1],...R[2]]);
  const GT=nm([sin(2.2)*.46,.86,cos(2.2)*.46]);/* где на планете растёт дерево цели */

  /* ---- состояние ---- */
  const P={x:.9,y:0,z:7.2,vx:0,vy:0,vz:0,yaw:-.10,pit:.02,air:0,jumps:0,on:null,step:0,spd:0,bob:0};
  let turn=null,tod=.085,skip=0,view=rm()?0:0,cam3=0,c3=0,sky=0,skT=0,skA=0,land=rm()?1:0,go=null,hop=null,act=0,hands=0,gustT=9,gst=.25,GP=0,PS=[],HB=[],NY=null,SEA=0,sb_=null,FWK=[],bn=null,t0=0,tm=0,last=0,near=null,burst=[];
  const YD=()=>A.MOD.yard;let sit=null,sitK=0;
  const F={x:-1.7,z:4.4,y:0,yaw:.4,hop:0,hx:0,hz:0,q:0};/* лис */
  const key={},joy={x:0,y:0};
  /* сад: первые десять привычек, рост от серии, раскрыт — значит сегодня отмечено */
  const garden=()=>{const k=A.todayK(),d=A.parse(k),old=new Map(HB.map(h=>[h.id,h]));HB=A.S.habits.slice(0,10).map((h,i)=>{const[x,z]=BED[i],o=old.get(h.id),n=A.streak(h),on=!!h.log[k],s=n||Object.keys(h.log).length?.62+.62*min(1,n/21):0;return{id:h.id,t:h.title,x,z,y:gnd(x,z),sp:Z.hsh(h.id)%5,n,on,due:on||A.isDue(h,d),s,sz:o?o.sz:s,op:o?o.op:on?1:0}})};
  /* время года: по календарю или выбранное в карточке розы; меняет траву, кроны, снег и листья на ветру */
  const SEAS=[[1.04,1.03,.92,0],[1,1,1,0],[1.55,.92,.50,1],[.92,.98,1.10,0]];
  const season=()=>{const m=new Date().getMonth(),s=A.S.prefs.sea;return s>0&&s<5?+s:[4,4,1,1,1,2,2,2,3,3,3,4][m]};SEA=season();
  const planets=()=>{SEA=season();garden();const G=A.S.goals.filter(x=>x.st!=='dream'),old=new Map(PS.map(p=>[p.id,p])),n=min(G.length,PLN.length-1);
    PS=G.slice(0,n).map((x,i)=>{const[a,b,r]=PLN[i],c=[a,gnd(a,b)+r+1.9+(i%3)*.8,b],o=old.get(x.id),l=x.pl||{},h=K.hs?0:0;return{id:x.id,g:x,i,r,c,k:l.c!=null?l.c%PC.length:i%PC.length,t:l.t!=null?l.t%3:(i*2)%3,ring:l.r!=null?l.r:A.goalDone(x)?1:0,p:A.gProg(x),pv:o?o.pv:A.gProg(x),done:A.goalDone(x),ms:x.ms.length,md:x.ms.filter(m=>m.done).length,q:i*1.7,born:o?o.born:ready&&old.size?tm+(W.late||0):-9,open:Z.open(x),D:o&&o.D,key:o&&o.key,wait:o&&o.wait}});
    for(const p of PS){const k=p.open?[p.k,p.g.pl&&p.g.pl.s||'',JSON.stringify(p.g.pl&&p.g.pl.o||0)].join():'';if(k!==p.key){p.key=k;if(p.open){const D=Z.dec(p.g.pl,p.id);D.C=PC[p.k];if(p.D){D.t1=p.D.t1;D.t2=p.D.t2}p.D=D;p.wait=1}else{undress(p.D);p.D=null}}}
    for(const[id,o]of old)if(!PS.some(p=>p.id===id))undress(o.D);
    if(P.on&&P.on.id)P.on=PS.find(p=>p.id===P.on.id)||null;
    const[a,b,r]=PLN[n];return PS.new={id:'',i:n,r:r*.86,c:[a,gnd(a,b)+r+1.6,b],q:0,ghost:1}};
  /* высота планеты под точкой поля; null — мимо */
  const surf=(p,x,z)=>{const a=x-p.c[0],b=z-p.c[2],d2=a*a+b*b;let R=p.r,y=sqrt(max(0,R*R-d2));if(p.D&&p.D.H){const Q=yR(p.q);for(let i=0;i<4;i++){const l=hypot(a,y,b)||1;R=p.r*(1+Z.hat(p.D,tv(Q,[a/l,y/l,b/l])));y=sqrt(max(0,R*R-d2))}}return R*R*.90<d2?null:p.c[1]+y};
  const top=p=>surf(p,p.c[0],p.c[2]),lift=p=>{const e=ss(0,1,skT);return{x:p.c[0]*(1+e*.45),z:p.c[2]*(1+e*.45),y:p.c[1]+e*(9+(p.i*5%4)*2.6),r:p.r*(1+e*.75)}};
  const floor_=(x,y,z)=>{const h=gnd(x,z);let f=h<YW-.42?YW-.42:h,s=null;for(const p of PS){if(abs(x-p.c[0])<p.r*1.3&&abs(z-p.c[2])<p.r*1.3){const t=surf(p,x,z);if(t!=null&&y>t-.75&&t>f){f=t;s=p}}}return[f,s]};
  const say=k=>{if(A.MOD.sound&&!A.S.prefs.noclk)A.MOD.sound.fx(k)};
  const jump=()=>{if(hop||sky||bn||land<1)return;if(P.jumps>=2)return;P.vy=P.jumps?6.4:6.9;P.air=1;P.jumps++;say(P.jumps>1?'drop':'tap');if(P.jumps>1)puff([P.x,P.y+.1,P.z],14)};
  const puff=(p,n,c)=>{for(let i=0;i<n;i++)burst.push({p:p.slice(),v:[(Math.random()-.5)*2.4,Math.random()*2.2,(Math.random()-.5)*2.4],t:tm,c:c||[1,.84,.45]})};
  /* запрыгнуть: дуга от ног до макушки планеты */
  /* спрыгнуть на траву так, чтобы вся планета была перед глазами */
  const face=p=>{const a=sideOf(p),D=p.r+7.5,x=p.c[0]+sin(a)*D,z=p.c[2]+cos(a)*D,Y=atan2(p.c[0]-x,z-p.c[2]),y=gnd(x,z),pit=atan2(p.c[1]-y-1.6,D)*.8;go=null;P.on=null;if(rm()){P.x=x;P.z=z;P.y=y;P.yaw=Y;P.pit=pit;return}hop={a:[P.x,P.y,P.z],b:[x,y,z],t:0,d:min(2.4,1.1+hypot(x-P.x,z-P.z)*.03),h:3,p:null,face:[Y,pit]}};
  const hopTo=(p,then)=>{if(rm()){P.x=p.c[0];P.z=p.c[2]+.6;P.y=top(p);P.on=p;if(then)then();return}const d=hypot(p.c[0]-P.x,p.c[2]-P.z);go=null;const a=atan2(P.x-p.c[0],P.z-p.c[2]),e=[p.c[0]+sin(a)*p.r*.12,0,p.c[2]+cos(a)*p.r*.12];e[1]=surf(p,e[0],e[2]);hop={a:[P.x,P.y,P.z],b:e,t:0,d:min(2.2,1.0+d*.03),h:2.2+d*.05,p,then};P.on=null;puff([P.x,P.y+.1,P.z],20);say('joy')};

  /* ---- размеры ---- */
  let W0=1,H0=1;const size=()=>{W0=host.clientWidth||1;H0=host.clientHeight||1;cv.width=round(W0*dp);cv.height=round(H0*dp)};const round=Math.round;
  /* ---- шаг мира ---- */
  function step(d){
    const s0=sin(tod*TAU);tod=(tod+d*(skip?.16:s0>-.05?1/330:1/210))%1;if(skip){const s=sin(tod*TAU),day=s>0;if((skip===1&&s>.30&&cos(tod*TAU)>0)||(skip===2&&s<-.45))skip=0}
    /* ветер: тихо, а раз в двадцать-тридцать секунд проходит порыв */
    gustT-=d;const gq=gustT<0?sin(min(1,-gustT/6.5)*PI):0;if(gustT<-6.5)gustT=14+Math.random()*14;gst=mix(gst,.22+.95*gq,1-exp(-d*1.6));GP+=d*(1.1+gst*6.5);
    if(land<1){land=min(1,land+d/4.4);if(land===1){puff([P.x,P.y+.05,P.z],22);say('drop');if(W&&W.ui)W.ui.landed()}}
    skT=mix(skT,sky,1-exp(-d*3.2));if(abs(skT-sky)<.002)skT=sky;c3=mix(c3,cam3,1-exp(-d*6));
    if(turn){const k=1-exp(-d*2.2);P.yaw+=atan2(sin(turn.y-P.yaw),cos(turn.y-P.yaw))*k;P.pit=mix(P.pit,turn.p,k);if((turn.t-=d)<0||P.spd>1)turn=null}
    if(hop){hop.t+=d/hop.d;const w=hop.face,wk_=1-exp(-d*(w?4:2.4));P.pit=mix(P.pit,w?w[1]:-.26,wk_);if(w)P.yaw+=atan2(sin(w[0]-P.yaw),cos(w[0]-P.yaw))*wk_;const q=min(1,hop.t),e=q*q*(3-2*q);P.x=mix(hop.a[0],hop.b[0],e);P.z=mix(hop.a[2],hop.b[2],e);P.y=mix(hop.a[1],hop.b[1],e)+sin(q*PI)*hop.h*(1-.2*q);if(q===1){P.on=hop.p;P.vy=0;P.air=0;P.jumps=0;const f=hop.then;hop=null;puff([P.x,P.y+.1,P.z],18);say('drop');if(f)f()}P.spd=0}
    else{
      let mx=(key.KeyD?1:0)-(key.KeyA?1:0)+joy.x,mz=(key.KeyW||key.ArrowUp?1:0)-(key.KeyS||key.ArrowDown?1:0)+joy.y;const tr=(key.ArrowRight?1:0)-(key.ArrowLeft?1:0);if(tr)P.yaw+=tr*d*1.9;
      if(bn||sky||land<1){if(sky&&(mx||mz)&&!joy.x&&!joy.y&&W.ui)W.ui.sky(0);mx=mz=0}
      if(sit&&(mx||mz||tr||P.vy>0||go||hop))sit=null;if(sit){P.x=mix(P.x,sit[0],.12);P.z=mix(P.z,sit[1],.12)}sitK=mix(sitK,sit?1:0,1-exp(-d*5));
      let run=key.ShiftLeft||key.ShiftRight?1:0,l=hypot(mx,mz);if(l>1){mx/=l;mz/=l}
      if(l>.05)go=null;else if(go){const ax=go.x-P.x,az=go.z-P.z,q=hypot(ax,az);go.t+=d;if(q<go.r||go.t>14||(go.t>1.2&&P.spd<.3)){const f=go.then,ok=q<go.r+3;go=null;if(ok&&f)f()}else{let da=atan2(ax,-az)-P.yaw;da=atan2(sin(da),cos(da));P.yaw+=da*(1-exp(-d*4));mz=max(.15,cos(da));run=q>9?1:0;P.pit=mix(P.pit,-.02,1-exp(-d*2))}}
      const sp=((run?8.6:4.5)+(P.glide||0)*3.2)*(gnd(P.x,P.z)<YW-.2&&!P.on&&P.y<YW?.55:1),sy=sin(P.yaw),cy=cos(P.yaw),wx=(sy*mz+cy*mx)*sp,wz=(-cy*mz+sy*mx)*sp,k=1-exp(-d*(P.air?2.2:10));P.vx+=(wx-P.vx)*k;P.vz+=(wz-P.vz)*k;
      let nx=P.x+P.vx*d,nz=P.z+P.vz*d;
      if(!P.on&&!P.air){const h=gnd(P.x,P.z),st=(x,z)=>gnd(x,z)-h>hypot(x-P.x,z-P.z)*1.35+.015;if(st(nx,nz)){if(!st(nx,P.z))nz=P.z;else if(!st(P.x,nz))nx=P.x;else{nx=P.x;nz=P.z}}}
      else if(P.air&&gnd(nx,nz)>P.y+.5){nx=P.x;nz=P.z;P.vx=P.vz=0}
      const dd=hypot(nx,nz);if(dd>EDGE){nx*=EDGE/dd;nz*=EDGE/dd}
      if(!P.on){const wall=(x,z,r)=>{const a=nx-x,b=nz-z,q=hypot(a,b);if(q<r&&q>.001){nx=x+a/q*r;nz=z+b/q*r}};if(P.y<gnd(0,0)+2.2)wall(0,0,.98);wall(...TEL,.8);wall(...BOOK,.85);if(NY)wall(...NY.XT,1.5);if(P.y<gnd(P.x,P.z)+1.2)for(const h of HB)wall(h.x,h.z,.5);if(!sit&&YD()&&P.y<gnd(P.x,P.z)+1.6)for(const w of YD().walls())if(abs(w[0]-nx)<3&&abs(w[1]-nz)<3)wall(...w);for(const t of TREES)if(abs(t[0]-nx)<1&&abs(t[1]-nz)<1&&P.y<gnd(t[0],t[1])+2.5)wall(t[0],t[1],.52*t[2])}
      for(const p of PS){const a=nx-p.c[0],b=nz-p.c[2],h=P.y+.75-p.c[1],q=sqrt(a*a+b*b+h*h),R=p.r+.45;if(q<R&&P.on!==p&&h<p.r*.72){const e=sqrt(max(.01,R*R-h*h)),l=hypot(a,b)||1;nx=p.c[0]+a/l*e;nz=p.c[2]+b/l*e;if(h<0&&P.vy>0)P.vy=0}}
      P.x=nx;P.z=nz;
      const[f,src]=floor_(P.x,P.y,P.z);
      if(P.on&&src!==P.on){P.air=1;P.jumps=max(1,P.jumps)}
      if(P.air||P.y>f+.28){P.air=1;P.vy-=d*(P.vy>0&&(key.Space||joy.j)?8.6:12.5);const gl=P.vy<0&&(key.Space||joy.j)&&!P.on;P.glide=mix(P.glide||0,gl?1:0,1-exp(-d*6));if(gl){P.vy=max(P.vy,-1.35);if(Math.random()<d*14)burst.push({p:[P.x+(Math.random()-.5)*.8,P.y+1.2+Math.random()*.4,P.z+(Math.random()-.5)*.8],v:[0,.3,0],t:tm,c:[1,.80,.35]});if(!P.gt){P.gt=1;W.ui.glide()}}P.vy=max(-15,P.vy);P.y+=P.vy*d;if(P.y<=f&&P.vy<=0){P.y=f;P.air=0;P.jumps=0;if(P.vy<-7)puff([P.x,f+.05,P.z],10);P.bob=min(.22,-P.vy*.02);P.vy=0;P.on=src}}
      else{P.glide=0;P.y=mix(P.y,f,1-exp(-d*22));P.on=src;if(src){const a=P.x-src.c[0],b=P.z-src.c[2],q=hypot(a,b);if(q>src.r*.8){P.vx+=a/q*d*30;P.vz+=b/q*d*30}}}
      P.spd=hypot(P.vx,P.vz);const ph=P.step;if(!P.air){P.step+=d*P.spd*1.75;if(floor(P.step/PI)!==floor(ph/PI)&&P.spd>1&&W.snd)W.snd.foot(P.spd>6?1.3:1)}P.bob*=exp(-d*7)}
    /* лис держится рядом: подбегает прыжками и садится */
    const fd=hypot(P.x-F.x,P.z-F.z),far=fd>4.2||(F.run&&fd>2.6);F.run=far;let aim=atan2(P.x-F.x,P.z-F.z);
    if(fd>45){const a=P.yaw+2.6;F.x=P.x+sin(a)*12;F.z=P.z-cos(a)*12}
    if(F.joy>0){F.joy-=d;F.yaw+=d*(F.joy>1.1?6:0);if(!F.hop){F.hop=1;F.hx=F.hz=0}}if(F.hop>0){F.hop=max(0,F.hop-d/.42);F.x+=F.hx*d;F.z+=F.hz*d;if(!F.hop)F.w=far?.03:.5}
    else if(far){F.w=(F.w||0)-d;if(F.w<=0){const v=min(8.5,2.4+fd*.75),j=(Math.random()-.5)*.5;F.hx=sin(aim+j)*v;F.hz=cos(aim+j)*v;for(const t of[[0,0,1.1],[...TEL,.9],[...BOOK,.9]])if(hypot(F.x+F.hx*.42-t[0],F.z+F.hz*.42-t[1])<t[2]){F.hx=cos(aim)*v;F.hz=-sin(aim)*v}F.hop=1}}
    let da=aim-F.yaw;da=atan2(sin(da),cos(da));F.yaw+=da*(1-exp(-d*(far?9:3)));F.y=max(gnd(F.x,F.z),YW-.3);
    if(bn){bn.step(d);if(!bn.fly)P.pit=mix(P.pit,-.10,1-exp(-d*4))}hands=mix(hands,P.pit<-.62&&P.spd<1.5&&!P.air?1:0,1-exp(-d*5));act=max(0,act-d*1.5)}
  /* ---- камера ---- */
  let cam0=null,film=null;/* камера открытки и парада */
  function camera(){if(cam0)return cam0;if(film)return film(tm);const eye=1.32,l=land,le=1-pow(1-l,2.6),fy=(small&&H0>W0?72:60)+(P.spd>6?4:0);
    const bob=P.air||rm()?0:sin(P.step*2)*.028*min(1,P.spd/4),sw=P.air||rm()?0:sin(P.step)*.018*min(1,P.spd/4);
    let yaw=P.yaw,pit=P.pit,E=[P.x+cos(yaw)*sw,P.y+eye-sitK*.34+bob-P.bob,P.z+sin(yaw)*sw];
    if(l<1){E=[mix(-10,E[0],le),E[1]+(1-le)*66,mix(46,E[2],le)];yaw=P.yaw+(1-le)*(.42)+sin(l*9)*.03*(1-l);pit=P.pit-(1-le)*.95*ss(0,.25,l*1.4+.05)-.05*(1-l)}
    let f=[sin(yaw)*cos(pit),sin(pit),-cos(yaw)*cos(pit)];
    if(c3>.002){const t=[E[0],E[1]+.12,E[2]],D=3.5*c3;let q=ad(t,f,-D);q=ad(q,[0,1,0],.35*c3);let m=gnd(q[0],q[2])+.3;q[1]=max(q[1],m);E=q}
    if(skT>0){const a=skA,q=skT*skT*(3-2*skT),pd=(W0/H0<.9?1.45:1)*(PS.length>12?1.5:PS.length>7?1.25:1),O=[sin(a)*78*pd,46*pd,cos(a)*78*pd-4],o=nm(sb([0,8,-6],O));E=ad(ad([0,0,0],E,1-q),O,q);f=nm(ad(ad([0,0,0],f,1-q),o,q))}
    const r=nm(cx(f,[0,1,0])),u=cx(r,f);return{E,f,r,u,h:Math.tan(fy*PI/360),as:W0/H0}}
  const mat=(c,n,F_)=>{const h=1/c.h,a=h/c.as,z=(F_+n)/(n-F_),w=2*F_*n/(n-F_),{r,u,f:q,E}=c;return new Float32Array([r[0]*a,u[0]*h,-q[0]*z,q[0],r[1]*a,u[1]*h,-q[1]*z,q[1],r[2]*a,u[2]*h,-q[2]*z,q[2],-dt(r,E)*a,-dt(u,E)*h,dt(q,E)*z+w,-dt(q,E)])};
  const draw=(p,o)=>{attr(p,o.b,10,OB);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,o.i);g.drawElements(g.TRIANGLES,o.n,g.UNSIGNED_SHORT,0)};
  let M,C,U={};
  const scr=p=>{const w=M[3]*p[0]+M[7]*p[1]+M[11]*p[2]+M[15];return w<.1?null:[((M[0]*p[0]+M[4]*p[1]+M[8]*p[2]+M[12])/w*.5+.5)*W0,(.5-(M[1]*p[0]+M[5]*p[1]+M[9]*p[2]+M[13])/w*.5)*H0,w]};
  function use(p,m){g.useProgram(p.p);const v=(n,x)=>{const l=p.u(n);if(l)g.uniform3fv(l,x)},f=(n,x)=>{const l=p.u(n);if(l)g.uniform1f(l,x)};for(const k in U.v)v(k,U.v[k]);const s_=p.u('SH');if(s_&&U.sh)g.uniform4fv(s_,U.sh);const l_=p.u('LP');if(l_&&U.lp)g.uniform4fv(l_,U.lp);const n_=p.u('NO');if(n_)g.uniform1i(n_,3);const e_=p.u('SE');if(e_)g.uniform4fv(e_,SEAS[SEA-1]);for(const k in U.f)f(k,U.f[k]);g.uniformMatrix4fv(p.u('M'),false,m||M);const h=p.u('HM');if(h){g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,hm);g.uniform1i(h,0)}return p}
  const seen=(x,y,z,r)=>{const d=sb([x,y,z],C.E),q=dt(d,C.f);if(q<-r)return false;const k=C.h*max(1,C.as)*1.25;return hypot(dt(d,C.r),dt(d,C.u))<max(0,q)*k+r*1.6};
  function palette(){const a=tod*TAU,s=sin(a),S0=nm([cos(a)*.92,s,-.42]);let i=0;while(i<DAY.length-2&&s>DAY[i+1][0])i++;const k=cl((s-DAY[i][0])/(DAY[i+1][0]-DAY[i][0])),m=j=>K.mc(DAY[i][j],DAY[i+1][j],k),dl=ss(-.10,.16,s);
    const S=nm(s>-.06?[S0[0],max(.22,S0[1]),S0[2]+.85]:[-S0[0],max(.35,-S0[1]),-S0[2]+.2]);
    const sh=new Float32Array(24),ky=S[1]>.2?1/S[1]:3,sw=.30+.16*dl;if(skT<.5){const L=PS.concat(PS.new||[]).filter(p=>!bn||bn.id!==p.id).map(p=>[p.c[0]-S[0]*ky*(p.c[1]-gnd(p.c[0],p.c[2]))*.7,p.c[2]-S[2]*ky*(p.c[1]-gnd(p.c[0],p.c[2]))*.7,p.r,sw]).sort((a,b)=>hypot(a[0]-P.x,a[1]-P.z)-hypot(b[0]-P.x,b[1]-P.z)).slice(0,4),up_=max(0,P.y-gnd(P.x,P.z));L.push([P.x,P.z,.42+up_*.10,P.on||land<1?0:max(0,.42-up_*.10)],[F.x,F.z,.50,.40]);L.forEach((v,i)=>sh.set(v,i*4))}
    const lp=new Float32Array(24);if(dl<1&&YD()&&skT<.5)YD().lights().sort((a,b)=>hypot(a[0]-P.x,a[1]-P.z)-hypot(b[0]-P.x,b[1]-P.z)).slice(0,6).forEach((v,i)=>lp.set(v,i*4));
    return{sh,lp,v:{SN:SEA===4&&!bn?(NY?[NY.XT[0],NY.XT[1],1]:[900,900,1]):[0,0,0],S,S0,ZC:m(1),HC:m(2),SC:m(3),LC:m(4),AC:m(5),GC:m(6),E:C.E},f:{T:tm,G:gst,FG:1/mix(210,420,skT)*(1.15-.25*dl),DL:dl},s,dl}}
  function frame(now){
    if(dead)return;raf=requestAnimationFrame(frame);if(document.hidden){last=0;return}
    if(ready<NS){try{steps[ready++]()}catch(e){console.warn('world',e);W.fail();return}if(ready===NS){size();planets();P.y=floor_(P.x,99,P.z)[0];P.y=gnd(P.x,P.z);F.y=gnd(F.x,F.z);last=0}W.ui.load(ready/NS);return}
    let d=last?(now-last)/1000:0;tune(last?now-last:0);last=now;d=min(d,.06);if(W.pause&&!sky&&land===1&&!fixQ&&W.sheet())d=min(d,.016);tm+=d;
    if(!W.sheet())step(d);render_();W.ui.tick()}
  /* слабое устройство: сначала чёткость, потом гуще трава становится реже */
  let slow=16,fr=0,warm=0;const keepQ=()=>{try{localStorage.setItem('moy2027.gq',JSON.stringify({q:qual,d:dp,t:Date.now()}))}catch(e){}},tune=ms=>{if(fixQ||!ms||ms>500)return;/* первые секунды догружаются модули и текстуры, это не повод ронять качество */if((warm+=ms)<2500)return;slow=slow*.94+ms*.06;if(++fr>50&&slow>24){fr=0;slow=17;if(dp>1.05)dp=max(1,dp*.8),size();else if(qual>0)qual--;else if(dp>.62)dp*=.82,size();else if(slow>120){W.fail();return}else return;keepQ()}};
  let q=null;/* текущий шейдер: им пользуются помощники ниже */
  const O=(x,y,z,s,r,c1,c2)=>{g.uniform4f(q.u('O'),x,y,z,s);g.uniformMatrix3fv(q.u('R'),false,fl9(typeof r==='number'?yR(r):r));g.uniform3fv(q.u('C1'),c1||[1,1,1]);g.uniform3fv(q.u('C2'),c2||[1,1,1])};
    /* планета с рельефом: шар, предметы, трава; l — подробность 0…2 */
    const skin=(D,c,r,R,l,near,B)=>{q=use(X.pl);if(near)g.uniformMatrix4fv(q.u('M'),false,near);g.uniform1f(q.u('FG'),l<0?1/460:U.f.FG);g.uniform1f(q.u('X'),near?1:0);g.uniform1f(q.u('B'),B||0);g.uniform4f(q.u('HP'),...(bn&&near&&bn.ring||[0,0,0,0]));g.uniform4f(q.u('O'),...c,r);g.uniformMatrix3fv(q.u('R'),false,fl9(R));tx(D);const m=l>0?me.orb:me.orb2;attr(q,m.b,2,[['a',2]]);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,m.i);g.drawElements(g.TRIANGLES,m.n,g.UNSIGNED_SHORT,0)},
      tx=D=>{g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,D.t1);g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,D.t2);g.activeTexture(g.TEXTURE0);g.uniform1i(q.u('NH'),1);g.uniform1i(q.u('CL'),2)},
      put=(o,c,r,R,k)=>{const w=rv(R,o.p);O(c[0]+w[0]*r,c[1]+w[1]*r,c[2]+w[2]*r,o.s*r*(k||1),rm3(R,o.R),0,o.l);draw(q,me[o.m])},
      lawn=(D,c,r,R,n,near)=>{q=use(X.plg);const set=()=>{if(near)g.uniformMatrix4fv(q.u('M'),false,near);g.uniform4f(q.u('O'),...c,r);g.uniformMatrix3fv(q.u('R'),false,fl9(R));tx(D)};set();for(let i=0;i<n;i++){g.uniform4f(q.u('L'),n>1?.27:.34,n>1?.016:.030,i*.37,i*.61);const b=gb[i%3];attr(q,b.b,5,[['a',3],['b',2]]);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,b.i);g.drawElements(g.TRIANGLES,n>.6?b.n:floor(b.n*n/9)*9,g.UNSIGNED_SHORT,0)}
        q=use(X.plf);set();g.uniform4f(q.u('L'),.055,0,0,0);attr(q,fb.b,7,[['a',3],['b',4]]);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,fb.i);g.drawElements(g.TRIANGLES,fb.n,g.UNSIGNED_SHORT,0)},
      /* скорлупа: шесть лепестков на шарнирах внизу, op 0 закрыта … 1 раскрыта */
      husk=(c,r,R,op,C1,B,sc)=>{g.uniform1f(q.u('B'),.9+.35*sin(tm*2)+op*2);O(...c,r*(1+op*.0)*(sc==null?1:sc)+.0001,R);if(op<.97)draw(q,me.core);g.uniform1f(q.u('B'),B);g.uniform1f(q.u('DT'),4.5);for(let i=0;i<6;i++){const a=op*(1.9+.25*(i%2)),k=cos(a),e=sin(a),L=[[1,0,0],[0,k,e],[0,-e,k]],Y=yR(i*TAU/6),J=rm3(R,rm3(Y,L)),h=rv(rm3(R,Y),[0,-1+e*0,.10]),b=rv(J,[0,-1,.10]),o=op*op*.5;O(c[0]+(h[0]-b[0])*r,c[1]+(h[1]-b[1])*r-o*r,c[2]+(h[2]-b[2])*r,r,J,C1,[1,1,1]);draw(q,me.shell)}g.uniform1f(q.u('DT'),0)};
  /* салют: ракета с хвостом, потом шар, кольцо или ива из искр */
  const HU=[[1,.45,.40],[1,.82,.40],[.50,.72,1],[1,.55,.80],[.50,1,.72],[.80,.62,1]];
  const salute=(n,c,gap)=>{for(let i=0;i<n;i++){const a=c?0:P.yaw+(Math.random()-.5)*1.25,d=c?5:38+Math.random()*26,o=c||[P.x+sin(a)*d,0,P.z-cos(a)*d],k=Math.random;FWK.push({p:[o[0]+(k()-.5)*(c?7:4),(c?c[1]:gnd(o[0],o[2])),o[2]+(k()-.5)*(c?7:4)],h:c?7+k()*5:22+k()*13,t:tm+i*(gap||.55)*(.7+k()*.6),c:HU[k()*6|0],d:HU[k()*6|0],q:k()*3|0,s:k()*99,r:c?3.6:8+k()*4,z:c?.55:1,o:0})}};
  const fires=(a,t)=>{const N_=qual>0?110:64;FWK=FWK.filter(f=>{const k=t-f.t;if(k<0)return true;if(k>4.2)return false;const y=f.p[1]+f.h;if(k<1.1){const e=1-pow(1-k/1.1,2);for(let i=0;i<9;i++){const u=max(0,e-i*.022);add(a,[f.p[0]+sin(f.s+u*9)*.18,f.p[1]+f.h*u,f.p[2]],(1.0-.09*i)*f.z,0,[1,.72,.36,(1-i/9)*.9])}return true}
      if(!f.o){f.o=1;say('boom')}const j=k-1.1,L=f.q===2?3.0:2.2;if(j>L)return true;const e=1-exp(-j*3.2),fd=pow(1-j/L,1.3);if(j<.16)add(a,[f.p[0],y,f.p[2]],5*f.z,0,[1,.95,.85,1-j/.16]);
      for(let i=0;i<N_;i++){const v=1-2*(i+.5)/N_,b=i*2.39996+f.s,w=sqrt(1-v*v),m=f.q===1&&i%3?.22:1,rr=f.r*e*(.86+.14*sin(i*7.7)),dn=(f.q===2?1.5:.75)*j*j*f.z,p=f.q===1&&!(i%3)?[cos(b)*rr*1.15,sin(b)*rr*.35,sin(b)*rr]:[cos(b)*w*rr*(m<1?.6:1),v*rr*(m<1?.6:1),sin(b)*w*rr*(m<1?.6:1)],tw=j>.9?.45+.55*sin(t*23+i*5):1,c=i%4?f.c:f.d;add(a,[f.p[0]+p[0],y+p[1]-dn,f.p[2]+p[2]],(f.q===2?.95:1.15)*f.z*(1-.35*j/L),0,[c[0]*c[0],c[1]*c[1],c[2]*c[2],max(0,fd*tw)]);if(f.q===2&&i%2)add(a,[f.p[0]+p[0]*.93,y+p[1]*.93-dn*.72,f.p[2]+p[2]*.93],.55*f.z,0,[1,.62,.22,max(0,fd*.6)])}return true})};
  const yNeed=k=>{if(!me[k])me[k]=up((k==='lant'?A.MOD.lantern:YD()).mesh(k))};
  const bl_=[];const ballOf=i=>{const k=i%6;if(!bl_[k]){const m=NY.ball();for(let j=0;j<m.n;j++){const o=j*10+6;if(m.v[j*10+1]<.92)for(let e=0;e<3;e++)m.v[o+e]*=NY.CL[k][e]}bl_[k]=up(m)}return bl_[k]};
  function render_(){
    C=camera();M=mat(C,.07,460);U=palette();const E=C.E,t=tm;g.viewport(0,0,cv.width,cv.height);
    g.enable(g.DEPTH_TEST);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.disable(g.BLEND);g.depthMask(true);g.clear(g.DEPTH_BUFFER_BIT);
    const spr=(b,n,v,m)=>{if(!n)return;const p=X.spr;g.useProgram(p.p);g.uniformMatrix4fv(p.u('M'),false,m||M);g.uniform3fv(p.u('V'),v||[0,0,0]);g.uniform2f(p.u('G'),C.as,1);attr(p,b,11,SP);g.drawArrays(g.TRIANGLES,0,n)},now1=a=>{if(!a.length)return;g.bindBuffer(g.ARRAY_BUFFER,dyn);g.bufferData(g.ARRAY_BUFFER,new Float32Array(a),g.DYNAMIC_DRAW);spr(dyn,a.length/11)};
    /* соседние миры далеко в небе */
    q=use(X.obj);g.uniform1f(q.u('X'),1);g.uniform1f(q.u('B'),.05);
    for(const f of FAR){const c=[f[0],f[1],f[2]],R=yR(t*.02+f[0]);if(!seen(...c,f[3]*2))continue;skin(f.D,c,f[3],R,-1,0,.05);if(f[4]){q=use(X.obj);g.uniform1f(q.u('X'),1);g.uniform1f(q.u('B'),.05);g.uniform1f(q.u('FG'),1/460);O(...c,f[3],.4);draw(q,me.ring)}}
    q=use(X.obj);
    /* деревья: ближнее рисуем раньше земли и неба, чтобы видеокарта не красила закрытое дважды */
    g.uniform1f(q.u('X'),1);g.uniform1f(q.u('B'),0);g.uniform1f(q.u('DT'),0);
    for(const[x,z,s,r,k]of TREES){const y=gnd(x,z);if(!seen(x,y+3*s,z,4*s))continue;O(x,y-.06,z,s,r,0,LF[SEA===3?k===1?1:2:SEA===2&&k===0?1:k].map((v,i)=>SEA===3?v*[1.05,k?.78:.95,.8][i]:v));draw(q,hypot(x-E[0],z-E[2])<16?me.tree2:me.tree)}
    const dk=.06+.10*(1-U.dl);
    /* планеты: сначала закрытые, потом шары, предметы и трава, чтобы реже менять шейдер */
    const vis=[];for(const p of PS){const gr=p.born>0?ss(0,1,(t-p.born)/1.4):1,{x,y,z,r}=lift(p);if(gr<=0||bn&&bn.id===p.id||!seen(x,y,z,r*2.2))continue;vis.push({p,c:[x,y,z],r:r*gr,R:yR(p.q),d:hypot(x-E[0],y-E[1],z-E[2])-r});if(p.wait){p.wait=0;dress(p.D)}}vis.sort((a,b)=>a.d-b.d);
    /* новая планета ждёт в золотистой скорлупе с кольцом из света */
    {const w=PS.new;if(w&&!bn&&seen(...w.c,w.r*6)){const{x,y,z,r}=lift(w),k=r*(1+.012*sin(t*1.6));husk([x,y,z],k,yR(t*.12),.03+.012*sin(t*1.6),[1.05,.84,.52],dk+.16);g.uniform1f(q.u('B'),.35);O(x,y,z,k,t*-.1);draw(q,me.ring)}}
    for(const v of vis){if(!v.p.open)husk(v.c,v.r,v.R,.016,PC[v.p.k],dk+.1*skT);if(v.p.ring){g.uniform1f(q.u('B'),dk);O(...v.c,v.r,t*.1);draw(q,me.ring)}}
    for(const v of vis)if(v.p.open)skin(v.p.D,v.c,v.r,v.R,v.d<16||skT>.3&&v.d<60?1:0,0,dk+.08*skT);
    q=use(X.obj);g.uniform1f(q.u('X'),1);g.uniform1f(q.u('B'),dk+.08*skT);for(const v of vis){if(!v.p.open)continue;const D=v.p.D;if(v.d<70||skT>.3)for(const o of D.P)put(o,v.c,v.r,v.R);put(D.gt||(D.gt=stand(D,GT,1/4.2,1)),v.c,v.r,v.R,.30+.48*(v.p.pv+=(v.p.p-v.p.pv)*.03),D.gt.l=LF[v.p.t],D.gt.m='tree')}
    if(skT<.4)for(const v of vis)if(v.p.open&&v.d<46)lawn(v.p.D,v.c,v.r,v.R,v.p===P.on?qual>1?4:qual>0?3:2:v.d<9&&qual>0?1:.34);
    q=use(X.obj);g.uniform1f(q.u('X'),1);
    g.uniform1f(q.u('B'),.02);const y0=gnd(0,0);O(TEL[0],gnd(...TEL)-.02,TEL[1],1.12,-.5);draw(q,me.tel);O(BOOK[0],gnd(...BOOK)-.1,BOOK[1],1.1,-.7);draw(q,me.book);O(0,y0,0,1,0);draw(q,me.stem);
    /* ёлка желаний */
    if(NY){const[x,z]=NY.XT,y=gnd(x,z)-.12;if(seen(x,y+4,z,6)){g.uniform1f(q.u('B'),.05+.30*(1-U.dl));g.uniform1f(q.u('DT'),0);O(x,y,z,1,0);draw(q,me.fir);g.uniform1f(q.u('B'),.14+.45*(1-U.dl));draw(q,me.toys);draw(q,me.gift);NY.toys().slice(0,40).forEach((w,i)=>{const p=NY.spot(i),s=sin(t*1.1+i)*.03;O(x+p[0]+s,y+p[1]-.1,z+p[2],.21,yR(i));draw(q,ballOf(i))});
      g.uniform1f(q.u('B'),1.1);O(x,y+NY.H+.32,z,1,sin(t*.6)*.5);draw(q,me.nst);g.uniform1f(q.u('B'),.02)}}
    /* своя земля: что поставлено на поле */
    const YK={t,dl:U.dl,gnd,seen,need:yNeed,B:v=>g.uniform1f(q.u('B'),v),O:(x,y,z,s,a,l)=>O(x,y,z,s,a,0,l==null?0:LF[l]),draw:(k,x,z)=>draw(q,k==='tree'&&hypot(x-E[0],z-E[2])<16?me.tree2:me[k])};
    if(YD()&&skT<.6){YD().draw(YK);g.uniform1f(q.u('B'),.02)}
    if(A.MOD.lantern&&skT<.6){A.MOD.lantern.draw(YK);g.uniform1f(q.u('B'),.02)}
    /* сад привычек */
    if(skT<.6){for(const h of HB){h.sz=mix(h.sz,h.s,.03);h.op=mix(h.op,h.on?1:0,.05);if(!seen(h.x,h.y+.6,h.z,1.2))continue;const o=h.op>.5?h.op:1-h.op*.6,dr=h.on||!h.due?0:.10,lean=[[1,0,0],[0,cos(dr),sin(dr)],[0,-sin(dr),cos(dr)]],R=rm3(yR(h.sp*1.7+h.x),lean);O(h.x,h.y,h.z,1,h.x);draw(q,me.hbd);
        if(h.sz<.3){O(h.x,h.y+.06,h.z,1,h.x*3);draw(q,me.hsp);continue}O(h.x,h.y+.04,h.z,h.sz,R);draw(q,me.hst);const p=rv(R,[0,1,0]);O(h.x+p[0]*h.sz,h.y+.04+p[1]*h.sz,h.z+p[2]*h.sz,(.55+.6*h.sz)*(h.op>.5?.6+.4*o:1),rm3(R,[[1,0,0],[0,cos(.35),sin(.35)],[0,-sin(.35),cos(.35)]]));draw(q,me['h'+h.sp+(h.op>.5?'o':'c')])}
      if(HB.length<10){const[x,z]=BED[HB.length];if(seen(x,gnd(x,z),z,1)){O(x,gnd(x,z),z,1,x);draw(q,me.hbd)}}}
    /* роза */
    q=use(X.rose);const Mr=mat(Object.assign({},C,{E:sb(E,[0,y0,0])}),.07,460);g.uniformMatrix4fv(q.u('M'),false,Mr);g.uniform3fv(q.u('E'),sb(E,[0,y0,0]));g.uniform1f(q.u('B'),W.avg<.7?.20+.14*W.avg:.6+.4*W.avg);attr(q,rb,3,[['a',3]]);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,rx);g.drawElements(g.TRIANGLES,rn_,g.UNSIGNED_SHORT,0);
    /* лис и принц */
    q=use(X.chr);g.uniform1f(q.u('X'),0);const body=(x,y,z,f,k,h)=>{const u=[0,1,0],b=nm(cx(u,f));return{r:[b,f.map(v=>-v),u].map(v=>v.map(w=>w*k)),t:[x,y,z]}},ch=(m,b,h)=>{g.uniformMatrix4fv(q.u('H'),false,m4(b));g.uniformMatrix4fv(q.u('J'),false,m4(h));draw(q,m)};
    if(fx){const hq=1-F.hop,jy=F.hop>0?sin(hq*PI)*.42:0,b=mul(body(F.x,F.y+jy,F.z,[sin(F.yaw),0,cos(F.yaw)],.25),rot(F.hop>0?cos(hq*PI)*-.25:0,0,[0,0,0])),h=mul(b,rot(.05*sin(t*.9),.18*sin(t*.37),[0,-.2,2.75]));g.uniform1f(q.u('KD'),2);g.uniform1f(q.u('Y'),F.run?9:3.2);ch(fx,b,h)}
    if(pr&&(c3>.12||skT>.3||land<.72)){const fw=[sin(P.yaw),0,-cos(P.yaw)],w=P.spd/6,b=mul(body(P.x,P.y+abs(sin(P.step))*.05*min(1,w*2),P.z,fw,PK),rot(-.10*min(1,w),0,[0,0,0])),h=mul(b,rot(.06*sin(t*1.3)-P.pit*.5,.03*sin(t),[0,.2,5.05]));g.uniform1f(q.u('KD'),1);g.uniform1f(q.u('LG'),P.air?.7:sin(P.step)*min(1,w*1.6));ch(pr,b,h)}
    /* трава и цветы */
    if(skT<.75){q=use(X.grass);g.uniform3f(q.u('PP'),P.x,P.y,P.z);g.uniform2fv(q.u('BD'),new Float32Array(BED.flatMap((b,i)=>i<=HB.length?b:[999,999])));const G=(i,l,h,c,o)=>{g.uniform4f(q.u('L'),l,h,c,o);const b=gb[i];attr(q,b.b,5,[['a',3],['b',2]]);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,b.i);g.drawElements(g.TRIANGLES,b.n,g.UNSIGNED_SHORT,0)};
      G(0,13,.30,0,0);if(qual>1)G(1,8.5,.24,0,5);if(qual>0)G(1,20,.33,0,3);if(qual>1){G(2,20,.31,0,9)}G(1,46,.40,qual>1?5:3,0);if(qual>0)G(2,46,.40,5,7);G(0,112,.62,15,0);if(qual>2){G(1,34,.36,4,11);G(2,112,.60,15,31)}
      q=use(X.flw);const Fl=(l)=>{g.uniform4f(q.u('L'),l,0,0,0);attr(q,fb.b,7,[['a',3],['b',4]]);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,fb.i);g.drawElements(g.TRIANGLES,fb.n,g.UNSIGNED_SHORT,0)};Fl(26);if(qual>0)Fl(62)}
    /* земля, скалы, потом небо в просветах */
    q=use(X.obj);
    g.uniform1f(q.u('X'),0);g.uniform1f(q.u('B'),0);O(0,0,0,1,0);draw(q,me.land);g.uniform1f(q.u('X'),1);g.uniform1f(q.u('DT'),1.5);draw(q,me.rock);g.uniform1f(q.u('DT'),0);
    g.depthMask(false);g.depthFunc(g.LEQUAL);g.depthRange(1,1);
    q=use(X.sky);g.uniform3fv(q.u('X'),C.r.map(v=>v*C.h*C.as));g.uniform3fv(q.u('Y'),C.u.map(v=>v*C.h));g.uniform3fv(q.u('Z'),C.f);const nt=ss(.05,-.22,U.s);g.uniform1f(q.u('NT'),nt);attr(q,fs,2,[['a',2]]);g.drawArrays(g.TRIANGLES,0,3);
    if(nt>.02){g.enable(g.BLEND);const c0=Object.assign({},C,{E:[0,0,0]});spr(starB,floor(starN*nt/6)*6,0,mat(c0,.07,460));
      const sh=(t%9)/.9;if(sh<1&&!rm()){const a=[],b=(t/9|0)*2.4;for(let i=0;i<14;i++){const j=sh-i*.018,p=nm([sin(b)+j*.5,.75-j*.28,cos(b)-j*.3]);add(a,ad(E,p,250),1.9-.12*i,0,[1,.95,.8,(1-i/14)*sin(PI*sh)*nt])}now1(a)}g.disable(g.BLEND)}
    g.depthRange(0,1);g.depthFunc(g.LESS);g.depthMask(true);
    /* прозрачное */
    g.enable(g.BLEND);q=use(X.wat);draw(q,me.pond);g.depthMask(false);q=use(X.fall);draw(q,me.fall);
    q=use(X.gls);g.uniformMatrix4fv(q.u('M'),false,Mr);g.uniform3fv(q.u('E'),sb(E,[0,y0,0]));g.uniform3f(q.u('O'),0,.0001,0);g.uniform1f(q.u('Q'),.00001);g.uniform1f(q.u('A'),.55+.35*U.dl);if(W.avg<.7)draw(q,me.glass);
    const nw=PS.new;
    if(skT<.5&&!rm()){q=use(X.air);g.uniform1f(q.u('GP'),GP);const S=[['a',4],['b',2]];if(SEA===4){g.uniform1f(q.u('KD'),2);attr(q,sb_,6,S);g.drawArrays(g.TRIANGLES,0,(qual>1?1100:qual>0?700:380)*6)}if(gst>.45||SEA===3||SEA===1){g.uniform1f(q.u('KD'),0);attr(q,ab,6,S);g.drawArrays(g.TRIANGLES,0,320*6)}if(U.dl>.3){g.uniform1f(q.u('KD'),1);attr(q,ab,6,S);g.drawArrays(g.TRIANGLES,0,26*6)}}
    /* огоньки: брызги, светлячки ночью, звёзды шагов над планетами, искры */
    const a=[],mc_=K.mc(U.v.AC,U.v.LC,.35),fy=YW+.3;for(let i=0;i<22;i++){const k=(t*.22+i*.381)%1,r=(i%7-3)*.95;add(a,[CW[0]+DW[0]*(3.4+k*2.4)+DW[1]*r,fy+k*(1.6+i%3*.5),CW[1]+DW[1]*(3.4+k*2.4)-DW[0]*r],-(1.5+k*2.2),0,[...mc_.map(v=>min(1,sqrt(v))),.75*sin(k*PI)])}
    /* радуга в брызгах, пока светло */
    if(U.dl>.4)for(let j=0;j<6;j++)for(let i=0;i<34;i++){const b=(i+.5)/34*PI,r=7.4+j*.42,c=cos(b)*r;add(a,[CW[0]+DW[0]*9+DW[1]*c,fy-1+sin(b)*r,CW[1]+DW[1]*9-DW[0]*c],-1.5,0,[...[[.62,.42,1],[.36,.60,1],[.35,.95,.55],[1,.95,.40],[1,.66,.30],[1,.40,.42]][j],.34*U.dl*pow(sin(b),.6)])}
    if(nt>.05)for(let i=0;i<46;i++){const s=i*2.399,r=2+(i*.618%1)*17,x=floor(E[0]/40)*0+E[0]+cos(s+sin(t*.05+i)*.4)*r,z=E[2]+sin(s+cos(t*.04+i)*.4)*r,h=max(gnd(x,z),YW)+.3+(i*.27%1)*1.5+.2*sin(t*.8+i);add(a,[x,h,z],.05+.02*(i%3),0,[1,.86,.42,nt*(.2+.8*pow(.5+.5*sin(t*1.7+i*3.1),2))])}
    for(const p of PS){if(!p.ms)continue;const n=min(p.ms,12),{x:px,y,z:pz,r:pr_}=lift(p);for(let i=0;i<n;i++){const b=i/n*TAU+t*.12,r=pr_*1.18,on=i<p.md;add(a,[px+cos(b)*r,y+pr_*.55+sin(b*2+t*.3)*.2,pz+sin(b)*r],on?.34:.15,0,on?[1,.80,.36,1]:[.75,.80,1,.5])}}
    if(skT<.5)for(const h of HB){const y=h.y+h.sz*1.05+.45;if(h.on)for(let i=0;i<3;i++){const b=t*.8+i*2.1+h.x;add(a,[h.x+cos(b)*.26,y-.3+.12*sin(t*1.3+i),h.z+sin(b)*.26],.035,0,[1,.86,.5,.55])}else if(h.due)add(a,[h.x,y+.05*sin(t*2+h.x),h.z],.085,0,[.45,.78,1,.95])}
    if(nw&&!bn)for(let i=0;i<16;i++){const b=i*2.4+t*.5,k=(t*.15+i/16)%1;add(a,[nw.c[0]+cos(b)*nw.r*(1.3-k*.3),nw.c[1]-nw.r+k*nw.r*2.2,nw.c[2]+sin(b)*nw.r*(1.3-k*.3)],.10,0,[1,.84,.5,sin(k*PI)])}
    if(NY&&seen(NY.XT[0],5,NY.XT[1],6))NY.pts(add,a,t,gnd(...NY.XT)-.12,qual>0?120:64);
    if(YD()&&skT<.6)YD().pts(add,a,YK);if(A.MOD.lantern&&skT<.6)A.MOD.lantern.pts(add,a,YK);
    fires(a,t);
    burst=burst.filter(b=>{const k=t-b.t;if(k>1.1)return false;add(a,[b.p[0]+b.v[0]*k,b.p[1]+b.v[1]*k-k*k*.9,b.p[2]+b.v[2]*k],.05,0,[...b.c,1-k/1.1]);return true});now1(a);
    g.disable(g.BLEND);g.depthMask(true);
    /* руки: своя глубина, чтобы не проваливались в траву */
    if(bn)bench_();else if(hd&&c3<.12&&skT<.1&&land>.72&&!W.nohand){g.clear(g.DEPTH_BUFFER_BIT);const C2=Object.assign({},C,{h:Math.tan(PI*62/360)}),pw=C.as<.8?.36:1,Mh=mat(C2,.03,10);q=use(X.chr,Mh);g.uniform1f(q.u('KD'),0);g.uniform1f(q.u('X'),1);const lk=hands,wk=min(1,P.spd/4.5),up_=P.air?1:0,ld=ss(1,.72,land),ac=sin(act*PI);
      for(const s of[1,-1]){const sn=sin(P.step+(s>0?0:PI)),id=sin(t*1.3+s)*.006,R1=s>0?ac:0;
        const pos=[s*mix(.245*pw,.118*pw+.01,lk)-R1*.10*s,mix(-.225,-.17,lk)+id+sn*.022*wk+up_*.05-ld*.3+R1*.09-P.bob*.3,mix(.50,.43,lk)+sn*.075*wk+R1*.14],pi=mix(.34+sn*.22*wk+up_*.25,.98+.04*sin(t*.9),lk)+R1*.1,ya=mix(.30,.10,lk)*-s,ro=mix(.55,PI*.98+.08*sin(t*.7),lk)*-s;
        /* оси модели: x вбок, y вперёд, z вверх. крен вокруг y, тангаж вокруг x, рыскание вокруг z */
        const cr=cos(ro),sr=sin(ro),cp=cos(pi),sp_=sin(pi),cw=cos(ya),sw=sin(ya),rt=v=>{let[x,y,z]=v;[x,z]=[x*cr+z*sr,z*cr-x*sr];[y,z]=[y*cp-z*sp_,y*sp_+z*cp];[x,y]=[x*cw+y*sw,y*cw-x*sw];return[x,z,y]},wd=v=>ad(ad(ad([0,0,0],C.r,v[0]),C.u,v[1]),C.f,v[2]),k=.086/1.6,
          ax=[[s,0,0],[0,1,0],[0,0,1]].map(v=>wd(rt(v)).map(e=>e*k)),o=ad(E,wd(pos)),tt=ad(ad(o,ax[1],-1.2),ax[2],-2.5);const m=m4({r:ax,t:tt});g.uniformMatrix4fv(q.u('H'),false,m);g.uniformMatrix4fv(q.u('J'),false,m);draw(q,hd)}}
  }
  /* ---- мастерская: планета у тебя в руках ---- */
  function hold(o){const S_={id:o.id||'',D:o.D,C1:PC[o.c||0],k:o.c||0,hring:!!o.r,t:o.t||0,op:o.open?1:0,R:null,c:[0,0,0],r:.2,w:0,ring:null,fly:null,hand:null,press:0,sw:0,
      step(d){if(S_.fly){S_.fly.t=min(1,S_.fly.t+d/1.9);const q=S_.fly.p.c,a=q[0]-P.x,b=q[2]-P.z,dy=atan2(sin(atan2(a,-b)-P.yaw),cos(atan2(a,-b)-P.yaw)),k=1-exp(-d*3.4);P.yaw+=dy*k;P.pit=mix(P.pit,atan2(q[1]-P.y-1.3,hypot(a,b)),k)}else S_.w=min(1,S_.w+d*2.2);S_.press=mix(S_.press,S_.down?1:0,1-exp(-d*9));if(o.tick)o.tick(d)},
      /* повернуть на dx, dy экрана */
      turn(dx,dy){const C_=C;for(const[ax,a]of[[C_.u,dx],[C_.r,dy]]){const k=cos(a),e=sin(a);S_.R=S_.R.map(v=>{const q=cx(ax,v),z=dt(ax,v)*(1-k);return[0,1,2].map(i=>v[i]*k+q[i]*e+ax[i]*z)})}const x=nm(S_.R[0]),z=nm(cx(x,S_.R[1]));S_.R=[x,cx(z,x),z]},
      /* куда на планете попал палец: направление в её координатах или null */
      pick(x,y){const c=C,a=(x/W0*2-1)*c.h*c.as,b=(1-y/H0*2)*c.h,d=nm([0,1,2].map(i=>c.f[i]+c.r[i]*a+c.u[i]*b)),o=sb(c.E,S_.c),m=dt(o,d),q=m*m-dt(o,o)+S_.r*S_.r*1.85;if(q<0)return null;let t=-m-sqrt(q);for(let i=0;i<70;i++){const p=ad(o,d,t),l=hypot(...p),u=tv(S_.R,p.map(v=>v/l)),h=S_.r*(1+(S_.D.H?Z.hat(S_.D,u):0));if(l<=h)return u;t+=max(S_.r*.012,(l-h)*.5);if(t>-m+S_.r*1.4)break}return null},
      paint(){dress(S_.D)},objs(){objs(S_.D)},color(k){S_.k=k;S_.C1=PC[k];S_.D.C=PC[k];dress(S_.D)},
      launch(p,done){S_.fly={t:0,p,done}}};
    if(!S_.D.H||!S_.D.t1){S_.D.C=S_.C1;dress(S_.D)}return bn=S_}
  function bench_(){const b=bn,cm=C,sd=H0>W0,D=.62,hh=cm.h*D,hw=hh*cm.as,X_=b.box||[H0*.14,H0*.7],bh=(X_[1]-X_[0])/H0,r0=min(hw*(1+(b.cx||0))*(sd?.70:.60),hh*bh*(b.op>=1?.76:.82)),e=b.w*b.w*(3-2*b.w);b.D.t=tm;
    if(!b.R){const k=.62,F_=nm([-cm.f[0],0,-cm.f[2]]),u=nm(ad([0,cos(k),0],F_,sin(k))),x=nm(cx([0,1,0],F_));b.R=[x,u,cx(x,u)]}
    b.sx=b.sx==null?b.cx||0:mix(b.sx,b.cx||0,.12);let c=ad(ad(ad(cm.E,cm.f,D),cm.r,b.sx*hw),cm.u,(b.cy=b.cy==null?1-(X_[0]+X_[1])/H0:mix(b.cy,1-(X_[0]+X_[1])/H0,.12))*hh+.004*sin(tm*1.3)-(1-e)*.5),r=(b.r_=b.r_?mix(b.r_,r0,.12):r0)*(1+.02*(1-b.op)*sin(tm*2)),R=b.R;
    if(b.fly){const f=b.fly,q=f.t*f.t*(3-2*f.t),p=f.p,T_=yR(p.q);c=ad(ad([0,0,0],c,1-q),p.c,q);c[1]+=sin(q*PI)*1.6;r=mix(r,p.r,pow(q,1.6));const x=nm(mix3(R[0],T_[0],q)),z=nm(cx(x,mix3(R[1],T_[1],q)));R=[x,cx(z,x),z]}
    b.c=c;b.r=r;g.clear(g.DEPTH_BUFFER_BIT);const Mb=mat(cm,b.fly?.05:.02,b.fly?460:9),B=.10+.22*(1-U.dl),M0=M;M=Mb;
    const full=b.op>=1;if(b.op>.25){skin(b.D,c,r*(full?1:.80+.2*b.op),R,1,Mb,B);q=use(X.obj);g.uniform1f(q.u('X'),1);g.uniform1f(q.u('B'),B);for(const o of b.D.P)put(o,c,r,R,full?1:b.op);{const o=stand(b.D,GT,1/4.2,1);o.m='tree';o.l=LF[b.gt||0];put(o,c,r,R,(.30+.48*(b.pr||0))*(full?1:b.op))}if(b.hring){O(...c,r,R);draw(q,me.ring)}if(b.op>.6)lawn(b.D,c,r,R,b.fly?1:qual>0?3:2,Mb)}
    if(!full){q=use(X.obj);g.uniform1f(q.u('X'),1);husk(c,r,R,.016+b.op*.95,b.C1,B,b.op>.25?0:1)}
    M=M0;if(b.fly){if(b.fly.t>=1){const f=b.fly;b.fly=null;bn=null;if(b.own)undress(b.D);if(f.done)f.done()}return}
    /* руки: держат шар снизу, рабочая тянется к месту, где лепишь; пока закрыто — тянут створки в стороны */
    if(hd){q=use(X.chr,mat(cm,.02,9));g.uniform1f(q.u('KD'),0);g.uniform1f(q.u('X'),1);const op=full?0:b.op,kr=r/.2;
      for(const s of[1,-1]){const w=s>0&&b.at?b.press:0,id=sin(tm*1.3+s)*.004;const ox=dt(sb(c,cm.E),cm.r),oy=dt(sb(c,cm.E),cm.u);let p=[ox+s*r*(1.02+op*.75),oy-r*(.62-op*.25)+id,D-r*.30],pi=.55,ya=-s*(.55-op*.5),ro=-s*(2.15-op*.5);
        if(w>0){const a=b.at;p=[mix(p[0],a[0]+r*.16,w),mix(p[1],a[1]-r*.30,w),mix(p[2],a[2]-r*.32,w)];ro=mix(ro,-.35,w);pi=mix(pi,.85,w);ya=mix(ya,-.35,w)}
        p[1]-=(1-e)*.4;const cr=cos(ro),sr=sin(ro),cp=cos(pi),sp_=sin(pi),cw=cos(ya),sw=sin(ya),rt=v=>{let[x,y,z]=v;[x,z]=[x*cr+z*sr,z*cr-x*sr];[y,z]=[y*cp-z*sp_,y*sp_+z*cp];[x,y]=[x*cw+y*sw,y*cw-x*sw];return[x,z,y]},wd=v=>ad(ad(ad([0,0,0],cm.r,v[0]),cm.u,v[1]),cm.f,v[2]),k=.072*kr/1.6,
          ax=[[s,0,0],[0,1,0],[0,0,1]].map(v=>wd(rt(v)).map(e=>e*k)),o=ad(cm.E,wd(p)),tt=ad(ad(o,ax[1],-1.2),ax[2],-2.5),m=m4({r:ax,t:tt});g.uniformMatrix4fv(q.u('H'),false,m);g.uniformMatrix4fv(q.u('J'),false,m);draw(q,hd)}}}
  /* с какой стороны планету ничего не загораживает */
  const sideOf=p=>{const D=p.r*4.3,ob=[...TREES.map(t=>[t[0],t[1],2.6*t[2]]),...PS.filter(q=>q!==p).map(q=>[q.c[0],q.c[2],q.r]),...(NY?[[...NY.XT,3.2]]:[])],clash=a=>ob.reduce((n,t)=>{const u=sin(a),v=cos(a),x=t[0]-p.c[0],z=t[1]-p.c[2],k=x*u+z*v;return n+(k>-1&&k<D+2?max(0,t[2]+p.r*.55*max(0,1-k/D)+.3-abs(x*v-z*u)):0)},0),a0=atan2(-p.c[0],-p.c[2]),a=[.55,-.55,.2,1.1,-1.1,1.7,-1.7,2.4,-2.4,3.1].map(v=>[a0+v,clash(a0+v)+abs(v)*.02]).sort((x,y)=>x[1]-y[1])[0][0];return a};
  /* кадр для открытки: своя камера, без рук и надписей; p — планета, без неё то, что видно сейчас */
  function shot(o){const s={dp,W0,H0,tod,qual,c3,skT,w:cv.width,h:cv.height,cs:cv.style.cssText,on:P.on};cv.width=o.w;cv.height=o.h;W0=o.w;H0=o.h;tod=o.tod;skT=0;qual=max(2,qual);W.nohand=1;const c2=document.createElement('canvas');c2.width=o.w;c2.height=o.h;
    try{if(o.p){const p=o.p,D=p.r*4.3,a=sideOf(p),E=[p.c[0]+sin(a)*D,0,p.c[2]+cos(a)*D];E[1]=max(gnd(E[0],E[2])+.9,p.c[1]-p.r*.55);const f=nm(sb([p.c[0],p.c[1]+p.r*.22,p.c[2]],E)),r=nm(cx(f,[0,1,0]));P.on=p;cam0={E,f,r,u:cx(r,f),h:Math.tan(.375),as:1}}else{c3=0;const c=camera();cam0=Object.assign({},c,{as:1,h:Math.tan(.52)})}
      render_();c2.getContext('2d').drawImage(cv,0,0)}finally{cam0=null;P.on=s.on;W.nohand=0;tod=s.tod;skT=s.skT;c3=s.c3;qual=s.qual;W0=s.W0;H0=s.H0;cv.width=s.w;cv.height=s.h;render_()}return c2}
  /* картинки предметов для кнопок: рисуем тем же движком и сразу снимаем с холста */
  function thumbs(L){const o={},px=138,c2=document.createElement('canvas');c2.width=c2.height=92;const x2=c2.getContext('2d'),w=cv.width,h=cv.height;U=palette();const C0=C,k=1/Math.tan(.24);g.disable(g.BLEND);
    for(const n of L){const[m,,l]=Z.PUT[n]||[n],hi={sheep:1.15,home:4.6,bench:1.3,fire:.9,fence:1.1,tree:5.4,pine:3.9,house:2.0,lamp:2.4,crystal:2,cactus:1.6,mush:1.4,bush:.95,stone:1.0}[m],f=nm([-.5,-.32,-1]),r=nm(cx(f,[0,1,0])),u=cx(r,f),E=ad([0,hi*.47,0],f,-hi*k*.62);
      g.viewport(0,0,px,px);g.enable(g.SCISSOR_TEST);g.scissor(0,0,px,px);g.clearColor(.21,.25,.45,1);g.depthMask(true);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.enable(g.DEPTH_TEST);
      C={E,f,r,u,h:Math.tan(.24),as:1};U.v=Object.assign({},U.v,{SN:[0,0,0],E,S:nm([-.4,.7,.6]),S0:nm([-.4,.7,.6]),LC:[1.95,1.74,1.42],AC:[.5,.6,.86],GC:[.3,.28,.2]});U.f=Object.assign({},U.f,{DL:0,G:.1,T:1});const q=use(X.obj,mat(C,.1,90));g.uniform1f(q.u('X'),1);g.uniform1f(q.u('B'),.1);g.uniform4f(q.u('O'),0,0,0,1);g.uniformMatrix3fv(q.u('R'),false,fl9(yR(.5)));g.uniform3f(q.u('C1'),1,1,1);g.uniform3fv(q.u('C2'),l==null?[1,1,1]:LF[l]);draw(q,me[m]);
      x2.drawImage(cv,0,h-px,px,px,0,0,92,92);o[n]=c2.toDataURL('image/webp',.85)}
    g.disable(g.SCISSOR_TEST);C=C0;U=palette();return o}
  const lost=e=>{e.preventDefault();if(!dead)W.fail()};cv.addEventListener('webglcontextlost',lost);addEventListener('resize',size);size();raf=requestAnimationFrame(frame);
  return{view:sideOf,get film(){return film},set film(v){film=v;if(v){sky=0;skT=0;c3=cam3=0}},get tod(){return tod},set tod(v){tod=v;skip=0},world:{gnd,need:yNeed,wet:(x,z)=>hypot(x-PW[0],z-PW[1])<13.5||gnd(x,z)<YW+.15&&hypot(x-PW[0],z-PW[1])<22,keep:()=>[[0,0,1.5],[...TEL,1.1],[...BOOK,1.1],[7,.6,3.4],...(NY?[[...NY.XT,3.4]]:[]),...TREES.map(t=>[t[0],t[1],.8])]},sit(v){sit=v;P.yaw=v[2];P.pit=.12},salute,shot,get NY(){return NY},night(){if(U.s>-.3)skip=2},hold,thumbs,PC,max:PLN.length-1,drop(){if(bn&&bn.own)undress(bn.D);bn=null},get bn(){return bn},cv,key,joy,lift,P,F,jump,hopTo,face,face_(p){turn={y:atan2(p[0]-P.x,P.z-p[2]),p:atan2(p[1]-P.y-1.6,hypot(p[0]-P.x,p[2]-P.z)),t:3.2}},puff,planets,scr,say,get PS(){return PS},get HB(){return HB},pet(){F.joy=2.2;const c=[1,.45,.55];puff([F.x,F.y+.9,F.z],16,c)},water(h){for(let i=0;i<26;i++)burst.push({p:[h.x+(Math.random()-.5)*.5,h.y+h.sz+.9,h.z+(Math.random()-.5)*.5],v:[(Math.random()-.5)*.7,-.6-Math.random(),(Math.random()-.5)*.7],t:tm+i*.012,c:[.55,.82,1]})},get C(){return C},get sky(){return sky},set sky(v){sky=v;if(v)skA=0},get skA(){return skA},set skA(v){skA=v},get skT(){return skT},get land(){return land},get dl(){return U.dl},get s(){return U.s},get gust(){return gst},get ready(){return ready>=NS},get tm(){return tm},size,
    goto(x,z,r,then){go={x,z,r,then,t:0}},still(){go=null},busy:()=>!!hop,reach(){act=1},get cam3(){return cam3},set cam3(v){cam3=v},time(){skip=U.s>.02?2:1},
    /* для проверок: поставить время, место и взгляд */
    at(o){fixQ=1;if(o.adv)tm+=o.adv;if(o.tod!=null)tod=o.tod;if(o.gust!=null){gst=o.gust;gustT=o.gust>.5?-2.5:20}if(o.x!=null){P.x=o.x;P.z=o.z;P.y=o.y!=null?o.y:gnd(o.x,o.z);P.air=o.y!=null?1:0}for(const k of['yaw','pit'])if(o[k]!=null)P[k]=o[k];if(o.land!=null)land=o.land;if(o.q!=null)qual=o.q;if(o.dp){dp=o.dp;size()}},
    stop(){dead=1;cancelAnimationFrame(raf);removeEventListener('resize',size);const x=g.getExtension('WEBGL_lose_context');if(x)x.loseContext();cv.remove()}}}

/* ================= надписи, кнопки, карточки ================= */
const css=`#wrld{position:fixed;inset:0;z-index:45;background:#3b2145;overflow:hidden;color:#fff6e0;font-family:var(--fb);user-select:none;-webkit-user-select:none;touch-action:none;-webkit-touch-callout:none}
#wrld>canvas{position:absolute;inset:0;width:100%;height:100%;display:block;outline:0;cursor:grab}#wrld>canvas:active{cursor:grabbing}
#wrld .wcv{position:absolute;inset:0;display:grid;place-items:center;align-content:center;gap:18px;background:radial-gradient(circle at 50% 46%,#c43a55,#6d1c42 45%,#2a1640);transition:opacity .9s;font:400 30px/1.2 var(--fn);z-index:6}#wrld .wcv.off{opacity:0;pointer-events:none}
#wrld .wcv i{width:min(220px,60vw);height:10px;border-radius:9px;background:#0004;box-shadow:inset 0 2px 3px #0006;overflow:hidden}#wrld .wcv u{display:block;height:100%;border-radius:9px;background:linear-gradient(#ffe39a,#efa93a);transform-origin:0 50%;transform:scaleX(0)}
#wrld button{font-family:inherit;cursor:pointer;touch-action:manipulation}#wrld button:focus-visible,#wrld a:focus-visible,#wrld input:focus-visible{outline:3px solid #ffe39a;outline-offset:3px}
#wrld .wl{position:absolute;left:0;top:0;min-height:44px;padding:0;border:0;background:none;color:#fff6e0;will-change:transform;opacity:0;transition:opacity .3s;pointer-events:none;z-index:1}#wrld .wl.on{opacity:1;pointer-events:auto}
#wrld .wl span{display:flex;align-items:center;gap:8px;max-width:250px;padding:7px 14px 9px;border-radius:14px;font:600 14px/1.2 var(--fb);text-align:left;background:linear-gradient(#3c4a86,#1d2752);box-shadow:inset 0 1px 0 #ffffff59,inset 0 -2px 3px #0006,0 3px 0 #111838,0 9px 14px -4px #000a}
#wrld .wl b{font-weight:600;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;text-wrap:balance}#wrld .wl em{font:600 13px/1 var(--fb);font-style:normal;color:#ffd982}#wrld .wl.go span{background:linear-gradient(#ffd982,#efa93a);color:#2a1d05;box-shadow:inset 0 1.5px 0 #fff3cf,0 3px 0 #a56f18,0 9px 14px -5px #0009}#wrld .wl.go em{color:#5c3c05}
#wrld .wtop{position:absolute;left:calc(14px + env(safe-area-inset-left,0px));right:calc(14px + env(safe-area-inset-right,0px));pointer-events:none;top:calc(14px + env(safe-area-inset-top,0px));display:flex;gap:10px;z-index:3}
#wrld .wb{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-width:48px;min-height:48px;padding:0 13px;border:0;border-radius:15px;font:600 15px/1 var(--fb);color:#fff6e0;background:linear-gradient(#4a5796,#26315f);box-shadow:inset 0 1.5px 0 #ffffff5c,0 5px 0 #141b3d,0 13px 16px -8px #000a;transition:transform .09s,box-shadow .09s}#wrld .wb:active,#wrld .wb.on{transform:translateY(4px);box-shadow:inset 0 1.5px 0 #ffffff40,0 1px 0 #141b3d,0 4px 6px -3px #000a}
#wrld .wb svg{width:22px;height:22px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}#wrld .wb.pr{background:linear-gradient(#fffaf0,#efdcb4);color:#3a2606;box-shadow:inset 0 1.5px 0 #fff,0 5px 0 #b78a45,0 13px 16px -8px #000a}
#wrld .wtop>*{pointer-events:auto}#wrld .wtop .vol{margin-right:auto;padding-right:14px;border-radius:15px;background:#141b3d99;height:48px}#wrld .wtop .vol button{width:48px;height:48px;border-radius:15px}#wrld .wtop .vol button span{display:none}
#wrld .wact{position:absolute;left:50%;bottom:calc(34px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:3;display:none}#wrld .wact.on{display:block}#wrld .wact .wb{min-height:56px;padding:0 22px;font-size:17px;border-radius:18px;background:linear-gradient(#ffd982,#efa93a);color:#2a1d05;box-shadow:inset 0 1.5px 0 #fff3cf,0 6px 0 #a56f18,0 16px 20px -8px #000a;white-space:nowrap}#wrld kbd{font:700 13px/1 var(--fb);padding:5px 8px;border-radius:7px;background:#fff6;box-shadow:0 2px 0 #0003}
#wrld .wjp{position:absolute;right:calc(22px + env(safe-area-inset-right,0px));bottom:calc(30px + env(safe-area-inset-bottom,0px));width:68px;height:68px;border-radius:50%;z-index:3}
#wrld .wsg{display:flex;flex-wrap:wrap;gap:4px;padding:4px;border-radius:14px;background:#e6d3a6}#wrld .wsg button{flex:1 1 auto;min-height:44px;padding:0 6px;border:0;border-radius:11px;background:none;color:#3a2606;font:600 14px/1 var(--fb)}#wrld .wsg button[aria-pressed=true]{background:#fffaf0;box-shadow:0 2px 5px #0003}#wrld .wpar{position:absolute;left:50%;bottom:calc(24px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:3;display:none;min-height:52px;background:linear-gradient(#ffd982,#efa93a);color:#2a1d05;box-shadow:inset 0 1.5px 0 #fff3cf,0 5px 0 #a56f18}#wrld.insky .wpar{display:inline-flex!important}#wrld .wbd{position:absolute;left:calc(20px + env(safe-area-inset-left,0px));bottom:calc(30px + env(safe-area-inset-bottom,0px));z-index:3;min-height:52px}#wrld.insky .wbd,#wrld:has(.wp) .wbd,#wrld:has(.wst) .wbd,#wrld.wsh .wbd{display:none}#wrld:has(.wst) .wpar,#wrld:has(.wp) .wpar{display:none!important}#wrld .wjy{position:absolute;width:124px;height:124px;margin:-62px 0 0 -62px;border-radius:50%;background:#ffffff1f;box-shadow:inset 0 0 0 2px #ffffff5c;pointer-events:none;z-index:2}#wrld .wjy i{position:absolute;left:50%;top:50%;width:54px;height:54px;margin:-27px;border-radius:50%;background:linear-gradient(#ffe39a,#efa93a);box-shadow:0 4px 0 #a56f18}
#wrld .whint{position:absolute;left:50%;top:calc(82px + env(safe-area-inset-top,0px));transform:translateX(-50%);width:max-content;max-width:min(560px,calc(100vw - 36px));padding:12px 20px;border-radius:16px;background:#1b2350d9;font:500 16px/1.45 var(--fb);text-align:center;text-wrap:balance;z-index:2;transition:opacity .5s;pointer-events:none}#wrld .whint[hidden]{display:none}
#wrld .wp{position:absolute;right:calc(20px + env(safe-area-inset-right,0px));top:84px;width:min(384px,calc(100vw - 28px));max-height:calc(100% - 116px);overflow:auto;overscroll-behavior:contain;touch-action:pan-y;padding:22px 20px 24px;border-radius:22px;color:#2b2b45;background:#f7ecd3 var(--grain);box-shadow:inset 0 0 0 5px #f7ecd3,inset 0 0 0 6.5px #d8ae5c,var(--slab);z-index:4;user-select:text;-webkit-user-select:text;animation:wpI .32s cubic-bezier(.2,.8,.3,1)}@keyframes wpI{from{opacity:0;transform:perspective(900px) rotateY(-14deg) translateX(30px)}}
#wrld .wp h2{margin:0 44px 4px 0;font:400 30px/1.12 var(--fn);color:#2b2b45;overflow-wrap:anywhere}#wrld .wp p{margin:4px 0 12px;font-size:15px;line-height:1.45;color:#5d5570}#wrld .wp h3{margin:18px 0 8px;font:600 15px/1.2 var(--fb);color:#4b4460}
#wrld .wx{position:absolute;right:12px;top:12px;width:44px;height:44px;border:0;border-radius:13px;background:none;color:#4b4460}#wrld .wx svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}
#wrld .wbar{height:14px;border-radius:9px;background:#d9c497;box-shadow:inset 0 2px 3px #0004;overflow:hidden;margin:10px 0 6px}#wrld .wbar i{display:block;height:100%;border-radius:9px;background:linear-gradient(#ffd982,#efa93a);transform-origin:0 50%}
#wrld .wp ul{list-style:none;margin:0;padding:0}#wrld .wp li{display:flex;align-items:center;gap:10px;min-height:48px;border-bottom:1px solid #e2cfa4;font-size:16px;line-height:1.3;overflow-wrap:anywhere}#wrld .wp li.done span{opacity:.6;text-decoration:line-through}
#wrld .wp form{display:flex;gap:10px;margin-top:14px}#wrld .wp input{flex:1;min-width:0;min-height:48px;padding:0 14px;border:0;border-radius:13px;font:500 16px var(--fb);color:#2b2b45;background:#fffaf0;box-shadow:inset 0 2px 4px #0003,inset 0 0 0 1.5px #d8ae5c}#wrld .wp input::placeholder{color:#7a7189}
#wrld .wst{position:absolute;left:50%;bottom:calc(26px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:5;width:min(620px,calc(100vw - 24px));box-sizing:border-box;display:flex;align-items:center;gap:16px;padding:18px 20px 22px;border-radius:24px;color:#2b2b45;background:#f7ecd3 var(--grain);box-shadow:inset 0 0 0 5px #f7ecd3,inset 0 0 0 6.5px #d8ae5c,0 20px 40px -12px #000c;animation:wpU .4s cubic-bezier(.2,.8,.3,1)}#wrld .wst img{flex:none;width:92px;height:92px;object-fit:contain}#wrld .wst p{margin:0 0 14px;font:500 18px/1.45 var(--fb);text-wrap:pretty}#wrld .wst .wb{padding:0 18px}#wrld .wst .wb.go{background:linear-gradient(#ffd982,#efa93a);color:#2a1d05;box-shadow:inset 0 1.5px 0 #fff3cf,0 5px 0 #a56f18}#wrld:has(.wst) .wjp,#wrld:has(.wst) .whint,#wrld:has(.wp) .wst{display:none}@keyframes wpU{from{opacity:0;translate:0 40px}}
#wrld .wrow{display:flex;flex-wrap:wrap;gap:12px}#wrld .wp .wb{padding:0 16px}#wrld .wp .wb.go{background:linear-gradient(#ffd982,#efa93a);color:#2a1d05;box-shadow:inset 0 1.5px 0 #fff3cf,0 5px 0 #a56f18}#wrld .wsw{width:44px;height:44px;border:0;border-radius:50%;background:radial-gradient(circle at 34% 28%,#fff9,transparent 42%),var(--c);box-shadow:inset -5px -6px 9px #0004,0 3px 5px #0004}#wrld .wsw[aria-pressed=true]{outline:3px solid #a56f18;outline-offset:3px}
#wrld .wgo{display:grid;grid-template-columns:repeat(3,1fr);gap:14px 12px;margin-top:14px}#wrld .wgo a{display:grid;justify-items:center;gap:4px;padding:11px 4px 12px;border-radius:15px;font:600 13px/1.2 var(--fb);text-align:center;color:#3a2606;text-decoration:none;background:linear-gradient(#fffaf0,#efdcb4);box-shadow:inset 0 1.5px 0 #fff,0 5px 0 #b78a45,0 12px 14px -8px #0008}#wrld .wgo a:active{transform:translateY(4px);box-shadow:0 1px 0 #b78a45}#wrld .wgo img{width:46px;height:46px}
#wrld.insky .wjp,#wrld:has(.wp) .wjp,#wrld:has(.wp) .whint{display:none}
#wrld:has(~#intro) .wcv>*{opacity:0}
@media(max-width:700px){#wrld .wtop{left:8px;right:8px;top:calc(8px + env(safe-area-inset-top,0px));align-items:flex-start;gap:6px}#wrld .wtop>.wb,#wrld .wtop .vol button{flex:1 1 0;flex-direction:column;gap:4px;min-width:0;width:auto;height:58px;min-height:58px;padding:0 2px;border-radius:15px;font:600 11.5px/1.05 var(--fb)}#wrld .wtop .wb .tx{display:block;text-align:center}#wrld.insky .wl span{padding:5px 9px 6px;font-size:12px;border-radius:11px;max-width:132px;gap:5px}#wrld.insky .wl em{font-size:11.5px}#wrld:has(.wst) .wl{visibility:hidden}#wrld .wtop .vol{flex:1 1 0;min-width:0;margin:0;padding:0;height:auto;flex-direction:column;align-items:stretch;gap:0;background:#141b3d99}#wrld .wtop .vol button{flex:none;display:flex;align-items:center;justify-content:center;width:100%}#wrld .wtop .vol button span{display:block}
#wrld .whint{left:calc(50% + 34px);max-width:calc(100vw - 100px);padding:10px 14px;font-size:15px}#wrld.insky .whint{left:50%;max-width:calc(100vw - 36px)}#wrld .wtop .vol input{writing-mode:vertical-lr;direction:rtl;width:44px;height:112px;margin:4px auto 6px;flex:none}#wrld .wtop .vol input::-webkit-slider-runnable-track{width:10px;height:auto;background:linear-gradient(0deg,#efa93a var(--p),#0b103099 0)}#wrld .wtop .vol input::-webkit-slider-thumb{margin:0 0 0 -7px}#wrld .wtop .vol input::-moz-range-track{width:10px;height:100%;background:linear-gradient(0deg,#efa93a var(--p),#0b103099 0)}#wrld .wp{left:14px;right:14px;width:auto;top:auto;bottom:calc(14px + env(safe-area-inset-bottom,0px));max-height:62%;animation-name:wpU}#wrld .wst{align-items:flex-start;padding:16px 16px 20px;gap:12px}#wrld .wst img{width:64px;height:64px}#wrld .wst p{font-size:16.5px}#wrld .wst .wb{padding:0 14px;font-size:14.5px}#wrld .wact{bottom:calc(122px + env(safe-area-inset-bottom,0px))}#wrld kbd{display:none}}
@media(max-width:360px){#wrld .wtop{gap:4px}#wrld .wtop>.wb,#wrld .wtop .vol button{font-size:10.5px}#wrld .wst .wb{width:100%}}@media(hover:none){#wrld kbd{display:none}}@media(prefers-reduced-motion:reduce){#wrld .wp{animation:none}#wrld *{transition:none}}
.wrin{position:relative;z-index:3}html.wrl,html.wrl body{overflow:hidden}`;
const I={build:'<path d="M4 11.500 12 4l8 7.500M6 10v9.500h12V10M10 19.500v-5h4v5"/>',sky:'<circle cx="12" cy="12" r="5"/><path d="M3.5 16.5c-3-3 14-14 17-9s-11 14-17 9"/>',hand:'<path d="M8 12V5.500a1.500 1.500 0 0 1 3 0V11V4a1.500 1.500 0 0 1 3 0v7V5.500a1.500 1.500 0 0 1 3 0V14c0 4-2.500 7-6 7-3 0-4.500-1.500-6-4.500L3.500 13a1.500 1.500 0 0 1 2.500-1.500z"/>',time:'<circle cx="9" cy="10" r="4"/><path d="M9 2v1.5M9 16.5V18M1 10h1.5M3.4 4.4l1 1M3.4 15.6l1-1M14.6 4.4l-1 1M21.5 15.5A5.5 5.5 0 1 1 15 9.8a4.6 4.6 0 0 0 6.500 5.700"/>',cam:'<circle cx="12" cy="7.500" r="3.500"/><path d="M5 21c0-4.500 3-7 7-7s7 2.500 7 7"/>',plan:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h8M8 17h4"/>',up:'<path d="M12 20V5M5.500 11.500 12 5l6.500 6.500"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',back:'<path d="M19 12H5M11 6l-6 6 6 6"/>'};
const sv=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`,btn=(k,a,t,c)=>`<button type="button" class="wb ${c||''}" data-w="${a}" aria-label="${esc(t)}" title="${esc(t)}">${sv(k)}<span class="tx">${esc(t)}</span></button>`;

function ui(host,eng){
  const $=s=>host.querySelector(s),S=()=>A.S,touch=matchMedia('(pointer:coarse)').matches;
  host.insertAdjacentHTML('beforeend',`<div class="wlb"></div><div class="wtop">${btn('sky','sky',T('w_sky'))}${btn('time','time',T('w_time'))}${btn('cam','cam',T('w_cam'))}${btn('plan','plan',T('w_plan'),'pr')}</div><p class="whint" role="status" hidden></p><div class="wact"><button type="button" class="wb" data-w="act"><kbd>E</kbd><span class="tx"></span></button></div><button type="button" class="wb wbd" data-w="build" title="${esc(T('w_build'))}">${sv('build')}<span class="tx">${esc(T('w_build'))}</span></button><button type="button" class="wb wpar" data-w="parade">${sv('sky')}<span class="tx">${esc(T('w_par'))}</span></button>${touch?`<button type="button" class="wb wjp" data-w="jump" aria-label="${esc(T('w_jump'))}">${sv('up')}</button>`:''}<div class="wcv"><span>${esc(T('w_load'))}</span><i><u></u></i></div>`);
  const lb=$('.wlb'),hint=$('.whint'),actB=$('.wact'),LM=[{k:'rose',p:()=>[0,gnd(0,0)+2.35,0],at:[0,0],r:3.2,t:'w_rose'},{k:'tel',p:()=>[TEL[0],gnd(...TEL)+2.0,TEL[1]],at:TEL,r:2.6,t:'w_tel'},{k:'book',p:()=>[BOOK[0],gnd(...BOOK)+1.6,BOOK[1]],at:BOOK,r:2.6,t:'w_book'},{k:'fox',p:()=>[eng.F.x,eng.F.y+1.25,eng.F.z],r:3,t:'w_fox'}];if(eng.NY0)LM.push({k:'tree',p:()=>[eng.NY0.XT[0],gnd(...eng.NY0.XT)+eng.NY0.H+1.1,eng.NY0.XT[1]],at:eng.NY0.XT,r:4.6,t:'ny_tree',a:'ny_a',lb:()=>eng.NY0.label()});
  const els=new Map();let pn=null,cur=null,hT=0,ret=null;
  const tell=(s,ms)=>{hint.textContent=s;hint.hidden=false;hint.style.opacity=1;clearTimeout(hT);hT=setTimeout(()=>{hint.style.opacity=0;setTimeout(()=>{if(hint.style.opacity==='0')hint.hidden=true},500)},ms||6000)};
  const el=(k,h,go)=>{let e=els.get(k);if(!e){e=document.createElement('button');e.type='button';e.className='wl';e.dataset.w='lab';e.dataset.k=k;lb.appendChild(e);els.set(k,e)}if(e._h!==h){e._h=h;e.innerHTML='<span>'+h+'</span>'}if(e._g!==go){e._g=go;e.classList.toggle('go',!!go)}return e};
  const all=()=>[...LM.map(l=>({k:l.k,p:l.p(),h:l.lb?l.lb():`<b>${esc(T(l.t))}</b>`,far:l.lb?60:26})),...eng.PS.filter(p=>p.born<=eng.tm).map(p=>({k:'g'+p.id,p:(q=>[q.x,q.y+q.r*(1.32+p.p*.5),q.z])(eng.lift(p)),h:`<b>${esc(p.g.title)}</b><em>${Math.round(p.p*100)}%</em>`,far:60,pl:p})),...eng.HB.map(h=>({k:'h'+h.id,p:[h.x,h.y+h.sz*1.05+.62,h.z],h:`<b>${esc(h.t)}</b>${h.n?`<em>${esc(T('w_run',{n:h.n}))}</em>`:''}`,far:8.5})),...(eng.HB.length<10?[{k:'hnew',p:(b=>[b[0],gnd(...b)+.55,b[1]])(BED[eng.HB.length]),h:`<b>${esc(T('w_plant'))}</b>`,far:7,go:1}]:[]),{k:'new',p:(q=>[q.x,q.y+q.r*1.3,q.z])(eng.lift(eng.PS.new)),h:`<b>${esc(T('w_new'))}</b>`,far:60,go:1,pl:eng.PS.new}];
  /* что рядом: на это указывает большая кнопка */
  const nearest=()=>{const P=eng.P;if(eng.sky||eng.busy()||eng.land<1)return null;if(eng.bn)return null;if(P.on)return{k:'g'+P.on.id,t:T(P.on.open?'w_open':'w_crack')};let b=null,bd=1e9;for(const l of LM){const a=l.at||[eng.F.x,eng.F.z],d=hypot(P.x-a[0],P.z-a[1]);if(d<l.r&&d<bd&&!(l.k==='fox'&&b)){b={k:l.k,t:T(l.a||'w_a_'+l.k)};bd=d}}if(b&&b.k!=='fox')return b;{let hb=null,hd=1.9;for(const h of eng.HB){const d=hypot(P.x-h.x,P.z-h.z);if(d<hd&&!h.on){hd=d;hb={k:'h'+h.id,t:T('w_water')}}}if(!hb&&eng.HB.length<10){const c=BED[eng.HB.length];if(hypot(P.x-c[0],P.z-c[1])<1.7)hb={k:'hnew',t:T('w_plant')}}if(hb)return hb}if(A.MOD.yard&&(!b||b.k==='fox')){const y=A.MOD.yard.near(P,eng.tm);if(y)return y}
    for(const p of[...eng.PS,eng.PS.new]){const d=hypot(P.x-p.c[0],P.z-p.c[2]),da=atan2(p.c[0]-P.x,-(p.c[2]-P.z))-P.yaw;if(d<p.r+9&&d<bd+4&&cos(da)>.2){b={k:p.id?'g'+p.id:'new',t:T(!p.id?'w_new':p.open?'w_hop':'w_crack')};bd=d-4}}return b};
  const pl=k=>k==='new'?eng.PS.new:eng.PS.find(p=>'g'+p.id===k);
  /* сделать то, что написано на надписи или кнопке */
  const doIt=k=>{const P=eng.P;if(eng.sky)skyTo(0);if(k==='new'){bench(null);return}if(k==='tel'){skyTo(1);return}if(k==='book'&&!A.MOD.lantern){leave('mem');return}
    if(k==='hnew'){eng.still();A.habSheet(null);return}
    if(k[0]==='h'){const h=eng.HB.find(x=>'h'+x.id===k);if(!h)return;if(h.on){tell(T('w_wet',{t:h.t}),3500);return}eng.water(h);eng.say('drop');A.commit(['habits'],()=>{const x=S().habits.find(y=>y.id===h.id);if(x)x.log[A.todayK()]=1});setTimeout(()=>eng.say('done'),350);tell(T('w_grew',{t:h.t}),4500);return}
    if(k[0]==='y'){A.MOD.yard.act(k.slice(1),eng);return}
    if(k==='fox')eng.pet();
    const p=k[0]==='g'&&pl(k);if(p){if(!p.open)bench(p);else if(P.on===p)panel(k);else eng.hopTo(p,()=>panel(k));return}panel(k)};
  const walk=k=>{const P=eng.P,p=pl(k),l=LM.find(x=>x.k===k),hb=k==='hnew'?{x:BED[eng.HB.length][0],z:BED[eng.HB.length][1]}:k[0]==='h'&&eng.HB.find(x=>'h'+x.id===k),a=p?[p.c[0],p.c[2]]:hb?[hb.x,hb.z]:l.at||[eng.F.x,eng.F.z],d=hypot(P.x-a[0],P.z-a[1]);if(eng.sky||P.on||(p&&d<p.r+14)||d<(l?l.r:hb?1.8:0)){doIt(k);return}eng.goto(a[0],a[1],p?p.r+5:hb?1.4:l.r-.5,()=>doIt(k))};
  const skyTo=v=>{eng.sky=v;close();$('[data-w=sky]').classList.toggle('on',!!v);host.classList.toggle('insky',!!v);if(v){tell(T('w_skyh'),7000);hint.style.top='auto';hint.style.bottom='calc(98px + env(safe-area-inset-bottom,0px))'}else{hint.style.top=hint.style.bottom=''}};
  /* ---- карточки ---- */
  const li=(on,at,tx,lab)=>`<li class="${on?'done':''}">${A.ck(on,at,lab||tx)}<span>${esc(tx)}</span></li>`;
  const body={tree:()=>eng.NY0.body(),book:()=>A.MOD.lantern.book(),lamp:()=>A.MOD.lantern.one(),
    rose(){const G=S().goals.filter(g=>g.st!=='dream'),p=Math.round(W.avg*100),w=String((S().year&&S().year.word)||'').trim();return`<h2>${esc(T('w_rose'))}</h2><p>${esc(T('w_rose_p',{p,n:G.length}))}${w?' '+esc(T('w_word',{w})):''}</p><div class="wbar"><i style="transform:scaleX(${W.avg})"></i></div>${S().meta.sample?`<p>${esc(A.t('sample'))}</p><button type="button" class="wb pr" data-act="clearSample">${esc(T('w_clean'))}</button>`:''}<h3>${esc(T('w_sea'))}</h3><div class="wsg" role="group">${[0,1,2,3,4].map(i=>`<button type="button" data-w="sea" data-v="${i}" aria-pressed="${(+S().prefs.sea||0)===i}">${esc(T('w_sea'+i))}</button>`).join('')}</div><h3>${esc(T('w_all'))}</h3><div class="wgo">${[['today','home'],['goals','goal'],['habits','habit'],['stats','stats'],['mem','mem'],['board','board']].map(([v,i])=>`<a href="#${v}"><img src="assets/ui/${i}.webp" alt="" width="46" height="46">${esc(A.t('nav_'+v))}</a>`).join('')}</div>${A.MOD.yard?`<p style="margin-top:16px">${esc(T('w_star',{n:A.MOD.yard.left(),d:A.MOD.yard.today()}))}</p>`:''}<div class="wrow" style="margin-top:20px"><button type="button" class="wb pr" data-w="card">${esc(T('w_snap'))}</button></div>`},
    fox(){const qh=A.MOD.quest?A.MOD.quest.html():'',k=A.todayK(),t=S().tasks.filter(x=>x.date===k),h=A.dueHabits(k),n=t.filter(x=>x.done).length+h.filter(x=>x.log[k]).length,a=t.length+h.length;return`<h2>${esc(T(qh?'w_foxq':'w_fox'))}</h2>${qh&&!A.MOD.quest.got()?qh+`<h3>${esc(T('w_fox'))}</h3>`:''}<p>${esc(a?T(n===a?'w_fox_all':'w_fox_p',{n,a}):T('w_fox_0'))}</p><ul>${t.map(x=>li(x.done,`data-act="task" data-id="${esc(x.id)}"`,x.title)).join('')}${h.map(x=>li(!!x.log[k],`data-act="hab" data-id="${esc(x.id)}" data-k="${k}"`,x.title)).join('')}</ul><form data-w="addT"><input name="t" maxlength="120" autocomplete="off" aria-label="${esc(T('w_addT'))}" placeholder="${esc(T('w_addT'))}"><button class="wb" aria-label="${esc(T('w_add'))}">${sv('up')}</button></form>${qh&&A.MOD.quest.got()?qh:''}`},
    goal(p){const g=p.g,l=g.pl||{};return`<h2>${esc(g.title)}</h2><p>${esc(p.done?T('w_done'):T('w_goal_p',{p:Math.round(p.p*100)}))}</p><div class="wbar"><i style="transform:scaleX(${p.p})"></i></div>${g.ms.length?`<h3>${esc(T('w_steps'))}</h3><ul>${g.ms.map(m=>li(m.done,`data-act="ms" data-g="${esc(g.id)}" data-id="${esc(m.id)}"`,m.title)).join('')}</ul>`:''}<form data-w="addM" data-g="${esc(g.id)}"><input name="t" maxlength="120" autocomplete="off" aria-label="${esc(T('w_addM'))}" placeholder="${esc(T('w_addM'))}"><button class="wb" aria-label="${esc(T('w_add'))}">${sv('up')}</button></form>
      <div class="wrow" style="margin-top:20px"><button type="button" class="wb go" data-w="mold">${sv('hand')}${esc(T('w_mold'))}</button><button type="button" class="wb pr" data-w="edit">${esc(T('w_edit'))}</button><button type="button" class="wb pr" data-w="card">${esc(T('w_card'))}</button></div>`}};
  const fill=()=>{if(!pn)return;const p=pn.k[0]==='g'?pl(pn.k):null;if(pn.k[0]==='g'&&!p){close();return}const y=pn.e.scrollTop,ae=document.activeElement,k=pn.e.contains(ae)&&ae.dataset&&(ae.dataset.id?`[data-id="${ae.dataset.id}"]`:ae.dataset.w?`[data-w="${ae.dataset.w}"]${ae.dataset.v?`[data-v="${ae.dataset.v}"]`:''}`:ae.name?'input':'');pn.e.innerHTML=(p?body.goal(p):body[pn.k]())+`<button type="button" class="wx" data-w="close" aria-label="${esc(T('w_close'))}">${sv('x')}</button>`;pn.e.scrollTop=y;if(k){const x=pn.e.querySelector(k);if(x)x.focus({preventScroll:true})}};
  const panel=k=>{close();if(A.MOD.card)A.MOD.card.shut();eng.still();const e=document.createElement('section');e.className='wp';e.setAttribute('role','dialog');host.appendChild(e);pn={k,e};fill();e.setAttribute('aria-label',(e.querySelector('h2')||{}).textContent||'');if(!touch)e.querySelector('.wx').focus({preventScroll:true})};
  const close=()=>{if(!pn)return;if(A.MOD.lantern)A.MOD.lantern.shut();pn.e.remove();pn=null;eng.cv.focus({preventScroll:true})};
  const build=()=>{eng.still();close();if(eng.sky)skyTo(0);A.MOD.yard?A.MOD.yard.open():A.need('yard',()=>{if(W&&W.eng===eng)A.MOD.yard.open()},()=>A.toast(A.t('t_offline'),false))};
  /* взять планету в руки: новую (p пусто) или свою */
  const bench=p=>{eng.still();close();if(eng.sky)skyTo(0);if(A.MOD.bench)A.MOD.bench.open(p);else A.need('bench',()=>{if(W&&W.eng===eng)A.MOD.bench.open(p)},()=>A.goalSheet(p?p.g:null))};
  host.addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(!b||b.tagName==='FORM')return;const w=b.dataset.w;
    if(w==='act'){if(cur){eng.reach();doIt(cur.k)}}else if(w==='lab')walk(b.dataset.k);else if(w==='sky')skyTo(eng.sky?0:1);else if(w==='time'){eng.time()}else if(w==='cam'){eng.cam3=eng.cam3?0:1;b.classList.toggle('on',!!eng.cam3)}else if(w==='plan')leave('today');else if(w==='close')close();else if(w==='build')build();else if(w==='fq'){const v=b.dataset.v;close();if(v==='star'){const q=A.MOD.quest.star(eng);if(q){if(eng.P.on){eng.face_([q.x,gnd(q.x,q.z)+1,q.z])}else eng.goto(q.x,q.z,.4)}else tell(T('w_hi'),5000)}else walk(v)}else if(w==='diary')leave('mem');else if(w==='lnav'){A.MOD.lantern.go(+b.dataset.v);fill()}else if(w==='lone'){const id=b.dataset.v;panel('lamp');A.MOD.lantern.pick(id);fill()}else if(w==='parade'){const f=()=>{if(W&&W.eng===eng){skyTo(0);A.MOD.parade.open()}};A.MOD.parade?f():A.need('parade',f,()=>A.toast(A.t('t_offline'),false))}else if(w==='sea')A.commit(['prefs'],()=>{const v=+b.dataset.v;if(v)S().prefs.sea=v;else delete S().prefs.sea});else if(w==='card'){const id=pn&&pn.k[0]==='g'?pn.k.slice(1):null;close();eng.still();A.MOD.card?A.MOD.card.open(id):A.need('card',()=>{if(W&&W.eng===eng)A.MOD.card.open(id)},()=>A.toast(A.t('t_offline'),false))}else if(w==='salute'){close();eng.night();eng.salute(9);eng.P.pit=.32}else if(w==='wdel')A.commit(['year'],()=>{const y=S().year;y.toys=(y.toys||[]).filter(x=>x.id!==b.dataset.id)});else if(w==='wgoal'){const x=eng.NY0.toys().find(x=>x.id===b.dataset.id);if(x){close();A.goalSheet(null,{title:x.t})}}else if(w==='st')tale(b.dataset.v);else if(w==='mold'){const p=pl(pn.k);if(p)bench(p)}else if(w==='edit'){const p=pl(pn.k);if(p){close();A.goalSheet(p.g)}}
    if(b.closest('.wtop'))eng.cv.focus({preventScroll:true})});
  host.addEventListener('submit',e=>{e.preventDefault();const f=e.target,t=f.t.value.trim();if(!t)return;if(f.dataset.w==='lant'){close();const p=A.MOD.lantern.add(t,eng);eng.say('joy');eng.face_(p);tell(T('lt_up'),6000)}else if(f.dataset.w==='wish'){A.commit(['year'],()=>{const y=S().year;y.toys=[...(Array.isArray(y.toys)?y.toys:[]),{id:A.uid(),t,at:A.todayK()}]});const n=eng.NY0,p=n.spot(n.toys().length-1);eng.puff([n.XT[0]+p[0],gnd(...n.XT)+p[1],n.XT[1]+p[2]],40);eng.say('joy');tell(T('ny_hung'),5000)}else if(f.dataset.w==='addT')A.commit(['tasks'],()=>S().tasks.push({id:A.uid(),title:t,cat:(S().cats[0]||{}).id||'',date:A.todayK(),done:false,doneAt:null}));else A.commit(['goals'],()=>{const g=S().goals.find(x=>x.id===f.dataset.g);if(g)g.ms.push({id:A.uid(),m:0,title:t,done:false})});const i=pn&&pn.e.querySelector('input');if(i)i.focus()});

  /* ---- управление ---- */
  const free=e=>!(A.MOD.parade&&A.MOD.parade.on&&(e.code==='Escape'?(A.MOD.parade.shut(),1):1))&&!W.sheet()&&!eng.bn&&!/^(INPUT|TEXTAREA|SELECT)$/.test((e.target||{}).tagName||'');
  const kd=e=>{if(!free(e)||e.metaKey||e.ctrlKey||e.altKey)return;const c=e.code;if(A.MOD.yard&&A.MOD.yard.key(c)){e.preventDefault();return}if(c==='KeyB'&&!pn&&!st){build();return}if(c==='Escape'){if(A.MOD.card&&A.MOD.card.on)A.MOD.card.shut();else if(pn)close();else if(eng.sky)skyTo(0);return}
    if(c==='Enter'||c==='Space'){if(/^(BUTTON|A)$/.test((document.activeElement||{}).tagName)&&host.contains(document.activeElement))return}
    if(/^(Key[WASD]|Arrow|Space|Shift)/.test(c)){if(c!=='ShiftLeft'&&c!=='ShiftRight')e.preventDefault();if(c==='Space'&&!e.repeat)eng.jump();eng.key[c]=1;moved()}else if(c==='KeyE'||c==='Enter'){if(cur&&!pn){e.preventDefault();eng.reach();doIt(cur.k)}else if(pn&&c==='KeyE')close()}else if(c==='KeyM')skyTo(eng.sky?0:1)};
  const ku=e=>{eng.key[e.code]=0},blur=()=>{for(const k in eng.key)eng.key[k]=0;eng.joy.x=eng.joy.y=0};
  let mv=0;const moved=()=>{if(!mv){mv=1;try{localStorage.setItem('moy2027.wrh','1')}catch(q){}}};
  let look=null,js=null,jy=null;const cv=eng.cv;
  cv.addEventListener('pointerdown',e=>{if(eng.bn)return;cv.focus({preventScroll:true});if(eng.land<1)return;try{cv.setPointerCapture(e.pointerId)}catch(q){}if(e.pointerType==='touch'&&e.clientX<innerWidth*.45&&!js&&!eng.sky){js={id:e.pointerId,x:e.clientX,y:e.clientY};jy=document.createElement('div');jy.className='wjy';jy.innerHTML='<i></i>';jy.style.left=e.clientX+'px';jy.style.top=e.clientY+'px';host.appendChild(jy)}else if(!look)look={id:e.pointerId,x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,t:performance.now(),m:0}});
  cv.addEventListener('pointermove',e=>{if(js&&e.pointerId===js.id){let x=(e.clientX-js.x)/52,y=(js.y-e.clientY)/52;const l=hypot(x,y);if(l>1){x/=l;y/=l}eng.joy.x=x;eng.joy.y=y;eng.key.ShiftLeft=l>1.7?1:0;jy.firstChild.style.transform=`translate(${x*36}px,${-y*36}px)`;moved()}
    else if(look&&e.pointerId===look.id){const k=e.pointerType==='touch'?.0056:.0042,dx=e.clientX-look.x,dy=e.clientY-look.y;look.x=e.clientX;look.y=e.clientY;if(hypot(e.clientX-look.sx,e.clientY-look.sy)>6)look.m=1;if(look.m){if(eng.sky)eng.skA=eng.skA-dx*.006;else{eng.P.yaw-=dx*k;eng.P.pit=max(-1.25,min(1.3,eng.P.pit+dy*k))}}}});
  const pu=e=>{if(js&&e.pointerId===js.id){js=null;jy.remove();eng.joy.x=eng.joy.y=0;eng.key.ShiftLeft=0}else if(look&&e.pointerId===look.id){const l=look;look=null;if(!l.m&&e.type==='pointerup'&&performance.now()-l.t<350)tap(e.clientX,e.clientY)}};cv.addEventListener('pointerup',pu);cv.addEventListener('pointercancel',pu);
  cv.addEventListener('wheel',e=>{if(eng.bn)return;e.preventDefault();if(eng.land<1)return;if(eng.sky)eng.skA=eng.skA+e.deltaX*.003;else{eng.P.yaw+=max(-60,min(60,e.deltaX))*.0028;eng.P.pit=max(-1.25,min(1.3,eng.P.pit-max(-60,min(60,e.deltaY))*.0022))}},{passive:false});
  /* тап по траве: иду туда; тап по предмету или планете: иду к ним */
  const tap=(x,y)=>{const c=eng.C;if(!c||eng.busy()||eng.bn)return;if(pn){close();return}const w=innerWidth,h=innerHeight,a=(x/w*2-1)*c.h*c.as,b=(1-y/h*2)*c.h,d=K.nm([0,1,2].map(i=>c.f[i]+c.r[i]*a+c.u[i]*b));
    let hit=null,bt=1e9;for(const p of[...eng.PS,eng.PS.new]){const lf=eng.lift(p),o=K.sb(c.E,[lf.x,lf.y,lf.z]),q=K.dt(o,d),e=q*q-K.dt(o,o)+lf.r*lf.r;if(e>0){const t=-q-sqrt(e);if(t>0&&t<bt){bt=t;hit=p.id?'g'+p.id:'new'}}}
    for(const l of LM){const p=l.p(),o=K.sb([p[0],p[1]-.9,p[2]],c.E),q=K.dt(o,d);if(q>0&&q<bt&&hypot(...K.sb(o,d.map(v=>v*q)))<.8){bt=q;hit=l.k}}
    for(const h of eng.HB){const o=K.sb([h.x,h.y+h.sz*.7,h.z],c.E),q=K.dt(o,d);if(q>0&&q<bt&&hypot(...K.sb(o,d.map(v=>v*q)))<.5){bt=q;hit='h'+h.id}}
    if(!eng.sky&&A.MOD.lantern&&A.MOD.lantern.hit(c.E,d,bt)){const l=A.MOD.lantern,id=l.cur;panel('lamp');l.pick(id);fill();return}
    if(hit){if(!(eng.P.on&&hit==='g'+eng.P.on.id))walk(hit);else panel(hit);return}if(eng.sky||eng.P.on)return;
    for(let t=1;t<70;t+=.35){const p=K.ad(c.E,d,t);if(p[1]<gnd(p[0],p[2])){eng.goto(p[0],p[2],.5);moved();return}}};
  addEventListener('keydown',kd);addEventListener('keyup',ku);addEventListener('blur',blur);
  const jb=$('.wjp');if(jb)jb.addEventListener('pointerdown',e=>{e.preventDefault();eng.joy.j=1;eng.jump()}),jb.addEventListener('pointerup',()=>{eng.joy.j=0}),jb.addEventListener('pointercancel',()=>{eng.joy.j=0});
  const load=k=>{const u=$('.wcv u');u.style.transform=`scaleX(${k})`;if(k>=1){const c=$('.wcv');requestAnimationFrame(()=>requestAnimationFrame(()=>c.classList.add('off')));setTimeout(()=>c.remove(),1200)}};
  /* ---- лис встречает новичка: что это за место, что такое планета, слепить свою ---- */
  let st=null;const seen1=()=>{try{return localStorage.getItem('moy2027.st')}catch(q){return 1}},mark=()=>{try{localStorage.setItem('moy2027.st','1')}catch(q){}};
  const STEP=[{t:'w_s0',b:[['next','w_next','go'],['skip','w_skip']]},{t:'w_s1',b:[['next','w_next','go'],['skip','w_skip']],sky:1},{t:'w_s2',b:[['make','w_make','go'],['skip','w_later']]},{t:'w_s3',b:[['clean','w_clean','go'],['skip','w_keep']]},{t:'w_s4',b:[['skip','w_fine','go']]}];
  const story=i=>{if(st){st.remove();st=null}if(i==null)return;const s=STEP[i];if(!!s.sky!==!!eng.sky)skyTo(s.sky?1:0);hint.hidden=true;st=document.createElement('section');st.className='wst';st.setAttribute('role','dialog');st.setAttribute('aria-label',T('w_foxn'));st.dataset.i=i;st.innerHTML=`<img src="assets/worlds/prince/characters/fox.webp" alt="" width="92" height="92"><div><p role="status">${esc(T(s.t))}</p><div class="wrow">${s.b.map(([a,k,c])=>`<button type="button" class="wb ${c||'pr'}" data-w="st" data-v="${a}">${esc(T(k))}</button>`).join('')}</div></div>`;host.appendChild(st);eng.say('go');const f=st.querySelector('button');if(!touch)f.focus({preventScroll:true})};
  const tale=a=>{const i=+st.dataset.i;if(a==='next')story(i+1);else if(a==='make'){mark();story(null);bench(null)}else if(a==='clean'){story(null);A.commit(['goals','habits','tasks','wins','game'],()=>A.dropSamples());story(4);setTimeout(()=>{if(W&&W.eng===eng&&eng.PS.length)eng.face(eng.PS[eng.PS.length-1])},60)}else{mark();if(eng.sky)skyTo(0);story(null);if(i<3)keys();eng.cv.focus({preventScroll:true})}};
  const made=()=>{mark();if(S().meta.sample)setTimeout(()=>{if(W&&W.eng===eng&&!eng.bn&&S().meta.sample){close();story(3)}},900)};
  let sent=0;const landed=()=>{if(S().meta.sample&&!seen1())story(0);else keys();if(ny===1&&new Date().getDate()<4){let o=1;try{o=localStorage.getItem('moy2027.nyf');localStorage.setItem('moy2027.nyf','1')}catch(q){}if(!o)setTimeout(()=>{if(W&&W.eng===eng&&!st){eng.night();setTimeout(()=>{if(W&&W.eng===eng){eng.salute(16,null,.6);tell(T('ny_mid2',{y:A.YEAR}),9000)}},3500)}},800)}};const keys=()=>{let old=0;try{old=localStorage.getItem('moy2027.wrh')}catch(q){}if(old)return;tell(T(touch?'w_h1t':'w_h1'),11000);setTimeout(()=>{if(W&&W.eng===eng&&!sent){sent=1;tell(T('w_h2'),8000)}},12500)};
  /* шаг сделан: искры и маленький салют над планетой; цель закрыта: салют на всё небо */
  const cheer=(p,all)=>{const t=[p.c[0],p.c[1]+p.r*1.1,p.c[2]];eng.puff(t,36);if(all){eng.say('open');eng.salute(16,null,.4);tell(T('w_won',{t:p.g.title}),9000);if(eng.P.on===p)close();eng.P.pit=max(eng.P.pit,.22)}else{eng.say('joy');eng.salute(3,t,.3);tell(T('w_step',{n:p.md,a:p.ms}),4000)}};
  /* полночь: небо темнеет заранее, салют ровно в ноль */
  let ny=eng.NY0?eng.NY0.past()?1:0:2;const tick=()=>{if(ny===0){const l=new Date(A.YEAR,0,1)-Date.now();if(l<9000)eng.night();if(l<=0){ny=1;close();eng.salute(26,null,.7);eng.P.pit=max(eng.P.pit,.30);tell(T('ny_mid',{y:A.YEAR}),14000)}}const P=eng.P,c=eng.C,L=all(),vis=[],e_=innerWidth<701?128:122;const open=pn&&innerWidth<701;
    for(const l of L){const d=hypot(l.p[0]-P.x,l.p[2]-P.z),s=eng.scr(l.p);l.d=d;l.s=s;l.v=!!s&&eng.land===1&&!open&&!eng.busy()&&s[0]>-40&&s[0]<innerWidth+40&&s[1]>(eng.skT>.6?70:e_)&&s[1]<innerHeight-40&&((eng.skT>.6&&l.pl)||(d<l.far&&eng.skT<.2&&!(l.pl&&P.on===l.pl)))}
    /* надписи не налезают друг на друга: ближняя важнее */
    const vb=innerWidth<701&&host.querySelector('.wtop .vol'),vr=vb&&vb.getBoundingClientRect();const box=[];for(const l of L.filter(l=>l.v).sort((a,b)=>a.d-b.d)){const e=el(l.k,l.h,l.go),w=e._w||(e._w=e.offsetWidth||120),h=e._w&&e._h2||(e._h2=e.offsetHeight||44);let x=max(8,min(innerWidth-w-8,l.s[0]-w/2)),hit=()=>box.some(b=>x<b[0]+b[2]&&x+w>b[0]&&y<b[1]+h&&y+h>b[1]);let y=l.s[1]-h;for(let i=0;eng.skT>.6&&i<6&&hit();i++)y-=h+2;if(eng.skT>.6&&y<76){y=76;for(let i=0;i<9&&hit();i++)y+=h+2}if(vr&&x<vr.right+6&&y<vr.bottom+6&&y+h>vr.top)x=vr.right+8;if(hit()){l.v=0;continue}box.push([x,y,w]);e.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;vis.push(l.k)}
    for(const[k,e]of els){const v=vis.includes(k);if(e._v!==v){e._v=v;e.classList.toggle('on',v);e.tabIndex=v?0:-1;if(v)e._w=0,e._h2=0}if(!L.some(l=>l.k===k)){e.remove();els.delete(k)}}
    const n=pn||st||A.MOD.yard&&A.MOD.yard.on||A.MOD.card&&A.MOD.card.on?null:nearest();if((n&&n.k+n.t)!==(cur&&cur.k+cur.t)){cur=n;actB.classList.toggle('on',!!n);if(n)actB.querySelector('.tx').textContent=n.t}
    };
  return{glide(){let o=1;try{o=localStorage.getItem('moy2027.gl');localStorage.setItem('moy2027.gl','1')}catch(q){}if(!o)tell(T('w_glide'),5000)},cheer,made,story,load,landed,tick,sky:skyTo,close,fill,panel,tell,doIt,walk,bench,get pn(){return pn},stop(){removeEventListener('keydown',kd);removeEventListener('keyup',ku);removeEventListener('blur',blur);clearTimeout(hT)}}}

/* ================= вход и выход ================= */
const avg=()=>{const G=A.S.goals.filter(g=>g.st!=='dream');return G.length?G.reduce((a,g)=>a+A.gProg(g),0)/G.length:0};
const OUT=['.top','#side','#app','#rcol','#live','#l3t'],inert=v=>OUT.forEach(s=>document.querySelectorAll(s).forEach(e=>{e.inert=!!v}));
let bad=0;
function enter(){if(W||bad)return;const go=()=>{K=K||A.MOD.intro.kit;if(W)return;
    if(location.hash!=='#world')try{history.replaceState(null,'',location.pathname+location.search+'#world')}catch(e){}
    if(A.MOD.live&&A.MOD.live.on)A.MOD.live.pause();
    Z=A.MOD.orb;const host=document.createElement('div');host.id='wrld';host.setAttribute('role','application');host.setAttribute('aria-label',T('w_cv'));const intro=document.getElementById('intro');document.body.insertBefore(host,intro||document.getElementById('sheet')||null);
    W={avg:avg(),sheet:()=>!document.getElementById('sheet').hidden||!!document.querySelector('#rit:not([hidden])'),pause:1,fail(){bad=1;leave('today');A.toast(T('w_fail'),false)},ui:{load(){},landed(){},tick(){},sky(){}}};
    const e=start(host);if(e)e.NY0=A.MOD.ny&&A.MOD.ny.on()?A.MOD.ny:null;if(!e){W=null;bad=1;host.remove();location.hash='today';return}W.eng=e;W.host=host;W.ui=ui(host,e);if(!A.MOD.yard)A.need('yard',()=>{},()=>{});if(!A.MOD.lantern)A.need('lantern',()=>{},()=>{});if(!A.MOD.quest)A.need('quest',()=>{},()=>{});W.snd=null;const am=()=>{if(W&&W.eng===e)(W.snd=A.MOD.amb).world(W)},sd=()=>{if(!W||W.eng!==e)return;A.MOD.sound.mount(host.querySelector('.wtop'),1,1);A.MOD.amb?am():A.need('amb',am,()=>{})};A.MOD.sound?sd():A.need('sound',sd,()=>{});document.documentElement.classList.add('wrl');inert(1);e.cv.focus({preventScroll:true})};
  const m_=new Date(),g3=()=>(m_.getMonth()===11&&m_.getDate()>14||m_.getMonth()===0&&m_.getDate()<15)&&!A.MOD.ny?A.need('ny',go,go):go();
  const g2=()=>A.MOD.orb?g3():A.need('orb',g3,()=>{bad=1;leave('today')});A.MOD.intro?g2():A.need('intro',g2,()=>{})}
function shut(){if(!W)return;const w=W;W=null;if(A.MOD.bench)A.MOD.bench.drop();if(A.MOD.card)A.MOD.card.shut();if(A.MOD.yard)A.MOD.yard.shut();if(A.MOD.parade)A.MOD.parade.shut();if(w.snd)w.snd.leave();if(w.ui.stop)w.ui.stop();if(w.eng)w.eng.stop();w.host&&w.host.remove();document.documentElement.classList.remove('wrl');inert(0);A.live()}
/* уйти в планер: на экран v */
function leave(v){if(location.hash==='#'+v)shut();else location.hash=v;if(W)shut()}
A.reg('world',{css,enter,leave,get on(){return !!W},get w(){return W},
  after(){const h=location.hash==='#world';if(h&&!W&&!document.getElementById('intro'))enter();else if(!h&&W)shut();else if(W&&W.eng&&W.eng.ready){W.avg=avg();const n=new Set(W.eng.PS.map(p=>p.id)),was=new Map(W.eng.PS.map(p=>[p.id,p]));W.eng.planets();if(!W.eng.bn)for(const p of W.eng.PS){const o=was.get(p.id);if(o&&p.md>o.md)W.ui.cheer(p,p.done&&!o.done)}inert(1);W.ui.fill();if(A.MOD.quest)A.MOD.quest.check();const b=W.eng.PS.find(p=>!n.has(p.id));if(b&&!W.eng.bn){const w=W;W.eng.puff([b.c[0],b.c[1]+b.r,b.c[2]],60);W.eng.say('joy');w.ui.tell(T('w_born',{t:b.g.title}),6000);setTimeout(()=>{if(W===w&&!w.sheet())w.eng.hopTo(b)},900)}}},
i18n:{ru:{nav_world:'Мой мир',w_cv:'Мир Маленького принца',w_load:'Садимся на планету',w_sky:'Все планеты',w_time:'День и ночь',w_cam:'Увидеть себя',w_s_sky:'Планеты',w_s_time:'День/ночь',w_s_cam:'Я сам',w_plan:'Планер',w_jump:'Прыжок',w_close:'Закрыть',w_rose:'Роза года',w_tel:'Телескоп',w_book:'Книга дней',w_fox:'Дела на сегодня',w_new:'Создать планету',
  w_a_rose:'Подойти к розе',w_a_tel:'Увидеть все планеты',w_a_book:'Открыть дневник',w_a_fox:'Спросить лиса о делах',w_hop:'Запрыгнуть на планету',w_open:'Открыть цель',w_crack:'Раскрыть планету',w_mold:'Взять в руки',w_plant:'Посадить привычку',w_water:'Полить цветок',w_run:'{n} дн. подряд',w_par:'Парад планет',w_star:'Звёзд на стройку: {n}. Сегодня найдено {d} из 7.',w_sea:'Время года',w_sea0:'Сейчас',w_sea1:'Весна',w_sea2:'Лето',w_sea3:'Осень',w_sea4:'Зима',w_foxq:'Лис',w_hi:'Остались звёзды повыше: в небе и над планетами.',w_glide:'Ты паришь! Держи прыжок в воздухе, и шарф понесёт тебя.',w_build:'Строить',w_card:'Открытка',w_snap:'Сфотографировать мир',w_won:'Цель «{t}» достигнута! Планета получила кольцо.',w_step:'Шаг сделан: {n} из {a}. Дерево подросло.',w_wet:'«{t}» на сегодня уже полита.',w_grew:'«{t}» отмечена. Цветок растёт, пока не пропускаешь дни.',w_rose_p:'Планет-целей: {n}. Роза раскрыта на {p}%.',w_word:'Слово года: {w}.',w_all:'Весь планер',w_fox_p:'Сделано {n} из {a}. Отмечай прямо здесь.',w_fox_all:'Всё на сегодня сделано. Можно гулять.',w_fox_0:'На сегодня дел нет. Запиши первое.',w_addT:'Новое дело на сегодня',w_addM:'Новый шаг к цели',w_add:'Добавить',
  w_goal_p:'Пройдено {p}%. Чем больше сделано, тем выше дерево.',w_done:'Цель достигнута, планета получила кольцо.',w_steps:'Шаги',w_look:'Цвет планеты',w_col:'Цвет {n}',w_grow:'Что на ней растёт',w_t0:'Сакура',w_t1:'Дуб',w_t2:'Золотой клён',w_ring:'Кольцо',w_edit:'Изменить цель',w_born:'Новая планета: {t}',w_skyh:'Это все твои планеты. Нажми на любую, и ты окажешься на ней. Потяни, чтобы облететь вокруг.',
  w_h1:'Ходи на WASD, тяни мышью, чтобы смотреть вокруг. Пробел: прыжок, E: действие.',w_h1t:'Левым пальцем иди, правым смотри вокруг. Кнопка со стрелкой: прыжок.',w_h2:'Прыгни два раза и держи прыжок: полетишь на шарфе. Кнопка «Строить» обустраивает поле.',w_foxn:'Лис рассказывает',w_next:'Дальше',w_skip:'Пропустить',w_make:'Слепить планету',w_later:'Сначала погуляю',w_clean:'Убрать примеры',w_keep:'Пусть побудут',w_fine:'Пойду гулять',w_s0:'Привет, я Лис. Это твой 2027 год, только в виде маленького мира. Здесь ты Маленький принц.',w_s1:'Каждая планета это цель. Пока вокруг примеры: чем больше шагов сделано, тем выше на планете дерево.',w_s2:'Слепим твою первую? Раскроешь её руками, вырастишь горы, дашь имя цели, и планета полетит в небо.',w_s3:'Вот она, твоя. Шаги к цели отмечай прямо на ней. Примеры вокруг убрать?',w_s4:'Готово, теперь тут только твоё. У меня каждый день дела и три задания, весь планер внутри розы.',w_fail:'Мир не запустился на этом устройстве, открыли планер.'},
 uz:{nav_world:'Mening dunyom',w_cv:'Kichkina shahzoda dunyosi',w_load:'Sayyoraga qoʻnyapmiz',w_sky:'Barcha sayyoralar',w_time:'Kun va tun',w_cam:'Oʻzimni koʻrish',w_plan:'Planer',w_jump:'Sakrash',w_close:'Yopish',w_rose:'Yil atirguli',w_tel:'Teleskop',w_book:'Kunlar kitobi',w_fox:'Bugungi ishlar',w_new:'Sayyora yaratish',
  w_a_rose:'Atirgulga yaqinlashish',w_a_tel:'Barcha sayyoralarni koʻrish',w_a_book:'Kundalikni ochish',w_a_fox:'Tulkidan ishlarni soʻrash',w_hop:'Sayyoraga sakrash',w_open:'Maqsadni ochish',w_crack:'Sayyorani ochish',w_mold:'Qoʻlga olish',w_plant:'Odat ekish',w_water:'Gulni sugʻorish',w_run:'{n} kun ketma-ket',w_par:'Sayyoralar paradi',w_star:'Qurilish uchun yulduzlar: {n}. Bugun 7 tadan {d} tasi topildi.',w_sea:'Yil fasli',w_sea0:'Hozirgi',w_sea1:'Bahor',w_sea2:'Yoz',w_sea3:'Kuz',w_sea4:'Qish',w_foxq:'Tulki',w_hi:'Yuqoridagi yulduzlar qoldi: osmonda va sayyoralar ustida.',w_glide:'Uchyapsiz! Havoda sakrash tugmasini bosib turing, sharf sizni olib boradi.',w_build:'Qurish',w_card:'Otkritka',w_snap:'Dunyoni suratga olish',w_won:'«{t}» maqsadiga erishildi! Sayyora halqa oldi.',w_step:'Qadam bajarildi: {a} dan {n}. Daraxt oʻsdi.',w_wet:'«{t}» bugun sugʻorilgan.',w_grew:'«{t}» belgilandi. Kunlarni oʻtkazib yubormasangiz, gul oʻsaveradi.',w_rose_p:'Maqsad-sayyoralar: {n}. Atirgul {p}% ochilgan.',w_word:'Yil soʻzi: {w}.',w_all:'Butun planer',w_fox_p:'{a} tadan {n} tasi bajarildi. Shu yerda belgilang.',w_fox_all:'Bugungi hamma ish bajarildi. Sayr qilsa boʻladi.',w_fox_0:'Bugunga ish yoʻq. Birinchisini yozing.',w_addT:'Bugungi yangi ish',w_addM:'Maqsad sari yangi qadam',w_add:'Qoʻshish',
  w_goal_p:'{p}% bosib oʻtildi. Qancha koʻp bajarilsa, daraxt shuncha baland.',w_done:'Maqsadga erishildi, sayyora halqa oldi.',w_steps:'Qadamlar',w_look:'Sayyora rangi',w_col:'{n}-rang',w_grow:'Unda nima oʻsadi',w_t0:'Sakura',w_t1:'Eman',w_t2:'Oltin zarang',w_ring:'Halqa',w_edit:'Maqsadni oʻzgartirish',w_born:'Yangi sayyora: {t}',w_skyh:'Bular sizning barcha sayyoralaringiz. Birini bosing va unga oʻting. Aylanib chiqish uchun torting.',
  w_h1:'WASD bilan yuring, atrofga qarash uchun sichqonchani torting. Boʻsh joy: sakrash, E: harakat.',w_h1t:'Chap barmoq bilan yuring, oʻng barmoq bilan qarang. Strelkali tugma: sakrash.',w_h2:'Ikki marta sakrab, tugmani bosib turing: sharfda uchasiz. «Qurish» tugmasi dalani bezaydi.',w_foxn:'Tulki hikoya qiladi',w_next:'Keyingi',w_skip:'Oʻtkazib yuborish',w_make:'Sayyora yasash',w_later:'Avval sayr qilaman',w_clean:'Namunalarni olib tashlash',w_keep:'Tursin',w_fine:'Sayrga chiqaman',w_s0:'Salom, men Tulkiman. Bu sizning 2027-yilingiz, faqat kichkina dunyo koʻrinishida. Bu yerda siz Kichkina shahzodasiz.',w_s1:'Har bir sayyora bu maqsad. Hozircha atrofda namunalar: qancha koʻp qadam bajarilsa, sayyoradagi daraxt shuncha baland.',w_s2:'Birinchi sayyorangizni yasaymizmi? Uni qoʻlingiz bilan ochasiz, togʻ oʻstirasiz, maqsadga nom berasiz va u osmonga uchadi.',w_s3:'Mana u, sizniki. Qadamlarni shu yerning oʻzida belgilang. Atrofdagi namunalarni olib tashlaymizmi?',w_s4:'Tayyor, endi bu yerda faqat sizniki. Menda har kuni ishlar va uchta topshiriq bor, butun planer atirgul ichida.',w_fail:'Dunyo bu qurilmada ishga tushmadi, planer ochildi.'}}});
})(self.M27);
