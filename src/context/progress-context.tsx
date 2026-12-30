import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

import { loadJSON, saveJSON, StorageKeys } from '@/lib/storage';

/**
 * Kullanıcının kelime ilerlemesi:
 *  - known: "Biliyorum" dediği kelimeler → bir daha önerilmez
 *  - saved: "Listem"e eklediği kelimeler → Listem sekmesinde tekrar edilir
 * İkisi de kelime id'lerinin (wordId) dizisi olarak telefona kaydedilir.
 */
type ProgressContextValue = {
  known: string[];
  saved: string[];
  isKnown: (id: string) => boolean;
  isSaved: (id: string) => boolean;
  markKnown: (id: string) => void;
  unmarkKnown: (id: string) => void;
  toggleSaved: (id: string) => void;
  removeSaved: (id: string) => void;
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

const add = (list: string[], id: string) => (list.includes(id) ? list : [...list, id]);
const remove = (list: string[], id: string) => list.filter((x) => x !== id);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [known, setKnown] = useState<string[]>(() => loadJSON(StorageKeys.known, []));
  const [saved, setSaved] = useState<string[]>(() => loadJSON(StorageKeys.saved, []));

  useEffect(() => saveJSON(StorageKeys.known, known), [known]);
  useEffect(() => saveJSON(StorageKeys.saved, saved), [saved]);

  // Set ile arama: binlerce bilinen kelimede de anında (dizide includes() yavaşlar).
  // React Compiler bunları known/saved değişmedikçe yeniden oluşturmaz.
  const knownSet = new Set(known);
  const savedSet = new Set(saved);

  const value: ProgressContextValue = {
    known,
    saved,
    isKnown: (id) => knownSet.has(id),
    isSaved: (id) => savedSet.has(id),
    markKnown: (id) => setKnown((l) => add(l, id)),
    unmarkKnown: (id) => setKnown((l) => remove(l, id)),
    toggleSaved: (id) => setSaved((l) => (l.includes(id) ? remove(l, id) : add(l, id))),
    removeSaved: (id) => setSaved((l) => remove(l, id)),
  };

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress, ProgressProvider içinde kullanılmalı');
  }
  return ctx;
}
