/* Акварельные наклейки для коллажей карты желаний: node tools/art/scrap.js → assets/scrap/*.svg
   Приём тот же, что у героев и значков (wc.js): пигмент с дрожащим краем, тёмная кромка, карандашный контур.
   Фон у всех прозрачный, поэтому наклейки ложатся на любую бумагу и на фото.
   Таблица ниже (ключ, viewBox, ширина на листе, названия) повторяется в b/board.js → ART. Новую наклейку добавлять в обе. */
const fs=require('fs'),path=require('path');const W=require('./wc');
const {f,seed,wash,stroke,blob,ell,spark,grp,mix,ribbon,smooth}=W;
const OUT=path.join(__dirname,'../../assets/scrap');fs.mkdirSync(OUT,{recursive:true});
const PE='#6b4a30',GR='#7f9c5c',GR2='#a3b46e',GO='#e3ad4c',GD='#b9832a';
const list=[];
const save=(n,vb,body,ru,defs='')=>{const s=W.svg(vb,body,{defs});fs.writeFileSync(path.join(OUT,n+'.svg'),s);list.push([n,vb,require('zlib').gzipSync(s,{level:9}).length,ru]);};
const rot=(P,a,cx=0,cy=0)=>{const r=a*Math.PI/180,c=Math.cos(r),s=Math.sin(r);return P.map(([x,y])=>[cx+(x-cx)*c-(y-cy)*s,cy+(x-cx)*s+(y-cy)*c])};
/* лист: основание x,y, длина L, угол a (градусы), ширина w */
const leaf=(x,y,L,a,w)=>rot([[0,0],[L*.25,-w*.9],[L*.6,-w],[L,0],[L*.6,w*.85],[L*.25,w*.8]],a).map(([u,v])=>[x+u,y+v]);
const leafW=(x,y,L,a,w,c=GR)=>wash(leaf(x,y,L,a,w),c,{pen:'#4e6a3a',penW:.5,edge:.4,j:.6})+stroke(rot([[0,0],[L*.85,0]],a).map(([u,v])=>[x+u,y+v]),'#4e6a3a',.5,.45);
const star=(cx,cy,R,r)=>{const P=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,k=i%2?r:R;P.push([cx+Math.cos(a)*k,cy+Math.sin(a)*k])}return P};
/* край почтовой марки: маска с полукруглыми вырезами */
const perf=(id,x,y,w,h,r=3.2,s=8)=>{let c='';for(let u=x;u<=x+w+.1;u+=s)c+=`<circle cx="${f(u)}" cy="${y}" r="${r}"/><circle cx="${f(u)}" cy="${y+h}" r="${r}"/>`;for(let v=y+s;v<y+h;v+=s)c+=`<circle cx="${x}" cy="${f(v)}" r="${r}"/><circle cx="${x+w}" cy="${f(v)}" r="${r}"/>`;
 return `<mask id="${id}"><rect x="${x-6}" y="${y-6}" width="${w+12}" height="${h+12}" fill="#fff"/><g fill="#000">${c}</g></mask>`};
const rectP=(x,y,w,h)=>[[x,y],[x+w/2,y],[x+w,y],[x+w,y+h/2],[x+w,y+h],[x+w/2,y+h],[x,y+h],[x,y+h/2]];

/* ромашки */
seed(31);{let b='';
 const fl=(cx,cy,r,a0)=>{let s='';for(let i=0;i<11;i++){const a=a0+i*360/11,ra=a*Math.PI/180;s+=wash(blob(cx+Math.cos(ra)*r*.58,cy+Math.sin(ra)*r*.58,r*.5,r*.19,a,.1,8),'#fbf6ea',{pen:'#a3937a',penW:.45,edge:0,dark:.14,lt:false,j:.5})}
  return s+wash(blob(cx,cy,r*.27,r*.27,0,.1,10),GO,{pen:'#8a5a1e',penW:.5,edge:.4})+`<circle cx="${f(cx-r*.08)}" cy="${f(cy-r*.08)}" r="${f(r*.08)}" fill="#fff3c8" opacity=".6"/>`};
 b+=stroke([[60,146],[56,110],[48,70],[40,40]],'#5c7a44',1.8,.9)+stroke([[60,146],[66,112],[78,84]],'#5c7a44',1.6,.9)+stroke([[58,146],[60,120],[30,96]],'#5c7a44',1.4,.85);
 b+=leafW(56,120,26,-140,6)+leafW(60,128,24,-40,5.5,GR2)+leafW(52,96,20,-150,5)+leafW(66,108,18,-30,4.5);
 b+=fl(40,38,26,8)+fl(80,82,20,20)+fl(30,94,15,0);
 b+=wash(blob(96,40,6,8,20,.12),'#f3e6c4',{pen:'#a3937a',penW:.4,edge:.3})+stroke([[78,84],[92,52],[96,46]],'#5c7a44',1,.8);
 save('daisy','0 0 120 150',grp(b),'Ромашки')}
/* лаванда */
seed(37);{let b='';
 [[30,150,26,20],[46,152,46,10],[62,150,66,24]].forEach(([x0,y0,x1,y1],k)=>{const L=[[x0,y0],[(x0+x1)/2+(k-1)*3,(y0+y1)/2+20],[x1,y1]];b+=stroke(L,'#6f8a55',1.3,.85);
  for(let i=0;i<9;i++){const t=i/9,x=x1+(x0-x1)*t*.45,y=y1+(y0-y1)*t*.45,s=i%2?1:-1;b+=wash(blob(x+s*3.4,y,3.6,5.2,s*25,.15,8),i%3?'#9a85cf':'#7f6bb8',{edge:0,j:.4,lt:false,pen:'#5a4a8e',penW:.35})}});
 b+=leafW(40,128,22,-120,3.4)+leafW(52,132,22,-60,3.2,GR2);
 b+=wash(ribbon([[22,118],[44,122],[68,116]],7,6),'#d9b28a',{edge:.35,pen:PE,penW:.4,j:.4});
 save('lavender','0 0 90 160',grp(b),'Лаванда')}
/* пудровый бант */
seed(41);{let b='';const C='#e7b1a6',P='#a8665c';
 b+=wash([[66,60],[56,78],[42,104],[52,100],[58,108],[72,64]],mix(C,'#d99486',.3),{pen:P,penW:.6,edge:.45});
 b+=wash([[74,60],[86,80],[100,104],[90,101],[84,108],[68,64]],mix(C,'#d99486',.3),{pen:P,penW:.6,edge:.45});
 b+=wash([[68,50],[54,32],[30,20],[12,30],[14,52],[34,62],[60,58]],C,{pen:P,penW:.7,edge:.5});
 b+=wash([[72,50],[86,32],[110,20],[128,30],[126,52],[106,62],[80,58]],C,{pen:P,penW:.7,edge:.5});
 b+=stroke([[24,32],[40,44],[58,52]],P,.6,.45)+stroke([[116,32],[100,44],[82,52]],P,.6,.45);
 b+=wash(blob(70,54,10,12,0,.1,10),mix(C,'#c97f72',.35),{pen:P,penW:.7,edge:.5});
 save('bow','0 0 140 112',grp(b),'Бант')}
/* бабочка */
seed(43);{let b='';const A='#f0b25e',B2='#e58c5a',P='#6b3a18';
 b+=wash([[60,50],[44,24],[22,10],[8,20],[12,44],[34,56]],A,{pen:P,penW:.6,edge:.5});
 b+=wash([[60,50],[76,24],[98,10],[112,20],[108,44],[86,56]],A,{pen:P,penW:.6,edge:.5});
 b+=wash([[58,56],[38,60],[22,74],[26,90],[44,88],[58,66]],B2,{pen:P,penW:.6,edge:.5});
 b+=wash([[62,56],[82,60],[98,74],[94,90],[76,88],[62,66]],B2,{pen:P,penW:.6,edge:.5});
 [[26,26,4],[94,26,4],[36,76,3],[84,76,3],[18,36,2.4],[102,36,2.4]].forEach(([x,y,r])=>b+=wash(blob(x,y,r,r,0,.15,8),'#fff2d6',{edge:.2,lt:false,dark:.05}));
 b+=wash(blob(60,56,3,16,0,.08,10),'#4a3426',{lt:false,edge:.3})+stroke([[59,42],[54,30],[48,24]],'#4a3426',.8,.8)+stroke([[61,42],[66,30],[72,24]],'#4a3426',.8,.8);
 save('butterfly','0 0 120 100',grp(b),'Бабочка')}
/* стопка книг */
seed(47);{let b='';
 const bk=(x,y,w,h,c,sk=0)=>{const P=[[x+sk,y],[x+w+sk,y],[x+w,y+h],[x,y+h]];return wash(P,c,{pen:'#3d2a22',penW:.6,edge:.45,j:.5})+wash([[x+w*.82+sk*.8,y+2],[x+w+sk-2,y+2],[x+w-2,y+h-2],[x+w*.82,y+h-2]],'#f4ead2',{lt:false,edge:.2,j:.3,dark:.08})+stroke([[x+w*.12,y+3],[x+w*.12,y+h-3]],mix(c,'#f6e1a8',.6),1.2,.7)+stroke([[x+w*.6,y+3],[x+w*.6,y+h-3]],mix(c,'#f6e1a8',.6),1,.6)};
 b+=bk(14,78,104,22,'#8b5a4a')+bk(22,56,92,22,'#6f86a8',2)+bk(10,36,100,20,'#8fa36e',-2)+bk(28,18,78,18,'#c98a6a',1);
 b+=wash(ribbon([[60,18],[60,8],[64,4]],3,2),'#c9545a',{lt:false,edge:.3,j:.2});
 save('books','0 0 130 104',grp(b),'Стопка книг')}
/* планета с кольцом */
seed(53);{let b='';const R0='#c9963c';
 const arc=(a0,a1)=>{const P=[];for(let i=0;i<=18;i++){const t=(a0+(a1-a0)*i/18)*Math.PI/180;P.push([70+Math.cos(t)*62,52+Math.sin(t)*15])}return rot(P,-14,70,52)};
 b+=stroke(arc(180,360),R0,4.6,.75)+stroke(arc(180,360),'#f3d690',1.6,.7);
 b+=wash(blob(70,52,32,32,0,.04,18),'#e3a868',{pen:'#8a5a2e',penW:.6,edge:.5,light:.45});
 b+=stroke([[42,42],[70,36],[98,44]],'#c47e46',3,.45)+stroke([[40,60],[72,58],[100,62]],'#f2c58e',3,.45);
 b+=stroke(arc(0,180),R0,4.6,.8)+stroke(arc(0,180),'#f3d690',1.6,.75);
 b+=spark(122,16,6,'#f3c45a')+spark(14,84,4,'#f3c45a');
 save('saturn','0 0 140 104',grp(b),'Планета с кольцом')}
/* марка с луной */
seed(59);{let b='';
 b+=wash(rectP(6,6,88,108),'#f4e7c9',{lt:false,edge:.35,j:.5,dark:.08});
 b+=wash(rectP(16,16,68,88),'#2f3f72',{edge:.4,light:.15,j:.6});
 const cres=[];for(let i=0;i<=12;i++){const t=(70+i*220/12)*Math.PI/180;cres.push([52+Math.cos(t)*20,58+Math.sin(t)*20])}for(let i=12;i>=0;i--){const t=(95+i*170/12)*Math.PI/180;cres.push([60+Math.cos(t)*15,54+Math.sin(t)*15])}
 b+=wash(cres,'#f3cf6a',{edge:.4,pen:GD,penW:.5,lt:true});
 b+=spark(68,30,5,'#f6d888')+spark(30,88,4,'#f6d888')+spark(72,86,3,'#f6d888')+`<circle cx="28" cy="32" r="1.4" fill="#f6d888"/><circle cx="74" cy="64" r="1.2" fill="#f6d888"/>`;
 save('moonstamp','0 0 100 120',`<g mask="url(#pm)">${grp(b)}</g>`,'Марка с луной',perf('pm',6,6,88,108))}
/* марка-пейзаж */
seed(61);{let b='';
 b+=wash(rectP(6,6,118,88),'#f6ecd4',{lt:false,edge:.35,j:.5,dark:.08});
 b+=wash(rectP(15,15,100,70),'#f3cf98',{edge:.3,light:.4,j:.5});
 b+=wash(blob(82,46,11,11,0,.06,12),'#ee9f4a',{edge:.3,lt:false});
 b+=wash([[15,62],[36,48],[58,56],[80,44],[115,58],[115,85],[15,85]],'#b5a6c9',{edge:.3,j:.6});
 b+=wash([[15,72],[40,60],[70,70],[96,60],[115,68],[115,85],[15,85]],'#8fa86e',{edge:.35,j:.6});
 b+=wash([[15,80],[50,72],[84,80],[115,76],[115,85],[15,85]],'#6f9154',{edge:.3,j:.5});
 save('landstamp','0 0 130 100',`<g mask="url(#pl)">${grp(b)}</g>`,'Марка с пейзажем',perf('pl',6,6,118,88))}
/* золотая скрепка */
seed(67);{const L=[[30,74],[30,16],[36,6],[44,6],[50,16],[50,62],[45,70],[40,62],[40,24]];
 const b=stroke(L,GD,4,.9)+stroke(L,'#f3d690',1.4,.8);
 save('clip','0 0 70 80',b,'Скрепка')}
/* лента васи */
seed(71);{let b='';
 const P=[[4,8],[80,6],[156,7],[152,14],[158,22],[153,30],[157,38],[154,43],[80,44],[6,43],[10,35],[3,27],[9,19],[4,13]];
 b+=wash(P,'#e8c2b6',{op:.85,edge:.25,lt:false,j:.25,dark:.12});
 let st='';for(let x=-10;x<170;x+=14)st+=`<path d="M${x} 46L${x+16} 4" stroke="#fbe9df" stroke-width="5" opacity=".55"/>`;
 b+=`<g clip-path="url(#wc)">${st}</g>`;
 save('washi','0 0 160 50',`<g opacity=".92">${grp(b)}</g>`,'Лента васи',`<clipPath id="wc"><path d="${smooth(P)}"/></clipPath>`)}
/* оливковая ветка */
seed(73);{let b='';const L=[[6,62],[40,48],[80,34],[134,16]];b+=stroke(L,'#5c6e3e',1.6,.85);
 [[24,55,-150],[24,55,-20],[48,45,-160],[48,45,-30],[72,37,-150],[72,37,-15],[96,29,-160],[96,29,-30],[118,21,-150],[118,21,-10]].forEach(([x,y,a],i)=>b+=leafW(x,y,20-i*.6,a,4.4,i%2?'#93a66b':'#7f9459'));
 b+=leafW(132,17,16,-20,4,'#a3b46e');
 save('branch','0 0 140 70',grp(b),'Веточка')}
/* роза */
seed(79);{let b='';const C='#d88a96',D='#b9606f';
 b+=stroke([[46,128],[44,96],[46,62]],'#5c7a44',1.8,.9)+leafW(45,104,24,-150,6)+leafW(45,90,22,-30,5.5,GR2);
 b+=wash(blob(46,44,26,22,0,.12,12),mix(C,'#f2c2c8',.3),{pen:D,penW:.6,edge:.5});
 b+=wash(blob(36,44,14,16,-20,.12,10),C,{pen:D,penW:.5,edge:.45})+wash(blob(56,44,14,16,20,.12,10),C,{pen:D,penW:.5,edge:.45});
 b+=wash(blob(46,38,12,10,0,.12,10),mix(C,D,.35),{pen:D,penW:.5,edge:.5});
 b+=stroke([[40,38],[46,32],[52,38],[46,42]],D,.9,.6);
 save('rose','0 0 92 130',grp(b),'Роза')}
/* сердечко карандашом */
seed(83);{const H=[[40,70],[16,48],[10,28],[22,14],[38,20],[40,26],[44,18],[60,14],[70,28],[64,48]];
 const b=`<path d="${smooth(W.jit(H,.8))}" fill="none" stroke="${PE}" stroke-width="2" stroke-linecap="round" opacity=".85"/><path d="${smooth(W.jit(H,1.6))}" fill="none" stroke="${PE}" stroke-width=".9" opacity=".5"/>`;
 save('heart','0 0 80 80',b,'Сердечко')}
/* рваная бумага */
seed(89);{let b='';const P=[];const n=28;for(let i=0;i<n;i++){const t=i/n*Math.PI*2,c=Math.cos(t),s=Math.sin(t),k=1/Math.max(Math.abs(c)/72,Math.abs(s)/56);P.push([80+c*k+(W.R()-.5)*5,65+s*k+(W.R()-.5)*5])}
 b+=wash(P,'#f2e2c2',{edge:.4,j:.4,lt:true,light:.4,dark:.1,sh:[1.5,2]});
 for(let y=36;y<110;y+=14)b+=stroke([[22,y],[138,y+1]],'#b7c7dc',.6,.5);
 save('paper','0 0 160 130',grp(b),'Рваная бумага')}
/* конверт */
seed(97);{let b='';
 b+=wash(rectP(8,14,104,68),'#f1dfc0',{pen:PE,penW:.6,edge:.45,lt:true});
 b+=stroke([[8,14],[60,52],[112,14]],PE,.9,.6)+stroke([[8,82],[46,46]],PE,.6,.35)+stroke([[112,82],[74,46]],PE,.6,.35);
 b+=wash(blob(60,52,9,9,0,.12,10),'#c9545a',{edge:.5,pen:'#7a2a2e',penW:.5})+wash([[60,57],[55,52],[56,48],[60,50],[64,48],[65,52]],'#e98a8a',{lt:false,edge:0,j:.2});
 save('envelope','0 0 120 90',grp(b),'Конверт')}
/* полумесяц */
seed(101);{let b='';const P=[];for(let i=0;i<=14;i++){const t=(60+i*240/14)*Math.PI/180;P.push([46+Math.cos(t)*38,50+Math.sin(t)*38])}for(let i=14;i>=0;i--){const t=(80+i*200/14)*Math.PI/180;P.push([60+Math.cos(t)*30,44+Math.sin(t)*30])}
 b+=wash(P,'#f1c65a',{pen:GD,penW:.6,edge:.5,light:.5});b+=spark(76,16,6,'#f3c45a')+spark(84,78,4,'#f3c45a');
 save('moon','0 0 96 100',grp(b),'Полумесяц')}
/* звёзды */
seed(103);{let b='';b+=wash(star(40,46,26,11),GO,{pen:'#a8741e',penW:.6,edge:.5,light:.5})+wash(star(92,24,14,6),'#f0c66a',{pen:'#a8741e',penW:.5,edge:.4})+wash(star(96,80,11,4.6),'#f0c66a',{pen:'#a8741e',penW:.5,edge:.4});
 b+=spark(70,56,6,'#f6d27a')+spark(14,88,4,'#f6d27a')+spark(64,10,3,'#f6d27a');
 save('stars','0 0 120 100',grp(b),'Звёзды')}
/* чашка */
seed(107);{let b='';
 b+=wash(blob(52,88,40,6,0,.08,12),'#e6d6b8',{pen:PE,penW:.5,edge:.35,lt:false});
 b+=wash([[20,44],[84,44],[78,76],[64,86],[40,86],[26,76]],'#f6efe2',{pen:'#8a7a6a',penW:.6,edge:.4,dark:.15});
 b+=stroke([[84,52],[96,54],[96,66],[80,70]],'#8a7a6a',2.4,.75);
 b+=wash(blob(52,46,30,4,0,.08,12),'#b9824e',{lt:false,edge:.3});
 b+=stroke([[30,60],[42,58],[52,64],[66,58],[76,60]],'#d88a96',1.4,.6)+wash(blob(52,64,4,3,0,.15,8),'#d88a96',{lt:false,edge:0});
 b+=stroke([[44,36],[40,26],[46,16]],'#b8a898',1.2,.45)+stroke([[58,36],[62,24],[56,12]],'#b8a898',1.2,.45);
 save('cup','0 0 110 100',grp(b),'Чашка')}

console.log(list.map(([n,vb,gz,ru])=>`${n}\t${vb}\t${gz}B gz\t${ru}`).join('\n'));
console.log('всего',list.reduce((a,x)=>a+x[2],0),'B gz');
