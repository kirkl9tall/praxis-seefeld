import Link from 'next/link';
import Image from 'next/image';
import { SITE } from '@/siteData';

export const metadata = {
  title: 'Strassenverkehrsuntersuchung Zürich Seefeld | Verkehrsmedizin Stufe 1–3',
  description:
    'Amtlich anerkannte Strassenverkehrsuntersuchung Zürich im Seefeld (Kreis 8): Stufe 1, Strassenverkehrsuntersuchung Stufe 2 Zürich & Verkehrsmedizin Stufe 3 Seefeld (StVA). Fahreignungsuntersuchung Zürich jetzt online buchen!',
  alternates: {
    canonical: 'https://www.praxis-seefeld.ch/verkehrsmedizin',
  },
  openGraph: {
    title: 'Strassenverkehrsuntersuchung Zürich Seefeld | Verkehrsmedizin Stufe 1–3',
    description:
      'Amtlich anerkannte verkehrsmedizinische Untersuchung Zürich und Fahreignungsuntersuchung Zürich der Stufen 1 bis 3 für das Strassenverkehrsamt an der Seefeldstrasse 187.',
    url: 'https://www.praxis-seefeld.ch/verkehrsmedizin',
    images: [
      {
        url: '/images/services/Fahreignungsabklärung.jpg',
        width: 800,
        height: 600,
        alt: 'Verkehrsmedizinische Untersuchung in Zürich Seefeld',
      },
    ],
    type: 'article',
    locale: 'de_CH',
  },
};

export default function VerkehrsmedizinSeefeldPage() {
  const procedureSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    '@id': 'https://www.praxis-seefeld.ch/verkehrsmedizin#procedure',
    name: 'Verkehrsmedizinische Kontrolluntersuchung Stufen 1, 2 und 3',
    description:
      'Amtlich anerkannte verkehrsmedizinische Fahreignungsuntersuchung der Stufen 1 bis 3 nach den Richtlinien des Strassenverkehrsamtes für Senioren ab 75, Berufschauffeure und bei behördlichen Auflagen.',
    url: 'https://www.praxis-seefeld.ch/verkehrsmedizin',
    image: 'https://www.praxis-seefeld.ch/images/services/Fahreignungsabklärung.jpg',
    procedureType: 'http://schema.org/NoninvasiveProcedure',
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
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Verkehrsmedizinische Untersuchungen & Fahreignung (Stufen 1–3)',
        itemListElement: [
          {
            '@type': 'Offer',
            name: 'Verkehrsmedizinische Untersuchung Stufe 1',
            description: 'Gesetzlich vorgeschriebene verkehrsmedizinische Kontrolluntersuchung alle 2 Jahre für Senioren ab 75 Jahren (Kat. A, A1, B, B1, F, G, M) gemäss SVG.',
            category: 'Verkehrsmedizin',
            url: 'https://www.praxis-seefeld.ch/verkehrsmedizin',
            priceCurrency: 'CHF',
          },
          {
            '@type': 'Offer',
            name: 'Verkehrsmedizinische Untersuchung Stufe 2',
            description: 'Periodische verkehrsmedizinische Eignungsprüfung der 2. medizinischen Gruppe für Berufschauffeure (LKW Kat. C/C1, Bus Kat. D/D1, Taxi BPT, Ambulanz) gemäss SVG.',
            category: 'Verkehrsmedizin',
            url: 'https://www.praxis-seefeld.ch/verkehrsmedizin',
            priceCurrency: 'CHF',
          },
          {
            '@type': 'Offer',
            name: 'Verkehrsmedizinische Untersuchung Stufe 3',
            description: 'Spezialisierte verkehrsmedizinische Abklärung bei Vorerkrankungen (Herz, Diabetes, Schlaganfall, Epilepsie) und behördliche Auflagen nach Führerausweisentzug.',
            category: 'Verkehrsmedizin',
            url: 'https://www.praxis-seefeld.ch/verkehrsmedizin',
            priceCurrency: 'CHF',
          },
          {
            '@type': 'Offer',
            name: 'Fahreignungsuntersuchung',
            description: 'Amtlich anerkannte Beurteilung der Fahreignung nach den Richtlinien des Strassenverkehrsamtes (StVA) und der Schweizerischen Gesellschaft für Rechtsmedizin (SGRM).',
            category: 'Verkehrsmedizin',
            url: 'https://www.praxis-seefeld.ch/verkehrsmedizin',
            priceCurrency: 'CHF',
          },
          {
            '@type': 'Offer',
            name: 'Strassenverkehrsuntersuchung',
            description: 'Behördliche Kontrolluntersuchung für das Strassenverkehrsamt (StVA Zürich & Schweiz) mit Sehtest, Hörtest, kognitiver Prüfung und Attestausstellung.',
            category: 'Verkehrsmedizin',
            url: 'https://www.praxis-seefeld.ch/verkehrsmedizin',
            priceCurrency: 'CHF',
          },
          {
            '@type': 'Offer',
            name: 'Ärztliche Untersuchung für den Führerausweis',
            description: 'Offizielle ärztliche Eignungsuntersuchung zur Erteilung, Verlängerung oder Wiedererteilung des Führerausweises bei anerkannten Vertrauensärzten (Dr. Abuawad & Frau Dr. Rodrigues).',
            category: 'Verkehrsmedizin',
            url: 'https://www.praxis-seefeld.ch/verkehrsmedizin',
            priceCurrency: 'CHF',
          },
        ],
      },
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': 'https://www.praxis-seefeld.ch/verkehrsmedizin#breadcrumb',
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
        name: 'Verkehrsmedizin (Stufen 1–3)',
        item: 'https://www.praxis-seefeld.ch/verkehrsmedizin',
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Bieten Sie die Strassenverkehrsuntersuchung Zürich und Verkehrsmedizin Stufe 3 Seefeld an?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Ja, an der Seefeldstrasse 187 bieten wir die behördlich anerkannte Strassenverkehrsuntersuchung Zürich für Senioren (Stufe 1), die Strassenverkehrsuntersuchung Stufe 2 Zürich für Berufschauffeure sowie die Verkehrsmedizin Stufe 3 Seefeld und Strassenverkehrsuntersuchung Stufe 3 Zürich bei Vorerkrankungen oder StVA-Auflagen an.',
        },
      },
      {
        '@type': 'Question',
        name: 'Wo finde ich eine verkehrsmedizinische Untersuchung in meiner Nähe im Raum Zürich Seefeld?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Wenn Sie eine verkehrsmedizinische Untersuchung in meiner Nähe oder eine Fahreignungsuntersuchung Zürich suchen, ist die Hausarztpraxis am Seefeld im Zürcher Kreis 8 verkehrsgünstig für Patientinnen und Patienten aus Seefeld, Riesbach, Kreis 1, Zollikon und Küsnacht gelegen.',
        },
      },
      {
        '@type': 'Question',
        name: 'Welche verkehrsmedizinischen Stufen werden im Seefeld durchgeführt?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'In der Hausarztpraxis am Seefeld führen wir behördlich anerkannte Untersuchungen der Stufen 1, 2 und 3 gemäss den Richtlinien des Strassenverkehrsamtes durch: Stufe 1 für Senioren ab 75 Jahren, Stufe 2 für Berufschauffeure sowie Stufe 3 bei besonderen Vorerkrankungen und behördlichen Auflagen.',
        },
      },
      {
        '@type': 'Question',
        name: 'Welcher Arzt führt die Untersuchung in der Praxis Seefeld durch?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Die Untersuchungen werden von Dipl. Arzt Awad Abuawad, leitender Arzt der Hausarztpraxis am Seefeld und behördlich anerkannter Verkehrsmediziner für die Stufen 1 bis 3, an der Seefeldstrasse 187 durchgeführt.',
        },
      },
      {
        '@type': 'Question',
        name: 'Was muss ich zum verkehrsmedizinischen Termin mitbringen?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Bringen Sie bitte das originale Aufgebotsformular des Strassenverkehrsamtes, einen amtlichen Lichtbildausweis (ID/Pass), Ihren Führerausweis, Ihre Sehhilfe (Brille/Kontaktlinsen inklusive aktuellem Brillenpass) sowie Ihre Medikamentenliste mit.',
        },
      },
      {
        '@type': 'Question',
        name: 'Wird die Untersuchung von der Krankenkasse bezahlt?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Nein, verkehrsmedizinische Kontrollen sind eine behördliche administrative Abklärung und keine Pflichtleistung der Krankenkasse (KVG). Sie müssen direkt vor Ort privat beglichen werden.',
        },
      },
    ],
  };

  return (
    <div className="seefeldVmContainer">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(procedureSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Top Header Bar */}
      <header className="seefeldHeader">
        <div className="headerInner">
          <Link href="/" className="logoLink">
            <span className="brandTitle">Hausarztpraxis am Seefeld</span>
            <span className="brandSubtitle">Zürich Kreis 8</span>
          </Link>
          <div className="headerRight">
            <a href={`tel:${SITE.phoneTel}`} className="headerPhone">
              📞 {SITE.phone}
            </a>
            <a
              href={SITE.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btnHeaderBook"
            >
              Online Termin
            </a>
          </div>
        </div>
      </header>

      <main role="main">
        {/* Hero Section */}
        <section className="heroBanner">
          <div className="heroInner">
            <nav aria-label="Breadcrumb">
              <Link href="/" className="backNav">
                ← Startseite
              </Link>{' '}
              <span style={{ opacity: 0.6 }}>/</span>{' '}
              <Link href="/#services" className="backNav" style={{ marginLeft: 6 }}>
                Leistungen
              </Link>
            </nav>

            <div className="badgeStva">StVA Verkehrsmedizin Stufen 1, 2 & 3</div>

            <h1>Verkehrsmedizinische Untersuchung Zürich Seefeld &amp; Fahreignungsuntersuchung Stufen 1–3</h1>

            <p className="heroDesc">
              Offiziell anerkannte Strassenverkehrsuntersuchung Zürich und Fahreignungsabklärung für das Strassenverkehrsamt (StVA).
              Sorgfältig, unkompliziert und mit schneller Terminvergabe an der Seefeldstrasse 187 im Kreis 8.
            </p>

            <div className="heroActions">
              <a
                href={SITE.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btnPrimary"
              >
                📅 Online-Termin buchen
              </a>
              <a href={`tel:${SITE.phoneTel}`} className="btnSecondary">
                📞 Telefon: {SITE.phone}
              </a>
            </div>
          </div>
        </section>

        {/* Main Content Wrap */}
        <div className="contentWrapper">
          {/* Vorgeschlagener Webseitentext Banner */}
          <section className="officialAnnouncementSection">
            <div className="officialAnnouncementCard">
              <span className="officialBadge">Offizielle Information der Jerumed-Praxen</span>
              <h2 className="announcementTitle">Verkehrsmedizinische Untersuchungen – Stufe 1, 2 und 3</h2>
              <p className="announcementLead">
                Die Jerumed-Praxen bieten verkehrsmedizinische Fahreignungsuntersuchungen und Strassenverkehrsuntersuchungen der Stufen 1, 2 und 3 an fünf zentralen Praxisstandorten im Kanton Zürich an:
              </p>
              <ul className="announcementList" style={{ margin: '14px 0 18px 20px', lineHeight: '1.9', color: '#1b424a', fontSize: '1.02rem' }}>
                <li><strong>Verkehrsmedizin Stufe 3 Seefeld</strong> – Hausarztpraxis am Seefeld (Seefeldstrasse 187, 8008 Zürich)</li>
                <li><strong>Verkehrsmedizin Stufe 3 Altstetten</strong> – Hausarztpraxis Zürich Altstetten (Badenerstrasse 621, 8048 Zürich)</li>
                <li><strong>Verkehrsmedizin Stufe 3 felsenau</strong> – Praxis Felsenau (Rosenthalstrasse 7a, 8636 Wald ZH)</li>
                <li><strong>Strassenverkehrsuntersuchung Dübendorf</strong> – Hausarztpraxis Dübendorf (Leepüntstrasse 5, 8600 Dübendorf)</li>
                <li><strong>Strassenverkehrsuntersuchung winterthur</strong> – Hausarztpraxis Winterthur (Eichgutstrasse 1, 8400 Winterthur)</li>
              </ul>
              <p className="announcementLead">
                Die Untersuchungen erfolgen durch entsprechend anerkannte Ärzte, darunter <strong>Dipl. Arzt Awad Abuawad</strong> und <strong>Frau Dr. med. (RO) Saskia Rodriguez</strong>.
              </p>
              <p className="announcementLead">
                Patientinnen und Patienten können ihren Termin am gewünschten Standort vereinbaren.
              </p>
              <div style={{ marginTop: 20 }}>
                <a
                  href={SITE.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btnPrimary"
                  style={{ display: 'inline-flex', padding: '14px 26px', textDecoration: 'none' }}
                >
                  📅 Jetzt Termin für Ihre verkehrsmedizinische Untersuchung buchen
                </a>
              </div>
            </div>
          </section>

          {/* Main Visual Image */}
          <div className="imageCard">
            <Image
              src="/images/services/Fahreignungsabklärung.jpg"
              alt="Verkehrsmedizinische Untersuchung und Fahreignungsabklärung in Zürich Seefeld"
              width={900}
              height={420}
              priority
              style={{ width: '100%', height: 'auto', maxHeight: 420, objectFit: 'cover', display: 'block' }}
            />
          </div>

          {/* Section: Overview */}
          <section className="articleSection">
            <h2 className="sectionTitle">
              Verlässliche Fahreignungsabklärung im Herzen des Zürcher Seefelds
            </h2>
            <p className="leadText">
              Das Schweizer Strassenverkehrsgesetz verlangt in regelmässigen Intervallen eine amtliche
              ärztliche Überprüfung der Fahrtauglichkeit. In der Hausarztpraxis am Seefeld führen wir
              behördlich anerkannte Kontrolluntersuchungen für alle drei gesetzlichen Stufen durch – für
              Seniorinnen und Senioren, Berufschauffeure sowie bei spezifischen Vorerkrankungen und
              Auflagen des Strassenverkehrsamtes.
            </p>
          </section>

          {/* Section: The 3 Levels */}
          <section className="articleSection">
            <h2 className="sectionTitle">Die 3 gesetzlichen Untersuchungsstufen im Detail</h2>
            <div className="cardsGrid">
              <div className="stufenCard">
                <span className="cardPill">Stufe 1</span>
                <h3>Senioren ab 75 Jahren</h3>
                <p>
                  Regelmässige gesetzliche Kontrolluntersuchung alle 2 Jahre für Inhaber eines
                  Führerausweises der privaten Kategorien (A, A1, B, B1, F, G, M).
                </p>
                <ul className="checkItems">
                  <li>Prüfung von Sehschärfe, Gesichtsfeld und Gehör.</li>
                  <li>Körperliche Untersuchung (Herz, Kreislauf, Beweglichkeit, Reflexe).</li>
                  <li>Orientierende Überprüfung der Reaktionsfähigkeit und Kognition.</li>
                  <li>Direkte Ausstellung und Weiterleitung des StVA-Befundes.</li>
                </ul>
              </div>

              <div className="stufenCard">
                <span className="cardPill">Stufe 2</span>
                <h3>Strassenverkehrsuntersuchung Stufe 2 Zürich – Berufschauffeure</h3>
                <p>
                  Verpflichtende verkehrsmedizinische Abklärung für professionelle Chauffeure und
                  Lenker von Grossfahrzeugen (2. medizinische Gruppe) im Rahmen der Strassenverkehrsuntersuchung Stufe 2 Zürich.
                </p>
                <ul className="checkItems">
                  <li>Lastwagen (Kat. C, C1) und Busse / Cars (Kat. D, D1).</li>
                  <li>Taxi und gewerbsmässiger Personentransport (BPT / Code 121).</li>
                  <li>Ambulanzfahrer und Blaulicht-Einsatzkräfte.</li>
                  <li>Erweiterte kardiovaskuläre Tests und Labor-Schnellanalysen vor Ort.</li>
                </ul>
              </div>

              <div className="stufenCard">
                <span className="cardPill">Stufe 3</span>
                <h3>Strassenverkehrsuntersuchung Stufe 3 Zürich &amp; Verkehrsmedizin Stufe 3 Seefeld</h3>
                <p>
                  Spezialisierte verkehrsmedizinische Begutachtung im Rahmen der Verkehrsmedizin Stufe 3 Seefeld und der übergeordneten Strassenverkehrsuntersuchung Stufe 3 Zürich bei gesundheitlichen Einschränkungen oder nach behördlichem Führerausweisentzug.
                </p>
                <ul className="checkItems">
                  <li>Untersuchung nach Herzinfarkt, Schlaganfall (Insult) oder TIA.</li>
                  <li>Abklärung bei Diabetes mellitus (Insulintherapie, Unterzuckerungsgefahr).</li>
                  <li>Eignungsbeurteilung bei Epilepsie oder Schlafapnoe-Syndrom.</li>
                  <li>Wiederzulassungsprüfungen auf Anordnung des Strassenverkehrsamtes.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Section: Examining Doctor */}
          <section className="articleSection doctorBox">
            <h2 className="sectionTitle">Ihr untersuchender Arzt in Zürich Seefeld</h2>
            <div className="docCard">
              <div className="docAvatar">
                <Image
                  src="/images/team/Dr. Awad.webp"
                  alt="Dipl. Arzt Awad Abuawad – Anerkannter Verkehrsmediziner Zürich Seefeld"
                  width={150}
                  height={150}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div className="docDetails">
                <div className="docBadge">Anerkannter Verkehrsmediziner Stufen 1–3</div>
                <h3>Dipl. Arzt Awad Abuawad</h3>
                <p className="docSubtitle">
                  Praktischer Arzt & Leitung Hausarztpraxis am Seefeld (seit 2003)
                </p>
                <p className="docBio">
                  Dipl. Arzt Awad Abuawad ist als amtlicher Vertrauensarzt für verkehrsmedizinische
                  Untersuchungen der Stufen 1 bis 3 durch das Strassenverkehrsamt Zürich anerkannt. Mit
                  über 20 Jahren Erfahrung in der Zürcher Grundversorgung begleitet er Sie verständnisvoll,
                  kompetent und zügig durch die Kontrolluntersuchung.
                </p>
                <Link href="/team/awad-abuawad" className="docLink">
                  Vollständiges Arztprofil lesen →
                </Link>
              </div>
            </div>
          </section>

          {/* Section: Praxis Info & Booking */}
          <section className="articleSection infoSection">
            <h2 className="sectionTitle">Verkehrsmedizinische Untersuchung in meiner Nähe – Zürich Seefeld &amp; Kreis 8</h2>
            <p className="leadText" style={{ marginBottom: 20 }}>
              Suchen Sie eine behördlich anerkannte verkehrsmedizinische Untersuchung in meiner Nähe oder eine Fahreignungsuntersuchung Zürich? Unsere barrierefreie Praxis an der Seefeldstrasse 187 ist für Patientinnen und Patienten aus ganz Zürich Kreis 8 (Seefeld, Riesbach, Tiefenbrunnen), Kreis 1, Kreis 7 sowie aus Zollikon, Küsnacht und der rechten Zürichseeseite schnell und bequem erreichbar.
            </p>
            <div className="infoGrid">
              <div className="infoCard">
                <div className="detailRow">
                  <strong>📍 Adresse:</strong>
                  <p>Hausarztpraxis am Seefeld</p>
                  <p>{SITE.addressStreet}, {SITE.addressCity}</p>
                  <p style={{ fontSize: '0.85rem', color: '#64748b' }}>
                    (Kreis 8 – Tram 2 & 4 bis Station Fröhlichstrasse oder Wildbachstrasse)
                  </p>
                  <a
                    href={SITE.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="textLink"
                  >
                    Auf Google Maps anzeigen →
                  </a>
                </div>

                <div className="detailRow">
                  <strong>📞 Telefonische Terminvereinbarung:</strong>
                  <p>
                    <a href={`tel:${SITE.phoneTel}`} className="phoneNum">
                      {SITE.phone}
                    </a>
                  </p>
                </div>

                <div className="detailRow">
                  <strong>⏰ Öffnungszeiten:</strong>
                  <p>{SITE.hours}</p>
                </div>

                <div className="detailRow">
                  <strong>✉️ E-Mail:</strong>
                  <p>
                    <a href={`mailto:${SITE.email}`} className="textLink">
                      {SITE.email}
                    </a>
                  </p>
                </div>
              </div>

              {/* Online Booking Card */}
              <div className="bookingBox">
                <span className="bookingPill">Schnell & Direkt</span>
                <h3>Termin für die Fahreignungsprüfung reservieren</h3>
                <p>
                  Buchen Sie Ihren Termin einfach online. Wählen Sie Ihren Wunschzeitpunkt aus und
                  erhalten Sie umgehend Ihre Buchungsbestätigung.
                </p>
                <div className="bookingBtns">
                  <a
                    href={SITE.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btnBookFull"
                  >
                    📅 Jetzt online buchen
                  </a>
                  <a href={`tel:${SITE.phoneTel}`} className="btnCallFull">
                    📞 Telefonisch anfragen
                  </a>
                </div>
                <div className="microText">
                  ✓ Termine ohne lange Wartezeiten • Behördlich anerkanntes Attest • Kreis 8
                </div>
              </div>
            </div>
          </section>

          {/* Section: Checklist */}
          <section className="articleSection">
            <h2 className="sectionTitle">Checkliste: Bitte zum Termin mitbringen</h2>
            <div className="checklistContainer">
              <ul className="checkUl">
                <li>
                  <strong>Offizielles StVA-Aufgebotsformular:</strong> Das Ihnen postalisch zugestellte
                  Formular des Strassenverkehrsamtes (im Original).
                </li>
                <li>
                  <strong>Amtlicher Ausweis:</strong> Gültige Identitätskarte (ID) oder Schweizer Pass.
                </li>
                <li>
                  <strong>Aktueller Führerausweis:</strong> Zur Vorlage vor Ort.
                </li>
                <li>
                  <strong>Sehhilfe & Brillenpass:</strong> Ihre Brille oder Kontaktlinsen inklusive des
                  aktuellen Brillenpasses oder augenärztlichen Berichts.
                </li>
                <li>
                  <strong>Aktuelle Medikamentenliste:</strong> Liste aller dauerhaft eingenommenen
                  Arzneimittel mit Dosierung.
                </li>
              </ul>
            </div>
          </section>

          {/* Section: Untersuchungsablauf */}
          <section className="articleSection">
            <h2 className="sectionTitle">Untersuchungsablauf – Schritt für Schritt zu Ihrem Zeugnis</h2>
            <div className="stepsGrid">
              <div className="stepCard">
                <div className="stepNumber">01</div>
                <h3>Empfang & Anamnese</h3>
                <p>
                  Prüfung Ihrer mitgebrachten Dokumente (Aufgebotsformular, ID, Führerausweis) und
                  Erfassung Ihrer gesundheitlichen Vorgeschichte sowie Medikation.
                </p>
              </div>
              <div className="stepCard">
                <div className="stepNumber">02</div>
                <h3>Seh- und Hörtest</h3>
                <p>
                  Standardisierte Prüfung von Sehschärfe (mit/ohne Sehhilfe), Gesichtsfeld,
                  Dämmerungssehen und Gehör gemäss den gesetzlichen Anforderungen der jeweiligen Stufe.
                </p>
              </div>
              <div className="stepCard">
                <div className="stepNumber">03</div>
                <h3>Körperliche & kognitive Prüfung</h3>
                <p>
                  Blutdruckmessung, kardiovaskulärer Check, Prüfung von Reflexen, Motorik, Gleichgewicht
                  und Orientierungs- bzw. Reaktionsfähigkeit.
                </p>
              </div>
              <div className="stepCard">
                <div className="stepNumber">04</div>
                <h3>Attest & StVA-Freigabe</h3>
                <p>
                  Besprechung des Befunds, direktes Ausfüllen und Abstempeln Ihres amtlichen Zeugnisses
                  für das Strassenverkehrsamt ohne Verzögerung.
                </p>
              </div>
            </div>
          </section>

          {/* Section: FAQ */}
          <section className="articleSection">
            <h2 className="sectionTitle">Häufig gestellte Fragen (FAQ)</h2>
            <div className="faqRows">
              <div className="faqItem">
                <h4>Führen Sie die Strassenverkehrsuntersuchung Stufe 2 Zürich und Verkehrsmedizin Stufe 3 Seefeld durch?</h4>
                <p>
                  Ja. In der Hausarztpraxis am Seefeld führen wir die Strassenverkehrsuntersuchung Stufe 2 Zürich für Berufschauffeure (LKW, Bus, Taxi) sowie die spezialisierte Strassenverkehrsuntersuchung Stufe 3 Zürich und Verkehrsmedizin Stufe 3 Seefeld bei gesundheitlichen Einschränkungen und StVA-Auflagen verlässlich durch.
                </p>
              </div>
              <div className="faqItem">
                <h4>Wo finde ich eine verkehrsmedizinische Untersuchung in meiner Nähe in Zürich?</h4>
                <p>
                  Wenn Sie eine behördlich anerkannte verkehrsmedizinische Untersuchung in meiner Nähe oder eine Fahreignungsuntersuchung Zürich suchen, bietet Ihnen unsere Praxis an der Seefeldstrasse 187 schnelle Online-Termine und direkte Zeugnisausstellung ohne Verzögerung.
                </p>
              </div>
              <div className="faqItem">
                <h4>Ab welchem Alter muss ich zur Seniorenuntersuchung im Kanton Zürich?</h4>
                <p>
                  In der Schweiz und im Kanton Zürich liegt die Altersgrenze bei 75 Jahren. Sie erhalten
                  automatisch ein Aufgebot Ihres Strassenverkehrsamtes mit einer Frist.
                </p>
              </div>
              <div className="faqItem">
                <h4>Wer übernimmt die Kosten der Untersuchung?</h4>
                <p>
                  Verkehrsmedizinische Untersuchungen sind gemäss KVG nicht kassenpflichtig und müssen
                  vom Fahrzeughalter als Selbstzahlerleistung beglichen werden. Sie erhalten vor Ort eine
                  transparente Quittung.
                </p>
              </div>
              <div className="faqItem">
                <h4>Werden auch Formulare anderer Kantone ausgefüllt?</h4>
                <p>
                  Ja, als anerkannte verkehrsmedizinische Praxis können wir Aufgebotsformulare sämtlicher
                  Schweizer Strassenverkehrsämter abstempeln und weiterleiten.
                </p>
              </div>
            </div>
          </section>

          {/* Section: Related Services */}
          <section className="articleSection">
            <h2 className="sectionTitle">Weitere medizinische Leistungen in Zürich Seefeld</h2>
            <div className="relatedServicesGrid">
              <Link href="/leistungen/vorsorge-checkup" className="relatedCard">
                <h4>Vorsorge & Check-up</h4>
                <p>Ganzheitliche medizinische Vorsorgeuntersuchungen und Herz-Kreislauf-Checks.</p>
              </Link>
              <Link href="/leistungen/herzuntersuchung" className="relatedCard">
                <h4>Herzuntersuchung (EKG)</h4>
                <p>Kardiologische Diagnostik, Ruhe-EKG und Blutdruckabklärungen vor Ort.</p>
              </Link>
              <Link href="/leistungen/eisenmangel" className="relatedCard">
                <h4>Eisenzentrum Seefeld</h4>
                <p>Gezielte Diagnose und intravenöse Eiseninfusionen bei chronischer Erschöpfung.</p>
              </Link>
              <Link href="/leistungen/labor" className="relatedCard">
                <h4>Praxislabor</h4>
                <p>Schnelle und präzise Blut- und Urinanalysen direkt in der Praxis Seefeld.</p>
              </Link>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="seefeldFooter">
        <div className="footerInner">
          <p>
            © {new Date().getFullYear()} Hausarztpraxis am Seefeld – Seefeldstrasse 187, 8008 Zürich •{' '}
            <Link href="/impressum">Impressum</Link> • <Link href="/datenschutz">Datenschutz</Link> •{' '}
            <Link href="/cookies">Cookies</Link> •{' '}
            <a href="https://jerumed-nexus.ch" target="_blank" rel="noopener noreferrer" style={{ color: '#0284c7', textDecoration: 'none' }} title="Jerumed Nexus">Designed by Jerumed Nexus</a>
          </p>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        .seefeldVmContainer {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
          color: #1f2937;
          background: #f8fafc;
          min-height: 100vh;
        }
        .seefeldHeader {
          background: #ffffff;
          border-bottom: 1px solid #e2e8f0;
          padding: 16px 24px;
          position: sticky;
          top: 0;
          z-index: 50;
        }
        .headerInner {
          max-width: 1080px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logoLink {
          text-decoration: none;
          display: flex;
          flex-direction: column;
        }
        .brandTitle {
          font-size: 19px;
          font-weight: 700;
          color: #0f172a;
        }
        .brandSubtitle {
          font-size: 12px;
          color: #0284c7;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .headerRight {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .headerPhone {
          text-decoration: none;
          color: #334155;
          font-weight: 600;
          font-size: 14.5px;
        }
        .btnHeaderBook {
          background: #0284c7;
          color: white;
          padding: 8px 16px;
          border-radius: 6px;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
        }
        .heroBanner {
          background: linear-gradient(135deg, #0f172a, #1e293b);
          color: white;
          padding: 64px 24px 72px;
          text-align: center;
        }
        .heroInner {
          max-width: 860px;
          margin: 0 auto;
        }
        .backNav {
          color: #38bdf8;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
        }
        .badgeStva {
          display: inline-block;
          background: rgba(56, 189, 248, 0.15);
          border: 1px solid rgba(56, 189, 248, 0.4);
          color: #38bdf8;
          font-size: 13px;
          font-weight: 700;
          padding: 5px 14px;
          border-radius: 999px;
          margin: 18px 0;
          text-transform: uppercase;
        }
        .heroBanner h1 {
          font-size: clamp(28px, 4.2vw, 44px);
          font-weight: 700;
          line-height: 1.25;
          margin-bottom: 16px;
        }
        .heroDesc {
          font-size: clamp(16px, 1.8vw, 19px);
          line-height: 1.6;
          color: #cbd5e1;
          margin-bottom: 28px;
        }
        .heroActions {
          display: flex;
          justify-content: center;
          gap: 14px;
          flex-wrap: wrap;
        }
        .btnPrimary {
          background: #0284c7;
          color: white;
          padding: 13px 26px;
          border-radius: 8px;
          font-weight: 700;
          text-decoration: none;
        }
        .btnSecondary {
          background: rgba(255, 255, 255, 0.1);
          color: white;
          border: 1px solid rgba(255, 255, 255, 0.25);
          padding: 13px 24px;
          border-radius: 8px;
          font-weight: 600;
          text-decoration: none;
        }
        .contentWrapper {
          max-width: 1040px;
          margin: 0 auto;
          padding: 48px 24px 80px;
        }
        .imageCard {
          border-radius: 14px;
          overflow: hidden;
          margin-bottom: 48px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
          border: 1px solid #e2e8f0;
        }
        .articleSection {
          margin-bottom: 56px;
        }
        .sectionTitle {
          font-size: clamp(22px, 3vw, 30px);
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 20px;
        }
        .leadText {
          font-size: 1.15rem;
          line-height: 1.75;
          color: #334155;
        }
        .cardsGrid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
          gap: 24px;
          margin-top: 24px;
        }
        .stufenCard {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 26px 22px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);
        }
        .cardPill {
          display: inline-block;
          background: #e0f2fe;
          color: #0369a1;
          font-weight: 800;
          font-size: 12.5px;
          padding: 4px 10px;
          border-radius: 6px;
          margin-bottom: 12px;
        }
        .stufenCard h3 {
          font-size: 19px;
          color: #0f172a;
          margin-bottom: 10px;
        }
        .stufenCard p {
          font-size: 14px;
          line-height: 1.6;
          color: #475569;
          margin-bottom: 16px;
        }
        .checkItems {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .checkItems li {
          font-size: 13.5px;
          line-height: 1.5;
          color: #334155;
          margin-bottom: 8px;
          padding-left: 20px;
          position: relative;
        }
        .checkItems li::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: #0284c7;
          font-weight: 700;
        }
        .docCard {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          padding: 28px;
          display: flex;
          gap: 24px;
          align-items: center;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
        }
        @media (max-width: 680px) {
          .docCard {
            flex-direction: column;
            text-align: center;
          }
        }
        .docAvatar {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          overflow: hidden;
          flex-shrink: 0;
          border: 3px solid #e0f2fe;
        }
        .docBadge {
          font-size: 12px;
          font-weight: 700;
          color: #0284c7;
          text-transform: uppercase;
          margin-bottom: 6px;
        }
        .docDetails h3 {
          font-size: 21px;
          color: #0f172a;
          margin-bottom: 4px;
        }
        .docSubtitle {
          font-size: 14px;
          color: #64748b;
          margin-bottom: 12px;
        }
        .docBio {
          font-size: 14px;
          line-height: 1.6;
          color: #475569;
          margin-bottom: 14px;
        }
        .docLink {
          color: #0284c7;
          font-weight: 600;
          font-size: 14px;
          text-decoration: none;
        }
        .infoGrid {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 24px;
        }
        @media (max-width: 780px) {
          .infoGrid {
            grid-template-columns: 1fr;
          }
        }
        .infoCard {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 24px;
        }
        .detailRow {
          margin-bottom: 18px;
        }
        .detailRow:last-child {
          margin-bottom: 0;
        }
        .detailRow strong {
          display: block;
          margin-bottom: 4px;
          color: #0f172a;
        }
        .phoneNum {
          color: #0284c7;
          font-size: 1.25rem;
          font-weight: 800;
          text-decoration: none;
        }
        .textLink {
          color: #0284c7;
          font-weight: 600;
          text-decoration: none;
        }
        .bookingBox {
          background: linear-gradient(135deg, #f0f9ff, #e0f2fe);
          border: 1px solid #bae6fd;
          border-radius: 12px;
          padding: 28px 24px;
          text-align: center;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .bookingPill {
          align-self: center;
          background: #0284c7;
          color: white;
          font-size: 11.5px;
          font-weight: 700;
          padding: 3px 10px;
          border-radius: 20px;
          text-transform: uppercase;
          margin-bottom: 12px;
        }
        .bookingBox h3 {
          font-size: 21px;
          color: #0f172a;
          margin-bottom: 10px;
        }
        .bookingBox p {
          font-size: 14px;
          color: #475569;
          line-height: 1.5;
          margin-bottom: 20px;
        }
        .bookingBtns {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .btnBookFull {
          background: #0284c7;
          color: white;
          padding: 12px;
          border-radius: 6px;
          font-weight: 700;
          text-decoration: none;
        }
        .btnCallFull {
          background: white;
          border: 1px solid #cbd5e1;
          color: #0f172a;
          padding: 11px;
          border-radius: 6px;
          font-weight: 700;
          text-decoration: none;
        }
        .microText {
          margin-top: 14px;
          font-size: 12px;
          color: #64748b;
        }
        .checklistContainer {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 24px;
        }
        .checkUl {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .checkUl li {
          font-size: 14.5px;
          line-height: 1.6;
          margin-bottom: 12px;
          padding-left: 26px;
          position: relative;
          color: #334155;
        }
        .checkUl li::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: #0284c7;
          font-weight: 800;
          font-size: 17px;
        }
        .faqRows {
          display: grid;
          gap: 16px;
        }
        .faqItem {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          padding: 20px;
        }
        .faqItem h4 {
          font-size: 16px;
          color: #0f172a;
          margin-bottom: 8px;
        }
        .faqItem p {
          font-size: 14px;
          line-height: 1.6;
          color: #475569;
        }
        .relatedServicesGrid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
        }
        .relatedCard {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          padding: 18px;
          text-decoration: none;
          color: inherit;
          transition: border-color 0.2s, transform 0.2s;
        }
        .relatedCard:hover {
          border-color: #0284c7;
          transform: translateY(-2px);
        }
        .relatedCard h4 {
          font-size: 16px;
          color: #0f172a;
          margin-bottom: 6px;
        }
        .relatedCard p {
          font-size: 13px;
          color: #64748b;
          line-height: 1.4;
        }
        .seefeldFooter {
          background: #ffffff;
          border-top: 1px solid #e2e8f0;
          padding: 28px 24px;
          text-align: center;
          font-size: 13.5px;
          color: #64748b;
        }
        .seefeldFooter a {
          color: #0284c7;
          text-decoration: none;
        }
        .officialAnnouncementSection {
          margin-bottom: 36px;
        }
        .officialAnnouncementCard {
          background: linear-gradient(135deg, rgba(2, 132, 199, 0.08), rgba(15, 23, 42, 0.04));
          border: 1.5px solid rgba(2, 132, 199, 0.35);
          border-radius: 16px;
          padding: 32px 28px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03);
        }
        .officialBadge {
          display: inline-block;
          background: #0f172a;
          color: #38bdf8;
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.6px;
          padding: 4px 12px;
          border-radius: 999px;
          margin-bottom: 14px;
        }
        .announcementTitle {
          font-size: clamp(22px, 3vw, 28px);
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 16px;
          line-height: 1.3;
        }
        .announcementLead {
          font-size: 16px;
          line-height: 1.65;
          color: #334155;
          margin-bottom: 12px;
        }
        .stepsGrid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
          margin-top: 20px;
        }
        .stepCard {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          padding: 24px 20px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .stepCard:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
        }
        .stepNumber {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          background: rgba(2, 132, 199, 0.15);
          color: #0284c7;
          font-weight: 800;
          font-size: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 12px;
        }
        .stepCard h3 {
          font-size: 17px;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 8px;
        }
        .stepCard p {
          font-size: 13.5px;
          line-height: 1.55;
          color: #475569;
        }
      ` }} />
    </div>
  );
}

