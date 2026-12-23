// Черновик ассистентов + резервная копия планера → файл для «Восстановить из копии».
// node fill.mjs копия.json черновик.json готово.json [--clear]
// --clear убирает из копии все цели, привычки, задачи и достижения (данные-образцы). Формат: data-format.md.
import { readFileSync, writeFileSync } from 'node:fs';

const args = process.argv.slice(2), clear = args.includes('--clear');
const [baseF, draftF, outF] = args.filter(a => a !== '--clear');
if (!outF) { console.error('node fill.mjs копия.json черновик.json готово.json [--clear]'); process.exit(1); }
if (outF === baseF || outF === draftF) { console.error('Готовый файл не должен затирать копию или черновик'); process.exit(1); }
const base = JSON.parse(readFileSync(baseF, 'utf8')), draft = JSON.parse(readFileSync(draftF, 'utf8'));

const errs = [], log = [];
const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
const bad = (where, why) => errs.push(`${where}: ${why}`);
const data = base.data;
if (!isObj(data) || !['cats', 'goals', 'habits', 'tasks', 'wins'].every(k => Array.isArray(data[k]))) {
  console.error('Это не копия планера: возьми её в «Настройки» → «Данные»'); process.exit(1);
}
if (clear) for (const k of ['goals', 'habits', 'tasks', 'wins']) { log.push(`убрано из копии, ${k}: ${data[k].length}`); data[k] = []; }

const SPH = ['health', 'money', 'work', 'love', 'rest', 'growth', 'people', 'spirit'];
// как PRE и seedPlanet в b/board.js: название, цвет, вид, главный декор
const PLANETS = {
  career: ['Карьера и деньги', '#f5bd4c', 'ring', 'sun'], love: ['Любовь и отношения', '#e58aa0', 'rose', 'bell'],
  health: ['Здоровье и тело', '#8fb07a', 'forest', 'sprig'], travel: ['Путешествия', '#6fa3d8', 'cloud', 'plane'],
  study: ['Образование и развитие', '#a597d8', 'moon', 'crescent'], home: ['Дом и комфорт', '#c9a27e', 'home', 'lamp'],
  soul: ['Духовность и внутренний мир', '#5a6bb0', 'star', 'constel'], people: ['Окружение и впечатления', '#e08a5a', 'lights', 'stars3'],
};
const STICKY = ['#f9da8c', '#f6c7cf', '#cfe0c3', '#c9dcef', '#e6d6f2'];
const FIELDS = {
  '': ['name', 'birth', 'word', 'dreams', 'wheel', 'goals', 'habits', 'tasks', 'wins', 'wishes', 'quarters', 'months'],
  goals: ['key', 'title', 'cat', 'desc', 'res', 'st', 'prio', 'start', 'due', 'mt', 'steps'],
  habits: ['title', 'cat', 'ic', 'col', 'fq', 'tg', 'rm', 'goal'],
  tasks: ['title', 'cat', 'date', 'goal', 'p'], wins: ['title', 'date', 'cat'], wishes: ['planet', 'text', 'goal'],
  quarters: ['name', 'theme', 'goals', 'todo', 'res'], months: ['focus', 'todo'],
};

const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-5);
const now = new Date(), pad = n => String(n).padStart(2, '0');
const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
const same = (a, b) => String(a).trim().toLowerCase() === String(b).trim().toLowerCase();
const isDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(new Date(s + 'T00:00:00Z')) && new Date(s + 'T00:00:00Z').toISOString().slice(0, 10) === s;
const int = (n, a, b) => Number.isInteger(n) && n >= a && n <= b;
const text = (v, max, w) => { if (typeof v !== 'string' || !v.trim()) bad(w, 'нужен текст'); else if ([...v].length > max) bad(w, `длиннее ${max} знаков`); };
const known = (o, list, w) => { if (!isObj(o)) { bad(w, 'нужен объект'); return false; } for (const k in o) if (!list.includes(k)) bad(w, `незнакомое поле «${k}»`); return true; };
const list = k => { const v = draft[k]; if (v === undefined) return []; if (!Array.isArray(v)) { bad(k, 'нужен список'); return []; } return v.filter((x, i) => known(x, FIELDS[k], `${k}[${i}]`)); };
const catOk = (x, w) => { if (!data.cats.some(c => c.id === x.cat)) bad(w, `нет сферы «${x.cat}»`); };
const texts = (v, max, w) => { if (!Array.isArray(v)) return bad(w, 'нужен список'); v.forEach((t, i) => text(t, max, `${w}[${i}]`)); };

/* ---------- проверка ---------- */
if (!known(draft, FIELDS[''], 'черновик')) { console.error('Черновик должен быть объектом'); process.exit(1); }
const goals = list('goals'), habits = list('habits'), tasks = list('tasks'), wins = list('wins'), wishes = list('wishes');
const keys = goals.map(g => g.key).filter(Boolean);
const linkOk = (k, w) => { if (k !== undefined && !keys.includes(k)) bad(w, `нет цели с key «${k}»`); };
if (draft.name !== undefined) text(draft.name, 40, 'name');
if (draft.word !== undefined) text(draft.word, 24, 'word');
if (draft.birth !== undefined && (!isDate(draft.birth) || draft.birth > today)) bad('birth', 'нужна дата рождения ГГГГ-ММ-ДД');
if (draft.dreams !== undefined) { texts(draft.dreams, 80, 'dreams'); if (draft.dreams.length > 3) bad('dreams', 'максимум три'); }
if (draft.wheel !== undefined && known(draft.wheel, SPH, 'wheel')) for (const [k, v] of Object.entries(draft.wheel))
  if (!Array.isArray(v) || v.length !== 2 || !v.every(n => int(n, 1, 10))) bad(`wheel.${k}`, 'нужно [сейчас, хочу] от 1 до 10');
if (new Set(keys).size !== keys.length) bad('goals', 'повторяется key');
goals.forEach((g, i) => { const w = `goals[${i}]`; text(g.title, 120, w); catOk(g, w);
  if (g.desc !== undefined) text(g.desc, 1000, w + '.desc'); if (g.res !== undefined) text(g.res, 200, w + '.res');
  if (g.st !== undefined && !['dream', 'plan', 'active', 'pause', 'later'].includes(g.st)) bad(w, `нет статуса «${g.st}»`);
  if (g.prio !== undefined && !int(g.prio, 0, 2)) bad(w, 'prio от 0 до 2');
  for (const k of ['start', 'due']) if (g[k] !== undefined && !isDate(g[k])) bad(`${w}.${k}`, 'нужна дата ГГГГ-ММ-ДД');
  if (g.mt !== undefined && (!known(g.mt, ['t', 'c', 'u'], w + '.mt') || !(g.mt.t > 0) || (g.mt.c !== undefined && !(g.mt.c >= 0)) || typeof g.mt.t !== 'number')) bad(w + '.mt', 'нужно {t: больше 0, c: от 0, u}');
  if (g.steps !== undefined && !Array.isArray(g.steps)) bad(w + '.steps', 'нужен список');
  else (g.steps || []).forEach((s, j) => { if (!Array.isArray(s) || !int(s[0], 0, 12)) bad(`${w}.steps[${j}]`, 'нужно [месяц 0–12, текст]'); else text(s[1], 140, `${w}.steps[${j}]`); }); });
habits.forEach((h, i) => { const w = `habits[${i}]`; text(h.title, 80, w); catOk(h, w); linkOk(h.goal, w);
  const f = h.fq; if (f !== undefined && !(isObj(f) && (f.k === 'day' || (f.k === 'week' && int(f.n, 1, 6)) || (f.k === 'every' && int(f.n, 2, 14)) || (f.k === 'days' && Array.isArray(f.d) && f.d.length && f.d.every(n => int(n, 0, 6)))))) bad(w + '.fq', 'не похоже на расписание');
  if (h.col !== undefined && !/^#[0-9a-f]{6}$/i.test(h.col)) bad(w + '.col', 'нужен цвет #rrggbb');
  if (h.ic !== undefined) text(h.ic, 4, w + '.ic');
  if (h.tg !== undefined && ![21, 30, 66, 100, 200, 365].includes(h.tg)) bad(w + '.tg', '21, 30, 66, 100, 200 или 365');
  if (h.rm !== undefined && !/^([01]\d|2[0-3]):[0-5]\d$/.test(h.rm)) bad(w + '.rm', 'нужно ЧЧ:ММ'); });
tasks.forEach((x, i) => { const w = `tasks[${i}]`; text(x.title, 140, w); catOk(x, w); linkOk(x.goal, w); if (!isDate(x.date)) bad(w, 'нужна дата ГГГГ-ММ-ДД'); });
wins.forEach((x, i) => { const w = `wins[${i}]`; text(x.title, 140, w); catOk(x, w); if (!isDate(x.date) || x.date > today) bad(w, 'нужна прошедшая дата ГГГГ-ММ-ДД'); });
wishes.forEach((x, i) => { const w = `wishes[${i}]`; text(x.text, 45, w); linkOk(x.goal, w); if (!Object.hasOwn(PLANETS, x.planet)) bad(w, `нет планеты «${x.planet}»`); });
for (const p in PLANETS) if (wishes.filter(x => x.planet === p).length > 7) bad(`wishes, ${p}`, 'больше семи желаний, лист переполнится');
for (const [sec, max] of [['quarters', 4], ['months', 12]]) { const v = draft[sec]; if (v === undefined) continue;
  if (!isObj(v)) { bad(sec, 'нужен объект'); continue; }
  for (const [n, x] of Object.entries(v)) { const w = `${sec}.${n}`; if (!/^\d+$/.test(n) || !int(+n, 1, max)) bad(w, `номер от 1 до ${max}`); if (!known(x, FIELDS[sec], w)) continue;
    for (const k of ['name', 'theme', 'focus']) if (x[k] !== undefined) text(x[k], 120, `${w}.${k}`);
    if (x.res !== undefined) text(x.res, 3000, w + '.res'); if (x.todo !== undefined) texts(x.todo, 140, w + '.todo');
    if (x.goals !== undefined) { if (!Array.isArray(x.goals) || x.goals.length > 3) bad(w + '.goals', 'до трёх key'); else x.goals.forEach(k => linkOk(k, w)); } } }
if (errs.length) { console.error('Черновик не прошёл проверку, файл не создан:\n- ' + errs.join('\n- ')); process.exit(1); }

/* ---------- заполнение ---------- */
for (const k of ['prefs', 'year', 'board', 'plan']) if (!isObj(data[k])) data[k] = {};
const setEmpty = (o, k, v, name) => { if (v === undefined) return; if (o[k] === undefined || o[k] === null || o[k] === '') o[k] = v; else if (JSON.stringify(o[k]) !== JSON.stringify(v)) log.push(`оставлено как было: ${name}`); };
const count = {}, skip = {};
const add = (k, arr, item, dup) => { if (dup) { (skip[k] ??= []).push(item.title); return; } arr.push(item); count[k] = (count[k] || 0) + 1; };

setEmpty(data.prefs, 'name', draft.name, 'имя');
setEmpty(data.year, 'birth', draft.birth, 'дата рождения');
setEmpty(data.year, 'word', draft.word, 'слово года');
if (draft.dreams) {
  if (!(data.year.dreams || []).some(x => x)) data.year.dreams = undefined;
  setEmpty(data.year, 'dreams', [...draft.dreams, '', '', ''].slice(0, 3), 'мечты');
}
if (draft.wheel) { if (!isObj(data.year.wheel)) data.year.wheel = {}; for (const k in draft.wheel) setEmpty(data.year.wheel, k, draft.wheel[k], `колесо, ${k}`); }
if (['name', 'birth', 'word', 'dreams', 'wheel'].some(k => draft[k] !== undefined)) { data.year.seen = 1; data.year.done = 1; data.year.at ||= today; }

const ids = {};
for (const { key, steps = [], ...g } of goals) {
  let x = data.goals.find(y => same(y.title, g.title));
  if (x) { skip.goals = [...(skip.goals || []), g.title]; for (const k in g) if (k !== 'title') setEmpty(x, k, g[k], `цель «${g.title}», ${k}`); if (!Array.isArray(x.ms)) x.ms = []; }
  else { x = { id: uid(), ...g, ms: [] }; data.goals.push(x); count.goals = (count.goals || 0) + 1; }
  for (const [m, title] of steps) if (!x.ms.some(s => s.m === m && same(s.title, title))) { x.ms.push({ id: uid(), m, title, done: false }); count.steps = (count.steps || 0) + 1; }
  if (key) ids[key] = x.id;
}
for (const { goal, fq, ...h } of habits)
  add('habits', data.habits, { id: uid(), ...h, ...(fq && fq.k !== 'day' && { fq }), ...(goal && { goal: ids[goal] }), log: {}, created: today }, data.habits.some(y => same(y.title, h.title)));
for (const { goal, p, ...x } of tasks)
  add('tasks', data.tasks, { id: uid(), ...x, done: false, doneAt: null, goal: goal ? ids[goal] : null, p: p ? 1 : 0 }, data.tasks.some(y => y.date === x.date && same(y.title, x.title)));
for (const x of wins) add('wins', data.wins, { id: uid(), ...x }, data.wins.some(y => same(y.title, x.title)));

for (const [sec, key] of [['quarters', 'q'], ['months', 'm']]) for (const [n, { goals: gk, todo, ...x }] of Object.entries(draft[sec] || {})) {
  if (!isObj(data.plan[key])) data.plan[key] = {};
  const o = data.plan[key][n] ||= {}, w = `${sec} ${n}`;
  for (const k in x) setEmpty(o, k, x[k], `${w}, ${k}`);
  if (gk) setEmpty(o, 'g', gk.map(k => ids[k]), `${w}, цели`);
  for (const t of todo || []) if (!(o.todo ||= []).some(y => same(y.t, t))) o.todo.push({ id: uid(), t, done: false });
}

if (!Array.isArray(data.board.items)) data.board.items = [];
if (!Array.isArray(data.board.ps)) data.board.ps = [];
for (const { planet, text: t, goal } of wishes) {
  let p = data.board.ps.find(y => y.id === planet);
  const [title, c, type, deco] = PLANETS[planet];
  if (!p) data.board.ps.push(p = { id: planet, k: planet, n: '', d: '', c, t: type, pp: 'cream', items: [] });
  if (!Array.isArray(p.items)) p.items = [];
  if (!p.items.length) p.items.push(
    { id: uid(), k: 'txt', t: title, st: 'h', c: '', fz: 76, x: .1, y: .07, r: 0, z: 1 },
    { id: uid(), k: 'dec', d: 'divider', x: .1, y: .2, w: .36, r: 0, z: 2 }, { id: uid(), k: 'dec', d: 'constel', x: .64, y: .07, w: .3, r: 0, z: 3 },
    { id: uid(), k: 'dec', d: deco, x: .72, y: 1, w: .2, r: 0, z: 4 }, { id: uid(), k: 'dec', d: 'corner', x: .025, y: .025, w: .14, r: 0, z: 5 });
  if (p.items.some(y => y.k === 'txt' && same(y.t, t))) { (skip.wishes ??= []).push(t); continue; }
  // место = первая свободная клетка сетки 2×4 (последняя занята декором)
  const cell = [0, 1, 2, 3, 4, 5, 6].find(i => !p.items.some(y => Math.abs(y.x - (.09 + i % 2 * .46)) < .2 && Math.abs(y.y - (.31 + (i >> 1) * .225)) < .1));
  if (cell === undefined) { log.push(`нет места на планете ${planet}, добавь руками: «${t}»`); continue; }
  p.items.push({ id: uid(), k: 'txt', t, st: 'sticky', c: STICKY[cell % 5], fz: 38, tw: .36, x: .09 + cell % 2 * .46, y: .31 + (cell >> 1) * .225, r: [-3, 2, 3, -2][cell % 4],
    z: Math.max(0, ...p.items.map(y => y.z || 0)) + 1, ...(goal && { g: ids[goal] }) });
  count.wishes = (count.wishes || 0) + 1;
}

base.exported = new Date().toISOString();
writeFileSync(outF, JSON.stringify(base, null, 1), { flag: 'wx' });
const RU = { goals: 'цели', steps: 'шаги', habits: 'привычки', tasks: 'задачи', wins: 'достижения', wishes: 'желания' };
console.log(`Готово: ${outF}`);
for (const k in count) console.log(`+ ${RU[k]}: ${count[k]}`);
for (const k in skip) console.log(`уже были, ${RU[k]}: ${skip[k].join('; ')}`);
log.forEach(x => console.log(x));
