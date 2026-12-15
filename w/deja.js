/* Мир «Дежавю»: сюрреалистичный коллаж. Серо-синяя бумага, мягкие часы, глаза, шахматная доска, гипнотическая спираль.
   Всё нарисовано SVG-кодом, без чужих картинок. */
(self.MW=self.MW||{}).deja={
font:'Old+Standard+TT:ital@0;1',
css:`[data-w=deja]{--soft:#56677f;--softink:#eef0f4;--ib:#eef0f4;--mb:#c5cbd8;--inbg:#eef0f3;--shbg:#d9dbe2;--fn:"Old Standard TT",Georgia,serif;--fns:1.02}
[data-w=deja] body{background:#44546b var(--grain)}
[data-w=deja] .hero{padding-top:112px}@media(min-width:960px){[data-w=deja] .hero{padding-top:130px}}
[data-w=deja] h1{letter-spacing:-.01em}
[data-w=deja] .card,[data-w=deja] .goal,[data-w=deja] .qt,[data-w=deja] .bed,[data-w=deja] .sp,[data-w=deja] .tree,[data-w=deja] .mo{position:relative;background:#d9dbe2 var(--grain);clip-path:polygon(0 3px,7% 0,22% 4px,41% 1px,63% 5px,82% 0,100% 3px,99.5% 38%,100% 71%,99.4% 100%,74% calc(100% - 4px),51% 100%,28% calc(100% - 3px),9% 100%,0 calc(100% - 4px),.6% 52%)}
[data-w=deja] .card,[data-w=deja] .goal{padding:22px 18px}
[data-w=deja] .grid>.card:nth-child(3n+1),[data-w=deja] .qt{background-color:#e6e2d8}
[data-w=deja] .grid>.card:nth-child(3n+2){background-color:#c9ced9}
[data-w=deja] .card::after,[data-w=deja] .qt::after{content:"";position:absolute;right:10px;top:8px;width:46px;height:24px;pointer-events:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 46 24'%3E%3CclipPath id='c'%3E%3Cellipse cx='23' cy='12' rx='20' ry='9'%3E%3Canimate attributeName='ry' values='9;9;.6;9' keyTimes='0;.93;.965;1' dur='6s' repeatCount='indefinite'/%3E%3C/ellipse%3E%3C/clipPath%3E%3Cellipse cx='23' cy='12' rx='20' ry='9' fill='%23f4f1ea' clip-path='url(%23c)'/%3E%3Cg clip-path='url(%23c)'%3E%3Ccircle cx='24' cy='12' r='7' fill='%235f7ea6'/%3E%3Ccircle cx='24' cy='12' r='7' fill='none' stroke='%23233047' stroke-width='1'/%3E%3Ccircle cx='24' cy='12' r='3' fill='%23111722'/%3E%3Ccircle cx='21.6' cy='9.6' r='1.4' fill='%23fff'/%3E%3C/g%3E%3Cpath d='M3 12C10 1 36 1 43 12' fill='none' stroke='%231c2230' stroke-width='1.6'/%3E%3Cpath d='M3 12C10 23 36 23 43 12' fill='none' stroke='%231c2230' stroke-width='.8'/%3E%3Cpath d='M8 6.6 6 3.4M14 3.8 13 .8M23 3V0M32 3.8 33 .8M38 6.6 40 3.4' stroke='%231c2230' stroke-width='1.1' stroke-linecap='round'/%3E%3C/svg%3E") no-repeat}
[data-w=deja] .grid>.card:nth-child(2n)::after{width:34px;height:34px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-17 -17 34 34'%3E%3Ccircle r='15' fill='%23efe9dc' stroke='%237d7466' stroke-width='1.4'/%3E%3Cg stroke='%233a3530' stroke-width='1.2'%3E%3Cpath d='M0-13V-10M13 0H10M0 13V10M-13 0H-10'/%3E%3C/g%3E%3Cg%3E%3Cpath d='M0 0V-9' stroke='%231c2230' stroke-width='1.6' stroke-linecap='round'/%3E%3CanimateTransform attributeName='transform' type='rotate' from='0' to='360' dur='60s' repeatCount='indefinite'/%3E%3C/g%3E%3Cpath d='M0 0 6 3' stroke='%231c2230' stroke-width='2' stroke-linecap='round'/%3E%3Ccircle r='1.6' fill='%23c9a56a'/%3E%3C/svg%3E") no-repeat}
[data-w=deja] .card>h2,[data-w=deja] .gw>h2{padding-right:44px}[data-w=deja] .gw>h2{text-align:left}
[data-w=deja] .note{background:#56677f;border-radius:2px}
[data-w=deja] .yb{height:3px;background:#ffffff30}[data-w=deja] .yb i{background:#c9a56a}
[data-w=deja] .day,[data-w=deja] .chip,[data-w=deja] .kpi,[data-w=deja] .lang{background:#2e3a52cc;border-radius:3px}
[data-w=deja] .day{border-radius:40px 40px 4px 4px}
[data-w=deja] .day.on,[data-w=deja] .chip.on{background:#e6e2d8;color:#1c2230}
[data-w=deja] .btn,[data-w=deja] .wtr{border-radius:2px}
[data-w=deja] .qt blockquote{font-style:italic}
[data-w=deja] .dcf{background:#1c2230;color:#e6e2d8;border-radius:2px}
[data-w=deja] .dcb{border:0;inset:0;opacity:.5;border-radius:0;background:repeating-radial-gradient(circle at 50% 42%,#e6e2d8 0 5px,transparent 5px 11px)}
[data-w=deja] .dcf b,[data-w=deja] .dcf small{background:#1c2230;padding:2px 8px}
[data-w=deja] .rd .rf{stroke:#c5cbd866}[data-w=deja] .rd .rp{stroke:#c9a56a}
[data-w=deja] .pin{background:#e6e2d8;border-radius:50% 50% 50% 50%/60% 60% 40% 40%}[data-w=deja] .st.cur .pin{background:#c9a56a;color:#1c2230}[data-w=deja] .st.past .pin{background:#1c2230;color:#e6e2d8}
[data-w=deja] .pin em{background:#e6e2d8;color:#1c2230;font-family:"Old Standard TT",serif;font-style:italic}
[data-w=deja] .gp i.on{background:#5f7ea6}
[data-w=deja] .ck .o{fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round}[data-w=deja] .ck.on .o{opacity:0}
[data-w=deja] .ck .s{fill:#f4f1ea;stroke:#1c2230;stroke-width:1.3}[data-w=deja] .ck .e{fill:#5f7ea6}[data-w=deja] .ck .c{fill:#111722}
[data-w=deja] .ck.pop .s,[data-w=deja] .ck.pop .e,[data-w=deja] .ck.pop .c{animation:mwOpen .5s cubic-bezier(.2,.8,.2,1.2)}
[data-w=deja] .ck .e,[data-w=deja] .ck .c{transform-box:view-box;transform-origin:14px 14px}
@keyframes mwOpen{0%{transform:scaleY(.05)}100%{transform:none}}
.db{transform-box:fill-box;transform-origin:center;animation:mwBl 7s infinite}@keyframes mwBl{0%,94%,100%{transform:none}96%{transform:scaleY(.08)}}
.dw{transform-box:view-box;animation:mwSw 6s ease-in-out infinite alternate}@keyframes mwSw{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}
.dh{transform-box:fill-box;transform-origin:0 100%;animation:mwHd 40s linear infinite}@keyframes mwHd{to{transform:rotate(360deg)}}
.dsp{transform-box:fill-box;transform-origin:center;animation:mwSp 24s linear infinite}@keyframes mwSp{to{transform:rotate(-360deg)}}
@media(prefers-reduced-motion:reduce){.db,.dw,.dh,.dsp{animation:none}}`,
scene(W,H,h){const r=h.rng(11),f=h.f,wide=W>560,tall=!wide&&!!h.rit;
const sh=(d,o)=>`<path d="${d}" fill="#141a26" opacity="${o||.28}" transform="translate(3 4)"/>`;
/* warped checkerboard patch */
const chk=(x0,y0,w,hh,n,m,rot)=>{let s='',c=(i,j)=>{const u=i/n,v=j/m,wv=Math.sin(v*3.2+u*1.4)*w*.08;return[x0+u*w+wv,y0+v*hh+Math.sin(u*4)*hh*.06]};
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=c(i,j),b=c(i+1,j),d=c(i+1,j+1),e=c(i,j+1);s+=`<path d="M${a.map(f)}L${b.map(f)}L${d.map(f)}L${e.map(f)}Z" fill="${(i+j)%2?'#1d2433':'#dcdfe6'}"/>`}
  return `<g transform="rotate(${rot} ${f(x0+w/2)} ${f(y0+hh/2)})">${sh(`M${x0} ${y0}h${w}v${hh}h${-w}Z`,.3)}${s}</g>`};
/* eye */
const eye=(x,y,s,rot,dl)=>`<g transform="translate(${f(x)} ${f(y)}) rotate(${rot||0}) scale(${f(s)})"><path d="M-22 0C-12-13 12-13 22 0 12 13-12 13-22 0Z" fill="#141a26" opacity=".25" transform="translate(2 3)"/><g class="db" style="animation-delay:-${f(dl)}s"><path d="M-22 0C-12-13 12-13 22 0 12 13-12 13-22 0Z" fill="#f4f1ea"/><circle cx="1" r="8.6" fill="#6584ab"/><circle cx="1" r="8.6" fill="none" stroke="#24324a" stroke-width="1.2"/><path d="M1-8.6V8.6M-7.6 1H9.6" stroke="#88a3c4" stroke-width=".5" opacity=".6"/><circle cx="1" r="3.6" fill="#0f141e"/><circle cx="-2" cy="-3" r="1.8" fill="#fff"/></g><path d="M-22 0C-12-13 12-13 22 0" fill="none" stroke="#141a26" stroke-width="2"/><path d="M-14-6.5-17-11M-7-9.4-8.6-14M1-10.6V-15.6M9-9.6 10.6-14.4M15.6-6.6 19-10.6" stroke="#141a26" stroke-width="1.4" stroke-linecap="round"/><path d="M-22 0C-12 13 12 13 22 0" fill="none" stroke="#141a26" stroke-width=".9"/></g>`;
/* soft (melting) clock */
const soft=(x,y,s,rot)=>{const face=`M-34 0A34 34 0 0 1 34 0C34 8 30 12 30 18 30 30 26 52 20 60 16 66 12 62 13 54 14 44 8 34 2 30-6 26-10 34-12 44-13 50-18 52-20 44-22 34-30 26-32 16-34 10-34 4-34 0Z`;
  let tk='';for(let i=0;i<12;i++){const a=-Math.PI+i*Math.PI/11,c=Math.cos(a),sn=Math.sin(a);tk+=`<path d="M${f(c*28)} ${f(sn*28)}L${f(c*(i%3?25:22))} ${f(sn*(i%3?25:22))}" stroke="#3a3530" stroke-width="${i%3?1:1.8}"/>`}
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(s)})">${sh(face,.3)}<path d="${face}" fill="url(#djF)" stroke="#8c8172" stroke-width="2.4"/><path d="M-30 0A30 30 0 0 1 30 0" fill="none" stroke="#b9ad98" stroke-width="1"/>${tk}
<text x="0" y="-15" font-family="Old Standard TT,Georgia,serif" font-size="9" text-anchor="middle" fill="#3a3530">XII</text><text x="-19" y="6" font-family="Old Standard TT,Georgia,serif" font-size="8" text-anchor="middle" fill="#3a3530" transform="rotate(-8 -19 6)">IX</text>
<path d="M0 2 0-18" stroke="#1c2230" stroke-width="2" stroke-linecap="round" class="dh"/><path d="M0 2C4 10 6 22 5 34" stroke="#1c2230" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cy="2" r="2.4" fill="#c9a56a"/></g>`};
/* pocket watch on a chain */
const pw=(x,L,R)=>{let ch='';for(let y=0;y<L-R;y+=6)ch+=`<ellipse cx="${f(x)}" cy="${y+3}" rx="1.8" ry="3" fill="none" stroke="#b8a173" stroke-width="1.1"/>`;
  return `<g class="dw" style="transform-origin:${f(x)}px 0">${ch}<circle cx="${f(x)}" cy="${f(L-R-3)}" r="3.4" fill="none" stroke="#c9a56a" stroke-width="2"/><circle cx="${f(x+2)}" cy="${f(L+3)}" r="${R}" fill="#141a26" opacity=".28"/><circle cx="${f(x)}" cy="${L}" r="${R}" fill="#c9a56a" stroke="#8a6c3a" stroke-width="1.6"/><circle cx="${f(x)}" cy="${L}" r="${f(R*.8)}" fill="#f3eee3"/><path d="M${f(x)} ${L}V${f(L-R*.6)}M${f(x)} ${L}L${f(x+R*.4)} ${f(L+R*.2)}" stroke="#1c2230" stroke-width="1.3" stroke-linecap="round"/></g>`};
/* hypnotic spiral */
const spiral=(x,y,R)=>{let d='';for(let i=0;i<=220;i++){const a=i/220*Math.PI*10,q=R*i/220;d+=(i?'L':'M')+f(x+Math.cos(a)*q)+' '+f(y+Math.sin(a)*q)}
  return `<circle cx="${f(x+3)}" cy="${f(y+4)}" r="${R}" fill="#141a26" opacity=".28"/><circle cx="${f(x)}" cy="${f(y)}" r="${R}" fill="#ecebe6"/><g class="dsp"><path d="${d}" fill="none" stroke="#1c2230" stroke-width="${f(R/12)}"/></g>`};
/* halftone cut-out circle */
const half=(x,y,R,c)=>{let d='';const g=R/6;for(let i=-6;i<=6;i++)for(let j=-6;j<=6;j++){const px=i*g,py=j*g;if(px*px+py*py<R*R*.85)d+=`<circle cx="${f(x+px)}" cy="${f(y+py)}" r="${f(g*.32*(1+(i+j)/14))}"/>`}return `<circle cx="${f(x)}" cy="${f(y)}" r="${R}" fill="${c}"/><g fill="#1c2230" opacity=".35">${d}</g>`};
/* blobs */
const blob=(x,y,a,b,c,o)=>{const n=8,p=[];for(let i=0;i<n;i++){const t=i/n*6.283,k=.82+r()*.32;p.push([x+Math.cos(t)*a*k,y+Math.sin(t)*b*k])}let d='';for(let i=0;i<n;i++){const A=p[i],B=p[(i+1)%n],C=p[(i+2)%n];d+=(i?'':'M'+f((A[0]+B[0])/2)+' '+f((A[1]+B[1])/2))+'Q'+f(B[0])+' '+f(B[1])+' '+f((B[0]+C[0])/2)+' '+f((B[1]+C[1])/2)}return `<path d="${d}Z" fill="${c}" opacity="${o}"/>`};
let s=`<defs><linearGradient id="djB" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#37465c"/><stop offset="1" stop-color="#4b5c75"/></linearGradient><radialGradient id="djF" cx=".4" cy=".2" r=".9"><stop offset="0" stop-color="#fbf7ee"/><stop offset=".7" stop-color="#e8e0cf"/><stop offset="1" stop-color="#cfc3ab"/></radialGradient></defs>
<rect width="${W}" height="${H}" fill="url(#djB)"/>`;
s+=blob(W*.15,H*.25,W*.3,60,'#5a6b84',.55)+blob(W*.8,H*.18,W*.25,50,'#36445a',.6)+blob(W*.55,H*.6,W*.35,70,'#506179',.45);
if(wide){
  s+=chk(-10,48,150,56,7,3,-4)+half(W*.3,40,26,'#b8bfcc')+pw(W*.42,50,13)+spiral(W*.56,52,28)+soft(W*.76,64,1,-6)+eye(W*.21,84,.6,-8,1)+eye(W*.93,150,.5,12,3)+eye(W*.66,30,.45,4,5);
}else if(tall){
  s+=chk(-14,H*.5,150,110,6,5,-7)+pw(W*.86,60,13)+soft(W*.66,H*.4,1.3,-4)+spiral(W*.22,H*.62,46)+half(W*.86,H*.7,34,'#b8bfcc')+chk(W*.5,H*.82,140,90,6,4,8)+eye(W*.2,H*.36,.8,-8,1)+eye(W*.82,H*.24,.6,10,3)+eye(W*.4,H*.5,.7,-4,5)+eye(W*.72,H*.92,.6,6,2);
}else{
  s+=chk(-16,44,132,104,6,5,-7)+spiral(W*.6,138,19)+pw(W*.43,96,14)+soft(W*.82,92,1.02,-8)+eye(W*.19,108,.7,-8,1)+eye(W*.6,64,.46,6,4)+eye(W*.97,186,.46,-14,2.5)+eye(W*.04,186,.36,12,5.5);
}
return s},
cells:`<symbol id="yc0" viewBox="0 0 20 20"><path d="M5 10C8 12.6 12 12.6 15 10" fill="none" stroke="#8d93a3" stroke-width="1.1" stroke-linecap="round"/></symbol>
<symbol id="yc1" viewBox="0 0 20 20"><path d="M3.5 10C7 13 13 13 16.5 10" fill="none" stroke="#1c2230" stroke-width="1.2" stroke-linecap="round"/><path d="M6 11.8 5.2 13.6M10 12.6V14.6M14 11.8 14.8 13.6" stroke="#1c2230" stroke-width=".9" stroke-linecap="round"/></symbol>
<symbol id="yc2" viewBox="0 0 20 20"><path d="M3 10C7 6.6 13 6.6 17 10 13 13.4 7 13.4 3 10Z" fill="#f4f1ea" stroke="#1c2230" stroke-width="1"/><circle cx="10" cy="10" r="2.6" fill="#6584ab"/><circle cx="10" cy="10" r="1.1" fill="#0f141e"/></symbol>
<symbol id="yc3" viewBox="0 0 20 20"><path d="M1.6 10C6 4.6 14 4.6 18.4 10 14 15.4 6 15.4 1.6 10Z" fill="#f4f1ea" stroke="#1c2230" stroke-width="1.1"/><circle cx="10" cy="10" r="3.8" fill="#c9a56a"/><circle cx="10" cy="10" r="1.6" fill="#0f141e"/><circle cx="8.8" cy="8.6" r=".8" fill="#fff"/></symbol>
<symbol id="ycf" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1" fill="#8d93a3" opacity=".5"/></symbol>`
};
