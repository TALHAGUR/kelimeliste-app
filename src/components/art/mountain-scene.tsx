import Svg, { Circle, Defs, G, LinearGradient, Path, Stop } from 'react-native-svg';

import { Art, type ColorScheme } from '@/constants/theme';

import { cloudPath, flagPath, pinePath, seeded } from './shapes';

/** Sahnenin tasarımdaki boyutu; ekrana genişliğe göre ölçeklenir. */
export const SCENE_WIDTH = 390;
export const SCENE_HEIGHT = 560;

/**
 * Seviye düğümlerinin merkezleri (390x560 koordinatlarında), patikada aşağıdan yukarıya:
 * [önceki seviye, şu anki seviye, sonraki 3 seviye]. Tasarım: Seviyeler.
 */
export const STAGE_POINTS = [
  { x: 84, y: 436 },
  { x: 240, y: 388 },
  { x: 146, y: 306 },
  { x: 262, y: 236 },
  { x: 196, y: 160 },
] as const;

const rand = seeded(7);
const STARS = Array.from({ length: 26 }, () => ({
  x: Math.round(rand() * 390),
  y: Math.round(rand() * 260),
  r: [1.2, 1.6, 2.2][Math.floor(rand() * 3)],
}));

/** Seviyeler ekranının büyük dağ manzarası. Koyu temada gece gökyüzü, ay ve yıldızlar. */
export function MountainScene({ scheme }: { scheme: ColorScheme }) {
  const night = scheme === 'dark';
  const cloud = night ? '#4a5490' : Art.cloud;

  return (
    <Svg width="100%" height="100%" viewBox={`0 0 ${SCENE_WIDTH} ${SCENE_HEIGHT}`}>
      <Defs>
        <LinearGradient id={night ? 'scene-night' : 'scene-day'} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={night ? '#141931' : '#b9b8d8'} />
          <Stop offset="0.6" stopColor={night ? '#3b4570' : '#f8c6b4'} />
          <Stop offset="1" stopColor={night ? '#8f94c4' : '#fde3cf'} />
        </LinearGradient>
        <LinearGradient id="scene-mountain" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={Art.coralDark} />
          <Stop offset="1" stopColor={Art.coralLight} />
        </LinearGradient>
      </Defs>
      <Path d="M0 0H390V560H0Z" fill={`url(#${night ? 'scene-night' : 'scene-day'})`} />

      {night ? (
        <>
          {STARS.map((s, i) => (
            <Circle key={i} cx={s.x} cy={s.y} r={s.r} fill={Art.white} opacity={0.8} />
          ))}
          <Circle cx={62} cy={172} r={30} fill="#fdeed6" />
          <Circle cx={52} cy={164} r={6} fill={Art.peach} />
          <Circle cx={72} cy={182} r={8} fill={Art.peach} />
        </>
      ) : (
        <>
          <Circle cx={62} cy={172} r={34} fill={Art.cream} />
          <Circle cx={62} cy={172} r={24} fill={Art.peach} />
          {/* Kuşlar */}
          <Path
            d="M95 223Q100 219 104 226Q108 219 113 223"
            stroke={Art.navy}
            strokeWidth={2}
            fill="none"
            strokeLinecap="round"
          />
          <Path
            d="M73.7 237.9Q77.2 235.1 80 240Q82.8 235.1 86.3 237.9"
            stroke={Art.navy}
            strokeWidth={1.4}
            fill="none"
            strokeLinecap="round"
          />
        </>
      )}

      <Path d="M-10 330C30 270 66 256 100 300L150 360V560H-10Z" fill={Art.sage} />
      <Path d="M400 270C370 262 340 290 310 350V560H400Z" fill={Art.sage} />
      <Path d="M400 330C376 326 350 350 336 390V560H400Z" fill={Art.sageDark} />

      <Path
        d="M-10 480C60 420 110 300 146 214C168 160 190 92 214 92C240 92 262 160 288 222C320 300 360 400 400 440V560H-10Z"
        fill="url(#scene-mountain)"
      />
      <Path
        d="M214 92C240 92 262 160 288 222C320 300 360 400 400 440V560H330C340 460 300 400 284 330C262 240 246 170 214 92Z"
        fill={Art.coralDark}
        opacity={0.55}
      />

      {/* Patika: geçilen kısım düz, önümüzdeki kısım noktalı */}
      <Path
        d="M-10 470C20 452 50 446 84 436C140 420 190 420 240 388"
        fill="none"
        stroke={Art.white}
        strokeWidth={7}
        strokeLinecap="round"
      />
      <Path
        d="M240 388C290 350 100 356 146 306C180 270 250 280 262 236C270 200 200 206 196 160C194 140 206 120 212 104"
        fill="none"
        stroke={Art.white}
        strokeWidth={4}
        strokeDasharray="1 11"
        strokeLinecap="round"
      />

      {/* Zirvedeki bayrak */}
      <Path d="M214 92V62" stroke={Art.navy} strokeWidth={3.5} strokeLinecap="round" />
      <Path d={flagPath(214, 61, 1.1)} fill={Art.navy} />

      <G opacity={night ? 0.7 : 0.95}>
        <Path d={cloudPath(222, 142, 3)} fill={cloud} />
        <Path d={cloudPath(104, 216, 2.6)} fill={cloud} />
        <Path d={cloudPath(286, 292, 2)} fill={cloud} />
      </G>

      <Path d="M-10 490C60 470 130 492 200 484S340 462 400 478V560H-10Z" fill={Art.navyMid} />
      <Path d={pinePath(352, 488, 122)} fill={Art.navy} />
      <Path d={pinePath(326, 492, 78)} fill={Art.navy} />
      <Path d={pinePath(20, 496, 94)} fill={Art.navy} />
      <Path
        d="M300 488V464.6M300 477.2l6.3 -7.2M300 474.5l-5.4 -6.3"
        stroke={Art.navy}
        strokeWidth={2}
        strokeLinecap="round"
        fill="none"
      />
      <Path
        d="M284.7 468.2C282.9 455.6 292.8 449.3 300 450.2C309 449.3 318 456.5 315.3 468.2C307.2 472.7 292.8 472.7 284.7 468.2Z"
        fill={Art.sage}
      />
      <Path d="M-10 512C90 492 180 516 260 508S360 500 400 504V560H-10Z" fill={Art.navy} />
    </Svg>
  );
}
