import { notFound } from 'next/navigation';
import { TEAM, SITE } from '@/siteData';
import { DOCTORS_DETAILED } from '@/data/doctorsDetailedData';
import Image from 'next/image';
import Link from 'next/link';
import {
  PhoneIcon,
  CalendarIcon,
  MapPinIcon,
  ClockIcon,
  ArrowRightIcon,
} from '@/components/Icons';

export async function generateStaticParams() {
  return TEAM.map((member) => ({
    slug: member.slug,
  }));
}

export async function generateMetadata({ params }) {
  const detailed = DOCTORS_DETAILED[params.slug];
  const member = TEAM.find((m) => m.slug === params.slug);
  if (!detailed && !member) return {};

  const name = detailed?.name || member?.name;
  const title = detailed?.metaTitle || `${name} | ${SITE.name}`;
  const description = detailed?.metaDesc || detailed?.lead || member?.bio;
  const photo = detailed?.photo || member?.photo;

  return {
    title,
    description,
    alternates: {
      canonical: `https://www.praxis-seefeld.ch/team/${params.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://www.praxis-seefeld.ch/team/${params.slug}`,
      images: photo
        ? [{ url: photo, width: 800, height: 800, alt: name }]
        : [{ url: '/images/logo.png', width: 800, height: 600, alt: name }],
      type: 'profile',
      locale: 'de_CH',
    },
  };
}

export default function TeamMemberPage({ params }) {
  const detailed = DOCTORS_DETAILED[params.slug];
  const member = TEAM.find((m) => m.slug === params.slug);

  if (!detailed && !member) {
    notFound();
  }

  const name = detailed?.name || member?.name;
  const role = detailed?.role || member?.role;
  const roleDetail = detailed?.roleDetail || member?.roleDetail;
  const photo = detailed?.photo || member?.photo;
  const initials = detailed?.initials || member?.initials || 'MZ';
  const lead = detailed?.lead || member?.bio;
  const experience = detailed?.experience || 'Erfahrener Mediziner';
  const languages = detailed?.languages || member?.languages || 'Deutsch';
  const sections = detailed?.sections || [];
  const faqs = detailed?.faqs || [];

  // Physician Schema
  const physicianSchema = {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    '@id': `https://www.praxis-seefeld.ch/team/${params.slug}#physician`,
    name: name,
    jobTitle: role,
    description: lead,
    image: photo ? `https://www.praxis-seefeld.ch${photo}` : undefined,
    url: `https://www.praxis-seefeld.ch/team/${params.slug}`,
    medicalSpecialty: [
      'GeneralPractice',
      'InternalMedicine',
      'PreventiveMedicine',
    ],
    worksFor: {
      '@type': ['MedicalClinic', 'MedicalBusiness'],
      '@id': 'https://www.praxis-seefeld.ch/#clinic',
      name: 'Hausarztpraxis am Seefeld',
      url: 'https://www.praxis-seefeld.ch',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Seefeldstrasse 187',
      addressLocality: 'Zürich',
      postalCode: '8008',
      addressCountry: 'CH',
    },
    telephone: '+41 44 422 24 13',
    knowsLanguage: languages.split(',').map((l) => l.trim()),
  };

  // BreadcrumbList Schema
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `https://www.praxis-seefeld.ch/team/${params.slug}#breadcrumb`,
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
        name: 'Team',
        item: 'https://www.praxis-seefeld.ch/team',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: name,
        item: `https://www.praxis-seefeld.ch/team/${params.slug}`,
      },
    ],
  };

  // FAQPage Schema
  const faqSchema = faqs.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      }
    : null;

  // Other doctors for internal linking
  const otherDoctors = TEAM.filter((m) => m.slug !== params.slug);

  return (
    <main role="main" className="doctorDetailMain">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(physicianSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
        <style dangerouslySetInnerHTML={{ __html: `
          .doctorDetailMain {
            font-family: var(--f-body);
            color: var(--text);
            background: var(--warm-white);
            min-height: 100vh;
          }
          .doctorHero {
            background: linear-gradient(135deg, var(--navy), var(--navy-dark));
            padding: clamp(48px, 6vw, 76px) 24px clamp(56px, 8vw, 88px);
            text-align: center;
            color: white;
            position: relative;
            overflow: hidden;
          }
          .doctorHero::before {
            content: '';
            position: absolute;
            inset: 0;
            background-image: radial-gradient(rgba(255,255,255,.05) 1px, transparent 1px);
            background-size: 28px 28px;
            pointer-events: none;
          }
          .doctorBack {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            color: #1293ca;
            font-size: 14.5px;
            font-weight: 600;
            text-decoration: none;
            margin-bottom: 20px;
            position: relative;
            z-index: 2;
            transition: opacity .2s;
          }
          .doctorBack:hover {
            opacity: .8;
          }
          .doctorHero h1 {
            font-family: var(--f-head);
            font-size: clamp(28px, 4.5vw, 42px);
            font-weight: 700;
            margin-bottom: 12px;
            position: relative;
            z-index: 2;
            line-height: 1.25;
            color: white;
          }
          .doctorHeroSubtitle {
            color: #82c2e6;
            font-size: clamp(16px, 2.2vw, 19px);
            font-weight: 600;
            max-width: 760px;
            margin: 0 auto;
            position: relative;
            z-index: 2;
          }

          .doctorContainer {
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

          .doctorProfileHeader {
            display: flex;
            flex-direction: column;
            gap: 28px;
            padding-bottom: 36px;
            border-bottom: 1px solid var(--border);
            margin-bottom: 36px;
          }
          @media (min-width: 640px) {
            .doctorProfileHeader {
              flex-direction: row;
              align-items: center;
            }
          }

          .doctorPhotoWrap {
            width: 180px;
            height: 180px;
            border-radius: 16px;
            overflow: hidden;
            flex-shrink: 0;
            box-shadow: 0 8px 24px rgba(0,0,0,0.1);
            border: 3px solid white;
            outline: 1px solid var(--border);
            margin: 0 auto;
          }
          @media (min-width: 640px) {
            .doctorPhotoWrap {
              margin: 0;
            }
          }
          .doctorPhoto {
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: top center;
          }
          .doctorAvatar {
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #e3f4fb, #c5e7f7);
            color: #0e75a3;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 56px;
            font-weight: 700;
            font-family: var(--f-head);
          }

          .doctorHeaderMeta {
            flex: 1;
            text-align: center;
          }
          @media (min-width: 640px) {
            .doctorHeaderMeta {
              text-align: left;
            }
          }

          .doctorBadges {
            display: flex;
            gap: 8px;
            flex-wrap: wrap;
            justify-content: center;
            margin-bottom: 12px;
          }
          @media (min-width: 640px) {
            .doctorBadges {
              justify-content: flex-start;
            }
          }
          .doctorBadge {
            display: inline-block;
            font-size: 12px;
            font-weight: 700;
            letter-spacing: 0.5px;
            color: #0e75a3;
            background: #e3f4fb;
            padding: 4px 12px;
            border-radius: 20px;
          }

          .doctorLeadText {
            font-size: 16.5px;
            line-height: 1.8;
            color: var(--text);
            margin-bottom: 24px;
            font-weight: 450;
          }

          .doctorMetaStrip {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 12px;
            background: var(--cream);
            padding: 16px 20px;
            border-radius: 12px;
            border: 1px solid var(--border);
            margin-bottom: 36px;
            font-size: 14px;
          }
          .doctorMetaItem strong {
            display: block;
            color: var(--navy);
            font-size: 12px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 2px;
          }

          .doctorSection {
            margin-bottom: 36px;
          }
          .doctorSection h2 {
            font-family: var(--f-head);
            font-size: clamp(20px, 3vw, 24px);
            font-weight: 700;
            color: var(--navy);
            margin-bottom: 16px;
            line-height: 1.35;
            position: relative;
            padding-bottom: 10px;
          }
          .doctorSection h2::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 0;
            width: 44px;
            height: 3px;
            background: #0e75a3;
            border-radius: 2px;
          }
          .doctorSection p {
            font-size: 15.5px;
            line-height: 1.85;
            color: var(--text-light);
            margin-bottom: 14px;
          }
          .doctorSection ul {
            list-style: none;
            padding: 0;
            margin: 16px 0 20px;
          }
          .doctorSection li {
            position: relative;
            padding-left: 28px;
            font-size: 15px;
            line-height: 1.75;
            color: var(--text-light);
            margin-bottom: 10px;
          }
          .doctorSection li::before {
            content: '✓';
            position: absolute;
            left: 0;
            top: 0;
            color: var(--green);
            font-weight: bold;
            font-size: 16px;
          }

          /* FAQ Accordion / Cards */
          .doctorFaqSection {
            background: #f8fafc;
            border: 1px solid var(--border);
            border-radius: 14px;
            padding: clamp(24px, 4vw, 36px);
            margin: 40px 0;
          }
          .doctorFaqSection h2 {
            font-family: var(--f-head);
            font-size: clamp(20px, 3vw, 24px);
            font-weight: 700;
            color: var(--navy);
            margin-bottom: 20px;
          }
          .doctorFaqItem {
            margin-bottom: 18px;
            padding-bottom: 18px;
            border-bottom: 1px solid #e2e8f0;
          }
          .doctorFaqItem:last-child {
            margin-bottom: 0;
            padding-bottom: 0;
            border-bottom: none;
          }
          .doctorFaqQ {
            font-family: var(--f-head);
            font-size: 16.5px;
            color: var(--navy);
            font-weight: 700;
            margin-bottom: 8px;
          }
          .doctorFaqA {
            font-size: 15px;
            line-height: 1.75;
            color: var(--text-light);
          }

          /* Final Booking CTA Box */
          .doctorCtaBox {
            background: linear-gradient(135deg, #e3f4fb, #ffffff);
            border: 2px solid #0e75a3;
            border-radius: 16px;
            padding: clamp(28px, 5vw, 40px);
            margin: 44px 0 32px;
            text-align: center;
            box-shadow: 0 8px 30px rgba(14,117,163,0.1);
          }
          .doctorCtaBox h3 {
            font-family: var(--f-head);
            font-size: clamp(22px, 3.5vw, 26px);
            color: var(--navy);
            margin-bottom: 12px;
            font-weight: 700;
          }
          .doctorCtaBox p {
            font-size: 15.5px;
            color: var(--text-light);
            max-width: 620px;
            margin: 0 auto 24px;
            line-height: 1.65;
          }
          .doctorCtaBtns {
            display: flex;
            gap: 14px;
            justify-content: center;
            flex-wrap: wrap;
          }
          .btnDoctorPrimary {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 14px 30px;
            background: #0e75a3;
            color: white;
            font-weight: 600;
            border-radius: 8px;
            text-decoration: none;
            transition: background .2s;
            box-shadow: 0 4px 12px rgba(14,117,163,0.25);
          }
          .btnDoctorPrimary:hover {
            background: #0b5c80;
          }
          .btnDoctorOutline {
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
          .btnDoctorOutline:hover {
            border-color: #0e75a3;
            color: #0e75a3;
          }

          /* Colleague Cards (Internal linking) */
          .colleaguesSection {
            margin-top: 48px;
            padding-top: 36px;
            border-top: 1px solid var(--border);
          }
          .colleaguesSection h3 {
            font-family: var(--f-head);
            font-size: clamp(20px, 3vw, 23px);
            color: var(--navy);
            margin-bottom: 20px;
            font-weight: 700;
          }
          .colleaguesGrid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
            gap: 16px;
          }
          .colleagueCard {
            display: flex;
            gap: 16px;
            align-items: center;
            background: #f8fafc;
            border: 1px solid var(--border);
            border-radius: 12px;
            padding: 16px;
            text-decoration: none;
            color: inherit;
            transition: all .25s ease;
          }
          .colleagueCard:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 24px rgba(0,0,0,0.08);
            border-color: #0e75a3;
            background: white;
          }
          .colleagueImg {
            width: 64px;
            height: 64px;
            border-radius: 50%;
            object-fit: cover;
            flex-shrink: 0;
            border: 2px solid white;
            box-shadow: 0 2px 8px rgba(0,0,0,0.08);
          }
          .colleagueAvatarSmall {
            width: 64px;
            height: 64px;
            border-radius: 50%;
            background: #e3f4fb;
            color: #0e75a3;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 700;
            font-size: 22px;
            flex-shrink: 0;
          }
          .colleagueInfo h4 {
            font-family: var(--f-head);
            font-size: 16px;
            font-weight: 700;
            color: var(--navy);
            margin-bottom: 2px;
          }
          .colleagueInfo p {
            font-size: 13px;
            color: var(--text-light);
            margin-bottom: 6px;
          }
          .colleagueLink {
            font-size: 12.5px;
            color: #0e75a3;
            font-weight: 600;
          }
        ` }} />

        {/* ── Hero ── */}
        <div className="doctorHero">
          <Link href="/team" className="doctorBack">
            ← Zurück zur Teamübersicht
          </Link>
          <h1>{name}</h1>
          <p className="doctorHeroSubtitle">{role}</p>
        </div>

        {/* ── Container ── */}
        <div className="doctorContainer">
          {/* Header Card */}
          <div className="doctorProfileHeader">
            <div className="doctorPhotoWrap">
              {photo ? (
                <Image
                  src={photo}
                  alt={name}
                  width={200}
                  height={200}
                  className="doctorPhoto"
                  priority
                />
              ) : (
                <div className="doctorAvatar">{initials}</div>
              )}
            </div>
            <div className="doctorHeaderMeta">
              <div className="doctorBadges">
                <span className="doctorBadge">{experience}</span>
                <span className="doctorBadge">FMH akkreditiert</span>
                <span className="doctorBadge">Zürich Kreis 8</span>
              </div>
              <p className="doctorLeadText">{lead}</p>
            </div>
          </div>

          {/* Quick Meta Strip */}
          <div className="doctorMetaStrip">
            <div className="doctorMetaItem">
              <strong>Funktion & Titel</strong>
              <span>{role}</span>
            </div>
            <div className="doctorMetaItem">
              <strong>Standort</strong>
              <span>Seefeldstrasse 187, 8008 Zürich</span>
            </div>
            <div className="doctorMetaItem">
              <strong>Sprachen</strong>
              <span>{languages}</span>
            </div>
            <div className="doctorMetaItem">
              <strong>Patientenaufnahme</strong>
              <span style={{ color: '#16a34a', fontWeight: 600 }}>Neue Patienten willkommen</span>
            </div>
          </div>

          {/* Bio & Specialty Sections */}
          {sections.map((sec, idx) => (
            <section key={idx} className="doctorSection">
              <h2>{sec.title}</h2>
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
              {sec.bulletPoints && (
                <ul>
                  {sec.bulletPoints.map((pt, ptIdx) => (
                    <li key={ptIdx}>{pt}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* FAQs */}
          {faqs.length > 0 && (
            <div className="doctorFaqSection">
              <h2>Häufige Fragen zu {name}</h2>
              {faqs.map((faq, fIdx) => (
                <div key={fIdx} className="doctorFaqItem">
                  <div className="doctorFaqQ">{faq.q}</div>
                  <div className="doctorFaqA">{faq.a}</div>
                </div>
              ))}
            </div>
          )}

          {/* Booking CTA */}
          <div className="doctorCtaBox">
            <h3>Termin bei {name} vereinbaren</h3>
            <p>
              Vereinbaren Sie Ihren Termin bequem online über unser Buchungssystem oder
              kontaktieren Sie uns direkt telefonisch während der Praxisöffnungszeiten.
            </p>
            <div className="doctorCtaBtns">
              <a
                href={SITE.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btnDoctorPrimary"
              >
                <CalendarIcon /> Online Termin buchen
              </a>
              <a href={`tel:${SITE.phoneTel}`} className="btnDoctorOutline">
                <PhoneIcon /> Praxis anrufen: {SITE.phone}
              </a>
            </div>
          </div>

          {/* Colleague Links (Internal linking) */}
          {otherDoctors.length > 0 && (
            <div className="colleaguesSection">
              <h3>Weitere Ärztinnen & Ärzte unseres Praxisteams</h3>
              <div className="colleaguesGrid">
                {otherDoctors.map((colleague) => (
                  <Link
                    key={colleague.slug}
                    href={`/team/${colleague.slug}`}
                    className="colleagueCard"
                  >
                    {colleague.photo ? (
                      <Image
                        src={colleague.photo}
                        alt={colleague.name}
                        width={64}
                        height={64}
                        className="colleagueImg"
                        loading="lazy"
                      />
                    ) : (
                      <div className="colleagueAvatarSmall">{colleague.initials}</div>
                    )}
                    <div className="colleagueInfo">
                      <h4>{colleague.name}</h4>
                      <p>{colleague.role}</p>
                      <span className="colleagueLink">Profil ansehen →</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
  );
}
