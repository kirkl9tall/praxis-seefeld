/* Doctors: name, title, languages and text exactly as approved by the practice.
   "title" gets " | <name of the practice>" added on the page. Server components only. */
import { SHOW_ZAHRAN, ZAHRAN_TEACHING_DOCTOR } from './switches';

const ALL_DOCTORS = [
  {
    "slug": "awad-abuawad",
    "name": "Dipl. Arzt Awad Abuawad",
    "role": "Praktischer Arzt",
    "initials": "AA",
    "photo": "/images/team/awad-abuawad.webp",
    "languages": "Deutsch, Arabisch",
    "bio": "Awad Abuawad ist Praktischer Arzt mit eidgenössischem Weiterbildungstitel und leitet gemeinsam mit Dr. med. (RO) Saskia Rodriguez die Praxen Jerumed. Sein Staatsexamen hat er 2014 in Deutschland abgelegt; es ist seit 2016 in der Schweiz anerkannt. Er besitzt zudem den Fähigkeitsausweis Praxislabor (KHM). Als Hausarzt ist er erste Anlaufstelle bei akuten und chronischen Beschwerden, in der Vorsorge und bei der Koordination mit Fachärztinnen und Fachärzten. Sprachen: Deutsch, Arabisch.",
    "title": "Dipl. Arzt Awad Abuawad",
    "metaDesc": "Dipl. Arzt Awad Abuawad, Praktischer Arzt in Zürich-Seefeld: akute und chronische Beschwerden, Vorsorge. Deutsch und Arabisch, nur mit Termin buchbar.",
    "roleDetail": "Leitung Jerumed",
    "serviceSlugs": [
      "akutsprechstunde",
      "vorsorge-checkup",
      "labor"
    ]
  },
  {
    "slug": "chris-bachtsetzis",
    "name": "Dr. med. (CY) Christos Sergios Bachtsetzis",
    "role": "Arzt – Prävention & Longevity-Medizin",
    "initials": "CB",
    "photo": "/images/team/christos-bachtsetzis.webp",
    "languages": "Deutsch, Englisch, Griechisch",
    "bio": "Dr. med. (CY) Christos Sergios Bachtsetzis ist Arzt mit Schwerpunkt Prävention und Longevity-Medizin. Sein ärztliches Diplom hat er 2021 in Zypern erworben; es ist seit Dezember 2021 in der Schweiz anerkannt. Er begleitet Patientinnen und Patienten bei Vorsorge, Lebensstil und gesundem Älterwerden und betreut die Longevity-Sprechstunde. Sprachen: Deutsch, Englisch, Griechisch.",
    "title": "Dr. med. (CY) C. Bachtsetzis",
    "metaDesc": "Dr. med. (CY) Christos Sergios Bachtsetzis, Arzt für Prävention und Longevity-Medizin in Zürich-Seefeld. Deutsch, Englisch, Griechisch, nur mit Termin.",
    "serviceSlugs": [
      "vorsorge-checkup"
    ],
    "showLongevityLink": true
  },
  {
    "slug": "amin-zahran",
    "name": "Dr. med. Amin Zahran",
    "role": "Facharzt für Allgemeine Innere Medizin",
    "initials": "AZ",
    "photo": "/images/team/amin-zahran.webp",
    "languages": "Deutsch, Arabisch",
    "bio": "Dr. med. Amin Zahran ist Facharzt für Allgemeine Innere Medizin mit eidgenössischem Facharzttitel seit 2004 und besitzt den Fähigkeitsausweis Praxislabor (KHM)." +
      (ZAHRAN_TEACHING_DOCTOR ? " Als Lehrarzt bildet er angehende Hausärztinnen und Hausärzte aus." : "") +
      " In der Sprechstunde betreut er Erwachsene umfassend – von akuten Beschwerden über chronische Krankheiten bis zur Vorsorge. Sprachen: Deutsch, Arabisch.",
    "title": "Dr. med. Amin Zahran",
    "metaDesc": "Dr. med. Amin Zahran, Facharzt für Allgemeine Innere Medizin in Zürich-Seefeld: akute und chronische Krankheiten, Vorsorge. Sprechstunde nur mit Termin.",
    "serviceSlugs": [
      "akutsprechstunde",
      "vorsorge-checkup",
      "labor"
    ]
  }
];

export const TEAM = ALL_DOCTORS.filter((d) => SHOW_ZAHRAN || d.slug !== 'amin-zahran');

/* The same questions on every profile */
export const DOCTOR_FAQ = [
  {
    "q": "Wie buche ich einen Termin?",
    "a": "Online oder während der Öffnungszeiten unter 044 422 24 13. Wir arbeiten nur mit Termin."
  },
  {
    "q": "Bezahlt die Krankenkasse die Behandlung?",
    "a": "Ärztlich notwendige Behandlungen werden nach dem Tarif TARDOC über die Grundversicherung abgerechnet; Sie bezahlen Franchise und Selbstbehalt. Leistungen auf Wunsch sind selbst zu bezahlen, wir informieren Sie vorher."
  }
];
