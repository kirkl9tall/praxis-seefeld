/* ══════════════════════════════════════════════
   Practice details, menu and partners: the one source for the whole site
   ══════════════════════════════════════════════ */
import { SHOW_PRAXISAPOTHEKE } from './switches';

const HOURS = 'Mo, Di, Do, Fr 08:30–13:00 und 14:00–18:00';
const CLOSED = 'Mi, Sa, So geschlossen';
const HOURS_NOTE = 'Sprechstunde nur mit Termin';

export const SITE = {
  /* Change the name of the practice only here */
  name: 'Hausarztpraxis am Seefeld',
  url: 'https://www.praxis-seefeld.ch',
  bookingUrl: 'https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking',
  phone: '044 422 24 13',
  phoneTel: '+41444222413',
  email: 'praxis-seefeld@hin.ch',
  address: 'Seefeldstrasse 187, 8008 Zürich',
  addressStreet: 'Seefeldstrasse 187',
  addressCity: '8008 Zürich',
  hours: HOURS,
  closed: CLOSED,
  hoursNote: HOURS_NOTE,
  hoursFull: `${HOURS} · ${CLOSED} · ${HOURS_NOTE}`,
  facebook: 'https://www.facebook.com/profile.php?id=61561645107988',
  instagram: 'https://www.instagram.com/praxenjerumed/',
  googleBusiness: 'https://g.page/r/CQECkiQ2P_tsEBM/review',
  mapEmbed: 'https://maps.google.com/maps?q=Seefeldstrasse%20187%2C%208008%20Z%C3%BCrich&z=16&ie=UTF8&output=embed',
  mapsLink: 'https://www.google.com/maps/search/?api=1&query=Seefeldstrasse%20187%2C%208008%20Z%C3%BCrich',
  logoUrl: '/images/logo.webp',
  praxisPhotos: [
    { src: '/images/praxis/empfang.webp', alt: 'Empfang der Hausarztpraxis in Zürich-Seefeld' },
    { src: '/images/praxis/wartezimmer.webp', alt: 'Wartezimmer der Hausarztpraxis in Zürich-Seefeld' },
    { src: '/images/praxis/behandlungsraum-mit-liege.webp', alt: 'Behandlungsraum der Hausarztpraxis in Zürich-Seefeld' },
    { src: '/images/praxis/behandlungsraum-mit-schraenken.webp', alt: 'Zweiter Behandlungsraum der Hausarztpraxis in Zürich-Seefeld' },
    { src: '/images/praxis/praxislabor.webp', alt: 'Praxislabor der Hausarztpraxis in Zürich-Seefeld' },
  ],
};

/* Absolute links, so the menu also works from the inner pages */
export const NAV_LINKS = [
  { label: 'Startseite', href: '/' },
  { label: 'Leistungen', href: '/leistungen' },
  { label: 'Über uns', href: '/#about' },
  { label: 'Team', href: '/team' },
  { label: 'Ratgeber', href: '/ratgeber' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Kontakt', href: '/#contact' },
];

export const FOOTER_PARTNERS = [
  { label: 'Jerumed Shop', link: 'https://jerumed.com' },
  { label: 'Praxen Jerumed', link: 'https://praxen-jerumed.ch/de' },
  { label: 'Hausarztpraxis Zürich-Altstetten', link: 'https://praxis-altstetten.ch/' },
  { label: 'Ästhetische Medizin', link: 'https://www.med-esthec.ch' },
  { label: 'Hausarztpraxis Dübendorf', link: 'https://hausarztpraxis-duebendorf.ch/' },
  { label: 'Hausarztpraxis Winterthur', link: 'https://hausarztpraxis-winterthur.ch/' },
  { label: 'Jerumed Nexus', link: 'https://jerumed-nexus.ch' },
  { label: 'Praxis Felsenau', link: 'https://praxis-felsenau.ch/' },
  { label: 'Labor Team', link: 'https://www.laborteam.ch' },
];

export const FEATURES = [
  { label: 'Diagnostik', sub: 'Direkt in der Praxis', icon: 'stethoscope', desc: 'Labor, EKG und Lungenfunktionstest direkt in der Praxis. Für Röntgenbilder melden wir Sie bei einem Radiologie-Institut an.' },
  { label: 'Praxislabor', sub: 'Schnelle Ergebnisse', icon: 'microscope', desc: 'Blut- und Urinuntersuchungen; viele Resultate liegen noch während der Konsultation vor.' },
  SHOW_PRAXISAPOTHEKE
    ? { label: 'Praxisapotheke', sub: 'Direkt vor Ort', icon: 'pill', desc: 'Verordnete Medikamente direkt in der Praxis beziehen.' }
    : { label: 'Impfungen', sub: 'Beratung & Kontrolle', icon: 'syringe', desc: 'Impfberatung, Kontrolle des Impfausweises, Grippe- und Auffrischimpfungen.' },
  { label: 'Prävention', sub: 'Vorsorge & Beratung', icon: 'shield', desc: 'Individuelle Gesundheitsberatung und Vorsorgeuntersuchungen für Ihr Wohlbefinden.' },
];

export const NATURMEDIZIN = [
  { title: "Vitamin-C-Hochdosis IV", desc: "Stärkt das Immunsystem, wirkt antioxidativ und unterstützt bei Infektanfälligkeit und chronischer Erschöpfung.", price: "ab CHF 250" },
  { title: "NAD+ Infusion", desc: "Das «Anti-Aging-Molekül» fördert die zelluläre Energieproduktion und ist hocheffektiv bei chronischer Müdigkeit.", price: "ab CHF 450" },
  { title: "Glutathion-Infusion", desc: "Das stärkste körpereigene Antioxidans zur Entgiftung und zum Schutz vor oxidativem Stress.", price: "ab CHF 280" },
  { title: "Eisen-Infusion", desc: "Schnelle Behandlung von Eisenmangel — eine der häufigsten Ursachen für ständige Müdigkeit und Erschöpfung.", price: "ab CHF 200" },
  { title: "Aminosäuren-Infusion", desc: "Bausteine für Muskelaufbau, Neurotransmitter-Balance und mentale Klarheit bei Erschöpfungszuständen.", price: "ab CHF 300" },
  { title: "Vitamin-Shots (B12, D3)", desc: "Schnelle intramuskuläre Versorgung mit Vitamin B12, D3 oder B-Komplex gegen Müdigkeit und Antriebslosigkeit.", price: "ab CHF 50" },
  { title: "Ozon-Eigenbluttherapie", desc: "Verbessert die Sauerstoffversorgung der Zellen, wirkt durchblutungsfördernd und aktiviert das Immunsystem.", price: "ab CHF 180" },
  { title: "PRP-Eigenbluttherapie", desc: "Plättchenreiches Plasma zur natürlichen Geweberegeneration bei Gelenk- und Hautproblemen.", price: "ab CHF 350" },
  { title: "Peptidtherapie", desc: "Spezifische Aminosäureketten zur Unterstützung von Heilungsprozessen und Anti-Aging.", price: "ab CHF 300" },
  { title: "Rotlichttherapie", desc: "Fördert die Durchblutung und unterstützt die zelluläre Energieproduktion in den Mitochondrien.", price: "ab CHF 80" },
  { title: "PEMF-Therapie", desc: "Pulsierende Magnetfeldtherapie zur Verbesserung der Mikrozirkulation und Zellregeneration.", price: "ab CHF 100" },
  { title: "Mikronährstofftherapie", desc: "Gezielte, laborbasierte Supplementierung zum Ausgleich von Defiziten und Stoffwechseloptimierung.", price: "ab CHF 150" },
  { title: "Stressmedizin & Burnout", desc: "Ganzheitliche Konzepte zur Cortisol-Regulation, Resilienz-Stärkung und Behandlung von Erschöpfung.", price: "ab CHF 200" },
  { title: "Long-Covid-Therapie", desc: "Spezialprogramm bei Post-Covid-Fatigue, Atembeschwerden und anhaltender Erschöpfung.", price: "ab CHF 300" },
  { title: "Hormonoptimierung", desc: "Diagnostik und Ausgleich hormoneller Dysbalancen mit bioidentischen Hormonen.", price: "ab CHF 350" },
];
