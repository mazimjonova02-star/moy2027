/* Мир «Гербарий» (бывшее «Цветение»): засушенные цветы на старой бумаге, васи-лента, этикетки от руки, штамп.
   Приглушённые цвета, как у настоящего гербария. Всё нарисовано SVG-кодом. */
(self.MW=self.MW||{}).bloom={
font:'Cormorant+Garamond:ital,wght@1,500;1,600&family=Bad+Script',
css:`[data-w=bloom]{--emp:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-20 -20 40 40'%3E%3Cg%3E%3Ccircle cy='-9' r='7'/%3E%3Ccircle cx='9' cy='-1' r='7'/%3E%3Ccircle cx='-9' cy='-1' r='7'/%3E%3Ccircle cx='5' cy='9' r='7'/%3E%3Ccircle cx='-5' cy='9' r='7'/%3E%3C/g%3E%3C/svg%3E")}
[data-w=bloom]{--soft:#e4e1cc;--softink:#2c3529;--inbg:#fffdf7;--fn:"Cormorant Garamond",Georgia,serif;--fns:1.2}
[data-w=bloom] body{background:#eee8dc var(--grain)}
[data-w=bloom] #sky{background:transparent}
[data-w=bloom] .hero{padding-top:118px}@media(min-width:960px){[data-w=bloom] .hero{padding-top:130px}}
[data-w=bloom] h1,[data-w=bloom] h2,[data-w=bloom] .brand,[data-w=bloom] .word,[data-w=bloom] .qt blockquote,[data-w=bloom] .dci h3,[data-w=bloom] .dcf b{font-style:italic}
[data-w=bloom] .card,[data-w=bloom] .goal,[data-w=bloom] .qt,[data-w=bloom] .bed,[data-w=bloom] .tree,[data-w=bloom] .mo{position:relative;background:#faf7f0 var(--grain);box-shadow:0 0 0 1px #e3dccb,0 10px 22px -16px #4e5a3f88}
[data-w=bloom] .card::before,[data-w=bloom] .goal::before,[data-w=bloom] .qt::before{content:"";position:absolute;left:50%;top:-9px;width:86px;height:20px;transform:translateX(-50%) rotate(-2deg);pointer-events:none;background:repeating-linear-gradient(135deg,#a9bd9a 0 4px,#bccdae 4px 8px);opacity:.85;clip-path:polygon(0 8%,4% 0,96% 6%,100% 0,98% 50%,100% 100%,3% 92%,0 100%,2% 50%)}
[data-w=bloom] .grid>:nth-child(2n)::before{background:repeating-linear-gradient(90deg,#e2b9a6 0 5px,#ecc9b8 5px 10px);transform:translateX(-50%) rotate(3deg);left:30%}
[data-w=bloom] .grid>:nth-child(3n)::before{background:#d9cfa8;left:70%}
[data-w=bloom] .card::after,[data-w=bloom] .goal::after{content:"";position:absolute;left:-16px;top:-30px;width:40px;height:52px;transform:rotate(-24deg);pointer-events:none;opacity:.95;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 54 70'%3E%3Cpath d='M40 68C36 50 32 30 22 6' stroke='%237d8f6c' stroke-width='1.2' fill='none'/%3E%3Cg fill='%239aa985' opacity='.85'%3E%3Cpath d='M38 58C30 58 26 54 24 50 30 50 35 52 38 58Z'/%3E%3Cpath d='M38 58C44 54 46 50 46 46 41 48 38 52 38 58Z'/%3E%3Cpath d='M33 42C26 41 22 37 21 33 27 33 31 36 33 42Z'/%3E%3Cpath d='M33 42C39 39 41 34 41 30 36 32 33 36 33 42Z'/%3E%3Cpath d='M28 28C22 26 19 22 18 18 23 19 27 22 28 28Z'/%3E%3Cpath d='M28 28C33 25 35 20 34 16 30 19 28 22 28 28Z'/%3E%3Cpath d='M24 15C20 12 19 8 20 5 23 7 25 10 24 15Z'/%3E%3C/g%3E%3C/svg%3E") no-repeat}
[data-w=bloom] .grid>:nth-child(2n)::after{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 54 70'%3E%3Cpath d='M30 68C28 50 30 34 28 18' stroke='%237d8f6c' stroke-width='1.1' fill='none'/%3E%3Cg fill='%23a08cc0' opacity='.8'%3E%3Cellipse cx='26' cy='8' rx='2' ry='3'/%3E%3Cellipse cx='30' cy='10' rx='2' ry='3'/%3E%3Cellipse cx='26' cy='14' rx='2' ry='3'/%3E%3Cellipse cx='30' cy='16' rx='2' ry='3'/%3E%3Cellipse cx='27' cy='20' rx='2' ry='3'/%3E%3Cellipse cx='31' cy='22' rx='2' ry='3'/%3E%3Cellipse cx='28' cy='26' rx='1.8' ry='2.6'/%3E%3C/g%3E%3Cpath d='M29 52C22 46 20 40 22 36 26 40 28 46 29 52Z' fill='%239aa985'/%3E%3C/svg%3E")}
[data-w=bloom] .qt{padding-top:34px}[data-w=bloom] .qt blockquote{font-weight:500;color:#2c3529}
[data-w=bloom] .qt figcaption{font-family:"Bad Script",cursive;color:#7d5a4a}
[data-w=bloom] .note{background:#e4e1cc}
[data-w=bloom] .yb{height:3px;background:#d8d0bd}[data-w=bloom] .yb i{background:#b0563f}
[data-w=bloom] .day,[data-w=bloom] .chip,[data-w=bloom] .kpi,[data-w=bloom] .lang{background:#faf7f0d9;box-shadow:inset 0 0 0 1px #ddd5c3;border-radius:4px}
[data-w=bloom] .day.on,[data-w=bloom] .chip.on,[data-w=bloom] .lang button.on{background:#4e6a48;color:#fff;box-shadow:none}
[data-w=bloom] .lang button{border-radius:3px}
[data-w=bloom] .dcf{background:#4e6a48;color:#f6f1e4;border-radius:4px}
[data-w=bloom] .dcb{border-style:dashed;opacity:.6;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-30 -30 60 60'%3E%3Cg fill='none' stroke='%23f6f1e4' stroke-width='1.2'%3E%3Ccircle r='26'/%3E%3Ccircle r='21' stroke-dasharray='2 3'/%3E%3Cpath d='M0 16V-8M0 4-7-3M0 4 7-3M0-8C-4-12-4-16 0-19 4-16 4-12 0-8Z'/%3E%3C/g%3E%3C/svg%3E") center 32%/86px no-repeat}
[data-w=bloom] .rd .rf{stroke:#c9c0a8}[data-w=bloom] .rd .rp{stroke:#7f9c74}
[data-w=bloom] .pin{background:#faf7f0;border-radius:4px;font-family:"Cormorant Garamond",serif;font-style:italic;font-size:16px}[data-w=bloom] .st.cur .pin{background:#4e6a48;color:#fff;box-shadow:0 0 0 3px var(--bg),0 0 0 5px #b0563f}[data-w=bloom] .st.past .pin{background:#c9d6b9;color:#2c3529}
[data-w=bloom] .pin em{font-family:"Bad Script",cursive;font-size:13px;background:#b0563f}
[data-w=bloom] .gp i.on{background:#7f9c74}
[data-w=bloom] .ck{color:#b7ae98}[data-w=bloom] .ck .o{stroke-dasharray:3 2.4}[data-w=bloom] .ck .s{fill:#c7867a}[data-w=bloom] .ck .e{fill:#e3c07a}[data-w=bloom] .ck.on .o{opacity:0}
[data-w=bloom] .ck.pop .s{animation:mwPr .6s cubic-bezier(.2,.8,.2,1.2)}@keyframes mwPr{0%{transform:scale(1.6) rotate(40deg);opacity:0}100%{transform:none;opacity:1}}
.bsw{transform-box:fill-box;transform-origin:50% 100%;animation:mwSw 5s ease-in-out infinite alternate}@keyframes mwSw{to{transform:rotate(2.5deg)}}
@media(prefers-reduced-motion:reduce){.bsw{animation:none}}`,
scene(W,H,h){const r=h.rng(4),f=h.f,wide=W>560,tall=!wide&&!!h.rit;
const tape=(x,y,w,rot,c)=>`<g transform="translate(${f(x)} ${f(y)}) rotate(${rot})"><path d="M${f(-w/2)} -6L${f(w/2)} -7 ${f(w/2-2)} 0 ${f(w/2)} 7 ${f(-w/2)} 6 ${f(-w/2+2)} 0Z" fill="${c||'#b5c7a6'}" opacity=".82"/></g>`;
const fern=(x,y,s,rot)=>{let l='';for(let i=0;i<11;i++){const t=i/10,py=-t*90,k=1-t*.8,w=16*k;l+=`<path d="M0 ${f(py)}C${f(-w*.6)} ${f(py-3)} ${f(-w)} ${f(py-7)} ${f(-w*1.1)} ${f(py-12)} ${f(-w*.5)} ${f(py-10)} -2 ${f(py-6)} 0 ${f(py)}Z" fill="#8a9a6e"/><path d="M0 ${f(py)}C${f(w*.6)} ${f(py-3)} ${f(w)} ${f(py-7)} ${f(w*1.1)} ${f(py-12)} ${f(w*.5)} ${f(py-10)} 2 ${f(py-6)} 0 ${f(py)}Z" fill="#7d8f63"/>`}
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(s)})"><g class="bsw"><path d="M0 10V-98" stroke="#6b7a52" stroke-width="1.6"/>${l}</g></g>`};
const lav=(x,y,s,rot)=>{let b='';for(let i=0;i<12;i++){const py=-70+i*3.4;b+=`<ellipse cx="${i%2?-2.2:2.2}" cy="${f(py)}" rx="2.1" ry="3" fill="${i%3?'#9b88bf':'#8571ad'}" opacity=".9"/>`}
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(s)})"><path d="M0 0C-1-24 1-50 0-72" stroke="#7d8f6c" stroke-width="1.3" fill="none"/><path d="M0-14C-8-20-10-28-8-34-3-28-1-22 0-14Z" fill="#9aa985"/>${b}</g>`};
const cham=(x,y,s,rot)=>{let p='';for(let i=0;i<14;i++)p+=`<ellipse cy="-8" rx="2.4" ry="6" transform="rotate(${f(i*360/14+r()*8)})" fill="#fbf9f1" stroke="#d9d2bd" stroke-width=".5"/>`;
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(s)})"><path d="M0 4C2 24 -2 44 4 64" stroke="#7d8f6c" stroke-width="1.2" fill="none"/><path d="M2 30C10 26 14 20 13 14 7 18 3 24 2 30Z" fill="#9aa985"/>${p}<circle r="4.6" fill="#e3c07a"/><circle r="4.6" fill="none" stroke="#c9a457" stroke-dasharray="1 1"/></g>`};
const poppy=(x,y,s,rot)=>`<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(s)})"><path d="M0 6C-2 26 2 44-2 64" stroke="#7d8f6c" stroke-width="1.3" fill="none"/>${[0,90,180,270].map(a=>`<path d="M0 0C-10-4-14-14-7-18-2-20 2-20 7-18 14-14 10-4 0 0Z" transform="rotate(${a+20})" fill="#c7655a" opacity=".82"/>`).join('')}<circle r="4" fill="#4a3b37"/><path d="M-2.6-2.6 2.6 2.6M2.6-2.6-2.6 2.6" stroke="#9aa985" stroke-width=".8"/></g>`;
const corn=(x,y,s,rot)=>{let p='';for(let i=0;i<12;i++)p+=`<path d="M-1.2-3 0-11 1.4-9 2.4-10.6 2-3Z" transform="rotate(${i*30})" fill="#6f86b8"/>`;return `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(s)})"><path d="M0 3C1 20-1 36 2 52" stroke="#7d8f6c" stroke-width="1.1" fill="none"/>${p}<circle r="3" fill="#4d5f8c"/></g>`};
const label=(x,y,w,rot,lat,yr)=>`<g transform="translate(${f(x)} ${f(y)}) rotate(${rot})"><rect width="${w}" height="30" fill="#fffdf7" stroke="#cfc6b0"/><path d="M6 12H${w-6}" stroke="#e2dccb"/><text x="7" y="10" font-family="'Cormorant Garamond',serif" font-style="italic" font-size="9.5" fill="#3f4a36">${lat}</text><text x="7" y="24" font-family="'Bad Script',cursive" font-size="9" fill="#7d5a4a">${yr}</text></g>`;
const stamp=(x,y,R)=>`<g transform="translate(${f(x)} ${f(y)}) rotate(-14)" opacity=".55"><circle r="${R}" fill="none" stroke="#b0563f" stroke-width="1.4"/><circle r="${R-4}" fill="none" stroke="#b0563f" stroke-width=".7"/><path id="hbC" d="M${-R+9} 0A${R-9} ${R-9} 0 1 1 ${R-9} 0" fill="none"/><text font-family="Georgia,serif" font-size="7" letter-spacing="1.6" fill="#b0563f"><textPath href="#hbC">HERBARIUM · 2027 ·</textPath></text><path d="M0 7V-6M0 0-4-3M0 0 4-3" stroke="#b0563f" stroke-width="1" fill="none"/></g>`;
let s='';let grid='';for(let i=1;i<6;i++)grid+=`<path d="M0 ${f(H*i/6)}H${W}" stroke="#d9d1bd" stroke-width=".5" stroke-dasharray="1 5"/>`;s+=grid;
if(wide){
  s+=fern(W*.05,104,.8,-70)+tape(W*.1,74,36,-20)+lav(W*.3,84,1.1,-62)+tape(W*.26,62,30,12,'#e2b9a6')+cham(W*.46,40,1,-8)+poppy(W*.6,40,1.1,12)+tape(W*.6,92,36,-8)+corn(W*.72,46,1,-12)+label(W*.8,56,120,4,'Lavandula angustifolia','Mening 2027')+stamp(W*.92,130,26);
}else if(tall){
  s+=fern(W*.14,H*.42,1.4,-10)+tape(W*.12,H*.3,46,-18)+lav(W*.82,H*.5,1.6,10)+tape(W*.8,H*.4,38,14,'#e2b9a6')+cham(W*.62,H*.2,1.5,-6)+poppy(W*.3,H*.62,1.6,12)+tape(W*.3,H*.7,40,-6,'#d9cfa8')+corn(W*.74,H*.74,1.5,-14)+label(W*.08,H*.84,130,-3,'Papaver rhoeas','Mening 2027')+stamp(W*.8,H*.9,30);
}else{
  s+=fern(W*.09,150,.9,-18)+tape(W*.1,114,34,-22)+lav(W*.31,156,1.18,10)+tape(W*.3,124,30,14,'#e2b9a6')+cham(W*.5,78,.95,-8)+poppy(W*.69,70,1,10)+tape(W*.69,118,32,-8,'#d9cfa8')+corn(W*.86,96,.95,-12)+stamp(W*.92,158,18);
}
return s},
cells:`<symbol id="yc0" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1.4" fill="#b7ae98"/></symbol>
<symbol id="yc1" viewBox="0 0 20 20"><path d="M10 16V7" stroke="#9aa985" stroke-width="1.1"/><path d="M10 11C7 10 6 8 6 6.6 8.6 7.4 10 9 10 11Z" fill="#9aa985"/></symbol>
<symbol id="yc2" viewBox="0 0 20 20"><path d="M10 18V9" stroke="#7d8f6c" stroke-width="1"/><g fill="#a08cc0"><ellipse cx="9" cy="4" rx="1.4" ry="2"/><ellipse cx="11" cy="5.6" rx="1.4" ry="2"/><ellipse cx="9" cy="7.6" rx="1.4" ry="2"/><ellipse cx="11" cy="9.4" rx="1.4" ry="2"/></g><path d="M10 14C7.6 13 7 11.6 7 10.4 9 11 10 12.4 10 14Z" fill="#9aa985"/></symbol>
<symbol id="yc3" viewBox="0 0 20 20"><g transform="translate(10 10)">${[0,72,144,216,288].map(a=>`<path d="M0 0C-3-2-3.8-6-1.8-7.6L0-6.6 1.8-7.6C3.8-6 3-2 0 0Z" transform="rotate(${a})" fill="#c7867a"/>`).join('')}<circle r="1.8" fill="#e3c07a"/></g></symbol>
<symbol id="ycf" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1" fill="#b7ae98" opacity=".6"/></symbol>`
};
