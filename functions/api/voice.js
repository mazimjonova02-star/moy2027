/* POST /api/voice — кусочек голосовой записи дневника → текст. Whisper в Cloudflare Workers AI, ключ не нужен, привязка AI из wrangler.toml.
   Тело: WAV 16 кГц моно в base64, до 60 секунд (режет m/voice.js). Заголовок x-lang: ru | uz. Ничего не сохраняет и не пишет в лог.
   Ответ: {t:'текст'} или {e:'login'|'bad'|'all'|'busy'}.
   shortcut: личного лимита нет, общий дневной запас 10 000 нейронов (≈200 минут речи); когда придут другие люди, завести счётчик, как ask_use(). */
const SB_URL='https://heundhirdehnwebzeogd.supabase.co',SB_KEY='sb_publishable_k5XpqZf395cuEjAtSh5z3g_Mg1gB-C0'; /* публичные, те же, что в index.html */
const J=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}});
const MAX=2.7e6; /* 60 с × 32 КБ × 4/3 = 2,56 млн знаков */
export async function onRequestPost({request,env}){
  const org=request.headers.get('origin');
  if(!org||new URL(org).host!==new URL(request.url).host)return J({e:'bad'},403);
  const auth=request.headers.get('authorization')||'';
  if(!/^Bearer [\w-]+\.[\w-]+\.[\w-]+$/.test(auth))return J({e:'login'},401);
  if(!env.AI)return J({e:'busy'},503);
  if(+request.headers.get('content-length')>MAX)return J({e:'bad'},413);
  try{
    const me=await fetch(SB_URL+'/auth/v1/user',{headers:{apikey:SB_KEY,authorization:auth}});
    if(me.status===401||me.status===403)return J({e:'login'},401);
    if(!me.ok)return J({e:'busy'},502);
    const audio=await request.text();
    if(audio.length>MAX||!audio.startsWith('UklGR'))return J({e:'bad'},400); /* «RIFF» в base64 */
    const r=await env.AI.run('@cf/openai/whisper-large-v3-turbo',{audio,language:request.headers.get('x-lang')==='uz'?'uz':'ru',vad_filter:true,condition_on_previous_text:false});
    return J({t:String(r&&r.text||'').trim().slice(0,8000)});
  }catch(e){
    console.error('voice',e&&e.name);
    return /4006|neurons|allocation/i.test(e&&e.message||'')?J({e:'all'},429):J({e:'busy'},502);
  }
}
