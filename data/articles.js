/* Articles of /ratgeber. The answers are read from the approved texts (serviceTexts.js, homeFaq.js)
   and never retyped, so an article cannot contradict a service page. Only headings and intros are
   written here, without medical claims. New medical text needs a doctor's approval first.
   Order: the first article is the large one. Add date: 'YYYY-MM-DD' when an article goes online;
   without it no date is shown.
   Import this file in server components only. */
import { SERVICE_TEXTS } from './serviceTexts';
import { HOME_FAQ } from './homeFaq';

const found = (text, where) => {
  if (!text) throw new Error(`Approved text not found: ${where}`);
  return text;
};
const text = (slug, heading) =>
  found(SERVICE_TEXTS[slug].sections.find((s) => s.heading === heading)?.text, `${slug} / ${heading}`);
const answer = (slug, q) =>
  found(SERVICE_TEXTS[slug].faqs.find((f) => f.q === q)?.a, `${slug} / ${q}`);
const homeAnswer = (q) => found(HOME_FAQ.find((f) => f.q === q)?.a, q);

export const TOPICS = {
  beschwerden: 'Beschwerden',
  untersuchungen: 'Untersuchungen',
  organisation: 'Vorsorge & Organisation',
};

export const ARTICLES = [
  {
    slug: 'praxis-aerztefon-oder-144',
    serviceSlug: 'akutsprechstunde',
    topic: 'beschwerden',
    title: 'Plötzlich krank: Praxis, AERZTEFON oder 144?',
    metaTitle: 'Praxis, AERZTEFON oder 144?',
    metaDesc: 'Plötzlich krank in Zürich? Wann Sie einen Akuttermin buchen, wann das AERZTEFON hilft und wann Sie sofort 144 wählen. Ratgeber der Praxis im Seefeld.',
    intro: 'Wohin Sie sich wenden, wenn es schnell gehen muss: am Tag, am Abend und im Notfall.',
    sections: [
      { heading: 'Wann ist die Akutsprechstunde richtig?', text: text('akutsprechstunde', 'Was ist das?') },
      { heading: 'Wann muss ich sofort 144 wählen?', text: text('akutsprechstunde', 'Dringende Fälle'), urgent: true },
      { heading: 'Bekomme ich noch am selben Tag einen Termin?', text: answer('akutsprechstunde', 'Bekomme ich noch am selben Tag einen Termin?') },
      { heading: 'Was passiert beim Akuttermin?', text: text('akutsprechstunde', 'Ablauf') },
      { heading: 'Was mache ich mit einer frischen Wunde?', text: answer('therapien', 'Versorgen Sie auch frische Wunden?') },
      { heading: 'Bekomme ich ein Arztzeugnis?', text: answer('akutsprechstunde', 'Erhalte ich ein Arztzeugnis für meinen Arbeitgeber?') },
    ],
  },
  {
    slug: 'nuechtern-zur-blutentnahme',
    serviceSlug: 'labor',
    topic: 'untersuchungen',
    title: 'Nüchtern zur Blutentnahme: Wann ist das nötig?',
    metaTitle: 'Nüchtern zur Blutentnahme?',
    metaDesc: 'Für welche Blutwerte Sie nüchtern sein sollten, ob Wasser erlaubt ist und wann die Resultate da sind. Ratgeber der Hausarztpraxis in Zürich-Seefeld.',
    intro: 'So bereiten Sie sich auf die Blutentnahme, das EKG und den Check-up vor.',
    sections: [
      { heading: 'Für welche Werte muss ich nüchtern sein?', text: text('labor', 'Vorbereitung') },
      { heading: 'Muss ich auch für ein EKG nüchtern sein?', text: answer('herzuntersuchung', 'Muss ich für das EKG nüchtern sein?') },
      { heading: 'Was zeigt eine Blut- oder Urinuntersuchung?', text: text('labor', 'Was ist das?') },
      { heading: 'Wie läuft die Blutentnahme ab?', text: text('labor', 'Ablauf') },
      { heading: 'Was bringe ich zum Check-up mit?', text: answer('vorsorge-checkup', 'Was soll ich mitbringen?') },
      { heading: 'Wer bezahlt die Laboruntersuchung?', text: text('labor', 'Kosten') },
    ],
  },
  {
    slug: 'verstopftes-ohr',
    serviceSlug: 'ohrenspuelung',
    topic: 'beschwerden',
    title: 'Verstopftes Ohr: Warum Wattestäbchen nicht helfen',
    metaTitle: 'Verstopftes Ohr: Was tun?',
    metaDesc: 'Dumpfes Hören und Druck im Ohr? Woran Sie Ohrenschmalz erkennen, warum Wattestäbchen schaden und wie eine Ohrenspülung in Zürich-Seefeld abläuft.',
    intro: 'Woran Sie einen Pfropf aus Ohrenschmalz erkennen und wie wir ihn entfernen.',
    sections: [
      { heading: 'Woran merke ich, dass Ohrenschmalz die Ursache ist?', text: text('ohrenspuelung', 'Was ist das?') },
      { heading: 'Warum sollte man keine Wattestäbchen verwenden?', text: answer('ohrenspuelung', 'Warum sollte man keine Wattestäbchen verwenden?') },
      { heading: 'Wie läuft eine Ohrenspülung ab?', text: text('ohrenspuelung', 'Ablauf') },
      { heading: 'Wann darf das Ohr nicht gespült werden?', text: text('ohrenspuelung', 'Wann nicht?') },
      { heading: 'Bezahlt die Krankenkasse die Ohrenspülung?', text: text('ohrenspuelung', 'Kosten') },
    ],
  },
  {
    slug: 'ekg-was-es-zeigt',
    serviceSlug: 'herzuntersuchung',
    topic: 'untersuchungen',
    title: 'EKG: Was es zeigt und wie es abläuft',
    metaTitle: 'EKG: Was zeigt es?',
    metaDesc: 'Wann ein EKG sinnvoll ist, was es über Ihr Herz zeigt, ob es schmerzt und was danach passiert. Ratgeber der Hausarztpraxis in Zürich-Seefeld.',
    intro: 'Vom Aufkleben der Elektroden bis zur Besprechung: Das erwartet Sie bei einem EKG.',
    sections: [
      { heading: 'Was zeigt ein EKG und wann ist es sinnvoll?', text: text('herzuntersuchung', 'Was ist das?') },
      { heading: 'Was tue ich bei starken Brustschmerzen?', text: answer('herzuntersuchung', 'Was tue ich bei starken Brustschmerzen?'), urgent: true },
      { heading: 'Wie läuft ein EKG ab?', text: text('herzuntersuchung', 'Ablauf') },
      { heading: 'Ist ein EKG schmerzhaft?', text: answer('herzuntersuchung', 'Ist ein EKG schmerzhaft?') },
      { heading: 'Was passiert nach dem EKG?', text: text('herzuntersuchung', 'Danach') },
      { heading: 'Wer bezahlt das EKG?', text: text('herzuntersuchung', 'Kosten') },
    ],
  },
  {
    slug: 'lungenfunktionstest-vorbereitung',
    serviceSlug: 'lungenuntersuchungen',
    topic: 'untersuchungen',
    title: 'Lungenfunktionstest: So bereiten Sie sich vor',
    metaTitle: 'Lungenfunktionstest',
    metaDesc: 'Husten oder Atemnot? Wann eine Spirometrie sinnvoll ist, wie Sie sich vorbereiten und wie der Test in der Hausarztpraxis in Zürich-Seefeld abläuft.',
    intro: 'Was die Spirometrie misst und worauf Sie vor dem Test achten.',
    sections: [
      { heading: 'Wann ist ein Lungenfunktionstest sinnvoll?', text: text('lungenuntersuchungen', 'Was ist das?') },
      { heading: 'Wie bereite ich mich vor?', text: text('lungenuntersuchungen', 'Vorbereitung') },
      { heading: 'Soll ich meine Inhalationsmedikamente vorher nehmen?', text: answer('lungenuntersuchungen', 'Soll ich meine Inhalationsmedikamente vorher nehmen?') },
      { heading: 'Wie läuft der Test ab?', text: text('lungenuntersuchungen', 'Ablauf') },
      { heading: 'Ist der Test anstrengend?', text: answer('lungenuntersuchungen', 'Ist der Lungenfunktionstest anstrengend?') },
      { heading: 'Wer bezahlt die Spirometrie?', text: text('lungenuntersuchungen', 'Kosten') },
    ],
  },
  {
    slug: 'impfausweis-kontrollieren',
    serviceSlug: 'impfungen-reisemedizin',
    topic: 'organisation',
    title: 'Impfausweis kontrollieren: Ist Ihr Impfschutz noch aktuell?',
    metaTitle: 'Impfausweis kontrollieren',
    metaDesc: 'Welche Impfungen aufgefrischt werden, wann die Grippeimpfung sinnvoll ist und was Sie ohne Impfausweis tun. Ratgeber der Praxis in Zürich-Seefeld.',
    intro: 'Auffrischung, Grippeimpfung, verlorener Ausweis: die häufigsten Fragen zur Impfberatung.',
    sections: [
      { heading: 'Warum den Impfausweis kontrollieren lassen?', text: text('impfungen-reisemedizin', 'Was ist das?') },
      { heading: 'Welche Impfungen werden aufgefrischt?', text: text('impfungen-reisemedizin', 'Unser Angebot') },
      { heading: 'Was mache ich, wenn ich den Impfausweis nicht finde?', text: answer('impfungen-reisemedizin', 'Ich finde meinen Impfausweis nicht. Kann ich trotzdem kommen?') },
      { heading: 'Wie läuft die Impfberatung ab?', text: text('impfungen-reisemedizin', 'Ablauf') },
      { heading: 'Wer bezahlt die Impfung?', text: text('impfungen-reisemedizin', 'Kosten') },
    ],
  },
  {
    slug: 'hausarztmodell-ueberweisung',
    serviceSlug: 'ueberweisung-koordination',
    topic: 'organisation',
    title: 'Hausarztmodell: Wann brauche ich eine Überweisung?',
    metaTitle: 'Hausarztmodell & Überweisung',
    metaDesc: 'Hausarzt-, HMO- oder Telmed-Modell: wann Sie eine Überweisung brauchen und wie wir Sie in Zürich-Seefeld bei Fachärzten und Radiologie anmelden.',
    intro: 'Der Weg von der Hausarztpraxis zur Fachärztin, zum Facharzt oder in die Radiologie.',
    sections: [
      { heading: 'Wann brauche ich eine Überweisung?', text: text('ueberweisung-koordination', 'Hausarztmodell') },
      { heading: 'Welche Krankenkassen und Modelle akzeptieren Sie?', text: homeAnswer('Welche Krankenkassen und Versicherungsmodelle akzeptieren Sie?') },
      { heading: 'Wie läuft eine Überweisung ab?', text: text('ueberweisung-koordination', 'Ablauf') },
      { heading: 'Muss ich mich selbst um den Termin in der Radiologie kümmern?', text: answer('roentgenuntersuchung', 'Muss ich mich selbst um den Termin in der Radiologie kümmern?') },
      { heading: 'Wer bespricht das Röntgenresultat mit mir?', text: answer('roentgenuntersuchung', 'Wer bespricht das Resultat mit mir?') },
      { heading: 'Was kostet die Koordination?', text: text('ueberweisung-koordination', 'Kosten') },
    ],
  },
];

export const getArticle = (slug) => ARTICLES.find((a) => a.slug === slug);
export const articlesFor = (serviceSlug) => ARTICLES.filter((a) => a.serviceSlug === serviceSlug);
