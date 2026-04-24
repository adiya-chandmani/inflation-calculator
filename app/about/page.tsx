import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn what this inflation calculator does and how it helps with budgeting, price comparison, and planning.',
};

export default function AboutPage() {
  return (
    <div className="card copy">
      <h1>About this inflation calculator</h1>
      <p>
        This site was built to make a high-demand financial search query useful, fast, and easy to understand. Instead of hiding the tool behind popups or heavy scripts, it gives visitors a quick estimate with a simple interface.
      </p>
      <p>
        The calculator uses a constant annual inflation rate selected by the user. That makes it practical for rough planning, educational examples, and comparing purchasing power across time.
      </p>
    </div>
  );
}
