import Svg, { Circle, Path, Rect } from 'react-native-svg';

/**
 * Tasarımdaki çizgi ikonlar (24x24, yuvarlak uçlu).
 * Kullanım: <Icon name="check" size={20} color={theme.icon} />
 */
export type IconName =
  | 'home'
  | 'mountain'
  | 'list'
  | 'plus'
  | 'check'
  | 'search'
  | 'lock'
  | 'moon'
  | 'sun'
  | 'chevronLeft'
  | 'chevronRight'
  | 'chevronDown'
  | 'chevronUp'
  | 'bookmark'
  | 'bookmarkFilled'
  | 'close'
  | 'undo'
  | 'repeat'
  | 'settings'
  | 'phone';

type IconProps = {
  name: IconName;
  size?: number;
  color: string;
  strokeWidth?: number;
};

const PATHS: Partial<Record<IconName, string>> = {
  home: 'M4 11l8-7 8 7v9h-5.5v-6h-5v6H4z',
  mountain: 'M3 19L10 6l4 7 2-3 5 9z',
  list: 'M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01',
  plus: 'M12 5v14M5 12h14',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  moon: 'M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z',
  chevronLeft: 'M15 5l-7 7 7 7',
  chevronRight: 'M9 5l7 7-7 7',
  chevronDown: 'M7 10l5 5 5-5',
  chevronUp: 'M7 14l5-5 5 5',
  bookmark: 'M7 4h10v16l-5-4-5 4z',
  bookmarkFilled: 'M7 4h10v16l-5-4-5 4z',
  close: 'M6 6l12 12M18 6L6 18',
  undo: 'M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3',
  repeat: 'M4 12a8 8 0 0 1 14-5.3M20 4v5h-5M20 12a8 8 0 0 1-14 5.3M4 20v-5h5',
};

export function Icon({ name, size = 24, color, strokeWidth = 2.2 }: IconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={name === 'bookmarkFilled' ? color : 'none'}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round">
      {name === 'search' && (
        <>
          <Circle cx={11} cy={11} r={6.5} />
          <Path d="M16 16l4.5 4.5" />
        </>
      )}
      {name === 'lock' && (
        <>
          <Rect x={5} y={11} width={14} height={9} rx={2.5} />
          <Path d="M8 11V8a4 4 0 0 1 8 0v3" />
        </>
      )}
      {name === 'sun' && (
        <>
          <Circle cx={12} cy={12} r={4} />
          <Path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4" />
        </>
      )}
      {name === 'settings' && (
        <>
          <Path d="M10.3 3.3h3.4l.6 2.4 1.7 1 2.4-.7 1.7 2.9-1.8 1.7v2l1.8 1.7-1.7 2.9-2.4-.7-1.7 1-.6 2.4h-3.4l-.6-2.4-1.7-1-2.4.7-1.7-2.9 1.8-1.7v-2L3.8 8.9l1.7-2.9 2.4.7 1.7-1z" />
          <Circle cx={12} cy={12} r={3} />
        </>
      )}
      {name === 'phone' && (
        <>
          <Rect x={7} y={3} width={10} height={18} rx={2.5} />
          <Path d="M11 17.5h2" />
        </>
      )}
      {PATHS[name] && <Path d={PATHS[name]} />}
    </Svg>
  );
}
