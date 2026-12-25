'use client';
import Image from 'next/image';
import Link from 'next/link';
import { SERVICES } from '@/siteData';

/* ── Tailored Vector Icons for Services ── */
function ServiceIcon({ name, size = 20 }) {
  switch (name) {
    case 'heart':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          <path d="M12 5v4" />
          <path d="M8.5 9h7" />
        </svg>
      );
    case 'lungs':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 4v16" />
          <path d="M12 8c-3.5 0-6.5 2-7.5 5.5C3.5 17 5 20 8 20c2.5 0 4-2 4-5" />
          <path d="M12 8c3.5 0 6.5 2 7.5 5.5C20.5 17 19 20 16 20c-2.5 0-4-2-4-5" />
        </svg>
      );
    case 'scan':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 7V5a2 2 0 0 1 2-2h2" />
          <path d="M17 3h2a2 2 0 0 1 2 2v2" />
          <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
          <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case 'microscope':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 18h8" />
          <path d="M3 22h18" />
          <path d="M14 22a7 7 0 1 0 0-14h-1" />
          <path d="M9 14h2" />
          <path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z" />
        </svg>
      );
    case 'clipboard':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
          <path d="m9 14 2 2 4-4" />
        </svg>
      );
    case 'droplet':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
        </svg>
      );
    case 'award':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M12 8v8" />
          <path d="M8 12h8" />
        </svg>
      );
  }
}

const SERVICE_ENRICHMENT = {
  herzuntersuchung: { icon: 'heart', category: 'Kardiologie', usp: 'EKG vor Ort' },
  lungenuntersuchungen: { icon: 'lungs', category: 'Pneumologie', usp: 'Spirometrie' },
  roentgenuntersuchung: { icon: 'scan', category: 'Radiologie', usp: 'Abklärung & Zuweisung' },
  ohrenspuelung: { icon: 'microscope', category: 'HNO-Pflege', usp: 'Schmerzfrei' },
  fahreignungsabklaerung: { icon: 'clipboard', category: 'Verkehrsmedizin', usp: 'Stufe 1–3' },
  eisenmangel: { icon: 'droplet', category: 'Infusionen', usp: 'Eisen-Zentrum' },
  labor: { icon: 'microscope', category: 'Sofortlabor', usp: 'Ergebnis vor Ort' },
  therapien: { icon: 'cross', category: 'Therapien', usp: 'Ambulant' },
  'vorsorge-checkup': { icon: 'award', category: 'Prävention', usp: 'Ganzheitlich' },
};

const SERVICES_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'MedicalBusiness',
  name: 'Hausarztpraxis am Seefeld – Praxen Jerumed',
  url: 'https://www.praxis-seefeld.ch/#services',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Medizinische Leistungen Zürich Seefeld',
    itemListElement: SERVICES.map((s, idx) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'MedicalProcedure',
        name: s.title,
        description: s.short,
        url: `https://www.praxis-seefeld.ch/leistungen/${s.slug}`,
      },
      position: idx + 1,
    })),
  },
};

export default function ServicesSection() {
  return (
    <section id="services" className="marqueeServicesSection" aria-label="Unsere Leistungen in Zürich Seefeld">
      {/* ── Schema.org Structured Data ── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICES_SCHEMA) }}
      />

      <div className="marqueeServicesInner">
        {/* Header */}
        <div className="marqueeHeader">
          <div className="marqueeEyebrow">
            <span className="marqueeEyebrowDot" />
            <span>Was wir bieten</span>
          </div>
          <h2 className="marqueeTitle">Unsere Leistungen</h2>
          <p className="marqueeSubtitle">
            In unserer Hausarztpraxis an der Seefeldstrasse 187 in Zürich Seefeld (Kreis 8) bieten wir Ihnen
            ein breites Spektrum an moderner Grundversorgung, praxiseigener Sofortdiagnostik und Vorsorgeuntersuchungen:
          </p>
        </div>
      </div>

      {/* ── Smooth Horizontal Moving Slider (Marquee) ── */}
      <div className="marqueeContainer">
        <div className="marqueeTrack">
          {/* Double map for seamless infinite scrolling */}
          {[...SERVICES, ...SERVICES].map((s, i) => {
            const enrich = SERVICE_ENRICHMENT[s.slug] || {};
            const destination = `/leistungen/${s.slug}`;
            return (
              <Link
                key={i}
                id={i < SERVICES.length ? `service-card-${s.slug}` : undefined}
                data-service-slug={s.slug}
                href={destination}
                className="uniformServiceCard"
                aria-label={`Mehr über ${s.title} in Zürich Seefeld erfahren`}
              >
                {/* Visual Header */}
                <div className="cardMediaWrap">
                  <Image
                    className="cardMediaImg"
                    src={s.img}
                    alt={`Hausarztpraxis am Seefeld - ${s.title}`}
                    width={360}
                    height={220}
                    loading="lazy"
                  />
                  <div className="cardMediaOverlay" />

                  {/* Sleek Floating Badges */}
                  <div className="cardBadgesRow">
                    <span className="cardCategoryBadge">{enrich.category || 'Grundversorgung'}</span>
                    <span className="cardUspBadge">{enrich.usp || 'Sofort-Termin'}</span>
                  </div>
                </div>

                {/* Card Body (Clean, attractive, concise) */}
                <div className="cardBodyWrap">
                  <div className="cardTitleRow">
                    <div className="cardIconBubble" aria-hidden="true">
                      <ServiceIcon name={enrich.icon || 'cross'} size={19} />
                    </div>
                    <h3 className="cardTitle">{s.title}</h3>
                  </div>

                  <p className="cardShortDesc">{s.short}</p>

                  <div className="cardActionRow">
                    <span className="cardActionText">Mehr erfahren</span>
                    <span className="cardActionCircle">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

