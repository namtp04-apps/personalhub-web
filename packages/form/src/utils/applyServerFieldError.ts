import { get, type FieldPath, type FieldValues, type UseFormReturn } from 'react-hook-form';

type ErrorDetail = {
  [key: string]: {
    [key: string]: unknown;
  };
};

export const applyServerFieldErrors = <T extends FieldValues>(form: UseFormReturn<T>, details?: ErrorDetail) => {
  if (!details) return;

  const values = form.getValues();

  Object.entries(details).forEach(([field, message]) => {
    if (typeof message !== 'string') return;
    if (get(values, field) === undefined) return;

    form.setError(field as FieldPath<T>, {
      type: 'server',
      message,
    });
  });
};
