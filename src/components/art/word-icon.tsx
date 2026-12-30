import Svg, { Circle, Path } from 'react-native-svg';

import { Art } from '@/constants/theme';

import { hashIndex, pinePath } from './shapes';

/**
 * Liste satırlarındaki 48px yuvarlak manzara ikonu (sade sürüm tasarımı).
 * Her kelimeye sabit bir ikon düşer: aynı kelime hep aynı resimle görünür.
 */
export function WordIcon({ word, size = 48 }: { word: string; size?: number }) {
  const variant = hashIndex(word, 5);

  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      {variant === 0 && (
        <>
          <Circle cx={24} cy={24} r={24} fill={Art.blush} />
          <Path d="M6 34L20 14L27 24L31 19L42 34Z" fill={Art.coralDark} />
          <Path d="M6 34H42A20 20 0 0 1 6 34Z" fill={Art.navy} />
        </>
      )}
      {variant === 1 && (
        <>
          <Circle cx={24} cy={24} r={24} fill={Art.sage} />
          <Path d={pinePath(24, 36, 27)} fill={Art.navy} />
          <Path d="M7 35H41A20 20 0 0 1 7 35Z" fill={Art.navy} />
        </>
      )}
      {variant === 2 && (
        <>
          <Circle cx={24} cy={24} r={24} fill="#4a5490" />
          <Circle cx={24} cy={22} r={10} fill={Art.peach} />
          <Circle cx={28} cy={19} r={8.5} fill="#4a5490" />
          <Circle cx={13} cy={15} r={1.5} fill={Art.white} />
          <Circle cx={36} cy={31} r={1.5} fill={Art.white} />
        </>
      )}
      {variant === 3 && (
        <>
          <Circle cx={24} cy={24} r={24} fill={Art.peach} />
          <Circle cx={24} cy={24} r={9} fill={Art.coral} />
          <Path d="M5 29C12 25 18 33 25 29S38 26 43 29A20 20 0 0 1 5 29Z" fill={Art.navy} />
        </>
      )}
      {variant === 4 && (
        <>
          <Circle cx={24} cy={24} r={24} fill={Art.blush} />
          <Path
            d="M24 38V19.3M24 29.4l5 -5.8M24 27.2l-4.3 -5"
            stroke={Art.navy}
            strokeWidth={1.6}
            strokeLinecap="round"
            fill="none"
          />
          <Path
            d="M11.8 22.2C10.3 12.1 18.2 7 24 7.8C31.2 7 38.4 12.8 36.2 22.2C29.8 25.8 18.2 25.8 11.8 22.2Z"
            fill={Art.coral}
          />
          <Path d="M9 37H39A20 20 0 0 1 9 37Z" fill={Art.sageDark} />
        </>
      )}
    </Svg>
  );
}
