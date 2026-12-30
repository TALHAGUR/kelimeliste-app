import Storage from 'expo-sqlite/kv-store';

/**
 * Telefona JSON kaydetmek için küçük yardımcılar (arka planda SQLite).
 * Web'deki localStorage gibi düşünebilirsin.
 */

/** Uygulama açılırken bir kez, senkron okunur: veriler küçük (kelime id listeleri). */
export function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = Storage.getItemSync(key);
    return raw == null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

/** Yazma asenkron: arayüzü bekletmez. */
export function saveJSON(key: string, value: unknown): void {
  Storage.setItem(key, JSON.stringify(value)).catch((e) => {
    console.warn(`[storage] "${key}" kaydedilemedi`, e);
  });
}

export const StorageKeys = {
  level: 'level',
  known: 'known-words',
  saved: 'saved-words',
  themeMode: 'theme-mode',
  /** "Seviye N açıldı!" ekranının en son gösterildiği seviye (aynı kutlama iki kez çıkmasın). */
  celebratedStage: 'celebrated-stage',
} as const;
