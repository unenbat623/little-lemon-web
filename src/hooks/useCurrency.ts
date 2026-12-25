import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Currency = 'MNT' | 'USD' | 'EUR';

interface CurrencyStore {
  currency: Currency;
  rates: Record<Currency, number>;
  setCurrency: (currency: Currency) => void;
  convertPrice: (mntPrice: number) => { value: string; symbol: string };
}

export const useCurrency = create<CurrencyStore>()(
  persist(
    (set, get) => ({
      currency: 'MNT',
      rates: {
        MNT: 1,
        USD: 0.00029, // Approximate conversion from MNT
        EUR: 0.00027,
      },
      setCurrency: (currency) => set({ currency }),
      convertPrice: (mntPrice) => {
        const { currency, rates } = get();
        const value = mntPrice * rates[currency];
        const symbols = { MNT: '₮', USD: '$', EUR: '€' };
        
        return {
          value: currency === 'MNT' ? value.toLocaleString('en-US') : value.toFixed(2),
          symbol: symbols[currency],
        };
      }
    }),
    { name: 'littlelemon-currency' }
  )
);
