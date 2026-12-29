/* Мир «Маленький принц»: ночное небо, крошечная планета, карточки-плиты с толщиной и золотой гранью, кнопки-клавиши.
   Живую 3D-сцену рисует m/live.js; scene() ниже — рисованный запас, пока она грузится или выключена.
   Рисунок свой, только SVG-код. Персонажи нарисованы заново, не по кадрам фильма и не по иллюстрациям книги. */
(self.MW=self.MW||{}).prince={
font:'Marck+Script&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500',
css:`[data-w=prince]{--emp:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-20 -20 40 40'%3E%3Cpath d='M0-18 5.3-7.3 17.1-5.6 8.6 2.7 10.6 14.5 0 9 -10.6 14.5-8.6 2.7-17.1-5.6-5.3-7.3Z'/%3E%3C/svg%3E")}
[data-w=prince]{--soft:#223463;--softink:#f8ecd0;--ib:#f8ecd0;--mb:#c9c3d6;--inbg:#fffaf0;--shbg:#f7ecd3;--fn:"Marck Script",cursive;--fns:1.12}
[data-w=prince] body{background:#152241 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='300'%3E%3Cg fill='%23f6c453'%3E%3Ccircle cx='20' cy='30' r='1'/%3E%3Ccircle cx='140' cy='70' r='.8' opacity='.6'/%3E%3Ccircle cx='230' cy='20' r='1.2' opacity='.8'/%3E%3Ccircle cx='90' cy='160' r='.9' opacity='.5'/%3E%3Ccircle cx='200' cy='210' r='1' opacity='.7'/%3E%3Ccircle cx='40' cy='250' r='.8' opacity='.6'/%3E%3Cpath d='M170 130l1.6 3.6 3.9.3-3 2.5.9 3.8-3.4-2-3.4 2 .9-3.8-3-2.5 3.9-.3z' opacity='.55'/%3E%3Cpath d='M60 95l1 2.3 2.5.2-1.9 1.6.6 2.4-2.2-1.3-2.2 1.3.6-2.4-1.9-1.6 2.5-.2z' opacity='.4'/%3E%3C/g%3E%3C/svg%3E")}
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
/* ===== 3D: плиты, клавиши, желоба. Свет один на всё: сверху слева, как на планете ===== */
[data-w=prince]{--edge:#b78a45;--edge2:#7d5a2a;--key:#a56f18;--slab:0 1px 0 #e9cf98,0 7px 0 var(--edge),0 9px 0 var(--edge2),0 30px 34px -16px #000c}
[data-w=prince] .hero{padding-top:200px}[data-w=prince] body[data-v=today] .hero{padding-top:clamp(236px,37svh,330px)}
[data-w=prince] body[data-v=board] .hero{padding-top:120px}[data-w=prince] body[data-v=board] .hero:has(.bdt){padding-top:16px}
@media(min-width:960px){[data-w=prince] .hero,[data-w=prince] body[data-v=board] .hero{padding-top:96px}[data-w=prince] body[data-v=today] .hero{padding-top:150px;padding-bottom:56px}[data-w=prince] .hero .wrap>:is(h1,.sub,.motto),[data-w=prince] .heroin>div:first-child{max-width:460px}@media(max-width:1500px){[data-w=prince] .hero .wrap>.sub,[data-w=prince] .hero .sub{max-width:360px}}@media(max-width:1100px){[data-w=prince] .hero .wrap>.sub,[data-w=prince] .hero .sub{max-width:280px}}@media(min-width:1400px){[data-w=prince] body[data-v=today] .heroin>:last-child{transform:translateY(-190px)}}}
[data-w=prince] body.l3:not([data-v=board]) #app{padding-bottom:min(42svh,380px)}
[data-w=prince] .hero :is(.sub,.motto){text-shadow:0 1px 0 #0b1430,0 2px 12px #0b1430cc}
[data-w=prince] .hero h1{text-shadow:0 1px 0 #cda762,0 2px 0 #a07a3c,0 3px 0 #6d4f24,0 8px 18px #000a}
[data-w=prince] :is(.card,.goal,.qt,.tree,.mo){box-shadow:inset 0 1px 0 #fff,inset 0 0 0 5px #f7ecd3,inset 0 0 0 6.5px #d8ae5c,inset 0 0 0 8px #f7ecd3,inset 0 0 0 8.8px #e7c98c,var(--slab)}
[data-w=prince] .qt{clip-path:none;transform:none}
[data-w=prince] :is(.rcard,.mbx,.lask,.sts .st,.sec .bd){box-shadow:inset 0 1px 0 #fff,inset 0 0 0 1px #e7c98c,var(--slab)}
[data-w=prince] .mst.e .mbx{box-shadow:none}
[data-w=prince] .bed{box-shadow:0 6px 0 var(--edge),0 8px 0 var(--edge2),0 26px 30px -14px #000c}
[data-w=prince] :is(.grid,.tday,.tcol,.mine){gap:26px}[data-w=prince] .sts{gap:20px 14px}[data-w=prince] :is(.months,.beds){gap:22px 14px}
[data-w=prince] :is(.grid.tgrid,.grid.mas)>*{margin-bottom:26px}
[data-w=prince] .note{background:linear-gradient(#2f4079,#1f2b57);color:#f8ecd0;box-shadow:inset 0 1px 0 #ffffff4d,inset 0 0 0 1px #f6c45355,0 6px 0 #131b3b,0 24px 30px -14px #000c}
[data-w=prince] .kpi{background:linear-gradient(#4b5a96,#2a376b);-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:inset 0 1px 0 #ffffff66,inset 0 -1px 0 #0004,0 5px 0 #141d42,0 18px 22px -12px #000b}
/* клавиши */
[data-w=prince] .btn{background:linear-gradient(#ffd982,#efa93a 62%,#e39a2b);color:#2a1d05;border-radius:14px;box-shadow:inset 0 1.5px 0 #fff3cf,inset 0 -2px 3px #b06f1055,0 5px 0 var(--key),0 6px 0 #6b450c,0 15px 16px -7px #0009}
[data-w=prince] .btn:is(.ghost,.wh){background:linear-gradient(#fffaf0,#f1e0bd);color:#2b2b45;box-shadow:inset 0 1.5px 0 #fff,inset 0 0 0 1px #e2cfa6,0 5px 0 #c3a264,0 6px 0 #846636,0 15px 16px -8px #0008}
[data-w=prince] .btn.danger{background:linear-gradient(#d9502f,#b32f13);color:#fff;box-shadow:inset 0 1.5px 0 #ffd0c2,0 5px 0 #7a1f0d,0 15px 16px -8px #0009}
[data-w=prince] :is(.day,.hero .chip,.vbt .chip){background:linear-gradient(#5a6aa8,#303d74);color:#f8ecd0;-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:inset 0 1px 0 #ffffff5c,inset 0 -1px 2px #0003,0 4px 0 #141d42,0 10px 12px -6px #0009}
[data-w=prince] .days{padding-bottom:12px}[data-w=prince] .chips{padding-bottom:10px}
[data-w=prince] :is(.chips.light .chip,.seg button,.sugg button,.ideas button,.mini.nxd){background:linear-gradient(#fffaf0,#f0dfbb);color:#2b2b45;box-shadow:inset 0 1px 0 #fff,inset 0 0 0 1px #e2cfa6,0 4px 0 #bf9d5f,0 11px 12px -7px #0007}
[data-w=prince] :is(.day.on,.hero .chip.on,.chips.light .chip.on,.seg button.on){background:linear-gradient(#f0af3f,#ffd77f);color:#2a1d05;box-shadow:inset 0 2px 4px #9a640e99,inset 0 -1px 0 #fff6,0 1px 0 var(--key);translate:0 3px}
[data-w=prince] :is(.btn,.chip,.day,.seg button,.sugg button,.ideas button,.mini.nxd):active{translate:0 4px;box-shadow:inset 0 2px 4px #0005,0 1px 0 var(--key)}
[data-w=prince] :is(.sts .st,.mo):active{translate:0 5px}
/* поля вдавлены, шкалы как желоба с жидким золотом */
[data-w=prince] :is(input:not([type=range],[type=color],[type=checkbox],.fx),select,textarea,.datef){border-color:#d9c08c;box-shadow:inset 0 3px 6px #6b4a1a3d,0 1px 0 #fff}
[data-w=prince] :is(.pbar,.track,.lbar,.mgl i){height:14px;border-radius:99px;box-shadow:inset 0 3px 5px #4a320f66,0 1px 0 #ffffffb3}
[data-w=prince] .yb{height:14px;box-shadow:inset 0 3px 6px #000a,0 1px 0 #ffffff40}[data-w=prince] .sts .sx i{height:9px;box-shadow:inset 0 2px 3px #4a320f66}
[data-w=prince] :is(.pbar i,.track i,.lbar i,.yb i,.mgl u,.sts .sx u){border-radius:99px;box-shadow:inset 0 3px 2px -1px #ffffffa6,inset 0 -4px 4px -1px #00000047}
/* столбики стали брусками: крышка и боковая грань */
[data-w=prince] :is(.sbars,.cols){padding-right:8px}
[data-w=prince] :is(.sb i,.cols i){position:relative;border-radius:0;margin-top:7px;background:linear-gradient(90deg,#ffd57c,#e9a336)}[data-w=prince] :is(.sb.cur i,.cols div.cur i){background:linear-gradient(90deg,#f58aa2,#cf3f63);--top:#ffc1cf;--side:#8e2343}
[data-w=prince] :is(.sb i,.cols i)::before{content:"";position:absolute;left:0;right:0;top:-6px;height:6px;background:var(--top,#ffecbb);transform:skewX(-45deg);transform-origin:0 100%}
[data-w=prince] :is(.sb i,.cols i)::after{content:"";position:absolute;top:0;bottom:0;right:-6px;width:6px;background:var(--side,#a8701a);transform:skewY(-45deg);transform-origin:0 0}
[data-w=prince] .sb i[style="height:0%"]{display:none}
[data-w=prince] :is(.lring svg,.whl){filter:drop-shadow(0 3px 0 #9a6a1c) drop-shadow(0 2px 0 #5f400f) drop-shadow(0 9px 8px #0007)}
[data-w=prince] .lch{filter:drop-shadow(2px 3px 0 #8a5f1f66) drop-shadow(0 5px 4px #0003)}
[data-w=prince] :is(.heat i,.lheat i):not(.fut,.lhf){box-shadow:inset 0 1px 0 #ffffff8c,inset 0 -1.5px 0 #0000002e}
[data-w=prince] .lc{box-shadow:inset 0 1px 0 #fff9,0 3px 0 #c9ab70}[data-w=prince] .lc:active{translate:0 3px;box-shadow:inset 0 2px 3px #0003}
[data-w=prince] .hd{gap:7px}[data-w=prince] .hd span{background:linear-gradient(#fffdf6,#ecd9b2);box-shadow:inset 0 1.5px 0 #fff,inset 0 0 0 1px #dcc592,0 4px 0 #bb9857,0 8px 8px -3px #0005}
[data-w=prince] .hd.on span{background:radial-gradient(circle at 34% 26%,#fff3c4,#f2b238 46%,#c98016);color:#3a2606;box-shadow:inset 0 -2px 4px #8d570a80,0 4px 0 #94610f,0 8px 8px -3px #0006}[data-w=prince] .hd:active span{translate:0 3px}
[data-w=prince] .ck.on svg{filter:drop-shadow(0 2px 0 #a06a14) drop-shadow(0 4px 3px #0005)}[data-w=prince] .ck .o{fill:#fffaf0;stroke:#a88b52}[data-w=prince] .ck:not(.on) svg{filter:drop-shadow(0 2px 0 #cdb37c)}
[data-w=prince] .phx:not(.has){box-shadow:inset 0 5px 12px #3a260b40,inset 0 0 0 1.5px color-mix(in srgb,var(--pc) 45%,transparent),0 1px 0 #fff}
[data-w=prince] .phx.has{box-shadow:0 0 0 3px #fffaf0,0 5px 0 3px #c3a264,0 18px 20px -8px #0009}
[data-w=prince] .pin{box-shadow:inset 0 2px 1px #fff9,0 4px 0 #a5752a,0 9px 10px -3px #000a}
#app .pol{box-shadow:0 1px 0 #fff,0 5px 0 #d6c6a3,0 6px 0 #9b8a66,0 28px 30px -14px #000c}
/* боковая панель открывается как створка, листы встают из глубины */
.sdart{border-radius:14px;margin-top:8px;box-shadow:0 5px 0 #b78a45,0 16px 18px -8px #0008}
.side nav a{min-height:50px}.side nav a .ui{width:34px;height:34px;filter:drop-shadow(0 3px 2px #0004)}.side nav a:is(.n2,[data-v=year]) .ui{width:30px;height:30px}
[data-w=prince] .side nav a[aria-current=page]{background:linear-gradient(#ffe19a,#f0af3f);color:#2a1d05;box-shadow:inset 0 1px 0 #fff6d8,0 4px 0 #a56f18,0 12px 14px -6px #0007}
.hfl{object-fit:contain}.lask>img{flex:none}
@media(max-width:959px){.side{transform:perspective(1100px) translateX(-104%) rotateY(62deg);transform-origin:0 50%;transition:transform .5s cubic-bezier(.2,.8,.2,1),visibility 0s .5s}.side.open{transform:none;transition:transform .5s cubic-bezier(.2,.8,.2,1)}}
@media(prefers-reduced-motion:no-preference){
[data-w=prince] :is(.btn,.chip,.day,.seg button,.sts .st,.mo,.lc,.hd span){transition:translate .12s ease-out}
@keyframes d3In{from{opacity:0;transform:perspective(900px) translate3d(0,70px,-420px) rotateX(34deg)}60%{opacity:1}}
@keyframes d3Rise{from{transform:perspective(900px) translate3d(0,26px,-130px) rotateX(26deg)}to{transform:perspective(900px) translate3d(0,0,0) rotateX(0)}}
@keyframes d3Gone{from{transform:perspective(900px) rotateX(0)}to{transform:perspective(900px) translate3d(0,0,-120px) rotateX(-24deg);opacity:.5}}
@keyframes d3Sheet{from{opacity:0;transform:perspective(1000px) translate3d(0,40%,-200px) rotateX(-38deg)}}
@keyframes d3H{from{opacity:0;translate:0 18px}}
.sheet:not([hidden]) form{transform-origin:50% 100%;animation:d3Sheet .5s cubic-bezier(.2,.85,.25,1)}
.vin .hero .wrap>*{animation:d3H .6s .25s ease-out backwards}
@supports(animation-timeline:view()){[data-w=prince] #app :is(.card,.goal,.qt,.rcard,.mbx,.bed,.mo,.sts .st,.note,.sec .bd){animation:d3Rise linear backwards,d3Gone linear forwards;animation-timeline:view(),view();animation-range:entry 0% entry min(100%,260px),exit 0% exit 100%}}
[data-w=prince] #app.vin :is(.card,.goal,.qt,.rcard,.mbx,.bed,.mo,.sts .st,.note,.sec .bd){animation:d3In .8s cubic-bezier(.16,.84,.3,1) backwards;animation-timeline:auto;animation-range:normal;animation-delay:calc(.12s + var(--n3,0)*70ms)}
#app.vin :is(.wrap,.grid)>:nth-child(2){--n3:1}#app.vin :is(.wrap,.grid)>:nth-child(3){--n3:2}#app.vin :is(.wrap,.grid)>:nth-child(n+4){--n3:3}
}
[data-w=prince] :is(.kpi b,.day b,.stk b,.ring b,.sts .sx b,.pct,.wsum .hsb b,.wv){font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-variant-numeric:lining-nums}[data-w=prince] .kpi b{font-size:34px}[data-w=prince] .day b{font-size:21px}[data-w=prince] .ring b{font-size:27px}
[data-w=prince] .ring svg{filter:drop-shadow(-3px 0 0 #9a6a1c) drop-shadow(-2px 0 0 #5f400f) drop-shadow(-9px 0 8px #0007)}
[data-w=prince] :is(.ltool,.acts,.vbt,.gtool,.nb){gap:14px!important}
[data-w=prince] .note .mini{color:#d6d0e6}[data-w=prince] #synw .note{margin-bottom:0}[data-w=prince] .phhero{margin:26px 0!important}[data-w=prince] .hero .phhero{margin:0!important}
[data-w=prince] .qc{box-shadow:inset 0 1px 0 #fff,inset 0 0 0 1px #e7c98c,var(--slab)}[data-w=prince] .qs{gap:24px 14px}
[data-w=prince] .acb{background:linear-gradient(#ffd982,#efa93a);color:#2a1d05;box-shadow:inset 0 1.5px 0 #fff3cf,0 4px 0 var(--key),0 12px 14px -7px #0008;margin-bottom:8px}
[data-w=prince] .hd.on span{box-shadow:inset 0 4px 3px -1px #ffffff8c,inset 0 -5px 5px -2px #0000004d,0 4px 0 #6b4a1acc,0 8px 8px -3px #0006}
[data-w=prince] .rbody>.hint{color:#d6d0e6}`,
scene(W,H,h){const ART={prince:'<ellipse cx="6" cy="1" rx="26" ry="4.5" fill="#141a33" opacity=".4"/><image href="assets/worlds/prince/characters/prince.webp" x="-21" y="-103" width="77" height="105"/>',fox:'<ellipse cy="1" rx="22" ry="4" fill="#141a33" opacity=".4"/><image href="assets/worlds/prince/characters/fox.webp" x="-24" y="-62" width="48" height="64"/>',rose:'<ellipse cy="0" rx="19" ry="4" fill="#141a33" opacity=".4"/><image href="assets/worlds/prince/decorations/rose-dome.webp" x="-20" y="-56" width="40" height="60"/>'};const r=h.rng(27),f=h.f,wide=W>560,tall=!wide&&!!h.rit,anim=!h.rm;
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
<linearGradient id="pgC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7c88a"/><stop offset=".45" stop-color="#9b7f95"/><stop offset="1" stop-color="#2a3767"/></linearGradient>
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
