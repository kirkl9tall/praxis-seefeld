import { SITE } from '@/data/siteData';
import { pageMeta } from '@/data/pageMeta';
import LegalPage from '@/components/LegalPage';

export const metadata = pageMeta({
  title: 'Impressum',
  description: 'Impressum der Hausarztpraxis in Zürich-Seefeld: Adresse, Kontakt, vertretungsberechtigte Person, Berufsbezeichnung, Aufsichtsbehörde und Rechtliches.',
  path: '/impressum',
});

export default function Page() {
  return (
    <LegalPage title="Impressum" intro="Angaben gemäss Art. 3 Abs. 1 Bst. s UWG" path="/impressum">
        <h2>Betreiberin der Website</h2>
        <p>
          <strong>{SITE.name}</strong><br />
          {SITE.addressStreet}<br />
          {SITE.addressCity}<br />
          Telefon: <a href={`tel:${SITE.phoneTel}`}>{SITE.phone}</a><br />
          E-Mail: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </p>

        <h2>Vertretungsberechtigte Person</h2>
        <p>Dipl. Arzt Awad Abuawad, Praktischer Arzt</p>

        <h2>Berufsbezeichnung</h2>
        <p>Praktischer Arzt (eidgenössischer Weiterbildungstitel, Schweiz, 2018). Die Berufsausübung unterliegt dem Medizinalberufegesetz (MedBG) und wird durch die kantonale Gesundheitsdirektion des Kantons Zürich beaufsichtigt.</p>

        <h2>ZSR-Nummer</h2>
        <p>Zahlstellenregister-Nummer (ZSR): Auf Anfrage</p>

        <h2>Haftungsausschluss</h2>
        <p>Die Inhalte dieser Website werden mit grösster Sorgfalt erstellt. Die Betreiberin übernimmt jedoch keine Gewähr für die Richtigkeit, Vollständigkeit und Aktualität der bereitgestellten Inhalte. Die Nutzung der Inhalte erfolgt auf eigene Gefahr.</p>
        <p>Die Informationen auf dieser Website ersetzen in keinem Fall eine professionelle medizinische Beratung, Untersuchung oder Behandlung durch einen Arzt. Bitte suchen Sie bei gesundheitlichen Beschwerden immer einen Arzt auf.</p>

        <h2>Urheberrecht</h2>
        <p>Die durch die Betreiberin erstellten Inhalte und Werke auf dieser Website unterliegen dem schweizerischen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung ausserhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung der Betreiberin.</p>

        <h2>Website-Gestaltung</h2>
        <p>Konzept, Design und technische Umsetzung:<br />
        <strong>Jerumed Nexus GmbH</strong><br />
        <a href="https://jerumed.com" target="_blank" rel="noopener noreferrer">jerumed.com</a></p>
    </LegalPage>
  );
}
