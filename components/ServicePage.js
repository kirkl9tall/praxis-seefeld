import Image from 'next/image';
import Link from 'next/link';
import { SITE } from '@/data/siteData';
import { SERVICES, getServices } from '@/data/services';
import { SERVICE_TEXTS } from '@/data/serviceTexts';
import { TEAM } from '@/data/team';
import { articlesFor } from '@/data/articles';
import { CLINIC, breadcrumb } from '@/data/clinicSchema';
import JsonLd from '@/components/JsonLd';
import { ServiceRail, ServicePager } from '@/components/ServiceNav';
import BookingBox from '@/components/BookingBox';

/* One layout for every service page, also for /verkehrsmedizin */
export default function ServicePage({ slug }) {
  const service = SERVICES.find((s) => s.slug === slug);
  const { h1, sections, when, faqs, relatedSlugs = [], metaDesc } = SERVICE_TEXTS[slug];
  const articles = articlesFor(slug);
  const doctors = TEAM.filter((d) => d.serviceSlugs.includes(slug));

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE.url}${service.href}#service`,
    name: service.title,
    description: metaDesc,
    url: `${SITE.url}${service.href}`,
    image: `${SITE.url}${service.img}`,
    provider: CLINIC,
    areaServed: { '@type': 'City', name: 'Zürich' },
  };

  return (
    <main id="main" tabIndex={-1} className="innerPage">
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumb(['Leistungen', '/leistungen'], [service.title, service.href])} />

      <div className="innerHero">
        <Link href="/leistungen" className="innerBack">← Alle Leistungen</Link>
        <h1>{h1}</h1>
        <p>{service.text}</p>
        <ServiceRail slug={slug} />
      </div>

      <div className="innerCard">
        <Image src={service.img} alt={service.imgAlt} width={900} height={400} priority sizes="(max-width: 900px) 90vw, 900px" className="innerPhoto" />

        {sections.map((s) => (
          <section key={s.heading} className="innerSection">
            <h2>{s.heading}</h2>
            {s.text && <p>{s.text}</p>}
            {s.items && <ul>{s.items.map((item) => <li key={item}>{item}</li>)}</ul>}
          </section>
        ))}

        {when && (
          <section className="innerSection">
            <h2>{when.heading}</h2>
            <ul>{when.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        )}

        {faqs && (
          <section className="innerFaq">
            <h2>Häufige Fragen</h2>
            {faqs.map((f) => (
              <div key={f.q} className="innerFaqItem">
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </section>
        )}

        {doctors.length > 0 && (
          <section className="innerSection">
            <h2>Ihre Ärzte</h2>
            <div className="innerLinks">
              {doctors.map((d) => (
                <Link key={d.slug} href={`/team/${d.slug}`} className="innerLink innerDoctor">
                  <Image src={d.photo} alt="" width={64} height={64} loading="lazy" />
                  <span><strong>{d.name}</strong>{d.role}</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {articles.length > 0 && (
          <section className="innerSection">
            <h2>Aus unserem Ratgeber</h2>
            <div className="innerLinks">
              {articles.map((a) => (
                <Link key={a.slug} href={`/ratgeber/${a.slug}`} className="innerLink"><strong>{a.title}</strong><span>{a.intro}</span></Link>
              ))}
            </div>
          </section>
        )}

        <BookingBox />

        <section className="innerRelated">
          <h2>Weitere Leistungen in Zürich-Seefeld</h2>
          <div className="innerLinks">
            {getServices(relatedSlugs).map((s) => (
              <Link key={s.slug} href={s.href} className="innerLink">
                <strong>{s.title}</strong>
                <span>{s.text}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
      <ServicePager slug={slug} />
    </main>
  );
}
