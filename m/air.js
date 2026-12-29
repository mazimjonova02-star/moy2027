/* Мой 2027 · что летает вокруг планеты и новые вещи для неё: облака, луна, звёздная пыль, бабочки; вулкан, роза, барашек, колодец, баобаб, воздушный шар, маяк.
   goal.pl.a — что в небе планеты: сумма 1 облака, 2 луна, 4 пыль, 8 бабочки. Рисует m/world.js, выбирают в m/bench.js. */
(function(A){
const{sin,cos,PI,abs,max,min,hypot,sqrt,pow}=Math,TAU=PI*2,KEY=['vol','rosa','well','baob','bal','light','acl','amo','abw'];
function mesh(k){const kit=A.MOD.intro.kit,{mesh,surf,globe,vert,mc,ns,rn}=kit,m=mesh(),
  blob=(p,r,c,f,n)=>{const b=m.n,s=rn()*50;globe(m,[0,0,0],1,d=>(ns(d[0]*2.4+s,d[1]*2.4,d[2]*2.4)-.5)*(f||0),typeof c==='function'?c:()=>c,n||12,((n||12)*.75)|0,1);for(let i=b;i<m.n;i++){const o=i*10;for(let j=0;j<3;j++)m.v[o+j]=p[j]+m.v[o+j]*r[j]}},
  tube=(a,b,r0,r1,c,n)=>{const d=kit.nm(kit.sb(b,a)),x=kit.nm(kit.cx(d,[.31,.2,.93])),y=kit.cx(d,x),L=v=>a.map((q,i)=>q+(b[i]-q)*v);surf(m,(u,v)=>{const q=u*TAU,r=r0+(r1-r0)*v,o=L(v);return o.map((z,i)=>z+x[i]*cos(q)*r+y[i]*sin(q)*r)},n||8,3,c,(u,v)=>L(v))},
  lathe=(f,nu,nv,c,j)=>surf(m,(u,v)=>{const[r,y]=f(v,u),a=u*TAU,q=1+(j?j(u,v):0);return[sin(a)*r*q,y,cos(a)*r*q]},nu,nv,c,(u,v)=>{const q=f(v,u);return[0,q[1]-.12,0]}),
  wood=(u,v)=>mc([.36,.21,.12],[.66,.43,.26],ns(u*9,v*14,3)*.8+.1),stone=(u,v)=>mc([.36,.33,.40],[.70,.65,.70],ns(u*16,v*9,5));
  if(k==='vol'){const lava=(u,v)=>{const s=abs(((u*5+.10*sin(v*9))%1)-.5);return s<.075+.05*v&&v>.30&&(u*5|0)%2===0};
    lathe(v=>v<.86?[1.45*pow(1-v/.86,1.35)+.42,-.12+1.95*v/.86]:[.42-.30*(v-.86)/.14,1.83-.42*(v-.86)/.14],54,30,(u,v)=>v>.88?mc([1.4,.42,.08],[1.6,1.0,.30],(v-.88)*8):lava(u,v)?mc([1.0,.24,.05],[1.5,.70,.16],v):mc(mc([.22,.17,.20],[.44,.35,.36],ns(u*14,v*8,2)),[.60,.26,.16],max(0,v-.62)*1.6),(u,v)=>v>.86?0:(ns(sin(u*TAU)*2+7,v*4,cos(u*TAU)*2)-.5)*.42*(1-v*.7));}
  if(k==='rosa'){tube([0,-.05,0],[.03,.62,.02],.045,.035,[.22,.42,.16]);for(const s of[-1,1])surf(m,(u,v)=>[s*(.03+v*.36),.28+.16*v+.05*sin(u*PI),(u-.5)*.24*sin(v*PI)],4,6,(u,v)=>mc([.18,.36,.14],[.34,.58,.22],v),(u,v)=>[s*v*.36,0,0]);
    for(let i=0;i<4;i++){const R=[.07,.14,.215,.29][i],H=[.50,.48,.42,.32][i],w=u=>abs(sin(u*PI*(i?3+(i>2?2:0):2)+i*1.1));lathe((v,u)=>[R*(.20+.80*pow(v,.45))*(1+.06*w(u)+.16*max(0,v-.8)*i),.58+H*v*(.88+.12*w(u))],36,9,(u,v)=>mc([.36,.0,.05],[.98,.12,.20],v*v*.8+.2*w(u)*v))}
    blob([.02,.94,.02],[.12,.15,.12],[.62,.03,.09],.3,9);lathe(v=>[.60-.05*v,-.02+.07*v],28,2,[.92,.68,.28]);lathe(v=>[.56*(1-v),.05],28,2,(u,v)=>mc([.24,.42,.16],[.36,.55,.22],ns(u*20,v*9,1)));}
  if(k==='well'){for(let j=0;j<3;j++)for(let i=0;i<11;i++){const a=(i+(j%2)*.5)/11*TAU;blob([sin(a)*.56,.10+j*.20,cos(a)*.56],[.17,.115,.15],d=>mc([.40,.36,.44],[.76,.70,.74],ns(d[0]*3+i+j*3,d[1]*3,d[2]*3)),.3,8)}lathe(v=>[.48*(1-v),.48],24,2,[.14,.42,.56]);
    for(const s of[-1,1])tube([s*.60,.0,0],[s*.60,1.42,0],.06,.05,wood);tube([-.66,1.18,0],[.66,1.18,0],.055,.055,wood);tube([0,1.18,0],[0,.72,0],.014,.014,[.80,.68,.46]);lathe(v=>[.11+.035*v,.52+.20*v].map((q,i)=>q),12,3,wood);
    for(const s of[-1,1])surf(m,(u,v)=>[(u-.5)*1.72,1.88-v*.56,s*(.02+v*.62)],16,7,(u,v)=>mc([.46,.10,.12],[.80,.26,.20],((u*16|0)*7+(v*7|0)*5)%4/4),()=>[0,1.2,0])}
  if(k==='baob'){const F=v=>[.50-.10*sin(v*PI)-.10*v+.30*pow(1-v,6),-.10+1.75*v];lathe(F,28,14,(u,v)=>mc([.40,.28,.22],[.70,.54,.42],ns(u*22,v*4,2)*.8+.1),u=>.07*sin(u*TAU*7));
    for(let i=0;i<7;i++){const a=i*2.4,t=1.45+.12*(i%3),q=.60+.12*(i%2),e=[sin(a)*q,t+.62+.12*(i%3),cos(a)*q];tube([sin(a)*.22,t,cos(a)*.22],e,.13,.05,(u,v)=>mc([.42,.30,.23],[.66,.50,.38],v));blob([e[0]*1.12,e[1]+.12,e[2]*1.12],[.40,.20,.40],d=>mc([.16,.34,.12],[.46,.64,.22],.5+d[1]*.5),.5,11)}blob([0,2.28,0],[.46,.22,.46],d=>mc([.18,.36,.13],[.50,.68,.24],.5+d[1]*.5),.5,12)}
  if(k==='bal'){const C=[[.95,.30,.30],[1,.93,.80],[.98,.72,.25],[1,.93,.80]];lathe(v=>[max(.10,sin(min(1,v*1.02)*PI*.94+.10)*.92*(v<.35?.72+.8*v:1)),1.55+1.95*v],48,20,(u,v)=>mc(C[(u*12|0)%4],[.5,.2,.2],v<.05?.4:0));blob([0,3.44,0],[.32,.07,.32],[.95,.30,.30],0,12);
    for(let i=0;i<4;i++){const a=(i+.5)/4*TAU;tube([sin(a)*.20,1.12,cos(a)*.20],[sin(a)*.26,1.75,cos(a)*.26],.014,.014,[.55,.38,.22],5)}lathe(v=>[.20+.07*v,.80+.34*v],16,4,wood);lathe(v=>[.27*(1-v),1.0],16,2,[.30,.18,.10]);tube([0,.82,0],[.10,-.05,.06],.014,.014,[.80,.68,.46],5)}
  if(k==='light'){lathe(v=>[.50-.20*v+.12*pow(1-v,8),-.08+2.1*v],32,30,(u,v)=>((v*5+u*0)|0)%2?[1,.95,.88]:mc([.72,.10,.12],[.92,.22,.18],ns(u*9,v*9,1)));lathe(v=>[.44*(1-abs(v-.5)*.12),2.0+.09*v],26,3,[.36,.32,.42]);lathe(v=>[.20,2.08+.42*v],14,3,[1.6,1.25,.55]);
    for(let i=0;i<6;i++){const a=i/6*TAU;tube([sin(a)*.27,2.06,cos(a)*.27],[sin(a)*.27,2.52,cos(a)*.27],.02,.02,[.28,.24,.32],5)}lathe(v=>[.38*(1-v)+.01,2.50+.36*v],22,5,[.72,.12,.14]);blob([0,2.90,0],[.05,.06,.05],[1,.78,.30],0,7);
    surf(m,(u,v)=>{const s=(u-.5)*.62;return[sin(s)*(.62-.06*v),v*.56*(1-pow(abs(u-.5)*2,3)*.3)-.02,cos(s)*(.62-.06*v)]},8,5,[.34,.20,.14],()=>[0,.2,0])}
  if(k==='acl')for(const[x,y,z,r]of[[0,0,0,.52],[.52,-.06,.05,.38],[-.50,-.05,-.04,.40],[.20,.20,-.10,.38],[-.22,.16,.12,.34],[.88,-.12,0,.22],[-.86,-.12,.03,.24]])blob([x,y,z],[r,r*.72,r*.86],d=>mc([.74,.80,.94],[1.08,1.07,1.05],.5+d[1]*.6),.22,12);
  if(k==='amo'){const Q=Array.from({length:14},(_,i)=>{const y=1-2*(i+.5)/14,a=i*2.4,r=sqrt(1-y*y);return[sin(a)*r,y,cos(a)*r,.93+.05*(i%3)/3]}),dn=d=>{let h=0;for(const q of Q){const e=q[0]*d[0]+q[1]*d[1]+q[2]*d[2];if(e>q[3])h=max(h,min(1,(e-q[3])/(1-q[3])*3))}return h};globe(m,[0,0,0],1,d=>-.07*dn(d),d=>mc([.98,.92,.76],[.60,.56,.58],dn(d)*.75+.2*ns(d[0]*5,d[1]*5,d[2]*5)),40,30,1)}
  if(k==='abw')surf(m,(u,v)=>{const a=-.35+v*2.6,r=u*(v<.55?1:.78)*(.62+.38*sin(v*PI*2.2+.5));return[sin(a)*r,0,cos(a)*r]},4,14,(u,v)=>u>.8?[.20,.14,.22]:v<.55?mc([1,.80,.36],[1,.52,.30],u):mc([1,.88,.5],[.98,.60,.36],u),()=>[0,-1,0]);
  return m}
/* q: {c, r, R (оси планеты), a, d (расстояние), id} ; D: O, draw, need, B, t, dl */
const at=(q,v,k)=>{const R=q.R;return[0,1,2].map(i=>q.c[i]+(R[0][i]*v[0]+R[1][i]*v[1]+R[2][i]*v[2])*q.r*k)},dir=(q,v)=>{const R=q.R;return[0,1,2].map(i=>R[0][i]*v[0]+R[1][i]*v[1]+R[2][i]*v[2])};
const frame=(n,f)=>{const l=v=>{const m=hypot(...v)||1;return v.map(x=>x/m)},x=l([f[1]*n[2]-f[2]*n[1],f[2]*n[0]-f[0]*n[2],f[0]*n[1]-f[1]*n[0]]);return[x,n,[x[1]*n[2]-x[2]*n[1],x[2]*n[0]-x[0]*n[2],x[0]*n[1]-x[1]*n[0]]]};
const orb=(i,t,w,y)=>{const a=i*2.399+t*w,k=sqrt(1-y*y);return{v:[sin(a)*k,y,cos(a)*k],f:[cos(a),0,-sin(a)]}};
A.reg('air',{KEY,mesh,
  draw(D,q){if(!q.a)return;const t=D.t;
    if(q.a&1){D.need('acl');D.B(.10);for(let i=0;i<6;i++){const o=orb(i,t,.045,sin(i*2.1+.6)*.52),p=at(q,o.v,1.50+.06*sin(i*3+t*.3));D.O(...p,q.r*(.17+.05*(i%3)),frame(dir(q,o.v),dir(q,[-o.v[1]*o.f[2],o.v[0]*o.f[2]-o.v[2]*o.f[0],o.v[1]*o.f[0]].map(v=>-v))));D.draw('acl')}}
    if(q.a&2){D.need('amo');D.B(.20);const a=t*.12+.9,p=at(q,[sin(a)*.97,.24*cos(a*1.0),cos(a)*.97],1.86);D.O(...p,q.r*.21,q.R);D.draw('amo')}
    if(q.a&8&&q.d<34){D.need('abw');D.B(.22);for(let i=0;i<7;i++){const o=orb(i,t,.16+.03*(i%3),.62*sin(i*1.7+t*.21)),p=at(q,o.v,1.30+.07*sin(t*1.9+i*2)),F=frame(dir(q,o.v),dir(q,o.f)),w=.25+.95*abs(sin(t*(8+i%3)+i));for(const s of[1,-1]){const c=cos(w),e=sin(w);D.O(...p,max(q.r*.065,.004),[F[0].map((v,j)=>s*v*c+F[1][j]*e),F[1].map((v,j)=>v*c-s*F[0][j]*e),F[2]]);D.draw('abw')}}}},
  /* огоньки: пыль, искры вулкана, свет маяка */
  pts(add,l,q,t,dl){if(q.a&4)for(let i=0;i<70;i++){const a=i*2.399+t*(.10+.03*(i%4)),k=1.44+.34*((i*.618)%1),y=.34*sin(a+.7)+.05*sin(i*5);add(l,at(q,[sin(a),y,cos(a)],k),q.r*(.010+.008*(i%3)),0,[...[[1,.86,.52],[.72,.86,1],[1,.70,.86]][i%3],.55+.45*sin(t*2+i*1.9)])}
    if(q.D&&q.d<40)for(const o of q.D.P||[]){if(o.m!=='vol'&&o.m!=='light')continue;const n=dir(q,o.R[1]),b=at(q,o.p,1),h=o.s*q.r;if(o.m==='vol'){add(l,b.map((v,i)=>v+n[i]*h*1.75),-h*.95,0,[1,.42,.12,.42+.10*sin(t*3)]);for(let i=0;i<9;i++){const k=(t*.42+i/9)%1,w=i*2.4;add(l,b.map((v,j)=>v+n[j]*h*(1.7+1.5*k-1.1*k*k)+(j===0?sin(w):j===2?cos(w):0)*h*.55*k),h*.055*(1-k*.6),0,[1,.62-.3*k,.20,1-k])}}
      else add(l,b.map((v,i)=>v+n[i]*h*2.3),-h*1.5,0,[1,.82,.42,.16+.5*(1-dl)])}},
  i18n:{ru:{ai_1:'Облака',ai_2:'Луна',ai_4:'Звёздная пыль',ai_8:'Бабочки',be_o_vol:'Вулкан',be_o_rosa:'Роза',be_o_sheep:'Барашек',be_o_well:'Колодец',be_o_baob:'Баобаб',be_o_bal:'Воздушный шар',be_o_light:'Маяк',be_o_fence:'Заборчик'},uz:{ai_1:'Bulutlar',ai_2:'Oy',ai_4:'Yulduz changi',ai_8:'Kapalaklar',be_o_vol:'Vulqon',be_o_rosa:'Atirgul',be_o_sheep:'Qoʻzichoq',be_o_well:'Quduq',be_o_baob:'Baobab',be_o_bal:'Havo shari',be_o_light:'Mayoq',be_o_fence:'Panjara'}}});
})(self.M27);
