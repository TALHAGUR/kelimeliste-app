import Svg, { Path } from 'react-native-svg';

import { Art } from '@/constants/theme';

/**
 * Kelimeliste logo sembolü: dağ + zirvede bayrak (assets/brand/logo-mark.svg).
 * Koyu zeminde lacivert bayrak kaybolduğu için krem renkte çizilir (logo-mark-dark.svg).
 */
export function LogoMark({ size = 96, dark = false }: { size?: number; dark?: boolean }) {
  return (
    <Svg width={size} height={(size * 530) / 536} viewBox="244 212 536 530">
      <Path
        d="M298 718C264 718 260 689 284 666C368 584 398 392 496 392C594 392 634 584 740 666C767 687 760 718 726 718Z"
        fill={Art.coral}
      />
      <Path
        d="M496 392C594 392 634 584 740 666C767 687 760 718 726 718H616C622 600 580 496 496 392Z"
        fill={Art.coralDark}
      />
      <Path
        d="M482 404V250A14 14 0 0 1 496 236C555.8 218.8 598.1 275 656 243.8Q672 236.5 672 256.2V339.6Q672 352.4 656 358.2C598.1 385.2 562.9 335.3 510 354V404A14 14 0 0 1 482 404Z"
        fill={dark ? Art.cream : Art.navy}
      />
    </Svg>
  );
}
