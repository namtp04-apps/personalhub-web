import type { ErrorType } from '@/shared/types';

export const ERROR_CONTENT: Record<ErrorType, { title: string; description: string }> = {
  'not-found': {
    title: 'Page not found',
    description: 'The requested page could not be found.',
  },
  unauthorized: {
    title: 'Unauthorized',
    description: 'You need to sign in to access this resource.',
  },
  forbidden: {
    title: 'Access denied',
    description: 'You do not have permission to access this resource.',
  },
  'server-error': {
    title: 'Something went wrong',
    description: 'An unexpected server error occurred.',
  },
  'network-error': {
    title: 'Connection failed',
    description: 'Please check your internet connection.',
  },
  unknown: {
    title: 'Something went wrong',
    description: 'An unexpected error occurred. Please try again.',
  },
};
