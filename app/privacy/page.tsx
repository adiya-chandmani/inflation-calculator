import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Read the privacy policy for this inflation calculator website.',
};

export default function PrivacyPage() {
  return (
    <div className="card copy">
      <h1>Privacy Policy</h1>
      <p>This website does not require account creation and does not intentionally collect personally identifiable information through the calculator itself.</p>
      <p>Basic server logs, analytics, and anti-abuse data may be collected by the hosting provider to operate and secure the website.</p>
      <p>If a contact form or email link is used in the future, any information voluntarily submitted will only be used to respond to the request.</p>
    </div>
  );
}
