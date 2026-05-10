import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';

const links = [
  { href: '/' as const, label: 'Tool' },
  { href: '/about' as const, label: 'About' },
  { href: '/privacy' as const, label: 'Privacy' },
  { href: '/terms' as const, label: 'Terms' },
  { href: '/contact' as const, label: 'Contact' },
];

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';
const siteName = 'PNG to JPG';
const description = 'Convert PNG to JPG instantly in your browser. Free, fast, private, and mobile-friendly image conversion with no upload required.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} Converter | Free Online Tool`,
    template: `%s | ${siteName}`,
  },
  description,
  applicationName: siteName,
  keywords: [
    'png to jpg',
    'convert png to jpg',
    'png to jpeg converter',
    'image converter',
    'free png to jpg online',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    title: `${siteName} Converter`,
    description,
    url: siteUrl,
    siteName,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteName} Converter`,
    description,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <div className="container nav">
            <Link href="/" className="brand">PNG to JPG</Link>
            <nav className="navLinks" aria-label="Main navigation">
              {links.map((link) => (
                <Link key={link.href} href={link.href}>{link.label}</Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="main">
          <div className="container">{children}</div>
        </main>
        <footer className="footer">
          <div className="container footerGrid">
            <div>
              <strong>PNG to JPG</strong>
              <p>Private browser-based conversion for creators, students, and teams who just need a quick JPG.</p>
            </div>
            <div>
              <strong>Pages</strong>
              <div className="navLinks" style={{ flexDirection: 'column', gap: 8, marginTop: 12 }}>
                {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
              </div>
            </div>
            <div>
              <strong>Notes</strong>
              <p>No sign-up. No server upload. Built for fast organic search traffic.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
