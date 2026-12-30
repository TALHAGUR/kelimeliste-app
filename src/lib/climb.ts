/**
 * Oyunlaştırma: "Bildiklerim" listesindeki her kelime dağda bir adım.
 * Her 10 kelimede bir yeni seviye açılır.
 *   0–9 kelime   → Seviye 1
 *   10–19 kelime → Seviye 2 ...
 */
export const WORDS_PER_STAGE = 10;

export type Climb = {
  /** Şu anki seviye (1'den başlar). */
  stage: number;
  /** Bu seviyede öğrenilen kelime sayısı (0–9). */
  done: number;
  /** Sonraki seviyeye kalan kelime sayısı (1–10). */
  remaining: number;
};

export function getClimb(knownCount: number): Climb {
  const done = knownCount % WORDS_PER_STAGE;
  return {
    stage: Math.floor(knownCount / WORDS_PER_STAGE) + 1,
    done,
    remaining: WORDS_PER_STAGE - done,
  };
}
