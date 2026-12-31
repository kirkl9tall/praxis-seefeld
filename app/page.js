import DoctorIcon from '@/components/DoctorIcon';
import TeamFocus from '@/components/TeamFocus';
import Image from 'next/image';
import Link from 'next/link';
import { SITE, FEATURES } from '@/data/siteData';
import { SERVICES_INTRO, SERVICE_GROUPS } from '@/data/services';
import { ARTICLES } from '@/data/articles';
import { HOME_FAQ } from '@/data/homeFaq';
import { TEAM } from '@/data/team';
import { GROUP_TEAM } from '@/data/groupTeam';
import { SHOW_MED_ESTHEC } from '@/data/switches';
import { CLINIC_FULL, CLINIC_ID } from '@/data/clinicSchema';
import { pageMeta } from '@/data/pageMeta';
import JsonLd from '@/components/JsonLd';
import FadeIn from '@/components/FadeIn';
import SectionTitle from '@/components/SectionTitle';
import HeroSection from '@/components/HeroSection';
import PhotoSlider from '@/components/PhotoSlider';
import AboutDialog from '@/components/AboutDialog';
import ServiceStage from '@/components/ServiceStage';
import ArticleTile from '@/components/ArticleTile';
import { ICONS } from '@/components/serviceIcons';
import LongevityIsland from '@/components/LongevityIsland';
import FaqList from '@/components/FaqList';
import MapEmbed from '@/components/MapEmbed';
import {
  PhoneIcon, MailIcon, MapPinIcon, ClockIcon, CalendarIcon, ArrowRightIcon, StarIcon,
} from '@/components/Icons';

/* The doctors of this practice first, then the colleagues of the other Praxen Jerumed */
const WHOLE_TEAM = [
  ...TEAM.map((d) => ({ ...d, href: `/team/${d.slug}`, places: 'Zürich-Seefeld' })),
  ...GROUP_TEAM.map((d) => ({ ...d, href: d.url })),
];

export const metadata = pageMeta({
  title: 'Hausarzt in Zürich-Seefeld',
  description: 'Hausarztpraxis in Zürich-Seefeld, Seefeldstrasse 187: Akutsprechstunde, Check-up, Labor, EKG und Impfungen. Neue Patienten willkommen, nur mit Termin.',
  path: '',
});

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  name: SITE.name,
  url: SITE.url,
  inLanguage: 'de-CH',
  publisher: { '@id': CLINIC_ID },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${SITE.url}/#faq`,
  mainEntity: HOME_FAQ.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

const ABOUT = [
  { icon: '🏥', title: 'Unsere Praxis', text: 'Unsere Praxis liegt im Herzen von Zürich-Seefeld. Praxislabor, EKG und Lungenfunktionstest finden Sie direkt in der Praxis.' },
  { icon: '💚', title: 'Was wir bieten', text: 'Hausärztliche Betreuung, Vorsorgeuntersuchungen, Diagnostik mit EKG und Spirometrie, Laboranalysen, Impfungen, Eiseninfusionen, PRP-Therapie und verkehrsmedizinische Untersuchungen.' },
  { icon: '🤝', title: 'Unser Engagement', text: 'Persönliche Betreuung steht bei uns an erster Stelle. Wir nehmen uns Zeit für jede Patientin und jeden Patienten und arbeiten eng mit Fachärzten, Spitälern und Apotheken der Region zusammen.' },
  { icon: '🎯', title: 'Unsere Vision', text: 'Wir möchten Ihr verlässlicher Gesundheitspartner sein – ein Leben lang. Durch gezielte Prävention, individuelle Beratung und eine offene, vertrauensvolle Arzt-Patient-Beziehung tragen wir zu Ihrer langfristigen Gesundheit und Ihrem Wohlbefinden bei.' },
];

const CONTACT = [
  { Icon: MapPinIcon, title: 'Adresse', lines: [SITE.addressStreet, SITE.addressCity], href: SITE.mapsLink, external: true },
  { Icon: PhoneIcon, title: 'Telefon', lines: [SITE.phone], href: `tel:${SITE.phoneTel}` },
  { Icon: MailIcon, title: 'E-Mail', lines: [SITE.email], href: `mailto:${SITE.email}` },
  { Icon: CalendarIcon, title: 'Online-Termin', lines: ['Jetzt buchen'], href: SITE.bookingUrl, external: true },
];

const newTab = { target: '_blank', rel: 'noopener noreferrer' };

export default function HomePage() {
  return (
    <main id="main" tabIndex={-1}>
      <JsonLd data={CLINIC_FULL} />
      <JsonLd data={websiteSchema} />
      <JsonLd data={faqSchema} />

      <HeroSection />

      {/* ══════════ FEATURES ══════════ */}
      <section className="features" aria-label="Das finden Sie bei uns">
        <ul className="featuresInner" role="list">
          {FEATURES.map((f) => {
            const Icon = ICONS[f.icon];
            return (
              <li key={f.label}>
                <Icon size={30} strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <h2>{f.label}</h2>
                  <p className="featureSub">{f.sub}</p>
                  <p>{f.desc}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ══════════ ABOUT ══════════ */}
      <section id="about" className="about">
        <div className="aboutInner">
          <div className="aboutGrid">
            <FadeIn className="aboutVisual">
              <PhotoSlider photos={SITE.praxisPhotos} />
            </FadeIn>
            <FadeIn className="aboutText">
              <p className="sectionSub">Über unsere Praxis</p>
              <h2 className="sectionH2 aboutTitle">Praxislabor, EKG und Lungenfunktionstest direkt in der Praxis</h2>
              <p>In unserer Praxis bieten wir Ihnen eine umfassende, auf Ihre individuellen Bedürfnisse abgestimmte Betreuung. Unser Team legt grössten Wert auf persönliche Betreuung, Vertrauen und Prävention.</p>
              <p>Unser Angebot reicht von der hausärztlichen Betreuung mit Vorsorge, Diagnostik und Therapie bis zu Akutbehandlungen nach Voranmeldung.</p>
              <p>Wir arbeiten eng mit Fachärzten, Spitälern und Apotheken der Region Zürich zusammen.</p>
              <AboutDialog>
                <div className="aboutDialogHead">
                  <p>{SITE.name}</p>
                  <h2 id="about-dialog-title">Mehr über uns</h2>
                </div>
                <div className="aboutDialogBody">
                  {ABOUT.map((a) => (
                    <div key={a.title} className="aboutDialogItem">
                      <span aria-hidden="true">{a.icon}</span>
                      <div><h3>{a.title}</h3><p>{a.text}</p></div>
                    </div>
                  ))}
                  <a href={SITE.bookingUrl} {...newTab} className="btn btnPrimary"><CalendarIcon /> Termin vereinbaren</a>
                </div>
              </AboutDialog>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ══════════ SERVICES ══════════ */}
      <section id="services" className="services" aria-labelledby="services-title">
        <div className="servicesInner">
          <div className="servicesHeader">
            <h2 id="services-title" className="servicesTitle">Unsere Leistungen</h2>
            <p className="servicesIntro">{SERVICES_INTRO}</p>
          </div>
          <ServiceStage groups={SERVICE_GROUPS} />
          <div className="servicesAll">
            <Link href="/leistungen" className="btn btnOutline">Alle Leistungen ansehen <ArrowRightIcon /></Link>
          </div>
        </div>
      </section>

      {/* ══════════ REGENERATIVE MEDIZIN & LONGEVITY ══════════ */}
      <LongevityIsland />

      {/* ══════════ MED-ESTHEC BANNER ══════════ */}
      {SHOW_MED_ESTHEC && (
        <section className="partner" aria-labelledby="partner-title">
          <FadeIn className="partnerCard">
            <Image src="/images/medesthec-logo.webp" alt="Med-Esthec" width={132} height={132} sizes="132px" loading="lazy" />
            <div>
              <h2 id="partner-title">Ästhetische Medizin</h2>
              <p>
              Hautverjüngung, Faltenbehandlung, PRP-Therapie und mehr – professionelle ästhetische Behandlungen direkt in unserer Praxis in Zürich-Seefeld.
            </p>
            </div>
            <a href="https://www.med-esthec.ch/" target="_blank" rel="noopener noreferrer" className="btn">Zu Med-Esthec</a>
          </FadeIn>
        </section>
      )}

      {/* ══════════ PREVENTION ══════════ */}
      <section className="prevention">
        <div className="preventionDots" />
        <div className="preventionInner">
          <FadeIn>
            <SectionTitle sub="Prävention & Pflege" title="Vorsorge, Impfungen & Verkehrsmedizin in Zürich-Seefeld" light />
            <p>Wir beraten Sie zu Ernährung, Bewegung, Stressbewältigung und Krankheitsfrüherkennung. Durch gezielte Prävention helfen wir Ihnen, Risiken frühzeitig zu erkennen.</p>
            <a href={SITE.bookingUrl} {...newTab} className="btn btnGreenDark btnLarge"><CalendarIcon /> Jetzt Termin vereinbaren</a>
          </FadeIn>
        </div>
      </section>

      {/* ══════════ TEAM ══════════ */}
      <section id="team" className="team">
        <div className="teamInner">
          <SectionTitle sub="Unser Team" title="Wir sprechen Deutsch, Arabisch, Englisch und Griechisch" />
          <p className="teamDesc">Unsere Ärzte nehmen sich Zeit für Ihre Gesundheit – von der akuten Beschwerde bis zur Vorsorge. Bei jeder Person steht, wo ihre Sprechstunde stattfindet.</p>
          <TeamFocus />
          <div className="teamGrid teamAll">
            {WHOLE_TEAM.map((d) => (
              <FadeIn key={d.href}>
                <Link href={d.href} {...(d.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="teamCard teamCardClickable">
                  {d.photo
                    ? <Image src={d.photo} alt={d.name} className="teamPhoto" width={400} height={400} sizes="(max-width: 600px) 60vw, 280px" loading="lazy" />
                    : <span className="teamPhoto teamIcon"><DoctorIcon /></span>}
                  <h3>{d.name}</h3>
                  {d.role && <p>{d.role}</p>}
                  {d.roleDetail && <p>{d.roleDetail}</p>}
                  {d.languages && <p className="teamLanguages">Sprachen: {d.languages}</p>}
                  <p className="teamPlace">Sprechstunde in: {d.places}</p>
                  <span className="teamMore">Arztprofil ansehen →</span>
                </Link>
              </FadeIn>
            ))}
          </div>
          <div className="sectionMore">
            <Link href="/team" className="btn btnOutline">Unser Ärzteteam kennenlernen →</Link>
          </div>
        </div>
      </section>

      {/* ══════════ RATGEBER ══════════ */}
      <section className="homeBlog" aria-labelledby="home-blog-title">
        <div className="blogInner">
          <div className="homeBlogHead">
            <h2 id="home-blog-title">Aus unserem Ratgeber</h2>
            <Link href="/ratgeber" className="btn btnOutline">Alle Beiträge lesen <ArrowRightIcon /></Link>
          </div>
          <div className="tileRow">
            {ARTICLES.slice(0, 3).map((a) => <ArticleTile key={a.slug} article={a} Heading="h3" />)}
          </div>
        </div>
      </section>

      {/* ══════════ FAQ ══════════ */}
      <section id="faq" className="faqSection">
        <div className="faqInner">
          <SectionTitle sub="Häufige Fragen" title="Fragen & Antworten zu unserer Praxis in Zürich-Seefeld" />
          <FaqList items={HOME_FAQ} />
          <div className="faqCtaWrap">
            <a href={SITE.bookingUrl} {...newTab} className="btn btnPrimary"><CalendarIcon /> Online Termin vereinbaren</a>
            <a href={`tel:${SITE.phoneTel}`} className="btn btnOutline"><PhoneIcon /> {SITE.phone}</a>
          </div>
        </div>
      </section>

      {/* ══════════ CONTACT ══════════ */}
      <section id="contact" className="contact">
        <div className="contactInner">
          <SectionTitle sub="Kontakt" title="So erreichen Sie uns" />
          <div className="contactGrid">
            {CONTACT.map(({ Icon, title, lines, href, external }) => (
              <a key={title} href={href} {...(external ? newTab : {})} className="contactCard">
                <div className="contactCardIcon"><Icon /></div>
                <h3>{title}</h3>
                {lines.map((l) => <p key={l}>{l}</p>)}
              </a>
            ))}
          </div>
          <p className="contactHours"><ClockIcon /> <span><strong>Öffnungszeiten:</strong> {SITE.hoursFull}</span></p>
          <div className="sectionMore">
            <a href={SITE.googleBusiness} {...newTab} className="btn btnPrimary"><StarIcon size={18} /> Bewerten Sie uns auf Google</a>
          </div>
          <MapEmbed src={SITE.mapEmbed} link={SITE.mapsLink}>
            <strong>{SITE.name}</strong><br />{SITE.address}
          </MapEmbed>
        </div>
      </section>

      {/* ══════════ HOURS STRIP ══════════ */}
      <section className="hoursStrip" aria-label="Öffnungszeiten">
        <div className="hoursInner">
          <div className="hoursText"><ClockIcon /><span><strong>Öffnungszeiten:</strong> {SITE.hoursFull}</span></div>
          <a href={SITE.bookingUrl} {...newTab} className="btn btnWhite">Jetzt Termin buchen</a>
        </div>
      </section>
    </main>
  );
}
