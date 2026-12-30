import type { Href } from 'expo-router';

/**
 * Ana sayfanın adresi.
 * Neden cast: Expo'nun typed-routes üreticisi Windows'ta "\index" yolunu tanımayıp
 * (tabs)/index için "/" yerine "/index" tipi üretiyor. Çalışma zamanında "/" doğru adres.
 */
export const HOME = '/' as Href;
