import { StyleSheet, View, type ViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MaxContentWidth, NavHeight } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/**
 * Her ekranın zemini: yukarıdan aşağı şeftali (koyu temada lacivert) geçiş.
 * Angular'daki ortak bir layout component'i gibi düşünebilirsin.
 */
export function ScreenBackground({ style, children, ...rest }: ViewProps) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.background,
        {
          backgroundColor: theme.backgroundTop,
          experimental_backgroundImage: `linear-gradient(180deg, ${theme.backgroundTop}, ${theme.backgroundBottom})`,
        },
        style,
      ]}
      {...rest}>
      <View style={styles.inner}>{children}</View>
    </View>
  );
}

/** Alt menünün arkasında içerik kalmasın diye ekranların alta bırakması gereken boşluk. */
export function useNavInset() {
  const insets = useSafeAreaInsets();
  return NavHeight + Math.max(insets.bottom, 12) + 20;
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  inner: {
    flex: 1,
    maxWidth: MaxContentWidth,
  },
});
