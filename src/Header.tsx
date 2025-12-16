import { useCurrency } from './CurrencyContext';

export default function Header() {
  const { currentCurrency, supportedCurrencies, changeCurrency } = useCurrency();

  return (
    <header>
      <h1>Webshop Termékek</h1>
      <div style={{ marginTop: '1rem' }}>
        <label htmlFor="currency-select" style={{ marginRight: '0.5rem' }}>Pénznem:</label>
        <select
          id="currency-select"
          value={currentCurrency}
          onChange={(e) => changeCurrency(e.target.value)}
          style={{ padding: '0.25rem', borderRadius: '4px', border: 'none', color: '#333' }}
        >
          {supportedCurrencies.map((curr: string) => (
            <option key={curr} value={curr}>
              {curr}
            </option>
          ))}
        </select>
      </div>
    </header>
  );
}
