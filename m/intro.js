/* Мой 2027 · заставка дня: камера падает со звёздного неба к маленькой планете, колпак поднимается, роза раскрывается,
   на лепестках загораются слова планера, в середине проступает «2027» и слово года.
   Раз в день при первом входе на Главную, закрывается тапом или клавишей. prefs.nointro = выключена.
   Подложку #intro ставит ядро (introBoot), здесь только содержимое. Двигаются только transform и opacity. Рисунок свой, SVG-код. */
(function(A){
const W={ru:['Мечты','Привычки','Итоги','План дня','Цели'],uz:['Orzular','Odatlar','Yakunlar','Kun rejasi','Maqsadlar']},MS=7000;
const uri=(w,h,x)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${x}</svg>`)}")`;
let sd=27;const r=()=>{sd=sd*16807%2147483647;return sd/2147483647},f=n=>Math.round(n*10)/10;
/* небо: плитка звёзд, у каждого слоя своя скорость */
const stars=(n,a,b,gold)=>{let s='';for(let i=0;i<n;i++){const x=f(4+r()*392),y=f(4+r()*392),q=a+r()*(b-a);s+=gold&&i%4==0?`<path d="M${x} ${f(y-q*4)}q${f(q*.5)} ${f(q*3.5)} ${f(q*4)} ${f(q*4)}-${f(q*3.5)} ${f(q*.5)}-${f(q*4)} ${f(q*4)}-${f(q*.5)}-${f(q*3.5)}-${f(q*4)}-${f(q*4)} ${f(q*3.5)}-${f(q*.5)} ${f(q*4)}-${f(q*4)}z" fill="#ffdf94"/>`:`<circle cx="${x}" cy="${y}" r="${f(q)}" fill="${i%3?'#dfe6ff':'#ffe3a6'}" opacity="${f(.35+r()*.6)}"/>`}return uri(400,400,s)};
/* лепесток: основание внизу, загнутый светлый край сверху; dk — насколько глубоко внутри цветка */
const petal=dk=>{const c=[['#ffc4cd','#dd5676','#b32748','#5c0a26'],['#fcb0bd','#cf4365','#9c1b3e','#4a0720'],['#f08fa4','#b9345a','#7f1233','#380418']][dk];
  return uri(100,110,`<defs><radialGradient id="a" cx=".5" cy="1" r="1"><stop offset=".12" stop-color="${c[3]}"/><stop offset=".55" stop-color="${c[2]}"/><stop offset=".92" stop-color="${c[1]}"/></radialGradient><linearGradient id="b" x1="0" x2="1"><stop offset="0" stop-color="${c[3]}" stop-opacity=".55"/><stop offset=".4" stop-color="${c[3]}" stop-opacity="0"/></linearGradient></defs><path id="p" d="M50 109C22 98 1 66 5 36 8 14 28 3 48 9 66 0 91 11 95 36 99 66 79 98 50 109Z" fill="url(#a)" stroke="${c[3]}" stroke-opacity=".5"/><path d="M50 109C22 98 1 66 5 36 8 14 28 3 48 9 40 40 44 80 50 109Z" fill="url(#b)"/><path d="M5 36C8 14 28 3 48 9 66 0 91 11 95 36 96 44 95 50 94 54 90 32 72 20 51 26 32 19 12 30 7 54 5 48 4 42 5 36Z" fill="${c[3]}" opacity=".2"/><path d="M5 40C6 14 28 3 48 9 66 0 93 11 95 40 90 20 70 8 49 16 30 9 11 20 5 40Z" fill="${c[0]}"/><path d="M10 26C16 14 30 8 46 12" stroke="#fff" stroke-width="1.6" stroke-linecap="round" fill="none" opacity=".5"/><path d="M50 98C46 74 38 52 28 38M50 98C52 72 60 50 72 36M50 98C49 76 50 56 50 40" stroke="${c[0]}" stroke-width=".9" fill="none" opacity=".22"/>`)};
const core=uri(60,60,`<circle cx="30" cy="30" r="27" fill="#7c1234"/><path d="M8 26C10 8 38 0 50 18 40 10 18 12 8 26Z" fill="#f09db0"/><path d="M54 24C62 44 40 60 22 52 38 52 52 42 54 24Z" fill="#dd6783"/><path d="M12 40C4 24 22 8 38 16 24 16 12 26 12 40Z" fill="#c23a5e"/><circle cx="31" cy="31" r="14" fill="#5a0a26"/><path d="M19 30C20 18 38 16 43 28 36 21 26 22 19 30Z" fill="#eb8aa1"/><path d="M44 32C44 44 28 47 21 38 30 42 40 40 44 32Z" fill="#c23a5e"/><path d="M26 32C27 26 35 26 36 31" stroke="#f3a5b6" stroke-width="2" fill="none" stroke-linecap="round"/>`);
let gr='';for(let i=0;i<70;i++){const a=(r()-.5)*1.7,x=200+Math.sin(a)*190,y=200-Math.cos(a)*190,h=3+r()*7;gr+=`M${f(x)} ${f(y+2)}q${f(Math.sin(a)*h*.4)} ${f(-h*.6)} ${f(Math.sin(a)*h+(r()-.5)*4)} ${f(-Math.cos(a)*h)}`}
let cr='';const cs=[];for(let i=0;i<60&&cs.length<15;i++){const a=r()*6.28,d=30+r()*125,k=5+r()*13,cx=Math.cos(a)*d,cy=Math.sin(a)*d;if(cs.some(c=>Math.hypot(c[0]-cx,c[1]-cy)<c[2]+k+8))continue;cs.push([cx,cy,k]);cr+=`<g transform="translate(${f(200+Math.cos(a)*d)} ${f(200+Math.sin(a)*d)})"><ellipse rx="${f(k)}" ry="${f(k*.55)}" fill="#1d2450" opacity=".5"/><path d="M${f(-k)} 0A${f(k)} ${f(k*.55)} 0 0 0 ${f(k)} 0" stroke="#c4bfe6" stroke-width="1.2" fill="none" opacity=".35"/></g>`}
const flw=(a,c)=>{const x=200+Math.sin(a)*191,y=200-Math.cos(a)*191;return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a*57)})"><path d="M0 2V-8" stroke="#5f8f5a" stroke-width="1.2"/><g fill="${c}"><circle cx="-2.4" cy="-9" r="2.2"/><circle cx="2.4" cy="-9" r="2.2"/><circle cy="-11.4" r="2.2"/><circle cy="-7" r="2.2"/></g><circle cy="-9.2" r="1.5" fill="#f6c453"/></g>`};
const planet=`<svg viewBox="0 0 400 400"><defs><radialGradient id="inP" cx=".62" cy=".08" r="1"><stop offset="0" stop-color="#b7aede"/><stop offset=".3" stop-color="#6f6db0"/><stop offset=".65" stop-color="#343a77"/><stop offset="1" stop-color="#151a45"/></radialGradient><linearGradient id="inG" x1="0" x2="1"><stop offset="0" stop-color="#2f5a4c"/><stop offset=".6" stop-color="#6fa06a"/><stop offset="1" stop-color="#b9c47c"/></linearGradient></defs>
<g transform="rotate(34 200 200)"><path d="M184 14 193-8H207L217 14Z" fill="#6a5d92"/><path d="M203-8H207L217 14H206Z" fill="#a294c6"/><ellipse cx="200" cy="-8" rx="7" ry="2" fill="#f3a25a"/></g>
<circle cx="200" cy="200" r="192" fill="url(#inP)"/>${cr}<path d="M24 124A192 192 0 0 1 376 124C340 66 270 26 200 26S60 66 24 124Z" fill="url(#inG)"/><path d="${gr}" stroke="#7fae72" stroke-width="1.6" stroke-linecap="round" fill="none"/>${flw(-.62,'#f7c3cf')}${flw(-.2,'#fff1dc')}${flw(.24,'#f7c3cf')}${flw(.42,'#fff1dc')}${flw(-.78,'#ffe0a0')}</svg>`;
/* принц со спины, смотрит на розу */
const boy=`<svg viewBox="0 0 90 100"><ellipse cx="32" cy="97" rx="18" ry="2.6" fill="#10163a" opacity=".45"/><path d="M27 80V95M37 80V95" stroke="#d9c7a4" stroke-width="5"/><path d="M23.500 96h6M34.500 96h6" stroke="#5a3a2a" stroke-width="4" stroke-linecap="round"/><path d="M24 42C18 56 14 72 13 86Q32 92 51 86C50 72 46 56 40 42Z" fill="#2f6a62"/><path d="M34 42H40C46 56 50 72 51 86Q45 88 38 89 40 66 34 42Z" fill="#5fa392"/><path d="M32 60V89" stroke="#1c463f" stroke-width="1.2"/><path d="M24 46C17 54 16 62 18 70M40 46C48 52 50 58 49 66" stroke="#2f6a62" stroke-width="6" stroke-linecap="round" fill="none"/><g class="scf"><path d="M34 41C48 36 56 46 68 40 76 36 82 40 88 36L85 45C76 48 70 47 62 50 52 53 44 48 34 47Z" fill="#f2b84b"/><path d="M34 45C46 47 52 54 62 54 68 54 72 57 78 56L74 63C64 63 56 61 48 57 42 54 38 50 34 48Z" fill="#d9942e"/></g><path d="M21 42Q32 50 43 42L42 37H22Z" fill="#f6c960"/><path d="M15 26C12 12 22 4 27 7 28 1 34 2 35 6 41 2 45 7 44 11 51 13 51 22 48 27 49 34 42 40 32 40S15 35 15 26Z" fill="#d99a35"/><path d="M35 6C41 2 45 7 44 11 51 13 51 22 48 27 49 33 43 38 36 40 44 28 42 16 35 6Z" fill="#fbd987"/><path d="M24 14C22 20 22 26 25 32M32 12C31 20 32 28 34 34" stroke="#a86d1d" stroke-width="1.2" fill="none" stroke-linecap="round" opacity=".7"/></svg>`;
const stem=`<svg viewBox="0 0 100 120"><path d="M50 118C46 92 55 70 51 44 50 32 50 20 50 0" stroke="#2f5f3e" stroke-width="3.400" fill="none"/><path d="M51 117C47.500 92 56 70 52 44 51 32 51 20 51 0" stroke="#86b26d" stroke-width="1" fill="none"/><path d="M51 82C36 82 26 72 22 58 38 56 50 66 51 82Z" fill="#3f7a4a"/><path d="M51 82C44 72 34 64 22 58 38 56 50 66 51 82Z" fill="#7fb06c"/><path d="M52 64C54 48 66 40 80 40 80 54 68 64 52 64Z" fill="#3f7a4a"/><path d="M52 64C60 54 70 46 80 40 66 40 54 48 52 64Z" fill="#8dbb74"/><path d="M50 96l-5-3M53 74l5-2" stroke="#2f5f3e" stroke-width="2" stroke-linecap="round"/></svg>`;
const dome=`<svg viewBox="0 0 120 200"><defs><linearGradient id="inD" x1="0" x2="1"><stop offset="0" stop-color="#e6f1ff" stop-opacity=".34"/><stop offset=".22" stop-color="#dcebff" stop-opacity=".07"/><stop offset=".8" stop-color="#dcebff" stop-opacity=".05"/><stop offset="1" stop-color="#ffe9bd" stop-opacity=".3"/></linearGradient></defs><path d="M6 196V68A54 54 0 0 1 114 68V196Z" fill="url(#inD)" stroke="#eaf4ff" stroke-opacity=".75" stroke-width="1.600"/><ellipse cx="60" cy="196" rx="54" ry="3.600" fill="none" stroke="#eaf4ff" stroke-opacity=".6" stroke-width="1.400"/><path d="M17 158V72C17 52 27 36 42 28" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".62"/><path d="M104 168V110" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".5"/><circle cx="60" cy="8" r="6.500" fill="#f6fbff" opacity=".9"/><circle cx="62" cy="6" r="2" fill="#ffd98a"/></svg>`;
const css=`
#intro{--u:min(1vw,.52vh);cursor:pointer;font-family:"Cormorant Garamond",Georgia,serif;color:#fffaf0;overflow:hidden;background:linear-gradient(#090d2b,#1a2356 55%,#4b3a78 84%,#8a5a84);transition:opacity .55s,transform .55s ease-in}
#intro.out{opacity:0;transform:scale(1.14);pointer-events:none}
#intro i,#intro b,#intro .p{position:absolute;display:block}
#intro svg{position:absolute;display:block;overflow:visible}
#intro .st{left:0;right:0;top:0;height:260vh;background-size:400px 400px}
#intro .s1{animation:inS1 3s cubic-bezier(.3,0,.15,1) both}#intro .s2{background-size:570px 570px;animation:inS2 3s cubic-bezier(.3,0,.15,1) both}#intro .s3{background-size:730px 730px;animation:inS3 3s cubic-bezier(.3,0,.15,1) both}
#intro .mn{left:calc(50% + var(--u)*8);top:20vh;width:calc(var(--u)*24);height:calc(var(--u)*24);border-radius:50%;background:#0f153c;box-shadow:inset calc(var(--u)*-6) calc(var(--u)*2) 0 0 #ffe9b8,0 0 calc(var(--u)*14) rgba(255,226,160,.28);animation:inMn 3s cubic-bezier(.3,0,.15,1) both}
#intro .cam{position:absolute;left:50%;top:75%;width:0;height:0;animation:inCam 3s both}
#intro .halo{left:calc(var(--u)*-130);top:calc(var(--u)*-18);width:calc(var(--u)*260);height:calc(var(--u)*260);border-radius:50%;background:radial-gradient(closest-side,transparent 74%,rgba(255,205,150,.42) 77%,rgba(255,170,150,.14) 87%,transparent)}
#intro .pl svg{left:calc(var(--u)*-104);top:calc(var(--u)*-4.2);width:calc(var(--u)*208);height:calc(var(--u)*208)}
#intro .boy{left:calc(var(--u)*-47);top:calc(var(--u)*-18.500);transform:rotate(-9deg)}#intro .boy svg{width:calc(var(--u)*25);height:calc(var(--u)*28)}
#intro .scf{transform-box:view-box;transform-origin:34px 44px;animation:inScf 1.3s ease-in-out infinite alternate}
#intro .stem svg{left:calc(var(--u)*-25);top:calc(var(--u)*-57);width:calc(var(--u)*50);height:calc(var(--u)*60)}
#intro .dome{left:calc(var(--u)*-21);top:calc(var(--u)*-75);width:calc(var(--u)*42);height:calc(var(--u)*77);transform-origin:50% 100%;animation:inDome 1.15s cubic-bezier(.5,0,.5,1) 2.75s both}#intro .dome svg{width:100%;height:100%}
#intro .hd{left:0;top:calc(var(--u)*-56);width:0;height:0;animation:inHd 2.1s cubic-bezier(.3,.1,.2,1) 3.2s both}
#intro .gl{left:calc(var(--u)*-75);top:calc(var(--u)*-75);width:calc(var(--u)*150);height:calc(var(--u)*150);border-radius:50%;background:radial-gradient(circle,rgba(255,214,150,.75),rgba(255,170,170,.26) 45%,transparent 70%);animation:inGl 2.4s ease-out 3.1s both}
#intro .p{width:calc(var(--u)*var(--w));height:calc(var(--u)*var(--h));left:calc(var(--u)*var(--w)/-2);top:calc(var(--u)*var(--h)*-1);background-size:100% 100%;transform-origin:50% 100%;animation:inPt 1.35s cubic-bezier(.25,.6,.25,1) var(--d) both}
#intro .co{width:calc(var(--u)*13);height:calc(var(--u)*13);left:calc(var(--u)*-6.5);top:calc(var(--u)*-6.5);background-size:100% 100%;animation:inCo 2s ease-out 3.3s both}
#intro .dk{left:calc(var(--u)*-30);top:calc(var(--u)*-24);width:calc(var(--u)*60);height:calc(var(--u)*48);border-radius:50%;background:radial-gradient(closest-side,rgba(66,4,28,.86),rgba(66,4,28,.62) 50%,transparent);animation:inFd .8s ease-out 4.85s both}
#intro .t{position:absolute;white-space:nowrap;transform:translate(-50%,-50%);line-height:1;text-shadow:0 0 2px rgba(70,4,28,.9),0 1px 7px rgba(70,4,28,.9);animation:inWd .7s ease-out var(--d) both}
#intro .w{font-size:calc(var(--u)*6.200);font-weight:600}
#intro .fl{width:calc(var(--u)*34);height:calc(var(--u)*20);margin:calc(var(--u)*-10) 0 0 calc(var(--u)*-17);border-radius:50%;background:radial-gradient(closest-side,rgba(255,232,170,.95),rgba(255,206,130,.35) 50%,transparent);animation:inFl .9s ease-out var(--d) both}
#intro .y{font-size:calc(var(--u)*20);font-weight:600;font-variant-numeric:lining-nums;letter-spacing:-.01em;color:#ffeec4;animation:inYr .95s cubic-bezier(.2,.7,.2,1) 5s both}
#intro .k{font-size:calc(var(--u)*6.200);font-style:italic;font-weight:500;--d:5.45s}
#intro .m{width:calc(var(--u)*1.100);height:calc(var(--u)*1.100);border-radius:50%;background:#ffe2a0;box-shadow:0 0 calc(var(--u)*1.600) #ffcf7a;animation:inMt 2.6s ease-out var(--d) both}
@keyframes inS1{from{transform:none}to{transform:translateY(-22vh)}}
@keyframes inS2{from{transform:none}to{transform:translateY(-70vh)}}
@keyframes inMn{from{transform:none}to{transform:translateY(-75vh)}}
@keyframes inS3{from{transform:none}to{transform:translateY(-150vh)}}
@keyframes inCam{0%{transform:translateY(95vh) scale(.2);animation-timing-function:cubic-bezier(.35,0,.35,1)}55%{transform:translateY(calc(-26vh - var(--u)*6)) scale(.27);animation-timing-function:cubic-bezier(.5,0,.15,1)}100%{transform:none}}
@keyframes inScf{from{transform:rotate(-5deg)}to{transform:rotate(7deg)}}
@keyframes inDome{0%{opacity:1;transform:none}15%{opacity:1;transform:rotate(-1.5deg)}60%{opacity:1}100%{opacity:0;transform:translateY(calc(var(--u)*-78)) rotate(7deg)}}
@keyframes inHd{from{transform:scale(.3)}to{transform:none}}
@keyframes inGl{from{opacity:0;transform:scale(.2)}to{opacity:1;transform:none}}
@keyframes inPt{from{transform:rotate(calc(var(--a) - 26deg)) perspective(calc(var(--u)*110)) rotateX(-74deg) scale(.82)}to{transform:rotate(var(--a)) perspective(calc(var(--u)*110)) rotateX(0deg) scale(1)}}
@keyframes inCo{from{transform:rotate(-80deg) scale(1.5)}to{transform:none}}
@keyframes inFd{from{opacity:0}to{opacity:1}}
@keyframes inWd{from{opacity:0;transform:translate(-50%,-50%) scale(.8)}to{opacity:1;transform:translate(-50%,-50%)}}
@keyframes inFl{0%{opacity:0;transform:scale(.3)}35%{opacity:1}100%{opacity:0;transform:scale(1.25)}}
@keyframes inYr{from{opacity:0;transform:translate(-50%,-50%) scale(.72)}to{opacity:1;transform:translate(-50%,-50%)}}
@keyframes inMt{0%{opacity:0;transform:none}25%{opacity:.95}100%{opacity:0;transform:translate(calc(var(--u)*var(--x)),calc(var(--u)*var(--z)))}}
`;
/* кольца лепестков снаружи внутрь: сколько, длина, ширина, поворот, тон, когда начинают раскрываться */
const RG=[[5,46,50,0,0,3.15],[5,37,41,36,0,3.35],[5,28.5,32,12,1,3.55],[5,21,24,48,1,3.7],[4,14.500,17,20,2,3.85]],SP=[[0,-32],[30,-13],[19,26],[-19,26],[-30,-13]];
function play(el,done){
  const w=W[A.LANG==='uz'?'uz':'ru'],wd=String((A.S.year&&A.S.year.word)||'').trim(),bg=[petal(0),petal(1),petal(2)];
  let p='';RG.forEach(([n,h,wi,a0,k,d0])=>{for(let i=0;i<n;i++)p+=`<i class="p" style="--h:${h};--w:${wi};--a:${f(a0+i*360/n+(i*37%11-5)*.7)}deg;--d:${(d0+i*.085).toFixed(2)}s;background-image:var(--p${k})"></i>`});
  let mt='';for(let i=0;i<12;i++){const a=i*2.4;mt+=`<i class="m" style="--x:${f(Math.cos(a)*(38+i%4*7))};--z:${f(Math.sin(a)*38-26)};--d:${f(3.6+i*.16)}s"></i>`}
  bg.forEach((b,i)=>el.style.setProperty('--p'+i,b));
  el.innerHTML=`<i class="st s1" style='background-image:${stars(70,.4,.9)}'></i><i class="st s2" style='background-image:${stars(34,.5,1)}'></i><i class="st s3" style='background-image:${stars(15,.6,1.200,1)}'></i>
<i class="mn"></i><div class="cam"><i class="halo"></i><i class="pl">${planet}</i><i class="boy">${boy}</i><i class="stem">${stem}</i><b class="hd"><i class="gl"></i>${p}<i class="co" style='background-image:${core}'></i></b><i class="dome">${dome}</i>
<b style="left:0;top:calc(var(--u)*-56)">${mt}${w.map((x,i)=>`<b style="left:calc(var(--u)*${SP[i][0]});top:calc(var(--u)*${SP[i][1]});--d:${(4.05+i*.16).toFixed(2)}s"><i class="fl"></i><span class="t w">${x}</span></b>`).join('')}<i class="dk"></i><span class="t y"${wd?' style="top:calc(var(--u)*-3)"':''}>2027</span>${wd?`<span class="t k" style="top:calc(var(--u)*9.500)">${A.esc(wd)}</span>`:''}</b></div>`;
  let end=0;const fin=()=>{if(end)return;end=1;clearTimeout(tm);removeEventListener('keydown',fin);el.classList.add('out');done();setTimeout(()=>el.remove(),570)};
  const tm=setTimeout(fin,MS);el.addEventListener('click',fin);addEventListener('keydown',fin);
}
A.reg('intro',{css,play});
})(self.M27);
