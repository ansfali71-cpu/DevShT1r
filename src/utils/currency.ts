import { Currency, Language } from '../types';

export const EXCHANGE_RATES: Record<Currency, number> = {
  YER: 1,         // Base currency: الريال اليمني
  SAR: 1 / 380,   // 1 SAR = 380 YER
  USD: 1 / 1430,  // 1 USD = 1430 YER
};

export const CURRENCY_LABELS: Record<Currency, { ar: string; en: string; symbol: string }> = {
  YER: { ar: 'ر.ي', en: 'YER', symbol: 'ر.ي' },
  SAR: { ar: 'ر.س', en: 'SAR', symbol: 'ر.س' },
  USD: { ar: '$', en: 'USD', symbol: '$' },
};

export function convertCurrency(priceInYER: number, targetCurrency: Currency): number {
  const rate = EXCHANGE_RATES[targetCurrency];
  const converted = priceInYER * rate;
  
  if (targetCurrency === 'YER') {
    return Math.round(converted);
  } else if (targetCurrency === 'SAR') {
    return Math.round(converted * 10) / 10;
  } else {
    return Math.round(converted * 100) / 100;
  }
}

export function formatPrice(priceInYER: number, currency: Currency, lang: Language = 'ar'): string {
  const converted = convertCurrency(priceInYER, currency);
  const label = CURRENCY_LABELS[currency][lang];

  const formattedNum = new Intl.NumberFormat(lang === 'ar' ? 'ar-YE' : 'en-US', {
    maximumFractionDigits: currency === 'YER' ? 0 : 2,
    minimumFractionDigits: currency === 'YER' ? 0 : (currency === 'USD' ? 2 : 0),
  }).format(converted);

  if (lang === 'ar') {
    return `${formattedNum} ${label}`;
  }
  return `${label} ${formattedNum}`;
}
