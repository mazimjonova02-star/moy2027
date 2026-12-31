/* Мой 2027 · факт дня и цитата в мире. В поле стоит маленькая пирамида: внутри факт дня из m/facts.js (тот же, что на Главной)
   и твоя цитата. При входе цитата один раз проступает в небе. Место выбирает m/world.js (PYR): там под неё песок.
   localStorage moy2027.wf: день, когда факт уже прочитан, до этого над вершиной горит звезда. */
(function(A){
const{sin,cos,PI,min,max,atan2,hypot}=Math,TAU=PI*2,T=(k,o)=>A.t(k,o),esc=A.esc,KEY=['pyr','pglow'],N=9,H=3.3,R=2.35;
const W=()=>A.MOD.world.w,at=()=>W().eng.world.pyr;
let rd='',ph=0;try{rd=localStorage.getItem('moy2027.wf')||''}catch(e){}
const fresh=()=>rd!==A.todayK();
function facts(){if(self.FACTS||facts.l)return;facts.l=1;const s=document.createElement('script');s.src='m/facts.js';s.onload=()=>{const w=W();if(w&&w.ui.pn&&w.ui.pn.k==='wise')w.ui.fill()};s.onerror=()=>{facts.l=0;s.remove();const w=W();if(w)w.ui.tell(A.t('t_offline'),4000)};document.head.appendChild(s)}
/* ph: какой по счёту факт о фараонах показан, 0 — обычный факт дня */
function fact(){const F=self.FACTS,d=new Date(),n=Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
  if(ph){const E=F.filter(f=>f[2]==='e');return E[(n+ph)%E.length]}return F[(n+(A.V.fx||0))*37%F.length]}
function mesh(k){const kit=A.MOD.intro.kit,{mc,ns}=kit,m=kit.mesh(),
  quad=(a,b,c,d,n,col)=>{const o=m.n;for(const p of[a,b,c,d])kit.vert(m,p,n,typeof col==='function'?col(p):col,0);m.i.push(o,o+1,o+2,o,o+2,o+3)},
  /* сторона s: точка (вбок, вверх, наружу) */
  side=s=>{const c=cos(s*PI/2),e=sin(s*PI/2);return[(x,y,z)=>[x*c+z*e,y,z*c-x*e],(x,y,z)=>[x*c+z*e,y,z*c-x*e]]};
  if(k==='pyr'){const h=H*.86/N;
    for(let s=0;s<4;s++){const[P]=side(s);
      for(let j=0;j<N;j++){const r=R*(1-j/N*.86),q=R*(1-(j+1)/N*.86),y0=j?j*h:-.7,y1=(j+1)*h,n=max(2,Math.round(r*2/.62));
        for(let i=0;i<n;i++){const a=-r+2*r*i/n,b=-r+2*r*(i+1)/n,g=ns(a*3+s*9,j*2.3,s*5+1),t=mc([.60,.44,.25],[.96,.79,.50],g),lo=t.map(v=>v*.70),sh=.018;
          /* проём входа в нижних рядах лицевой стороны */
          if(!s&&j<3&&b>-.40&&a<.40)continue;
          quad(P(a+sh,y0,r),P(b-sh,y0,r),P(b-sh,y1-sh,r),P(a+sh,y1-sh,r),P(0,0,1),p=>p[1]<y0+.1?lo:t);
          quad(P(a,y0,r-.03),P(b,y0,r-.03),P(b,y1,r-.03),P(a,y1,r-.03),P(0,0,1),[.44,.31,.18]);
          quad(P(a+sh,y1-sh,r),P(b-sh,y1-sh,r),P(b-sh,y1,r-sh),P(a+sh,y1,r-sh),P(0,.7,.7),t.map(v=>v*1.12))}
        /* верх ряда; в проёме его нет */const top=(a,b,c,d)=>quad(P(a,y1,r-.03),P(b,y1,r-.03),P(c,y1,q-.05),P(d,y1,q-.05),[0,1,0],p=>mc([.74,.57,.33],[.98,.83,.55],ns(p[0]*4,j,p[2]*4)));
        if(!s&&j<2){top(-r,-.5,-.5,-q);top(.5,r,q,.5)}else top(-r,r,q,-q)}}
    /* портал: косяки и перемычка */
    const box=(c,s,col)=>{for(let a=0;a<3;a++)for(const e of[-1,1]){const n=[0,0,0],b=(a+1)%3,d=(a+2)%3;n[a]=e;const P=(i,j)=>{const p=[0,0,0];p[a]=c[a]+e*s[a];p[b]=c[b]+i*s[b];p[d]=c[d]+j*s[d];return p};quad(P(-1,-1),P(1,-1),P(1,1),P(-1,1),n,col)}},st=p=>mc([.72,.54,.31],[.98,.82,.54],ns(p[0]*5,p[1]*5,p[2]*5));
    for(const s of[-1,1]){box([s*.56,.45,R-.12],[.17,.75,.32],st);box([s*.56,1.02,R+.205],[.10,.05,.012],[.20,.42,.62])}
    box([0,1.33,R-.12],[.86,.15,.36],st);box([0,1.52,R-.12],[.94,.045,.42],[.90,.62,.22]);
    return m}
  /* светится: вершина, проём, глаз и солнце на перемычке */
  const g=[1,.74,.26],y=H*.86-.02,r=R*.14+.05;for(let s=0;s<4;s++){const[P]=side(s),o=m.n;for(const p of[P(-r,y,r),P(r,y,r),[0,H+.12,0]])kit.vert(m,p,P(0,.6,.8),g,0);m.i.push(o,o+1,o+2)}
  quad([-.42,-.3,R-.36],[.42,-.3,R-.36],[.42,1.2,R-.36],[-.42,1.2,R-.36],[0,0,1],p=>p[1]>.5?[.50,.24,.07]:[1,.62,.22]);
  const z=R+.245,L=(q,w)=>{for(let i=1;i<q.length;i++){const a=q[i-1],b=q[i],dx=b[0]-a[0],dy=b[1]-a[1],l=hypot(dx,dy)||1,u=-dy/l*w,v=dx/l*w;quad([a[0]-u,a[1]-v,z],[b[0]-u,b[1]-v,z],[b[0]+u,b[1]+v,z],[a[0]+u,a[1]+v,z],[0,0,1],g)}},
    arc=(cx,cy,rx,ry,a,b)=>Array.from({length:13},(_,i)=>{const t=a+(b-a)*i/12;return[cx+cos(t)*rx,cy+sin(t)*ry]});
  L(arc(0,1.33,.17,.075,0,TAU),.012);L(arc(0,1.33,.045,.045,0,TAU),.02);L(arc(0,1.35,.21,.115,.35,PI-.35),.012);
  for(const s of[-1,1]){L(arc(s*.42,1.36,.045,.05,0,TAU),.011);L([[s*.42,1.31],[s*.42,1.22]],.011);L([[s*.42-.055,1.29],[s*.42+.055,1.29]],.011);L([[s*.62,1.24],[s*.66,1.30],[s*.70,1.24],[s*.74,1.30],[s*.78,1.24]],.010)}
  return m}
const yaw=()=>{const p=at();return atan2(1-p[0],6-p[1])};
/* цитата в небе: один раз за загрузку, когда приземлилась и ничего не открыто */
let shown=0,el=null,tm=0;
const hide=()=>{if(!el)return;const e=el;el=null;clearTimeout(tm);e.classList.add('off');const w=W();if(w)w.host.classList.remove('wqon');setTimeout(()=>e.remove(),700)};
function sky(){const w=W();if(!w||shown)return;const e=w.eng,h=w.host;
  if(e.land<1||e.sky||A.MOD.sun&&A.MOD.sun.k>.3||e.busy()||w.ui.pn||w.sheet()||document.getElementById('intro')||h.querySelector('.wst')||!h.querySelector('.whint').hidden){tm=setTimeout(sky,900);return}
  shown=1;const Q=A.quote.at(A.quote.pick()),ru=A.LANG==='ru';el=document.createElement('figure');el.className='wq';el.setAttribute('role','status');
  let i=0;el.innerHTML=`<blockquote>${(ru?Q[0]:Q[1]).split(' ').map(s=>`<span style="--i:${i++}">${esc(s)}</span>`).join(' ')}</blockquote><figcaption style="--i:${i+3}">${esc(ru?Q[2]:Q[3])}</figcaption>`;
  h.appendChild(el);h.classList.add('wqon');tm=setTimeout(()=>{hide();if(fresh())setTimeout(()=>{const w=W();if(w&&!w.ui.pn&&!w.eng.sky&&!(A.MOD.sun&&A.MOD.sun.k>.3))w.ui.tell(T('ws_call'),7000)},900)},6200+i*230)}
A.reg('wise',{KEY,mesh,fresh,wall:()=>[...at(),R+.55],light:()=>{const y=yaw(),p=at();return[p[0]+sin(y)*(R+.7),p[1]+cos(y)*(R+.7),3.4,1]},
  draw(D){const p=at();if(!p||!D.seen(p[0],D.gnd(...p)+1.4,p[1],3.6))return;const y=D.gnd(...p)-.04,a=yaw(),nt=1-D.dl;D.need('pyr');D.need('pglow');
    D.B(.02+.05*nt);D.O(p[0],y,p[1],1,a);D.draw('pyr',...p);D.B(.30+.45*nt+(fresh()?.10*sin(D.t*2.2):0));D.O(p[0],y,p[1],1,a);D.draw('pglow',...p)},
  pts(add,a,D){const p=at();if(!p)return;const y=D.gnd(...p),t=D.t,nt=1-D.dl,f=fresh();if(!D.seen(p[0],y+3,p[1],5))return;
    add(a,[p[0],y+H,p[1]],-(f?1.5:.9),0,[1,.80,.36,.22+.30*nt]);
    if(f){add(a,[p[0],y+H+.75+.08*sin(t*1.6),p[1]],.34+.05*sin(t*2.4),0,[1,.93,.62,1]);for(let i=0;i<14;i++){const k=(t*.16+i/14)%1,b=i*2.4+t*.7,r=.75*(1-k)+.1;add(a,[p[0]+sin(b)*r,y+H-.5+k*1.3,p[1]+cos(b)*r],.05,0,[1,.82,.42,sin(k*PI)*.9])}}},
  start(){facts();clearTimeout(tm);if(!shown)tm=setTimeout(sky,1400)},
  open(){ph=0;A.V.fx=0},
  more(v){if(v==='e')ph++;else{A.V.fx=(A.V.fx||0)+1;ph=0}const w=W();w.ui.fill();w.eng.say('go')},
  body(){facts();if(self.FACTS&&fresh()){rd=A.todayK();try{localStorage.setItem('moy2027.wf',rd)}catch(e){}}
    const ru=A.LANG==='ru',i=A.quote.pick(),Q=A.quote.at(i),k=A.quote.key(i),on=A.S.lib.qfav.includes(k);
    return`<h2>${esc(T('ws_t'))}</h2>${self.FACTS?`<p class="wsf" aria-live="polite">${esc(fact()[ru?0:1])}</p>`:`<p class="wsf">${esc(A.t('ld'))}</p>`}
    <div class="wrow"><button type="button" class="wb go" data-w="wise" data-v="n">${esc(T('ws_n'))}</button><button type="button" class="wb pr" data-w="wise" data-v="e">${esc(T('ws_e'))}</button></div>
    <h3>${esc(A.t('q_t'))}</h3><figure class="wsq"><blockquote>${esc(ru?Q[0]:Q[1])}</blockquote><figcaption>${esc(ru?Q[2]:Q[3])}</figcaption></figure>
    <div class="wrow"><button type="button" class="wb pr" data-act="quote">${esc(A.t('q_more'))}</button><button type="button" class="wb pr" data-act="qFav" data-k="${esc(k)}" aria-pressed="${on}">${esc(T(on?'ws_un':'ws_fav'))}</button></div>`},
  shut(){clearTimeout(tm);if(el){el.remove();el=null}},hide,
  css:`#wrld .wp .wsf{margin:10px 0 18px;font:500 19px/1.45 var(--fb);color:#2b2b45;text-wrap:pretty}#wrld .wp .wsq{margin:0 0 16px}#wrld .wp .wsq blockquote{margin:0;font:400 25px/1.25 var(--fn);color:#2b2b45;text-wrap:balance}#wrld .wp .wsq figcaption{margin-top:6px;font-size:15px;color:#5d5570}
#wrld .wq{position:absolute;left:50%;top:calc(17% + env(safe-area-inset-top,0px));width:min(760px,calc(100vw - 40px));margin:0;transform:translateX(-50%);text-align:center;pointer-events:none;z-index:2;transition:opacity .6s}#wrld .wq.off{opacity:0}
#wrld .wq::before{content:"";position:absolute;inset:-70px -90px;z-index:-1;background:radial-gradient(closest-side,#141b3d66,#141b3d40 55%,#141b3d00)}
#wrld .wq blockquote{margin:0;font:400 clamp(30px,4.6vw,50px)/1.18 var(--fn);color:#fff6e0;text-shadow:0 1px 3px #0b1030cc,0 2px 16px #0b1030;text-wrap:balance}#wrld .wq figcaption{margin-top:12px;font:600 16px/1.3 var(--fb);color:#ffd982;text-shadow:0 1px 6px #0b1030}
#wrld .wq span{display:inline-block}#wrld .wq span,#wrld .wq figcaption{animation:wqI .8s calc(var(--i)*.11s) both cubic-bezier(.2,.7,.2,1)}@keyframes wqI{from{opacity:0;translate:0 14px}}
#wrld.wqon .wl{opacity:0;pointer-events:none}#wrld:has(.wp) .wq,#wrld:has(.wst) .wq,#wrld:has(.whint:not([hidden])) .wq,#wrld.insky .wq,#wrld.wsh .wq,#wrld.inyd .wq,#wrld.inpd .wq{display:none}
@media(max-width:700px){#wrld .wq{top:calc(118px + env(safe-area-inset-top,0px));width:calc(100vw - 104px);left:calc(50% + 34px)}#wrld .wq::before{inset:-40px -34px}}@media(max-height:480px) and (orientation:landscape){#wrld .wq blockquote{font-size:26px}}@media(prefers-reduced-motion:reduce){#wrld .wq span,#wrld .wq figcaption{animation:none}}`,
  i18n:{ru:{ws_l:'Факт дня',ws_a:'Узнать факт дня',ws_t:'Факт дня',ws_n:'Ещё факт',ws_e:'Про фараонов',ws_fav:'В избранное',ws_un:'Убрать из избранного',ws_call:'Справа от розы стоит пирамида, внутри факт дня. Иди на звезду.'},
    uz:{ws_l:'Kun fakti',ws_a:'Kun faktini bilish',ws_t:'Kun fakti',ws_n:'Yana bir fakt',ws_e:'Firʼavnlar haqida',ws_fav:'Sevimlilarga',ws_un:'Sevimlilardan olib tashlash',ws_call:'Atirgulning oʻng tomonida piramida bor, ichida kun fakti. Yulduzga qarab yuring.'}}});
})(self.M27);
