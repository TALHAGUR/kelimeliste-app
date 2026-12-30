import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';

import { Colors, type ColorScheme, type ThemeColors } from '@/constants/theme';
import { loadJSON, saveJSON, StorageKeys } from '@/lib/storage';

/**
 * Açık / koyu tema seçimi.
 * Kullanıcı hiç seçmediyse telefonun ayarına uyar ("system").
 * Ayarlar ekranından Açık / Koyu / Telefona uy seçilir; seçim telefona kaydedilir.
 */
export type ThemePreference = 'system' | ColorScheme;

type ThemeModeContextValue = {
  scheme: ColorScheme;
  colors: ThemeColors;
  /** Kullanıcının seçimi: system = telefonun ayarını takip et */
  preference: ThemePreference;
  setPreference: (preference: ThemePreference) => void;
};

const ThemeModeContext = createContext<ThemeModeContextValue | null>(null);

function isPreference(value: unknown): value is ThemePreference {
  return value === 'system' || value === 'light' || value === 'dark';
}

export function ThemeModeProvider({ children }: { children: ReactNode }) {
  const system = useColorScheme();
  const [preference, setPreference] = useState<ThemePreference>(() => {
    const stored = loadJSON<unknown>(StorageKeys.themeMode, 'system');
    return isPreference(stored) ? stored : 'system';
  });

  useEffect(() => saveJSON(StorageKeys.themeMode, preference), [preference]);

  const scheme: ColorScheme =
    preference === 'system' ? (system === 'dark' ? 'dark' : 'light') : preference;

  const value: ThemeModeContextValue = {
    scheme,
    colors: Colors[scheme],
    preference,
    setPreference,
  };

  return <ThemeModeContext.Provider value={value}>{children}</ThemeModeContext.Provider>;
}

export function useThemeMode(): ThemeModeContextValue {
  const ctx = useContext(ThemeModeContext);
  if (!ctx) {
    throw new Error('useThemeMode, ThemeModeProvider içinde kullanılmalı');
  }
  return ctx;
}
