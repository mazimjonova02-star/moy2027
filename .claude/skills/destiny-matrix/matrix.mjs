// Матрица судьбы: node matrix.mjs ГГГГ-ММ-ДД [год]. Аркан года и число года как в arcana() из index.html.
const [,, birth, y = '2027'] = process.argv;
const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birth || '');
const d = m && new Date(birth + 'T00:00:00Z');
if (!m || isNaN(d) || d.toISOString().slice(0, 10) !== birth || !/^\d{4}$/.test(y)) {
  console.error('Нужна настоящая дата: node matrix.mjs ГГГГ-ММ-ДД [год]');
  process.exit(1);
}
const sum = n => [...String(n)].reduce((a, c) => a + +c, 0);
const fold = (n, max) => { while (n > max) n = sum(n); return n; };
const f22 = n => fold(n, 22);
const day = +m[3], month = +m[2], year = +y;
const A = f22(day), B = month, C = f22(sum(m[1])), D = f22(A + B + C);
const num = fold(day + month + year, 9);
console.log(JSON.stringify({
  личный_квадрат: { день: A, месяц: B, год: C, низ: D },
  центр: f22(A + B + C + D),
  родовой_квадрат: { верх_лево: f22(A + B), верх_право: f22(B + C), низ_право: f22(C + D), низ_лево: f22(D + A) },
  год: { год: year, аркан: f22(day + month + sum(year)), число: num },
  личные_месяцы: Array.from({ length: 12 }, (_, i) => fold(num + i + 1, 9)),
}, null, 1));
