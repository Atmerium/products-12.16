import { createContext, useState, useContext} from 'react';
import type { ReactNode } from 'react';

const RATES: Record<string, number> = { HUF: 1, USD: 0.0027, EUR: 0.0025 };
const SYMBOLS: Record<string, string> = { HUF: 'Ft', USD: '$', EUR: '€' };

const CurrencyContext = createContext<any>(null);

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currentCurrency, changeCurrency] = useState('HUF');

  const format = (huf: number) => {
    const val = huf * RATES[currentCurrency];
    return currentCurrency === 'HUF'
      ? `${Math.round(val)} ${SYMBOLS[currentCurrency]}`
      : `${SYMBOLS[currentCurrency]}${val.toFixed(2)}`;
  };

  return (
    <CurrencyContext.Provider value={{
      currentCurrency,
      supportedCurrencies: Object.keys(RATES),
      changeCurrency,
      format
    }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export const useCurrency = () => useContext(CurrencyContext);
