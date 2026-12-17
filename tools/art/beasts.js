const f=n=>Math.round(n*10)/10;
/* Звери и существа (плоские формы; в акварель переводит wcify). Опора в 0,0. */
const B={};
/* Белый Кролик: стоит, в жилете, держит карманные часы */
B.rabbit=()=>`<path d="M-6-62C-12-80-12-98-6-104-1-98-1-80-2-64Z" fill="#f4f1ee"/><path d="M-6-66C-9-80-9-94-6-99-4-94-4-80-4-66Z" fill="#f2b8c2"/>
<path d="M4-62C8-82 16-94 22-96 22-88 14-76 8-62Z" fill="#e6e2e0"/><path d="M6-64C10-78 15-87 19-90 18-84 12-74 8-63Z" fill="#f2b8c2"/>
<path d="M-4-30L-5-4M5-30L6-4" stroke="#f4f1ee" stroke-width="6" stroke-linecap="round"/><ellipse cx="-8" cy="-2" rx="6" ry="2.6" fill="#ebe7e4"/><ellipse cx="8" cy="-2" rx="6" ry="2.6" fill="#ebe7e4"/>
<path d="M-12-30C-14-44-12-56-8-60H8C12-56 14-44 12-30Q0-24-12-30Z" fill="#f4f1ee"/>
<path d="M-11-34C-12-44-10-54-6-58H6C10-54 12-44 11-34L0-28Z" fill="#c8434c"/><path d="M3-58H6C10-54 12-44 11-34L4-30C6-40 6-50 3-58Z" fill="#a0303a"/><path d="M0-58V-30" stroke="#f4f1ee" stroke-width="2.4"/><circle cy="-48" r="1" fill="#e8c060"/><circle cy="-40" r="1" fill="#e8c060"/>
<path d="M-3-58q3 4 6 0" stroke="#5a7ab8" stroke-width="2.4" fill="none"/>
<ellipse cy="-66" rx="11" ry="10" fill="#f4f1ee"/><path d="M5-74A10 10 0 0 1 5-57 12 12 0 0 0 5-74Z" fill="#c8c0c0" opacity=".45"/>
<g class="kBl"><circle cx="-4.4" cy="-68" r="1.8" fill="#d8485a"/><circle cx="4.4" cy="-68" r="1.8" fill="#d8485a"/></g><path d="M-1.6-63.4h3.2L0-61.6Z" fill="#e88a9a"/><path d="M0-61.6v1.6M-6-62l-6-1M-6-61l-6 1.4M6-62l6-1M6-61l6 1.4" stroke="#b0a8a8" stroke-width=".6"/>
<path d="M-11-52C-18-48-18-40-10-38" stroke="#f4f1ee" stroke-width="4.6" fill="none" stroke-linecap="round"/><path d="M11-52C17-44 14-40 8-39" stroke="#f4f1ee" stroke-width="4.6" fill="none" stroke-linecap="round"/>
<path d="M-8-38Q-2-30 4-38" stroke="#d8a840" stroke-width=".8" fill="none"/><circle cx="-8" cy="-38" r="5.4" fill="#e8bc4a"/><circle cx="-8" cy="-38" r="4" fill="#fbf4dc"/><path d="M-8-38v-3M-8-38l2.4 1" stroke="#5a4030" stroke-width=".8"/><rect x="-9" y="-45" width="2" height="2" fill="#e8bc4a"/>`;
/* Чеширский кот: лежит на ветке, полосатый, огромная улыбка; класс для растворения */
B.cat=(cl='')=>`<g class="${cl}"><path d="M-30 4C-34-8-24-16-10-16H14C26-16 30-8 28 4Q0 10-30 4Z" fill="#9a6ab8"/>
<path d="M-22-14q2 8 0 16M-12-16q2 9 0 18M-2-16q2 9 0 18M8-16q2 9 0 18M18-15q2 8 0 16" stroke="#e898c8" stroke-width="3.2" fill="none"/><path d="M10-16H14C26-16 30-8 28 4Q20 6 12 6C16-2 16-10 10-16Z" fill="#000" opacity=".12"/>
<path d="M-30 0C-44 2-50 14-44 22-40 28-32 26-34 20-38 22-42 18-40 12-38 6-34 4-30 4Z" fill="#9a6ab8"/><path d="M-41 14l5 1M-42 20l5-1" stroke="#e898c8" stroke-width="2.6"/>
<path d="M14-14C10-30 14-40 22-44 18-52 20-60 24-62L32-50C40-52 48-50 52-46L56-60C62-56 64-48 62-40 66-34 64-24 58-18 50-12 34-10 24-12Z" fill="#9a6ab8"/>
<path d="M24-58L30-50 26-50Z M54-56 53-46 50-48Z" fill="#f2a8d0"/><path d="M24-36l-8-2M24-32l-8 1M58-36l8-2M58-32l8 1" stroke="#e8d8f0" stroke-width=".7"/>
<path d="M30-46q4-2 6 2M46-48q4-2 6 2" stroke="#e898c8" stroke-width="2.4" fill="none"/>
<g class="kBl"><ellipse cx="34" cy="-38" rx="4" ry="3.4" fill="#e8e070"/><ellipse cx="50" cy="-38" rx="4" ry="3.4" fill="#e8e070"/><ellipse cx="34" cy="-38" rx="1" ry="3" fill="#2a1a30"/><ellipse cx="50" cy="-38" rx="1" ry="3" fill="#2a1a30"/></g>
<path d="M24-28Q42-14 62-28Q42-20 24-28Z" fill="#fff" stroke="#3a1a40" stroke-width="1.2"/><path d="M28-26v3M33-24v4M38-23v4M43-22v4M48-23v4M53-24v4M58-26v3" stroke="#3a1a40" stroke-width=".7"/><path d="M40-31h4l-2 2Z" fill="#f2a8d0"/></g>`;
/* малиновка */
B.robin=()=>`<path d="M-10-6C-12-14-6-20 2-20 8-20 12-16 12-10 12-2 4 2-4 0L-14 2Z" fill="#8a6a4a"/><path d="M2-18C8-16 10-10 8-4 4 0-2 0-4-4-2-10-2-16 2-18Z" fill="#e46a3a"/><circle cx="5" cy="-15" r="1.3" fill="#1a1010"/><path d="M11-14l5 1.4-5 1.4Z" fill="#3a2a1a"/><path d="M-12 0l-6 2 4-5Z" fill="#6a4a30"/><path d="M-2 0v4M2 0v4" stroke="#5a3a20" stroke-width=".8"/><path d="M-8-10q6-4 10 2" stroke="#6a4a30" stroke-width="1.4" fill="none"/>`;
/* Тото */
B.toto=()=>`<path d="M-14-10C-16-16-10-20-2-20H8C12-24 18-24 20-20 24-18 24-12 20-10L18-2H14L12-6H-6L-8-2H-12Z" fill="#2a2528"/><path d="M14-24l-2-6 6 4ZM20-23l3-6 2 6Z" fill="#2a2528"/><circle cx="17" cy="-17" r="1.2" fill="#fff"/><circle cx="23" cy="-15" r="1.4" fill="#5a3a3a"/><path d="M-14-12C-20-16-20-22-16-24" stroke="#2a2528" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M-4-20q4-2 8 0" stroke="#5a5058" stroke-width="1.2" fill="none"/>`;
/* Железный Дровосек */
B.tin=()=>{const M='#b8c2cc',D='#8a96a4',L='#e2e8ee';return `<path d="M-5-30V-4M5-30V-4" stroke="${M}" stroke-width="6"/><path d="M-9-6h8v6h-10ZM1-6h8l2 6H1Z" fill="${D}"/>
<rect x="-11" y="-62" width="22" height="34" rx="5" fill="${M}"/><path d="M3-62h3a5 5 0 0 1 5 5v24a5 5 0 0 1-5 5H3Z" fill="${D}"/><path d="M-7-58v26" stroke="${L}" stroke-width="2.4" stroke-linecap="round"/><path d="M-11-44h22" stroke="${D}" stroke-width="1"/><path d="M-3-54l3 5 3-5-3-3Z" fill="#d84a5a"/>
<circle cx="-12" cy="-58" r="3" fill="${D}"/><circle cx="12" cy="-58" r="3" fill="${D}"/><path d="M-13-56L-17-38-15-30M13-56L18-42 14-36" stroke="${M}" stroke-width="4.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M14-36L22-74" stroke="#8a5a32" stroke-width="2.2"/><path d="M18-74C24-82 30-78 30-70 26-70 22-70 21-68Z" fill="${D}"/>
<rect x="-9" y="-82" width="18" height="18" rx="4" fill="${M}"/><path d="M3-82h2a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H3Z" fill="${D}"/><path d="M-6-82L0-96 6-82Z" fill="${D}"/><path d="M-1-96h2v-4h-2Z" fill="${D}"/>
<g class="kBl"><circle cx="-3.6" cy="-74" r="1.5" fill="#2a3040"/><circle cx="3.6" cy="-74" r="1.5" fill="#2a3040"/></g><path d="M-2-68.6q2 1.4 4 0" stroke="#2a3040" stroke-width="1" fill="none"/><path d="M-5-79v8" stroke="${L}" stroke-width="1.6" stroke-linecap="round"/>`};
/* Трусливый Лев: сидит, грива, кисточка хвоста, смущённо */
B.lion=()=>`<path d="M14-6C24-4 30-12 28-20" stroke="#d8a24a" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="28" cy="-22" r="4" fill="#9a5a24"/>
<path d="M-16-2C-18-20-12-36 0-38 12-36 18-20 16-2Z" fill="#e4b25a"/><path d="M4-38C12-34 18-20 16-2H6C8-16 8-28 4-38Z" fill="#c8923e"/><ellipse cx="-8" cy="-2" rx="7" ry="3.4" fill="#e4b25a"/><ellipse cx="8" cy="-2" rx="7" ry="3.4" fill="#d8a24a"/>
<path d="M-6-30v24M6-30v24" stroke="#c8923e" stroke-width="1"/>
<g transform="translate(0 -50)">${[...Array(14)].map((_,i)=>{const a=i/14*Math.PI*2;return `<circle cx="${f(Math.cos(a)*15)}" cy="${f(Math.sin(a)*15)}" r="8" fill="${i%2?'#9a5a24':'#b0682a'}"/>`}).join('')}
<circle r="13" fill="#e8bc66"/><path d="M5-12A13 13 0 0 1 5 12 15 15 0 0 0 5-12Z" fill="#c8923e" opacity=".5"/><circle cx="-11" cy="-12" r="4" fill="#e4b25a"/><circle cx="11" cy="-12" r="4" fill="#e4b25a"/>
<g class="kBl"><path d="M-7-3q2.4-2 4.8 0M2.4-3q2.4-2 4.8 0" stroke="#3a2418" stroke-width="1.6" fill="none" stroke-linecap="round"/></g><path d="M-3 2h6l-3 3Z" fill="#6a3a2a"/><path d="M0 5v2.4M-4 8q4 2.4 8 0" stroke="#6a3a2a" stroke-width="1" fill="none"/><ellipse cx="-8" cy="4" rx="3" ry="2" fill="#f0907a" opacity=".5"/><ellipse cx="8" cy="4" rx="3" ry="2" fill="#f0907a" opacity=".5"/>
<path d="M-6-8l-2-3M6-8l2-3" stroke="#3a2418" stroke-width=".8"/></g>
<path d="M-14-22C-20-20-16-12-8-14" stroke="#e4b25a" stroke-width="5" fill="none" stroke-linecap="round"/>`;
/* крокодил в лагуне: глаза, морда, гребни, тиканье часов */
B.croc=()=>`<path d="M-40 0C-36-6-30-6-26 0M-20 0C-16-6-10-6-6 0" fill="#4a7a52"/><path d="M-6 0C-4-10 4-12 10-10 14-14 20-14 22-10 34-10 46-8 52-4L54 0Z" fill="#4e8a5a"/><path d="M10-10C14-14 20-14 22-10Z" fill="#3e6e48"/>
<circle cx="14" cy="-11" r="3" fill="#f2e6a0"/><circle cx="20" cy="-11" r="3" fill="#f2e6a0"/><g class="kBl"><ellipse cx="14.6" cy="-11" rx=".9" ry="2.2" fill="#1a2a1a"/><ellipse cx="20.6" cy="-11" rx=".9" ry="2.2" fill="#1a2a1a"/></g>
<path d="M26-5l3 3 3-3 3 3 3-3 3 3 3-3 3 3" stroke="#f4f4ea" stroke-width="1.2" fill="none"/><circle cx="48" cy="-6" r="1" fill="#2a4a2a"/>
<path d="M-50 2H60" stroke="#cfe0ff" stroke-width="1.2" opacity=".5"/>`;
/* фея-огонёк */
B.fairy=()=>`<circle r="22" fill="url(#kFy)"/><path d="M-1-2C-10-16-20-12-16-4-12 2-4 0-1-2ZM1-2C10-16 20-12 16-4 12 2 4 0 1-2Z" fill="#e8f4ff" opacity=".75"/><path d="M0-6C3-6 3 0 2 6L0 12-2 6C-3 0-3-6 0-6Z" fill="#c8f0b0"/><circle cy="-9" r="3.2" fill="#fbe6c8"/><path d="M-3-10C-3-14 3-14 3-10 2-12-2-12-3-10Z" fill="#f2d070"/>`;
B.fairyDefs=`<radialGradient id="kFy"><stop offset="0" stop-color="#fffbe0"/><stop offset=".35" stop-color="#f2cc6b" stop-opacity=".6"/><stop offset="1" stop-color="#f2cc6b" stop-opacity="0"/></radialGradient>`;
/* дракончик у очага: свернулся, дымок из ноздри */
B.dragon=()=>`<path d="M-26-4C-34-4-38-12-32-16-28-18-24-14-26-10" stroke="#5f9a5a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-30-17l-4-4 6 1Z" fill="#e0a040"/>
<path d="M-24 0C-28-16-12-26 4-24 16-22 22-14 20 0Z" fill="#6aaa5e"/><path d="M6-24C16-22 22-14 20 0H10C14-10 12-18 6-24Z" fill="#4e8a48"/><path d="M-12-6C-8-12 4-12 10-6" stroke="#e8d890" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M-14-22l2-6 3 5 2-7 3 6 3-6 2 6" fill="#e0a040"/>
<path d="M-6-22C-12-34-2-40 4-30Z" fill="#8ac07a"/><path d="M-6-22C-14-32-14-40-8-40-6-34-2-28-6-22Z" fill="#a8d498" opacity=".8"/>
<path d="M12-16C12-28 20-34 28-32 36-30 38-22 32-18 26-14 18-12 12-16Z" fill="#6aaa5e"/><path d="M22-33l-2-6 5 4ZM28-33l2-6 2 6Z" fill="#e0a040"/>
<g class="kBl"><ellipse cx="26" cy="-25" rx="2.2" ry="2.6" fill="#2a3020"/><circle cx="26.6" cy="-26" r=".8" fill="#fff"/></g><circle cx="35" cy="-21" r=".9" fill="#2a4020"/><path d="M28-18q3 1 6-1" stroke="#2a4020" stroke-width=".9" fill="none"/>
<path d="M-18 0v-3M-10 0v-3M8 0v-3M14 0v-3" stroke="#3e6e38" stroke-width="2.4" stroke-linecap="round"/>`;
/* ёжик с шарфом и корзинкой (Чаща) */
B.hedge=()=>`<path d="M-18 0C-22-14-14-26 0-26 12-26 20-18 20-8L22 0Z" fill="#7a5a44"/>${[...Array(9)].map((_,i)=>`<path d="M${-16+i*4}-${f(14+Math.sin(i/8*3.1)*10)}l${-4} -7 6 4Z" fill="#5a4030"/>`).join('')}
<path d="M10-22C20-22 28-14 30-8L34-6 30-2H12Z" fill="#e8c8a4"/><circle cx="34" cy="-6" r="2" fill="#3a2a2a"/><g class="kBl"><circle cx="22" cy="-14" r="1.6" fill="#2a1a1a"/></g><circle cx="20" cy="-9" r="2.2" fill="#ef8f8f" opacity=".45"/>
<path d="M8-20C12-14 16-12 22-12" stroke="#c8443a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M10-15l-4 10 4 0 2-8" fill="#c8443a"/><path d="M8-12h4M7-8h4" stroke="#f2d8a0" stroke-width=".9"/>
<path d="M-6 0v-4M10 0v-4" stroke="#5a4030" stroke-width="3" stroke-linecap="round"/>
<path d="M-2-6h14l-2 7H0Z" fill="#c8954e"/><path d="M0-6Q5-16 10-6" stroke="#9a6a34" stroke-width="1.4" fill="none"/><circle cx="3" cy="-7" r="2.2" fill="#d8443a"/><circle cx="7" cy="-7.4" r="2" fill="#e8a83a"/>`;
/* грибной житель с удочкой */
B.shroom=()=>`<path d="M8-22L30-44" stroke="#8a6a42" stroke-width="1.4"/><path d="M30-44Q40-30 36-4" stroke="#e8e0c8" stroke-width=".6" fill="none" opacity=".7"/>
<path d="M-8 0C-10-10-8-20 0-20 8-20 10-10 8 0Z" fill="#f0e2c4"/><path d="M3-20C8-18 10-10 8 0H3C5-8 5-14 3-20Z" fill="#d8c6a2"/>
<path d="M-18-18C-18-30-8-36 0-36 10-36 18-30 18-18Q0-14-18-18Z" fill="#c8443a"/><path d="M6-35C14-32 18-26 18-18Q12-16.6 8-16.4C10-24 9-30 6-35Z" fill="#a0302a"/><circle cx="-8" cy="-28" r="2.6" fill="#f7efe0"/><circle cx="4" cy="-31" r="2" fill="#f7efe0"/><circle cx="11" cy="-24" r="1.8" fill="#f7efe0"/><circle cx="-13" cy="-21" r="1.5" fill="#f7efe0"/>
<g class="kBl"><circle cx="-3" cy="-11" r="1.4" fill="#2a2020"/><circle cx="3" cy="-11" r="1.4" fill="#2a2020"/></g><path d="M-1.4-7.6q1.4 1.2 2.8 0" stroke="#2a2020" stroke-width=".9" fill="none"/><circle cx="-5" cy="-8.4" r="1.6" fill="#ef8f8f" opacity=".5"/><circle cx="5" cy="-8.4" r="1.6" fill="#ef8f8f" opacity=".5"/>
<path d="M6-12L10-18" stroke="#f0e2c4" stroke-width="3" stroke-linecap="round"/>`;
/* пушок: круглый пушистый с фонариком */
B.puff=()=>`<path d="M-16-2C-22-10-20-24-12-28-8-34 4-36 10-30 18-28 22-16 18-6 16 0-12 2-16-2Z" fill="#cfd8e6"/>${[...Array(10)].map((_,i)=>{const a=-3.1+i*.35;return `<path d="M${f(Math.cos(a)*16)} ${f(-16+Math.sin(a)*16)}l${f(Math.cos(a)*5)} ${f(Math.sin(a)*5)}" stroke="#cfd8e6" stroke-width="3" stroke-linecap="round"/>`}).join('')}
<path d="M6-30C16-26 20-16 16-6L8-2C14-12 12-22 6-30Z" fill="#a8b4c8"/><path d="M-12-34l-3-8 7 5ZM8-35l4-8 1 9Z" fill="#a8b4c8"/>
<ellipse cx="-5" cy="-18" rx="4.4" ry="5" fill="#fff"/><ellipse cx="6" cy="-18" rx="4.4" ry="5" fill="#fff"/><g class="kBl"><circle cx="-4" cy="-17" r="2.2" fill="#2a3040"/><circle cx="7" cy="-17" r="2.2" fill="#2a3040"/></g><path d="M0-11l2 2 2-2" fill="#e8a83a"/>
<path d="M-20-14L-26-12" stroke="#a8b4c8" stroke-width="3" stroke-linecap="round"/><path d="M-26-22V-12" stroke="#5a4a3a" stroke-width="1"/><rect x="-30" y="-12" width="8" height="10" rx="2" fill="#f2c060"/><rect x="-30" y="-12" width="8" height="10" rx="2" fill="none" stroke="#5a4a3a" stroke-width="1.2"/>`;
module.exports=B;
