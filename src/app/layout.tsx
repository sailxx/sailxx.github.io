import type { Metadata, Viewport } from 'next';
import { GeistMono } from 'geist/font/mono';
import { site } from '@/content/site';
import { Footer } from '@/components/shell';
import { NavigationFade } from '@/components/navigation-fade';
import './globals.css';

const origin = process.env.SITE_URL;
const title = `${site.name} / ${site.handle} — Portfolio`;
export const viewport: Viewport = { themeColor: '#000000', colorScheme: 'dark' };
export const metadata: Metadata = {
  metadataBase: new URL(origin || 'http://localhost:3000'),
  title: { default: title, template: `%s — ${site.handle}` },
  description: site.description,
  alternates: origin ? { canonical: '/' } : undefined,
  robots: { index: Boolean(origin), follow: true },
  openGraph: { type: 'website', title, description: site.description, siteName: site.handle },
  twitter: { card: 'summary_large_image', title, description: site.description },
  icons: { icon: '/mark.svg' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-scroll-behavior="smooth" className={`${GeistMono.variable} antialiased`}>
    <body id="top">
      <a className="skip" href="#main">Skip to content</a>
      {children}
      <Footer />
      <NavigationFade />
    </body>
  </html>;
}
