/* Акварельные значки интерфейса «Мой 2027»: node tools/art/ui.js → assets/ui/*.svg
   Тот же приём, что у героев (wc.js): заливка пигментом, тёмная кромка, карандашный контур.
   Значки одни на все миры: тёплая охра, зелень и роза хорошо читаются и на кремовой бумаге, и на тёмных картах. */
const fs=require('fs'),path=require('path');const W=require('./wc');
const {f,seed,wash,stroke,blob,ell,spark,grp,mix,ribbon}=W;
const OUT=path.join(__dirname,'../../assets/ui');fs.mkdirSync(OUT,{recursive:true});
const GO='#e9b24a',OC='#c98a3a',GR='#6f9b54',RO='#d9545a',PE='#6b4a30';
const save=(n,vb,body,css='')=>{const s=W.svg(vb,body,{css});fs.writeFileSync(path.join(OUT,n+'.svg'),s);console.log(n,s.length)};
const star=(cx,cy,R,r)=>{const P=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,k=i%2?r:R;P.push([cx+Math.cos(a)*k,cy+Math.sin(a)*k])}return P};

/* мишень со стрелой — цели */
seed(3);{let b='';
 b+=wash(blob(24,26,18,18,0,.06,16),'#f3dcae',{edge:.5,pen:PE,penW:.6});
 b+=wash(blob(24,26,12.5,12.5,0,.07,14),OC,{edge:.4,pen:PE,penW:.5});
 b+=wash(blob(24,26,7.5,7.5,0,.08,12),'#f3dcae',{edge:.3,lt:false});
 b+=wash(blob(24,26,3.6,3.6,0,.1,10),RO,{edge:.3,lt:false});
 b+=stroke([[25,25],[43,8]],PE,1.6,.85)+wash([[40,5],[46,3],[44,9],[47,11],[41,12],[38,8]],GR,{edge:.3,lt:false,j:.4});
 save('goal','0 0 48 48',grp(b))}
/* росток — привычки */
seed(5);{let b='';
 b+=wash(blob(24,41,13,4,0,.12),'#b98a5a',{edge:.3,lt:false,op:.7});
 b+=stroke([[24,41],[24,30],[23,20]],'#4e7a3e',2,.9);
 b+=wash([[23,28],[14,26],[7,19],[9,14],[17,15],[23,22]],GR,{pen:'#3e6430',penW:.5});
 b+=wash([[24,22],[30,14],[40,10],[42,15],[37,22],[25,25]],mix(GR,'#a9c46a',.35),{pen:'#3e6430',penW:.5});
 b+=stroke([[10,17],[22,25]],'#3e6430',.7,.5)+stroke([[40,12],[26,23]],'#3e6430',.7,.5);
 save('habit','0 0 48 48',grp(b))}
/* цветок — победы и сад */
seed(8);{let b='';
 for(let i=0;i<6;i++){const a=i*60*Math.PI/180,x=24+Math.cos(a)*10,y=23+Math.sin(a)*10;b+=wash(blob(x,y,8,6.4,i*60,.12),i%2?'#f0b25e':'#e99b52',{pen:'#9a5a26',penW:.5,edge:.4})}
 b+=wash(blob(24,23,6,6,0,.1),'#c7702e',{edge:.4,pen:'#6b3a18',penW:.5});
 b+=`<circle cx="22" cy="21" r="1.4" fill="#fff1c8" opacity=".7"/>`;
 save('flower','0 0 48 48',grp(b))}
/* звезда — прогресс года */
seed(13);{let b='';
 b+=wash(star(24,24,20,8.4),GO,{pen:'#a8741e',penW:.6,edge:.5,light:.5});
 b+=spark(40,8,3.2,'#f6d27a')+spark(8,38,2.4,'#f6d27a');
 save('star','0 0 48 48',grp(b),'')}
/* фонарь — квест дня */
seed(17);{let b='';
 b+=stroke([[24,3],[24,8]],PE,1.4,.8)+`<circle cx="24" cy="4" r="2.4" fill="none" stroke="${PE}" stroke-width="1.2" opacity=".8"/>`;
 b+=wash([[16,9],[32,9],[30,13],[18,13]],'#4a3a2e',{lt:false,edge:.3});
 b+=`<circle class="lg" cx="24" cy="25" r="13" fill="url(#lgl)"/>`;
 b+=wash([[17,13],[31,13],[33,36],[15,36]],'#f8d98c',{edge:.35,light:.7,dark:.12});
 b+=stroke([[17,13],[15,36]],'#4a3a2e',1.6,.9)+stroke([[31,13],[33,36]],'#4a3a2e',1.6,.9)+stroke([[24,13],[24,36]],'#4a3a2e',.9,.6);
 b+=wash(blob(24,27,3,5,0,.15),'#f39a34',{edge:0,lt:false,op:.85});
 b+=wash([[13,36],[35,36],[33,41],[15,41]],'#4a3a2e',{lt:false,edge:.3});
 save('lantern','0 0 48 48',grp(b).replace('<g>',`<defs>${W.glow('lgl','#ffd36b',.75)}</defs><g>`),'.lg{animation:lg 3.2s ease-in-out infinite alternate;transform-origin:24px 25px}@keyframes lg{from{opacity:.55;transform:scale(.9)}to{opacity:1;transform:scale(1.08)}}')}
/* перо — совет дня */
seed(21);{let b='';
 const sp=[[6,44],[13,35],[20,26],[28,17],[40,6]];
 const A=[],B=[];for(let i=0;i<=8;i++){const t=i/8,x=10+t*30,y=40-t*34,w=Math.sin(Math.PI*Math.min(1,t*1.1))*7*(t<.15?.3:1);A.push([x-w*.75,y-w*.65]);B.push([x+w*.75,y+w*.65])}
 b+=wash(A.concat(B.reverse()),'#e8c98e',{pen:'#8a6a3e',penW:.5,edge:.4});
 b+=stroke(sp,'#8a6a3e',1.1,.85);
 for(let i=1;i<4;i++){const [x,y]=sp[i];b+=stroke([[x,y],[x-5,y-2]],'#8a6a3e',.6,.5)+stroke([[x,y],[x+2,y+5]],'#8a6a3e',.6,.5)}
 save('feather','0 0 48 48',grp(b))}
/* лейка — полить */
seed(25);{let b='';
 b+=wash([[12,20],[30,20],[32,38],[10,38]],'#9cb4b8',{pen:'#4a5e62',penW:.6,edge:.45});
 b+=wash([[30,26],[42,15],[44,17],[33,32]],'#9cb4b8',{pen:'#4a5e62',penW:.5,lt:false});
 b+=stroke([[13,22],[6,26],[8,33],[11,34]],'#4a5e62',1.8,.8)+stroke([[14,20],[21,12],[28,20]],'#4a5e62',1.6,.8);
 b+=`<g fill="#7fb6d6" opacity=".8"><circle cx="45" cy="22" r="1.1"/><circle cx="46" cy="27" r="1"/><circle cx="43" cy="25" r=".9"/></g>`;
 save('can','0 0 48 48',grp(b))}
/* капля — вода для сада */
seed(29);{let b='';
 b+=wash([[24,6],[31,20],[33,28],[30,36],[24,40],[18,36],[15,28],[17,20]],'#6fa8d8',{pen:'#3a6a96',penW:.6,light:.6});
 save('drop','0 0 48 48',grp(b))}
/* настроение: пять лиц — акварельное пятно цвета настроения и карандашные черты */
const MO=[['#9fb0c8',-1],['#b9b4c8',-.5],['#e2cfa0',0],['#f0c27a',.6],['#f2b45a',1]];
MO.forEach(([c,k],i)=>{seed(40+i);let b='';
 b+=wash(blob(24,24,18,18,0,.05,16),c,{pen:PE,penW:.6,edge:.45,light:.45});
 b+=`<ellipse cx="17.5" cy="21" rx="1.7" ry="2.2" fill="${PE}"/><ellipse cx="30.5" cy="21" rx="1.7" ry="2.2" fill="${PE}"/>`;
 const y=31,d=k*5;b+=stroke([[16,y-d*.2],[24,y+d],[32,y-d*.2]],PE,1.4,.9);
 if(i===0)b+=stroke([[14,17],[19,15.5]],PE,.9,.6)+stroke([[34,17],[29,15.5]],PE,.9,.6);
 if(k>.5)b+=`<ellipse cx="13" cy="27" rx="3" ry="1.8" fill="#e98a7a" opacity=".45"/><ellipse cx="35" cy="27" rx="3" ry="1.8" fill="#e98a7a" opacity=".45"/>`;
 save('mood'+(i+1),'0 0 48 48',grp(b))});
