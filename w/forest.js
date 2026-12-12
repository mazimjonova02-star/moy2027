/* Мир «Чаща»: лес в утреннем тумане. */
(self.MW=self.MW||{}).forest={
font:'Lora:wght@500',
css:`[data-w=forest] .yb{background:#cfd8c6}[data-w=forest] .yb i{background:linear-gradient(90deg,#7ea86a,#4f7d43)}
[data-w=forest] .ck.pop .s{animation:mwLeaf .5s cubic-bezier(.2,.8,.2,1.2)}
@keyframes mwLeaf{0%{transform:scale(.2) rotate(-40deg)}100%{transform:none}}
.fl{animation:mwFl 9s ease-in-out infinite}@keyframes mwFl{50%{transform:translate(6px,-10px);opacity:.3}}`,
scene(W,H,h){const r=h.rng(11),f=h.f;
const tr=(x,b,hh)=>{const w=hh*.42,pts=[[x,b-hh]],rp=[];for(let i=1;i<=4;i++){const y=b-hh+hh*i/4.6,o=w*i/8,n=o*.55;pts.push([x-o,y],[x-n,y-hh*.03]);rp.unshift([x+n,y-hh*.03],[x+o,y])}pts.push([x-w*.06,b],[x+w*.06,b],...rp);return 'M'+pts.map(p=>f(p[0])+' '+f(p[1])).join('L')+'Z'};
const k=Math.min(1.3,H/300),lay=[[.5,30,55,'#c6d3bf'],[.64,36,70,'#a9bfa9'],[.8,42,84,'#86a28b'],[.98,60,104,'#5e8069']];let g='';
lay.forEach(([bf,h0,h1,c],j)=>{const b=H*bf;let d='';for(let x=-10;x<W+20;x+=9+r()*14){if(j==3&&x>W*.18&&x<W*.7)continue;d+=tr(x,b,(h0+r()*(h1-h0))*k)}
g+=`<path d="${d}M-10 ${f(b-2)}Q${W*.25} ${f(b-8)} ${W*.5} ${f(b-3)}T${W+10} ${f(b-4)}V${H}H-10Z" fill="${c}"/>`;if(j<3)g+=`<rect y="${f(b-26)}" width="${W}" height="34" fill="url(#fg)"/>`});
let mo='';for(let i=0;i<14;i++)mo+=`<circle cx="${f(r()*W)}" cy="${f(H*.25+r()*H*.6)}" r="${f(.8+r()*1.2)}" fill="#fffbe6" class="fl" style="animation-delay:-${f(r()*9)}s"/>`;
const sx=W-Math.min(90,W*.22),sy=Math.min(70,H*.22);
return `<defs><linearGradient id="fs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f1de"/><stop offset=".55" stop-color="#e8ecd9"/><stop offset="1" stop-color="#d5e0cf"/></linearGradient><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f4e8" stop-opacity="0"/><stop offset=".6" stop-color="#f4f4e8" stop-opacity=".75"/><stop offset="1" stop-color="#f4f4e8" stop-opacity="0"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#fs)"/><circle cx="${f(sx)}" cy="${f(sy)}" r="58" fill="#fffaf0" opacity=".4"/><circle cx="${f(sx)}" cy="${f(sy)}" r="26" fill="#fffaf0"/>
<path d="M${f(sx-70)} ${f(sy-24)} q5 -5 10 0 q5 -5 10 0 M${f(sx-46)} ${f(sy-38)} q4 -4 8 0 q4 -4 8 0" fill="none" stroke="#46604f" stroke-width="1.2" stroke-linecap="round"/>${g}${mo}`},
cells:`<symbol id="yc0" viewBox="0 0 20 20"><path d="M6 16H14" stroke="#8a6a3b" stroke-opacity=".45" stroke-width="1.4" stroke-linecap="round"/></symbol>
<symbol id="yc1" viewBox="0 0 20 20"><path d="M6 16H14M10 16V11" stroke="#8a6a3b" stroke-width="1.4" stroke-linecap="round" stroke-opacity=".7"/><path d="M10 12c-3 0-4-2-4-4 3 0 4 2 4 4zM10 11c0-3 2-4 4-4 0 3-2 4-4 4z" fill="#7ea86a"/></symbol>
<symbol id="yc2" viewBox="0 0 20 20"><path d="M10 17V12" stroke="#6b4f2a" stroke-width="1.6"/><path d="M10 3 14.5 9.5H12.2L15.5 13.5H4.5L7.8 9.5H5.5Z" fill="#6f9a5f"/></symbol>
<symbol id="yc3" viewBox="0 0 20 20"><path d="M10 19V14" stroke="#6b4f2a" stroke-width="1.8"/><path d="M10 .8 15.4 7.4H13L17.6 12.6H13.6L18 15.5H2L6.4 12.6H2.4L7 7.4H4.6Z" fill="#3f6b37"/><circle cx="13" cy="10" r="1.2" fill="#e6b84a"/></symbol>
<symbol id="ycf" viewBox="0 0 20 20"><circle cx="10" cy="15" r="1.1" fill="#5d6f62" opacity=".3"/></symbol>`
};
