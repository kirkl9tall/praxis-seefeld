import '@/styles/globals.css';
import '@/styles/components.css';
import Script from 'next/script';
import GA4Tracker from '@/components/GA4Tracker';

export const metadata = {
  title: "Hausarzt Zürich Seefeld | Praxis am Seefeld – Neue Patienten willkommen",
  description:
    "Hausarztpraxis am Seefeld in Zürich Kreis 8: Allgemeinmedizin, eigenes Labor, EKG, Eiseninfusion & persönliche Betreuung. Neue Patienten willkommen – jetzt online Termin buchen.",
  metadataBase: new URL("https://www.praxis-seefeld.ch"),
  alternates: {
    canonical: "https://www.praxis-seefeld.ch",
  },
  keywords: [
    "Hausarzt Zürich",
    "Hausarzt Seefeld",
    "Arzt Seefeld",
    "Hausarztpraxis Zürich",
    "Allgemeinmedizin Kreis 8",
    "Eiseninfusion Zürich",
    "Dr. Awad Abuawad",
  ],
  openGraph: {
    type: "website",
    url: "https://www.praxis-seefeld.ch",
    siteName: "Hausarztpraxis am Seefeld Zürich",
    title: "Hausarzt Zürich Seefeld | Praxis am Seefeld – Neue Patienten willkommen",
    description:
      "Hausarztpraxis am Seefeld in Zürich Kreis 8: Allgemeinmedizin, eigenes Labor, EKG, Eiseninfusion & persönliche Betreuung. Neue Patienten willkommen – jetzt online Termin buchen.",
    locale: "de_CH",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Hausarztpraxis am Seefeld – Zürich Kreis 8, 8008",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

/* ═══ STRUCTURED DATA (SCHEMA.ORG) ═══ */

// 1. MedicalClinic — Vollständige strukturierte Daten für Google Local & Medical Graph
const clinicSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": "https://www.praxis-seefeld.ch/#clinic",
  "name": "Hausarztpraxis am Seefeld",
  "alternateName": [
    "Hausarztpraxis Zürich Seefeld",
    "Praxis Seefeld",
    "Jerumed Praxis Seefeld",
    "Arztpraxis Seefeld",
    "Gesundheitszentrum Seefeld",
    "Medizinische Praxis Zürich Kreis 8"
  ],
  "url": "https://www.praxis-seefeld.ch",
  "mainEntityOfPage": "https://www.praxis-seefeld.ch",
  "logo": "https://www.praxis-seefeld.ch/images/logo.png",
  "image": "https://www.praxis-seefeld.ch/og-image.jpg",
  "description": "Ihre moderne Hausarztpraxis und medizinisches Versorgungszentrum in Zürich-Seefeld, Kreis 8 (8008). Umfassende Allgemeinmedizin, praxiseigenes Labor, EKG, Eiseninfusionen, Longevity-Therapien und persönliche Betreuung. (Spezialisierte Praxis für Allgemeinmedizin und Innere Medizin – keine Zahnarztpraxis, keine Pädiatrie).",
  "telephone": "+41 44 422 24 13",
  "email": "praxis-seefeld@hin.ch",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Seefeldstrasse 187",
    "addressLocality": "Zürich",
    "addressRegion": "Seefeld / Kreis 8",
    "postalCode": "8008",
    "addressCountry": "CH"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 47.3570,
    "longitude": 8.5529
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Thursday", "Friday"],
      "opens": "08:30",
      "closes": "13:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Thursday", "Friday"],
      "opens": "14:00",
      "closes": "18:00"
    }
  ],
  "areaServed": [
    { "@type": "AdministrativeArea", "name": "Zürich Seefeld" },
    { "@type": "AdministrativeArea", "name": "Kreis 8" },
    { "@type": "AdministrativeArea", "name": "8008 Zürich" },
    { "@type": "AdministrativeArea", "name": "Riesbach" },
    { "@type": "AdministrativeArea", "name": "Mühlebach" },
    { "@type": "AdministrativeArea", "name": "Tiefenbrunnen" },
    { "@type": "AdministrativeArea", "name": "Zollikon" },
    { "@type": "AdministrativeArea", "name": "Küsnacht" },
    { "@type": "AdministrativeArea", "name": "Zürich Enge" },
    { "@type": "AdministrativeArea", "name": "Bellevue Zürich" },
    { "@type": "AdministrativeArea", "name": "Stadelhofen Zürich" },
    { "@type": "AdministrativeArea", "name": "Zürich" },
    { "@type": "AdministrativeArea", "name": "Schweiz" }
  ],
  "availableLanguage": [
    { "@type": "Language", "name": "German", "alternateName": "de" },
    { "@type": "Language", "name": "Arabic", "alternateName": "ar" },
    { "@type": "Language", "name": "English", "alternateName": "en" },
    { "@type": "Language", "name": "Greek", "alternateName": "el" },
    { "@type": "Language", "name": "French", "alternateName": "fr" },
    { "@type": "Language", "name": "Croatian", "alternateName": "hr" }
  ],
  "medicalSpecialty": [
    "GeneralPractice",
    "InternalMedicine",
    "PreventiveMedicine",
    "EmergencyMedicine",
    "TravelMedicine",
    "LaboratoryMedicine"
  ],
  "knowsAbout": [
    "Arzt", "Hausarzt", "Doktor", "Arztpraxis", "Ärztezentrum", "Gemeinschaftspraxis",
    "Arzt in der Nähe", "Hausarzt in der Nähe", "Hausarzt neue Patienten",
    "Allgemeinmedizin", "Innere Medizin", "Check-up", "Eiseninfusion", "EKG",     "Praxislabor", "Fahreignungsabklärung", "Longevity", "NAD+ Infusion", "PRP Therapie",
    "Arabischer Arzt Zürich", "English speaking doctor Zurich", "Seefeld Zürich", "Kreis 8 8008"
  ],
  "hasMap": "https://maps.google.com/?q=Seefeldstrasse+187+8008+Zürich",
  "priceRange": "$$",
  "currenciesAccepted": "CHF",
  "paymentAccepted": "Krankenkasse, Barzahlung, Kreditkarte, Debitkarte, TWINT",
  "sameAs": [
    "https://praxen-jerumed.ch",
    "https://praxis-altstetten.ch/",
    "https://hausarztpraxis-duebendorf.ch/",
    "https://hausarztpraxis-winterthur.ch/",
    "https://spitex-jerumed.ch/",
    "https://www.med-esthec.ch",
    "https://www.facebook.com/profile.php?id=61561645107988",
    "https://www.instagram.com/praxenjerumed/"
  ],
  "parentOrganization": {
    "@type": "MedicalOrganization",
    "@id": "https://praxen-jerumed.ch/#organization",
    "name": "Praxen Jerumed",
    "url": "https://praxen-jerumed.ch"
  },
  "employee": [
    {
      "@type": "Physician",
      "@id": "https://www.praxis-seefeld.ch/#physician-awad-abuawad",
      "name": "Dipl. Arzt Awad Abuawad",
      "jobTitle": "Praktischer Arzt / Allgemeinmedizin FMH Leitung Jerumed",
      "url": "https://www.praxis-seefeld.ch/team/awad-abuawad",
      "knowsLanguage": ["de", "ar"],
      "worksFor": { "@id": "https://www.praxis-seefeld.ch/#clinic" }
    },
    {
      "@type": "Physician",
      "@id": "https://www.praxis-seefeld.ch/#physician-chris-bachtsetzis",
      "name": "Dr.med. Christos Sergios Bachtsetzis",
      "jobTitle": "Allgemeinmedizin, Longevity & Biohacking",
      "url": "https://www.praxis-seefeld.ch/team/chris-bachtsetzis",
      "knowsLanguage": ["de", "en", "el"],
      "worksFor": { "@id": "https://www.praxis-seefeld.ch/#clinic" }
    },
    {
      "@type": "Physician",
      "@id": "https://www.praxis-seefeld.ch/#physician-amin-zahran",
      "name": "Dr.med. Amin Zahran",
      "jobTitle": "Facharzt Allgemeinmedizin (Lehrarzt)",
      "url": "https://www.praxis-seefeld.ch/team/amin-zahran",
      "knowsLanguage": ["de", "ar"],
      "worksFor": { "@id": "https://www.praxis-seefeld.ch/#clinic" }
    }
  ],
  "medicalService": [
    { "@type": "MedicalProcedure", "@id": "https://www.praxis-seefeld.ch/#service-ekg", "name": "EKG & kardiologische Herzuntersuchung Zürich Seefeld" },
    { "@type": "MedicalProcedure", "@id": "https://www.praxis-seefeld.ch/#service-spirometrie", "name": "Spirometrie & Lungenfunktionstest Zürich" },
    { "@type": "MedicalProcedure", "@id": "https://www.praxis-seefeld.ch/#service-roentgen", "name": "Röntgenabklärung & Zuweisung Zürich Seefeld" },
    { "@type": "MedicalProcedure", "@id": "https://www.praxis-seefeld.ch/#service-labor", "name": "Praxislabor & Blutuntersuchung vor Ort" },
    { "@type": "MedicalProcedure", "@id": "https://www.praxis-seefeld.ch/#service-reisemedizin", "name": "Reisemedizin, Impfberatung & Impfungen Zürich" },
    { "@type": "MedicalProcedure", "@id": "https://www.praxis-seefeld.ch/#service-fahreignung", "name": "Verkehrsmedizinische Fahreignungsabklärung Stufen 1–3" },
    { "@type": "MedicalTherapy", "@id": "https://www.praxis-seefeld.ch/#service-eisen", "name": "Eiseninfusion & Ferritinbehandlung Zürich Seefeld" },
    { "@type": "MedicalProcedure", "@id": "https://www.praxis-seefeld.ch/#service-vorsorge", "name": "Vorsorgeuntersuchung & Gesundheits-Check-up Zürich" },
    { "@type": "MedicalProcedure", "@id": "https://www.praxis-seefeld.ch/#service-ohrenspuelung", "name": "Professionelle Ohrenspülung & Cerumenentfernung Zürich" },
    { "@type": "MedicalTherapy", "@id": "https://www.praxis-seefeld.ch/#service-nad", "name": "NAD+ Infusionstherapie & Longevity Medizin" },
    { "@type": "MedicalTherapy", "@id": "https://www.praxis-seefeld.ch/#service-vitamin-c", "name": "Vitamin-C-Hochdosis & Glutathion Infusion" },
    { "@type": "MedicalTherapy", "@id": "https://www.praxis-seefeld.ch/#service-prp", "name": "Ozon-Eigenbluttherapie & PRP Therapie Zürich" },
    { "@type": "MedicalProcedure", "@id": "https://www.praxis-seefeld.ch/#service-notfall", "name": "Notfallversorgung & Akutsprechstunde" },
    { "@type": "MedicalProcedure", "@id": "https://www.praxis-seefeld.ch/#service-wundversorgung", "name": "Wundversorgung & Kleinchirurgische Eingriffe" }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Verkehrsmedizinische Untersuchungen & Fahreignung (Stufen 1–3)",
    "itemListElement": [
      {
        "@type": "Offer",
        "name": "Verkehrsmedizinische Untersuchung Stufe 1",
        "description": "Gesetzlich vorgeschriebene verkehrsmedizinische Kontrolluntersuchung alle 2 Jahre für Senioren ab 75 Jahren (Kat. A, A1, B, B1, F, G, M) gemäss SVG.",
        "category": "Verkehrsmedizin",
        "url": "https://www.praxis-seefeld.ch/verkehrsmedizin",
        "priceCurrency": "CHF"
      },
      {
        "@type": "Offer",
        "name": "Verkehrsmedizinische Untersuchung Stufe 2",
        "description": "Periodische verkehrsmedizinische Eignungsprüfung der 2. medizinischen Gruppe für Berufschauffeure (LKW Kat. C/C1, Bus Kat. D/D1, Taxi BPT, Ambulanz) gemäss SVG.",
        "category": "Verkehrsmedizin",
        "url": "https://www.praxis-seefeld.ch/verkehrsmedizin",
        "priceCurrency": "CHF"
      },
      {
        "@type": "Offer",
        "name": "Verkehrsmedizinische Untersuchung Stufe 3",
        "description": "Spezialisierte verkehrsmedizinische Abklärung bei Vorerkrankungen (Herz, Diabetes, Schlaganfall, Epilepsie) und behördliche Auflagen nach Führerausweisentzug.",
        "category": "Verkehrsmedizin",
        "url": "https://www.praxis-seefeld.ch/verkehrsmedizin",
        "priceCurrency": "CHF"
      },
      {
        "@type": "Offer",
        "name": "Fahreignungsuntersuchung",
        "description": "Amtlich anerkannte Beurteilung der Fahreignung nach den Richtlinien des Strassenverkehrsamtes (StVA) und der Schweizerischen Gesellschaft für Rechtsmedizin (SGRM).",
        "category": "Verkehrsmedizin",
        "url": "https://www.praxis-seefeld.ch/verkehrsmedizin",
        "priceCurrency": "CHF"
      },
      {
        "@type": "Offer",
        "name": "Strassenverkehrsuntersuchung",
        "description": "Behördliche Kontrolluntersuchung für das Strassenverkehrsamt (StVA Zürich & Schweiz) mit Sehtest, Hörtest, kognitiver Prüfung und Attestausstellung.",
        "category": "Verkehrsmedizin",
        "url": "https://www.praxis-seefeld.ch/verkehrsmedizin",
        "priceCurrency": "CHF"
      },
      {
        "@type": "Offer",
        "name": "Ärztliche Untersuchung für den Führerausweis",
        "description": "Offizielle ärztliche Eignungsuntersuchung zur Erteilung, Verlängerung oder Wiedererteilung des Führerausweises bei anerkannten Vertrauensärzten (Dr. Abuawad & Frau Dr. Rodrigues).",
        "category": "Verkehrsmedizin",
        "url": "https://www.praxis-seefeld.ch/verkehrsmedizin",
        "priceCurrency": "CHF"
      }
    ]
  }
};

// 2. FAQPage — Für Google Rich Snippets in den Suchergebnissen
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.praxis-seefeld.ch/#faq",
  "mainEntityOfPage": "https://www.praxis-seefeld.ch",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Nimmt die Hausarztpraxis am Seefeld neue Patientinnen und Patienten auf?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ja, wir nehmen jederzeit gerne neue Patientinnen und Patienten aller Altersgruppen aus Zürich Seefeld (Kreis 8), Riesbach sowie dem Grossraum Zürich auf. Sie können Ihren Termin jederzeit bequem online über unser Buchungsportal oder telefonisch unter 044 422 24 13 vereinbaren."
      }
    },
    {
      "@type": "Question",
      "name": "Bieten Sie zeitnahe Akuttermine bei plötzlichen Beschwerden an?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Bei akuten gesundheitlichen Beschwerden bemühen wir uns stets um zeitnahe Konsultationen am selben Tag. Bitte nehmen Sie vorab kurz telefonisch unter 044 422 24 13 Kontakt mit uns auf oder nutzen Sie unsere Online-Terminbuchung für einen Akuttermin, damit wir Sie optimal einplanen können."
      }
    },
    {
      "@type": "Question",
      "name": "Welche diagnostischen Abklärungen (Labor, EKG, Lungenfunktion) stehen direkt vor Ort zur Verfügung?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "In unserer Praxis an der Seefeldstrasse 187 bieten wir moderne In-House-Diagnostik: Unser Praxislabor liefert wichtige Blut- und Entzündungswerte (wie CRP, Blutbild, Blutzucker) sowie Urinanalysen meist innerhalb von 10 bis 15 Minuten. Ergänzend führen wir Ruhe- und Langzeit-EKG sowie Spirometrie (Lungenfunktionstest) durch."
      }
    },
    {
      "@type": "Question",
      "name": "Wo befindet sich die Praxis in Zürich Seefeld und wie erreiche ich sie mit den öffentlichen Verkehrsmitteln?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Die Hausarztpraxis liegt an der Seefeldstrasse 187, 8008 Zürich im Herzen von Kreis 8. Sie erreichen uns in wenigen Gehminuten mit den Tramlinien 2 und 4 (Haltestellen Höschgasse oder Fröhlichstrasse) sowie dem Bus 33. Auch von Stadelhofen, Bellevue und Tiefenbrunnen sind wir in wenigen Minuten erreichbar."
      }
    }
  ]
};

// 3. WebSite Schema
const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.praxis-seefeld.ch/#website",
  "name": "Hausarztpraxis am Seefeld",
  "url": "https://www.praxis-seefeld.ch",
  "inLanguage": "de-CH",
  "publisher": { "@id": "https://www.praxis-seefeld.ch/#clinic" }
};

// 4. BreadcrumbList Schema
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.praxis-seefeld.ch/#breadcrumb",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Startseite",
      "item": "https://www.praxis-seefeld.ch"
    }
  ]
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Source+Sans+3:ital,wght@0,200..900;1,200..900&display=swap" rel="stylesheet" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <meta name="google-site-verification" content="2xsxIszYeS0hAmzXaMn0sJbN-7q1trd-NFhs93zLHuU" />
        <meta name="msvalidate.01" content="0EF074C59EAB1BFBDF34B39376AD1050" />
        <meta name="theme-color" content="#1293ca" />
        <meta name="geo.region" content="CH-ZH" />
        <meta name="geo.placename" content="Zürich Seefeld" />
        <meta name="geo.position" content="47.3570;8.5529" />
        <meta name="ICBM" content="47.3570, 8.5529" />

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      </head>
      <body>
        <GA4Tracker />
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-8BT3HKD7BY" strategy="lazyOnload" />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-8BT3HKD7BY');
          `}
        </Script>
        {children}
      </body>
    </html>
  );
}
