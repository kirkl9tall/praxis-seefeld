import '@/styles/globals.css';
import '@/styles/components.css';
import '@/styles/sections.css';
import { Playfair_Display, Source_Sans_3 } from 'next/font/google';
import { SITE } from '@/data/siteData';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import StickyMobileCTA from '@/components/StickyMobileCTA';
import CookieConsent from '@/components/CookieConsent';
import AnalyticsTracker from '@/components/AnalyticsTracker';
import ScrollMotion from '@/components/ScrollMotion';

/* The fonts are served from our own domain */
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap' });
const sourceSans = Source_Sans_3({ subsets: ['latin'], variable: '--font-source-sans', display: 'swap' });

/* Title, description, canonical and share data come from each page (data/pageMeta.js) */
export const metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.name,
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  twitter: { card: 'summary_large_image' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  verification: {
    google: '2xsxIszYeS0hAmzXaMn0sJbN-7q1trd-NFhs93zLHuU',
    other: { 'msvalidate.01': '0EF074C59EAB1BFBDF34B39376AD1050' },
  },
  other: {
    'geo.region': 'CH-ZH',
    'geo.placename': 'Zürich-Seefeld',
    'geo.position': '47.3546448;8.557725',
    ICBM: '47.3546448, 8.557725',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1293ca',
};

export default function RootLayout({ children }) {
  return (
    <html lang="de-CH" className={`${playfair.variable} ${sourceSans.variable}`}>
      <body>
        <a href="#main" className="skipLink">Zum Inhalt springen</a>
        <CookieConsent />
        <AnalyticsTracker />
        <SiteHeader />
        {children}
        <SiteFooter />
        <StickyMobileCTA />
        <ScrollMotion />
      </body>
    </html>
  );
}
