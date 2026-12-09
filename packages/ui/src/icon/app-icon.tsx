import { ICON_REGISTRY } from './icon-registry';
import type { IconName, IconProps } from './icon-types';

type AppIconProps = IconProps & {
  name: IconName;
};

export function AppIcon({ name, size = 20, color = 'currentColor', className }: AppIconProps) {
  const Icon = ICON_REGISTRY[name];

  if (!Icon) {
    console.error(`[AppIcon] Icon "${name}" is not registered`);

    return null;
  }

  if (!Icon) return null;

  return <Icon size={size} color={color} className={className} aria-hidden="true" />;
}
