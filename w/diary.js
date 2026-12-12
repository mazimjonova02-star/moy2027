/* Мир «Тетрадь»: дневник на бумаге. */
(self.MW=self.MW||{}).diary={
font:'Neucha',
css:`[data-w=diary] body{background-image:repeating-linear-gradient(180deg,transparent 0 31px,rgba(60,90,160,.09) 31px 32px)}
[data-w=diary] .card,[data-w=diary] .goal{box-shadow:0 1px 1px rgba(60,40,10,.06),0 8px 16px -10px rgba(60,40,10,.28)}
[data-w=diary] .yb{height:12px;border-radius:255px 15px 225px 15px/15px 225px 15px 255px;background:none;border:1.5px solid #2b3f8f;padding:2px}
[data-w=diary] .yb i{background:repeating-linear-gradient(-55deg,#2b3f8f 0 2px,transparent 2px 5px);border-radius:2px}
[data-w=diary] .ck.pop .s{animation:mwInk .45s ease}
@keyframes mwInk{from{stroke-dasharray:28;stroke-dashoffset:28}to{stroke-dasharray:28;stroke-dashoffset:0}}
[data-w=diary] .it.done .t{text-decoration-color:#2b3f8f;text-decoration-thickness:2px}`,
scene(W,H,h){const r=h.rng(3),f=h.f,ink='#2b3f8f';
let lines='';for(let y=40;y<H;y+=32)lines+=`M0 ${y}H${W}`;
let rays='';const sx=W-Math.min(64,W*.16),sy=Math.min(60,H*.18);for(let i=0;i<10;i++){const a=i*Math.PI/5+r()*.2,r1=19,r2=25+r()*4;rays+=`M${f(sx+r1*Math.cos(a))} ${f(sy+r1*Math.sin(a))}L${f(sx+r2*Math.cos(a))} ${f(sy+r2*Math.sin(a))}`}
let pet='';for(let i=0;i<5;i++)pet+=`<ellipse cx="0" cy="-9" rx="5" ry="9" transform="rotate(${i*72})" fill="#e3a0a0" fill-opacity=".55" stroke="#8a3d4a" stroke-opacity=".5" stroke-width=".8"/>`;
const fx=W-26,fy=H*.42;
return `<defs><pattern id="tp" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="4" height="8" fill="#fff" opacity=".35"/></pattern></defs>
<rect width="${W}" height="${H}" fill="#f3ecdd"/><path d="${lines}" stroke="#3c5aa0" stroke-opacity=".12"/><path d="M30 0V${H}" stroke="#d66e6e" stroke-opacity=".4" stroke-width="1.5"/>
<g transform="translate(${f(W*.52)} ${f(Math.min(26,H*.08))}) rotate(-4)"><path d="M0 0 L6 2 L0 5 L5 8 L0 11 L6 14 L0 17 L5 20 L0 24 H110 L116 21 L110 18 L115 15 L110 12 L116 9 L110 6 L115 3 L110 0Z" fill="#e7b39e" opacity=".6"/><rect width="116" height="24" fill="url(#tp)"/></g>
<g fill="none" stroke="#a87a4c" stroke-linecap="round"><circle cx="${f(W*.8)}" cy="${f(H*.62)}" r="28" stroke-width="5" stroke-opacity=".1"/></g>
<g fill="none" stroke="${ink}" stroke-width="1.6" stroke-linecap="round"><circle cx="${f(sx)}" cy="${f(sy)}" r="14" opacity=".75"/><path d="${rays}" opacity=".75"/><path d="M${f(sx-80)} ${f(sy-14)} l3 8 l8 1 l-6 5 l2 8 l-7-4 l-7 4 l2-8 l-6-5 l8-1z" opacity=".45"/></g>
<g transform="translate(${f(fx)} ${f(fy)})"><path d="M0 0 C -6 24 4 40 -2 64" fill="none" stroke="#5b6b3a" stroke-width="1.4"/><path d="M-2 30 C -16 26 -20 18 -18 12 C -10 14 -4 20 -2 30Z M-1 44 C 12 42 18 34 16 28 C 8 30 2 36 -1 44Z" fill="#8fa06a" fill-opacity=".6" stroke="#5b6b3a" stroke-width=".8"/>${pet}<circle r="3.5" fill="#d9a441"/></g>`},
cells:`<symbol id="yc0" viewBox="0 0 20 20"><path d="M5 5.4C8.5 4.8 12 5 15.2 5.3 15.4 8.6 15 12 15.3 15.1 12 15.5 8.5 15.2 4.8 15.3 4.6 12 5 8.6 5 5.4Z" fill="none" stroke="#2b3f8f" stroke-opacity=".35" stroke-width="1.1"/></symbol>
<symbol id="yc1" viewBox="0 0 20 20"><use href="#yc0"/><path d="M6.5 13.5 13.5 6.5" stroke="#2b3f8f" stroke-width="1.6" stroke-linecap="round"/></symbol>
<symbol id="yc2" viewBox="0 0 20 20"><use href="#yc0"/><path d="M6.5 13.5 13.5 6.5M6.5 9.5 9.5 6.5M10.5 13.5 13.5 10.5" stroke="#2b3f8f" stroke-width="1.6" stroke-linecap="round"/></symbol>
<symbol id="yc3" viewBox="0 0 20 20"><path d="M5 5.4C8.5 4.8 12 5 15.2 5.3 15.4 8.6 15 12 15.3 15.1 12 15.5 8.5 15.2 4.8 15.3 4.6 12 5 8.6 5 5.4Z" fill="#2b3f8f" fill-opacity=".12" stroke="#2b3f8f" stroke-width="1.3"/><path d="M6.8 10.2 9.4 13 15.5 4.5" fill="none" stroke="#c0504d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="ycf" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1" fill="#2b3f8f" opacity=".25"/></symbol>`
};
