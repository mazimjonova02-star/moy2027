/* POST /api/photo {u} — картинка пина Pinterest по ссылке.
   Браузеру Pinterest картинку не отдаёт (нет CORS), поэтому её берёт сервер. Ходит только на Pinterest,
   только для вошедших и только со своего сайта, поэтому открытым прокси не становится.
   Ответ: сама картинка или JSON {e:'login'|'bad'|'notpin'|'none'}. */
const SB_URL='https://heundhirdehnwebzeogd.supabase.co',SB_KEY='sb_publishable_k5XpqZf395cuEjAtSh5z3g_Mg1gB-C0'; /* публичные, те же, что в index.html */
const MAX=12e6;
const J=(e,s)=>new Response(JSON.stringify({e}),{status:s,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}});
const PIN=/^([a-z-]+\.)?pinterest\.(com|[a-z]{2}|com\.[a-z]{2}|co\.[a-z]{2}|info)$/;
const okHost=h=>h==='pin.it'||h==='i.pinimg.com'||PIN.test(h);
const parse=s=>{try{const u=new URL(s);return u.protocol==='https:'&&!u.port&&!u.username&&okHost(u.hostname)?u:null}catch(e){return null}};
const pinId=u=>{const m=PIN.test(u.hostname)&&u.pathname.match(/^\/pin\/(?:[^/]*--)?(\d{5,25})(?:\/|$)/);return m?m[1]:''};
const get=(u,o)=>fetch(u,{redirect:'manual',signal:AbortSignal.timeout(9000),headers:{'user-agent':'Mozilla/5.0 (compatible)',accept:'*/*'},...o});

/* любая ссылка Pinterest → адреса картинки, от большой к маленькой */
export async function resolve(link){
  let u=parse(link);
  for(let i=0;u&&i<6;i++){
    if(u.hostname==='i.pinimg.com')return sizes(u);
    const id=pinId(u);
    if(id){
      const r=await get('https://www.pinterest.com/oembed.json?url='+encodeURIComponent('https://www.pinterest.com/pin/'+id+'/'));
      if(!r.ok)return[];
      const t=parse((await r.json().catch(()=>({}))).thumbnail_url||'');
      return t&&t.hostname==='i.pinimg.com'?sizes(t):[];
    }
    if(PIN.test(u.hostname)&&u.hostname!=='api.pinterest.com')return[]; /* доска, профиль, главная: одной картинки тут нет */
    const r=await get(u.href),to=r.status>=300&&r.status<400&&r.headers.get('location');
    if(!to)return[];
    try{u=parse(new URL(to,u).href.replace(/^http:/,'https:'))}catch(e){return[]}
  }
  return[]}
function sizes(u){const m=u.pathname.match(/^\/(?:originals|\d+x(?:\d+)?(?:_RS)?)\/(.+)$/);
  const L=m?['/1200x/','/736x/','/564x/'].map(s=>'https://i.pinimg.com'+s+m[1]):[];L.push('https://i.pinimg.com'+u.pathname);return[...new Set(L)]}

export async function onRequestPost({request}){
  const org=request.headers.get('origin');
  if(!org||new URL(org).host!==new URL(request.url).host)return J('bad',403);
  const auth=request.headers.get('authorization')||'';
  if(!/^Bearer [\w-]+\.[\w-]+\.[\w-]+$/.test(auth))return J('login',401);
  const raw=await request.text();if(raw.length>4000)return J('bad',413);
  let link='';try{link=String(JSON.parse(raw).u||'')}catch(e){return J('bad',400)}
  if(!parse(link))return J('notpin',400);
  try{
    const me=await fetch(SB_URL+'/auth/v1/user',{headers:{apikey:SB_KEY,authorization:auth}});
    if(!me.ok)return J('login',401);
    for(const s of await resolve(link)){
      const r=await get(s);
      if(!r.ok||!/^image\/(jpeg|png|webp|gif)/.test(r.headers.get('content-type')||''))continue;
      if(+r.headers.get('content-length')>MAX)continue;
      const b=await r.arrayBuffer();if(b.byteLength>MAX)continue;
      return new Response(b,{headers:{'content-type':r.headers.get('content-type'),'cache-control':'no-store','x-content-type-options':'nosniff'}});
    }
  }catch(e){console.error('photo',e&&e.name)}
  return J('none',404)}
