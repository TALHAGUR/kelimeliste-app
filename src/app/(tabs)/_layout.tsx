import { Redirect } from 'expo-router';
import { TabList, TabSlot, TabTrigger, Tabs, type TabListProps, type TabTriggerSlotProps } from 'expo-router/ui';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon, type IconName } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { HOME } from '@/constants/routes';
import { NavHeight, Radius, ScreenPadding } from '@/constants/theme';
import { useLevel } from '@/context/level-context';
import { useTheme } from '@/hooks/use-theme';

/**
 * Sekmeler: tasarımdaki yüzen beyaz alt menü.
 * expo-router/ui'daki "headless" Tabs: davranışı router veriyor, görünümü tamamen biz çiziyoruz.
 */
export default function TabsLayout() {
  const { hasChosen } = useLevel();

  // İlk açılış: önce İngilizce düzeyini sor.
  if (!hasChosen) {
    return <Redirect href="/duzey" />;
  }

  return (
    <Tabs style={styles.flex}>
      <TabSlot style={styles.flex} />
      <TabList asChild>
        <BottomNav>
          <TabTrigger name="index" href={HOME} asChild>
            <NavButton icon="home">Ana sayfa</NavButton>
          </TabTrigger>
          <TabTrigger name="levels" href="/levels" asChild>
            <NavButton icon="mountain">Seviyeler</NavButton>
          </TabTrigger>
          <TabTrigger name="words" href="/words" asChild>
            <NavButton icon="list">Kelimeler</NavButton>
          </TabTrigger>
        </BottomNav>
      </TabList>
    </Tabs>
  );
}

function BottomNav({ children, style, ...rest }: TabListProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      {...rest}
      style={[
        styles.nav,
        {
          bottom: Math.max(insets.bottom, 12),
          backgroundColor: theme.nav,
          shadowColor: theme.shadow,
        },
      ]}>
      {children}
    </View>
  );
}

type NavButtonProps = Omit<TabTriggerSlotProps, 'ref' | 'children'> &
  Pick<ComponentProps<typeof Pressable>, 'ref'> & {
    icon: IconName;
    children: string;
  };

function NavButton({ icon, children, isFocused, ...props }: NavButtonProps) {
  const theme = useTheme();
  const color = isFocused ? theme.onAccent : theme.navInactive;

  return (
    <Pressable
      {...props}
      accessibilityRole="tab"
      accessibilityState={{ selected: !!isFocused }}
      style={({ pressed }) => [
        styles.navButton,
        isFocused && { backgroundColor: theme.accent },
        pressed && styles.pressed,
      ]}>
      <Icon name={icon} size={24} color={color} />
      <ThemedText type="label" style={[styles.navLabel, { color }]}>
        {children}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  nav: {
    position: 'absolute',
    left: ScreenPadding,
    right: ScreenPadding,
    height: NavHeight,
    padding: 8,
    borderRadius: 30,
    flexDirection: 'row',
    gap: 4,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    elevation: 8,
  },
  navButton: {
    flex: 1,
    borderRadius: Radius.row - 2,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  navLabel: {
    fontSize: 13,
  },
  pressed: {
    opacity: 0.7,
  },
});
