import { StyleSheet, Text, type TextProps } from 'react-native';

import { FontFamily, ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type ThemedTextProps = TextProps & {
  type?:
    | 'default'
    | 'title'
    | 'display'
    | 'subtitle'
    | 'wordRow'
    | 'small'
    | 'smallBold'
    | 'label'
    | 'button';
  themeColor?: ThemeColor;
};

/**
 * Temaya göre renklenen metin. Başlıklar Outfit, gövde metni Figtree.
 * Not: textTransform: 'uppercase' kullanmıyoruz; iOS Türkçe "i"yi "I" yapabiliyor.
 */
export function ThemedText({ style, type = 'default', themeColor, ...rest }: ThemedTextProps) {
  const theme = useTheme();

  return <Text style={[{ color: theme[themeColor ?? 'text'] }, styles[type], style]} {...rest} />;
}

const styles = StyleSheet.create({
  default: {
    fontFamily: FontFamily.body,
    fontSize: 17,
    lineHeight: 24,
  },
  small: {
    fontFamily: FontFamily.body,
    fontSize: 15,
    lineHeight: 20,
  },
  smallBold: {
    fontFamily: FontFamily.bodyBold,
    fontSize: 15,
    lineHeight: 20,
  },
  label: {
    fontFamily: FontFamily.bodyBold,
    fontSize: 13,
    lineHeight: 16,
    letterSpacing: 0.3,
  },
  button: {
    fontFamily: FontFamily.bodyBold,
    fontSize: 17,
    lineHeight: 22,
  },
  // Ekran başlıkları: "Kelimeliste", "Seviyeler"
  title: {
    fontFamily: FontFamily.heading,
    fontSize: 30,
    lineHeight: 35,
  },
  // Kelime kartındaki büyük kelime
  display: {
    fontFamily: FontFamily.heading,
    fontSize: 42,
    lineHeight: 48,
  },
  // Kart ve bölüm başlıkları: "A harfi", "Seviye 6"
  subtitle: {
    fontFamily: FontFamily.heading,
    fontSize: 21,
    lineHeight: 26,
  },
  // Liste satırındaki kelime
  wordRow: {
    fontFamily: FontFamily.heading,
    fontSize: 19,
    lineHeight: 24,
  },
});
