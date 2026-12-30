import * as SplashScreen from 'expo-splash-screen';
import { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeOut, ZoomIn } from 'react-native-reanimated';

import { useThemeMode } from '@/context/theme-mode-context';

import { LogoMark } from './art/logo-mark';
import { ThemedText } from './themed-text';

/** Açılış ekranının görünme süresi (ms). Dokununca beklemeden kapanır. */
const SPLASH_DURATION = 3000;

/**
 * Açılış: yerel splash ekranı kapanınca logo büyüyerek gelir, yazı ve slogan belirir,
 * 3 saniye sonra (ya da dokununca) yumuşakça kaybolur.
 */
export function SplashOverlay() {
  const { scheme, colors: theme } = useThemeMode();
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <Animated.View
      exiting={FadeOut.duration(400)}
      style={[
        styles.overlay,
        {
          backgroundColor: theme.backgroundTop,
          experimental_backgroundImage: `linear-gradient(180deg, ${theme.backgroundTop}, ${theme.backgroundBottom})`,
        },
      ]}>
      <Pressable
        style={styles.center}
        accessibilityRole="button"
        accessibilityLabel="Kelimeliste. Geçmek için dokun"
        onPress={() => setVisible(false)}
        onLayout={() => {
          SplashScreen.hideAsync().finally(() => {
            setTimeout(() => setVisible(false), SPLASH_DURATION);
          });
        }}>
        <Animated.View entering={ZoomIn.duration(600).springify()}>
          <LogoMark size={120} dark={scheme === 'dark'} />
        </Animated.View>
        <Animated.View entering={FadeInDown.delay(350).duration(500)}>
          <ThemedText type="title">Kelimeliste</ThemedText>
        </Animated.View>
        <Animated.View entering={FadeIn.delay(800).duration(500)}>
          <ThemedText type="small" themeColor="textSecondary">
            Her yeni kelime bir adım daha ileri!
          </ThemedText>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
    zIndex: 1000,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
});
