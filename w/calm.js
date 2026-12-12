/* Мир «Тишина»: мягкий минимализм. */
(self.MW=self.MW||{}).calm={
font:'',
css:`[data-w=calm] .yb{height:3px;background:#e0dbd1}[data-w=calm] .yb i{background:#1d1b18}
[data-w=calm] .card,[data-w=calm] .goal{background:transparent;border-top:1px solid var(--line);border-radius:0;padding-inline:4px}`,
scene(W,H,h){const f=h.f,hz=H*.82,sx=W-Math.min(110,W*.26);
return `<defs><radialGradient id="sn" cx="${f(sx)}" cy="${f(hz)}" r="110" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ee9a6d"/><stop offset=".55" stop-color="#f3bf9c"/><stop offset="1" stop-color="#f5f2ec" stop-opacity="0"/></radialGradient><clipPath id="hz"><rect width="${W}" height="${f(hz)}"/></clipPath></defs>
<rect width="${W}" height="${H}" fill="#f5f2ec"/><g clip-path="url(#hz)"><circle cx="${f(sx)}" cy="${f(hz)}" r="110" fill="url(#sn)"/><circle cx="${f(sx)}" cy="${f(hz)}" r="44" fill="#e8875a"/></g><path d="M0 ${f(hz)+.5}H${W}" stroke="#1d1b18" stroke-opacity=".14"/>`},
cells:`<symbol id="yc0" viewBox="0 0 20 20"><circle cx="10" cy="10" r="2.2" fill="#b5aea3" opacity=".6"/></symbol>
<symbol id="yc1" viewBox="0 0 20 20"><circle cx="10" cy="10" r="3.6" fill="#1d1b18" opacity=".35"/></symbol>
<symbol id="yc2" viewBox="0 0 20 20"><circle cx="10" cy="10" r="5" fill="#1d1b18" opacity=".7"/></symbol>
<symbol id="yc3" viewBox="0 0 20 20"><circle cx="10" cy="10" r="6.4" fill="#d9774c"/></symbol>
<symbol id="ycf" viewBox="0 0 20 20"><circle cx="10" cy="10" r="1.2" fill="#b5aea3" opacity=".45"/></symbol>`
};
