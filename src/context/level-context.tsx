import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

import { isLevel, type Level } from '@/data/words';
import { loadJSON, saveJSON, StorageKeys } from '@/lib/storage';

/**
 * Seçili İngilizce düzeyini (A / B / C) tüm ekranlarla paylaşan "Context".
 * Angular karşılığı: providedIn: 'root' olan bir LevelService + içinde bir BehaviorSubject.
 * Seçim telefona kaydediliyor; uygulama kapanıp açılınca da aynı düzey gelir.
 */
type LevelContextValue = {
  level: Level;
  /** false ise kullanıcı düzeyini hiç seçmedi: ilk açılışta düzey ekranı gösterilir. */
  hasChosen: boolean;
  setLevel: (level: Level) => void;
};

const LevelContext = createContext<LevelContextValue | null>(null);

export function LevelProvider({ children }: { children: ReactNode }) {
  // useState'e fonksiyon verirsek sadece ilk açılışta çalışır (kayıttan oku).
  const [stored] = useState(() => loadJSON<unknown>(StorageKeys.level, null));
  const [level, setLevelState] = useState<Level>(isLevel(stored) ? stored : 'B');
  const [hasChosen, setHasChosen] = useState(isLevel(stored));

  // Sadece kullanıcı seçtikten sonra kaydet; yoksa ilk açılışta 'B' kaydedilip onboarding atlanırdı.
  useEffect(() => {
    if (hasChosen) {
      saveJSON(StorageKeys.level, level);
    }
  }, [level, hasChosen]);

  const setLevel = (next: Level) => {
    setLevelState(next);
    setHasChosen(true);
  };

  return (
    <LevelContext.Provider value={{ level, hasChosen, setLevel }}>{children}</LevelContext.Provider>
  );
}

export function useLevel(): LevelContextValue {
  const ctx = useContext(LevelContext);
  if (!ctx) {
    throw new Error('useLevel, LevelProvider içinde kullanılmalı');
  }
  return ctx;
}
