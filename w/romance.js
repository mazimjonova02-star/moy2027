/* Мир «Письмо»: романтика при свечах. */
(self.MW=self.MW||{}).romance={
font:'Cormorant+Garamond:wght@500;600',
css:`[data-w=romance] .card,[data-w=romance] .goal{box-shadow:inset 0 0 0 4px var(--card),inset 0 0 0 5px rgba(226,183,122,.16)}
[data-w=romance] .yb{height:1px;overflow:visible;background:rgba(226,183,122,.4)}
[data-w=romance] .yb i{height:3px;margin-top:-1px;background:#f2a7b3}
[data-w=romance] .ck.pop .s{animation:mwSeal .45s cubic-bezier(.2,.8,.2,1.3)}
@keyframes mwSeal{0%{transform:scale(1.8);opacity:0}100%{transform:none;opacity:1}}
.fa{animation:mwFa 14s linear infinite}@keyframes mwFa{0%{transform:translate(0,-30px) rotate(0);opacity:0}15%{opacity:.85}100%{transform:translate(-40px,300px) rotate(260deg);opacity:0}}`,
scene(W,H,h){const r=h.rng(5),f=h.f,gold='#e2b77a';
const rose=(cx,cy,s)=>{let d='',T=Math.PI*5.2;for(let t=0;t<=T;t+=.22){const k=s*(.08+.92*t/T)*(1+.1*Math.sin(5*t));d+=(t?'L':'M')+f(cx+k*Math.cos(t))+' '+f(cy+k*.82*Math.sin(t))}let p='';for(let i=0;i<5;i++){const a=i*1.257+.4,a2=a+1.1,R=s*1.18;p+=`M${f(cx+s*.9*Math.cos(a))} ${f(cy+s*.8*Math.sin(a))}Q${f(cx+R*1.15*Math.cos(a+.55))} ${f(cy+R*Math.sin(a+.55))} ${f(cx+s*.9*Math.cos(a2))} ${f(cy+s*.8*Math.sin(a2))}`}return d+p};
let pe='';for(let i=0;i<9;i++)pe+=`<path class="fa" style="animation-delay:-${f(r()*14)}s;animation-duration:${f(11+r()*7)}s" d="M${f(W*.3+r()*W*.7)} ${f(r()*60)} c4 -6 12 -4 10 4 c-2 6 -8 4 -10 -4Z" fill="${r()>.5?'#e8a3ad':'#c45a6b'}"/>`;
const ox=W-70,oy=H-96,mx=W*.6,my=Math.min(50,H*.15);
return `<defs><linearGradient id="rs" x1="0" y1="0" x2=".2" y2="1"><stop offset="0" stop-color="#4a1426"/><stop offset=".65" stop-color="#2c0a15"/><stop offset="1" stop-color="#1d070d"/></linearGradient><radialGradient id="cg" cx="${f(W-90)}" cy="70" r="170" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#f7c59f" stop-opacity=".2"/><stop offset="1" stop-color="#f7c59f" stop-opacity="0"/></radialGradient><mask id="mn"><circle cx="${f(mx)}" cy="${f(my)}" r="14" fill="#fff"/><circle cx="${f(mx+7)}" cy="${f(my-5)}" r="12" fill="#000"/></mask></defs>
<rect width="${W}" height="${H}" fill="url(#rs)"/><rect width="${W}" height="${H}" fill="url(#cg)"/><circle cx="${f(mx)}" cy="${f(my)}" r="14" fill="#f6dcc0" mask="url(#mn)"/>
<g transform="translate(${f(ox-318)} ${f(oy-122)})" fill="none" stroke="${gold}" stroke-width="1.1" stroke-linecap="round" opacity=".9"><path d="M318 152 C 322 190 340 214 372 240 M364 110 C 372 150 392 170 410 180 M288 98 C 270 130 262 160 268 200"/><path d="M330 192 c 14 -12 30 -10 36 -2 c -12 8 -26 10 -36 2Z M276 160 c -14 -8 -26 -2 -30 6 c 12 4 24 2 30 -6Z" fill="#e2b77a" fill-opacity=".08"/><path d="${rose(318,122,28)}"/><path d="${rose(364,84,20)}"/><path d="${rose(288,80,15)}"/></g>${pe}`},
cells:`<symbol id="yc0" viewBox="0 0 20 20"><path d="M10 15.5C6.5 13 4.5 11 4.5 8.6 4.5 7 5.8 5.7 7.3 5.7 8.5 5.7 9.4 6.4 10 7.3 10.6 6.4 11.5 5.7 12.7 5.7 14.2 5.7 15.5 7 15.5 8.6 15.5 11 13.5 13 10 15.5Z" fill="none" stroke="#e2b77a" stroke-opacity=".4" stroke-width="1"/></symbol>
<symbol id="yc1" viewBox="0 0 20 20"><use href="#yc0"/><path d="M10 15.5C7.6 13.8 5.9 12.3 5.1 10.8H14.9C14.1 12.3 12.4 13.8 10 15.5Z" fill="#f2a7b3" opacity=".8"/></symbol>
<symbol id="yc2" viewBox="0 0 20 20"><path d="M10 15.5C6.5 13 4.5 11 4.5 8.6 4.5 7 5.8 5.7 7.3 5.7 8.5 5.7 9.4 6.4 10 7.3 10.6 6.4 11.5 5.7 12.7 5.7 14.2 5.7 15.5 7 15.5 8.6 15.5 11 13.5 13 10 15.5Z" fill="#f2a7b3"/></symbol>
<symbol id="yc3" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8.6" fill="#b23a4f"/><circle cx="10" cy="10" r="6" fill="none" stroke="#e2b77a" stroke-width=".9"/><path d="M10 13.2C8 11.8 7 10.8 7 9.6 7 8.8 7.6 8.2 8.4 8.2 9 8.2 9.6 8.6 10 9.1 10.4 8.6 11 8.2 11.6 8.2 12.4 8.2 13 8.8 13 9.6 13 10.8 12 11.8 10 13.2Z" fill="#e2b77a"/></symbol>
<symbol id="ycf" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1" fill="#e2b77a" opacity=".3"/></symbol>`
};
