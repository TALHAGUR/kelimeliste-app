// Adım 1: Wiktionary (kaikki.org) dökümünden sadece bizim kelimelerimizi çıkarır.
//
// Kullanım:
//   node scripts/data/extract-wiktionary.mjs <cefrj.csv> <octanove.csv> <kaikki-English.jsonl.gz> <çıktı.json>
//
// Çıktı: her kelime için seviye + Wiktionary'deki tüm İngilizce maddeleri (tür, anlamlar,
// örnek cümleler, Türkçe karşılıklar). Seçim adımı (build-words.mjs) bu dosyayı kullanır.
import { createReadStream, readFileSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { createGunzip } from 'node:zlib';

const [cefrjPath, octPath, gzPath, outPath] = process.argv.slice(2);
if (!outPath) {
  console.error('Kullanım: node extract-wiktionary.mjs <cefrj.csv> <octanove.csv> <kaikki.jsonl.gz> <out.json>');
  process.exit(1);
}

// --- 1. Hedef kelime listesi (CEFR-J + Octanove) ---
const ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

function readCsv(path, source) {
  const lines = readFileSync(path, 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/).filter(Boolean);
  lines.shift();
  return lines.map((l) => {
    const [headword, pos, cefr] = l.split(',');
    return { headword: headword.trim(), pos: pos.trim(), cefr: cefr.trim().toUpperCase(), source };
  });
}

const targets = new Map();
for (const r of [...readCsv(cefrjPath, 'cefrj'), ...readCsv(octPath, 'octanove')]) {
  if (!ORDER.includes(r.cefr)) continue;
  // "a.m./A.M./am/AM" → tüm yazımlar aynı kelimeyi gösterir, ilki ana yazım
  const variants = r.headword.split('/').map((v) => v.trim()).filter(Boolean);
  const key = variants[0].toLowerCase();
  const prev = targets.get(key);
  if (!prev) {
    targets.set(key, { word: variants[0], variants, cefr: r.cefr, pos: [r.pos], source: r.source, entries: [] });
  } else {
    if (!prev.pos.includes(r.pos)) prev.pos.push(r.pos);
    if (ORDER.indexOf(r.cefr) < ORDER.indexOf(prev.cefr)) prev.cefr = r.cefr;
  }
}
// Varyant yazımlarını da ana kelimeye yönlendir (ör. "am" → "a.m.")
const lookup = new Map();
for (const [key, t] of targets) for (const v of t.variants) lookup.set(v.toLowerCase(), key);
for (const [key] of targets) lookup.set(key, key);

console.log(`Hedef kelime: ${targets.size}`);

// --- 2. Dökümü satır satır oku (sıkıştırılmış hâliyle, diske açmadan) ---
// Ön filtre: sadece en üst düzeydeki "word" alanı bu kalıpla gelir; çevirilerde "lang" önce gelir.
const TOP_WORD = /"word": "((?:[^"\\]|\\.)*)", "lang": "English", "lang_code": "en"/;

const MAX_EXAMPLES_PER_SENSE = 3;
const MAX_SENSES = 8;

let lines = 0;
let parsed = 0;
const started = Date.now();

const rl = createInterface({ input: createReadStream(gzPath).pipe(createGunzip()), crlfDelay: Infinity });

for await (const line of rl) {
  lines++;
  if (lines % 200000 === 0) {
    const s = ((Date.now() - started) / 1000).toFixed(0);
    console.log(`  ${lines.toLocaleString('tr-TR')} satır, ${parsed} eşleşme, ${s} sn`);
  }
  const m = TOP_WORD.exec(line);
  if (!m) continue;
  const key = lookup.get(JSON.parse(`"${m[1]}"`).toLowerCase());
  if (!key) continue;

  let o;
  try {
    o = JSON.parse(line);
  } catch {
    continue;
  }
  parsed++;

  const senses = (o.senses ?? []).slice(0, MAX_SENSES).map((s) => ({
    gloss: (s.glosses ?? [])[0] ?? '',
    tags: s.tags ?? [],
    examples: (s.examples ?? [])
      .filter((e) => e.text && !e.ref) // "ref" olanlar genelde eski kitaplardan alıntı
      .slice(0, MAX_EXAMPLES_PER_SENSE)
      .map((e) => e.text),
    translationsTr: (s.translations ?? []).filter((t) => t.code === 'tr' && t.word).map((t) => t.word),
  }));

  const translationsTr = (o.translations ?? [])
    .filter((t) => t.code === 'tr' && t.word)
    .map((t) => ({ word: t.word, sense: t.sense ?? '' }));

  targets.get(key).entries.push({ pos: o.pos, senses, translationsTr });
}

const out = [...targets.values()].map(({ variants, ...rest }) => rest);
writeFileSync(outPath, JSON.stringify(out));

const withEntry = out.filter((w) => w.entries.length).length;
const withTr = out.filter((w) =>
  w.entries.some((e) => e.translationsTr.length || e.senses.some((s) => s.translationsTr.length))
).length;
console.log(`\nBitti: ${lines.toLocaleString('tr-TR')} satır tarandı, ${parsed} madde alındı.`);
console.log(`Wiktionary'de bulunan: ${withEntry}/${out.length}`);
console.log(`Türkçe karşılığı olan: ${withTr}/${out.length} (%${((withTr / out.length) * 100).toFixed(1)})`);
console.log(`Çıktı: ${outPath}`);
