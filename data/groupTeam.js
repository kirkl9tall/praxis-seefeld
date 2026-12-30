/* Doctors of the Praxen Jerumed who do NOT consult at this address. Shown with their own locations,
   so nobody books here for a doctor who is elsewhere. Not part of TEAM: no profile page and no
   JSON-LD "employee" here. Locations and profiles: https://praxen-jerumed.ch/de/team (30 December 2026).
   A doctor who starts here moves to TEAM (data/team.js). */
const PROFILE = 'https://praxen-jerumed.ch/de/team';

export const GROUP_TEAM = [
  {
    name: 'Dr. med. (RO) Saskia Rodriguez',
    role: 'Praktische Ärztin',
    languages: 'Deutsch, Spanisch, Englisch, Französisch, Rumänisch',
    places: 'Zürich-Altstetten, Dübendorf, Wald ZH',
    photo: '/images/team/saskia-rodriguez.webp',
    url: `${PROFILE}/dr-saskia-rodriguez`,
  },
  {
    name: 'PD Dr. med. Mohammad Kassar',
    role: 'Facharzt für Kardiologie, Privatdozent',
    languages: 'Deutsch, Arabisch, Englisch',
    places: 'Zürich-Altstetten, Winterthur',
    photo: '/images/team/mohammad-kassar.webp',
    url: `${PROFILE}/dr-kassar`,
  },
  {
    name: 'Dr. med. Jamil Alsaaydeh',
    role: 'Facharzt für Urologie',
    languages: 'Deutsch, Englisch, Russisch, Arabisch',
    places: 'Zürich-Altstetten, Winterthur',
    photo: '/images/team/jamil-alsaaydeh.webp',
    url: `${PROFILE}/dr-jamil-alsaaydeh`,
  },
  /* Two colleagues in Wald. Full name, title and languages are not confirmed yet, so only the name is
     shown, with initials instead of a photo. Add the rest as soon as the practice confirms it. */
  { name: 'Mariem', initials: 'M', places: 'Wald ZH', url: 'https://praxis-felsenau.ch/aerzte/dr-mariem' },
  { name: 'Fedi Farah', initials: 'FF', places: 'Wald ZH', url: 'https://praxis-felsenau.ch/aerzte/dr-fedi-farah' },
];
