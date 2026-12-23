/* Мой 2027 · «Моя матрица»: числа матрицы судьбы по дате рождения и короткие подсказки к целям.
   Ничего не хранит: всё считается из S.year.birth. Тексты: для каждого из 22 арканов [качество, деньги, любовь]. */
(function(){
const ds=n=>String(n).split('').reduce((a,c)=>a+ +c,0),r=n=>{while(n>22)n=ds(n);return n};
function calc(b){const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(b||'');if(!m||!+m[2]||!+m[3])return null;
  const A=r(+m[3]),B=+m[2],C=r(ds(m[1])),Dn=r(A+B+C),E=r(A+B+C+Dn),
    tl=r(A+B),tr=r(B+C),br=r(C+Dn),bl=r(Dn+A),
    c2=r(C+E),d2=r(Dn+E),mid=r(c2+d2),
    sky=r(B+Dn),earth=r(A+C),self=r(sky+earth),ml=r(tl+br),fm=r(tr+bl),soc=r(ml+fm),spirit=r(self+soc),planet=r(soc+spirit);
  /* чакры сверху вниз: [физика, энергия, эмоции] */
  const ph=[A,r(A+r(A+E)),r(A+E),r(r(A+E)+E),E,c2,C],en=[B,r(B+r(B+E)),r(B+E),r(r(B+E)+E),E,d2,Dn],ch=ph.map((p,i)=>[p,en[i],r(p+en[i])]);
  /* круг возрастов: 8 вершин по 10 лет */
  const V=[A,tl,B,tr,C,br,Dn,bl];
  const age=n=>{n=((n%80)+80)%80;const i=Math.floor(n/10),p=V[i],q=V[(i+1)%8],h=r(p+q),b2=r(p+h),e2=r(h+q);
    return [p,r(p+b2),b2,r(b2+h),r(b2+h),h,r(h+e2),e2,r(e2+q),r(e2+q)][n%10]};
  return{A,B,C,D:Dn,E,tl,tr,br,bl,money:r(mid+c2),love:r(mid+d2),mid,sky,earth,self,ml,fm,soc,spirit,planet,ch,age,by:+m[1],bm:B,bd:+m[3]}}
const T={
ru:[
['Умение начинать и зажигать других идеей','Деньги приходят через инициативу: своё предложение, презентация, первый шаг без разрешения.','Говори прямо, чего хочешь. Не жди, что угадают.'],
['Чуткость и внимание к деталям','Помогают знания и советы людям. Условия лучше проговаривать и записывать.','Важно, чтобы тебя слышали. Молчаливые обиды копятся, их стоит называть.'],
['Забота, красота и умение создавать уют','Деньги любят красоту и качество: всё, что сделано с заботой и вкусом.','Заботься и о себе. Отношения держатся на двоих, а не на одной заботе.'],
['Порядок и надёжность','Помогают план, учёт и чёткая цена. Сначала правила, потом рост.','Нужны опора и ясные границы. Проверяй по поступкам, а не по обещаниям.'],
['Учиться и понятно объяснять другим','Доход растёт там, где знание превращается в понятный продукт.','Важны общие ценности и уважение. Сверь их в начале.'],
['Видеть красоту и выбирать сердцем','Лучше платят за то, что делаешь с любовью. Выбирай одно, а не всё сразу.','Выбирай человека, рядом с которым ты себе нравишься.'],
['Идти к цели и держать темп','Нужна ясная цель с числом и датой. Один маршрут быстрее пяти.','Дай отношениям время. Не всё решается скоростью.'],
['Честность и чувство меры','Помогают договоры, честная цена и учёт. Что посчитано, то и растёт.','Равный обмен: сколько даёшь, столько и получаешь. Проговаривай ожидания.'],
['Глубина и самостоятельность','Ценят экспертность. Лучше одно дело глубоко, чем десять по верхам.','Можно хотеть близости и личного пространства сразу. Скажи о своих требованиях вслух и не соглашайся на меньшее из страха одиночества.'],
['Лёгкость и чутьё на возможности','Доход может идти волнами. В хорошие месяцы откладывай часть на тихие.','Не держись за то, что не складывается. Рядом должно быть легко.'],
['Энергия и выносливость','Много сил уходит на работу. Считай не только доход, но и часы.','Мягкость сильнее нажима. Спор не нужно выигрывать.'],
['Нестандартный взгляд и доброта','Не работай бесплатно по привычке. Помощь тоже имеет цену.','Не спасай. Помогай, когда просят, и проси сама о помощи.'],
['Умение меняться и отпускать','Закрой то, что не приносит денег, и освободи место новому.','Прошлое можно закончить. Новые отношения не обязаны его повторять.'],
['Чувство баланса и вкус','Помогают ровный ритм и терпение. Рост без рывков держится дольше.','Нужен спокойный темп. Хорошее видно не по буре, а по обычным дням.'],
['Обаяние и понимание людей','Хорошо идут продажи и переговоры. Следи за тратами на эмоциях.','Отличай притяжение от уважения. Нужно и то и другое.'],
['Смелость перестраивать','Не держи всё на одном источнике. Подушка на 3 месяца даёт спокойствие.','Говори о проблеме, пока она маленькая.'],
['Талант и умение быть на виду','Показывай работы: портфолио и публикации приводят заказы.','Будь собой с первого дня. Роль долго не удержать.'],
['Воображение и сильная интуиция','Деньги идут через творчество и образы. Тревога мешает, поэтому доход и траты лучше видеть в цифрах, а не держать в голове.','Проверяй страхи вопросом. Половина из них только в голове.'],
['Тепло и умение объединять людей','Подходят большие и заметные дела, где ты собираешь команду.','Радуйте друг друга, но оставь свет и для себя.'],
['Связь с семьёй и чувство времени','Помогают семейный опыт и дела для семей. Чужие сценарии про деньги можно не повторять.','Возьми из семьи лучшее, остальное можно не нести дальше.'],
['Широкий взгляд и открытость миру','Подходят онлайн, другие языки и заказчики из разных стран.','Хорошо с тем, кто растёт рядом и принимает твои отличия.'],
['Свобода и любопытство','Лучше доход, который не привязан к месту. Договорённости всё равно записывай.','Нужна свобода без исчезновений. Договоритесь, что она значит для вас.']],
uz:[
['Boshlay olish va boshqalarni gʻoya bilan ilhomlantirish','Pul tashabbus bilan keladi: oʻz taklifingiz, taqdimot, ruxsat kutmay qoʻyilgan ilk qadam.','Nima istashingizni ochiq ayting. Topib olishlarini kutmang.'],
['Sezgirlik va tafsilotlarga eʼtibor','Bilim va odamlarga maslahat yordam beradi. Shartlarni gaplashib, yozib qoʻying.','Sizni eshitishlari muhim. Aytilmagan xafalik yigʻiladi, uni ayting.'],
['Gʻamxoʻrlik, goʻzallik va qulaylik yaratish','Pul goʻzallik va sifatni yaxshi koʻradi: did va mehr bilan qilingan ishni.','Oʻzingizga ham gʻamxoʻrlik qiling. Munosabat ikki kishiga tayanadi.'],
['Tartib va ishonchlilik','Reja, hisob va aniq narx yordam beradi. Avval qoida, keyin oʻsish.','Tayanch va aniq chegaralar kerak. Vaʼdaga emas, ishga qarang.'],
['Oʻrganish va boshqalarga tushunarli tushuntirish','Bilim tushunarli mahsulotga aylangan joyda daromad oʻsadi.','Umumiy qadriyat va hurmat muhim. Ularni boshidayoq solishtiring.'],
['Goʻzallikni koʻrish va yurak bilan tanlash','Sevib qilingan ishga yaxshiroq toʻlashadi. Hammasini emas, bittasini tanlang.','Yonida oʻzingiz oʻzingizga yoqadigan odamni tanlang.'],
['Maqsad sari borish va surʼatni ushlash','Raqami va sanasi bor aniq maqsad kerak. Bitta yoʻl beshtadan tezroq.','Munosabatga vaqt bering. Hammasi tezlik bilan hal boʻlmaydi.'],
['Halollik va meʼyor','Shartnoma, halol narx va hisob yordam beradi. Hisoblangan narsa oʻsadi.','Teng almashuv: qancha bersangiz, shuncha oling. Kutganlaringizni ayting.'],
['Chuqurlik va mustaqillik','Mutaxassislik qadrlanadi. Oʻnta yuzaki ishdan bitta chuqur ish yaxshi.','Yaqinlikni ham, shaxsiy makonni ham istash mumkin. Talablaringizni ochiq ayting va yolgʻizlikdan qoʻrqib kamiga rozi boʻlmang.'],
['Yengillik va imkoniyatni sezish','Daromad toʻlqinsimon boʻlishi mumkin. Yaxshi oylarda bir qismini olib qoʻying.','Kelishmayotgan narsani ushlab turmang. Yonma-yon yengil boʻlishi kerak.'],
['Quvvat va chidamlilik','Ishga koʻp kuch ketadi. Faqat daromadni emas, soatni ham hisoblang.','Yumshoqlik bosimdan kuchli. Bahsda yutish shart emas.'],
['Oʻzgacha nigoh va mehribonlik','Odat boʻyicha tekinga ishlamang. Yordamning ham narxi bor.','Qutqarmang. Soʻrashsa yordam bering, oʻzingiz ham yordam soʻrang.'],
['Oʻzgarish va qoʻyib yuborish','Pul keltirmaydigan ishni yoping, yangisiga joy oching.','Oʻtmishni tugatish mumkin. Yangi munosabat uni takrorlashi shart emas.'],
['Muvozanat va did','Tekis ritm va sabr yordam beradi. Shoshmasdan oʻsish uzoqroq turadi.','Sokin surʼat kerak. Yaxshilik oddiy kunlarda koʻrinadi.'],
['Joziba va odamlarni tushunish','Savdo va muzokara yaxshi ketadi. Hissiyot bilan xarajat qilishga ehtiyot boʻling.','Tortilish bilan hurmatni ajrating. Ikkalasi ham kerak.'],
['Qayta qurishga jasorat','Hammasini bitta manbaga bogʻlamang. 3 oylik zaxira xotirjamlik beradi.','Muammo kichikligida gapiring.'],
['Isteʼdod va koʻzga koʻrinish','Ishlaringizni koʻrsating: portfolio va postlar buyurtma keltiradi.','Birinchi kundan oʻzingiz boʻling. Rolni uzoq ushlab boʻlmaydi.'],
['Tasavvur va kuchli ichki sezgi','Pul ijod va obrazlar orqali keladi. Xavotir xalaqit beradi, shuning uchun daromad va xarajatni boshda emas, raqamda koʻring.','Qoʻrquvni savol bilan tekshiring. Yarmi faqat xayolda boʻladi.'],
['Iliqlik va odamlarni birlashtirish','Jamoa yigʻadigan katta va koʻrinadigan ishlar mos keladi.','Bir-biringizni xursand qiling, lekin oʻzingizga ham yorugʻlik qoldiring.'],
['Oila bilan bogʻliqlik va vaqt hissi','Oila tajribasi va oilalar uchun ishlar yordam beradi. Pul haqidagi begona stsenariyni takrorlash shart emas.','Oiladan yaxshisini oling, qolganini davom ettirish shart emas.'],
['Keng nigoh va dunyoga ochiqlik','Onlayn ish, boshqa tillar va turli davlatdagi buyurtmachilar mos.','Yoningizda oʻsadigan va farqlaringizni qabul qiladigan odam bilan yaxshi.'],
['Erkinlik va qiziquvchanlik','Joyga bogʻlanmagan daromad yaxshiroq. Kelishuvlarni baribir yozib qoʻying.','Yoʻqolib qolmaydigan erkinlik kerak. U siz uchun nimani anglatishini kelishib oling.']]};
const U={ru:{t:'Моя матрица',c:'Центр',cs:'на что опираться',m:'Деньги',l:'Любовь',sp:'Духовное',ps:'что даёт смысл',pl:'Планетарное',pp:'что нести людям',g:'К цели',age:'Круг возраста в {y}: до дня рождения {a}, после {b}. Аркан года выше считается иначе: день и месяц рождения плюс цифры года, поэтому числа разные.',age1:'Круг возраста в {y}: {a}. Аркан года выше считается иначе, поэтому числа могут отличаться.',n:'Это повод подумать о себе, а не прогноз и не совет по деньгам. Числа посчитаны по дате рождения из твоих записей.'},
uz:{t:'Mening matritsam',c:'Markaz',cs:'nimaga tayanish',m:'Pul',l:'Sevgi',sp:'Maʼnaviy',ps:'nima maʼno beradi',pl:'Sayyoraviy',pp:'odamlarga nima berish',g:'Maqsadga',age:'{y}-yilda yosh doirasi: tugʻilgan kungacha {a}, keyin {b}. Yuqoridagi yil arkani boshqacha hisoblanadi: tugʻilgan kun va oy, ustiga yil raqamlari, shuning uchun sonlar farq qiladi.',age1:'{y}-yilda yosh doirasi: {a}. Yuqoridagi yil arkani boshqacha hisoblanadi, sonlar farq qilishi mumkin.',n:'Bu oʻzingiz haqingizda oʻylash uchun, bashorat ham, pul boʻyicha maslahat ham emas. Sonlar yozuvlaringizdagi tugʻilgan sana boʻyicha hisoblangan.'}};
function card(o){const x=calc(o.birth);if(!x)return '';const L=T[o.lang]?o.lang:'ru',u=U[L],Q=T[L],e=o.esc,nm=n=>o.arc[n-1][0];
  const cell=(n,k,s,cl)=>`<li${cl?` class="${cl}"`:''}><b class="mxn">${n}</b><div><p class="mxk">${e(k)} · ${e(nm(n))}</p><p>${e(Q[n-1][0])}<small>${e(s)}</small></p></div></li>`;
  const hint=(n,k,i,g)=>`<li><b class="mxn">${n}</b><div><p class="mxk">${e(k)} · ${e(nm(n))}</p><p>${e(Q[n-1][i])}</p>${g?`<a class="mxg" href="#goals">${e(u.g)}: ${e(g.title)}</a>`:''}</div></li>`;
  const gs=o.goals,gm=gs.find(g=>g.cat==='money'),gl=gs.find(g=>/отношен|любов|munosabat|sevgi/i.test(g.title));
  const a=x.age(o.year-x.by-1),b=x.age(o.year-x.by),jan=x.bm===1&&x.bd===1;
  return `<section class="card mxc" id="mxc"><h2>${e(u.t)}</h2><ul class="mxl">${cell(x.E,u.c,u.cs)}${hint(x.money,u.m,1,gm)}${hint(x.love,u.l,2,gl)}${cell(x.spirit,u.sp,u.ps)}${cell(x.planet,u.pl,u.pp)}</ul>
  <p class="hint">${e((a===b||jan?u.age1:u.age).replace('{y}',o.year).replace('{a}',jan?b:a).replace('{b}',b))}</p><p class="hint">${e(u.n)}</p></section>`}
if(typeof document!=='undefined'){const st=document.createElement('style');st.textContent=`.mxc{margin-top:16px}.mxl{list-style:none;margin:0;padding:0}.mxl li{display:flex;gap:14px;align-items:flex-start;padding:14px 0;border-bottom:1px solid var(--line)}.mxl li>div{flex:1;min-width:0}.mxl p{margin:0;font-size:16px;line-height:1.45;color:var(--ink);text-wrap:pretty}.mxl .mxk{font-size:14px;font-weight:600;color:var(--mute);margin-bottom:2px}.mxl small{display:block;font-size:13px;color:var(--mute)}.mxn{flex:none;width:48px;height:48px;border-radius:50%;display:grid;place-items:center;font-size:20px;font-weight:700;color:var(--ink);box-shadow:inset 0 0 0 2px var(--acc)}.mxg{display:inline-flex;align-items:center;min-height:44px;font-size:14px;font-weight:600;color:var(--ink);text-underline-offset:3px}.mxc .hint{margin:12px 0 0}@media(min-width:900px){.mxl{display:grid;grid-template-columns:1fr 1fr;column-gap:32px}}`;document.head.appendChild(st)}
self.MTX={calc,card,T};
})();
