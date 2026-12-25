import { notFound } from 'next/navigation';
import { SERVICES, SITE } from '@/siteData';
import { SERVICES_DETAILED } from '@/data/servicesDetailedData';
import Image from 'next/image';
import Link from 'next/link';

export async function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

function findService(slug) {
  if (!slug) return null;
  try {
    const decoded = decodeURIComponent(slug);
    const normalize = (str) =>
      str
        .toLowerCase()
        .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
        .replace(/[^a-z0-9]/g, '');

    return SERVICES.find((s) => 
      s.slug === slug || 
      s.slug === decoded || 
      s.slug.toLowerCase() === decoded.toLowerCase() ||
      normalize(s.slug) === normalize(decoded)
    );
  } catch (e) {
    return SERVICES.find((s) => s.slug === slug);
  }
}

export async function generateMetadata({ params }) {
  const service = findService(params.slug);
  const detailed = SERVICES_DETAILED[service?.slug] || SERVICES_DETAILED[params.slug];
  if (!service && !detailed) return {};

  const title = detailed?.metaTitle || `${detailed?.title || service?.title} | ${SITE.name}`;
  const description = detailed?.metaDesc || service?.short;
  const ogImg = detailed?.images?.[0]?.src || service?.img || '/images/logo.png';

  return {
    title,
    description,
    alternates: {
      canonical: `https://www.praxis-seefeld.ch/leistungen/${service?.slug || params.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://www.praxis-seefeld.ch/leistungen/${service?.slug || params.slug}`,
      images: [
        {
          url: ogImg,
          width: 800,
          height: 600,
          alt: detailed?.h1 || service?.title,
        },
      ],
      type: 'article',
      locale: 'de_CH',
    },
  };
}

export default function ServicePage({ params }) {
  const service = findService(params.slug);
  const detailed = SERVICES_DETAILED[service?.slug] || SERVICES_DETAILED[params.slug];

  if (!service && !detailed) {
    notFound();
  }

  const activeSlug = service?.slug || params.slug;
  const title = detailed?.title || service?.title;
  const h1 = detailed?.h1 || `${title} in Zürich Seefeld`;
  const intro = detailed?.intro || service?.full;
  const primaryImg = detailed?.images?.[0]?.src || service?.img;
  const primaryImgAlt = detailed?.images?.[0]?.alt || `${title} in der Hausarztpraxis am Seefeld Zürich`;
  const secondaryImg = detailed?.images?.[1]?.src || '/images/praxis/empfang.jpeg';
  const secondaryImgAlt = detailed?.images?.[1]?.alt || 'Empfang der Hausarztpraxis am Seefeld an der Seefeldstrasse 187';
  const tertiaryImg = detailed?.images?.[2]?.src || '/images/praxis/behandlung1.jpeg';
  const tertiaryImgAlt = detailed?.images?.[2]?.alt || 'Moderner Behandlungsraum in Zürich Kreis 8';

  // MedicalProcedure Schema
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    '@id': `https://www.praxis-seefeld.ch/leistungen/${activeSlug}#service`,
    name: title,
    description: intro,
    image: `https://www.praxis-seefeld.ch${primaryImg}`,
    procedureType: 'http://schema.org/NoninvasiveProcedure',
    howPerformed: detailed?.procedureParagraphs?.join(' ') || service?.full,
    provider: {
      '@type': ['MedicalClinic', 'MedicalBusiness'],
      '@id': 'https://www.praxis-seefeld.ch/#clinic',
      name: 'Hausarztpraxis am Seefeld',
      url: 'https://www.praxis-seefeld.ch',
      telephone: '+41 44 422 24 13',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Seefeldstrasse 187',
        addressLocality: 'Zürich',
        postalCode: '8008',
        addressCountry: 'CH',
      },
    },
  };

  // BreadcrumbList Schema
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `https://www.praxis-seefeld.ch/leistungen/${activeSlug}#breadcrumb`,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Startseite',
        item: 'https://www.praxis-seefeld.ch',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Leistungen',
        item: 'https://www.praxis-seefeld.ch/#services',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: title,
        item: `https://www.praxis-seefeld.ch/leistungen/${activeSlug}`,
      },
    ],
  };

  // FAQPage Schema
  const faqSchema = detailed?.faqs?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: detailed.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      }
    : null;

  // Neighboring services for internal links
  const relatedSlugs = detailed?.relatedSlugs || [];
  const relatedServices = SERVICES.filter(
    (s) => s.slug !== activeSlug && (relatedSlugs.includes(s.slug) || relatedSlugs.length === 0)
  ).slice(0, 4);

  return (
    <main role="main" className="serviceDetailMain">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}
        <style dangerouslySetInnerHTML={{ __html: `
          .serviceDetailMain {
            font-family: var(--f-body);
            color: var(--text);
            background: var(--warm-white);
            min-height: 100vh;
          }
          .serviceHero {
            background: linear-gradient(135deg, var(--navy), var(--navy-dark));
            padding: clamp(48px, 6vw, 76px) 24px clamp(56px, 8vw, 88px);
            text-align: center;
            color: white;
            position: relative;
            overflow: hidden;
          }
          .serviceHero::before {
            content: '';
            position: absolute;
            inset: 0;
            background-image: radial-gradient(rgba(255,255,255,.05) 1px, transparent 1px);
            background-size: 28px 28px;
            pointer-events: none;
          }
          .serviceBack {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            color: var(--green-light);
            font-size: 14.5px;
            font-weight: 600;
            text-decoration: none;
            margin-bottom: 20px;
            position: relative;
            z-index: 2;
            transition: opacity .2s;
          }
          .serviceBack:hover {
            opacity: .8;
          }
          .serviceHero h1 {
            font-family: var(--f-head);
            font-size: clamp(28px, 4.5vw, 44px);
            font-weight: 700;
            margin-bottom: 16px;
            position: relative;
            z-index: 2;
            line-height: 1.25;
            color: white;
          }
          .serviceHero p {
            color: rgba(255,255,255,.9);
            font-size: clamp(16px, 2.2vw, 18px);
            max-width: 780px;
            margin: 0 auto;
            position: relative;
            z-index: 2;
            line-height: 1.65;
          }

          .serviceContainer {
            max-width: 900px;
            margin: -40px auto 80px;
            padding: clamp(28px, 5vw, 52px);
            background: white;
            border-radius: 16px;
            box-shadow: 0 12px 48px rgba(0,0,0,0.06);
            border: 1px solid var(--border);
            position: relative;
            z-index: 3;
          }

          .serviceImageWrap {
            border-radius: 14px;
            overflow: hidden;
            margin-bottom: 36px;
            box-shadow: 0 8px 30px rgba(0,0,0,0.08);
            border: 1px solid var(--border);
          }
          .serviceImageWrap img {
            width: 100%;
            height: clamp(220px, 45vw, 400px);
            object-fit: cover;
            display: block;
          }

          .serviceSection {
            margin-bottom: 44px;
          }
          .serviceSection h2 {
            font-family: var(--f-head);
            font-size: clamp(22px, 3.5vw, 27px);
            color: var(--navy);
            margin-bottom: 16px;
            font-weight: 700;
            line-height: 1.3;
          }
          .serviceSection p {
            font-size: 16px;
            line-height: 1.85;
            color: var(--text-light);
            margin-bottom: 16px;
          }
          .serviceSection ul {
            margin: 16px 0 24px;
            padding-left: 22px;
          }
          .serviceSection li {
            font-size: 15.5px;
            line-height: 1.8;
            color: var(--text-light);
            margin-bottom: 10px;
            list-style-type: disc;
          }

          .visualCard {
            display: flex;
            flex-direction: column;
            gap: 20px;
            background: var(--green-mint);
            border: 1px solid var(--green-pale);
            border-radius: 14px;
            padding: 24px;
            margin: 36px 0;
          }
          @media (min-width: 640px) {
            .visualCard {
              flex-direction: row;
              align-items: center;
            }
          }
          .visualCardImg {
            width: 100%;
            max-width: 240px;
            height: 160px;
            border-radius: 10px;
            overflow: hidden;
            flex-shrink: 0;
            box-shadow: 0 4px 16px rgba(0,0,0,0.08);
          }
          .visualCardImg img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
          }
          .visualCardText h3 {
            font-family: var(--f-head);
            font-size: 20px;
            color: var(--navy);
            margin-bottom: 8px;
            font-weight: 700;
          }
          .visualCardText p {
            font-size: 14.5px;
            color: var(--text-light);
            line-height: 1.65;
            margin: 0;
          }

          .faqSection {
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 14px;
            padding: clamp(24px, 4vw, 36px);
            margin: 44px 0;
          }
          .faqSection h2 {
            font-family: var(--f-head);
            font-size: clamp(22px, 3.5vw, 26px);
            color: var(--navy);
            margin-bottom: 24px;
            font-weight: 700;
          }
          .faqItem {
            margin-bottom: 20px;
            border-bottom: 1px solid #e2e8f0;
            padding-bottom: 20px;
          }
          .faqItem:last-child {
            margin-bottom: 0;
            border-bottom: none;
            padding-bottom: 0;
          }
          .faqQuestion {
            font-family: var(--f-head);
            font-size: 17.5px;
            color: var(--navy);
            font-weight: 700;
            margin-bottom: 8px;
            line-height: 1.4;
          }
          .faqAnswer {
            font-size: 15px;
            line-height: 1.75;
            color: var(--text-light);
          }

          .finalContactBox {
            background: linear-gradient(135deg, var(--green-mint), #ffffff);
            border: 2px solid var(--green);
            border-radius: 16px;
            padding: clamp(28px, 5vw, 40px);
            margin: 48px 0 36px;
            text-align: center;
            box-shadow: 0 8px 30px rgba(46,139,87,0.12);
          }
          .finalContactBox h3 {
            font-family: var(--f-head);
            font-size: clamp(22px, 3.5vw, 26px);
            color: var(--navy);
            margin-bottom: 12px;
            font-weight: 700;
          }
          .finalContactBox p {
            font-size: 15.5px;
            color: var(--text-light);
            max-width: 620px;
            margin: 0 auto 24px;
            line-height: 1.65;
          }
          .finalMetaGrid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 16px;
            text-align: left;
            margin-bottom: 28px;
            background: white;
            border-radius: 12px;
            padding: 20px;
            border: 1px solid var(--border);
          }
          .finalMetaItem {
            display: flex;
            align-items: flex-start;
            gap: 10px;
            font-size: 14px;
            color: var(--text);
            line-height: 1.5;
          }
          .finalMetaItem strong {
            color: var(--navy);
            display: block;
          }
          .finalCtaBtns {
            display: flex;
            gap: 14px;
            justify-content: center;
            flex-wrap: wrap;
          }
          .btnCustomPrimary {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 14px 30px;
            background: var(--green);
            color: white;
            font-weight: 600;
            border-radius: 8px;
            text-decoration: none;
            transition: background .2s;
            box-shadow: 0 4px 12px rgba(46,139,87,0.25);
          }
          .btnCustomPrimary:hover {
            background: var(--green-dark);
          }
          .btnCustomOutline {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 14px 28px;
            background: white;
            color: var(--navy);
            border: 1.5px solid var(--border);
            font-weight: 600;
            border-radius: 8px;
            text-decoration: none;
            transition: all .2s;
          }
          .btnCustomOutline:hover {
            border-color: var(--green);
            color: var(--green-dark);
          }

          .otherServicesSection {
            margin-top: 52px;
            padding-top: 36px;
            border-top: 1px solid var(--border);
          }
          .otherServicesSection h3 {
            font-family: var(--f-head);
            font-size: clamp(20px, 3vw, 23px);
            color: var(--navy);
            margin-bottom: 20px;
            font-weight: 700;
          }
          .otherServicesGrid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 16px;
          }
          .otherServiceCard {
            background: #f8fafc;
            border: 1px solid var(--border);
            border-radius: 12px;
            padding: 18px;
            text-decoration: none;
            color: var(--navy);
            transition: all .25s ease;
          }
          .otherServiceCard:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 24px rgba(0,0,0,0.08);
            border-color: var(--green-light);
            background: white;
          }
          .otherServiceCard h4 {
            font-family: var(--f-head);
            font-size: 16px;
            font-weight: 700;
            margin-bottom: 6px;
            color: var(--navy);
          }
          .otherServiceCard p {
            font-size: 13px;
            color: var(--text-light);
            line-height: 1.55;
            margin: 0;
          }
        ` }} />

        {/* ── Hero ── */}
        <div className="serviceHero">
          <Link href="/#services" className="serviceBack">
            ← Zurück zur Leistungsübersicht
          </Link>
          <h1>{h1}</h1>
          <p>{intro}</p>
        </div>

        {/* ── Main Container ── */}
        <div className="serviceContainer">
          {/* Main Visual */}
          <div className="serviceImageWrap">
            <Image
              src={primaryImg}
              alt={primaryImgAlt}
              width={900}
              height={400}
              priority
              sizes="(max-width: 768px) 100vw, 900px"
            />
          </div>

          {/* Section 1: Wann ist die Untersuchung nötig? */}
          <section className="serviceSection">
            <h2>{detailed?.whenNeededTitle || `Wann ist eine ${title} nötig?`}</h2>
            {detailed?.whenNeededParagraphs?.map((p, i) => (
              <p key={i}>{p}</p>
            )) || <p>{service?.short}</p>}

            {detailed?.whenNeededPoints?.length > 0 && (
              <ul>
                {detailed.whenNeededPoints.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            )}
          </section>

          {/* Section 2: Wie läuft die Untersuchung ab? */}
          <section className="serviceSection">
            <h2>{detailed?.procedureTitle || 'Wie läuft die Untersuchung ab?'}</h2>
            {detailed?.procedureParagraphs?.map((p, i) => (
              <p key={i}>{p}</p>
            )) || <p>{service?.full}</p>}
          </section>

          {/* Visual Highlight / Diagnostics Card */}
          <div className="visualCard">
            <div className="visualCardImg">
              <Image
                src={secondaryImg}
                alt={secondaryImgAlt}
                width={240}
                height={160}
                loading="lazy"
              />
            </div>
            <div className="visualCardText">
              <h3>Moderne Diagnostik an der Seefeldstrasse 187</h3>
              <p>
                In unserer Praxis im Zürcher Seefeld (Kreis 8) stehen Ihnen modernste diagnostische
                Geräte und ein praxiseigenes Labor für sofortige Auswertungen zur Verfügung.
                Schnelle Terminvergabe und persönliche Begleitung.
              </p>
            </div>
          </div>

          {/* Section 3: Geräte & Praxisausstattung */}
          <section className="serviceSection">
            <h2>{detailed?.equipmentTitle || `${title} direkt in der Praxis`}</h2>
            {detailed?.equipmentParagraphs?.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </section>

          {/* Section 4: Kosten und Krankenkasse */}
          <section className="serviceSection">
            <h2>{detailed?.costsTitle || 'Kosten und Krankenkasse'}</h2>
            {detailed?.costsParagraphs?.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </section>

          {/* Section 5: Häufige Fragen (FAQ) mit FAQPage-Schema */}
          {detailed?.faqs?.length > 0 && (
            <div className="faqSection">
              <h2>Häufige Fragen zu {title} (FAQ)</h2>
              {detailed.faqs.map((faq, i) => (
                <div key={i} className="faqItem">
                  <div className="faqQuestion">{faq.q}</div>
                  <div className="faqAnswer">{faq.a}</div>
                </div>
              ))}
            </div>
          )}

          {/* Final Encadré / Contact Box (Referenzstandard) */}
          <div className="finalContactBox">
            <h3>Termin für {title} in Zürich Seefeld vereinbaren</h3>
            <p>
              Wir nehmen neue Patientinnen und Patienten jederzeit gerne auf. Vereinbaren Sie Ihren
              Termin unkompliziert online oder rufen Sie uns direkt in der Praxis an.
            </p>

            <div className="finalMetaGrid">
              <div className="finalMetaItem">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '3px', color: 'var(--green-dark, #0d7a5f)' }}>
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <div>
                  <strong>Standort:</strong>
                  Hausarztpraxis am Seefeld<br />
                  {SITE.address}
                </div>
              </div>
              <div className="finalMetaItem">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '3px', color: 'var(--green-dark, #0d7a5f)' }}>
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <div>
                  <strong>Telefonische Beratung:</strong>
                  <a href={`tel:${SITE.phoneTel}`} style={{ color: 'var(--green-dark)', fontWeight: 600 }}>
                    {SITE.phone}
                  </a>
                </div>
              </div>
              <div className="finalMetaItem">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '3px', color: 'var(--green-dark, #0d7a5f)' }}>
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <div>
                  <strong>Sprechzeiten:</strong>
                  {SITE.hours}
                </div>
              </div>
            </div>

            <div className="finalCtaBtns">
              <a
                href={SITE.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btnCustomPrimary"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                  <line x1="16" x2="16" y1="2" y2="6" />
                  <line x1="8" x2="8" y1="2" y2="6" />
                  <line x1="3" x2="21" y1="10" y2="10" />
                </svg>
                Online Termin buchen
              </a>
              <a
                href={`tel:${SITE.phoneTel}`}
                className="btnCustomOutline"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Praxis anrufen: {SITE.phone}
              </a>
            </div>
          </div>

          {/* Additional Praxisfoto for visual richness */}
          <div style={{ margin: '32px 0', borderRadius: 12, overflow: 'hidden', border: '1px solid var(--border)' }}>
            <Image
              src={tertiaryImg}
              alt={tertiaryImgAlt}
              width={900}
              height={320}
              loading="lazy"
              style={{ width: '100%', height: 'auto', maxHeight: 300, objectFit: 'cover', display: 'block' }}
            />
            <div style={{ padding: '8px 16px', background: '#f8fafc', fontSize: '13px', color: 'var(--text-light)', textAlign: 'center', fontStyle: 'italic' }}>
              Praxisräumlichkeiten der Hausarztpraxis am Seefeld – Ihr verlässlicher Hausarzt im Zürcher Seefeld (Kreis 8).
            </div>
          </div>

          {/* Internal links to other service pages */}
          {relatedServices.length > 0 && (
            <div className="otherServicesSection">
              <h3>Weitere medizinische Leistungen in Zürich Seefeld</h3>
              <div className="otherServicesGrid">
                {relatedServices.map((s) => (
                  <Link key={s.slug} href={`/leistungen/${s.slug}`} className="otherServiceCard">
                    <h4>{s.title}</h4>
                    <p>{s.short}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
  );
}
