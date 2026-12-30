import { StyleSheet, View } from 'react-native';

import { Radius, Spacing } from '@/constants/theme';
import { posLabel, type Word } from '@/data/words';
import { useTheme } from '@/hooks/use-theme';

import { ThemedText } from './themed-text';

type WordFaceProps = {
  word: Word;
  /** Tekrar modunda anlamı gizlemek için false. */
  showMeaning?: boolean;
};

/** Kelime kartının içi: düzey · tür, kelime, Türkçe karşılık (yoksa İngilizce tanım), örnek. */
export function WordFace({ word, showMeaning = true }: WordFaceProps) {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <View style={[styles.chip, { backgroundColor: theme.accent }]}>
        <ThemedText type="label" style={{ color: theme.onAccent }}>
          {word.cefr} · {posLabel(word.pos)}
        </ThemedText>
      </View>

      <ThemedText type="display" adjustsFontSizeToFit numberOfLines={2} style={styles.center}>
        {word.word}
      </ThemedText>

      {showMeaning &&
        (word.meaning ? (
          <ThemedText type="default" style={[styles.center, styles.meaning]}>
            {word.meaning}
          </ThemedText>
        ) : (
          <>
            <ThemedText type="label" themeColor="textSecondary">
              İngilizce tanım
            </ThemedText>
            <ThemedText style={styles.center} numberOfLines={4}>
              {word.definition}
            </ThemedText>
          </>
        ))}

      {showMeaning && !!word.example && (
        <ThemedText
          type="small"
          themeColor="textSecondary"
          numberOfLines={3}
          style={[styles.center, styles.example]}>
          “{word.example}”
        </ThemedText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: Spacing.two,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: Radius.chip,
  },
  center: {
    textAlign: 'center',
  },
  meaning: {
    fontSize: 20,
    lineHeight: 26,
  },
  example: {
    marginTop: Spacing.one,
    fontStyle: 'italic',
  },
});
