import rawWords from './words.json';

/** A = A1–A2, B = B1–B2, C = C1–C2 */
export type Level = 'A' | 'B' | 'C';

export type Word = {
  word: string;
  /** Türkçe karşılık. Wiktionary'de yoksa boş: o zaman definition gösterilir. */
  meaning: string;
  /** İngilizce örnek cümle (yoksa boş). */
  example: string;
  level: Level;
  /** Alt seviye: A1, A2, B1, ... */
  cefr: string;
  /** Kelime türü (CEFR-J): noun, verb, adjective, ... */
  pos: string;
  /** İngilizce tanım; sadece Türkçe karşılık yoksa var. */
  definition?: string;
};

export type LevelInfo = {
  id: Level;
  range: string;
  /** Düzey ekranındaki başlık: "Yeni başladım" */
  title: string;
  description: string;
};

export const LEVELS: LevelInfo[] = [
  { id: 'A', range: 'A1–A2', title: 'Yeni başladım', description: 'Günlük, temel kelimeler' },
  { id: 'B', range: 'B1–B2', title: 'Biraz bilgim var', description: 'İş, seyahat ve sohbet kelimeleri' },
  { id: 'C', range: 'C1–C2', title: 'İyi biliyorum', description: 'İleri ve ince anlamlı kelimeler' },
];

export function getLevelInfo(level: Level): LevelInfo {
  return LEVELS.find((l) => l.id === level) ?? LEVELS[0];
}

export function isLevel(value: unknown): value is Level {
  return value === 'A' || value === 'B' || value === 'C';
}

/** Kelimenin kalıcı kimliği (Biliyorum / Listem kayıtlarında bu tutulur). */
export function wordId(w: Word): string {
  return w.word.toLowerCase();
}

/**
 * Veri seti: scripts/data/build-words.mjs ile üretilen words.json (8648 kelime).
 * Kaynaklar: CEFR-J Wordlist 1.5, Octanove Vocabulary Profile C1/C2, Wiktionary.
 */
export const WORDS = rawWords as Word[];

// --- Seviyelere göre, uygulama açılışında BİR KEZ hazırlanan listeler ---

/** Tohumlu (seed) karıştırma: her açılışta aynı "rastgele" sıra. */
function seededShuffle<T>(arr: T[], seed: number): T[] {
  const a = [...arr];
  let s = seed;
  const rand = () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const BY_LEVEL: Record<Level, Word[]> = { A: [], B: [], C: [] };
for (const [i, l] of LEVELS.entries()) {
  const all = WORDS.filter((w) => w.level === l.id);
  // Türkçe karşılığı olanlar önce, sonra sadece İngilizce tanımı olanlar
  BY_LEVEL[l.id] = [
    ...seededShuffle(all.filter((w) => w.meaning), 1000 + i),
    ...seededShuffle(all.filter((w) => !w.meaning), 2000 + i),
  ];
}

const BY_ID = new Map(WORDS.map((w) => [wordId(w), w]));

export function getWordById(id: string): Word | undefined {
  return BY_ID.get(id);
}

/** Seviyedeki kelimeler, öneri sırasıyla. (Her çağrıda filtrelemez; hazır listeyi döner.) */
export function getWordsByLevel(level: Level): Word[] {
  return BY_LEVEL[level];
}

const POS_TR: Record<string, string> = {
  noun: 'isim',
  verb: 'fiil',
  'modal verb': 'yardımcı fiil',
  'be-verb': 'fiil',
  'do-verb': 'fiil',
  'have-verb': 'fiil',
  adjective: 'sıfat',
  adverb: 'zarf',
  preposition: 'edat',
  pronoun: 'zamir',
  conjunction: 'bağlaç',
  determiner: 'belirleyici',
  interjection: 'ünlem',
  number: 'sayı',
};

/** Listede gösterim için ilk harfi büyük: "accomplish" → "Accomplish" */
export function displayWord(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

/** "verb" → "fiil" */
export function posLabel(pos: string): string {
  return POS_TR[pos] ?? pos;
}

export const SOURCES_TEXT =
  'Kelime seviyeleri: CEFR-J Wordlist v1.5 (Tono Laboratory, TUFS) ve Octanove Vocabulary Profile C1/C2 (CC BY-SA 4.0). ' +
  'Türkçe karşılıklar, tanımlar ve örnek cümleler: Wiktionary (CC BY-SA 4.0).';
