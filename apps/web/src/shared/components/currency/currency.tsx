import { currencyFormat } from '@/shared/lib/formatting';

type CurrencyProps = {
  value: number | null | undefined;
  currency?: string | null;
  locale?: string | null;
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
  className?: string;
};

export const Currency = ({
  value,
  currency = 'VND',
  locale,
  minimumFractionDigits,
  maximumFractionDigits,
  className,
}: CurrencyProps) => {
  const resolvedLocale = locale ?? navigator.language ?? 'vi-VN';

  if (value == null) {
    return <span className={className}>—</span>;
  }

  return (
    <span className={className}>
      {currencyFormat({
        currency: currency ?? 'VND',
        locale: resolvedLocale,
        maximumFractionDigits,
        minimumFractionDigits,
        value,
      })}
    </span>
  );
};
