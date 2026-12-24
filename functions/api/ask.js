/* POST /api/ask — чат «Спроси матрицу».
   Модель задаёт одна настройка: ASK_MODEL в wrangler.toml.
     @cf/…     бесплатные модели Cloudflare (привязка AI), ключ не нужен;
     claude-…  Claude, платно, нужен секрет ANTHROPIC_API_KEY в Cloudflare.
   Кто спрашивает и сколько осталось, решает Supabase: функция ask_use() (supabase/ask.sql).
   Тело: {lang, nums:{…числа матрицы}, ch, msgs:[{role,text}]}. Ответ: строки JSON {t:'кусок'} … {d:осталось} или {e:'код'}. */
import Anthropic from '@anthropic-ai/sdk';
import '../../m/matrix.js';

const MODEL='@cf/google/gemma-4-26b-a4b-it';
const SB_URL='https://heundhirdehnwebzeogd.supabase.co',SB_KEY='sb_publishable_k5XpqZf395cuEjAtSh5z3g_Mg1gB-C0'; /* публичные, те же, что в index.html */
const NAMES=['Маг','Жрица','Императрица','Император','Иерофант','Влюблённые','Колесница','Справедливость','Отшельник','Колесо Фортуны','Сила','Повешенный','Перерождение','Умеренность','Дьявол','Башня','Звезда','Луна','Солнце','Суд','Мир','Шут'];
const NAMES_UZ=['Sehrgar','Kohina','Malika','Hukmdor','Ustoz','Oshiqlar','Jang aravasi','Adolat','Zohid','Taqdir gʻildiragi','Kuch','Osilgan odam','Yangilanish','Moʻtadillik','Iblis','Minora','Yulduz','Oy','Quyosh','Hukm','Dunyo','Masxaraboz'];
const KEYS={E:'центр, на что опираться',A:'левая точка (день рождения), характер',B:'верхняя точка (месяц), таланты',C:'правая точка (год)',D:'нижняя точка',tl:'диагональ, верх слева',tr:'диагональ, верх справа',br:'диагональ, низ справа',bl:'диагональ, низ слева',money:'деньги',love:'любовь и отношения',mid:'точка между деньгами и любовью',sky:'небо',earth:'земля',self:'поиск себя (небо + земля)',ml:'мужская линия',fm:'женская линия',soc:'социализация',spirit:'духовная гармония',planet:'планетарное предназначение',year:'аркан 2027 года (день + месяц + цифры года)',age1:'круг возраста в 2027 до дня рождения',age2:'круг возраста в 2027 после дня рождения'};
const J=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}});
const isN=v=>Number.isInteger(v)&&v>=1&&v<=22;

export function system(nums,ch,lang){
  const uz=lang==='uz',T=globalThis.MTX.T[uz?'uz':'ru'],line=k=>`- ${KEYS[k]}: ${nums[k]} (${(uz?NAMES_UZ:NAMES)[nums[k]-1]}; ${T[nums[k]-1][0]})`;
  return `Ты помощник в личном планере «Мой 2027». Человек изучает свою матрицу судьбы (22 аркана) и задаёт о ней вопросы. Помоги понять числа и превратить их в маленькие шаги на 2027 год.

Числа этого человека уже посчитаны сайтом, сам ничего не пересчитывай:
${Object.keys(KEYS).filter(k=>nums[k]).map(line).join('\n')}
${ch?`- карта по чакрам, от 7-й к 1-й, [физика, энергия, эмоции]: ${JSON.stringify(ch)}`:''}

Как на сайте описаны деньги для аркана ${nums.money}: ${T[nums.money-1][1]}
Как описана любовь для аркана ${nums.love}: ${T[nums.love-1][2]}

Как отвечать:
- ${lang==='uz'?'Пиши на простом литературном узбекском, латиницей, на «siz». Названия арканов бери из списка выше, не переводи сам.':'Пиши по-русски, на «ты». Пол человека неизвестен: строй фразы так, чтобы он не был виден, и не пиши формы через скобку или черту («готов(а)», «должен/должна»).'}
- Начинай сразу с ответа. Обычно хватает 3–6 коротких предложений и одного шага, который можно сделать на этой неделе. Подробнее, если просят.
- Опирайся на число, которое относится к вопросу, и назови его. Обычный текст, без разметки, таблиц и заголовков.
- Тон тёплый и спокойный. Матрица здесь повод подумать о себе. Она ничего не предсказывает, поэтому не обещай событий, дат, денег или встреч и не пугай «плохими» числами. Если просят предсказать, честно скажи, что этого матрица не знает, и предложи вопрос к себе.
- Здоровье: не ставь диагнозов, не связывай числа с болезнями, не советуй лекарства и диеты. С жалобами направь к врачу.
- Деньги: можно говорить о привычках, учёте и работе. Не советуй, куда вкладывать, брать ли кредит, что покупать.
- Если человек пишет, что ему очень плохо, страшно, его обижают или он думает навредить себе, отложи матрицу, ответь по-человечески и предложи прямо сейчас побыть с кем-то близким, поговорить со специалистом, а при угрозе жизни звонить 103 или 112. Других телефонов не называй, ты можешь ошибиться в номере.
- Другие темы: коротко скажи, что здесь отвечаешь про матрицу и планы на год.`}

const isClaude=m=>m.startsWith('claude');
const fail=c=>Object.assign(new Error(c),{ask:c});

/* бесплатные модели Cloudflare Workers AI, ключ не нужен */
export async function* cloudflare(env,model,sys,msgs,signal){
  let r;
  try{r=await env.AI.run(model,{messages:[{role:'system',content:sys},...msgs],stream:true,max_tokens:2000,...(/gemma-4/.test(model)?{chat_template_kwargs:{enable_thinking:false}}:{})})}
  catch(e){throw /4006|neurons|allocation/i.test(e&&e.message||'')?fail('all'):e} /* бесплатные 10 000 нейронов на сегодня закончились */
  const rd=r.getReader(),dc=new TextDecoder();let buf='';
  try{for(;;){
    const{done,value}=await rd.read();if(done||signal.aborted)return;
    buf+=dc.decode(value,{stream:true});const p=buf.split('\n');buf=p.pop();
    for(const l of p){if(!l.startsWith('data:'))continue;const d=l.slice(5).trim();if(d==='[DONE]')return;
      let j;try{j=JSON.parse(d)}catch(e){continue}
      const t=j.choices&&j.choices[0]?j.choices[0].delta&&j.choices[0].delta.content:j.response;if(typeof t==='string'&&t)yield t}
  }}finally{rd.cancel().catch(()=>{})}
}
/* Claude: платно, нужен секрет ANTHROPIC_API_KEY */
async function* claude(env,model,sys,msgs,signal){
  try{
    const st=new Anthropic({apiKey:env.ANTHROPIC_API_KEY,maxRetries:1,timeout:60000}).messages.stream({model,max_tokens:3000,output_config:{effort:'low'},system:sys,messages:msgs},{signal});
    for await(const ev of st)if(ev.type==='content_block_delta'&&ev.delta.type==='text_delta')yield ev.delta.text;
    if((await st.finalMessage()).stop_reason==='refusal')throw fail('refuse');
  }catch(e){
    if(e instanceof Anthropic.APIError){if(e.status===401||e.status===403)throw fail('nokey');if(/credit balance/i.test(e.message))throw fail('money')}
    throw e}
}
const pick=env=>{const m=env.ASK_MODEL||MODEL;return{model:m,ready:isClaude(m)?!!env.ANTHROPIC_API_KEY:!!env.AI}};

export const onRequestGet=({env})=>{const{model,ready}=pick(env);return J({ready,ai:isClaude(model)?'Claude':/gemma/.test(model)?'Gemma':/gpt-oss/.test(model)?'GPT-OSS':/qwen/.test(model)?'Qwen':''})};

export async function onRequestPost({request,env}){
  /* только со своего сайта */
  const org=request.headers.get('origin');
  if(!org||new URL(org).host!==new URL(request.url).host)return J({e:'bad'},403);
  const{model,ready}=pick(env);if(!ready)return J({e:'nokey'},503);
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

  const enc=new TextEncoder(),ac=new AbortController(),run=(isClaude(model)?claude:cloudflare)(env,model,system(nums,ch,b.lang==='uz'?'uz':'ru'),msgs,ac.signal);
  return new Response(new ReadableStream({
    async start(c){
      const put=o=>c.enqueue(enc.encode(JSON.stringify(o)+'\n'));let some=false;
      try{
        for await(const t of run){some=true;put({t})}
        put(some?{d:left}:{e:'busy'});
      }catch(e){
        console.error('ask',model,e&&e.name,e&&e.status);
        try{put({e:e&&e.ask||'busy'})}catch(x){}
      }
      try{c.close()}catch(e){}
    },
    cancel(){ac.abort()}
  }),{headers:{'content-type':'application/x-ndjson; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}});
}
