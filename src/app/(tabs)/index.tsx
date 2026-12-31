import { Link, router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { LogoMark } from '@/components/art/logo-mark';
import { WordBanner } from '@/components/art/word-banner';
import { IconButton, PillButton } from '@/components/buttons';
import { Card } from '@/components/card';
import { ClimbStops } from '@/components/climb-progress';
import { Icon } from '@/components/icon';
import { ScreenBackground, useNavInset } from '@/components/screen';
import { SettingsButton } from '@/components/settings-button';
import { SwipeCard, type SwipeDirection } from '@/components/swipe-card';
import { ThemedText } from '@/components/themed-text';
import { WordFace } from '@/components/word-face';
import { Radius, ScreenPadding, Spacing } from '@/constants/theme';
import { useLevel } from '@/context/level-context';
import { useProgress } from '@/context/progress-context';
import { useThemeMode } from '@/context/theme-mode-context';
import { getLevelInfo, getWordsByLevel, wordId, type Level } from '@/data/words';
import { getClimb } from '@/lib/climb';

export default function HomeScreen() {
  const { level } = useLevel();
  const { known } = useProgress();
  const { scheme, colors: theme } = useThemeMode();
  const insets = useSafeAreaInsets();
  const navInset = useNavInset();
  const climb = getClimb(known.length);
  const info = getLevelInfo(level);

  return (
    <ScreenBackground>
      <View style={[styles.content, { paddingTop: insets.top + 12, paddingBottom: navInset }]}>
        <View style={styles.header}>
          <View style={styles.flex}>
            {/* Yatay logo: sembol + yazı (assets/brand/logo-horizontal.svg ile aynı düzen) */}
            <View style={styles.brand} accessible accessibilityRole="header" accessibilityLabel="Kelimeliste">
              <LogoMark size={36} dark={scheme === 'dark'} />
              <ThemedText type="title" style={styles.brandText}>
                Kelimeliste
              </ThemedText>
            </View>
          </View>
          <SettingsButton />
        </View>

        {/* Seviye kartı: 10 duraklı patika. Her "Biliyorum" bir adım. */}
        <Card style={styles.progressCard}>
          <View style={styles.progressTop}>
            <ThemedText type="subtitle" style={styles.flex}>
              Seviye {climb.stage}
            </ThemedText>
            {/* Angular'daki routerLink="/duzey" karşılığı */}
            <Link href="/duzey" asChild>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`İngilizce düzeyin ${info.range}. Değiştir`}
                hitSlop={6}
                style={({ pressed }) => [
                  styles.levelChip,
                  { backgroundColor: theme.accent },
                  pressed && styles.pressed,
                ]}>
                <ThemedText type="label" style={{ color: theme.onAccent }}>
                  {info.range}
                </ThemedText>
                <Icon name="chevronRight" size={14} color={theme.onAccent} strokeWidth={2.8} />
              </Pressable>
            </Link>
          </View>
          <ClimbStops done={climb.done} />
          <ThemedText type="small" themeColor="textSecondary">
            Sonraki seviyeye {climb.remaining} kelime kaldı
          </ThemedText>
        </Card>

        {/* key={level}: düzey değişince WordDeck sıfırdan kurulur, index 0'a döner. */}
        <WordDeck key={level} level={level} />
      </View>
    </ScreenBackground>
  );
}

function WordDeck({ level }: { level: Level }) {
  const { scheme } = useThemeMode();
  const { isKnown, isSaved, markKnown, toggleSaved } = useProgress();
  const [index, setIndex] = useState(0);
  // Kart animasyonu için: yeni kelime hangi yönden gelsin, kaçıncı geçiş (her geçişte kart yeniden çizilir).
  const [enterFrom, setEnterFrom] = useState<SwipeDirection | 0>(0);
  const [turn, setTurn] = useState(0);

  // "Biliyorum" denen kelimeler öneriden çıkar.
  const words = getWordsByLevel(level).filter((w) => !isKnown(wordId(w)));

  if (words.length === 0) {
    return (
      <Card style={[styles.wordCard, styles.empty]}>
        <ThemedText type="subtitle" style={styles.center}>
          Bu düzeydeki bütün kelimeleri biliyorsun!
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary" style={styles.center}>
          Yanlışlıkla işaretlediklerini Kelimeler › Bildiklerim’den geri alabilirsin.
        </ThemedText>
        <PillButton title="Düzeyi değiştir" onPress={() => router.push('/duzey')} />
      </Card>
    );
  }

  // Liste kısalınca (Biliyorum) index taşmasın diye modulo.
  const position = index % words.length;
  const current = words[position];
  const id = wordId(current);
  const inList = isSaved(id);

  // İlk kelimeden geriye gidilmez (sona sarmasın).
  const canGoBack = position > 0;

  // Kaydırma da oklar da buradan geçer: 1 = sonraki, -1 = önceki.
  const go = (direction: SwipeDirection) => {
    if (direction === -1 && !canGoBack) return;
    setEnterFrom(direction);
    setTurn((t) => t + 1);
    setIndex((i) => (i + direction + words.length) % words.length);
  };
  // Kelime listeden çıkınca aynı index zaten bir sonrakini gösterir; index'i değiştirmiyoruz.
  const know = () => {
    setEnterFrom(1);
    markKnown(id);
  };

  return (
    <>
      {/* key değişince kart sıfırdan çizilir ve yandan kayarak gelir. */}
      <SwipeCard
        key={`${id}:${turn}`}
        enterFrom={enterFrom}
        canGoBack={canGoBack}
        onSwipe={go}
        style={styles.wordCard}>
        <Card style={styles.wordCard}>
          <View style={styles.banner}>
            <WordBanner level={level} scheme={scheme} />
          </View>
          <View style={styles.wordBody}>
            <WordFace word={current} />
          </View>
          <View style={styles.pager}>
            <IconButton
              icon="chevronLeft"
              variant="soft"
              accessibilityLabel="Önceki kelime"
              disabled={!canGoBack}
              onPress={() => go(-1)}
            />
            <ThemedText type="label" themeColor="textSecondary">
              {position + 1} / {words.length}
            </ThemedText>
            <IconButton
              icon="chevronRight"
              variant="soft"
              accessibilityLabel="Sonraki kelime"
              onPress={() => go(1)}
            />
          </View>
        </Card>
      </SwipeCard>

      <View style={styles.actions}>
        <PillButton
          title={inList ? 'Listende' : 'Listeme ekle'}
          icon={inList ? 'bookmarkFilled' : 'bookmark'}
          variant={inList ? 'accent' : 'surface'}
          onPress={() => toggleSaved(id)}
          style={styles.flex}
        />
        <PillButton title="Biliyorum" icon="check" onPress={know} style={styles.flex} />
      </View>
    </>
  );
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
    gap: Spacing.three,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brandText: {
    // Logodaki gibi biraz daha sıkı harf aralığı
    letterSpacing: -0.3,
  },
  progressCard: {
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: Radius.row,
    gap: 10,
  },
  progressTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  levelChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    paddingLeft: 12,
    paddingRight: 8,
    paddingVertical: 5,
    borderRadius: Radius.chip,
  },
  pressed: {
    opacity: 0.7,
  },
  wordCard: {
    flex: 1,
  },
  banner: {
    height: 92,
  },
  wordBody: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
  },
  pager: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  empty: {
    justifyContent: 'center',
    gap: Spacing.three,
    padding: Spacing.four,
  },
  center: {
    textAlign: 'center',
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
});
