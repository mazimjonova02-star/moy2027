/* Мой 2027 · падающая звезда: каждую ночь одна падает в траву, на ней можно загадать желание. Желание = цель со статусом «Мечта»
   (S.goals, st:'dream'), ночью горит звездой над полем и одним касанием становится планетой. Рисует m/world.js. */
(function(A){
const{sin,cos,PI,abs,max,min,hypot,atan2,sqrt}=Math,TAU=PI*2,T=(k,v)=>A.t(k,v),esc=A.esc,DUR=2.6;
let g=null,s=null,had=0,wait=9,born='',bt=0;
const eng=()=>{const w=A.MOD.world.w;return w&&w.eng&&w.eng.ready?w.eng:null},ui=()=>A.MOD.world.w.ui;
const dreams=()=>A.S.goals.filter(x=>x.st==='dream'&&x.title).slice(-24);
/* место в небе зависит от самой мечты; вверх от горизонта на 24…52 градуса */
const dir=o=>{const h=k=>(A.MOD.orb.hsh(o.id+k)%9973)/9973,a=h('a')*TAU,e=.42+.50*h('e');return[sin(a)*cos(e),sin(e),-cos(a)*cos(e)]};
function fall(){const P=g.P,w=g.world;for(let k=0;k<40;k++){const a=P.yaw+(Math.random()-.5)*1.1,r=11+Math.random()*9,x=P.x+sin(a)*r,z=P.z-cos(a)*r;
    if(hypot(x,z)>88||w.wet(x,z)||w.keep().some(q=>hypot(q[0]-x,q[1]-z)<q[2]+1.2)||g.PS.some(q=>hypot(q.c[0]-x,q.c[2]-z)<q.r+2))continue;
    s={x,z,y:w.gnd(x,z),t:g.tm,dn:0,a:a+1.1};had=1;g.say('go');return}wait=4}
const gone=()=>{if(s){s=null;ui().unmark('star')}};
A.reg('star',{dreams,get on(){return!!(s&&s.dn)},
  step(d){const e=eng();if(!e)return;if(g!==e){g=e;s=null;had=0;wait=9}
    const n=e.s<-.2;if(!n){if(e.s>-.02&&!(ui().pn&&ui().pn.k==='star')){gone();had=0;wait=9}return}
    if(s){if(!s.dn&&e.tm-s.t>DUR){s.dn=1;e.puff([s.x,s.y+.4,s.z],60);e.say('open');ui().mark({k:'star',p:()=>[s?s.x:0,s?s.y+1.5:-99,s?s.z:0],at:[s.x,s.z],r:3.6,t:'sr_t',a:'sr_a',far:60});ui().tell(T('sr_fell'),8000)}return}
    if(!had&&!e.sky&&!e.bn&&(wait-=d)<0)fall()},
  draw(D){if(!s||!g||g.bn)return;const q=min(1,(D.t-s.t)/DUR);if(q<1||!D.seen(s.x,s.y+.6,s.z,1.4))return;D.need('star');D.B(.9);D.O(s.x,s.y+.62+.07*sin(D.t*1.4),s.z,1.15,atan2(g.P.x-s.x,g.P.z-s.z)+.7*sin(D.t*.6));D.draw('star',s.x,s.z)},
  pts(add,a,D){const e=eng();if(!e||e.bn)return;const nt=min(1,max(0,(-.05-e.s)*6)),E=e.C.E;
    if(nt>.02)for(const o of dreams()){const v=dir(o),k=o.id===born?min(1,max(0,(D.t-bt-3.2)/1.5)):1;if(!k)continue;const tw=.82+.18*sin(D.t*1.6+v[0]*20),p=[E[0]+v[0]*240,E[1]+v[1]*240,E[2]+v[2]*240];add(a,p,4.4*k*tw,0,[1,.90,.62,nt]);add(a,p,-24*k,0,[1,.74,.38,.62*nt*tw])}
    /* новое желание улетает на своё место */
    if(born){const o=dreams().find(x=>x.id===born),k=(D.t-bt)/3.4;if(!o||k>1.6)born='';else if(k<1){const v=dir(o),f=u=>{const w=max(0,u),z=w*w*(3-2*w)*w;return[bp[0]+v[0]*240*z,bp[1]+1+v[1]*240*z+w*3,bp[2]+v[2]*240*z]};for(let i=0;i<40;i++){const u=k-i*.0042,p=f(u),l=hypot(p[0]-E[0],p[1]-E[1],p[2]-E[2]);add(a,p,(.16+l*.012)*(1-i/44),0,[1,.90,.6,(1-i/40)])}}}
    if(!s)return;const q=(D.t-s.t)/DUR,G=[s.x,s.y+.6,s.z];
    if(q<1){const f=u=>{const k=1-u;return[G[0]+sin(s.a)*95*k,G[1]+80*k*k+22*k,G[2]-cos(s.a)*95*k]};for(let i=0;i<60;i++){const u=q-i*.0045;if(u<0)break;const p=f(u),l=hypot(p[0]-E[0],p[1]-E[1],p[2]-E[2]);add(a,p,(.14+l*.012)*(1-i/66),0,[1,.93-.006*i,.72-.006*i,1-i/60]);if(!i)add(a,p,-(1.5+l*.06),0,[1,.8,.45,.6])}return}
    add(a,G,-3.4-.3*sin(D.t*2),0,[1,.74,.34,.55]);for(let i=0;i<9;i++)add(a,[G[0],G[1]+i*1.25,G[2]],-(1.5-i*.08),0,[1,.82,.48,.26*(1-i/9)]);
    for(let i=0;i<14;i++){const k=(D.t*.28+i/14)%1,b=i*2.4+D.t*.4;add(a,[G[0]+cos(b)*(.75-k*.3),G[1]-.4+k*3,G[2]+sin(b)*(.75-k*.3)],.045,0,[1,.88,.55,sin(k*PI)])}},
  /* тап по звезде-мечте в небе */
  hit(d){const e=eng();if(!e||e.s>-.12)return'';let b=.9985,r='';for(const o of dreams()){const v=dir(o),q=v[0]*d[0]+v[1]*d[1]+v[2]*d[2];if(q>b){b=q;r=o.id}}return r},
  body(){const L=dreams().reverse();return`<h2>${esc(T(s?'sr_t':'sr_l'))}</h2>${s?`<p>${esc(T('sr_p'))}</p><form data-w="star"><input name="t" maxlength="120" autocomplete="off" aria-label="${esc(T('sr_ph'))}" placeholder="${esc(T('sr_ph'))}"><button class="wb go">${esc(T('sr_go'))}</button></form>`:`<p>${esc(T('sr_lp'))}</p>`}${L.length?`${s?`<h3>${esc(T('sr_l'))}</h3><p>${esc(T('sr_lp'))}</p>`:''}<ul class="srl">${L.map(o=>`<li><span>${esc(o.title)}</span><button type="button" class="wb pr" data-w="drm" data-v="${esc(o.id)}" aria-label="${esc(T('sr_mk')+': '+o.title)}">${esc(T('sr_mk'))}</button></li>`).join('')}</ul>`:''}`},
  send(t){const id=A.uid();bp=s?[s.x,s.y,s.z]:[g.P.x,g.P.y,g.P.z];born=id;bt=g.tm;gone();A.commit(['goals'],()=>A.S.goals.push({id,ms:[],title:t.slice(0,120),cat:(A.S.cats[0]||{}).id||'',st:'dream'}));const v=dir({id});g.say('joy');g.puff([bp[0],bp[1]+.8,bp[2]],50);g.face_([g.P.x+v[0]*50,g.P.y+1.6+v[1]*50,g.P.z+v[2]*50]);ui().tell(T('sr_up'),8000)},
  grow(id){A.commit(['goals'],()=>{const o=A.S.goals.find(x=>x.id===id);if(o&&o.st==='dream')o.st='active'})},
  shut(){g=null;s=null},
  css:`#wrld .wp form[data-w=star]{flex-wrap:wrap}#wrld .wp form[data-w=star] input{flex:1 1 100%}#wrld .wp form[data-w=star] .wb{width:auto;padding:0 22px}#wrld .wp .srl{display:grid;gap:8px;margin:12px 0 0}#wrld .wp .srl li{display:grid;grid-template-columns:1fr auto;align-items:center;gap:12px;min-height:56px;padding:6px 8px 8px 14px;border:0;border-radius:12px;background:#fff8e6;box-shadow:inset 0 0 0 1px #d9c493}#wrld .srl span{font:500 16px/1.35 var(--fb);overflow-wrap:anywhere}#wrld .srl .wb{min-height:44px;padding:0 14px;font-size:14px}`,
  i18n:{ru:{sr_t:'Упавшая звезда',sr_a:'Загадать желание',sr_fell:'В траву упала звезда. Подойди и загадай желание.',sr_p:'Загадай желание, и звезда вернётся на небо вместе с ним.',sr_ph:'Чего очень хочется?',sr_go:'Отпустить в небо',sr_l:'Звёзды-мечты',sr_lp:'По ночам они горят над полем. Любую можно превратить в планету и начать путь.',sr_mk:'В планету',sr_up:'Желание на небе. Найдёшь его там каждую ночь.'},uz:{sr_t:'Tushgan yulduz',sr_a:'Orzu qilish',sr_fell:'Oʻtga yulduz tushdi. Yaqinlashing va orzu qiling.',sr_p:'Orzu qiling, yulduz u bilan birga osmonga qaytadi.',sr_ph:'Nimani juda xohlaysiz?',sr_go:'Osmonga uchirish',sr_l:'Orzu yulduzlari',sr_lp:'Tunda ular dala ustida porlaydi. Istalganini sayyoraga aylantirib, yoʻlni boshlash mumkin.',sr_mk:'Sayyoraga',sr_up:'Orzu osmonda. Uni har kecha oʻsha yerdan topasiz.'}}});
let bp=[0,0,0];
})(self.M27);
