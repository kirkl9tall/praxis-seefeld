import Link from 'next/link';
import { SITE } from '@/data/siteData';
import { pageMeta } from '@/data/pageMeta';
import LegalPage from '@/components/LegalPage';
import { CookieSettingsButton } from '@/components/CookieConsent';

export const metadata = pageMeta({
  title: 'Cookie-Richtlinie',
  description: 'Cookie-Richtlinie der Hausarztpraxis in Zürich-Seefeld: welche Cookies wir verwenden, wozu sie dienen und wie Sie Ihre Wahl jederzeit ändern können.',
  path: '/cookies',
});

export default function Page() {
  return (
    <LegalPage title="Cookie-Richtlinie" intro="Informationen zur Verwendung von Cookies" path="/cookies">
        <h2>1. Was sind Cookies?</h2>
        <p>Cookies sind kleine Textdateien, die beim Besuch einer Website auf Ihrem Computer oder Mobilgerät gespeichert werden. Sie ermöglichen es der Website, sich an Ihre Aktionen und Einstellungen über einen bestimmten Zeitraum hinweg zu erinnern, sodass Sie diese nicht bei jedem erneuten Besuch neu eingeben müssen.</p>

        <h2>2. Welche Cookies verwenden wir?</h2>

        <h3>2.1 Technisch notwendige Speicherung</h3>
        <p>Unsere Website selbst setzt keine technisch notwendigen Cookies. Wir speichern nur Ihre Wahl im Cookie-Hinweis. Dieser Eintrag liegt im lokalen Speicher Ihres Browsers und wird nicht an uns übermittelt.</p>
        <div className="tableWrapper" tabIndex={0} role="region" aria-label="Tabelle: Technisch notwendige Speicherung">
          <table className="cookieTable">
            <thead>
              <tr><th>Eintrag</th><th>Zweck</th><th>Dauer</th></tr>
            </thead>
            <tbody>
              <tr><td>cookie-consent</td><td>Speichert, ob Sie Google Analytics akzeptiert oder abgelehnt haben</td><td>Bis Sie die Browserdaten löschen</td></tr>
            </tbody>
          </table>
        </div>

        <h3>2.2 Google Analytics (nur mit Ihrer Einwilligung)</h3>
        <p>Google Analytics wird erst geladen, wenn Sie im Cookie-Hinweis auf «Akzeptieren» klicken. Vorher und nach «Ablehnen» wird keine Verbindung zu Google Analytics aufgebaut und kein Analytics-Cookie gesetzt. Funktionen für Werbung sind ausgeschaltet.</p>
        <div className="tableWrapper" tabIndex={0} role="region" aria-label="Tabelle: Google Analytics">
          <table className="cookieTable">
            <thead>
              <tr><th>Cookie</th><th>Anbieter</th><th>Zweck</th><th>Dauer</th></tr>
            </thead>
            <tbody>
              <tr><td>_ga</td><td>Google LLC</td><td>Unterscheidet Besucherinnen und Besucher für die Statistik</td><td>Bis zu 2 Jahre</td></tr>
              <tr><td>_ga_8BT3HKD7BY</td><td>Google LLC</td><td>Speichert den Stand des Besuchs für die Statistik</td><td>Bis zu 2 Jahre</td></tr>
            </tbody>
          </table>
        </div>

        <h3>2.3 Google Maps (nur nach Ihrem Klick)</h3>
        <p>Auf der Startseite können Sie im Bereich «Kontakt» eine Karte von Google Maps laden. Sie wird erst geladen, wenn Sie auf «Karte laden» klicken. Vorher wird keine Verbindung zu Google Maps aufgebaut. Nach dem Klick werden Daten an Google LLC übertragen, und Google kann Cookies setzen. Ihr Klick wird nicht gespeichert: Beim nächsten Aufruf der Seite ist die Karte wieder ausgeschaltet.</p>

        <h3>2.4 Online-Terminbuchung</h3>
        <p>Die Online-Terminbuchung über arzt-direkt ist nur verlinkt. Erst wenn Sie den Link öffnen, gelangen Sie auf die Website dieses Anbieters. Dort gelten dessen Bestimmungen zu Cookies und Datenschutz.</p>

        <h3>2.5 Schriftarten</h3>
        <p>Die Schriftarten werden von unserer eigenen Website geladen. Dafür wird keine Verbindung zu Google aufgebaut.</p>

        <h2>3. Wie können Sie Cookies verwalten?</h2>
        <p>Sie können Ihren Browser so einstellen, dass Cookies blockiert oder gelöscht werden. Die meisten Browser akzeptieren Cookies automatisch, bieten aber die Möglichkeit, diese Einstellung zu ändern.</p>
        <ul>
          <li><strong>Chrome:</strong> Einstellungen → Datenschutz und Sicherheit → Cookies</li>
          <li><strong>Firefox:</strong> Einstellungen → Datenschutz & Sicherheit → Cookies</li>
          <li><strong>Safari:</strong> Einstellungen → Datenschutz → Cookies</li>
          <li><strong>Edge:</strong> Einstellungen → Datenschutz → Cookies</li>
        </ul>
        <p>Bitte beachten Sie, dass bei Deaktivierung von Cookies die Funktionalität unserer Website eingeschränkt sein kann.</p>

        <h2>4. Einwilligung</h2>
        <p>Beim ersten Besuch fragen wir Sie, ob wir Google Analytics verwenden dürfen. Die Schaltflächen «Akzeptieren» und «Ablehnen» sind gleichwertig. Ihre Wahl können Sie jederzeit ändern: <CookieSettingsButton className="cookieSettingsLink" />. Wenn Sie nachträglich ablehnen, wird Google Analytics nicht mehr geladen, und die Analytics-Cookies werden gelöscht.</p>

        <h2>5. Weitere Informationen</h2>
        <p>Weitere Informationen zum Datenschutz finden Sie in unserer <Link href="/datenschutz">Datenschutzerklärung</Link>.</p>
        <p>Bei Fragen zur Verwendung von Cookies kontaktieren Sie uns unter:<br />
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>

        <p className="legalDate">Stand: Dezember 2026</p>
    </LegalPage>
  );
}
