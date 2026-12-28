/* Questions of the homepage: the one source for the visible list and the FAQPage JSON-LD.
   The wording is approved by the practice, so do not rephrase it here. */
import { ALTSTETTEN_ON_WEDNESDAY, LONG_TERM_ECG_AND_LAB_TIME } from './switches';

export const HOME_FAQ = [
  {
    "q": "Nehmen Sie neue Patientinnen und Patienten auf?",
    "a": "Ja. Wir nehmen neue Patientinnen und Patienten jeden Alters aus Seefeld, Riesbach und ganz Zürich auf. Einen Termin buchen Sie online oder unter 044 422 24 13."
  },
  {
    "q": "Brauche ich für jeden Besuch einen Termin?",
    "a": "Ja, wir arbeiten nur mit Termin – so bleiben die Wartezeiten kurz. Die Praxis ist Montag, Dienstag, Donnerstag und Freitag geöffnet. Online können Sie rund um die Uhr buchen."
  },
  {
    "q": "Die Praxis ist am Mittwoch geschlossen. Wohin kann ich mich wenden?",
    "a": (ALTSTETTEN_ON_WEDNESDAY ? "Am Mittwoch erreichen Sie unsere Hausarztpraxis Zürich-Altstetten unter 044 244 09 99. " : "") + "Ausserhalb der Öffnungszeiten hilft das AERZTEFON des Kantons Zürich unter 0800 33 66 55 (gratis, rund um die Uhr). Bei Lebensgefahr wählen Sie 144."
  },
  {
    "q": "Ich bin plötzlich krank. Bekomme ich kurzfristig einen Termin?",
    "a": "Rufen Sie uns an oder buchen Sie online einen Akuttermin: Bei akuten Beschwerden bemühen wir uns um einen Termin am selben Tag."
  },
  {
    "q": "Welche Krankenkassen und Versicherungsmodelle akzeptieren Sie?",
    "a": "Wir rechnen mit allen Schweizer Krankenkassen über die Grundversicherung ab. Haben Sie ein Hausarzt-, HMO- oder Telmed-Modell, prüfen Sie bitte vor dem ersten Termin, ob unsere Praxis auf der Liste Ihrer Krankenkasse steht."
  },
  {
    "q": "Was kostet eine Konsultation?",
    "a": "Hausärztliche Leistungen werden nach dem Tarif TARDOC über die Grundversicherung abgerechnet; Sie bezahlen Franchise und Selbstbehalt. Einige Leistungen zahlt die Grundversicherung nicht, zum Beispiel bestimmte Check-ups, verkehrsmedizinische Untersuchungen oder Longevity-Behandlungen. Wir informieren Sie vorher über die Kosten."
  },
  {
    "q": "Was muss ich zum ersten Termin mitbringen?",
    "a": "Ihre Versichertenkarte, eine Liste Ihrer Medikamente, Ihren Impfausweis und – falls vorhanden – Berichte oder Laborresultate früherer Ärztinnen und Ärzte."
  },
  {
    "q": "Welche Untersuchungen machen Sie direkt in der Praxis?",
    "a": LONG_TERM_ECG_AND_LAB_TIME
      ? "Im Praxislabor untersuchen wir Blut und Urin; viele Resultate wie CRP, Blutbild oder Blutzucker liegen nach etwa 10 bis 15 Minuten vor. Zudem machen wir Ruhe- und Langzeit-EKG sowie Lungenfunktionstests (Spirometrie). Für Röntgenbilder melden wir Sie direkt bei einem Radiologie-Institut an."
      : "Im Praxislabor untersuchen wir Blut und Urin; viele Resultate liegen noch während der Konsultation vor. Zudem machen wir EKG und Lungenfunktionstests (Spirometrie). Für Röntgenbilder melden wir Sie direkt bei einem Radiologie-Institut an."
  },
  {
    "q": "Welche Sprachen sprechen Sie?",
    "a": "Deutsch, Englisch, Arabisch und Griechisch – je nach Ärztin oder Arzt."
  },
  {
    "q": "Wie komme ich zur Praxis?",
    "a": "Mit dem Tram 2 oder 4 bis Fröhlichstrasse oder Höschgasse – von dort sind es wenige Gehminuten. Die Bahnhöfe Stadelhofen und Tiefenbrunnen sind in der Nähe."
  }
];
