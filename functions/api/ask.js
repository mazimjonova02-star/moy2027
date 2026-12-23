/* POST /api/ask — чат «Спроси матрицу». Прокси к Claude: ключ живёт только в секретах Cloudflare.
   Переменные: ANTHROPIC_API_KEY (секрет, обязательно), ASK_MODEL (необязательно, по умолчанию MODEL ниже).
   Кто спрашивает и сколько осталось, решает Supabase: функция ask_use() (supabase/ask.sql).
   Тело: {lang, nums:{…числа матрицы}, msgs:[{role,text}]}. Ответ: строки JSON {t:'кусок'} … {d:осталось} или {e:'код'}. */
import Anthropic from '@anthropic-ai/sdk';
import '../../m/matrix.js';

const MODEL='claude-haiku-5-5';
const SB_URL='https://heundhirdehnwebzeogd.supabase.co',SB_KEY='sb_publishable_k5XpqZf395cuEjAtSh5z3g_Mg1gB-C0'; /* публичные, те же, что в index.html */
const NAMES=['Маг','Жрица','Императрица','Император','Иерофант','Влюблённые','Колесница','Справедливость','Отшельник','Колесо Фортуны','Сила','Повешенный','Перерождение','Умеренность','Дьявол','Башня','Звезда','Луна','Солнце','Суд','Мир','Шут'];
const KEYS={E:'центр, на что опираться',A:'левая точка (день рождения), характер',B:'верхняя точка (месяц), таланты',C:'правая точка (год)',D:'нижняя точка',tl:'диагональ, верх слева',tr:'диагональ, верх справа',br:'диагональ, низ справа',bl:'диагональ, низ слева',money:'деньги',love:'любовь и отношения',mid:'точка между деньгами и любовью',sky:'небо',earth:'земля',self:'поиск себя (небо + земля)',ml:'мужская линия',fm:'женская линия',soc:'социализация',spirit:'духовная гармония',planet:'планетарное предназначение',year:'аркан 2027 года (день + месяц + цифры года)',age1:'круг возраста в 2027 до дня рождения',age2:'круг возраста в 2027 после дня рождения'};
const J=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}});
const isN=v=>Number.isInteger(v)&&v>=1&&v<=22;

function system(nums,ch,lang){
  const T=globalThis.MTX.T.ru,line=k=>`- ${KEYS[k]}: ${nums[k]} (${NAMES[nums[k]-1]}; ${T[nums[k]-1][0]})`;
  return `Ты помощник в личном планере «Мой 2027». Человек изучает свою матрицу судьбы (22 аркана) и задаёт о ней вопросы. Помоги понять числа и превратить их в маленькие шаги на 2027 год.

Числа этого человека уже посчитаны сайтом, сам ничего не пересчитывай:
${Object.keys(KEYS).filter(k=>nums[k]).map(line).join('\n')}
${ch?`- карта по чакрам, от 7-й к 1-й, [физика, энергия, эмоции]: ${JSON.stringify(ch)}`:''}

Как на сайте описаны деньги для аркана ${nums.money}: ${T[nums.money-1][1]}
Как описана любовь для аркана ${nums.love}: ${T[nums.love-1][2]}

Как отвечать:
- ${lang==='uz'?'Пиши на узбекском, латиницей, на «siz».':'Пиши по-русски, на «ты», без слов, которые выдают пол человека.'}
- Начинай сразу с ответа. Обычно хватает 3–6 коротких предложений и одного шага, который можно сделать на этой неделе. Подробнее, если просят.
- Опирайся на число, которое относится к вопросу, и назови его. Обычный текст, без разметки, таблиц и заголовков.
- Тон тёплый и спокойный. Матрица здесь повод подумать о себе. Она ничего не предсказывает, поэтому не обещай событий, дат, денег или встреч и не пугай «плохими» числами. Если просят предсказать, честно скажи, что этого матрица не знает, и предложи вопрос к себе.
- Здоровье: не ставь диагнозов, не связывай числа с болезнями, не советуй лекарства и диеты. С жалобами направь к врачу.
- Деньги: можно говорить о привычках, учёте и работе. Не советуй, куда вкладывать, брать ли кредит, что покупать.
- Если человек пишет, что ему очень плохо, страшно, его обижают или он думает навредить себе, отложи матрицу, ответь по-человечески и предложи обратиться к близким, специалисту или в экстренную службу.
- Другие темы: коротко скажи, что здесь отвечаешь про матрицу и планы на год.`}

export const onRequestGet=({env})=>J({ready:!!env.ANTHROPIC_API_KEY});

export async function onRequestPost({request,env}){
  const org=request.headers.get('origin');
  if(!org||new URL(org).host!==new URL(request.url).host)return J({e:'bad'},403);
  if(!env.ANTHROPIC_API_KEY)return J({e:'nokey'},503);
  const auth=request.headers.get('authorization')||'';
  if(!/^Bearer [\w-]+\.[\w-]+\.[\w-]+$/.test(auth))return J({e:'login'},401);

  const raw=await request.text();if(raw.length>20000)return J({e:'bad'},413);
  let b;try{b=JSON.parse(raw)}catch(e){return J({e:'bad'},400)}
  const nums={};for(const k in KEYS)if(isN(b&&b.nums&&b.nums[k]))nums[k]=b.nums[k];
  if(!nums.E||!nums.money||!nums.love)return J({e:'bad'},400);
  const ch=Array.isArray(b.ch)&&b.ch.length===7&&b.ch.every(r=>Array.isArray(r)&&r.length===3&&r.every(isN))?b.ch:null;
  let msgs=(Array.isArray(b.msgs)?b.msgs:[]).slice(-7).filter(m=>m&&(m.role==='user'||m.role==='assistant')&&typeof m.text==='string'&&m.text.trim())
    .map(m=>({role:m.role,content:m.text.trim().slice(0,m.role==='user'?600:2500)}));
  while(msgs.length&&msgs[0].role!=='user')msgs.shift();
  if(!msgs.length||msgs[msgs.length-1].role!=='user')return J({e:'bad'},400);

  /* вход и лимит одним запросом: Supabase сам проверяет токен */
  let left;
  try{
    const r=await fetch(SB_URL+'/rest/v1/rpc/ask_use',{method:'POST',headers:{apikey:SB_KEY,authorization:auth,'content-type':'application/json'},body:'{}'});
    if(r.status===401||r.status===403)return J({e:'login'},401);
    if(!r.ok)return J({e:'busy'},502);
    left=await r.json();
  }catch(e){return J({e:'busy'},502)}
  if(left===-1)return J({e:'mine'},429);
  if(left===-2)return J({e:'all'},429);
  if(!Number.isInteger(left))return J({e:'busy'},502);

  const client=new Anthropic({apiKey:env.ANTHROPIC_API_KEY,maxRetries:1,timeout:60000});
  const stream=client.messages.stream({model:env.ASK_MODEL||MODEL,max_tokens:3000,output_config:{effort:'low'},system:system(nums,ch,b.lang==='uz'?'uz':'ru'),messages:msgs});
  const enc=new TextEncoder();
  return new Response(new ReadableStream({
    async start(c){
      const put=o=>c.enqueue(enc.encode(JSON.stringify(o)+'\n'));
      try{
        for await(const ev of stream)if(ev.type==='content_block_delta'&&ev.delta.type==='text_delta')put({t:ev.delta.text});
        const m=await stream.finalMessage();
        if(m.stop_reason==='refusal')put({e:'refuse'});else put({d:left});
      }catch(e){
        console.error('ask',e&&e.status,e&&e.name);
        const s=e instanceof Anthropic.APIError?e.status:0;
        try{put({e:s===401||s===403?'nokey':/credit balance/i.test(e&&e.message||'')?'money':'busy'})}catch(x){}
      }
      try{c.close()}catch(e){}
    },
    cancel(){stream.abort()}
  }),{headers:{'content-type':'application/x-ndjson; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}});
}
