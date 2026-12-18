interface CurrencyFormatOptions {
  value: number;
  currency: string;
  locale: string;
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
}

export const currencyFormat = ({
  value,
  currency,
  locale,
  maximumFractionDigits,
  minimumFractionDigits,
}: CurrencyFormatOptions) => {
  const formatted = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits,
    maximumFractionDigits,
  });

  return formatted.format(value);
};
