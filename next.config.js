/** Old addresses and their new one. Each goes there in a single step. */
const MOVED = [
  ['/verkehrsmed', '/verkehrsmedizin'],
  ['/verkeh', '/verkehrsmedizin'],
  ['/seefeld/verkehrsmedizin', '/verkehrsmedizin'],
  ['/leistungen/fahreignungsabklaerung', '/verkehrsmedizin'],
  ['/leistungen/verkehrsmedizin', '/verkehrsmedizin'],
  ['/leistungen/vorsorge-check-up', '/leistungen/vorsorge-checkup'],
  ['/service/behandlung-von-erschoepfung-muedigkeit-v-a-bei-eisenmangel-eiseninfusion', '/leistungen/eisenmangel'],
  ['/service/fahreignungsabklarung', '/verkehrsmedizin'],
  ['/service/fahreignungsabklaerung', '/verkehrsmedizin'],
  ['/service/verkehrsmedizin', '/verkehrsmedizin'],
  ['/service/:slug(akutsprechstunde|therapien|ohrenspuelung|eisenmangel|labor|herzuntersuchung|lungenuntersuchungen|roentgenuntersuchung|vorsorge-checkup|impfungen-reisemedizin)', '/leistungen/:slug'],
  ['/service/:slug*', '/leistungen'],
  ['/team/fiknete-demaili', '/team'],
  ['/doctor/dr-a-abuawad', '/team/awad-abuawad'],
  ['/doctor/:slug*', '/team'],
  ['/hausaerzte-zuerich-seefeld', '/'],
  ['/hauseigene-apotheke', '/leistungen'],
  ['/rontgenanlage', '/leistungen/roentgenuntersuchung'],
  ['/hausarztpraxis-seefeld-zuerich-kontakt', '/#contact'],
  ['/contact', '/#contact'],
];

/* Photos that got a new name */
const MOVED_IMAGES = [
  ['/images/banner.webp', '/images/arzt-mit-stethoskop.webp'],
  ['/images/banner.jpg', '/images/arzt-mit-stethoskop.webp'],
  ['/images/logo.png', '/images/logo.webp'],
  ['/images/medesthec-logo.jpg', '/images/medesthec-logo.webp'],
  ['/images/praxis/empfang.jpeg', '/images/praxis/empfang.webp'],
  ['/images/praxis/wartezimmer.jpeg', '/images/praxis/wartezimmer.webp'],
  ['/images/praxis/behandlung1.jpeg', '/images/praxis/behandlungsraum-mit-liege.webp'],
  ['/images/praxis/behandlung2.jpeg', '/images/praxis/behandlungsraum-mit-schraenken.webp'],
  ['/images/praxis/labor.jpeg', '/images/praxis/praxislabor.webp'],
  ['/images/team/Dr.%20Awad.webp', '/images/team/awad-abuawad.webp'],
  ['/images/team/Dr.%20Chris.jpg', '/images/team/christos-bachtsetzis.webp'],
  ['/images/team/Dr%20Amin%20Zahran.jpg', '/images/team/amin-zahran.webp'],
];

const WWW = 'https://www.praxis-seefeld.ch';
const BOOKING = 'https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking';
const NO_WWW = [{ type: 'host', value: 'praxis-seefeld.ch' }];
const RULES = [...MOVED, ...MOVED_IMAGES];

/* Basic protection, sent with every page */
const SECURITY_HEADERS = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  /* middleware.js removes the slash, so an old address with a slash also needs one step only */
  skipTrailingSlashRedirect: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: SECURITY_HEADERS }];
  },
  async redirects() {
    return [
      { source: '/news/online-terminverinbarung', destination: BOOKING, permanent: true },
      ...RULES.map(([source, to]) => ({ source, has: NO_WWW, destination: `${WWW}${to}`, permanent: true })),
      { source: '/:path*', has: NO_WWW, destination: `${WWW}/:path*`, permanent: true },
      ...RULES.map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
};

module.exports = nextConfig;
