import Link from 'next/link';
import { SITE } from '@/data/siteData';

export const metadata = {
  title: `Seite nicht gefunden | ${SITE.name}`,
  description: 'Diese Adresse gibt es auf unserer Website nicht oder nicht mehr.',
};

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="services servicesPage">
      <div className="servicesInner servicesHeader">
        <h1 className="servicesTitle">Seite nicht gefunden</h1>
        <p className="servicesIntro">Diese Adresse gibt es auf unserer Website nicht oder nicht mehr.</p>
        <div className="bookingBtns notFoundLinks">
          <Link href="/" className="btn btnPrimary">Startseite</Link>
          <Link href="/leistungen" className="btn btnOutline">Leistungen</Link>
          <Link href="/#contact" className="btn btnOutline">Kontakt</Link>
        </div>
      </div>
    </main>
  );
}
