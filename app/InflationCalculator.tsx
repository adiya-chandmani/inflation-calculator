'use client';

import { useMemo, useState } from 'react';

const money = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
});

export default function InflationCalculator() {
  const [amount, setAmount] = useState(100);
  const [years, setYears] = useState(10);
  const [rate, setRate] = useState(3);

  const result = useMemo(() => {
    const futureValue = amount * (1 + rate / 100) ** years;
    const totalIncrease = futureValue - amount;
    const percentageIncrease = amount === 0 ? 0 : (totalIncrease / amount) * 100;

    return { futureValue, totalIncrease, percentageIncrease };
  }, [amount, years, rate]);

  return (
    <section className="card" aria-labelledby="calculator-title">
      <h2 id="calculator-title">Calculate inflation impact</h2>
      <form>
        <label>
          Starting amount (USD)
          <input
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            value={amount}
            onChange={(event) => setAmount(Number(event.target.value) || 0)}
          />
        </label>
        <label>
          Years
          <input
            type="number"
            min="0"
            step="1"
            inputMode="numeric"
            value={years}
            onChange={(event) => setYears(Number(event.target.value) || 0)}
          />
        </label>
        <label>
          Annual inflation rate (%)
          <input
            type="number"
            min="0"
            max="100"
            step="0.1"
            inputMode="decimal"
            value={rate}
            onChange={(event) => setRate(Number(event.target.value) || 0)}
          />
        </label>
      </form>

      <div className="result" aria-live="polite">
        <p><strong>Estimated future value:</strong> {money.format(result.futureValue)}</p>
        <p><strong>Total increase:</strong> {money.format(result.totalIncrease)}</p>
        <p><strong>Change:</strong> {result.percentageIncrease.toFixed(2)}%</p>
      </div>
      <p className="subtle">This tool gives a simple estimate based on a constant yearly rate and should not be treated as financial advice.</p>
    </section>
  );
}
