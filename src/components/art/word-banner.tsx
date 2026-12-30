import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';

import { Art, type ColorScheme } from '@/constants/theme';
import type { Level } from '@/data/words';

import { cloudPath, flagPath, pinePath } from './shapes';

/**
 * Kelime kartının üstündeki manzara şeridi.
 * Açık temada gökyüzü düzeye göre değişir (A sabah, B öğle, C akşam); koyu temada gece.
 */
const SKY: Record<Level, [string, string]> = {
  A: ['#fdeedd', '#f9c9b2'],
  B: ['#fbdcc4', '#f3ab98'],
  C: ['#8f94c4', '#f4bfb4'],
};
const NIGHT_SKY: [string, string] = ['#2b3463', '#7d7fb8'];

const STARS = [
  [24, 14],
  [118, 22],
  [150, 10],
  [268, 16],
  [300, 40],
  [92, 46],
  [330, 12],
];

export function WordBanner({ level, scheme }: { level: Level; scheme: ColorScheme }) {
  const night = scheme === 'dark';
  const [top, bottom] = night ? NIGHT_SKY : SKY[level];
  const id = `banner-sky-${night ? 'night' : level}`;

  return (
    <Svg width="100%" height="100%" viewBox="0 0 350 110" preserveAspectRatio="xMidYMax slice">
      <Defs>
        <LinearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={top} />
          <Stop offset="1" stopColor={bottom} />
        </LinearGradient>
      </Defs>
      <Path d="M-20 0H370V110H-20Z" fill={`url(#${id})`} />

      {night || level === 'C' ? (
        <>
          {STARS.map(([x, y]) => (
            <Circle key={`${x}-${y}`} cx={x} cy={y} r={1.4} fill={Art.white} opacity={0.85} />
          ))}
          <Circle cx={58} cy={34} r={13} fill="#fdeed6" />
          <Circle cx={53} cy={30} r={2.5} fill={Art.peach} />
          <Circle cx={63} cy={38} r={3.2} fill={Art.peach} />
        </>
      ) : (
        <>
          <Circle cx={58} cy={38} r={18} fill={Art.cream} />
          <Circle cx={58} cy={38} r={12} fill={Art.peach} />
          <Path d={cloudPath(236, 36, 1.3)} fill={Art.cream} />
        </>
      )}

      <Path d="M-10 110C14 70 50 62 96 92L120 110Z" fill={Art.sage} />
      <Path d="M360 76C330 66 296 84 276 110H360Z" fill={Art.sageDark} />
      <Path d="M86 110C140 84 168 30 200 30C232 30 262 84 318 110Z" fill={Art.coral} />
      <Path d="M200 30C232 30 262 84 318 110H254C258 84 228 56 200 30Z" fill={Art.coralDark} />
      <Path
        d="M150 104C196 104 214 90 196 78C180 68 186 50 200 34"
        fill="none"
        stroke={Art.white}
        strokeWidth={2.5}
        strokeDasharray="0.5 6"
        strokeLinecap="round"
      />
      <Path d="M200 30V12" stroke={Art.navy} strokeWidth={2.5} strokeLinecap="round" />
      <Path d={flagPath(200, 11, 0.7)} fill={Art.navy} />
      <Path d="M-10 102C80 92 200 106 360 96V112H-10Z" fill={Art.navy} />
      <Path d={pinePath(30, 104, 36)} fill={Art.navy} />
      <Path d={pinePath(52, 106, 26)} fill={Art.navy} />
      <Path d={pinePath(326, 102, 32)} fill={Art.navy} />
    </Svg>
  );
}
