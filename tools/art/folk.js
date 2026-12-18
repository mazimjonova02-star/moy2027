/* Герои остальных миров акварелью. Книги Кэрролла, Барнетт, Барри и Баума — общественное достояние;
   рисуем по книгам, не по экранизациям. Жители Чащи и Норы — свои, оригинальные. */
const W=require('./wc');const {kid}=require('./kid');const {f,wash,stroke,ell,mix,grp,wcify,seed,spark}=W;
const B=require('./beasts');
const SK='#f6d6bd';
const fig=(o,vb,cl)=>({vb,body:`<g transform="translate(0 0)">${grp(kid(o))}</g>`,css:''});
const KCSS=`.kBl{transform-box:fill-box;transform-origin:center;animation:kBl 5.5s infinite}@keyframes kBl{0%,94%,100%{transform:none}97%{transform:scaleY(.1)}}`;
function prince(){seed(3);const wave=(x0,y0,len,amp,ph,n=12)=>Array.from({length:n},(_,i)=>{const t=i/(n-1);return[x0+t*len,y0-t*len*.22+Math.sin(t*6+ph)*amp*Math.min(1,t*1.6)]});
 const body=grp(kid({skin:'#f6d8c0',hair:'#efc04e',hs:'curly',body:'coat',c:'#5f8f4e',leg:'#5f8f4e',lw:5,shoe:'#7a4e30',collar:'#6f9e5a',belt:'#c9a040',aL:[25,20],aR:[30,25],look:.5,hcl:'pHd'}));
 const sc=grp(wash([[-8,-68],[0,-65],[9,-68],[10,-62],[0,-60],[-9,-62]],'#f2c84a',{j:.4,pen:'#a87a1a'}));
 const tl=grp(wash(W.ribbon(wave(6,-64,50,6,0),9,5),'#f2c84a',{j:.4,pen:'#a87a1a',sh:[1,2]})+wash(W.ribbon(wave(6,-61,38,5,1.8),7,4),'#e2a83a',{j:.4,lt:false,edge:.4})+stroke(wave(8,-65,40,4,.2,7),'#fff4c8',.8,.6));
 return {vb:'-26 -104 82 108',body:`<ellipse cy="1" rx="18" ry="2.6" fill="#1e1a3a" opacity=".22"/><g filter="url(#gr)">${body}</g><g class="pTl">${tl}</g>${sc}`,
  css:KCSS+`.pHd{transform-box:view-box;transform-origin:0 -66px;animation:pHd 7s ease-in-out infinite}@keyframes pHd{0%,30%{transform:rotate(-4deg)}45%,80%{transform:rotate(5deg)}100%{transform:rotate(-4deg)}}
.pTl{transform-box:view-box;transform-origin:6px -64px;animation:pTl 2.8s ease-in-out infinite alternate}@keyframes pTl{from{transform:rotate(-5deg) skewY(-3deg)}to{transform:rotate(6deg) skewY(3deg)}}`}}
const person=(o,vb,extra='',css='')=>{seed(o.seed||5);return {vb,body:`<ellipse cy="1" rx="18" ry="2.6" fill="#1e1a3a" opacity=".2"/><g filter="url(#gr)">${grp(kid(o))}</g>${extra}`,css:KCSS+css}};
const alice=()=>person({skin:SK,hair:'#eac46e',hs:'long',c:'#79a6dc',puff:'#8fb6e6',apron:'#fbf8f0',leg:'#f4f1ea',shoe:'#2a2530',hat:'band',hatC:'#24202c',aL:[30,30],aR:[15,5],look:.4},'-30 -104 60 108');
const mary=()=>person({seed:8,skin:'#f1d3bd',hair:'#4a3024',hs:'bob',body:'coat',c:'#8a5a3e',collar:'#f2e6d0',leg:'#4a3a36',shoe:'#2a2020',aL:[50,60],aR:[20,10],look:.5,
 front:([x,y])=>`<g transform="translate(${f(x)} ${f(y)}) rotate(-30)">${stroke([[0,-2],[0,10]],'#c99a3a',1.8,1)}<circle cy="-6" r="3.6" fill="none" stroke="#c99a3a" stroke-width="1.8"/>${stroke([[0,7],[3,7]],'#c99a3a',1.6,1)}</g>`},'-30 -104 60 108');
const dorothy=()=>person({seed:9,skin:SK,hair:'#6a3e22',hs:'braids',bow:'#5a86d0',c:'#6f9ad6',apron:'#fbf8f0',puff:'#fbf8f0',leg:'#f4f1ea',shoe:'#d8e0ea',aL:[25,35],aR:[15,10],look:.3,
 mid:'<path d="M-8-50h16M-9-42h18M-10-34h20M-3-64v34M3-64v34" stroke="#fff" stroke-width=".8" opacity=".4"/>',
 front:([x,y])=>`<g transform="translate(${f(x)} ${f(y+4)})">${wash([[-8,-6],[8,-6],[6,4],[-6,4]],'#c8954e',{j:.3,pen:'#7a5030'})}${stroke([[-7,-6],[0,-14],[7,-6]],'#8a5a2a',1.4,1)}</g>`},'-30 -104 60 108');
const peter=()=>person({seed:12,skin:'#f2cfae',hair:'#a85a2a',hs:'spik',body:'tunic',c:'#5f9a52',leg:'#4e8442',shoe:'#6a4a2a',hat:'cap',hatC:'#4f8a44',legs:'fly',aL:[160,10],aR:[95,10],belt:'#7a5232',look:.6},'-30 -112 64 116');
const wendy=()=>person({seed:13,skin:SK,hair:'#7a4a2c',hs:'long',body:'gown',c:'#e6eefa',leg:SK,shoe:SK,legs:'fly',aL:[140,20],aR:[100,0],hat:'band',hatC:'#7aa0d8',look:.6},'-30 -104 60 108');
const host=()=>person({seed:14,skin:'#f2cfa8',hair:'#8a5a32',hs:'curly',body:'shirt',c:'#f0e6cc',mid:wash([[-8.6,-66],[-3,-66],[-4,-40],[-9.6,-40]],'#b8552e',{j:.3,lt:false})+wash([[8.6,-66],[3,-66],[4,-40],[9.6,-40]],'#b8552e',{j:.3,lt:false}),leg:'#6a7a4a',lw:5.8,shoe:'#5a3a22',aL:[30,70],aR:[20,15],look:.3,
 front:([x,y])=>`<g transform="translate(${f(x)} ${f(y)})">${wash([[-4,-9],[4,-9],[4,1],[-4,1]],'#c9a24a',{j:.3,pen:'#7a5a20'})}${stroke([[4,-6],[8,-4],[4,-1]],'#c9a24a',1.4,1)}${wash(ell(0,-9,4,1.4,0,8),'#fff8e8',{j:.2,edge:0,lt:false})}</g>`},'-30 -110 60 114');
/* фея-огонёк со светящимся следом: след — отдельная анимированная пыльца */
function fairy(){seed(21);let tr='';for(let i=0;i<18;i++){const t=i/17,x=-6-t*110,y=6+Math.sin(t*6)*12+t*30;tr+=`<circle class="fyD" style="animation-delay:-${f(t*2)}s" cx="${f(x)}" cy="${f(y)}" r="${f(2.4-t*1.6)}" fill="${i%3?'#ffe9a0':'#fff'}"/>`}
 return {vb:'-130 -40 160 90',defs:W.glow('fyG','#ffe9a0',.9),body:`${tr}<g class="fyB"><circle r="26" fill="url(#fyG)"/>${grp(wash([[-1,-2],[-10,-16],[-20,-12],[-16,-4],[-4,0]],'#e8f4ff',{j:.3,edge:.3,op:.75})+wash([[1,-2],[10,-16],[20,-12],[16,-4],[4,0]],'#e8f4ff',{j:.3,edge:.3,op:.75})+wash([[0,-6],[3,0],[2,6],[0,12],[-2,6],[-3,0]],'#bfe6a8',{j:.2,edge:.3})+wash(ell(0,-9,3.2,3.2,0,8),'#fbe6c8',{j:.2,edge:.3})+wash([[-3,-10],[0,-13],[3,-10],[0,-11]],'#f2d070',{j:.2,edge:0}))}</g>`,
 css:`.fyB{animation:fyB 3s ease-in-out infinite alternate}@keyframes fyB{to{transform:translate(4px,-6px)}}.fyD{transform-box:fill-box;transform-origin:center;animation:fyD 2s linear infinite}@keyframes fyD{0%{opacity:1}100%{opacity:0;transform:translateY(8px) scale(.3)}}`}}
/* звери из плоской библиотеки, переведённые в акварель */
const beast=(src,vb,css='')=>({vb,body:`<g filter="url(#gr)">${wcify(src)}</g>`,css:KCSS+css});
const toto=()=>beast(B.toto(),'-24 -32 52 36');
const cat=()=>beast(B.cat('cC'),'-56 -68 128 96',`.cC{animation:cC 10s ease-in-out infinite}@keyframes cC{0%,35%,100%{opacity:1}55%,70%{opacity:.12}}`);
const rabbit=()=>beast(B.rabbit(),'-28 -110 56 114');
const lion=()=>beast(B.lion(),'-36 -70 72 74');
const tin=()=>beast(B.tin(),'-26 -104 60 108');
const robin=()=>beast(B.robin(),'-22 -24 42 30');
const puff=()=>beast(B.puff(),'-34 -48 60 52');
const dragon=()=>beast(B.dragon(),'-40 -44 84 48');
const croc=()=>beast(B.croc(),'-52 -18 114 24');
/* бабочки, перелетающие между цветами (Гербарий) */
function garden(){seed(33);let fl='';const FL=[[20,60,'#e8a0b4'],[70,64,'#f2c84a'],[120,58,'#b49ccc'],[170,62,'#e46a5a']];
 FL.forEach(([x,y,c])=>{fl+=stroke([[x,y+40],[x+2,y+20],[x,y]],'#5f8f4e',1.6,.9)+wash([[x,y+24],[x-12,y+16],[x-4,y+14]],'#6f9e5a',{j:.4,edge:.3});
  for(let i=0;i<6;i++){const a=i/6*Math.PI*2;fl+=wash(W.blob(x+Math.cos(a)*5,y+Math.sin(a)*5,4.6,3,i*60,.1,8),c,{j:.3,edge:.35,lt:false})}fl+=`<circle cx="${x}" cy="${y}" r="2.6" fill="#c87a2a"/>`});
 const bf=(c1,c2)=>`<g class="bW">${grp(wash([[0,0],[-9,-10],[-13,-3],[-7,2]],c1,{j:.3,edge:.4})+wash([[0,0],[-7,3],[-9,9],[-2,6]],c2,{j:.3,edge:.4}))}</g><g class="bW bR">${grp(wash([[0,0],[9,-10],[13,-3],[7,2]],c1,{j:.3,edge:.4})+wash([[0,0],[7,3],[9,9],[2,6]],c2,{j:.3,edge:.4}))}</g>${stroke([[0,-4],[0,6]],'#3a2a2a',1.4,1)}`;
 return {vb:'0 0 190 104',body:`<g filter="url(#gr)">${grp(fl)}</g><g class="bA"><g transform="translate(20 52)">${bf('#f0b8c8','#e8899e')}</g></g><g class="bB"><g transform="translate(170 54)">${bf('#f6d27a','#e8a84a')}</g></g>`,
  css:`.bW{transform-box:fill-box;transform-origin:100% 50%;animation:bW .5s ease-in-out infinite alternate}.bR{transform-origin:0 50%}@keyframes bW{to{transform:scaleX(.25)}}
.bA{animation:bA 9s ease-in-out infinite}@keyframes bA{0%,12%{transform:translate(0,0)}30%,45%{transform:translate(50px,4px)}62%,74%{transform:translate(100px,-4px)}92%,100%{transform:translate(0,0)}}
.bB{animation:bB 11s ease-in-out infinite}@keyframes bB{0%,10%{transform:translate(0,0)}30%,42%{transform:translate(-50px,6px)}62%,72%{transform:translate(-100px,2px)}92%,100%{transform:translate(0,0)}}`}}
/* остальные герои сцен: Шляпник, садовник, Страшила, волшебник Норы — те же параметры, что у плоских героев миров */
const hatter=()=>person({seed:15,skin:'#f3d8c4',hair:'#c86a3a',hs:'spik',body:'coat',c:'#3e6a5a',collar:'#f2e6d0',leg:'#d8c27a',shoe:'#2a2228',hat:'top',hatC:'#5a3e5e',aL:[150,-30],aR:[20,10],mouth:'o'},'-30 -116 60 120');
const dickon=()=>person({seed:16,skin:'#e8c0a0',hair:'#b5642e',hs:'spik',body:'shirt',c:'#d8c49a',leg:'#5a6a4a',lw:6,shoe:'#4a3424',belt:'#6a4a30',aL:[30,-50],aR:[15,20],slv:.6,look:-.4,
 front:([x,y])=>`<g transform="translate(${f(x)} ${f(y)})">${stroke([[0,-14],[0,36]],'#8a6034',2.2,1)}${stroke([[-4,-16],[4,-16]],'#8a6034',2.2,1)}${wash([[-5,34],[5,34],[4,44],[-4,44]],'#9aa4a8',{j:.3,pen:'#5a6468'})}</g>`},'-30 -104 60 150');
const scare=()=>person({seed:17,skin:'#f0e2bc',hair:'#e8c45a',hs:'spik',body:'coat',c:'#6a8acb',leg:'#6a8acb',lw:5.6,shoe:'#5a4030',hat:'cone',hatC:'#4a6ab8',aL:[75,5],aR:[75,5],look:-.3,
 mid:'<path d="M-4-58l3 4m3-6l-2 5m-8 16l4-2m6 8l3 2" stroke="#e8c45a" stroke-width="1.4"/><circle cx="-4" cy="-46" r="2" fill="#c8443a"/>'},'-34 -122 68 126');
const wizard=()=>person({seed:18,skin:'#f0d4bc',hair:'#e8e8ee',hs:'none',body:'robe',c:'#5a62a8',leg:'#333',shoe:'#333',hat:'wiz',hatC:'#4a5298',beard:'#eceef4',aL:[25,-20],aR:[20,20],slv:.9,
 front:([x,y])=>`<g transform="translate(${f(x)} ${f(y)})">${stroke([[0,-34],[0,50]],'#7a5232',2.4,1)}<circle cy="-36" r="5" fill="#fff4c0" opacity=".5"/><circle cy="-36" r="3" fill="#fff4c0"/></g>`},'-34 -130 68 134');
module.exports={prince,alice,mary,dorothy,peter,wendy,host,fairy,toto,cat,rabbit,lion,tin,robin,puff,dragon,croc,garden,hatter,dickon,scare,wizard};
