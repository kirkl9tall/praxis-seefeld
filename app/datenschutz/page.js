import Link from 'next/link';
import { SITE } from '@/data/siteData';
import { pageMeta } from '@/data/pageMeta';
import LegalPage from '@/components/LegalPage';
import { CookieSettingsButton } from '@/components/CookieConsent';

export const metadata = pageMeta({
  title: 'Datenschutzerklärung',
  description: 'Datenschutzerklärung der Hausarztpraxis in Zürich-Seefeld: welche Daten wir beim Besuch der Website und bei der Terminbuchung bearbeiten, und Ihre Rechte.',
  path: '/datenschutz',
});

export default function Page() {
  return (
    <LegalPage title="Datenschutzerklärung" intro="Informationen zum Schutz Ihrer Personendaten" path="/datenschutz">
        <h2>1. Allgemein</h2>
        <p>Die {SITE.name}, {SITE.address}, nimmt den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der schweizerischen Datenschutzgesetzgebung (DSG) sowie dieser Datenschutzerklärung.</p>
        <p>Diese Datenschutzerklärung klärt Sie über die Art, den Umfang und Zweck der Verarbeitung von personenbezogenen Daten innerhalb unserer Website auf.</p>

        <h2>2. Verantwortliche Stelle</h2>
        <p>{SITE.name}<br />
        {SITE.addressStreet}<br />
        {SITE.addressCity}<br />
        E-Mail: <a href={`mailto:${SITE.email}`}>{SITE.email}</a><br />
        Telefon: {SITE.phone}</p>

        <h2>3. Erhebung und Verarbeitung von Daten</h2>
        <h3>3.1 Beim Besuch der Website</h3>
        <p>Beim Aufrufen unserer Website werden durch den Browser automatisch Informationen an den Server übermittelt. Diese Informationen werden temporär in einem sogenannten Logfile gespeichert. Folgende Informationen werden dabei erfasst:</p>
        <ul>
          <li>IP-Adresse des anfragenden Rechners</li>
          <li>Datum und Uhrzeit des Zugriffs</li>
          <li>Name und URL der abgerufenen Datei</li>
          <li>Verwendeter Browser und ggf. Betriebssystem</li>
          <li>Website, von der aus der Zugriff erfolgt (Referrer-URL)</li>
        </ul>
        <p>Diese Daten werden ausschliesslich zur Sicherstellung eines störungsfreien Betriebs der Website sowie zur Verbesserung unseres Angebots ausgewertet und erlauben uns keinen Rückschluss auf Ihre Person.</p>

        <h3>3.2 Bei Terminbuchung</h3>
        <p>Für die Online-Terminbuchung nutzen wir den Dienst arzt-direkt.de. Bei der Buchung eines Termins werden personenbezogene Daten wie Name, Geburtsdatum und Kontaktdaten direkt an diesen Dienst übermittelt. Es gelten die Datenschutzbestimmungen von arzt-direkt.de.</p>

        <h3>3.3 Bei Kontaktaufnahme</h3>
        <p>Wenn Sie uns per E-Mail oder Telefon kontaktieren, werden die von Ihnen mitgeteilten Daten (z.B. Name, E-Mail-Adresse, Anfrage) zur Bearbeitung Ihres Anliegens gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.</p>

        <h2>4. Ärztliche Schweigepflicht</h2>
        <p>Als Arztpraxis unterliegen wir der ärztlichen Schweigepflicht gemäss Art. 321 StGB. Alle medizinischen Daten und Patienteninformationen werden streng vertraulich behandelt und nur im Rahmen der Behandlung und mit Ihrer ausdrücklichen Einwilligung an Dritte (z.B. Labore, Spezialisten) weitergegeben.</p>

        <h2>5. Cookies</h2>
        <p>Cookies von Google Analytics werden nur gesetzt, wenn Sie zustimmen. Ihre Wahl speichern wir im lokalen Speicher Ihres Browsers. Weitere Informationen finden Sie in unserer <Link href="/cookies">Cookie-Richtlinie</Link>.</p>

        <h2>6. Google Analytics</h2>
        <p>Mit Ihrer Einwilligung verwenden wir Google Analytics, einen Statistikdienst von Google LLC. Damit messen wir, wie unsere Website genutzt wird. Ohne Ihre Einwilligung wird Google Analytics nicht geladen.</p>
        <p>Dabei werden zum Beispiel aufgerufene Seiten, Angaben zu Browser und Gerät, der ungefähre Standort sowie Klicks auf die Online-Terminbuchung, die Telefonnummer und die E-Mail-Adresse erfasst. Der Inhalt von Buchungen, Anrufen oder E-Mails wird nicht an Google Analytics übermittelt. Funktionen für Werbung sind ausgeschaltet.</p>
        <p>Die Daten werden an Google übertragen und können auch in den USA verarbeitet werden. Es gelten die Datenschutzbestimmungen von Google.</p>
        <p>Ihre Einwilligung können Sie jederzeit widerrufen: <CookieSettingsButton className="cookieSettingsLink" />.</p>

        <h2>7. Google Maps</h2>
        <p>Auf der Startseite können Sie eine Karte von Google Maps mit unserem Standort laden. Die Karte wird erst geladen, wenn Sie auf «Karte laden» klicken. Vorher werden keine Daten an Google Maps übertragen. Nach dem Klick werden Daten, zum Beispiel Ihre IP-Adresse, an Google LLC übertragen und können auch in den USA verarbeitet werden. Es gelten die Datenschutzbestimmungen von Google.</p>

        <h2>8. Externe Links</h2>
        <p>Unsere Website kann Links zu externen Websites Dritter enthalten. Auf deren Inhalte haben wir keinen Einfluss und übernehmen keine Verantwortung. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter verantwortlich.</p>

        <h2>9. Ihre Rechte</h2>
        <p>Sie haben jederzeit das Recht:</p>
        <ul>
          <li>Auskunft über Ihre bei uns gespeicherten Daten zu erhalten</li>
          <li>Die Berichtigung unrichtiger Daten zu verlangen</li>
          <li>Die Löschung Ihrer Daten zu verlangen</li>
          <li>Die Einschränkung der Verarbeitung zu verlangen</li>
          <li>Widerspruch gegen die Verarbeitung einzulegen</li>
        </ul>
        <p>Für Auskünfte oder Anfragen zum Datenschutz wenden Sie sich bitte an:<br />
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>

        <h2>10. Änderungen</h2>
        <p>Wir behalten uns vor, diese Datenschutzerklärung jederzeit zu aktualisieren. Die aktuelle Version ist auf unserer Website verfügbar.</p>

        <p className="legalDate">Stand: Dezember 2026</p>
    </LegalPage>
  );
}
