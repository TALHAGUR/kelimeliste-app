import Constants from 'expo-constants';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { LevelArt } from '@/components/art/level-art';
import { IconButton } from '@/components/buttons';
import { Card } from '@/components/card';
import { Icon, type IconName } from '@/components/icon';
import { ScreenBackground } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { HOME } from '@/constants/routes';
import { Art, Radius, ScreenPadding, Spacing } from '@/constants/theme';
import { useLevel } from '@/context/level-context';
import { useThemeMode, type ThemePreference } from '@/context/theme-mode-context';
import { getWordsByLevel, LEVELS, SOURCES_TEXT } from '@/data/words';

const THEME_OPTIONS: { id: ThemePreference; label: string; icon: IconName }[] = [
  { id: 'light', label: 'Açık', icon: 'sun' },
  { id: 'dark', label: 'Koyu', icon: 'moon' },
  { id: 'system', label: 'Telefona uy', icon: 'phone' },
];

/** Ayarlar: İngilizce düzeyi, tema ve kaynaklar. Seçimler anında kaydedilir. */
export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { colors: theme, preference, setPreference } = useThemeMode();
  const { level, setLevel } = useLevel();

  const close = () => (router.canGoBack() ? router.back() : router.replace(HOME));

  return (
    <ScreenBackground>
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <IconButton icon="chevronLeft" accessibilityLabel="Geri" onPress={close} />
        <ThemedText type="title">Ayarlar</ThemedText>
      </View>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]}
        showsVerticalScrollIndicator={false}>
        {/* --- İngilizce düzeyi --- */}
        <View style={styles.section}>
          <ThemedText type="subtitle">İngilizce düzeyin</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            Ana sayfadaki kelimeler bu düzeyden gelir.
          </ThemedText>
        </View>
        <Card accessibilityRole="radiogroup" accessibilityLabel="İngilizce düzeyin">
          {LEVELS.map((l, i) => {
            const active = l.id === level;
            return (
              <Pressable
                key={l.id}
                onPress={() => setLevel(l.id)}
                accessibilityRole="radio"
                accessibilityState={{ checked: active }}
                accessibilityLabel={`${l.range}, ${l.title}`}
                style={({ pressed }) => [
                  styles.levelRow,
                  i > 0 && { borderTopWidth: 1, borderTopColor: theme.surfaceSoft },
                  pressed && styles.pressed,
                ]}>
                <View style={styles.thumb}>
                  <LevelArt level={l.id} />
                </View>
                <View style={styles.flex}>
                  <View style={styles.levelTitle}>
                    <View style={styles.chip}>
                      <ThemedText type="label" style={{ color: Art.navy }}>
                        {l.range}
                      </ThemedText>
                    </View>
                    <ThemedText type="label" themeColor="textSecondary">
                      {getWordsByLevel(l.id).length} kelime
                    </ThemedText>
                  </View>
                  <ThemedText type="smallBold" style={styles.levelName}>
                    {l.title}
                  </ThemedText>
                  <ThemedText type="small" themeColor="textSecondary" numberOfLines={1}>
                    {l.description}
                  </ThemedText>
                </View>
                {active ? (
                  <View style={[styles.radio, { backgroundColor: theme.primary }]}>
                    <Icon name="check" size={17} color={theme.onPrimary} strokeWidth={3} />
                  </View>
                ) : (
                  <View style={[styles.radio, styles.radioOff, { borderColor: theme.radioOff }]} />
                )}
              </Pressable>
            );
          })}
        </Card>

        {/* --- Görünüm --- */}
        <View style={styles.section}>
          <ThemedText type="subtitle">Görünüm</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            “Telefona uy” seçiliyken telefonun açık/koyu ayarını takip eder.
          </ThemedText>
        </View>
        <Card style={styles.themeCard} accessibilityRole="radiogroup" accessibilityLabel="Tema">
          {THEME_OPTIONS.map((o) => {
            const active = o.id === preference;
            const color = active ? theme.onAccent : theme.text;
            return (
              <Pressable
                key={o.id}
                onPress={() => setPreference(o.id)}
                accessibilityRole="radio"
                accessibilityState={{ checked: active }}
                style={({ pressed }) => [
                  styles.themeOption,
                  { backgroundColor: active ? theme.accent : theme.surfaceSoft },
                  pressed && styles.pressed,
                ]}>
                <Icon name={o.icon} size={24} color={color} />
                <ThemedText type="smallBold" style={{ color }}>
                  {o.label}
                </ThemedText>
              </Pressable>
            );
          })}
        </Card>

        {/* --- Hakkında --- */}
        <View style={styles.section}>
          <ThemedText type="subtitle">Kaynaklar</ThemedText>
        </View>
        <Card style={styles.aboutCard}>
          <ThemedText type="small" themeColor="textSecondary">
            {SOURCES_TEXT}
          </ThemedText>
          <ThemedText type="label" themeColor="textSecondary">
            Kelimeliste {Constants.expoConfig?.version ?? ''}
          </ThemedText>
        </Card>
      </ScrollView>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    minWidth: 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: ScreenPadding,
    paddingBottom: 8,
  },
  content: {
    paddingHorizontal: ScreenPadding,
    gap: 12,
  },
  section: {
    marginTop: Spacing.three,
    paddingHorizontal: 4,
    gap: 2,
  },
  pressed: {
    opacity: 0.8,
  },
  levelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 12,
  },
  thumb: {
    width: 64,
    height: 64,
    borderRadius: 18,
    overflow: 'hidden',
  },
  levelTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: Radius.chip,
    backgroundColor: Art.peach,
  },
  levelName: {
    marginTop: 4,
  },
  radio: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOff: {
    borderWidth: 2,
  },
  themeCard: {
    flexDirection: 'row',
    gap: 8,
    padding: 8,
  },
  themeOption: {
    flex: 1,
    minHeight: 76,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  aboutCard: {
    padding: 18,
    gap: 10,
  },
});
