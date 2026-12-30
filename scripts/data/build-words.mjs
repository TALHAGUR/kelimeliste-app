// Adım 2: wiktionary-extract.json'dan uygulamanın kullanacağı src/data/words.json'ı üretir.
//
// Kullanım:
//   node scripts/data/build-words.mjs <wiktionary-extract.json> <src/data/words.json>
//
// Kurallar:
//  - Türkçe karşılık: veri setindeki türe (fiil/isim/...) uyan ilk Wiktionary maddesinden,
//    o maddenin ilk anlam gruplarından en fazla 3 karşılık. ("cope" → "cübbe" karışmasın diye.)
//  - Örnek cümle: kısa (15–110 karakter), modern görünen, kelimeyi içeren ilk cümle.
//  - Türkçe karşılığı olmayan -ly zarfları için kök sıfatın karşılığı + "bir şekilde".
//  - Yine de karşılık yoksa meaning boş kalır, İngilizce tanım (definition) eklenir.
import { Buffer } from 'node:buffer';
import { readFileSync, writeFileSync } from 'node:fs';

const [inPath, outPath] = process.argv.slice(2);
if (!outPath) {
  console.error('Kullanım: node build-words.mjs <wiktionary-extract.json> <words.json>');
  process.exit(1);
}

const raw = JSON.parse(readFileSync(inPath, 'utf8'));
const byKey = new Map(raw.map((w) => [w.word.toLowerCase(), w]));

// CEFR-J tür adları → Wiktionary tür adları
const POS_MAP = {
  noun: ['noun', 'name'],
  verb: ['verb'],
  'modal verb': ['verb'],
  'be-verb': ['verb'],
  'do-verb': ['verb'],
  'have-verb': ['verb'],
  adjective: ['adj'],
  adverb: ['adv'],
  preposition: ['prep'],
  pronoun: ['pron'],
  determiner: ['det', 'article'],
  conjunction: ['conj'],
  interjection: ['intj'],
  number: ['num'],
};

const LEVEL = (cefr) => cefr[0]; // A1 → A

function entriesByPos(w) {
  const wanted = w.pos.flatMap((p) => POS_MAP[p] ?? []);
  const matching = w.entries.filter((e) => wanted.includes(e.pos));
  const others = w.entries.filter((e) => !wanted.includes(e.pos));
  return [...matching, ...others];
}

/** Sadece veri setindeki türe uyan maddeler (tür eşleşmesi yoksa hepsi). */
function sameTypeEntries(w) {
  const wanted = w.pos.flatMap((p) => POS_MAP[p] ?? []);
  const matching = w.entries.filter((e) => wanted.includes(e.pos));
  return matching.length ? matching : w.entries;
}

function clean(tr) {
  return tr
    .replace(/\([^)]*\)/g, '') // parantez içi notlar
    .replace(/\s+/g, ' ')
    .trim();
}

// Farklı türden madde karşılık verirse yanlış anlam olur (hone fiil → "bileği" isim), alma.
function pickTurkish(w) {
  for (const e of sameTypeEntries(w)) {
    // Madde düzeyindeki çeviriler anlam gruplarına ayrılmış ("sense" alanı), sırayı koru.
    const groups = [];
    for (const t of e.translationsTr) {
      let g = groups.find((x) => x.sense === t.sense);
      if (!g) groups.push((g = { sense: t.sense, words: [] }));
      g.words.push(t.word);
    }
    // Anlam düzeyindeki çeviriler (daha seyrek)
    for (const s of e.senses) if (s.translationsTr.length) groups.push({ sense: s.gloss, words: s.translationsTr });
    if (!groups.length) continue;

    const picked = [];
    for (const g of groups.slice(0, 2)) {
      for (const t of g.words) {
        const c = clean(t);
        if (c && !picked.some((p) => p.toLowerCase() === c.toLowerCase())) picked.push(c);
        if (picked.length >= 3) break;
      }
      if (picked.length >= 2) break;
    }
    if (picked.length) return picked.join(', ');
  }
  return '';
}

function stemOf(word) {
  const w = word.toLowerCase();
  return w.length <= 4 ? w : w.slice(0, Math.max(4, w.length - 2));
}

function goodExample(text, word) {
  if (!text || text.length < 15 || text.length > 110) return false;
  if (/[[\]…ſ|{}]|\n|https?:/.test(text)) return false;
  if (!/^["“‘A-Z]/.test(text)) return false;
  if (!/[.!?"”’]$/.test(text)) return false;
  if (text.split(/\s+/).length < 4) return false; // "Cope." gibi tek kelimelik replikler
  const stem = stemOf(word);
  // Kelime (veya türevi) kelime başında geçmeli, büyük harfli kısaltma olmamalı ("3 OAK")
  const re = new RegExp(`\\b${stem.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'i');
  const m = re.exec(text);
  if (!m) return false;
  const hit = m[0];
  return !(hit.length > 1 && hit === hit.toUpperCase() && word !== word.toUpperCase());
}

function pickExample(w) {
  for (const e of entriesByPos(w)) {
    for (const s of e.senses) {
      const ex = s.examples.find((t) => goodExample(t, w.word));
      if (ex) return ex;
    }
  }
  return '';
}

function pickDefinition(w) {
  for (const e of entriesByPos(w)) {
    const s = e.senses.find((x) => x.gloss && !x.tags.includes('obsolete') && !x.tags.includes('archaic'));
    if (s) return s.gloss;
  }
  return '';
}

function adverbBase(word) {
  const w = word.toLowerCase();
  if (!w.endsWith('ly')) return [];
  return [w.replace(/ily$/, 'y'), w.replace(/ally$/, 'al'), w.replace(/ally$/, ''), w.replace(/ly$/, ''), w.replace(/ly$/, 'le')];
}

const words = [];
let tr = 0;
let derived = 0;
let withExample = 0;

for (const w of raw) {
  let meaning = pickTurkish(w);
  let source = meaning ? 'wiktionary' : '';

  if (!meaning) {
    for (const base of adverbBase(w.word)) {
      const b = byKey.get(base);
      const bm = b && pickTurkish(b);
      if (bm) {
        meaning = `${bm.split(', ')[0]} bir şekilde`;
        source = 'derived';
        break;
      }
    }
  }

  const example = pickExample(w);
  const item = { word: w.word, meaning, example, level: LEVEL(w.cefr), cefr: w.cefr, pos: w.pos[0] };
  if (!meaning) item.definition = pickDefinition(w);

  if (source === 'wiktionary') tr++;
  if (source === 'derived') derived++;
  if (example) withExample++;
  words.push(item);
}

// Seviyeye, sonra alfabeye göre sırala
words.sort((a, b) => a.level.localeCompare(b.level) || a.word.localeCompare(b.word));
writeFileSync(outPath, JSON.stringify(words));

const n = words.length;
const pct = (x) => `%${((x / n) * 100).toFixed(1)}`;
const noMeaning = words.filter((w) => !w.meaning);
console.log(`Toplam kelime: ${n}`);
console.log(`Türkçe karşılık (Wiktionary): ${tr} (${pct(tr)})`);
console.log(`Türkçe karşılık (kök kelimeden): ${derived} (${pct(derived)})`);
console.log(`Türkçe karşılık yok: ${noMeaning.length} (${pct(noMeaning.length)}), bunların İngilizce tanımı olan: ${noMeaning.filter((w) => w.definition).length}`);
console.log(`Örnek cümlesi olan: ${withExample} (${pct(withExample)})`);
for (const L of ['A', 'B', 'C']) {
  const lw = words.filter((w) => w.level === L);
  console.log(`  ${L}: ${lw.length} kelime, Türkçe karşılığı olan ${lw.filter((w) => w.meaning).length}`);
}
console.log(`Dosya boyutu: ${(Buffer.byteLength(JSON.stringify(words)) / 1024 / 1024).toFixed(2)} MB → ${outPath}`);
