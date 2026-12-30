import { router } from 'expo-router';

import { IconButton } from './buttons';

/** Dişli butonu: Ayarlar ekranını açar (düzey, tema, kaynaklar). */
export function SettingsButton({ variant = 'surface' }: { variant?: 'surface' | 'header' }) {
  return (
    <IconButton
      icon="settings"
      accessibilityLabel="Ayarlar"
      variant={variant}
      size={48}
      onPress={() => router.push('/settings')}
    />
  );
}
