import {
  Figtree_500Medium,
  Figtree_600SemiBold,
  Figtree_700Bold,
} from "@expo-google-fonts/figtree";
import {
  Outfit_500Medium,
  Outfit_600SemiBold,
} from "@expo-google-fonts/outfit";
import { useFonts } from "expo-font";
import {
  DarkTheme,
  DefaultTheme,
  router,
  Stack,
  ThemeProvider,
} from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect, useRef } from "react";
import { StyleSheet } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import { SplashOverlay } from "@/components/splash-overlay";
import { LevelProvider } from "@/context/level-context";
import { ProgressProvider, useProgress } from "@/context/progress-context";
import { ThemeModeProvider, useThemeMode } from "@/context/theme-mode-context";
import { getClimb } from "@/lib/climb";
import { loadJSON, saveJSON, StorageKeys } from "@/lib/storage";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  // Fontlar yüklenene kadar hiçbir şey çizmiyoruz; splash ekranı açık kalıyor.
  // Anahtar adları (Figtree_500Medium...) theme.ts'teki FontFamily değerleriyle aynı.
  const [fontsLoaded, fontError] = useFonts({
    Figtree_500Medium,
    Figtree_600SemiBold,
    Figtree_700Bold,
    Outfit_500Medium,
    Outfit_600SemiBold,
  });

  if (!fontsLoaded && !fontError) {
    return null;
  }

  // Provider'lar Angular'daki root seviyesindeki servisler gibi: altındaki her ekran kullanabilir.
  return (
    // GestureHandlerRootView: kaydırma (swipe) gibi jestlerin çalışması için en dışta olmalı.
    <GestureHandlerRootView style={styles.root}>
      <ThemeModeProvider>
        <LevelProvider>
          <ProgressProvider>
            <AppShell />
          </ProgressProvider>
        </LevelProvider>
      </ThemeModeProvider>
    </GestureHandlerRootView>
  );
}

function AppShell() {
  const { scheme, colors } = useThemeMode();
  const base = scheme === "dark" ? DarkTheme : DefaultTheme;

  return (
    <ThemeProvider
      value={{
        ...base,
        colors: {
          ...base.colors,
          background: colors.backgroundTop,
          card: colors.surface,
          text: colors.text,
          primary: colors.primary,
          border: "transparent",
        },
      }}
    >
      <StatusBar style={scheme === "dark" ? "light" : "dark"} />

      {/* Kök Stack: sekmeler en altta, diğer ekranlar onların üstüne açılır. */}
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.backgroundTop },
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="duzey" />
        <Stack.Screen name="review" />
        <Stack.Screen name="settings" />
        <Stack.Screen name="unlocked" options={{ presentation: "modal" }} />
      </Stack>

      <LevelUpWatcher />
      <SplashOverlay />
    </ThemeProvider>
  );
}

/**
 * "Bildiklerim" sayısı yeni bir seviyeye ulaşınca "Seviye N açıldı!" ekranını açar.
 * Hangi seviyenin kutlandığını kaydediyoruz: aynı kutlama iki kez çıkmasın,
 * bir kelimeyi geri alıp tekrar işaretleyince de yeniden çıkmasın.
 */
function LevelUpWatcher() {
  const { known } = useProgress();
  const { stage } = getClimb(known.length);
  const celebrated = useRef<number | null>(null);

  useEffect(() => {
    if (celebrated.current === null) {
      // İlk açılış: mevcut seviyeyi "kutlanmış" say (eski ilerleme için kutlama çıkmasın).
      celebrated.current =
        loadJSON<number | null>(StorageKeys.celebratedStage, null) ?? stage;
      saveJSON(StorageKeys.celebratedStage, celebrated.current);
      return;
    }
    if (stage > celebrated.current) {
      celebrated.current = stage;
      saveJSON(StorageKeys.celebratedStage, stage);
      router.push({ pathname: "/unlocked", params: { stage: String(stage) } });
    }
  }, [stage]);

  return null;
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
