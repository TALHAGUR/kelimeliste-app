import { useThemeMode } from '@/context/theme-mode-context';

/** Aktif temanın renkleri (açık ya da koyu). Ay/güneş butonu bunu değiştirir. */
export function useTheme() {
  return useThemeMode().colors;
}
