import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';

import { Art } from '@/constants/theme';
import type { Level } from '@/data/words';

import { cloudPath, flagPath, pinePath } from './shapes';

/**
 * Düzey ekranındaki kartların solundaki manzara (tasarım: Duzey).
 * Düzey yükseldikçe bayrak dağda daha yukarıda: A eteklerde, C zirvede.
 */
const SKY: Record<Level, [string, string]> = {
  A: ['#fdeedd', '#f9c9b2'], // sabah
  B: ['#fbdcc4', '#f3ab98'], // öğle
  C: ['#8f94c4', '#f4bfb4'], // akşam
};

const FLAG: Record<Level, { x: number; y: number }> = {
  A: { x: 37, y: 140 },
  B: { x: 63, y: 99 },
  C: { x: 76, y: 49 },
};

export function LevelArt({ level }: { level: Level }) {
  const [top, bottom] = SKY[level];
  const flag = FLAG[level];

  return (
    <Svg width="100%" height="100%" viewBox="0 0 122 164" preserveAspectRatio="xMidYMid slice">
      <Defs>
        <LinearGradient id={`level-sky-${level}`} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={top} />
          <Stop offset="1" stopColor={bottom} />
        </LinearGradient>
      </Defs>
      <Path d="M0 0H122V164H0Z" fill={`url(#level-sky-${level})`} />

      {level === 'A' && (
        <>
          <Circle cx={30} cy={38} r={15} fill={Art.cream} />
          <Circle cx={30} cy={38} r={10} fill={Art.peach} />
        </>
      )}
      {level === 'B' && (
        <>
          <Circle cx={28} cy={60} r={17} fill={Art.cream} />
          <Path d={cloudPath(80, 34, 1.2)} fill={Art.cream} />
        </>
      )}
      {level === 'C' && (
        <>
          <Circle cx={28} cy={34} r={12} fill="#fdeed6" />
          {[
            [52, 18],
            [108, 30],
            [14, 64],
            [104, 62],
          ].map(([x, y]) => (
            <Circle key={`${x}-${y}`} cx={x} cy={y} r={1.5} fill={Art.white} />
          ))}
        </>
      )}

      <Path d="M-6 130C10 92 26 88 44 116V164H-6Z" fill={Art.sage} />
      <Path d="M130 100C112 92 98 108 88 140V164H130Z" fill={Art.sageDark} />
      <Path d="M4 164C34 134 54 48 76 48C96 48 104 120 136 164Z" fill={Art.coral} />
      <Path d="M76 48C96 48 104 120 136 164H98C100 126 92 82 76 48Z" fill={Art.coralDark} />
      <Path
        d="M37 140C78 142 92 122 72 108C54 96 60 72 76 50"
        fill="none"
        stroke={Art.white}
        strokeWidth={3}
        strokeDasharray="0.5 6"
        strokeLinecap="round"
      />
      <Path d="M-4 146C30 136 80 150 126 142V168H-4Z" fill={Art.navy} />
      <Path d={pinePath(110, 150, 41)} fill={Art.navy} />
      <Path d={pinePath(12, 150, 33)} fill={Art.navy} />

      {/* Bayrak: direk, bez ve dağdaki konum noktası */}
      <Path
        d={`M${flag.x} ${flag.y}V${flag.y - 29}`}
        stroke={Art.navy}
        strokeWidth={3.5}
        strokeLinecap="round"
      />
      <Path d={flagPath(flag.x, flag.y - 30, 1)} fill={Art.navy} />
      <Circle cx={flag.x} cy={flag.y + 1} r={5} fill={Art.white} stroke={Art.navy} strokeWidth={2.5} />
    </Svg>
  );
}
