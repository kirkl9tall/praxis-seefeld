import Link from 'next/link';
import { SITE } from '@/data/siteData';
import { SERVICES_INTRO, SERVICE_GROUPS } from '@/data/services';
import { SERVICE_TEXTS } from '@/data/serviceTexts';
import { CLINIC_ID, breadcrumb } from '@/data/clinicSchema';
import { pageMeta } from '@/data/pageMeta';
import JsonLd from '@/components/JsonLd';
import ServiceGroups from '@/components/ServiceGroups';
import BookingBox from '@/components/BookingBox';

export const metadata = pageMeta({
  title: 'Leistungen in Zürich-Seefeld',
  description: 'Alle Leistungen der Hausarztpraxis in Zürich-Seefeld: Sprechstunde, Labor, EKG, Vorsorge, Impfungen und Verkehrsmedizin. Sprechstunde nur mit Termin.',
  path: '/leistungen',
});

const pageSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${SITE.url}/leistungen#page`,
  url: `${SITE.url}/leistungen`,
  name: 'Leistungen in Zürich-Seefeld',
  description: SERVICES_INTRO,
  inLanguage: 'de-CH',
  about: { '@id': CLINIC_ID },
  mainEntity: {
    '@type': 'OfferCatalog',
    name: 'Leistungen',
    itemListElement: SERVICE_GROUPS.map((group) => ({
      '@type': 'OfferCatalog',
      name: group.title,
      itemListElement: group.services.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.title,
          description: s.text,
          url: `${SITE.url}${s.href || `/leistungen#${s.slug}`}`,
        },
      })),
    })),
  },
};

/* Services without a page of their own: the full text is here */
function serviceDetails(service) {
  if (service.href) return null;
  return (
    <article key={service.slug} id={service.slug} className="serviceDetails" aria-labelledby={`${service.slug}-title`}>
      <h3 id={`${service.slug}-title`}>{service.title}</h3>
      <div className="serviceDetailsGrid">
        {SERVICE_TEXTS[service.slug].sections.map((s) => (
          <div key={s.heading}><h4>{s.heading}</h4><p>{s.text}</p></div>
        ))}
      </div>
    </article>
  );
}

export default function LeistungenPage() {
  return (
    <main id="main" tabIndex={-1} className="services servicesPage">
      <JsonLd data={pageSchema} />
      <JsonLd data={breadcrumb(['Leistungen', '/leistungen'])} />
      <div className="servicesInner">
        <div className="servicesHeader">
          <Link href="/" className="textLink">← Startseite</Link>
          <h1 className="servicesTitle">Leistungen in Zürich-Seefeld</h1>
          <p className="servicesIntro">{SERVICES_INTRO}</p>
        </div>
        <ServiceGroups level={2} renderDetails={serviceDetails} />
        <p className="servicesAll">
          <Link href="/#naturmedizin" className="textLink">Regenerative Medizin &amp; Longevity →</Link>
        </p>
        <BookingBox />
      </div>
    </main>
  );
}
