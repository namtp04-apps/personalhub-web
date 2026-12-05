import { toast as t } from '@heroui/react';

export { Toast, toastQueue } from '@heroui/react';
export type { ToastProps } from '@heroui/react';

export const toast = {
  error: t.danger,
  info: t.info,
  success: t.success,
  warning: t.warning,
};
