'use client';
import { useState } from 'react';
import { SITE } from '@/data/siteData';
import { CalendarIcon } from './Icons';

/* ── Crisp Medical SVG Icons (No Tofu / No Missing Emojis) ── */
function StarIcon({ size = 12, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke="none">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function PrpDropletIcon({ size = 26, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
      <circle cx="12" cy="14" r="2.5" fill={color} fillOpacity="0.25" />
      <path d="M9.5 11.5c.8-.8 1.8-1.2 2.5-1.2" strokeWidth="1.5" />
      <path d="M18.5 4.5l1.5-1.5M4 4l1.5 1.5" strokeWidth="1.5" strokeOpacity="0.7" />
    </svg>
  );
}

function NadDnaIcon({ size = 26, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 3c6 4 10 4 16 0M4 21c6-4 10-4 16 0" />
      <path d="M7 6.5v11M17 6.5v11M12 4.5v15" strokeDasharray="1 3" />
      <circle cx="7" cy="12" r="2" fill={color} fillOpacity="0.2" />
      <circle cx="17" cy="12" r="2" fill={color} fillOpacity="0.2" />
      <circle cx="12" cy="9" r="1.5" fill={color} />
      <circle cx="12" cy="15" r="1.5" fill={color} />
    </svg>
  );
}

function EisenVitalityIcon({ size = 26, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a9 9 0 0 0-9 9c0 4.5 3.5 8.2 8 8.9V22h2v-2.1c4.5-.7 8-4.4 8-8.9a9 9 0 0 0-9-9z" />
      <path d="M13 7l-3 5h4l-2 5" strokeWidth="2" stroke={color} />
    </svg>
  );
}

function VitaminCShieldIcon({ size = 26, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2l8 4v6c0 5.25-3.5 10-8 11-4.5-1-8-5.75-8-11V6l8-4z" />
      <circle cx="12" cy="11" r="3.5" fill={color} fillOpacity="0.2" />
      <path d="M12 7.5v7M8.5 11h7" strokeWidth="1.6" />
    </svg>
  );
}

function GlutathionHexIcon({ size = 26, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 20.5 7 20.5 17 12 22 3.5 17 3.5 7 12 2" />
      <circle cx="12" cy="12" r="3.5" fill={color} fillOpacity="0.25" />
      <path d="M12 2v6M12 16v6M3.5 7l5.2 3M15.3 14l5.2 3" strokeOpacity="0.6" />
    </svg>
  );
}

function OzonOxygenIcon({ size = 26, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="8" r="4.5" />
      <circle cx="16" cy="8" r="4.5" />
      <circle cx="12" cy="16" r="4.5" />
      <path d="M10.5 10.5l3-3M8 12.5l2.5 1M16 12.5l-2.5 1" strokeDasharray="1 2" strokeOpacity="0.7" />
    </svg>
  );
}

function AminoIcon({ size = 24, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round">
      <circle cx="6" cy="12" r="3" />
      <circle cx="12" cy="7" r="3" />
      <circle cx="18" cy="12" r="3" />
      <circle cx="12" cy="17" r="3" />
      <path d="M8.5 10.5l1.5-1.5M14 9l1.5 1.5M14 15l-1.5 1.5M8.5 13.5l1.5 1.5" strokeWidth="1.4" />
    </svg>
  );
}

function SyringeIcon({ size = 24, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2l4 4-2 2-4-4 2-2zM15 5l-9 9v3h3l9-9-3-3zM2 22l4-4M10 17l2 2M13 14l2 2" />
    </svg>
  );
}

function SparklePulseIcon({ size = 24, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round">
      <path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      <circle cx="12" cy="12" r="3" fill={color} fillOpacity="0.2" />
    </svg>
  );
}

function WaveEnergyIcon({ size = 24, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round">
      <path d="M2 12h3l3-7 4 14 3-7h7" />
      <circle cx="12" cy="12" r="9" strokeOpacity="0.3" strokeDasharray="2 3" />
    </svg>
  );
}

/* ── Trust Strip Medical Icons ── */
function StethoscopeIcon({ size = 28, color = '#1a7caf' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 3v5a4.5 4.5 0 0 0 9 0V3M9 12.5v3.5a4 4 0 0 0 8 0V13M17 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" />
    </svg>
  );
}

function MicroscopeIcon({ size = 28, color = '#1a7caf' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 18h8M3 22h18M14 22a7 7 0 1 0-14 0M9 14h2M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2zM12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
    </svg>
  );
}

function ShieldCheckIcon({ size = 28, color = '#229E54' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9 12l2 2 4-4" strokeWidth="2" stroke="#229E54" />
    </svg>
  );
}

function ListDocIcon({ size = 18, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <line x1="10" y1="9" x2="8" y2="9" />
    </svg>
  );
}

/* ── Rich Treatment Data with SEO Keywords and Highlights ── */
export const DETAILED_TREATMENTS = [
  {
    id: 'prp',
    title: 'PRP-Eigenbluttherapie',
    subtitle: '100% Biologische Zell- & Geweberegeneration',
    category: 'prp',
    badge: 'TOP HIGHLIGHT',
    badgeType: 'star',
    isFeatured: true,
    price: 'ab CHF 350',
    priceNote: 'Paketpreise für 3er-Kuren',
    icon: PrpDropletIcon,
    shortDesc: 'Hochkonzentriertes Plättchen-reiches Plasma aus eigenem Blut zur natürlichen Straffung, Haarwurzelstimulation und Schmerzlinderung.',
    tags: ['Vampir-Lifting', 'Gegen Haarausfall', 'Arthrose & Gelenke'],
    benefits: [
      '100% biologisch: Aus patienteneigenem Blut – absolut ohne Fremdstoffe oder Allergierisiko',
      'Stimuliert intensiv körpereigenes Kollagen, Elastin und neue Mikrozirkulation',
      'Wissenschaftlich belegt für straffere Gesichtshaut, dichteres Haar & Gelenkschutz'
    ],
    seoKeywords: 'PRP Therapie Zürich Seefeld, Vampir-Lifting Kreis 8, PRP gegen Haarausfall, Eigenblutbehandlung Zürich Seefeld'
  },
  {
    id: 'nad',
    title: 'NAD+ Longevity Infusion',
    subtitle: 'Mitochondriale Verjüngung & ATP-Zellenergie',
    category: 'longevity',
    badge: 'ANTI-AGING STAR',
    badgeType: 'featured',
    isFeatured: false,
    price: 'ab CHF 450',
    priceNote: 'Individuelle Dosierung',
    icon: NadDnaIcon,
    shortDesc: 'Das zelluläre Schlüsselmolekül für Langlebigkeit: reaktiviert mitochondriale Kraftwerke, schützt DNA-Stränge und bekämpft Fatigue.',
    tags: ['Zellenergie (ATP)', 'Brain Fog lösen', 'DNA-Reparatur'],
    benefits: [
      'Aktiviert zelluläre Langlebigkeitsenzyme (Sirtuine) und fördert geistige Klarheit',
      'Spürbare Beseitigung von mentaler Erschöpfung, Antriebstiefs und chronischer Müdigkeit',
      'Effektiver zellulärer Schutz vor oxidativem Stress und beschleunigter Alterung'
    ],
    seoKeywords: 'NAD+ Infusion Zürich Seefeld, Longevity Arzt Seefeld, Anti-Aging Infusion Kreis 8'
  },
  {
    id: 'eisen',
    title: 'Ärztliche Eisen-Infusion',
    subtitle: 'Schnelle Behebung von Ferritinmangel & Erschöpfung',
    category: 'infusion',
    badge: 'ENERGIE-BOOSTER',
    badgeType: 'vital',
    isFeatured: false,
    price: 'ab CHF 200',
    priceNote: 'Häufig Kassenleistung nach Tarmed',
    icon: EisenVitalityIcon,
    shortDesc: 'Hochwirksame intravenöse Eisen-Substitution (z.B. Ferinject®) zur raschen Auffüllung der körpereigenen Eisenspeicher ohne Magen-Darm-Beschwerden.',
    tags: ['Ferinject IV', 'Laborbefund vor Ort', 'Gegen Erschöpfung'],
    benefits: [
      'Schneller Anstieg des Hämoglobin- und Ferritinspiegels innerhalb weniger Tage',
      'Schont den Verdauungstrakt im Vergleich zu oralen Eisentabletten vollständig',
      'Direkte ärztliche Laborverlaufskontrolle im praxiseigenen Labor Seefeld'
    ],
    seoKeywords: 'Eiseninfusion Zürich Seefeld, Ferinject Arzt Kreis 8, Eisenmangel beheben 8008'
  },
  {
    id: 'vitaminc',
    title: 'Vitamin-C-Hochdosis IV',
    subtitle: 'Maximaler Immunschutz & Kollagensynthese',
    category: 'infusion',
    badge: 'IMMUN-SCHILD',
    badgeType: 'defense',
    isFeatured: false,
    price: 'ab CHF 250',
    priceNote: '7.5g bis 15g Pascorbin®',
    icon: VitaminCShieldIcon,
    shortDesc: 'Hochdosierte Ascorbinsäure direkt in die Blutbahn für sofortige Abwehrkraft, Entzündungshemmung und antioxidativen Zellschutz.',
    tags: ['Pascorbin 7.5g', 'Infektprophylaxe', 'Antioxidans'],
    benefits: [
      'Erreicht Blutspiegel, die über orale Einnahme physiologisch nicht möglich sind',
      'Unterstützt die körpereigene Kollagenbildung und bindet freie Sauerstoffradikale',
      'Bewährter Schutzwall bei akuter Infektanfälligkeit, chronischem Stress & Rekonvaleszenz'
    ],
    seoKeywords: 'Vitamin C Hochdosis Zürich Seefeld, Pascorbin Infusion Zürich 8008, Immunbooster Praxis'
  },
  {
    id: 'glutathion',
    title: 'Glutathion-Infusion',
    subtitle: 'Das Master-Antioxidans für Leber & Zellerneuerung',
    category: 'longevity',
    badge: 'CELL DETOX',
    badgeType: 'detox',
    isFeatured: false,
    price: 'ab CHF 280',
    priceNote: 'Reduziertes L-Glutathion',
    icon: GlutathionHexIcon,
    shortDesc: 'Das stärkste körpereigene Schutzmolekül zur Neutralisierung von Zellgiften, Unterstützung der hepatischen Entgiftung und für jugendlichen Skin-Glow.',
    tags: ['Leberentgiftung', 'Skin-Glow Effekt', 'Zellschutz'],
    benefits: [
      'Unterstützt die körpereigenen Entgiftungsphasen der Leber optimal',
      'Neutralisiert freie Radikale direkt im Zellinneren und schützt Mitochondrien',
      'Fördert eine gesunde, strahlende Hautstruktur durch Hemmung von Melanin-Spots'
    ],
    seoKeywords: 'Glutathion Infusion Zürich Seefeld, Zellentgiftung Kreis 8, Skin Glow Infusion'
  },
  {
    id: 'ozon',
    title: 'Ozon-Eigenbluttherapie',
    subtitle: 'Biologische Sauerstoffaktivierung & Durchblutung',
    category: 'prp',
    badge: 'O₂ VITALISIERUNG',
    badgeType: 'oxygen',
    isFeatured: false,
    price: 'ab CHF 180',
    priceNote: 'Grosse oder kleine Eigenblutkur',
    icon: OzonOxygenIcon,
    shortDesc: 'Aktiviert die mikrovaskuläre Durchblutung, optimiert die Sauerstoffabgabe im Gewebe und stärkt das Immunsystem auf Zellebene.',
    tags: ['Mikrozirkulation', 'Immunaktivierung', 'Regeneration'],
    benefits: [
      'Verbessert die Sauerstoffversorgung aller Organe und Muskelzellen deutlich',
      'Aktiviert körpereigene Schutzfermente gegen chronische Entzündungsprozesse',
      'Sanfte, bewährte Behandlung nach höchsten Schweizer Hygienestandards'
    ],
    seoKeywords: 'Ozontherapie Zürich Seefeld, Ozon Eigenblut Kreis 8, Sauerstofftherapie Praxis'
  },
  {
    id: 'aminosaeuren',
    title: 'Aminosäuren-Infusion',
    subtitle: 'Lebenswichtige Bausteine für Muskeln & Neurotransmitter',
    category: 'infusion',
    badge: 'REGENERATION',
    badgeType: 'vital',
    price: 'ab CHF 220',
    icon: AminoIcon,
    shortDesc: 'Ausgewogener Komplex essenzieller Aminosäuren zur Unterstützung des Muskelstoffwechsels, Nervensystems und geistigen Fokus.',
    tags: ['Muskelerhalt', 'Fokus & Mental', 'Sport-Erholung'],
    benefits: [
      'Direkte Verfügbarkeit ohne Eiweiss-Verdauungsverlust im Magen',
      'Unterstützt die Neurotransmittersynthese für Stimmung und Konzentration',
      'Beschleunigt die körperliche Regeneration nach Sport und Dauerstress'
    ]
  },
  {
    id: 'shots',
    title: 'Vitamin-Shots (B12 & D3)',
    subtitle: 'Schnelle intramuskuläre Depotversorgung',
    category: 'infusion',
    badge: 'QUICK BOOST',
    badgeType: 'vital',
    price: 'ab CHF 50',
    icon: SyringeIcon,
    shortDesc: 'In wenigen Minuten applizierter Energieschub mit hochdosiertem Vitamin B12, D3 oder B-Komplex für sofortige Vitalität.',
    tags: ['B12 Depot', 'Vitamin D3', 'In 5 Minuten'],
    benefits: [
      'Ideale Lösung bei veganer/vegetarischer Lebensweise oder Resorptionsstörung',
      'Schnell und unkompliziert ohne Infusionszeit direkt in der Praxis',
      'Stärkt Nervenfunktion, Knochenstoffwechsel und das Immunsystem'
    ]
  },
  {
    id: 'peptid',
    title: 'Peptidtherapie',
    subtitle: 'Gezielte biologische Signalmoleküle für Zellreparatur',
    category: 'longevity',
    badge: 'HIGH-TECH',
    badgeType: 'featured',
    price: 'ab CHF 300',
    icon: SparklePulseIcon,
    shortDesc: 'Moderne Signalpeptide steuern körpereigene Regenerationsmechanismen, stimulieren Kollagen und fördern Langlebigkeit.',
    tags: ['Gewebeheilung', 'Zellsignalgebung', 'Anti-Aging'],
    benefits: [
      'Präzise Steuerung zellulärer Reparatur- und Aufbauprozesse',
      'Fördert Elastizität, Gewebedichte und gesunde Schlafzyklen',
      'Neueste Erkenntnisse aus der evidenzbasierten Longevity-Medizin'
    ]
  },
  {
    id: 'pemf',
    title: 'PEMF-Therapie',
    subtitle: 'Pulsierende Magnetfeld-Zellstimulation',
    category: 'longevity',
    badge: 'SCHMERZFREI',
    badgeType: 'oxygen',
    price: 'ab CHF 100',
    icon: WaveEnergyIcon,
    shortDesc: 'Gezielte elektromagnetische Impulse regen das Membranpotential der Zellen an und unterstützen die Mikrozirkulation.',
    tags: ['Gelenkregeneration', 'Mikrozirkulation', 'Entspannung'],
    benefits: [
      'Vollkommen schmerzfreie, kontaktlose Anwendung in entspannter Liegeposition',
      'Fördert die lokale Durchblutung und den zellulären Nährstoffaustausch',
      'Begleitend ideal bei Gelenkbeschwerden, Sehnenüberlastung und Verspannung'
    ]
  },
  {
    id: 'mikronaehrstoff',
    title: 'Mikronährstofftherapie',
    subtitle: 'Individuelle Supplementierung nach Laboranalyse',
    category: 'infusion',
    badge: 'MASSGESCHNEIDERT',
    badgeType: 'vital',
    price: 'ab CHF 150',
    icon: VitaminCShieldIcon,
    shortDesc: 'Evidenzbasierte Optimierung Ihres biochemischen Nährstoffprofils anhand präziser labormedizinischer Vollblutanalysen.',
    tags: ['Präzisionsmedizin', 'Spurenelemente', 'Stoffwechsel'],
    benefits: [
      'Keine Überdosierungen: Exakte Dosierung nach wissenschaftlichen Laborwerten',
      'Gezielter Ausgleich von Zink-, Selen-, Magnesium- und Elektrolytdefiziten',
      'Ganzheitliche Begleitung durch erfahrene Longevity-Ärzte'
    ]
  },
  {
    id: 'stress',
    title: 'Stressmedizin & Burnout-Begleitung',
    subtitle: 'Cortisol-Balance & vegetative Stabilisierung',
    category: 'longevity',
    badge: 'NERVENSCHUTZ',
    badgeType: 'detox',
    price: 'ab CHF 200',
    icon: WaveEnergyIcon,
    shortDesc: 'Medizinische Begleitung bei chronischer Stressbelastung, innerer Unruhe und Schlafstörungen zur Wiederherstellung der Resilienz.',
    tags: ['Cortisol Check', 'Schlafqualität', 'Resilienz'],
    benefits: [
      'Gezielte Nährstoff- und Infusionskonzepte für das vegetative Nervensystem',
      'Verbindung von schulmedizinischer Labordiagnostik mit regenerativen Ansätzen',
      'Nachhaltige Stabilisierung von Vitalität und mentaler Belastbarkeit'
    ]
  },
  {
    id: 'longcovid',
    title: 'Long-Covid Regeneration',
    subtitle: 'Spezifische Unterstützung bei post-viraler Fatigue',
    category: 'prp',
    badge: 'POST-VIRAL CARE',
    badgeType: 'featured',
    price: 'ab CHF 300',
    icon: NadDnaIcon,
    shortDesc: 'Multimodales Behandlungskonzept mit Ozon, NAD+ und hochdosierten Antioxidantien zur Reaktivierung erschöpfter Mitochondrien.',
    tags: ['Mitochondrien', 'Anti-Fatigue', 'Mikrozirkulation'],
    benefits: [
      'Gezielte Reduktion subklinischer vaskulärer Entzündungen',
      'Verbesserung der Sauerstoffverwertung in Gehirn und Muskulatur',
      'Strukturierte, schrittweise Begleitung zurück zu gewohnter Lebensenergie'
    ]
  },
  {
    id: 'hormon',
    title: 'Hormonoptimierung',
    subtitle: 'Diagnostik & Ausgleich mit bioidentischen Hormonen',
    category: 'longevity',
    badge: 'BIOIDENTISCH',
    badgeType: 'star',
    price: 'ab CHF 350',
    icon: PrpDropletIcon,
    shortDesc: 'Sorgfältige labormedizinische Analyse und naturidentische Harmonisierung bei hormonellen Dysbalancen für neue Lebensfreude.',
    tags: ['Schilddrüse & DHEA', 'Bioidentisch', 'Balance'],
    benefits: [
      'Ausschliesslich naturkonforme Hormone mit körperidentischer Struktur',
      'Fundierte Diagnostik im Praxislabor als unverzichtbare Grundlage',
      'Verbesserte Energie, Schlafqualität, Muskeltonus und Wohlbefinden'
    ]
  }
];

export default function PrpLongevitySection({ onOpenModal }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [showAllInline, setShowAllInline] = useState(false);

  const filteredTreatments = DETAILED_TREATMENTS.filter((t) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'prp') return t.category === 'prp';
    if (activeFilter === 'longevity') return t.category === 'longevity';
    if (activeFilter === 'infusion') return t.category === 'infusion';
    return true;
  });

  const displayedTreatments = showAllInline ? filteredTreatments : filteredTreatments.slice(0, 6);

  /* Schema.org Structured Data for SEO */
  const prpSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    'name': 'Hausarztpraxis am Seefeld Zürich – PRP-Therapie & Longevity Zentrum',
    'url': 'https://www.praxis-seefeld.ch/#naturmedizin',
    'telephone': '+41 44 422 24 13',
    'image': 'https://www.praxis-seefeld.ch/og-image.jpg',
    'priceRange': 'CHF',
    'openingHoursSpecification': [
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Monday', 'Tuesday', 'Thursday', 'Friday'],
        'opens': '08:30',
        'closes': '18:00'
      }
    ],
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'Seefeldstrasse 187',
      'addressLocality': 'Zürich Seefeld',
      'postalCode': '8008',
      'addressCountry': 'CH'
    },
    'medicalService': [
      {
        '@type': 'MedicalTherapy',
        'name': 'PRP-Eigenbluttherapie Zürich Seefeld (Platelet-Rich Plasma)',
        'description': '100% biologische Eigenbluttherapie für Vampir-Lifting (Hautverjüngung), Haarausfall-Therapie und Gelenkregeneration in Zürich Seefeld (Kreis 8).',
        'procedureType': 'https://schema.org/TherapeuticProcedure',
        'offers': {
          '@type': 'Offer',
          'price': '350',
          'priceCurrency': 'CHF'
        }
      },
      {
        '@type': 'MedicalTherapy',
        'name': 'NAD+ Longevity Infusion Zürich Seefeld',
        'description': 'Mitochondriale Verjüngung und zelluläre ATP-Energieproduktion zur Bekämpfung von Müdigkeit und Brain Fog in Zürich Seefeld.',
        'offers': {
          '@type': 'Offer',
          'price': '450',
          'priceCurrency': 'CHF'
        }
      },
      {
        '@type': 'MedicalTherapy',
        'name': 'Eiseninfusion Zürich Seefeld (Ferinject)',
        'description': 'Ärztlich überwachte Eiseninfusionen bei nachgewiesenem Ferritinmangel im hauseigenen Labor Zürich Seefeld.',
        'offers': {
          '@type': 'Offer',
          'price': '200',
          'priceCurrency': 'CHF'
        }
      }
    ]
  };

  return (
    <section id="naturmedizin" className="prpLongevitySection" aria-label="PRP-Therapie, Longevity & Naturmedizin Zürich Seefeld">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(prpSchema) }} />

      <div className="prpSectionInner">
        {/* Section Header with High-Impact Badges and SEO Headings */}
        <div className="prpSectionHeader">
          <div className="prpHeaderPill">
            <span className="prpHeaderDot" />
            <span>Regenerative Medizin &amp; Longevity Zürich Seefeld</span>
          </div>
          <h2 className="prpSectionH2">
            PRP-Therapie, NAD+-Infusionen &amp; Longevity-Medizin
          </h2>
          <div className="prpHeaderLine" />
          <p className="prpSectionSubtitle">
            Wissenschaftlich fundierte <strong>Eigenblutverfahren (PRP)</strong>, personalisierte <strong>Infusionstherapien</strong> und <strong>zelluläre Anti-Aging-Protokolle</strong> — für maximale Vitalität, straffe Haut, dichtes Haar und anhaltende Gesundheit.
          </p>
        </div>

        {/* Interactive Category Filter Pills (SVGs, no emoji tofu) */}
        <div className="prpFilterBar" role="tablist" aria-label="Behandlungs-Filter">
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === 'all'}
            className={`prpFilterBtn ${activeFilter === 'all' ? 'prpFilterActive' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            <span className="prpBtnIcon"><StarIcon size={14} /></span>
            Alle Behandlungen ({DETAILED_TREATMENTS.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === 'prp'}
            className={`prpFilterBtn ${activeFilter === 'prp' ? 'prpFilterActive' : ''}`}
            onClick={() => setActiveFilter('prp')}
          >
            <span className="prpBtnIcon"><PrpDropletIcon size={16} /></span>
            PRP &amp; Eigenblut ({DETAILED_TREATMENTS.filter(t => t.category === 'prp').length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === 'longevity'}
            className={`prpFilterBtn ${activeFilter === 'longevity' ? 'prpFilterActive' : ''}`}
            onClick={() => setActiveFilter('longevity')}
          >
            <span className="prpBtnIcon"><NadDnaIcon size={16} /></span>
            Longevity &amp; Anti-Aging ({DETAILED_TREATMENTS.filter(t => t.category === 'longevity').length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === 'infusion'}
            className={`prpFilterBtn ${activeFilter === 'infusion' ? 'prpFilterActive' : ''}`}
            onClick={() => setActiveFilter('infusion')}
          >
            <span className="prpBtnIcon"><EisenVitalityIcon size={16} /></span>
            Infusionen &amp; Vitalität ({DETAILED_TREATMENTS.filter(t => t.category === 'infusion').length})
          </button>
        </div>

        {/* Cards Grid */}
        <div className="prpCardsGrid">
          {displayedTreatments.map((item) => {
            const IconComponent = item.icon;
            const isPrpStar = item.id === 'prp';

            return (
              <article
                key={item.id}
                itemScope
                itemType="https://schema.org/MedicalTherapy"
                className={`prpCard ${isPrpStar ? 'prpCardStar' : ''}`}
              >
                {/* Featured Accent Gradient Top Strip */}
                {isPrpStar && <div className="prpStarStrip" aria-hidden="true" />}

                {/* Card Top Row: Badge & Price */}
                <div className="prpCardTop">
                  <div className={`prpBadge prpBadge_${item.badgeType || 'vital'}`}>
                    {item.badgeType === 'star' && (
                      <span className="prpBadgeStarIcon"><StarIcon size={12} color="#ffffff" /></span>
                    )}
                    <span>{item.badge}</span>
                  </div>
                  <div className="prpPriceWrap">
                    <span className="prpPriceVal" itemProp="offers" itemScope itemType="https://schema.org/Offer">
                      <meta itemProp="priceCurrency" content="CHF" />
                      {item.price}
                    </span>
                  </div>
                </div>

                {/* Card Header: Icon + Titles */}
                <div className="prpCardHeader">
                  <div className={`prpIconWrap ${isPrpStar ? 'prpIconWrapStar' : ''}`}>
                    <IconComponent size={26} color={isPrpStar ? '#ffffff' : 'var(--teal-light)'} />
                  </div>
                  <div className="prpCardTitleBlock">
                    <h3 className="prpCardTitle" itemProp="name">
                      {item.title}
                    </h3>
                    <p className="prpCardSubtitle">{item.subtitle}</p>
                  </div>
                </div>

                {/* Card Description */}
                <p className="prpCardDesc" itemProp="description">
                  {item.shortDesc}
                </p>

                {/* Application Tags / Badges */}
                {item.tags && item.tags.length > 0 && (
                  <div className="prpTagsList" aria-label="Anwendungsbereiche">
                    {item.tags.map((tag, tIdx) => (
                      <span key={tIdx} className={`prpTagPill ${isPrpStar ? 'prpTagPillStar' : ''}`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Benefits Bullet Points */}
                <div className="prpBenefitsBox">
                  <span className="prpBenefitsTitle">Medizinische Vorteile &amp; Wirkung:</span>
                  <ul className="prpBenefitsList">
                    {item.benefits.map((b, bIdx) => (
                      <li key={bIdx} className="prpBenefitItem">
                        <span className="prpCheckIcon" aria-hidden="true">✓</span>
                        <span className="prpBenefitText">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Footer: Action Buttons */}
                <div className="prpCardFooter">
                  <div className="prpFooterMeta">
                    <span className="prpNoteText">{item.priceNote || 'Ärztlich begleitet'}</span>
                  </div>
                  <a
                    href={SITE.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`prpCardBtn ${isPrpStar ? 'prpCardBtnStar' : ''}`}
                    aria-label={`${item.title} Termin buchen`}
                  >
                    <CalendarIcon size={16} />
                    <span>Termin buchen</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* View All / Expand Toggle & Modal CTA */}
        <div className="prpBottomBar">
          {filteredTreatments.length > 6 && (
            <button
              type="button"
              className="prpExpandBtn"
              onClick={() => setShowAllInline(!showAllInline)}
            >
              {showAllInline ? (
                <>Weniger anzeigen (Top 6)</>
              ) : (
                <>Alle {filteredTreatments.length} Behandlungen anzeigen (+{filteredTreatments.length - 6} weitere)</>
              )}
            </button>
          )}

          <button
            type="button"
            className="prpModalBtn"
            onClick={() => {
              if (onOpenModal) {
                onOpenModal();
              }
            }}
          >
            <ListDocIcon size={16} color="currentColor" />
            <span>Alle 14 Behandlungen im Überblick öffnen</span>
          </button>
        </div>


      </div>

      <style jsx>{`
        .prpLongevitySection {
          padding: 100px 24px 110px;
          background: linear-gradient(180deg, #F8FAFD 0%, #EFF5FB 50%, #F8FAFD 100%);
          position: relative;
          overflow: hidden;
        }

        .prpLongevitySection::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: radial-gradient(rgba(26, 124, 175, 0.05) 1.2px, transparent 1.2px);
          background-size: 26px 26px;
          pointer-events: none;
        }

        .prpSectionInner {
          max-width: 1240px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }

        /* ── Header ── */
        .prpSectionHeader {
          text-align: center;
          max-width: 840px;
          margin: 0 auto 40px;
        }

        .prpHeaderPill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 16px;
          border-radius: 30px;
          background: #E4F1FA;
          border: 1px solid #C7E2F3;
          font-size: 12.5px;
          font-weight: 700;
          color: var(--teal-light, #1a7caf);
          text-transform: uppercase;
          letter-spacing: 0.8px;
          margin-bottom: 16px;
        }

        .prpHeaderDot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--accent-green, #229E54);
          box-shadow: 0 0 0 3px rgba(34, 158, 84, 0.25);
          animation: pulseDot 2s infinite ease-in-out;
        }

        @keyframes pulseDot {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.3); opacity: 0.75; }
        }

        .prpSectionH2 {
          font-family: var(--f-head, serif);
          font-size: clamp(28px, 3.4vw, 42px);
          font-weight: 700;
          color: var(--navy, #15366C);
          line-height: 1.22;
          margin-bottom: 14px;
          letter-spacing: -0.3px;
        }

        .prpHeaderLine {
          width: 64px;
          height: 3.5px;
          border-radius: 2px;
          background: linear-gradient(90deg, var(--teal-light, #1a7caf), var(--accent-green, #229E54));
          margin: 0 auto 20px;
        }

        .prpSectionSubtitle {
          font-size: 16.5px;
          line-height: 1.75;
          color: var(--text-light, #2a4a72);
          margin: 0 auto;
        }

        /* ── Filter Bar ── */
        .prpFilterBar {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 44px;
        }

        .prpFilterBtn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #FFFFFF;
          border: 1.5px solid #D6E7F4;
          padding: 10px 22px;
          border-radius: 30px;
          font-size: 14px;
          font-weight: 600;
          color: var(--navy, #15366C);
          cursor: pointer;
          transition: all 0.25s ease;
          box-shadow: 0 2px 6px rgba(21, 54, 108, 0.04);
        }

        .prpFilterBtn:hover {
          border-color: var(--teal-light, #1a7caf);
          background: #F4F9FD;
          transform: translateY(-1px);
        }

        .prpFilterActive {
          background: linear-gradient(135deg, var(--teal-dark, #15366C), var(--teal-light, #1a7caf)) !important;
          color: #FFFFFF !important;
          border-color: transparent !important;
          box-shadow: 0 6px 16px rgba(26, 124, 175, 0.3) !important;
        }

        .prpBtnIcon {
          display: inline-flex;
          align-items: center;
        }

        /* ── Cards Grid ── */
        .prpCardsGrid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(330px, 1fr));
          gap: 26px;
          margin-bottom: 36px;
        }

        /* ── Base Card ── */
        .prpCard {
          background: #FFFFFF;
          border-radius: 18px;
          padding: 28px 24px 22px;
          border: 1.5px solid #DCEBF6;
          box-shadow: 0 6px 20px rgba(21, 54, 108, 0.05), 0 1px 3px rgba(0,0,0,0.02);
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease, border-color 0.35s ease;
          display: flex;
          flex-direction: column;
          position: relative;
          overflow: hidden;
        }

        .prpCard:hover {
          transform: translateY(-6px);
          box-shadow: 0 18px 36px -6px rgba(26, 124, 175, 0.16), 0 4px 12px rgba(21, 54, 108, 0.05);
          border-color: #A3D1EE;
        }

        /* ── PRP Star Hero Card ── */
        .prpCardStar {
          border: 2px solid var(--teal-light, #1a7caf) !important;
          box-shadow: 0 10px 30px rgba(26, 124, 175, 0.18), 0 2px 6px rgba(21, 54, 108, 0.06);
          background: linear-gradient(180deg, #FFFFFF 0%, #F5FAFE 100%);
        }

        .prpCardStar:hover {
          transform: translateY(-8px);
          box-shadow: 0 22px 46px -6px rgba(26, 124, 175, 0.26), 0 6px 16px rgba(21, 54, 108, 0.08);
          border-color: #0c6a9c !important;
        }

        .prpStarStrip {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 5px;
          background: linear-gradient(90deg, #15366C 0%, #1a7caf 50%, #229E54 100%);
        }

        /* ── Card Top Row ── */
        .prpCardTop {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 18px;
        }

        .prpBadge {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.7px;
        }

        .prpBadgeStarIcon {
          display: inline-flex;
          align-items: center;
        }

        .prpBadge_star {
          background: linear-gradient(135deg, #15366C, #1a7caf);
          color: #FFFFFF;
          box-shadow: 0 3px 10px rgba(26, 124, 175, 0.35);
        }

        .prpBadge_featured {
          background: #E8F4FD;
          color: #0c6a9c;
          border: 1px solid #BEE0F6;
        }

        .prpBadge_vital {
          background: #EAF8F0;
          color: #16733B;
          border: 1px solid #C4ECD4;
        }

        .prpBadge_defense {
          background: #FFF4E8;
          color: #C05621;
          border: 1px solid #FEE2CA;
        }

        .prpBadge_detox {
          background: #F3EAFD;
          color: #6B46C1;
          border: 1px solid #E1CEF9;
        }

        .prpBadge_oxygen {
          background: #E6F7FA;
          color: #0E7490;
          border: 1px solid #BAE6FD;
        }

        .prpPriceWrap {
          text-align: right;
        }

        .prpPriceVal {
          font-family: var(--f-head, serif);
          font-size: 17px;
          font-weight: 800;
          color: var(--teal-dark, #15366C);
          background: #EBF5FC;
          padding: 4px 12px;
          border-radius: 12px;
          border: 1px solid #D3E8F7;
          display: inline-block;
          white-space: nowrap;
        }

        /* ── Header: Icon + Titles ── */
        .prpCardHeader {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          margin-bottom: 14px;
          min-height: 52px;
        }

        .prpIconWrap {
          width: 50px;
          height: 50px;
          border-radius: 14px;
          background: linear-gradient(135deg, #EBF5FD, #DCEDF9);
          border: 1px solid #CCE3F5;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 3px 8px rgba(21, 54, 108, 0.05);
        }

        .prpIconWrapStar {
          background: linear-gradient(135deg, #15366C 0%, #1a7caf 100%) !important;
          border: none !important;
          box-shadow: 0 6px 16px rgba(26, 124, 175, 0.35) !important;
        }

        .prpCardTitleBlock {
          flex: 1;
        }

        .prpCardTitle {
          font-family: var(--f-head, serif);
          font-size: 19px;
          font-weight: 700;
          color: var(--navy, #15366C);
          line-height: 1.25;
          margin: 0 0 4px;
        }

        .prpCardSubtitle {
          font-size: 12.5px;
          font-weight: 600;
          color: var(--teal-light, #1a7caf);
          line-height: 1.4;
          margin: 0;
        }

        /* ── Description ── */
        .prpCardDesc {
          font-size: 14px;
          line-height: 1.65;
          color: var(--text-light, #2a4a72);
          margin: 0 0 16px;
          min-height: 68px;
        }

        /* ── Tags List ── */
        .prpTagsList {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 18px;
          min-height: 30px;
        }

        .prpTagPill {
          font-size: 11.5px;
          font-weight: 600;
          padding: 3px 10px;
          border-radius: 12px;
          background: #F1F6FB;
          color: #38577d;
          border: 1px solid #DFEBF5;
        }

        .prpTagPillStar {
          background: #E8F4FD;
          color: #0c6a9c;
          border-color: #BBE0F8;
          font-weight: 700;
        }

        /* ── Benefits Box ── */
        .prpBenefitsBox {
          background: #F8FBFE;
          border: 1px solid #E5F0F8;
          border-radius: 12px;
          padding: 14px 14px 12px;
          margin-bottom: 20px;
          flex-grow: 1;
        }

        .prpBenefitsTitle {
          display: block;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.6px;
          color: #557599;
          margin-bottom: 8px;
        }

        .prpBenefitsList {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .prpBenefitItem {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          font-size: 13px;
          line-height: 1.45;
          color: #1f3d61;
        }

        .prpCheckIcon {
          color: var(--accent-green, #229E54);
          font-weight: 900;
          font-size: 13px;
          line-height: 1.3;
          flex-shrink: 0;
        }

        .prpBenefitText {
          flex: 1;
        }

        /* ── Card Footer ── */
        .prpCardFooter {
          margin-top: auto;
          padding-top: 16px;
          border-top: 1px solid #EEF5FA;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .prpFooterMeta {
          display: flex;
          flex-direction: column;
        }

        .prpNoteText {
          font-size: 12px;
          color: #718aa6;
          font-weight: 500;
        }

        .prpCardBtn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          padding: 9px 18px;
          border-radius: 8px;
          background: var(--teal-dark, #15366C);
          color: #FFFFFF;
          font-size: 13.5px;
          font-weight: 700;
          text-decoration: none;
          transition: all 0.25s ease;
          box-shadow: 0 3px 8px rgba(21, 54, 108, 0.15);
        }

        .prpCardBtn:hover {
          background: var(--teal-light, #1a7caf);
          transform: translateY(-1px);
          box-shadow: 0 5px 12px rgba(26, 124, 175, 0.3);
        }

        .prpCardBtnStar {
          background: linear-gradient(135deg, #15366C, #1a7caf) !important;
          box-shadow: 0 4px 12px rgba(26, 124, 175, 0.35) !important;
        }

        .prpCardBtnStar:hover {
          background: linear-gradient(135deg, #1a7caf, #229E54) !important;
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(26, 124, 175, 0.45) !important;
        }

        /* ── Bottom Action Bar ── */
        .prpBottomBar {
          display: flex;
          justify-content: center;
          align-items: center;
          flex-wrap: wrap;
          gap: 14px;
          margin-top: 24px;
          margin-bottom: 48px;
        }

        .prpExpandBtn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 13px 28px;
          font-size: 14.5px;
          font-weight: 700;
          border-radius: 8px;
          background: #FFFFFF;
          color: var(--teal-dark, #15366C);
          border: 1.5px solid #C4DFF2;
          cursor: pointer;
          transition: all 0.25s ease;
          box-shadow: 0 2px 8px rgba(21, 54, 108, 0.05);
        }

        .prpExpandBtn:hover {
          background: #F4F9FD;
          border-color: var(--teal-light, #1a7caf);
          transform: translateY(-1px);
        }

        .prpModalBtn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 13px 28px;
          font-size: 14.5px;
          font-weight: 700;
          border-radius: 8px;
          background: #FFFFFF;
          color: var(--teal-light, #1a7caf);
          border: 1.5px solid var(--teal-light, #1a7caf);
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .prpModalBtn:hover {
          background: #EBF5FC;
        }

        /* ── Trust Strip ── */
        .prpTrustStrip {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
          background: #FFFFFF;
          border-radius: 16px;
          padding: 24px 30px;
          border: 1px solid #DCEBF6;
          box-shadow: 0 4px 16px rgba(21, 54, 108, 0.04);
        }

        .prpTrustItem {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .prpTrustIconWrap {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: #F0F7FC;
          border: 1px solid #DCEAF5;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .prpTrustText strong {
          display: block;
          font-size: 14px;
          color: var(--navy, #15366C);
          margin-bottom: 2px;
        }

        .prpTrustText span {
          display: block;
          font-size: 12.5px;
          color: #557599;
          line-height: 1.4;
        }

        @media (max-width: 768px) {
          .prpLongevitySection {
            padding: 60px 16px 80px;
          }

          .prpCardsGrid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .prpCard {
            padding: 22px 18px 18px;
          }

          .prpCardDesc {
            min-height: auto;
          }

          .prpTagsList {
            min-height: auto;
          }

          .prpFilterBar {
            gap: 8px;
          }

          .prpFilterBtn {
            font-size: 13px;
            padding: 8px 16px;
          }

          .prpBottomBar {
            flex-direction: column;
            align-items: stretch;
          }

          .prpExpandBtn, .prpModalBtn {
            text-align: center;
            width: 100%;
          }

          .prpTrustStrip {
            grid-template-columns: 1fr;
            padding: 20px 18px;
          }
        }
      `}</style>
    </section>
  );
}
