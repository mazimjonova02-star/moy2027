/* Собирает библиотеку иллюстраций: node tools/art/build.js
   Каждый рисунок — отдельный файл assets/worlds/<мир>/<раздел>/<имя>.svg (прозрачный фон у героев и наклеек).
   Сцены-примеры собираются из тех же частей вложенными <svg>, поэтому повторного кода нет. */
const fs=require('fs'),path=require('path');const W=require('./wc');
const ROOT=path.join(__dirname,'../../assets/worlds');
const out=[];
function save(world,dir,name,p,title=''){const file=path.join(ROOT,world,dir,name+'.svg');fs.mkdirSync(path.dirname(file),{recursive:true});
 const s=W.svg(p.vb,p.body,{defs:p.defs||'',css:p.css||'',title});fs.writeFileSync(file,s);out.push([world,dir,name,require('zlib').gzipSync(s,{level:9}).length,title]);return p}
/* сцена из частей: [часть, x, y, ширина] в координатах сцены */
function scene(vb,parts,extra={}){let body=extra.under||'',css='',defs=extra.defs||'';
 parts.forEach(([p,x,y,w])=>{const [,,vw,vh]=p.vb.split(' ').map(Number);const h=w*vh/vw;
  body+=`<svg x="${x}" y="${y}" width="${w}" height="${W.f(h)}" viewBox="${p.vb}" overflow="visible">${p.body}</svg>`;css+=p.css||'';defs+=p.defs||''});
 return {vb,body:body+(extra.over||''),css,defs}}
const worlds={prince:require('./prince')};
module.exports={save,scene,worlds,out,ROOT};
if(require.main===module){
 const P=worlds.prince,F=require('./folk');
 const boy=save('prince','characters','prince',F.prince(),'Маленький принц'),fox=save('prince','characters','fox',P.fox(),'Лис'),
  rose=save('prince','decorations','rose-dome',P.rose(),'Роза под стеклянным колпаком'),pl=save('prince','decorations','planet',P.planet(),'Маленькая планета'),sky=save('prince','backgrounds','night-sky',P.sky(),'Ночное небо');
 save('prince','stickers','scene',scene('0 0 400 300',[[sky,0,0,400],[pl,30,206,340],[rose,96,150,50],[fox,236,158,66],[boy,150,112,84]]),'Принц, лис и роза на планете');
 const T=[['deja','characters','alice','alice','Алиса'],['deja','characters','cheshire-cat','cat','Чеширский кот'],['deja','characters','white-rabbit','rabbit','Белый Кролик'],
  ['bloom','characters','girl','mary','Девочка с ключом'],['bloom','characters','robin','robin','Малиновка'],['bloom','decorations','butterflies','garden','Бабочки над цветами'],
  ['emerald','characters','dorothy','dorothy','Дороти'],['emerald','characters','toto','toto','Тотошка'],['emerald','characters','tin-woodman','tin','Железный Дровосек'],['emerald','characters','lion','lion','Лев'],
  ['never','characters','peter','peter','Питер'],['never','characters','wendy','wendy','Венди'],['never','characters','fairy','fairy','Фея со светящимся следом'],['never','characters','crocodile','croc','Крокодил'],
  ['nora','characters','host','host','Хозяин норы'],['nora','characters','dragon','dragon','Дракончик'],['forest','characters','puff','puff','Пушок с фонариком'],
  ['deja','characters','hatter','hatter','Шляпник'],['bloom','characters','gardener','dickon','Юный садовник'],['emerald','characters','scarecrow','scare','Страшила'],['nora','characters','wizard','wizard','Странник-волшебник']];
 T.forEach(([w,d,n,k,t])=>save(w,d,n,F[k](),t));
 fs.writeFileSync(path.join(ROOT,'index.json'),JSON.stringify(out.map(([w,d,n,sz,t])=>({w,d,n,sz,t}))));
 console.log(out.map(o=>o.slice(0,4).join(' ')).join('\n'))}
