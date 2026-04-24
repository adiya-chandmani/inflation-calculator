import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';
const title = 'Inflation Calculator';
const description = 'Use this free inflation calculator to estimate buying power changes over time and compare past prices with today.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${title} | Free Online Inflation Tool`,
    template: `%s | ${title}`,
  },
  description,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: `${title} | Free Online Inflation Tool`,
    description,
    url: siteUrl,
    siteName: title,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${title} | Free Online Inflation Tool`,
    description,
  },
};

const navItems = [
  ['Home', '/'],
  ['About', '/about'],
  ['Privacy', '/privacy'],
  ['Terms', '/terms'],
  ['Contact', '/contact'],
] as const;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="container">
            <Link href="/" className="brand">
              Inflation Calculator
            </Link>
            <nav className="nav" aria-label="Primary navigation">
              {navItems.map(([label, href]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main>
          <div className="container">{children}</div>
        </main>
        <footer className="site-footer">
          <div className="container">
            <p>© {new Date().getFullYear()} Inflation Calculator</p>
            <nav className="nav" aria-label="Footer navigation">
              {navItems.map(([label, href]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
