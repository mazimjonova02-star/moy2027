/* Мир «Маленький принц»: мальчик на планете, лис, роза под колпаком, планета, ночное небо. Свет — от звёзд слева сверху. */
const W=require('./wc');const {f,seed,wash,stroke,blob,ell,smooth,jit,mix,spark,glow,grp,ribbon}=W;
const GR='#5f8f4e',GO='#f0c25a',SC='#f2c84a',SK='#f4d2b4',FX='#e0782f',CR='#f7ead2';

function boy(){seed(11);let b='',hd='',tl='';
 b+=`<ellipse cx="104" cy="204" rx="54" ry="6" fill="#1e1a3a" opacity=".22"/>`;
 b+=wash([[66,200],[54,196],[58,188],[72,190],[78,198]],'#7a4e30',{pen:'#3a2418'});
 b+=wash([[78,98],[100,92],[126,96],[136,116],[142,150],[147,186],[134,198],[104,202],[76,198],[62,186],[66,150],[70,118]],GR,{pen:'#2e4a2a',sh:[7,4],dark:.35});
 b+=wash([[134,180],[148,186],[150,198],[136,198]],mix(GR,'#2e4a2a',.2),{lt:false,edge:.3});
 b+=wash([[74,114],[64,136],[60,164],[72,174],[80,152],[82,124]],mix(GR,'#3a5a30',.25),{lt:false,pen:'#2e4a2a'});
 b+=wash([[86,96],[100,104],[94,112]],mix(GR,'#2e4a2a',.3),{lt:false,edge:.3})+wash([[118,96],[104,104],[112,112]],mix(GR,'#2e4a2a',.3),{lt:false,edge:.3});
 b+=stroke([[102,110],[104,150],[103,198]],'#2e4a2a',1.1,.45)+stroke([[88,146],[96,150]],'#d8a840',1.6,.7)+stroke([[110,150],[120,148]],'#d8a840',1.6,.7);
 b=grp(b);
 /* голова чуть повёрнута вправо: видна щека и ухо */
 hd+=wash(ell(104,62,27,27,0,16),SK,{edge:.3,sh:[4,3]});
 hd+=wash(blob(122,76,9,10),'#f8c8b0',{edge:0,lt:false})+`<ellipse cx="127" cy="79" rx="3.6" ry="2.4" fill="#ec8f86" opacity=".55"/>`;
 hd+=wash(blob(130,66,4.4,6.4),SK,{edge:.35});
 /* локоны: капли, растущие от макушки наружу, сзади вперёд */
 const lock=(x,y,len,w,a)=>{const r=a*Math.PI/180,c=Math.cos(r),sn=Math.sin(r),P=[[0,-w*.5],[len*.45,-w*.55],[len*.85,-w*.2],[len,w*.25],[len*.7,w*.35],[len*.3,w*.45],[0,w*.5]];return P.map(([u,v])=>[x+u*c-v*sn,y+u*sn+v*c])};
 const Lk=[[104,52,30,20,200],[100,46,30,20,235],[104,44,30,20,265],[108,46,28,18,300],[112,52,26,16,330],[100,60,26,16,165],[96,66,22,14,140],[104,40,20,14,250],[110,58,18,12,20],[100,70,16,11,115]];
 Lk.forEach(([x,y,l,w,a],i)=>{hd+=wash(lock(x,y,l,w,a),i%3===2?mix(GO,'#c8902e',.3):GO,{edge:.45,j:.6,light:.55,sh:[1.5,2],pen:'#a8741e',penW:.5})});
 Lk.forEach(([x,y,l,w,a])=>{const r=a*Math.PI/180;hd+=stroke([[x+Math.cos(r)*l*.2,y+Math.sin(r)*l*.2],[x+Math.cos(r)*l*.6-Math.sin(r)*2,y+Math.sin(r)*l*.6+Math.cos(r)*2],[x+Math.cos(r)*l*.85,y+Math.sin(r)*l*.85]],'#fff0b8',1,.6)});
 hd=grp(hd);
 /* шарф: на шее и два длинных конца, волной на ветру */
 b+=grp(wash([[80,92],[102,86],[126,90],[130,102],[102,100],[76,102]],SC,{pen:'#a87a1a'}));
 tl+=wash([[122,90],[138,84],[154,85],[168,79],[184,72],[206,64],[194,77],[210,82],[188,88],[170,95],[152,99],[136,105],[124,102]],SC,{pen:'#a87a1a',sh:[2,4],light:.5});
 tl+=wash([[150,98],[168,94],[188,88],[208,84],[194,92],[172,100]],mix(SC,'#d0901e',.35),{lt:false,edge:.4});
 tl+=stroke([[130,94],[148,92],[166,86],[186,78]],'#fff4c8',1.3,.65)+stroke([[140,100],[160,94],[178,90]],'#b8861e',.9,.6);
 tl=grp(tl);
 return {vb:'0 0 214 214',body:`<g filter="url(#gr)">${b}</g><g class="pTl">${tl}</g><g class="pHd">${hd}</g>`,
  css:`.pHd{transform-box:view-box;transform-origin:104px 92px;animation:pHd 7s ease-in-out infinite}@keyframes pHd{0%,30%{transform:rotate(-3deg)}45%,80%{transform:rotate(4deg) translateX(1px)}100%{transform:rotate(-3deg)}}
.pTl{transform-box:view-box;transform-origin:122px 97px;animation:pTl 3.2s ease-in-out infinite alternate}@keyframes pTl{from{transform:rotate(-4deg) skewY(-2deg)}to{transform:rotate(5deg) skewY(3deg)}}`}}

function fox(){seed(23);let b='',tl='',hd='';
 b+=`<ellipse cx="78" cy="158" rx="54" ry="6" fill="#1e1a3a" opacity=".25"/>`;
 tl+=wash([[92,152],[118,148],[138,134],[147,112],[141,94],[132,102],[128,122],[114,136],[92,140]],FX,{pen:'#7a3a18',sh:[3,3]});
 tl+=wash([[134,104],[140,92],[148,98],[146,112],[140,110]],CR,{edge:.3});
 tl=grp(tl);
 b+=wash([[52,90],[70,80],[88,90],[98,116],[100,146],[88,156],[60,156],[48,146],[46,118]],FX,{pen:'#7a3a18',sh:[5,4]});
 b+=wash([[50,92],[62,90],[66,112],[62,140],[52,142],[46,120]],CR,{edge:.25,lt:false});
 b+=stroke([[56,138],[55,156]],'#3a2218',4,.85)+stroke([[68,140],[68,157]],'#3a2218',4,.85);
 b=grp(b);
 hd+=wash([[46,54],[48,28],[60,50]],FX,{pen:'#7a3a18',lt:false})+wash([[47,46],[48,28],[54,40]],'#3a2218',{edge:0,lt:false});
 hd+=wash([[60,52],[71,29],[74,56]],FX,{pen:'#7a3a18',lt:false})+wash([[66,40],[71,29],[73,44]],'#3a2218',{edge:0,lt:false});
 hd+=wash([[40,60],[52,50],[68,50],[78,60],[74,74],[60,82],[44,82],[28,77],[16,72],[24,66]],FX,{pen:'#7a3a18'});
 hd+=wash([[17,72],[30,71],[46,75],[60,82],[44,85],[28,80]],CR,{edge:.25,lt:false});
 hd+=`<ellipse cx="16.5" cy="71.5" rx="3" ry="2.4" fill="#2a1a14"/>`+stroke([[38,63],[42,61],[46,63]],'#2a1a14',1.4,.9);
 hd=grp(hd);
 return {vb:'0 0 156 168',body:`<g class="fTl">${tl}</g><g filter="url(#gr)">${b}</g><g class="fHd">${hd}</g>`,
  css:`.fTl{transform-box:view-box;transform-origin:94px 148px;animation:fTl 2.4s ease-in-out infinite alternate}@keyframes fTl{from{transform:rotate(-7deg)}to{transform:rotate(6deg)}}
.fHd{transform-box:view-box;transform-origin:62px 86px;animation:fHd 6s ease-in-out infinite}@keyframes fHd{0%,60%,100%{transform:rotate(0)}70%,85%{transform:rotate(-6deg)}}`}}

function rose(){seed(31);let b='',r='';
 r+=stroke([[60,150],[58,122],[61,96],[60,74]],'#4a7a3a',2.6,.95);
 r+=wash([[59,120],[44,112],[38,104],[50,104],[58,114]],'#5f8f4e',{edge:.4})+wash([[61,104],[76,96],[82,88],[70,90],[62,98]],'#5f8f4e',{edge:.4});
 r+=stroke([[58,128],[54,126]],'#4a7a3a',1.4,.8)+stroke([[61,110],[65,107]],'#4a7a3a',1.4,.8);
 r+=wash(blob(60,66,15,13,0,.1),'#c8344a',{pen:'#6a1424',sh:[3,3]});
 r+=wash(blob(52,62,8,9,-20),'#d84a58',{edge:.3})+wash(blob(68,62,8,9,20),'#b02a40',{edge:.3,lt:false});
 r+=wash(blob(60,56,7,7),'#e05a66',{edge:.3})+stroke([[56,58],[60,54],[64,57],[60,61]],'#7a1828',1,.7);
 r+=wash([[48,72],[60,80],[72,72],[66,82],[54,82]],'#5f8f4e',{edge:.3,lt:false});
 r=grp(r);
 let b2='';
 b2+=wash([[18,150],[102,150],[100,162],[20,162]],'#8a5a36',{pen:'#3a2418'})+wash(ell(60,150,42,7),'#a8744a',{edge:.4});
 b2=grp(b2);
 const dome=`M22 150V84A38 42 0 0 1 98 84V150`;
 const gl=`<path d="${dome}Z" fill="#dff0ff" opacity=".1"/><path d="${dome}" fill="none" stroke="#eaf4ff" stroke-width="1.6" opacity=".7"/><path d="M30 140V86A30 34 0 0 1 48 52" fill="none" stroke="#fff" stroke-width="4" opacity=".45" stroke-linecap="round"/><path d="M90 120V96" stroke="#fff" stroke-width="2" opacity=".35" stroke-linecap="round"/><circle cx="60" cy="40" r="4" fill="#eaf4ff" opacity=".8"/>`;
 return {vb:'0 0 120 168',body:`<g filter="url(#gr)">${b2}</g><g class="rRs">${r}</g>${gl}${spark(86,58,4,'#fff6c8','rSp')}${spark(36,100,3,'#fff6c8','rSp')}`,
  css:`.rRs{transform-box:view-box;transform-origin:60px 150px;animation:rRs 5s ease-in-out infinite alternate}@keyframes rRs{from{transform:rotate(-2.5deg)}to{transform:rotate(2.5deg)}}
.rSp{transform-box:fill-box;transform-origin:center;animation:rSp 2.6s ease-in-out infinite}.rSp+.rSp{animation-delay:-1.3s}@keyframes rSp{50%{opacity:.2;transform:scale(.4)}}`}}

function planet(){seed(41);let b='';
 b+=wash(ell(130,262,190,190,0,48),'#4a4a8a',{sh:[0,20],dark:.45,j:2.4,grad:'url(#plG)',lt:false});
 const strip=[];for(let i=0;i<=30;i++){const a=Math.PI*1.12+i/30*Math.PI*.76;strip.push([130+Math.cos(a)*192,262+Math.sin(a)*192])}
 const inner=strip.slice().reverse().map(([x,y])=>[130+(x-130)*.93,262+(y-262)*.93]);
 b+=wash(strip.concat(inner),'#6f9a4a',{j:1.4,sh:[0,5],edge:.45,lt:false});
 for(let i=0;i<46;i++){const t=W.R(),a=Math.PI*1.14+t*Math.PI*.72,x=130+Math.cos(a)*191,y=262+Math.sin(a)*191;b+=stroke([[x,y+3],[x+(W.R()-.5)*5,y-4-W.R()*7]],i%2?'#4a7a3a':'#9ac070',1.2,.85)}
 [[96,100,7],[168,98,9],[132,112,5],[62,118,6],[204,116,6]].forEach(([x,y,r])=>{b+=wash(ell(x,y,r,r*.45),'#34346c',{edge:.5,lt:false,sh:[0,1]})+stroke([[x-r,y-1],[x,y-r*.5],[x+r,y-1]],'#8a8ac8',.8,.5)});
 [[100,74],[160,74],[60,88],[212,90]].forEach(([x,y],i)=>{b+=stroke([[x,y+8],[x+1,y]],'#4a7a3a',1,.8)+`<circle cx="${x+1}" cy="${y}" r="2.6" fill="${['#f2c84a','#e8a0b4','#fff4d8','#f2c84a'][i]}"/><circle cx="${x+1}" cy="${y}" r="1" fill="#c87a2a"/>`});
 return {vb:'0 64 260 76',defs:`<radialGradient id="plG" cx=".35" cy=".1" r=".9"><stop offset="0" stop-color="#8a86c8"/><stop offset=".4" stop-color="#4e4c94"/><stop offset="1" stop-color="#262658"/></radialGradient>`,body:`<g filter="url(#gr)">${grp(b)}</g>`,css:''}}

function sky(){seed(51);let b='',tw='';
 b+=`<rect width="400" height="300" fill="url(#skG)"/>`;
 [[60,80,120,.5],[300,60,140,.45],[200,230,220,.55],[30,250,160,.5]].forEach(([x,y,w,o])=>{for(let k=0;k<4;k++)b+=wash(W.blob(x+(k-1.5)*w*.18,y+(k%2)*6,w*.22,w*.12,0,.2),k%2?'#8a7ab8':'#6a64a8',{op:o,edge:.15,light:.4,sh:[0,4]})});
 for(let i=0;i<90;i++){const x=W.R()*400,y=W.R()*300,r=.4+W.R()*1.1;b+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${W.R()<.2?'#ffe8a0':'#f4f0ff'}" opacity="${f(.4+W.R()*.5)}"/>`}
 for(let i=0;i<14;i++)tw+=spark(W.R()*400,W.R()*300,3+W.R()*5,i%3?'#fff1c0':'#ffd97a','sT');
 return {vb:'0 0 400 300',defs:`<linearGradient id="skG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141a46"/><stop offset=".55" stop-color="#2c2f72"/><stop offset="1" stop-color="#5a4a8e"/></linearGradient>`,
  body:`<g filter="url(#gr)">${grp(b)}</g>${tw}`,css:`.sT{transform-box:fill-box;transform-origin:center;animation:sT 3.4s ease-in-out infinite}.sT:nth-of-type(3n){animation-delay:-1.1s}.sT:nth-of-type(3n+1){animation-delay:-2.3s;animation-duration:4.6s}@keyframes sT{50%{opacity:.25;transform:scale(.5) rotate(20deg)}}`}}

module.exports={boy,fox,rose,planet,sky};
