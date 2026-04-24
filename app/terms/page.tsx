import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Read the terms of service for this inflation calculator website.',
};

export default function TermsPage() {
  return (
    <div className="card copy">
      <h1>Terms of Service</h1>
      <p>By using this website, you agree to use it for lawful purposes only and at your own discretion.</p>
      <p>The calculator provides general informational estimates and should not be considered financial, legal, or tax advice.</p>
      <p>We may update or remove parts of the site at any time without notice.</p>
    </div>
  );
}
