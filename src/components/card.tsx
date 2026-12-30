import { StyleSheet, View, type ViewProps } from 'react-native';

import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type CardProps = ViewProps & {
  /** Seçili kart gibi durumlar için 4px'lik dış çerçeve rengi. */
  ringColor?: string;
};

/** Tasarımdaki beyaz (koyu temada lacivert) yuvarlak köşeli kart. Kenarlık yok. */
export function Card({ style, ringColor, ...rest }: CardProps) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: theme.surface },
        ringColor && { borderWidth: 4, borderColor: ringColor },
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radius.card,
    overflow: 'hidden',
  },
});
