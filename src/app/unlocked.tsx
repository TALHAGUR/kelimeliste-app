import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  CELEBRATION_HEIGHT,
  CELEBRATION_NUMBER,
  CELEBRATION_WIDTH,
  CelebrationScene,
} from '@/components/art/celebration-scene';
import { IconButton, PillButton } from '@/components/buttons';
import { ThemedText } from '@/components/themed-text';
import { WordRow } from '@/components/word-row';
import { HOME } from '@/constants/routes';
import { Art, FontFamily, MaxContentWidth, ScreenPadding } from '@/constants/theme';
import { useLevel } from '@/context/level-context';
import { useProgress } from '@/context/progress-context';
import { useThemeMode } from '@/context/theme-mode-context';
import { getWordsByLevel, wordId } from '@/data/words';
import { WORDS_PER_STAGE } from '@/lib/climb';

/** "Seviye N açıldı!" (tasarım: SeviyeAcildi). Yeni seviyenin 10 kelimesini gösterir. */
export default function UnlockedScreen() {
  const { stage } = useLocalSearchParams<{ stage: string }>();
  const { scheme, colors: theme } = useThemeMode();
  const { level } = useLevel();
  const { isKnown, isSaved, toggleSaved } = useProgress();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [expanded, setExpanded] = useState(false);

  // Bu seviyede sırada bekleyen 10 kelime (henüz "Biliyorum" denmemiş olanlar).
  // İlk render'daki listeyi sabitle: "+" ile eklerken liste kaymasın.
  const [words] = useState(() =>
    getWordsByLevel(level)
      .filter((w) => !isKnown(wordId(w)))
      .slice(0, WORDS_PER_STAGE),
  );
  const shown = expanded ? words : words.slice(0, 3);

  const sceneWidth = Math.min(width, MaxContentWidth);
  const scale = sceneWidth / CELEBRATION_WIDTH;
  const sceneHeight = CELEBRATION_HEIGHT * scale;
  const close = () => (router.canGoBack() ? router.back() : router.replace(HOME));

  return (
    <View style={[styles.screen, { backgroundColor: theme.backgroundTop }]}>
      <ScrollView contentContainerStyle={styles.scroll} bounces={false}>
        <View style={{ width: sceneWidth, height: sceneHeight }}>
          <CelebrationScene scheme={scheme} />
          <ThemedText
            style={[
              styles.flagNumber,
              {
                left: (CELEBRATION_NUMBER.x - 40) * scale,
                top: (CELEBRATION_NUMBER.y - 26) * scale,
                fontSize: 42 * scale,
                lineHeight: 52 * scale,
              },
            ]}>
            {stage}
          </ThemedText>
          <IconButton
            icon="close"
            accessibilityLabel="Kapat"
            onPress={close}
            style={[styles.closeButton, { top: insets.top + 8 }]}
          />
        </View>

        <View
          style={[
            styles.sheet,
            { backgroundColor: theme.backgroundTop, paddingBottom: insets.bottom + 22, width: sceneWidth },
          ]}>
          <ThemedText type="title" style={[styles.center, styles.sheetTitle]}>
            Seviye {stage} açıldı!
          </ThemedText>
          <ThemedText themeColor="textSecondary" style={[styles.center, styles.sheetSubtitle]}>
            {words.length} yeni kelime kazandın
          </ThemedText>

          <View style={styles.list}>
            {shown.map((w) => {
              const id = wordId(w);
              const added = isSaved(id);
              return (
                <WordRow
                  key={id}
                  word={w}
                  action={
                    <IconButton
                      icon={added ? 'check' : 'plus'}
                      variant="accent"
                      accessibilityLabel={
                        added ? `${w.word} listende. Çıkar` : `${w.word} kelimesini listeme ekle`
                      }
                      onPress={() => toggleSaved(id)}
                    />
                  }
                />
              );
            })}
          </View>

          {!expanded && words.length > 3 ? (
            <PillButton
              title={`${words.length} kelimeyi de gör`}
              onPress={() => setExpanded(true)}
              style={styles.primary}
            />
          ) : (
            <PillButton title="Hadi devam" onPress={close} style={styles.primary} />
          )}
          {!expanded && (
            <Pressable onPress={close} accessibilityRole="button" style={styles.later}>
              <ThemedText type="smallBold" style={styles.laterText}>
                Sonra bakarım
              </ThemedText>
            </Pressable>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  scroll: {
    alignItems: 'center',
    flexGrow: 1,
  },
  flagNumber: {
    position: 'absolute',
    width: 80,
    textAlign: 'center',
    fontFamily: FontFamily.heading,
    color: Art.peach,
  },
  closeButton: {
    position: 'absolute',
    right: ScreenPadding,
  },
  sheet: {
    flexGrow: 1,
    marginTop: -70,
    paddingTop: 26,
    paddingHorizontal: ScreenPadding,
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
  },
  center: {
    textAlign: 'center',
  },
  sheetTitle: {
    fontSize: 32,
    lineHeight: 37,
  },
  sheetSubtitle: {
    marginTop: 6,
    marginBottom: 18,
  },
  list: {
    gap: 10,
  },
  primary: {
    marginTop: 22,
  },
  later: {
    minHeight: 46,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  laterText: {
    textDecorationLine: 'underline',
  },
});
