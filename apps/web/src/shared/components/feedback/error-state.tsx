import type { ErrorType } from '@/shared/types';
import { ERROR_CONTENT } from './error-content';
import { Button } from '@repo/ui';

interface Props {
  title?: string;
  description?: string;
  type: ErrorType;
  onRetry?: () => void;
}

export const ErrorState = ({ type, description, onRetry, title }: Props) => {
  const content = ERROR_CONTENT[type];

  return (
    <div>
      <h2>{title ?? content.title}</h2>
      <p>{description ?? content.description}</p>

      {onRetry && <Button onClick={onRetry}>Try again</Button>}
    </div>
  );
};
