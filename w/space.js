/* Мир «Орбита»: тёмный космос. Грузится только если выбран. */
(self.MW=self.MW||{}).space={
font:'Unbounded:wght@400;500',
css:`[data-w=space] .yb{height:2px;overflow:visible;background:rgba(190,210,255,.22)}
[data-w=space] .yb i{position:relative;background:linear-gradient(90deg,#7fb8ff,#ffa9b8);overflow:visible}
[data-w=space] .yb i::after{content:"";position:absolute;right:-6px;top:-5px;width:12px;height:12px;border-radius:50%;background:#ffe9dc;box-shadow:0 0 0 5px rgba(255,215,194,.14)}
[data-w=space] .ck.pop .s{animation:mwFlash .5s cubic-bezier(.2,.8,.2,1.2)}
@keyframes mwFlash{0%{transform:scale(.2) rotate(-45deg);opacity:0}60%{transform:scale(1.25) rotate(8deg);opacity:1}100%{transform:none}}
.tw{animation:mwTw 5s ease-in-out infinite}@keyframes mwTw{50%{opacity:.12}}`,
scene(W,H,h){const r=h.rng(7),f=h.f;let st='';const n=Math.min(240,Math.round(W*H/700));
for(let i=0;i<n;i++){const big=r()>.92,rad=big?.9+r()*.7:.3+r()*.55,o=.3+r()*.7,tw=i%11==0;st+=`<circle cx="${f(r()*W)}" cy="${f(r()*H)}" r="${f(rad)}" fill="#fff" opacity="${f(o)}"${tw?` class="tw" style="animation-delay:-${f(r()*5)}s"`:''}/>`}
const wide=W>560,px=wide?W*.7:W-Math.min(70,W*.17),py=wide?H*.42:Math.min(68,H*.2),pr=Math.min(32,W*.08);
return `<defs><linearGradient id="sk" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#0f2a46"/><stop offset=".55" stop-color="#091a2d"/><stop offset="1" stop-color="#060b15"/></linearGradient><radialGradient id="pl" cx=".3" cy=".28" r=".85"><stop offset="0" stop-color="#ffe2cf"/><stop offset=".35" stop-color="#f19a92"/><stop offset=".75" stop-color="#8d3a5a"/><stop offset="1" stop-color="#2a1236"/></radialGradient><radialGradient id="nb" cx=".75" cy=".2" r=".7"><stop offset="0" stop-color="#b8a4ff" stop-opacity=".16"/><stop offset="1" stop-color="#b8a4ff" stop-opacity="0"/></radialGradient><clipPath id="pc"><circle r="${pr}"/></clipPath></defs>
<rect width="${W}" height="${H}" fill="url(#sk)"/><rect width="${W}" height="${H}" fill="url(#nb)"/>
<ellipse cx="${W*.5}" cy="${H*.38}" rx="${W*.75}" ry="${H*.1}" transform="rotate(-20 ${W*.5} ${H*.38})" fill="#cfe0ff" opacity=".04"/><ellipse cx="${W*.56}" cy="${H*.35}" rx="${W*.5}" ry="${H*.04}" transform="rotate(-20 ${W*.56} ${H*.35})" fill="#cfe0ff" opacity=".05"/>${st}
<g transform="translate(${f(px)} ${f(py)})"><g transform="rotate(-18)"><ellipse rx="${f(pr*1.85)}" ry="${f(pr*.33)}" fill="none" stroke="#f6cdb8" stroke-opacity=".3" stroke-width="2"/></g><circle r="${pr}" fill="url(#pl)"/><g clip-path="url(#pc)"><circle cx="${f(pr*.4)}" cy="${f(pr*.3)}" r="${pr}" fill="#060b15" opacity=".45"/><path d="M-${pr+6} -6 Q0 2 ${pr+6} -12" stroke="#ffe2cf" stroke-opacity=".18" stroke-width="3" fill="none"/></g><g transform="rotate(-18)"><path d="M-${f(pr*1.85)} 0 A${f(pr*1.85)} ${f(pr*.33)} 0 0 0 ${f(pr*1.85)} 0" fill="none" stroke="#f6cdb8" stroke-opacity=".75" stroke-width="2"/></g><circle cx="${f(-pr*1.7)}" cy="${f(-pr*.9)}" r="3.2" fill="#cfd6f0"/></g>`},
cells:`<symbol id="yc0" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1.6" fill="#8a96bf" opacity=".55"/></symbol>
<symbol id="yc1" viewBox="0 0 20 20"><path d="M10 4.5C10.6 9 11 9.4 15.5 10 11 10.6 10.6 11 10 15.5 9.4 11 9 10.6 4.5 10 9 9.4 9.4 9 10 4.5Z" fill="#ffd7c2" opacity=".55"/></symbol>
<symbol id="yc2" viewBox="0 0 20 20"><path d="M10 2.5C10.8 8.6 11.4 9.2 17.5 10 11.4 10.8 10.8 11.4 10 17.5 9.2 11.4 8.6 10.8 2.5 10 8.6 9.2 9.2 8.6 10 2.5Z" fill="#ffd7c2" opacity=".85"/></symbol>
<symbol id="yc3" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="#ffd7c2" opacity=".16"/><path d="M10 .8C11 8.4 11.6 9 19.2 10 11.6 11 11 11.6 10 19.2 9 11.6 8.4 11 .8 10 8.4 9 9 8.4 10 .8Z" fill="#fff1e8"/></symbol>
<symbol id="ycf" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1.1" fill="#8a96bf" opacity=".3"/></symbol>`
};
