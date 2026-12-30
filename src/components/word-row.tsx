import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Radius } from '@/constants/theme';
import { displayWord, type Word } from '@/data/words';
import { useTheme } from '@/hooks/use-theme';

import { WordIcon } from './art/word-icon';
import { ThemedText } from './themed-text';

/** Liste satırı (sade sürüm tasarımı): yuvarlak manzara ikonu, kelime, anlam, sağda bir aksiyon. */
export function WordRow({ word, action }: { word: Word; action?: ReactNode }) {
  const theme = useTheme();

  return (
    <View style={[styles.row, { backgroundColor: theme.surface }]}>
      <WordIcon word={word.word} />
      <View style={styles.text}>
        <ThemedText type="wordRow" numberOfLines={1}>
          {displayWord(word.word)}
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary" numberOfLines={2}>
          {word.meaning || word.definition}
        </ThemedText>
      </View>
      {action}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 10,
    paddingLeft: 12,
    paddingRight: 8,
    borderRadius: Radius.row,
  },
  text: {
    flex: 1,
    minWidth: 0,
  },
});
