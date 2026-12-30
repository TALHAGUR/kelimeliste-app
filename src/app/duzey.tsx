import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { LevelArt } from '@/components/art/level-art';
import { PillButton } from '@/components/buttons';
import { Icon } from '@/components/icon';
import { ScreenBackground } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { HOME } from '@/constants/routes';
import { Art, Radius, ScreenPadding } from '@/constants/theme';
import { useLevel } from '@/context/level-context';
import { LEVELS, type Level } from '@/data/words';
import { useTheme } from '@/hooks/use-theme';

/** "Ne kadar İngilizce biliyorsun?" İlk açılışta ve düzey değiştirirken gösterilir. */
export default function DuzeyScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { level, hasChosen, setLevel } = useLevel();
  // Seçim "Devam et"e basana kadar sadece bu ekranda tutulur (Angular'da form state gibi).
  const [selected, setSelected] = useState<Level>(level);

  const confirm = () => {
    setLevel(selected);
    if (hasChosen && router.canGoBack()) {
      router.back();
    } else {
      router.replace(HOME);
    }
  };

  return (
    <ScreenBackground>
      <View style={[styles.content, { paddingTop: insets.top + 18, paddingBottom: insets.bottom + 18 }]}>
        <View style={styles.titleRow}>
          {hasChosen && router.canGoBack() && (
            <Pressable onPress={() => router.back()} hitSlop={10} accessibilityRole="button" accessibilityLabel="Geri">
              <Icon name="chevronLeft" size={28} color={theme.text} />
            </Pressable>
          )}
          <ThemedText type="title" style={styles.flex}>
            Ne kadar İngilizce biliyorsun?
          </ThemedText>
        </View>
        <ThemedText themeColor="textSecondary" style={styles.subtitle}>
          Sana uygun kelimelerle başlayalım.
        </ThemedText>

        <View style={styles.options} accessibilityRole="radiogroup" accessibilityLabel="İngilizce düzeyin">
          {LEVELS.map((l) => {
            const active = l.id === selected;
            return (
              <Pressable
                key={l.id}
                onPress={() => setSelected(l.id)}
                accessibilityRole="radio"
                accessibilityState={{ checked: active }}
                accessibilityLabel={`${l.range}, ${l.title}. ${l.description}`}
                style={({ pressed }) => [
                  styles.option,
                  { backgroundColor: theme.surface },
                  active && { borderColor: theme.ring },
                  pressed && styles.pressed,
                ]}>
                <View style={styles.art}>
                  <LevelArt level={l.id} />
                </View>
                <View style={styles.optionText}>
                  <View style={styles.optionTop}>
                    <View style={styles.chip}>
                      <ThemedText type="smallBold" style={{ color: Art.navy }}>
                        {l.range}
                      </ThemedText>
                    </View>
                    {active ? (
                      <View style={[styles.radio, { backgroundColor: theme.primary }]}>
                        <Icon name="check" size={19} color={theme.onPrimary} strokeWidth={3} />
                      </View>
                    ) : (
                      <View style={[styles.radio, styles.radioOff, { borderColor: theme.radioOff }]} />
                    )}
                  </View>
                  <ThemedText type="subtitle" style={styles.optionTitle}>
                    {l.title}
                  </ThemedText>
                  <ThemedText type="small" themeColor="textSecondary">
                    {l.description}
                  </ThemedText>
                </View>
              </Pressable>
            );
          })}
        </View>

        <PillButton title="Devam et" onPress={confirm} style={styles.button} />
      </View>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingHorizontal: ScreenPadding,
  },
  flex: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
  },
  subtitle: {
    marginTop: 8,
    marginBottom: 20,
  },
  options: {
    flex: 1,
    gap: 14,
  },
  option: {
    flex: 1,
    minHeight: 120,
    maxHeight: 200,
    flexDirection: 'row',
    borderRadius: Radius.card,
    overflow: 'hidden',
    // Seçili kartın lacivert çerçevesi; seçili değilken şeffaf (kart zıplamasın diye hep var)
    borderWidth: 4,
    borderColor: 'transparent',
  },
  pressed: {
    opacity: 0.9,
  },
  art: {
    width: 122,
  },
  optionText: {
    flex: 1,
    minWidth: 0,
    paddingVertical: 14,
    paddingRight: 14,
    paddingLeft: 18,
    justifyContent: 'center',
  },
  optionTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 3,
    borderRadius: Radius.chip,
    backgroundColor: Art.peach,
  },
  radio: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOff: {
    borderWidth: 2,
  },
  optionTitle: {
    marginTop: 10,
  },
  button: {
    marginTop: 22,
  },
});
