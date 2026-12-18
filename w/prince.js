/* Мир «Маленький принц»: ночное небо, золотые звёзды на нитках, крошечная планета, бумажные карточки в золотой рамке.
   Рисунок свой, только SVG-код. Персонажи нарисованы заново, не по кадрам фильма и не по иллюстрациям книги. */
(self.MW=self.MW||{}).prince={
font:'Marck+Script',
css:`[data-w=prince]{--emp:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-20 -20 40 40'%3E%3Cpath d='M0-18 5.3-7.3 17.1-5.6 8.6 2.7 10.6 14.5 0 9 -10.6 14.5-8.6 2.7-17.1-5.6-5.3-7.3Z'/%3E%3C/svg%3E")}
[data-w=prince]{--soft:#223463;--softink:#f8ecd0;--ib:#f8ecd0;--mb:#c9c3d6;--inbg:#fffaf0;--shbg:#f7ecd3;--fn:"Marck Script",cursive;--fns:1.12}
[data-w=prince] body{background:#152241 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='300'%3E%3Cg fill='%23f6c453'%3E%3Ccircle cx='20' cy='30' r='1'/%3E%3Ccircle cx='140' cy='70' r='.8' opacity='.6'/%3E%3Ccircle cx='230' cy='20' r='1.2' opacity='.8'/%3E%3Ccircle cx='90' cy='160' r='.9' opacity='.5'/%3E%3Ccircle cx='200' cy='210' r='1' opacity='.7'/%3E%3Ccircle cx='40' cy='250' r='.8' opacity='.6'/%3E%3Cpath d='M170 130l1.6 3.6 3.9.3-3 2.5.9 3.8-3.4-2-3.4 2 .9-3.8-3-2.5 3.9-.3z' opacity='.55'/%3E%3Cpath d='M60 95l1 2.3 2.5.2-1.9 1.6.6 2.4-2.2-1.3-2.2 1.3.6-2.4-1.9-1.6 2.5-.2z' opacity='.4'/%3E%3C/g%3E%3C/svg%3E")}
[data-w=prince] .hero{padding-top:196px}@media(min-width:960px){[data-w=prince] .hero{padding-top:110px}}
[data-w=prince] .card,[data-w=prince] .goal,[data-w=prince] .qt,[data-w=prince] .bed,[data-w=prince] .tree,[data-w=prince] .mo{position:relative;background:#f7ecd3 var(--grain);box-shadow:inset 0 0 0 5px #f7ecd3,inset 0 0 0 6.5px #d8ae5c,inset 0 0 0 8px #f7ecd3,inset 0 0 0 8.8px #e7c98c,0 14px 30px -16px #000a}
[data-w=prince] .card,[data-w=prince] .goal{padding:22px 20px}
[data-w=prince] .bed{box-shadow:0 14px 30px -16px #000a}[data-w=prince] .bed::after{box-shadow:inset 0 0 0 3px #f7ecd3,inset 0 0 0 4.5px #d8ae5c,inset 0 0 0 5.5px #f7ecd3aa}[data-w=prince]{--shelf:#8d88a3;--shelf2:#4c4866}
[data-w=prince] .card::after,[data-w=prince] .goal::after,[data-w=prince] .qt::after{content:"";position:absolute;right:-8px;top:-10px;width:30px;height:30px;pointer-events:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-16 -16 32 32'%3E%3Cpath d='M0-14 4.1-5.6 13.3-4.3 6.6 2.1 8.2 11.3 0 7 -8.2 11.3-6.6 2.1-13.3-4.3-4.1-5.6Z' fill='%23f2b84b' stroke='%23c98a22' stroke-width='1'/%3E%3Cpath d='M0-9.6 2.8-3.8 9-2.9 4.5 1.4 5.6 7.7 0 4.8-5.6 7.7-4.5 1.4-9-2.9-2.8-3.8Z' fill='none' stroke='%23fff3c4' stroke-width='1' stroke-dasharray='1.6 1.6'/%3E%3C/svg%3E") no-repeat}
[data-w=prince] .grid>:nth-child(2n)::after{right:auto;left:-8px;transform:rotate(-18deg) scale(.8)}
[data-w=prince] .note{box-shadow:inset 0 0 0 1px #f6c45355}
[data-w=prince] .yb{background:#ffffff22}[data-w=prince] .yb i{background:linear-gradient(90deg,#f6c453,#f39a4a)}
[data-w=prince] .day,[data-w=prince] .chip,[data-w=prince] .kpi,[data-w=prince] .lang{background:#ffffff14}
[data-w=prince] .day.on,[data-w=prince] .chip.on{background:#f6c453;color:#2a1d05}
[data-w=prince] .qt blockquote{color:#2b2b45}
[data-w=prince] .dcf{background:#f2b84b;color:#3a2606}
[data-w=prince] .dcb{border-style:dashed;opacity:.55;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-30 -30 60 60'%3E%3Cpath d='M0-26 7.6-10.4 24.7-8 12.3 4 15.3 21 0 13 -15.3 21-12.3 4-24.7-8-7.6-10.4Z' fill='%23fbd77a' stroke='%23a8701a' stroke-width='1.2' stroke-dasharray='2.4 2'/%3E%3C/svg%3E") center 34%/88px no-repeat}
[data-w=prince] .rd .rf{stroke:#f6c45366}[data-w=prince] .rd .rp{stroke:#f6c453}
[data-w=prince] .pin{background:#f7ecd3}[data-w=prince] .st.cur .pin{background:#f6c453;color:#2a1d05}[data-w=prince] .st.past .pin{background:#e39a4b;color:#fff}
[data-w=prince] .pin em{background:#f8ecd0;color:#152241}
[data-w=prince] .gp i.on{background:#f6c453}
[data-w=prince] .ck.pop .s{animation:mwStar .65s cubic-bezier(.2,.8,.2,1.3)}
[data-w=prince] .ck.on .e{opacity:0}[data-w=prince] .ck.pop .e{animation:mwSpk .7s ease-out}
@keyframes mwStar{0%{transform:scale(.1) rotate(-150deg)}70%{transform:scale(1.18) rotate(8deg)}100%{transform:none}}
@keyframes mwSpk{0%{opacity:1;transform:scale(.5)}100%{opacity:0;transform:scale(1.5)}}
[data-w=prince] .ck .e{transform-box:view-box;transform-origin:14px 14px}
.pt{animation:mwTw 4s ease-in-out infinite}@keyframes mwTw{50%{opacity:.2}}
.phs{transform-box:view-box;animation:mwSw 5s ease-in-out infinite alternate}@keyframes mwSw{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}
.psc{transform-box:fill-box;transform-origin:0 50%;animation:mwSc 3.2s ease-in-out infinite}@keyframes mwSc{50%{transform:rotate(-9deg) scaleX(1.08)}}
.pss{animation:mwSs 9s linear infinite}.pcl{animation:mwCl 26s ease-in-out infinite alternate}@keyframes mwCl{to{transform:translateX(-26px)}}.pdu{animation:mwDu 9s linear infinite}@keyframes mwDu{0%{transform:translateY(0);opacity:0}20%{opacity:.9}100%{transform:translateY(-70px);opacity:0}}.prg{transform-box:fill-box;transform-origin:center;animation:mwRg 3.2s ease-in-out infinite alternate}@keyframes mwRg{from{opacity:.55;transform:scale(.9)}to{opacity:1;transform:scale(1.08)}}.pbr{transform-box:fill-box;transform-origin:50% 100%;animation:mwBr 4.6s ease-in-out infinite alternate}@keyframes mwBr{from{transform:rotate(-1.2deg)}to{transform:rotate(1.4deg) scaleY(1.015)}}.pft{transform-box:fill-box;transform-origin:100% 100%;animation:mwFt 3.8s ease-in-out infinite alternate}@keyframes mwFt{to{transform:rotate(-7deg)}}.pfe{transform-box:fill-box;transform-origin:50% 100%;animation:mwFe 6s ease-in-out infinite}@keyframes mwFe{0%,90%,100%{transform:none}94%{transform:rotate(-14deg)}}@keyframes mwSs{0%,86%{transform:translate(0,0);opacity:0}88%{opacity:1}96%,100%{transform:translate(-150px,70px);opacity:0}}
@media(prefers-reduced-motion:reduce){.pt,.phs,.psc,.pss,.pcl,.pdu,.prg,.pft,.pfe,.pbr{animation:none}}
[data-w=prince] .brand{display:flex;align-items:center;gap:8px}[data-w=prince] .brand::before{content:"";width:24px;height:20px;flex:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 20'%3E%3Cpath d='M2 16 1 5 7 10 12 2 17 10 23 5 22 16Z' fill='none' stroke='%23f2c048' stroke-width='1.6' stroke-linejoin='round'/%3E%3Cpath d='M3 18.5H21' stroke='%23f2c048' stroke-width='1.6' stroke-linecap='round'/%3E%3C/svg%3E") no-repeat}
.vbf{transform-box:fill-box;transform-origin:center;animation:vBf 5.5s ease-in-out infinite alternate}@keyframes vBf{from{transform:translate(0,0) rotate(-3deg)}to{transform:translate(6px,-9px) rotate(4deg)}}
.vsun{transform-box:fill-box;transform-origin:center;animation:vSun 90s linear infinite}@keyframes vSun{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.vbf,.vsun{animation:none}}
[data-w=prince][data-pal=gold]{--ib:#3b2c17;--mb:#76634a;--inbg:#fbf6ec;--shbg:#fffdf8;--soft:#f6ead2;--softink:#3b2c17;--shelf:#d9c39a;--shelf2:#a88a5c}
[data-w=prince][data-pal=gold] body{background:#fbf6ec url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='300'%3E%3Cg fill='%23c9a04a'%3E%3Ccircle cx='20' cy='30' r='1'/%3E%3Ccircle cx='140' cy='70' r='.8' opacity='.6'/%3E%3Ccircle cx='230' cy='20' r='1.2' opacity='.7'/%3E%3Ccircle cx='90' cy='160' r='.9' opacity='.5'/%3E%3Ccircle cx='200' cy='210' r='1' opacity='.6'/%3E%3Cpath d='M170 130c.4 3 .9 3.5 4 4-3.1.5-3.6 1-4 4-.4-3-.9-3.5-4-4 3.1-.5 3.6-1 4-4z' opacity='.6'/%3E%3C/g%3E%3C/svg%3E")}
[data-w=prince][data-pal=bord] body{background:#4b1220 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='300'%3E%3Cg fill='%23e3b45a'%3E%3Ccircle cx='20' cy='30' r='1'/%3E%3Ccircle cx='140' cy='70' r='.8' opacity='.6'/%3E%3Ccircle cx='230' cy='20' r='1.2' opacity='.7'/%3E%3Ccircle cx='90' cy='160' r='.9' opacity='.5'/%3E%3Cpath d='M170 130c.4 3 .9 3.5 4 4-3.1.5-3.6 1-4 4-.4-3-.9-3.5-4-4 3.1-.5 3.6-1 4-4z' opacity='.6'/%3E%3C/g%3E%3C/svg%3E")}
[data-w=prince][data-pal=gold] :is(.card,.goal,.qt,.tree,.mo){background:#fffdf8 var(--grain);box-shadow:inset 0 0 0 5px #fffdf8,inset 0 0 0 6.5px #d8ae5c,inset 0 0 0 8px #fffdf8,inset 0 0 0 8.8px #ecd6a4,0 14px 28px -20px #8a5a1a80}
[data-w=prince][data-pal=bord] :is(.card,.goal,.qt,.tree,.mo){background:#fbf3e6 var(--grain);box-shadow:inset 0 0 0 5px #fbf3e6,inset 0 0 0 6.5px #c99a45,inset 0 0 0 8px #fbf3e6,inset 0 0 0 8.8px #e6cc96,0 14px 30px -16px #000a}
[data-w=prince][data-pal=gold] :is(.day,.chip,.kpi,.lang){background:#fffdf8;box-shadow:inset 0 0 0 1px #ead9b6}
[data-w=prince][data-pal=gold] .yb{background:#ead9b6}
[data-w=prince][data-pal=gold] .yb i,[data-w=prince][data-pal=bord] .yb i{background:linear-gradient(90deg,#c9a04a,#e48aa0)}
[data-w=prince][data-pal=gold] :is(.day.on,.chip.on){background:#9a6b1c;color:#fffaf0}
[data-w=prince][data-pal=bord] :is(.day.on,.chip.on){background:#e3b45a;color:#2a1006}
[data-w=prince][data-pal=gold] .note{background:#fffdf8;color:#3b2c17;box-shadow:inset 0 0 0 1px #d8ae5c}
[data-w=prince][data-pal=gold] .dcf{background:#c9a04a;color:#2a1d05}
[data-w=prince][data-pal=gold] .pin{background:#fffdf8}`,
/* 18.12: винтажные палитры. gold — слоновая кость, золото и розовые цветы; bord — бордо и золото. Ночь (navy) — прежняя сцена scene(). */
vin(W,H,h,pal){const r=h.rng(18),f=h.f,wide=W>560,anim=!h.rm,G=pal==='gold';
const sky=G?['#fffaf0','#f6ead2']:['#5e1828','#3f0d19'],pl=G?['#fff4e6','#f2d2c4','#d9a68c']:['#f3dfbf','#d6b07a','#9c6a3a'],dot=G?'#c9a04a':'#e3b45a';
const u=(id,x,y,w,hh,ex)=>`<use href="#vs-${id}" x="${f(x-w/2)}" y="${f(y-hh/2)}" width="${f(w)}" height="${f(hh)}"${ex||''}/>`;
let dots='';for(let i=0;i<46;i++){const x=r()*W,y=r()*H*.85;dots+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(.5+r()*1.1)}" fill="${dot}" opacity="${f(.25+r()*.5)}"${i%3?'':` class="pt" style="animation-delay:-${f(r()*5)}s"`}/>`}
const hang=(x,L,s)=>`<g class="phs" style="transform-origin:${f(x)}px 0;animation-delay:-${f(r()*5)}s"><path d="M${f(x)} 0V${f(L-s*.4)}" stroke="${dot}" stroke-width=".8" opacity=".8"/>${u('star',x,L,s,s)}</g>`;
const bf=(x,y,s,rot,d)=>`<g class="vbf" style="animation-delay:-${d}s"><g transform="rotate(${rot} ${f(x)} ${f(y)})">${u('bfly',x,y,s,s*.8)}</g></g>`;
/* планета с розами и принцем */
const planet=(cx,top,R)=>{let fl='';[-.62,-.38,.3,.55,.74].forEach((a,i)=>{const t=a,x=cx+Math.sin(t)*R*.98,y=top+R-Math.cos(t)*R*.98,s=R*(i%2?.26:.34);fl+=u('flw',x,y,s,s,` transform="rotate(${f(t*50)} ${f(x)} ${f(y)})"`)});
  return `<radialGradient id="vgP" cx=".38" cy=".25" r=".8"><stop offset="0" stop-color="${pl[0]}"/><stop offset=".55" stop-color="${pl[1]}"/><stop offset="1" stop-color="${pl[2]}"/></radialGradient>
<circle cx="${f(cx)}" cy="${f(top+R)}" r="${f(R)}" fill="url(#vgP)"/><circle cx="${f(cx)}" cy="${f(top+R)}" r="${f(R-4)}" fill="none" stroke="${dot}" stroke-width="1" stroke-dasharray="2 3" opacity=".7"/>
<circle cx="${f(cx)}" cy="${f(top+R)}" r="${f(R+1)}" fill="none" stroke="${dot}" stroke-width="1.4"/>
<image href="assets/worlds/prince/decorations/rose-dome.svg" x="${f(cx+R*.28)}" y="${f(top-R*.42)}" width="${f(R*.32)}" height="${f(R*.45)}"/>
<image href="assets/worlds/prince/characters/prince.svg" x="${f(cx-R*.42)}" y="${f(top-R*1.02)}" width="${f(R*.78)}" height="${f(R*1.03)}"/>${fl}`};
let g='';
if(wide){const sun=Math.min(120,H*.36),R=Math.min(96,H*.28),px=W*.64;
  g+=u('sun',px-R*2.3,sun*.5+2,sun,sun,anim?' class="vsun"':'');
  g+=planet(px,H*.42,R);
  g+=bf(px-R*1.3,H*.36,46,-16,0)+bf(px+R*.9,H*.1,34,12,2);
  g+=hang(W*.5,60,24)+hang(px+R*1.4,96,20)+hang(W*.4,30,14);
  g+=u('star',px-R*1.1,H*.62,16,16,' class="pt"')+u('star',W*.92,H*.62,14,14,' class="pt" style="animation-delay:-2s"');
}else{const sun=Math.min(130,W*.34);
  g+=u('sun',W-sun*.42,sun*.42,sun,sun,anim?' class="vsun"':'');
  g+=planet(W*.48,104,Math.min(54,W*.14));
  g+=bf(W*.17,58,44,-14,0)+bf(W*.34,132,30,10,3);
  g+=hang(W*.09,30,16)+hang(W*.66,22,14)+u('star',W*.78,150,16,16,' class="pt"');}
return `<linearGradient id="vgK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient><rect width="${W}" height="${H}" fill="url(#vgK)"/>${dots}${g}`},
scene(W,H,h){const ART={prince:'<image href="assets/worlds/prince/characters/prince.svg" x="-26" y="-104" width="82" height="108"/>',fox:'<image href="assets/worlds/prince/characters/fox.svg" x="-37" y="-74" width="73" height="79"/>',rose:'<image href="assets/worlds/prince/decorations/rose-dome.svg" x="-20" y="-53" width="40" height="56"/>'};const r=h.rng(27),f=h.f,wide=W>560,tall=!wide&&!!h.rit,anim=!h.rm;
const st5=(R,k)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?R*k:R;d+=(i?'L':'M')+f(Math.cos(a)*q)+' '+f(Math.sin(a)*q)}return d+'Z'};
const gold=(x,y,R,rot,o)=>`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})" opacity="${o||1}"><path d="${st5(R,.45)}" fill="url(#pgS)" stroke="#b97a1e" stroke-width="${f(R*.05)}" stroke-linejoin="round"/><path d="${st5(R*.72,.45)}" fill="none" stroke="#fff1bf" stroke-width="${f(Math.max(.8,R*.045))}" stroke-dasharray="${f(R*.12)} ${f(R*.1)}" opacity=".9"/><circle cx="${f(-R*.25)}" cy="${f(-R*.3)}" r="${f(R*.12)}" fill="#fff8dc" opacity=".7"/></g>`;
const tw=()=>` class="pt" style="animation-delay:-${f(r()*5)}s;animation-duration:${f(3+r()*4)}s"`;
let dots='';for(let i=0;i<90;i++){const x=r()*W,y=r()*H*.9,rr=r()<.1?1.5:.4+r()*.8;dots+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr)}" fill="${r()<.35?'#f6c453':'#e9ecff'}" opacity="${f(.3+r()*.6)}"${i%3==0?tw():''}/>`}
let tiny='';for(let i=0;i<11;i++)tiny+=`<path d="${st5(2.2+r()*2.6,.42)}" transform="translate(${f(r()*W)} ${f(10+r()*H*.6)}) rotate(${f(r()*60)})" fill="#f6c453"${tw()}/>`;
const hs=(x,L,R,dl)=>`<g class="phs" style="transform-origin:${f(x)}px 0;animation-delay:-${dl}s"><path d="M${f(x)} -2V${f(L-R*.9)}" stroke="#e8c77d" stroke-width="1" opacity=".8"/>${gold(x,L,R,r()*24-12)}</g>`;
const cloud=(x,y,w,dl,o)=>{let c='';const n=7;for(let i=0;i<n;i++){const t=i/(n-1),cx=x+(t-.5)*w,cy=y-Math.sin(t*Math.PI)*w*.16+r()*4,R=w*(.11+Math.sin(t*Math.PI)*.1);c+=`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R)}"/>`}
  for(let i=0;i<6;i++){const cx=x+(r()-.5)*w*.9;c+=`<circle cx="${f(cx)}" cy="${f(y+w*.06)}" r="${f(w*(.07+r()*.06))}"/>`}return `<g class="pcl" style="animation-delay:-${dl}s" opacity="${o||.95}"><g fill="url(#pgC)">${c}</g></g>`};
const moon=(x,y,R)=>{let cr='';for(let i=0;i<7;i++){const a=r()*6.28,d=r()*R*.7;cr+=`<circle cx="${f(x+Math.cos(a)*d)}" cy="${f(y+Math.sin(a)*d)}" r="${f(R*(.07+r()*.12))}" fill="#b9a585" opacity=".55"/>`}
  return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(R*2.8)}" fill="url(#pgM)"/><circle cx="${f(x)}" cy="${f(y)}" r="${R}" fill="url(#pgMo)"/>${cr}<path d="M${f(x-R*.2)} ${f(y-R)}A${R} ${R} 0 0 1 ${f(x+R)} ${f(y+R*.1)}" stroke="#fff6dc" stroke-width="1.2" fill="none" opacity=".5"/>`};
const ringed=(x,y,R)=>`<g transform="translate(${f(x)} ${f(y)}) rotate(-20)"><circle r="${R}" fill="#c98a5a"/><circle r="${R}" fill="url(#pgSh)"/><ellipse rx="${f(R*2)}" ry="${f(R*.5)}" fill="none" stroke="#e8c27f" stroke-width="1.2" opacity=".85"/></g>`;
let dust='';for(let i=0;i<34;i++)dust+=`<circle cx="${f(r()*W)}" cy="${f(H*.2+r()*H*.6)}" r="${f(.6+r()*1.3)}" fill="#ffd98a" class="pdu" style="animation-delay:-${f(r()*9)}s;animation-duration:${f(7+r()*6)}s"/>`;
/* ---- the stage: planet top at (0,0), R = planet radius ---- */
const stage=(R,s)=>{const P=a=>{const t=a*Math.PI/180;return[R*Math.sin(t),R-R*Math.cos(t)]};
  let cr='';for(let i=0;i<26;i++){const a=(r()-.5)*96,d=.04+r()*.5,t=a*Math.PI/180,x=Math.sin(t)*R*(1-d*.3),y=R-Math.cos(t)*R*(1-d)+d*R*.2,rr=4+r()*16,ry=rr*(.32+d*.6);cr+=`<ellipse cx="${f(x)}" cy="${f(y+1.5)}" rx="${f(rr)}" ry="${f(ry)}" fill="#e8dcd0" opacity=".18"/><ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rr)}" ry="${f(ry)}" fill="#2b3156" opacity=".42"/>`}
  const scarfA='M4-56C26-66 44-52 66-62 82-69 96-60 112-70L108-58C94-50 82-57 66-49 46-40 26-50 6-46Z',scarfB='M4-56C26-60 46-60 66-54 84-50 98-56 114-52L110-42C96-44 82-40 66-42 46-46 26-42 6-46Z',scarfC='M4-56C24-70 44-58 64-70 80-78 96-72 110-82L108-70C94-62 80-68 64-58 44-46 26-54 6-46Z';
  const scarf=`<path d="${scarfA}" fill="url(#pgSc)">${anim?`<animate attributeName="d" dur="3.4s" repeatCount="indefinite" values="${scarfA};${scarfB};${scarfC};${scarfA}" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1;.4 0 .6 1"/>`:''}</path>`;
  let hair='';{const n=11;for(let i=0;i<=n;i++){const t=Math.PI*(.82+i/n*1.36),rx=19,ry=17,x=f(Math.cos(t)*rx+2),y=f(Math.sin(t)*ry-77);if(!i){hair+=`M${x} ${y}`;continue}const tm=Math.PI*(.82+(i-.5)/n*1.36),bx=f(Math.cos(tm)*rx*1.22+2),by=f(Math.sin(tm)*ry*1.22-77);hair+=`Q${bx} ${by} ${x} ${y}`}hair+='C14-60 4-58-6-62C-8-66-10-68-12-70Z'}
  const prince=`<ellipse cy="2" rx="30" ry="5" fill="#141a33" opacity=".35"/>
<path d="M-26-4C-34-16-30-30-20-36" stroke="#3a6a50" stroke-width="10" stroke-linecap="round" fill="none"/><circle cx="-27" cy="-4" r="4.6" fill="#f2c9a5"/>
<path d="M-24 2C-26-18-22-40-13-52H13C22-40 26-18 24 2Q0 7-24 2Z" fill="url(#pgCo)"/><path d="M-6-50C-8-30-6-12-4 2M10-46C12-30 12-14 14 0" stroke="#24453a" stroke-width="1.2" fill="none" opacity=".6"/><path d="M-22-6Q0-1 22-6" stroke="#24453a" stroke-width="2.2" fill="none" opacity=".5"/>
<path d="M20-40C28-30 30-16 26-4" stroke="#3f7356" stroke-width="9" stroke-linecap="round" fill="none"/>
${scarf}<ellipse cy="-52" rx="16" ry="6.4" fill="#f2b84b"/><path d="M-14-52Q0-47 14-52" stroke="#c98a22" stroke-width="1.2" fill="none"/>
<circle cy="-70" r="16" fill="#f3cfae"/><path d="M-16-70C-19-66-20-62-17-60-15-58-12-58-10-56L-8-66Z" fill="#f3cfae"/><circle cx="-12" cy="-62" r="3" fill="#f2a08a" opacity=".55"/><path d="M-18.6-64.5-21-62.5-18-61.5" fill="#f3cfae" stroke="#d9a483" stroke-width=".8" stroke-linejoin="round"/>
<path d="${hair}" fill="#b9781f"/><path d="${hair}" fill="url(#pgH)" transform="translate(0 -2) scale(.96)"/>
<path d="M-4-95 0-104 3-94M9-93 17-100 14-90M17-84 26-87 20-78M-14-88-21-94-16-83" fill="#f2b84b" stroke="#e9a93b" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-4-90C1-93 7-92 10-88M-11-83C-8-87-4-88 0-87M4-80C8-82 12-81 14-78" stroke="#fff0b8" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".85"/><path d="M-6-60C0-58 8-60 13-64" stroke="#a8691c" stroke-width="1.4" fill="none" opacity=".6"/>`;
  const fox=`<ellipse cy="2" rx="22" ry="4" fill="#141a33" opacity=".35"/>
<g class="pft"><path d="M-6 0C-30 4-42-12-30-26-26-14-16-8-2-8Z" fill="url(#pgF)"/><path d="M-30-26C-36-18-35-10-29-6-31-14-30-20-26-24Z" fill="#fff4e4"/></g>
<path d="M-15 0C-20-16-16-36 0-44 16-36 20-16 15 0Q0 4-15 0Z" fill="url(#pgF)"/><path d="M-6-38C-2-24-2-10-4 0" stroke="#b9521c" stroke-width="1.2" fill="none" opacity=".5"/>
<g transform="translate(3 -50)"><path d="M-12 2C-14-8-8-16 2-16 10-16 16-10 24-4 18 0 12 4 2 6-6 7-11 6-12 2Z" fill="#e5813f"/><path d="M8 0C14-2 18-3 24-4 20 2 14 5 6 6Z" fill="#fff4e4"/><circle cx="24" cy="-4" r="2" fill="#2b1e1a"/>
<g class="pfe"><path d="M-10-8-12-26-2-14Z" fill="#e07a3a"/><path d="M-9-11-10-21-4-14Z" fill="#5e3324"/></g><path d="M0-14 6-30 10-14Z" fill="#e5813f"/><path d="M2-15 6-25 8-15Z" fill="#5e3324"/><path d="M8-8Q11-10 13-8" stroke="#2b1e1a" stroke-width="1.3" fill="none" stroke-linecap="round"/></g>`;
  const rose=`<circle cy="-22" r="34" fill="url(#pgR)" class="prg"/><ellipse cy="1" rx="19" ry="4.6" fill="#5a3522"/><ellipse cy="-1" rx="18" ry="4" fill="#8a5a35"/>
<path d="M0-2C-1-10 1-16 0-24" stroke="#4f8a4a" stroke-width="1.6" fill="none"/><path d="M0-10C-6-10-8-14-8-16-3-16 0-13 0-10Z" fill="#6aa35c"/><path d="M0-14C5-14 7-18 7-20 2-20 0-17 0-14Z" fill="#5c9450"/>
<path d="M-6-26C-7-33 7-33 6-26 4-22-4-22-6-26Z" fill="#c42a35"/><path d="M-4-30C-2-34 3-34 4-29 2-27-2-27-4-30Z" fill="#e5464d"/><path d="M-2-31C0-33 2-32 2-30" stroke="#8f1b26" stroke-width=".8" fill="none"/>
<path d="M-15 0V-26A15 15 0 0 1 15-26V0" fill="#dff0ff" fill-opacity=".13" stroke="#e8f3ff" stroke-opacity=".6" stroke-width="1.2"/><path d="M-10-28A10 10 0 0 1-3-36" stroke="#fff" stroke-width="1.8" stroke-linecap="round" fill="none" opacity=".75"/><circle cy="-42.5" r="2" fill="#e8f3ff" opacity=".8"/>`;
  const sprout=`<path d="M0 0C0-6 1-10 0-14" stroke="#e9b44c" stroke-width="1.4" fill="none"/><path d="M0-10C-5-11-7-15-6-17-2-16 0-13 0-10Z" fill="#f2c048"/><path d="M0-12C5-13 7-17 6-19 2-18 0-15 0-12Z" fill="#e9b44c"/>`;
  const put=(a,g,k)=>{const[x,y]=P(a);return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a*.45)}) scale(${k||1})">${g}</g>`};
  return `<g transform="scale(${f(s)})"><radialGradient id="pgP" gradientUnits="userSpaceOnUse" cx="${f(R*.02)}" cy="${f(R*.06)}" r="${f(R*.62)}"><stop offset="0" stop-color="#d8cdd0"/><stop offset=".2" stop-color="#a59db3"/><stop offset=".45" stop-color="#5b638b"/><stop offset=".72" stop-color="#2a345f"/><stop offset="1" stop-color="#19214a"/></radialGradient><radialGradient id="pgGl" gradientUnits="userSpaceOnUse" cx="0" cy="${R}" r="${f(R*1.1)}"><stop offset=".88" stop-color="#ffcf8a" stop-opacity=".22"/><stop offset="1" stop-color="#ffcf8a" stop-opacity="0"/></radialGradient><circle cy="${R}" r="${f(R*1.1)}" fill="url(#pgGl)"/><circle cy="${R}" r="${R}" fill="url(#pgP)"/><g clip-path="url(#pgClip)">${cr}</g><path d="M${f(-R*.82)} ${f(R-R*.57)}A${R} ${R} 0 0 1 ${f(R*.5)} ${f(R-R*.866)}" stroke="#ffdca6" stroke-width="2.4" fill="none" opacity=".55"/>
<clipPath id="pgClip"><circle cy="${R}" r="${R}"/></clipPath>${put(-27,ART.rose)}${put(-8,ART.fox,1)}${put(7,ART.prince)}${put(-40,sprout,.9)}</g>`};
let L;
if(wide){const s=Math.min(1.25,H/260);L={hang:hs(W*.04,52,12,1)+hs(W*.47,118,13,2),moon:moon(W*.57,96,24)+ringed(W*.97,130,5),clouds:cloud(W*.66,H*.62,180,4)+cloud(W*.98,H*.5,160,9)+cloud(W*.1,H*.7,150,14,.6),stage:`<g transform="translate(${f(W*.71)} ${f(H*.5)})">${stage(330,s)}</g>`};}
else if(tall){L={hang:hs(W*.14,46,13,1)+hs(W*.82,30,9,3),moon:moon(W*.86,H*.62,22),clouds:cloud(W*.2,H*.86,190,4)+cloud(W*.9,H*.8,150,9),stage:`<g transform="translate(${f(W*.55)} ${f(H*.7)})">${stage(W*.8,1)}</g>`};}
else{L={hang:hs(W*.07,74,11,1)+hs(W*.22,38,8,3),moon:moon(W*.36,56,17)+ringed(W*.17,128,4),clouds:cloud(W*.14,236,150,4,.85)+cloud(W*1.02,214,140,9),stage:`<g transform="translate(${f(W*.68)} 214)">${stage(W*.95,1)}</g>`};}
const shoot=`<g class="pss"><path d="M${f(W*.92)} 18l-46 20" stroke="url(#pgT)" stroke-width="1.8" stroke-linecap="round"/></g><g class="pss" style="animation-delay:-6s"><path d="M${f(W*.5)} ${f(H*.12)}l-36 16" stroke="url(#pgT)" stroke-width="1.4" stroke-linecap="round"/></g>`;
return `<defs><linearGradient id="pgK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1430"/><stop offset=".5" stop-color="#16244f"/><stop offset="1" stop-color="#1d2d5e"/></linearGradient>
<radialGradient id="pgS" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fde7a0"/><stop offset=".6" stop-color="#f4bb47"/><stop offset="1" stop-color="#e09a2a"/></radialGradient>
<radialGradient id="pgM"><stop offset="0" stop-color="#fbe3a4" stop-opacity=".35"/><stop offset="1" stop-color="#fbe3a4" stop-opacity="0"/></radialGradient>
<radialGradient id="pgMo" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff3d2"/><stop offset=".6" stop-color="#ead2a0"/><stop offset="1" stop-color="#b99a6c"/></radialGradient>
<radialGradient id="pgSh" cx=".3" cy=".3" r=".8"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient>
<radialGradient id="pgR"><stop offset="0" stop-color="#ffe6a8" stop-opacity=".75"/><stop offset=".45" stop-color="#ffc870" stop-opacity=".25"/><stop offset="1" stop-color="#ffc870" stop-opacity="0"/></radialGradient>
<linearGradient id="pgC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7c88a"/><stop offset=".45" stop-color="#9b7f95"/><stop offset="1" stop-color="#2a3767"/></linearGradient>
<linearGradient id="pgSc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f6c24f"/><stop offset="1" stop-color="#e59a2c"/></linearGradient>
<linearGradient id="pgCo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a9a70"/><stop offset=".6" stop-color="#3b6b50"/><stop offset="1" stop-color="#2a4c3b"/></linearGradient>
<radialGradient id="pgH" cx=".4" cy=".2" r=".9"><stop offset="0" stop-color="#ffe38c"/><stop offset=".6" stop-color="#f0b443"/><stop offset="1" stop-color="#c98a2a"/></radialGradient>
<linearGradient id="pgF" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f39a52"/><stop offset=".7" stop-color="#d9672a"/><stop offset="1" stop-color="#b9521c"/></linearGradient>
<linearGradient id="pgT" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6d8"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></linearGradient>
<radialGradient id="pgW" cx=".3" cy=".2" r=".9"><stop offset="0" stop-color="#3a4f92" stop-opacity=".55"/><stop offset="1" stop-color="#3a4f92" stop-opacity="0"/></radialGradient></defs>
<rect width="${W}" height="${H}" fill="url(#pgK)"/><ellipse cx="${f(W*.35)}" cy="${f(H*.25)}" rx="${f(W*.8)}" ry="${f(H*.3)}" fill="url(#pgW)" transform="rotate(-12 ${f(W*.35)} ${f(H*.25)})"/>
${dots}${tiny}${L.moon}${shoot}${L.hang}${L.clouds}${L.stage}${dust}`},
cells:`<symbol id="yc0" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1.8" fill="#9c8a6c" opacity=".6"/></symbol>
<symbol id="yc1" viewBox="0 0 20 20"><path d="M10 5.6 11.1 8.6 14.2 8.7 11.7 10.6 12.6 13.6 10 11.8 7.4 13.6 8.3 10.6 5.8 8.7 8.9 8.6Z" fill="#e9a93b" opacity=".5"/></symbol>
<symbol id="yc2" viewBox="0 0 20 20"><path d="M10 2 11.9 7.4 17.6 7.5 13 11 14.7 16.5 10 13.2 5.3 16.5 7 11 2.4 7.5 8.1 7.4Z" fill="#e9a93b"/></symbol>
<symbol id="yc3" viewBox="0 0 20 20"><path d="M10 1 12.2 7.1 18.6 7.2 13.5 11.1 15.4 17.4 10 13.7 4.6 17.4 6.5 11.1 1.4 7.2 7.8 7.1Z" fill="#f2b84b" stroke="#b97a1e" stroke-width=".6"/><path d="M10 4.6 11.3 8.3 15.2 8.4 12.1 10.7 13.2 14.5 10 12.3 6.8 14.5 7.9 10.7 4.8 8.4 8.7 8.3Z" fill="none" stroke="#fff1bf" stroke-width=".6" stroke-dasharray=".9 .9"/></symbol>
<symbol id="ycf" viewBox="0 0 20 20"><path d="M10 5.6 11.1 8.6 14.2 8.7 11.7 10.6 12.6 13.6 10 11.8 7.4 13.6 8.3 10.6 5.8 8.7 8.9 8.6Z" fill="none" stroke="#c9a25a" stroke-width=".7" opacity=".55"/></symbol>`
};
