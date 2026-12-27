import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { Navbar } from '@/components/layout/Navbar';
import { BackToTop } from '@/components/ui/BackToTop';
import { profile } from '@/data/profile';
import { siteUrl } from '@/lib/metadata';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: 'Nang Poe Poe Yee — Full-Stack Developer',
    template: '%s | Poe Poe',
  },
  description:
    'Full-stack Developer based in Yangon, Myanmar, with 3+ years of experience across enterprise applications, payment platforms, APIs, and learning systems.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Poe Poe — Developer Portfolio',
    title: 'Nang Poe Poe Yee — Full-Stack Developer',
    description: 'Thoughtful interfaces. Reliable systems. Real-world solutions.',
  },
  twitter: { card: 'summary_large_image' },
  alternates: siteUrl ? { canonical: '/' } : undefined,
};

export const viewport: Viewport = { themeColor: '#090D16' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.title,
    email: profile.email,
    sameAs: [profile.linkedin],
    address: { '@type': 'PostalAddress', addressLocality: 'Yangon', addressCountry: 'MM' },
    alumniOf: profile.education.map((item) => ({
      '@type': 'EducationalOrganization',
      name: item.institution,
    })),
    ...(siteUrl ? { url: siteUrl.toString() } : {}),
  };

  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        {children}
        <BackToTop />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
        />
      </body>
    </html>
  );
}
