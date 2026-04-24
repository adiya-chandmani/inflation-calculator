import type { Metadata } from 'next';
import InflationCalculator from './InflationCalculator';

export const metadata: Metadata = {
  title: 'Inflation Calculator',
  description:
    'Free inflation calculator for estimating value changes over time, understanding purchasing power, and planning smarter budgets.',
};

const faqs = [
  {
    q: 'What does an inflation calculator do?',
    a: 'It estimates how the value of money changes over time so you can compare a past amount with its approximate value today.',
  },
  {
    q: 'Is this inflation calculator accurate?',
    a: 'It uses a fixed annual inflation rate that you choose. That makes it useful for planning, forecasting, and quick comparisons.',
  },
  {
    q: 'Can I use it for salary or savings planning?',
    a: 'Yes. It is handy for checking future buying power, retirement targets, and real-world price comparisons.',
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="card">
          <p className="subtle">Free online tool</p>
          <h1>Inflation calculator for quick buying power estimates</h1>
          <p className="lead">
            Compare past and future money values in seconds. This inflation calculator helps you estimate real value changes,
            price growth, and purchasing power over time.
          </p>
          <div className="badges" aria-label="Benefits">
            <div className="badge"><strong>Fast</strong><br />Instant estimate with no signup.</div>
            <div className="badge"><strong>Flexible</strong><br />Set your own annual inflation rate.</div>
            <div className="badge"><strong>Useful</strong><br />Great for budgeting, pricing, and planning.</div>
          </div>
        </div>
        <InflationCalculator />
      </section>

      <section className="stats">
        <div className="stat"><strong>Use case</strong><p className="subtle">Check what $100 from 2010 may feel like today.</p></div>
        <div className="stat"><strong>Use case</strong><p className="subtle">Estimate future cost increases with a custom rate.</p></div>
        <div className="stat"><strong>Use case</strong><p className="subtle">Explain real-world value changes with a simple example.</p></div>
      </section>

      <section>
        <h2>Why people use an inflation calculator</h2>
        <div className="feature-grid">
          <div className="feature"><strong>Budget planning</strong><p className="subtle">Estimate how much more you may need in the future to maintain the same lifestyle.</p></div>
          <div className="feature"><strong>Historical comparisons</strong><p className="subtle">Compare old wages, home prices, tuition, and savings targets with current value.</p></div>
          <div className="feature"><strong>Business pricing</strong><p className="subtle">Sense-check price updates when costs rise year after year.</p></div>
        </div>
      </section>

      <section>
        <h2>How to use this calculator</h2>
        <ol className="subtle">
          <li>Enter a starting amount.</li>
          <li>Choose the number of years.</li>
          <li>Set the annual inflation rate you want to model.</li>
          <li>Review the estimated future value and total change.</li>
        </ol>
      </section>

      <section>
        <h2>Inflation calculator FAQ</h2>
        <div className="faq-grid">
          {faqs.map((item) => (
            <article key={item.q} className="faq">
              <h3>{item.q}</h3>
              <p className="subtle">{item.a}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
