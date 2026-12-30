/* Мой 2027 · как живёт Лис: решает, бежать, прыгать, повернуться или сесть (step), и ставит лапы (pose).
   Тел у него два: сидячее m/fox3d.js и на четырёх лапах m/foxrun3d.js. Суставы второго гнёт вершинный шейдер VSc в m/world.js.
   Мера модели: 1 = 25 см в поле, мордой к -Y, вверх Z. Угол плюс = низ уходит назад. */
(function(A){
const{sin,cos,PI,min,max,abs,exp,hypot,atan2,acos}=Math,TAU=PI*2,mix=(a,b,k)=>a+(b-a)*k,cl=(x,a=0,b=1)=>max(a,min(b,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},rnd=(a,b)=>a+Math.random()*(b-a);
/* бедро y z, колено y z, стопа y z, куда гнётся колено, доля шага на рыси и на галопе */
const LEG=[[-.66,1.46,-.70,.66,-.70,.12,-1,0,.45],[-.66,1.46,-.70,.66,-.70,.12,-1,.5,.57],[.80,1.50,1.12,.62,1.0,.12,1,.5,1],[.80,1.50,1.12,.62,1.0,.12,1,0,.12]].map(l=>{const[a,b,c,d,e,f]=l;return{h:[a,b],s:[e,f],k:l[6],o0:l[7],o1:l[8],A:hypot(c-a,d-b),B:hypot(e-c,f-d),u:atan2(c-a,b-d),l:atan2(e-c,d-f)}});
const spin=(p,y,z,a)=>{const c=cos(a),s=sin(a),q=p[0]-y,w=p[1]-z;return[y+c*q-s*w,z+s*q+c*w]};
const leap=(F,h,D)=>{if(!F.j)F.j={t:0,c:.14,D:D||.46,h,l:.22}};
/* o: dist до хозяйки, err угол до неё, hold сидеть смирно, jump она прыгнула. Возвращает поворот и путь за кадр */
function step(F,d,o){
  const joy=F.joy>0,far=!o.hold&&(o.dist>4.2||F.run&&o.dist>2.6);F.run=far;if(joy)F.joy-=d;
  F.trn=!o.hold&&abs(o.err)>(F.trn?.14:1.05);
  const act=far||joy||!!F.j||F.trn||F.v>.35;F.w=act?.5:F.w-d;F.s=cl(F.s+d*(act||F.w>0?1/.26:-1/.40));
  const ok=F.s>.7,fly=F.j&&F.j.t>F.j.c&&F.j.t<F.j.c+F.j.D,tv=far&&ok?cl(1.3+(o.dist-2.2)*1.2,1.5,9.5)*max(.15,cos(o.err)):0;
  if(!fly)F.v+=(tv-F.v)*(1-exp(-d*(tv>F.v?3.4:5.5)));if(F.v<.02)F.v=0;
  const wt=joy&&F.joy>1.1?6.4:(far||F.trn)&&ok?cl(o.err*5,-5.5,5.5):0;F.wy+=((fly?wt*.4:wt)-F.wy)*(1-exp(-d*11));
  /* шаг: чем быстрее, тем длиннее, лапа на земле не скользит */
  const g=ss(3.4,5.6,F.v),be=mix(.52,.29,g),S=min(2.3,1.1+.55*F.v)*ss(0,.5,F.v),f=F.v>.05?F.v*be/((o.k||.25)*max(.35,S)):0;F.G=g;F.be=be;F.S=S;F.st=max(ss(.05,.7,F.v),cl(abs(F.wy)/2));if(!fly)F.ph=(F.ph+d*max(f,min(2.2,abs(F.wy)*.6)))%1;
  /* прыжки: через кочку на бегу, следом за хозяйкой, от радости и просто так */
  if(F.s>.9){if(o.jump&&o.dist<9)leap(F,.85,.62);else if(joy&&F.joy<1.1&&F.joy>.2)leap(F,.62,.5);else if(far&&F.v>3.2&&(F.nj-=d)<0){F.nj=rnd(1.6,4.2);leap(F,.26+.045*F.v,.36+.018*F.v)}}
  else if(o.jump&&o.dist<9&&!o.hold)F.w=.5,F.s=max(F.s,.05),F.pj=.35;
  if(F.pj>0){F.pj-=d;F.w=.5;if(F.s>.9){F.pj=0;leap(F,.7,.56)}}
  if(!act&&!o.hold&&(F.id-=d)<0){F.id=rnd(14,28);F.pj=.6}
  if(F.j){F.j.t+=d;if(F.j.t>F.j.c+F.j.D&&!F.j.ld){F.j.ld=1;F.ph=mix(.98,.42,F.G)}if(F.j.t>F.j.c+F.j.D+F.j.l)F.j=null}
  F.hy+=(cl(o.err,-.95,.95)*(joy?.3:1)-F.hy)*(1-exp(-d*5));
  if((F.et-=d)<-.22)F.et=rnd(1.5,5);
  return{turn:F.wy*d,move:F.v*d}}
function pose(F,t,fl){
  let j=F.j,air=0,u=0,cr=0,jy=0;
  if(fl!=null){air=ss(0,.12,fl)*ss(1,.9,fl);u=fl}
  else if(j){const a=j.t-j.c;if(a<0)cr=ss(0,j.c,j.t);else if(a<j.D){u=a/j.D;air=ss(0,.16,u)*ss(1,.90,u);cr=1-ss(0,.14,u);jy=j.h*4*u*(1-u)}else{const q=(a-j.D)/j.l;cr=sin(PI*min(1,q*1.15+.12))*.9*(1-q*.3)}}
  const stand=fl!=null||F.s>.5,sit=stand?(fl!=null?0:(1-F.s)*2):0,e=stand?0:F.s*2,G=F.G||0,st=(F.st||0)*(1-air),ph=F.ph,q=TAU*ph;
  const twitch=F.et<0?sin(-F.et/.22*PI):0;
  if(!stand)return{stand,jy,pitch:.22*e*e,dz:0,dy:0,squash:1-.05*sin(e*PI)+.008*sin(t*2.1),hp:.05*sin(t*.9)-.10*e,hy:F.hy+.06*sin(t*.37),ear:.35*twitch};
  /* туловище */
  const flex=st*G*.34*cos(q-TAU*.95)+air*(.30-.55*abs(2*u-1))+cr*.22+sit*.12;
  const pitch=st*(G*-.15*cos(q-TAU*.2)+(1-G)*.025*sin(2*q))+air*mix(-.46,.48,ss(.05,.95,u))-.62*sit+(j&&!j.ld&&cr>0&&!air?-.10*cr:cr*.12);
  const dz=st*(G*(.10*cos(2*(q-TAU*.95))-.12)+(1-G)*.05*cos(2*q-.6))-.42*cr*(1-air)-.40*sit+(1-st)*(1-air)*.018*sin(t*2.4);
  const hw=(y,z)=>spin([y,z],.1,1.6,pitch),L=[],K=[];
  LEG.forEach((l,i)=>{const fr=i<2,g_=(x=>x*(1.5-.5*x*x))(cl((l.h[0]-.1)/.8,-1,1)),sp=-flex*g_;let h=spin(l.h,.1,1.6,sp);h=hw(...h);h[1]+=dz;
    /* куда поставить стопу */
    const p=(ph+1-(mix(l.o0,l.o1,G))%1)%1,b=F.be||.5,S=F.S||0;let y,z=l.s[1];if(p<b)y=S*(p/b-.5);else{const w=(p-b)/(1-b),k=w*w*(3-2*w);y=S*(.5-k);z+=sin(PI*w)*(.30+.34*G+(fr?.06:0))*st}
    y=l.s[0]+y*st-(fr?0:.34*sit)-(fr?.06:.22)*cr;
    if(air>0){const k=ss(.25,.95,u),a=fr?[mix(-.72,-1.42,k),mix(.86,.30,k)]:[mix(1.95,.62,k),mix(.34,.52,k)],w=hw(...a);y=mix(y,w[0],air);z=mix(z,w[1]+dz,air)}
    const dy=y-h[0],dw=h[1]-z,D=cl(hypot(dy,dw),.45,(l.A+l.B)*.996),c=atan2(dy,dw),al=acos(cl((l.A*l.A+D*D-l.B*l.B)/(2*l.A*D),-1,1)),au=c+l.k*al,ky=h[0]+sin(au)*l.A,kz=h[1]-cos(au)*l.A,al2=atan2(h[0]+sin(c)*D-ky,kz-(h[1]-cos(c)*D));
    L.push(au-l.u-sp-pitch);K.push(atan2(sin(al2-l.l-au+l.u),cos(al2-l.l-au+l.u)))});
  const wag=F.joy>0?.55:.16;
  return{stand,jy,pitch,dz,dy:-.12*sit,L1:L,L2:K,squash:1,hy:F.hy*(1-.5*air),hp:-(pitch*.75+flex*.8)+st*G*.10+.12*sit+(1-st)*.04*sin(t*.9),ear:st*G*.55+air*.35+.35*twitch+cr*.3,
    B1:[flex,mix(-.75+1.5*sit,.10,st)+air*mix(-.5,.75,u),.10+.14*st,wag+.10*(1-G)*st],tp:st>.5?q:t*(F.joy>0?13:2.6)}}
A.reg('fox',{step,pose,init:F=>Object.assign(F,{v:0,s:0,w:0,wy:0,ph:0,hy:0,et:2,nj:1.2,id:10,G:0,S:0,st:0,be:.5,j:null,pj:0,run:false,trn:false})});
})(self.M27);
