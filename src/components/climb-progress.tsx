import { StyleSheet, View } from 'react-native';

import { Art } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { WORDS_PER_STAGE } from '@/lib/climb';

/**
 * Ana sayfadaki 10 duraklı patika: her durak bu seviyede öğrenilen bir kelime.
 * Geçilen duraklar mercan, sıradaki durak şeftali halkalı, kalanlar soluk.
 */
export function ClimbStops({ done }: { done: number }) {
  const theme = useTheme();

  return (
    <View
      style={styles.row}
      accessible
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: WORDS_PER_STAGE, now: done }}>
      <View style={[styles.line, { backgroundColor: theme.surfaceSoft }]} />
      {Array.from({ length: WORDS_PER_STAGE }, (_, i) => {
        const passed = i < done;
        const current = i === done;
        return (
          <View
            key={i}
            style={[
              styles.stop,
              { backgroundColor: passed ? theme.progress : theme.surfaceSoft },
              current && [styles.current, { backgroundColor: Art.white, borderColor: theme.accent }],
            ]}
          />
        );
      })}
    </View>
  );
}

/** İnce ilerleme çubuğu (Seviyeler ekranındaki kart). */
export function ProgressBar({ value, max }: { value: number; max: number }) {
  const theme = useTheme();

  return (
    <View
      style={[styles.track, { backgroundColor: theme.surfaceSoft }]}
      accessible
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max, now: value }}>
      <View
        style={[
          styles.fill,
          { width: `${Math.round((value / max) * 100)}%`, backgroundColor: theme.progress },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 22,
  },
  line: {
    position: 'absolute',
    left: 6,
    right: 6,
    height: 4,
    borderRadius: 2,
  },
  stop: {
    width: 14,
    height: 14,
    borderRadius: 7,
  },
  current: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 5,
  },
  track: {
    height: 12,
    borderRadius: 6,
    overflow: 'hidden',
  },
  fill: {
    height: 12,
    borderRadius: 6,
  },
});
