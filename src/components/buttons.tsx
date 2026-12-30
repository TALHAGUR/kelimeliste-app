import {
  Pressable,
  StyleSheet,
  View,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { Icon, type IconName } from './icon';
import { ThemedText } from './themed-text';

type PillVariant = 'primary' | 'surface' | 'accent';

type PillButtonProps = Omit<PressableProps, 'style' | 'children'> & {
  title: string;
  icon?: IconName;
  variant?: PillVariant;
  size?: 'md' | 'sm';
  style?: StyleProp<ViewStyle>;
};

/**
 * Tasarımdaki hap (pill) buton: "Devam et", "Biliyorum".
 * primary: lacivert (koyu temada şeftali), surface: beyaz kart rengi, accent: şeftali.
 */
export function PillButton({
  title,
  icon,
  variant = 'primary',
  size = 'md',
  disabled,
  style,
  ...rest
}: PillButtonProps) {
  const theme = useTheme();
  const colors = {
    primary: { bg: theme.primary, fg: theme.onPrimary },
    surface: { bg: theme.surface, fg: theme.text },
    accent: { bg: theme.accent, fg: theme.onAccent },
  }[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      style={({ pressed }) => [
        styles.pill,
        size === 'sm' && styles.pillSmall,
        { backgroundColor: colors.bg },
        disabled && styles.disabled,
        pressed && styles.pressed,
        style,
      ]}
      {...rest}>
      {icon && <Icon name={icon} size={size === 'sm' ? 18 : 21} color={colors.fg} strokeWidth={2.5} />}
      <ThemedText type="button" style={[{ color: colors.fg }, size === 'sm' && styles.smallText]}>
        {title}
      </ThemedText>
    </Pressable>
  );
}

type IconButtonVariant = 'surface' | 'soft' | 'accent' | 'header' | 'ghost';

type IconButtonProps = Omit<PressableProps, 'style' | 'children'> & {
  icon: IconName;
  /** Ekran okuyucu için zorunlu: ikonun ne yaptığı. */
  accessibilityLabel: string;
  variant?: IconButtonVariant;
  size?: number;
  style?: StyleProp<ViewStyle>;
};

/** Yuvarlak ikon buton: tema değiştirme, önceki/sonraki, listeden çıkar. */
export function IconButton({
  icon,
  variant = 'surface',
  size = 46,
  disabled,
  style,
  ...rest
}: IconButtonProps) {
  const theme = useTheme();
  const colors = {
    surface: { bg: theme.surface, fg: theme.icon },
    // Beyaz kartın içinde: yumuşak şeftali zemin
    soft: { bg: theme.surfaceSoft, fg: theme.icon },
    accent: { bg: theme.accent, fg: theme.onAccent },
    // Lacivert başlık kartının içinde: yarı saydam beyaz zemin, şeftali ikon
    header: { bg: '#ffffff1f', fg: theme.accent },
    ghost: { bg: 'transparent', fg: theme.icon },
  }[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      hitSlop={4}
      style={({ pressed }) => [
        styles.iconButton,
        { width: size, height: size, backgroundColor: colors.bg },
        disabled && styles.disabled,
        pressed && styles.pressed,
        style,
      ]}
      {...rest}>
      <View>
        <Icon name={icon} size={Math.round(size * 0.48)} color={colors.fg} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: {
    minHeight: 58,
    borderRadius: Radius.pill,
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  pillSmall: {
    minHeight: 44,
    paddingHorizontal: 16,
  },
  smallText: {
    fontSize: 15,
  },
  iconButton: {
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },
  disabled: {
    opacity: 0.4,
  },
});
