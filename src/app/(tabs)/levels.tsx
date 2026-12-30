import { Link, router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MountainScene, SCENE_HEIGHT, SCENE_WIDTH, STAGE_POINTS } from '@/components/art/mountain-scene';
import { PillButton } from '@/components/buttons';
import { Card } from '@/components/card';
import { ProgressBar } from '@/components/climb-progress';
import { Icon } from '@/components/icon';
import { useNavInset } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { Art, FontFamily, MaxContentWidth, Radius, ScreenPadding, Spacing } from '@/constants/theme';
import { useLevel } from '@/context/level-context';
import { useProgress } from '@/context/progress-context';
import { useThemeMode } from '@/context/theme-mode-context';
import { getLevelInfo, getWordsByLevel, wordId } from '@/data/words';
import { getClimb, WORDS_PER_STAGE } from '@/lib/climb';

export default function LevelsScreen() {
  const { scheme, colors: theme } = useThemeMode();
  const { level } = useLevel();
  const { known, saved, isKnown } = useProgress();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const navInset = useNavInset();

  const climb = getClimb(known.length);
  const info = getLevelInfo(level);

  // Sahne tasarımda 390px genişlikte; ekrana göre ölçekle.
  const sceneWidth = Math.min(width, MaxContentWidth);
  const scale = sceneWidth / SCENE_WIDTH;

  // Sıradaki seviyede gelecek kelimeler: önündeki kelimeleri öğrendikten sonraki ilk üçü (sadece baş harfleri).
  const upcoming = getWordsByLevel(level)
    .filter((w) => !isKnown(wordId(w)))
    .slice(climb.remaining, climb.remaining + 3);

  return (
    <ScrollView
      style={{ backgroundColor: Art.navy }}
      contentContainerStyle={[styles.content, { paddingBottom: navInset }]}
      showsVerticalScrollIndicator={false}>
      <View style={{ width: sceneWidth, height: SCENE_HEIGHT * scale }}>
        <MountainScene scheme={scheme} />

        <View style={[styles.header, { top: insets.top + 8 }]}>
          <View style={styles.flex}>
            <ThemedText type="title" style={{ color: scheme === 'dark' ? Art.white : Art.navy }}>
              Seviyeler
            </ThemedText>
            <ThemedText type="small" style={{ color: scheme === 'dark' ? '#e4e0ee' : Art.navy }}>
              Tırmandıkça yeni kelimeler açılır
            </ThemedText>
          </View>
          <Link href="/duzey" asChild>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`İngilizce düzeyin ${info.range}. Değiştir`}
              style={({ pressed }) => [styles.levelChip, pressed && styles.pressed]}>
              <ThemedText type="label" style={{ color: Art.navy }}>
                {info.range}
              </ThemedText>
              <Icon name="chevronRight" size={14} color={Art.navy} strokeWidth={2.8} />
            </Pressable>
          </Link>
        </View>

        {STAGE_POINTS.map((point, i) => {
          // i=0 önceki seviye, i=1 şu anki, i>=2 kilitli seviyeler
          const stage = climb.stage - 1 + i;
          if (stage < 1) return null;
          return (
            <StageNode
              key={stage}
              stage={stage}
              state={i === 0 ? 'done' : i === 1 ? 'current' : 'locked'}
              x={point.x * scale}
              y={point.y * scale}
            />
          );
        })}

        <View
          style={[
            styles.hereBubble,
            { left: (STAGE_POINTS[1].x + 46) * scale, top: (STAGE_POINTS[1].y - 16) * scale },
          ]}>
          <ThemedText type="label" style={{ color: Art.navy }}>
            Buradasın
          </ThemedText>
        </View>
      </View>

      {/* Sıradaki seviye kartı (tasarım: Seviyeler alt kartı) */}
      <View style={[styles.cards, { marginTop: -66 * scale, width: sceneWidth }]}>
        <Card style={styles.nextCard}>
          <View style={styles.nextTop}>
            <Icon name="lock" size={24} color={theme.text} />
            <ThemedText type="subtitle" style={styles.flex}>
              Seviye {climb.stage + 1}
            </ThemedText>
            <ThemedText type="smallBold">
              {climb.done}/{WORDS_PER_STAGE}
            </ThemedText>
          </View>
          <ProgressBar value={climb.done} max={WORDS_PER_STAGE} />
          <ThemedText type="small" themeColor="textSecondary">
            Kilidi açmak için {climb.remaining} kelimeye daha “Biliyorum” de
          </ThemedText>

          {upcoming.length > 0 && (
            <>
              <View style={styles.teasers} accessibilityLabel="Sıradaki seviyede açılacak kelimeler">
                {upcoming.map((w) => (
                  <View key={wordId(w)} style={[styles.teaser, { backgroundColor: theme.surfaceSoft }]}>
                    <ThemedText type="wordRow">{w.word.charAt(0).toUpperCase()}</ThemedText>
                    {Array.from({ length: 5 }, (_, i) => (
                      <View key={i} style={styles.teaserDot} />
                    ))}
                  </View>
                ))}
              </View>
              <ThemedText type="small" themeColor="textSecondary">
                ve {WORDS_PER_STAGE - upcoming.length} kelime daha seni bekliyor
              </ThemedText>
            </>
          )}
        </Card>

        <View style={[styles.listCard, { backgroundColor: theme.accent }]}>
          <View style={styles.flex}>
            <ThemedText type="subtitle" style={{ color: theme.onAccent }}>
              Listende {saved.length} kelime var
            </ThemedText>
            <ThemedText type="small" style={{ color: theme.onAccent }}>
              Toplam {known.length} kelime biliyorsun
            </ThemedText>
          </View>
          <PillButton
            title="Aç"
            size="sm"
            variant="surface"
            accessibilityLabel="Kelimeler listesini aç"
            onPress={() => router.navigate('/words')}
          />
        </View>
      </View>
    </ScrollView>
  );
}

type StageNodeProps = {
  stage: number;
  state: 'done' | 'current' | 'locked';
  /** Düğümün merkezi (ekran koordinatlarında) */
  x: number;
  y: number;
};

function StageNode({ stage, state, x, y }: StageNodeProps) {
  const size = state === 'current' ? 76 : 60;
  const label =
    state === 'done'
      ? `Seviye ${stage}, tamamlandı`
      : state === 'current'
        ? `Seviye ${stage}, buradasın`
        : `Seviye ${stage}, kilitli`;

  return (
    <View
      accessible
      accessibilityLabel={label}
      style={[
        styles.node,
        { width: size, height: size, left: x - size / 2, top: y - size / 2 },
        state === 'done' && styles.nodeDone,
        state === 'current' && styles.nodeCurrent,
        state === 'locked' && styles.nodeLocked,
      ]}>
      <ThemedText
        style={[
          styles.nodeText,
          { color: state === 'done' ? Art.white : Art.navy, fontSize: state === 'current' ? 30 : 24 },
        ]}>
        {stage}
      </ThemedText>
      {state === 'locked' && (
        <View style={styles.lockBadge}>
          <Icon name="lock" size={17} color={Art.white} strokeWidth={2.4} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
  },
  flex: {
    flex: 1,
  },
  header: {
    position: 'absolute',
    left: ScreenPadding,
    right: ScreenPadding,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.three,
  },
  levelChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginTop: 6,
    paddingLeft: 12,
    paddingRight: 8,
    paddingVertical: 6,
    borderRadius: Radius.chip,
    backgroundColor: Art.white,
  },
  pressed: {
    opacity: 0.7,
  },
  node: {
    position: 'absolute',
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nodeDone: {
    borderWidth: 4,
    borderColor: Art.white,
    backgroundColor: Art.navy,
  },
  nodeCurrent: {
    borderWidth: 6,
    borderColor: Art.white,
    backgroundColor: Art.peach,
    // Tasarımdaki dış hale (box-shadow: 0 0 0 7px #ffffff66)
    shadowColor: Art.white,
    shadowOpacity: 0.7,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 0 },
  },
  nodeLocked: {
    borderWidth: 3,
    borderColor: Art.navy,
    backgroundColor: '#fbeef0',
  },
  nodeText: {
    fontFamily: FontFamily.heading,
    lineHeight: 34,
  },
  lockBadge: {
    position: 'absolute',
    right: -10,
    bottom: -8,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Art.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hereBubble: {
    position: 'absolute',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 16,
    backgroundColor: Art.white,
  },
  cards: {
    paddingHorizontal: ScreenPadding,
    gap: 14,
  },
  nextCard: {
    paddingTop: 18,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderRadius: 30,
    gap: 12,
  },
  nextTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  teasers: {
    flexDirection: 'row',
    gap: 8,
  },
  teaser: {
    flex: 1,
    height: 48,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  teaserDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#a09bb0',
  },
  listCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingVertical: 16,
    paddingLeft: 20,
    paddingRight: 14,
    borderRadius: Radius.row,
  },
});
