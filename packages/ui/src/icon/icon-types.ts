export const ICON_NAMES = [
  'email',
  'phone',
  'eye',
  'eye-off',

  'back',
  'forward',
  'food',
  'drink',
  'shopping',
  'transport',
  'health',
  'education',
  'entertainment',
  'housing',
  'salary',
  'wallet',
] as const;

export type IconName = (typeof ICON_NAMES)[number];

export type IconProps = {
  size?: number;
  color?: string;
  className?: string;
};

export type IconComponent = React.ComponentType<IconProps>;
