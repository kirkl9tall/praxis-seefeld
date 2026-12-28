/* Service names, card texts and links: the one source for the whole site.
   The wording is approved by the practice. A service without "href" has no page of its own. */
import { SHOW_PRAXISAPOTHEKE } from './switches';

export const SERVICES_INTRO =
  'Unsere Hausarztpraxis in Zürich-Seefeld ist Ihre erste Anlaufstelle für alle Gesundheitsfragen – für Patientinnen und Patienten jeden Alters. Wir untersuchen, behandeln und begleiten Sie langfristig. Wenn eine weitere Abklärung nötig ist, überweisen wir Sie an Fachärztinnen und Fachärzte oder ins Spital und koordinieren die Behandlung.';

const ALL_GROUPS = [
  {
    title: 'Hausärztliche Sprechstunde',
    services: [
      {
        slug: 'allgemeine-untersuchung',
        title: 'Allgemeine Untersuchung',
        text: 'Kontrolle von Herz, Lunge, Blutdruck, Gewicht, Vitalzeichen und Stoffwechselwerten.',
        icon: 'stethoscope',
        img: '/images/services/allgemeine-untersuchung-stethoskop.webp',
        imgAlt: 'Abhören mit dem Stethoskop am Rücken',
      },
      {
        slug: 'akutsprechstunde',
        title: 'Akute Beschwerden & Infekte',
        text: 'Fieber, Husten, Halsschmerzen, Harnwegsinfekt, Schmerzen oder kleine Verletzungen: Wir sehen Sie mit Termin möglichst rasch. Erstversorgung dringender Fälle in der Praxis.',
        href: '/leistungen/akutsprechstunde',
        icon: 'thermometer',
        img: '/images/services/akute-beschwerden-fieberthermometer.webp',
        imgAlt: 'Hände halten ein Fieberthermometer und ein Taschentuch',
      },
      {
        slug: 'chronische-krankheiten',
        title: 'Chronische Krankheiten',
        text: 'Regelmässige Kontrolle und Behandlung bekannter Krankheiten wie Bluthochdruck, Diabetes, erhöhte Blutfette, Herz-, Lungen- oder Schilddrüsenerkrankungen.',
        icon: 'calendar',
        img: '/images/services/blutdruckmessung.webp',
        imgAlt: 'Blutdruckmessung am Oberarm',
      },
      {
        slug: 'therapien',
        title: 'Therapien & Wundversorgung',
        text: 'Infusionen nach ärztlicher Indikation, Injektionen, Wundversorgung und Verbandswechsel.',
        href: '/leistungen/therapien',
        icon: 'bandage',
        img: '/images/services/wundversorgung-verband.webp',
        imgAlt: 'Eine Hand wird mit einer Binde verbunden',
      },
      {
        slug: 'ohrenspuelung',
        title: 'Ohrenspülung',
        text: 'Schonende Entfernung von Ohrenschmalz bei verstopftem Ohr.',
        href: '/leistungen/ohrenspuelung',
        icon: 'ear',
        img: '/images/services/ohrenuntersuchung-otoskop.webp',
        imgAlt: 'Untersuchung des Ohrs mit einem Otoskop',
      },
      {
        slug: 'eisenmangel',
        title: 'Eisenmangel & Eiseninfusion',
        text: 'Abklärung im Praxislabor und Eiseninfusion nach ärztlicher Indikation.',
        href: '/leistungen/eisenmangel',
        icon: 'droplets',
        img: '/images/services/eiseninfusion-tropf.webp',
        imgAlt: 'Hand an einem Infusionsbeutel',
      },
    ],
  },
  {
    title: 'Untersuchungen in der Praxis',
    services: [
      {
        slug: 'labor',
        title: 'Praxislabor',
        text: 'Blut- und Urinuntersuchungen; viele Resultate liegen noch während der Konsultation vor.',
        href: '/leistungen/labor',
        icon: 'microscope',
        img: '/images/services/praxislabor-analyse.webp',
        imgAlt: 'Mitarbeiterin im Labor mit Blutproben und Analysegeräten',
      },
      {
        slug: 'herzuntersuchung',
        title: 'EKG & Herzuntersuchung',
        text: 'Ruhe-EKG und Abklärung von Herzbeschwerden.',
        href: '/leistungen/herzuntersuchung',
        icon: 'heartPulse',
        img: '/images/services/ekg-elektroden.webp',
        imgAlt: 'EKG-Kabel auf einem EKG-Ausdruck',
      },
      {
        slug: 'lungenuntersuchungen',
        title: 'Lungenfunktion (Spirometrie)',
        text: 'Abklärung von Husten, Atemnot und Asthma.',
        href: '/leistungen/lungenuntersuchungen',
        icon: 'wind',
        img: '/images/services/lungenfunktion-spirometrie.webp',
        imgAlt: 'Lungenfunktionstest mit Mundstück und Nasenklammer',
      },
      {
        slug: 'roentgenuntersuchung',
        title: 'Röntgen: Abklärung & Zuweisung',
        text: 'Wir klären ab, ob ein Röntgenbild nötig ist, und melden Sie direkt bei einem Radiologie-Institut an.',
        href: '/leistungen/roentgenuntersuchung',
        icon: 'scan',
        img: '/images/services/roentgenbild-besprechung.webp',
        imgAlt: 'Röntgenbild des Brustkorbs wird im Gespräch angeschaut',
      },
    ],
  },
  {
    title: 'Vorsorge, Impfungen & Bescheinigungen',
    services: [
      {
        slug: 'vorsorge-checkup',
        title: 'Vorsorge & Check-up',
        text: 'Vorsorgeuntersuchung nach Alter und Risiko. Nicht jeder Check-up wird von der Grundversicherung bezahlt – wir informieren Sie vorher.',
        href: '/leistungen/vorsorge-checkup',
        icon: 'clipboard',
        img: '/images/services/vorsorge-gespraech.webp',
        imgAlt: 'Ärztliches Gespräch am Tisch mit Notizen auf einem Klemmbrett',
      },
      {
        slug: 'impfungen-reisemedizin',
        title: 'Impfungen',
        text: 'Impfberatung, Kontrolle des Impfausweises, Grippe- und Auffrischimpfungen.',
        href: '/leistungen/impfungen-reisemedizin',
        icon: 'syringe',
        img: '/images/services/impfung-oberarm.webp',
        imgAlt: 'Impfung in den Oberarm',
      },
      {
        slug: 'verkehrsmedizin',
        title: 'Verkehrsmedizin',
        text: 'Verkehrsmedizinische Untersuchungen der Stufen 1 bis 3, z. B. die Kontrolle ab 75 Jahren oder für Berufschauffeure.',
        href: '/verkehrsmedizin',
        icon: 'car',
        img: '/images/services/verkehrsmedizin-autofahrer.webp',
        imgAlt: 'Person am Steuer eines Fahrzeugs',
      },
      {
        slug: 'rezepte-zeugnisse-berichte',
        title: 'Rezepte, Zeugnisse & Berichte',
        text: 'Rezepte, Arbeitsunfähigkeitszeugnisse, ärztliche Berichte und Verordnungen (z. B. Spitex, Physiotherapie).',
        icon: 'file',
        img: '/images/praxis/empfang.webp',
        imgAlt: 'Empfang der Hausarztpraxis in Zürich-Seefeld',
      },
      {
        slug: 'hauseigene-apotheke',
        title: 'Praxisapotheke',
        text: 'Verordnete Medikamente direkt in der Praxis beziehen.',
        href: '/leistungen/hauseigene-apotheke',
        icon: 'pill',
        img: '/images/services/praxisapotheke-medikamente.webp',
        imgAlt: 'Medikamente in der Hand',
      },
    ],
  },
  {
    title: 'Koordination',
    services: [
      {
        slug: 'ueberweisung-koordination',
        title: 'Überweisung & Koordination',
        text: 'Wir überweisen Sie an Fachärztinnen, Fachärzte oder Spitäler, senden die Unterlagen mit und besprechen die Resultate mit Ihnen.',
        icon: 'route',
        img: '/images/praxis/wartezimmer.webp',
        imgAlt: 'Wartezimmer der Hausarztpraxis in Zürich-Seefeld',
      },
    ],
  },
];

export const SERVICE_GROUPS = ALL_GROUPS.map((group) => ({
  ...group,
  services: group.services.filter((s) => SHOW_PRAXISAPOTHEKE || s.slug !== 'hauseigene-apotheke'),
}));

export const SERVICES = SERVICE_GROUPS.flatMap((group) => group.services);

/* Services with a page of their own */
export const SERVICE_PAGES = SERVICES.filter((s) => s.href);

export const getServices = (slugs) => slugs.map((slug) => SERVICES.find((s) => s.slug === slug)).filter(Boolean);
