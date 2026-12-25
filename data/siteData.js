/* ══════════════════════════════════════════════
   Praxis Seefeld – Site Data
   ══════════════════════════════════════════════ */

export const SITE = {
  name: "Hausarztpraxis am Seefeld",
  shortName: "Praxis Seefeld",
  bookingUrl: "https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking",
  phone: "044 422 24 13",
  phoneTel: "0444222413",
  email: "praxis-seefeld@hin.ch",
  address: "Seefeldstrasse 187, CH-8008 Zürich",
  addressStreet: "Seefeldstrasse 187",
  addressCity: "CH-8008 Zürich",
  hours: "Mo, Di, Do, Fr: 08:30–13:00 & 14:00–18:00 | Mi, Sa & So: Geschlossen",
  facebook: "https://www.facebook.com/profile.php?id=61561645107988",
  instagram: "https://www.instagram.com/praxenjerumed/",
  googleBusiness: "https://g.page/r/CQECkiQ2P_tsEBM/review",
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2702.03!2d8.5529!3d47.3570!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x479aa0a250f61f0f%3A0x3c!2sSeefeldstrasse+187%2C+8008+Z%C3%BCrich!5e0!3m2!1sde!2sch!4v1",
  mapsLink: "https://maps.google.com/?q=Seefeldstrasse+187+8008+Zürich",
  logoUrl: "/images/logo.png",
  praxisPhotos: [
    { src: "/images/praxis/empfang.jpeg", alt: "Empfang der Praxis" },
    { src: "/images/praxis/wartezimmer.jpeg", alt: "Wartezimmer" },
    { src: "/images/praxis/behandlung1.jpeg", alt: "Behandlungsraum-1" },
    { src: "/images/praxis/behandlung2.jpeg", alt: "Behandlungsraum-2" },
    { src: "/images/praxis/labor.jpeg", alt: "Praxislabor" },
  ],
};

export const SERVICES = [
  {
    slug: "herzuntersuchung",
    title: "Herzuntersuchung",
    img: "/images/services/Herzuntersuchung.jpg",
    short: "Umfassende kardiologische Diagnostik mit EKG.",
    full: "Umfassende kardiologische Diagnostik mit modernsten EKG-Geräten für Ihre Herzgesundheit. Wir führen Ruhe-EKGs und Langzeit-EKGs durch, um Herzrhythmusstörungen und andere kardiale Auffälligkeiten frühzeitig zu erkennen. Bei Bedarf überweisen wir Sie an spezialisierte Kardiologen in der Region.",
  },
  {
    slug: "lungenuntersuchungen",
    title: "Lungenuntersuchungen",
    img: "/images/services/Lungenuntersuchungen.jpg",
    short: "Spirometrie und Lungenfunktionstests.",
    full: "Spirometrie und Lungenfunktionstests für eine präzise Diagnose Ihrer Atemwege. Ob Asthma, COPD oder andere Lungenerkrankungen – wir klären Ihre Beschwerden sorgfältig ab. Unsere modernen Spirometriesysteme ermöglichen schnelle und zuverlässige Messungen direkt in unserer Praxis.",
  },
  {
    slug: "roentgenuntersuchung",
    title: "Röntgenuntersuchung",
    img: "/images/services/Röntgenuntersuchung.jpg",
    short: "Hausärztliche Abklärung & Zuweisung zur Radiologie.",
    full: "Hausärztliche Erstabklärung bei Verdacht auf Frakturen, Gelenk- oder Lungenerkrankungen sowie koordinierte Zuweisung zur Bildgebung bei spezialisierten regionalen Radiologiepartnern.",
  },
  {
    slug: "ohrenspuelung",
    title: "Ohrenspülung",
    img: "/images/services/Ohrenspülung.jpg",
    short: "Professionelle Ohrenreinigung und -spülung.",
    full: "Professionelle Ohrenreinigung und -spülung für besseres Hören und Wohlbefinden. Verstopfte Gehörgänge durch Cerumen (Ohrenschmalz) können zu Hörminderung und Beschwerden führen. Wir entfernen Cerumen schonend und effektiv, sodass Sie sofort wieder besser hören können.",
  },
  {
    slug: "fahreignungsabklaerung",
    title: "Fahreignungsabklärung",
    img: "/images/services/Fahreignungsabklärung.jpg",
    short: "Medizinische Abklärung der Fahreignung Stufe I bis III.",
    full: "Medizinische Abklärung der Fahreignung Stufe I bis III – schnell und unkompliziert. Ab einem bestimmten Alter oder bei bestimmten Erkrankungen ist eine ärztliche Bestätigung der Fahreignung notwendig. Wir führen die Untersuchung gemäss den Richtlinien des Strassenverkehrsamtes durch und stellen Ihnen das entsprechende Attest aus.",
  },
  {
    slug: "eisenmangel",
    title: "Eisenmangel",
    img: "/images/services/Eisenmangel.jpg",
    short: "Behandlung bei Eisenmangel mittels Infusion.",
    full: "Behandlung von Erschöpfung und Müdigkeit bei Eisenmangel mittels Eiseninfusion. Eisenmangel ist eine der häufigsten Ursachen für chronische Müdigkeit und Leistungsminderung. In unserer Praxis bieten wir Ihnen eine schnelle und effektive Behandlung durch intravenöse Eiseninfusionen an.",
  },
  {
    slug: "labor",
    title: "Labor",
    img: "/images/services/Labor.jpg",
    short: "Modernste Laborgeräte für schnelle Analysen.",
    full: "Modernste Laborgeräte für schnelle Ergebnisse und umfassende Analysen. Unser Praxislabor deckt ein breites Spektrum an Laboruntersuchungen ab: von Blutbild und Entzündungswerten bis zu Stoffwechsel- und Schilddrüsenparametern. Viele Ergebnisse liegen innerhalb weniger Minuten vor.",
  },
  {
    slug: "therapien",
    title: "Therapien",
    img: "/images/services/Leistungen und Therapien.jpg",
    short: "Infusionstherapien, Impfungen und individuelle Behandlungen.",
    full: "Unser therapeutisches Angebot umfasst Infusionstherapien (Eisen, Vitamine), Impfberatungen, Reisemedizin, Wundversorgung und kleinchirurgische Eingriffe. Wir erstellen für Sie einen individuellen Therapieplan, der auf Ihre Bedürfnisse abgestimmt ist.",
  },
  {
    slug: "vorsorge-checkup",
    title: "Vorsorge & Check-up",
    img: "/images/services/Weitere Untersuchungen.jpg",
    short: "Gesundheitschecks und Vorsorgeuntersuchungen.",
    full: "Umfassende Vorsorgeuntersuchungen und Gesundheitschecks für Ihre langfristige Gesundheit. Wir bieten individuelle Check-ups, reisemedizinische Beratung, Ernährungsberatung und gezielte Früherkennung von Risikofaktoren.",
  },
];

export const TEAM = [
  {
    slug: "awad-abuawad",
    name: "Dipl. Arzt Awad Abuawad",
    role: "Facharzt für Allgemeinmedizin",
    roleDetail: "Allgemeinmedizin FMH Leitung Jerumed",
    initials: "AA",
    photo: "/images/team/Dr. Awad.webp",
    bio: "Dipl. Arzt Awad Abuawad ist Facharzt für Allgemeinmedizin und leitet die Hausarztpraxis am Seefeld seit ihrer Gründung im Jahr 2003. Mit über 20 Jahren Erfahrung in der Grundversorgung betreut er Patientinnen und Patienten aller Altersgruppen. Sein Schwerpunkt liegt auf der ganzheitlichen Betreuung, Prävention und der persönlichen Arzt-Patient-Beziehung.",
    languages: "Deutsch, Arabisch",
  },
  {
    slug: "chris-bachtsetzis",
    name: "Dr.med (CY) Christos Sergios Bachtsetzis",
    role: "Allgemein Medizin",
    roleDetail: "Spezialisierung in Longevity Medizin",
    initials: "CB",
    photo: "/images/team/Dr. Chris.jpg",
    bio: "Chris Bachtsetzis ist ein international tätiger Mediziner mit Schwerpunkt auf Allgemeinmedizin, Prävention und modernen Ansätzen der Gesundheitsoptimierung. Mit fundierter Berufserfahrung in der Schweiz sowie im internationalen Umfeld verbindet er evidenzbasierte Medizin mit innovativen Konzepten aus dem Bereich Biohacking. Sein Fokus liegt auf ganzheitlicher Gesundheitsförderung, Leistungssteigerung und der nachhaltigen Prävention chronischer Erkrankungen. Durch die Kombination klassischer medizinischer Expertise mit neuesten wissenschaftlichen Erkenntnissen (u.a. IV Infusionen, Mitochondrien Healthspiegel und Metabolische Check-ups usw.) unterstützt er Menschen dabei, ihre Gesundheit proaktiv und individuell zu optimieren.",
    languages: "Deutsch, Englisch, Griechisch",
  },
  {
    slug: "amin-zahran",
    name: "Dr.med. Amin Zahran",
    role: "Facharzt Allgemeinmedizin (Lehrarzt)",
    roleDetail: "Facharzt für Allgemeinmedizin",
    initials: "MZ",
    photo: "/images/team/Dr Amin Zahran.jpg",
    bio: "Dr.med. Amin Zahran ist Facharzt für Allgemeinmedizin und anerkannter Lehrarzt mit langjähriger Erfahrung in der ganzheitlichen hausärztlichen Betreuung. Sein Schwerpunkt liegt auf der präzisen Diagnostik, internistischen Grundversorgung und Vorsorgemedizin.",
    languages: "Deutsch, Arabisch",
  },
];

export const FOOTER_SERVICES = [
  { label: "Herzuntersuchung", slug: "herzuntersuchung", index: 0 },
  { label: "Lungenuntersuchungen", slug: "lungenuntersuchungen", index: 1 },
  { label: "Röntgenabklärung", slug: "roentgenuntersuchung", index: 2 },
  { label: "Ohrenspülung", slug: "ohrenspuelung", index: 3 },
  { label: "Verkehrsmedizin (Stufen 1–3)", slug: "verkehrsmedizin", index: 4 },
  { label: "Eisenmangel", slug: "eisenmangel", index: 5 },
  { label: "Labor", slug: "labor", index: 6 },
  { label: "Therapien", slug: "therapien", index: 7 },
  { label: "Vorsorge & Check-up", slug: "vorsorge-checkup", index: 8 },
];

export const FOOTER_PARTNERS = [
  { label: "Jerumed Shop", link: "https://jerumed.com" },
  { label: "Praxen Jerumed", link: "https://praxen-jerumed.ch/en" },
  { label: "Hausarztpraxis Altstetten", link: "https://praxis-altstetten.ch/" },
  { label: "Ästhetische Medizin", link: "https://www.med-esthec.ch" },
  { label: "Hausarztpraxis Duebendorf", link: "https://hausarztpraxis-duebendorf.ch/" },
  { label: "Hausarztpraxis Winterthur", link: "https://hausarztpraxis-winterthur.ch/" },
  { label: "Spitex Jerumed", link: "https://spitex-jerumed.ch" },
  { label: "Jerumed Nexus", link: "https://jerumed-nexus.ch" },
  { label: "Praxis Felsenau", link: "https://praxis-felsenau.ch/" },
  { label: "Labor Team", link: "https://www.laborteam.ch" },
];

export const NAV_LINKS = [
  { label: "Startseite", id: "hero" },
  { label: "Leistungen", id: "services" },
  { label: "Über uns", id: "about" },
  { label: "Team", id: "team" },
  { label: "FAQ", id: "faq" },
  { label: "Kontakt", id: "contact" },
];

export const FEATURES = [
  { label: "Diagnostik", sub: "Modernste Technik", emoji: "🩺", desc: "Röntgen, EKG und Spirometrie – alles vor Ort für schnelle und zuverlässige Diagnosen." },
  { label: "Internes Labor", sub: "Schnelle Ergebnisse", emoji: "🔬", desc: "Blut- und Urinanalysen direkt in der Praxis – viele Resultate in wenigen Minuten." },
  { label: "Hauseigene Apotheke", sub: "Direkt vor Ort", emoji: "💊", desc: "Medikamente bequem in unserer Praxis erhalten – auch per Telefon oder E-Mail bestellbar." },
  { label: "Prävention", sub: "Vorsorge & Beratung", emoji: "🛡️", desc: "Individuelle Gesundheitsberatung und Vorsorgeuntersuchungen für Ihr Wohlbefinden." },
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