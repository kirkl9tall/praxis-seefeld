import Image from 'next/image';
import Link from 'next/link';
import { SITE, FEATURES } from '@/data/siteData';
import { SERVICES_INTRO } from '@/data/services';
import { HOME_FAQ } from '@/data/homeFaq';
import { TEAM } from '@/data/team';
import { SHOW_MED_ESTHEC } from '@/data/switches';
import { CLINIC_FULL, CLINIC_ID } from '@/data/clinicSchema';
import { pageMeta } from '@/data/pageMeta';
import JsonLd from '@/components/JsonLd';
import FadeIn from '@/components/FadeIn';
import SectionTitle from '@/components/SectionTitle';
import MedicalHero from '@/components/MedicalHero';
import PhotoSlider from '@/components/PhotoSlider';
import AboutDialog from '@/components/AboutDialog';
import ServiceGroups from '@/components/ServiceGroups';
import LongevityIsland from '@/components/LongevityIsland';
import FaqList from '@/components/FaqList';
import MapEmbed from '@/components/MapEmbed';
import {
  PhoneIcon, MailIcon, MapPinIcon, ClockIcon, CalendarIcon, ArrowRightIcon, StarIcon,
} from '@/components/Icons';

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

      {/* ══════════ HERO ══════════ */}
      <section id="hero" className="hero">
        <div className="heroOrb1" /><div className="heroOrb2" /><div className="heroDots" />
        <div className="heroInner">
          <div className="heroGrid">
            <div className="heroContent">
              <div className="heroBadges">
                <div className="heroBadge"><span className="heroBadgeDot" />IHRE GESUNDHEIT IM FOKUS</div>
                <div className="heroBadge"><span className="heroBadgeDot heroBadgeDotBlue" />SCHNELLE ONLINE- &amp; TELEFONISCHE TERMINVERGABE</div>
              </div>
              <h1 className="heroTitle">Ihre Hausarztpraxis in Zürich-Seefeld</h1>
              <p className="heroTitleAccent">Neue Patienten willkommen</p>
              <p className="heroDesc">Ihr persönlicher medizinischer Ansprechpartner im Herzen von Zürich-Seefeld an der Seefeldstrasse 187. Wir bieten Ihnen hausärztliche Grundversorgung, präventive Medizin und individuelle Beratung in vertrauensvoller Atmosphäre.</p>
              <div className="heroBtns">
                <a href={SITE.bookingUrl} {...newTab} className="btn btnPrimary btnLarge"><CalendarIcon /> Termin vereinbaren</a>
                <a href={`tel:${SITE.phoneTel}`} className="btn btnSecondary"><PhoneIcon /> {SITE.phone}</a>
              </div>
              <p className="heroNote">{SITE.hoursNote}</p>
            </div>
            <div className="heroVisual">
              <MedicalHero />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ FEATURES ══════════ */}
      <section className="features">
        <div className="featuresInner">
          <div className="featuresGrid">
            {FEATURES.map((f, i) => (
              <FadeIn key={f.label} delay={i * 0.1}>
                <div className="featureCard">
                  <div className="featureEmoji" aria-hidden="true">{f.emoji}</div>
                  <div className="featureLabel">{f.label}</div>
                  <div className="featureSub">{f.sub}</div>
                  <div className="featureDesc">{f.desc}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ ABOUT ══════════ */}
      <section id="about" className="about">
        <div className="aboutInner">
          <div className="aboutGrid">
            <FadeIn className="aboutVisual">
              <PhotoSlider photos={SITE.praxisPhotos} />
            </FadeIn>
            <FadeIn delay={0.2} className="aboutText">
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
            <div className="servicesEyebrow"><span className="servicesEyebrowDot" />Was wir bieten</div>
            <h2 id="services-title" className="servicesTitle">Unsere Leistungen</h2>
            <p className="servicesIntro">{SERVICES_INTRO}</p>
          </div>
          <ServiceGroups level={3} />
          <div className="servicesAll">
            <Link href="/leistungen" className="btn btnOutline">Alle Leistungen ansehen <ArrowRightIcon /></Link>
          </div>
        </div>
      </section>

      {/* ══════════ REGENERATIVE MEDIZIN & LONGEVITY ══════════ */}
      <LongevityIsland />

      {/* ══════════ MED-ESTHEC BANNER ══════════ */}
      {SHOW_MED_ESTHEC && (
        <section className="medEsthec">
          <div className="medEsthecInner">
            <FadeIn className="medEsthecContent">
              <div className="medEsthecLogoWrap">
                <Image src="/images/medesthec-logo.webp" alt="Med-Esthec" className="medEsthecLogo" width={340} height={340} sizes="170px" />
              </div>
              <div className="medEsthecText">
                <p className="medEsthecSub">Auch in unserer Praxis</p>
                <h2 className="medEsthecTitle">Ästhetische Medizin</h2>
                <p className="medEsthecDesc">
                  Hautverjüngung, Faltenbehandlung, PRP-Therapie und mehr – professionelle ästhetische Behandlungen direkt in unserer Praxis in Zürich-Seefeld.
                </p>
                <a href="https://www.med-esthec.ch" {...newTab} className="btn btnMedEsthec">
                  Mehr über Med-Esthec erfahren <ArrowRightIcon />
                </a>
              </div>
            </FadeIn>
          </div>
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
          <p className="teamDesc">Unsere Ärzte nehmen sich Zeit für Ihre Gesundheit – von der akuten Beschwerde bis zur Vorsorge.</p>
          <div className="teamGrid">
            {TEAM.map((d, i) => (
              <FadeIn key={d.slug} delay={i * 0.1}>
                <Link href={`/team/${d.slug}`} className="teamCard teamCardClickable">
                  <Image src={d.photo} alt={d.name} className="teamPhoto" width={400} height={400} sizes="(max-width: 600px) 60vw, 280px" loading="lazy" />
                  <h3>{d.name}</h3>
                  <p>{d.role}</p>
                  {d.roleDetail && <p>{d.roleDetail}</p>}
                  <p className="teamLanguages">Sprachen: {d.languages}</p>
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
