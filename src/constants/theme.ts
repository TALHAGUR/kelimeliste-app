/**
 * Tema: Claude Design'daki "Kelimeliste manzara" ve "sade sürüm" tasarımlarının renkleri.
 * Açık tema: şeftali gün batımı. Koyu tema: lacivert gece (KelimelerKoyu tasarımı).
 */

import '@/global.css';

import { Platform } from 'react-native';

/** Çizimlerde (dağ, tepe, ağaç...) iki temada da aynı kalan renkler. */
export const Art = {
  navy: '#232a4d',
  navyMid: '#3b4570',
  peach: '#fbd3a4',
  blush: '#fbe6df',
  cream: '#fff6ea',
  coral: '#ee8577',
  coralDark: '#d86a6c',
  coralLight: '#f3a58f',
  sage: '#a3b8bd',
  sageDark: '#7d979f',
  cloud: '#fdeef0',
  white: '#ffffff',
} as const;

const light = {
  text: '#232a4d',
  textSecondary: '#565a78',
  placeholder: '#62657f',
  // Sayfa zemini: yukarıdan aşağı geçiş
  backgroundTop: '#fbe6df',
  backgroundBottom: '#fbdcc4',
  // Beyaz kartlar
  surface: '#ffffff',
  // Kart içi yumuşak alanlar: ilerleme çubuğu zemini, kilitli harf kutuları
  surfaceSoft: '#fbe6df',
  // Lacivert başlık kartı (Kelimeler ekranı)
  header: '#232a4d',
  headerText: '#ffffff',
  headerTextSecondary: '#e4e0ee',
  headerInput: '#ffffff',
  headerInputText: '#232a4d',
  headerInputPlaceholder: '#62657f',
  // Şeftali vurgu (seçili harf, rozet, seçili sekme)
  accent: '#fbd3a4',
  onAccent: '#232a4d',
  // Ana buton
  primary: '#232a4d',
  onPrimary: '#ffffff',
  // İkon butonları ve seçili kart çerçevesi
  icon: '#232a4d',
  ring: '#232a4d',
  radioOff: '#8a8da6',
  progress: '#ee8577',
  nav: '#ffffff',
  navInactive: '#565a78',
  shadow: '#7a3f4a',
};

const dark: typeof light = {
  text: '#fff6ee',
  textSecondary: '#bfc1d8',
  placeholder: '#bfc1d8',
  backgroundTop: '#141931',
  backgroundBottom: '#1b2140',
  surface: '#262e57',
  surfaceSoft: '#1b2140',
  header: '#262e57',
  headerText: '#ffffff',
  headerTextSecondary: '#e4e0ee',
  headerInput: '#141931',
  headerInputText: '#fff6ee',
  headerInputPlaceholder: '#bfc1d8',
  accent: '#fbd3a4',
  onAccent: '#232a4d',
  primary: '#fbd3a4',
  onPrimary: '#232a4d',
  icon: '#fbd3a4',
  ring: '#fbd3a4',
  radioOff: '#6b7099',
  progress: '#ee8577',
  nav: '#262e57',
  navInactive: '#bfc1d8',
  shadow: '#000000',
};

export const Colors = { light, dark } as const;

export type ThemeColors = typeof light;
export type ThemeColor = keyof ThemeColors;
export type ColorScheme = keyof typeof Colors;

// Bu isimler _layout.tsx içindeki useFonts ile yüklenen font adlarıyla birebir aynı olmalı.
// iOS'ta özel fontlarda fontWeight yerine her kalınlık için ayrı fontFamily kullanılır.
export const FontFamily = {
  body: 'Figtree_500Medium',
  bodySemiBold: 'Figtree_600SemiBold',
  bodyBold: 'Figtree_700Bold',
  heading: 'Outfit_600SemiBold',
  headingMedium: 'Outfit_500Medium',
} as const;

export const Fonts = Platform.select({
  ios: { mono: 'ui-monospace' },
  default: { mono: 'monospace' },
  web: { mono: 'var(--font-mono)' },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const Radius = {
  chip: 14,
  row: 24,
  card: 28,
  header: 32,
  pill: 999,
} as const;

/** Ekran kenar boşluğu (tasarımdaki 20px). */
export const ScreenPadding = 20;

/** Yüzen alt menünün yüksekliği (8 + 58 + 8). */
export const NavHeight = 74;

export const MaxContentWidth = 800;
