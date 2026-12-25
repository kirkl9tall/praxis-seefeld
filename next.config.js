/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'praxis-seefeld.ch',
        pathname: '/wp-content/**',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/verkehrsmed',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/verkehrsmed/',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/verkeh',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/verkeh/',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/seefeld/verkehrsmedizin',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/seefeld/verkehrsmedizin/',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/leistungen/fahreignungsabklaerung',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/leistungen/fahreignungsabklaerung/',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/leistungen/verkehrsmedizin',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/leistungen/verkehrsmedizin/',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/verkehrsmedizin/',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'praxis-seefeld.ch',
          },
        ],
        destination: 'https://www.praxis-seefeld.ch/:path*',
        permanent: true,
      },
      {
        source: '/team/fiknete-demaili',
        destination: '/team',
        permanent: true,
      },
      {
        source: '/leistungen/vorsorge-check-up',
        destination: '/leistungen/vorsorge-checkup',
        permanent: true,
      },
      {
        source: '/service/behandlung-von-erschoepfung-muedigkeit-v-a-bei-eisenmangel-eiseninfusion',
        destination: '/leistungen/eisenmangel',
        permanent: true,
      },
      {
        source: '/service/fahreignungsabklarung',
        destination: '/leistungen/fahreignungsabklaerung',
        permanent: true,
      },
      {
        source: '/service/:slug',
        destination: '/leistungen/:slug',
        permanent: true,
      },
      {
        source: '/doctor/dr-a-abuawad',
        destination: '/team/awad-abuawad',
        permanent: true,
      },
      {
        source: '/doctor/:slug*',
        destination: '/team',
        permanent: true,
      },
      {
        source: '/hausaerzte-zuerich-seefeld',
        destination: '/',
        permanent: true,
      },
      {
        source: '/hauseigene-apotheke',
        destination: '/#services',
        permanent: true,
      },
      {
        source: '/rontgenanlage',
        destination: '/leistungen/roentgenuntersuchung',
        permanent: true,
      },
      {
        source: '/hausarztpraxis-seefeld-zuerich-kontakt',
        destination: '/#contact',
        permanent: true,
      },
      {
        source: '/contact',
        destination: '/#contact',
        permanent: true,
      },
      {
        source: '/news/online-terminverinbarung',
        destination: 'https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
