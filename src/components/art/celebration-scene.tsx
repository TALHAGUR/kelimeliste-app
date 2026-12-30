import Svg, { Circle, Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

import { Art, type ColorScheme } from '@/constants/theme';

import { cloudPath, seeded } from './shapes';

export const CELEBRATION_WIDTH = 390;
export const CELEBRATION_HEIGHT = 400;
/** Bayrağın üstündeki seviye numarasının merkezi (390x400 koordinatlarında). */
export const CELEBRATION_NUMBER = { x: 244, y: 110 };

const rand = seeded(42);
const CONFETTI_COLORS = [Art.peach, Art.sageDark, Art.navy, Art.coral, Art.white];
const CONFETTI = Array.from({ length: 44 }, () => {
  // Ortadaki daireyi (güneşi) boş bırak
  let x = 0;
  let y = 0;
  do {
    x = Math.round(rand() * 380) + 4;
    y = Math.round(rand() * 220) + 10;
  } while (Math.hypot(x - 195, y - 150) < 100);
  return {
    x,
    y,
    w: [6, 8, 10][Math.floor(rand() * 3)],
    h: [5, 7, 12][Math.floor(rand() * 3)],
    rotate: Math.round(rand() * 90),
    color: CONFETTI_COLORS[Math.floor(rand() * CONFETTI_COLORS.length)],
  };
});

/** "Seviye N açıldı!" ekranının üstündeki konfetili zirve çizimi (tasarım: SeviyeAcildi). */
export function CelebrationScene({ scheme }: { scheme: ColorScheme }) {
  const night = scheme === 'dark';

  return (
    <Svg
      width="100%"
      height="100%"
      viewBox={`0 0 ${CELEBRATION_WIDTH} ${CELEBRATION_HEIGHT}`}
      preserveAspectRatio="xMidYMax slice">
      <Defs>
        <LinearGradient id={night ? 'party-night' : 'party-day'} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={night ? '#3b4570' : '#f7b19f'} />
          <Stop offset="1" stopColor={night ? '#8f94c4' : '#fdeedd'} />
        </LinearGradient>
        <LinearGradient id="party-mountain" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={Art.coral} />
          <Stop offset="1" stopColor={Art.coralLight} />
        </LinearGradient>
      </Defs>
      <Path d="M-20 0H410V400H-20Z" fill={`url(#${night ? 'party-night' : 'party-day'})`} />
      <Circle cx={195} cy={150} r={128} fill="#fdeedd" opacity={night ? 0.25 : 0.55} />
      <Circle cx={195} cy={150} r={98} fill={night ? '#fdeed6' : Art.cream} />

      {CONFETTI.map((c, i) => (
        <Rect
          key={i}
          x={c.x - c.w / 2}
          y={c.y - c.h / 2}
          width={c.w}
          height={c.h}
          rx={2}
          fill={c.color}
          transform={`rotate(${c.rotate} ${c.x} ${c.y})`}
        />
      ))}

      <Path d="M-10 330C30 250 70 240 110 290L170 360V400H-10Z" fill={Art.sage} />
      <Path d="M400 290C360 230 316 250 270 320V400H400Z" fill={Art.sageDark} />
      <Path d="M20 400C90 350 140 226 195 226C250 226 300 350 370 400Z" fill="url(#party-mountain)" />
      <Path d="M195 226C250 226 300 350 370 400H250C260 340 226 290 195 226Z" fill={Art.coralDark} />

      {/* Zirvedeki büyük bayrak; numara ekranda bunun üstüne yazılıyor */}
      <Path d="M195 228V74" stroke={Art.navy} strokeWidth={6} strokeLinecap="round" />
      <Path d="M198 76C228 62 250 92 292 76V142C250 158 228 128 198 142Z" fill={Art.navy} />

      <Path d={cloudPath(14, 300, 2.8)} fill={Art.white} opacity={night ? 0.5 : 1} />
      <Path d={cloudPath(292, 276, 2.6)} fill={Art.white} opacity={night ? 0.5 : 1} />
    </Svg>
  );
}
