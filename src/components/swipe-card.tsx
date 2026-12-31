import type { ReactNode } from 'react';
import { useWindowDimensions, type StyleProp, type ViewStyle } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Animated, {
  FadeInLeft,
  FadeInRight,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

/** -1: önceki kelime, 1: sonraki kelime */
export type SwipeDirection = -1 | 1;

type SwipeCardProps = {
  /** Kart hangi yönden geldi? İlk açılışta 0: animasyon yok. */
  enterFrom: SwipeDirection | 0;
  /** false ise sağa kaydırma (önceki) kabul edilmez, kart yerine döner. */
  canGoBack?: boolean;
  onSwipe: (direction: SwipeDirection) => void;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
};

/**
 * Parmakla sağa/sola kaydırılan kart.
 * Sola kaydır → sonraki, sağa kaydır → önceki. Yeterince kaydırılmazsa yerine yaylanarak döner.
 *
 * Nasıl çalışıyor: kartın konumu bir "shared value"da (x). Hareket UI thread'inde
 * (worklet) hesaplanıyor, böylece React yeniden çizmeden 60 fps akıyor.
 * Kart ekrandan çıkınca JS tarafına haber veriyoruz (scheduleOnRN), o da kelimeyi değiştiriyor.
 * Yeni kelime yeni bir key ile çizildiği için kart sıfırdan, yandan kayarak giriyor.
 */
export function SwipeCard({ enterFrom, canGoBack = true, onSwipe, style, children }: SwipeCardProps) {
  const { width } = useWindowDimensions();
  const x = useSharedValue(0);

  const pan = usePanGesture({
    // Yatayda 12px'den önce başlamaz; dikey hareket 14px'i geçerse vazgeçer (butonlara dokunmak bozulmasın).
    activeOffsetX: [-12, 12],
    failOffsetY: [-14, 14],
    onUpdate: (e) => {
      'worklet';
      x.value = e.translationX;
    },
    onDeactivate: (e) => {
      'worklet';
      const flick = Math.abs(e.velocityX) > 700;
      const far = Math.abs(e.translationX) > width * 0.25;
      // Sola kaydırma (negatif) = sonraki kelime
      const direction: SwipeDirection = (flick ? e.velocityX : e.translationX) < 0 ? 1 : -1;
      if ((!flick && !far) || (direction === -1 && !canGoBack)) {
        x.value = withSpring(0, { damping: 18, stiffness: 220 });
        return;
      }
      x.value = withTiming(-direction * width * 1.1, { duration: 160 }, (finished) => {
        if (finished) {
          scheduleOnRN(onSwipe, direction);
        }
      });
    },
  });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: x.value }, { rotate: `${(x.value / width) * 8}deg` }],
  }));

  const entering =
    enterFrom === 1
      ? FadeInRight.duration(220)
      : enterFrom === -1
        ? FadeInLeft.duration(220)
        : undefined;

  return (
    <GestureDetector gesture={pan}>
      <Animated.View entering={entering} style={[style, animatedStyle]}>
        {children}
      </Animated.View>
    </GestureDetector>
  );
}
