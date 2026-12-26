/* Мой 2027 · заставка дня: слова планера закручиваются в солнце, из света выходит «2027» и слово года.
   Раз в день при первом входе на Главную, закрывается тапом или клавишей. prefs.nointro = выключена.
   Подложку #intro ставит ядро (introBoot), здесь только содержимое. Двигаются transform и opacity, исключение — блик по цифрам. */
(function(A){
const W={ru:['Мечты','Привычки','План дня','План недели','Итоги'],uz:['Orzular','Odatlar','Kun rejasi','Hafta rejasi','Yakunlar']},C={ru:'Цели',uz:'Maqsadlar'},MY={ru:['мой','год'],uz:['mening','yilim']};
const P=[[-27,-13],[27,-11],[-28,10],[25,13],[0,25]],GH=6,MS=4300;
const css=`
#intro{--u:min(1vw,7.4px);--gd:var(--gold,#f2b84b);cursor:pointer;font-family:"Cormorant Garamond",Georgia,serif;color:var(--onh);overflow:hidden;transition:opacity .5s}
#intro.out{opacity:0;pointer-events:none}
#intro .c,#intro .sp{position:absolute;left:50%;top:46%;width:0;height:0}
#intro .sp span,#intro .t{position:absolute;white-space:nowrap;transform:translate(-50%,-50%)}
#intro .sp span{font-size:calc(var(--u)*6);font-weight:600;line-height:1}
#intro .sp.m{color:#3b2c17}#intro .sp.m span{font-size:calc(var(--u)*8)}
#intro .sp:nth-child(even) span{font-style:italic;font-weight:500}
#intro .sp{opacity:0;animation:inIn .5s ease-out calc(var(--w)*90ms) both,inSpin 1.35s cubic-bezier(.55,0,.75,.6) calc(1.05s + var(--g)*26ms) forwards}
#intro .sp.gh{animation:inSpin 1.35s cubic-bezier(.55,0,.75,.6) calc(1.05s + var(--g)*26ms) forwards}
#intro .sun{position:absolute;width:calc(var(--u)*84);height:calc(var(--u)*84);margin:calc(var(--u)*-42);border-radius:50%;background:radial-gradient(circle,#fffefa 0,#fffaea 22%,#ffefc8 36%,#f9dba0 47%,rgba(244,203,134,.62) 56%,rgba(242,196,122,.26) 63%,rgba(242,196,122,0) 70%);animation:inSun 4.2s both}
#intro .ring{position:absolute;width:calc(var(--u)*56);height:calc(var(--u)*56);margin:calc(var(--u)*-28);border-radius:50%;box-shadow:inset 0 0 0 1.5px var(--gd);opacity:0;animation:inRing 1.5s cubic-bezier(.15,.7,.3,1) 2.45s}
#intro .ring.b{animation-delay:2.7s}
#intro .t{color:#3b2c17;opacity:0;animation:inUp .6s ease-out 2.45s forwards}
#intro .y{font-size:calc(var(--u)*23);font-weight:600;line-height:1;letter-spacing:-.01em;top:calc(var(--u)*-1);background:linear-gradient(100deg,#5a4020 0 38%,#fff6df 50%,#a9687a 62% 100%) 100% 0/300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:inUp .6s ease-out 2.35s forwards,inShine 1.5s ease-in-out 2.75s both}
#intro .y.bl{background:none;color:#5a4020;filter:blur(8px);animation:inBl .8s ease-out 2.15s both}
#intro .k{font-size:calc(var(--u)*3.6);font-weight:600;top:calc(var(--u)*-14)}
#intro .wd{font-size:calc(var(--u)*6);font-style:italic;font-weight:500;top:calc(var(--u)*13);animation-delay:2.6s}
@keyframes inIn{from{opacity:0;transform:scale(.94)}to{opacity:1;transform:none}}
@keyframes inSpin{0%{opacity:1;transform:none}78%{opacity:.85}100%{opacity:0;transform:rotate(900deg) scale(.12)}}
@keyframes inSun{0%{opacity:0;transform:scale(.3)}12%,25%{opacity:.95;transform:scale(.53)}42%{opacity:.75;transform:scale(.24)}56%{opacity:1;transform:scale(1.06)}64%,100%{opacity:1;transform:none}}
@keyframes inRing{0%{opacity:0;transform:scale(.4)}25%{opacity:.9}100%{opacity:0;transform:scale(2.1)}}
@keyframes inUp{from{opacity:0;transform:translate(-50%,-50%) scale(.9)}to{opacity:1;transform:translate(-50%,-50%)}}
@keyframes inBl{0%{opacity:0}45%{opacity:.8}100%{opacity:0}}
@keyframes inShine{from{background-position:100% 0}to{background-position:0 0}}
`;
function play(el,done){
  const l=A.LANG==='uz'?'uz':'ru',one=(tx,x,y,w,m)=>{let h='';for(let g=GH-1;g>=0;g--)h+=`<div class="sp${m?' m':''}${g?' gh':''}" style="--w:${w};--g:${g}"><span style="left:calc(var(--u)*${x});top:calc(var(--u)*${y});opacity:${g?(.5-g*.07).toFixed(2):1}">${tx}</span></div>`;return h};
  const wd=String((A.S.year&&A.S.year.word)||'').trim();
  el.innerHTML=`<div class="c"><i class="sun"></i><i class="ring"></i><i class="ring b"></i></div>${one(C[l],0,0,0,1)}${P.map((p,i)=>one(W[l][i],p[0],p[1],i+1)).join('')}<div class="c"><span class="t k">${MY[l][0]}</span><b class="t y bl">2027</b><b class="t y">2027</b><span class="t wd">${A.esc(wd||MY[l][1])}</span></div>`;
  let end=0;const fin=()=>{if(end)return;end=1;clearTimeout(tm);removeEventListener('keydown',fin);el.classList.add('out');done();setTimeout(()=>el.remove(),520)};
  const tm=setTimeout(fin,MS);el.addEventListener('click',fin);addEventListener('keydown',fin);
}
A.reg('intro',{css,play});
})(self.M27);
