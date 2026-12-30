import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { WordBanner } from '@/components/art/word-banner';
import { IconButton, PillButton } from '@/components/buttons';
import { Card } from '@/components/card';
import { ScreenBackground } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { WordFace } from '@/components/word-face';
import { ScreenPadding, Spacing } from '@/constants/theme';
import { useProgress } from '@/context/progress-context';
import { useThemeMode } from '@/context/theme-mode-context';
import { getWordById } from '@/data/words';

/** Listem tekrarı: kelimeyi göster, anlamını tahmin et, sonra aç. */
export default function ReviewScreen() {
  const { scheme } = useThemeMode();
  const insets = useSafeAreaInsets();
  const { saved, markKnown, removeSaved } = useProgress();

  // Başlarken bir kez karıştır; sıralama tekrar boyunca sabit kalsın.
  const [order] = useState(() => shuffle(saved));
  const [pos, setPos] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const done = pos >= order.length;
  const current = done ? undefined : getWordById(order[pos]);

  const next = () => {
    setRevealed(false);
    setPos((p) => p + 1);
  };
  const learned = (id: string) => {
    markKnown(id);
    removeSaved(id);
    next();
  };
  const close = () => (router.canGoBack() ? router.back() : router.replace('/words'));

  return (
    <ScreenBackground>
      <View style={[styles.content, { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 16 }]}>
        <View style={styles.header}>
          <IconButton icon="chevronLeft" accessibilityLabel="Listeye dön" onPress={close} />
          <ThemedText type="title" style={styles.flex}>
            Tekrar
          </ThemedText>
          {!done && (
            <ThemedText type="smallBold" themeColor="textSecondary">
              {pos + 1} / {order.length}
            </ThemedText>
          )}
        </View>

        {done || !current ? (
          <Card style={[styles.card, styles.doneCard]}>
            <ThemedText type="title" style={styles.center}>
              Tekrar bitti!
            </ThemedText>
            <ThemedText themeColor="textSecondary" style={styles.center}>
              Öğrendiklerini “Artık biliyorum” ile işaretledin; dağda o kadar adım ilerledin.
            </ThemedText>
            <PillButton title="Listeye dön" onPress={close} />
          </Card>
        ) : (
          <>
            <Card style={styles.card}>
              <View style={styles.banner}>
                <WordBanner level={current.level} scheme={scheme} />
              </View>
              <View style={styles.body}>
                <WordFace word={current} showMeaning={revealed} />
                {!revealed && (
                  <ThemedText themeColor="textSecondary" style={[styles.center, styles.hint]}>
                    Anlamını hatırlıyor musun?
                  </ThemedText>
                )}
              </View>
            </Card>

            {revealed ? (
              <View style={styles.actions}>
                <PillButton title="Sonraki" variant="surface" onPress={next} style={styles.flex} />
                <PillButton
                  title="Artık biliyorum"
                  icon="check"
                  onPress={() => learned(order[pos])}
                  style={styles.flex}
                />
              </View>
            ) : (
              <PillButton title="Anlamını göster" variant="accent" onPress={() => setRevealed(true)} />
            )}
          </>
        )}
      </View>
    </ScreenBackground>
  );
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingHorizontal: ScreenPadding,
    gap: 14,
  },
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  card: {
    flex: 1,
  },
  doneCard: {
    justifyContent: 'center',
    gap: Spacing.three,
    padding: Spacing.four,
  },
  banner: {
    height: 110,
  },
  body: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing.four,
    gap: Spacing.three,
  },
  center: {
    textAlign: 'center',
  },
  hint: {
    marginTop: Spacing.two,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
});
