import Image from 'next/image';
import Link from 'next/link';
import { TEAM } from '@/data/team';
import { breadcrumb } from '@/data/clinicSchema';
import { pageMeta } from '@/data/pageMeta';
import JsonLd from '@/components/JsonLd';
import BookingBox from '@/components/BookingBox';
import GroupTeam from '@/components/GroupTeam';

export const metadata = pageMeta({
  title: 'Ärzte in Zürich-Seefeld',
  description: 'Lernen Sie die Ärzte der Hausarztpraxis in Zürich-Seefeld kennen. Wir sprechen Deutsch, Englisch, Arabisch und Griechisch. Sprechstunde nur mit Termin.',
  path: '/team',
});

export default function TeamPage() {
  return (
    <main id="main" tabIndex={-1} className="innerPage">
      <JsonLd data={breadcrumb(['Team', '/team'])} />
      <div className="innerHero">
        <Link href="/" className="innerBack">← Startseite</Link>
        <h1>Unsere Ärzte in Zürich-Seefeld</h1>
        <p>Unsere Ärzte nehmen sich Zeit für Ihre Gesundheit – von der akuten Beschwerde bis zur Vorsorge.</p>
      </div>
      <div className="innerCard">
        <div className="teamList">
          {TEAM.map((d) => (
            <Link key={d.slug} href={`/team/${d.slug}`} className="teamListItem">
              <Image src={d.photo} alt={d.name} width={260} height={260} sizes="130px" />
              <span>
                <h2>{d.name}</h2>
                <strong>{d.role}</strong>
                <span>Sprachen: {d.languages}</span>
                <em>Arztprofil ansehen →</em>
              </span>
            </Link>
          ))}
        </div>
        <GroupTeam />
        <BookingBox />
      </div>
    </main>
  );
}
