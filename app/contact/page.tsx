import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact page for the inflation calculator website.',
};

export default function ContactPage() {
  return (
    <div className="card copy">
      <h1>Contact</h1>
      <p>For partnership or website feedback inquiries, please update this page with your preferred contact email before launch.</p>
      <p>Suggested launch placeholder: <a href="mailto:hello@example.com">hello@example.com</a></p>
    </div>
  );
}
