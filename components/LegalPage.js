import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { breadcrumb } from '@/data/clinicSchema';

export default function LegalPage({ title, intro, path, children }) {
  return (
    <main id="main" tabIndex={-1} className="innerPage">
      <JsonLd data={breadcrumb([title, path])} />
      <div className="innerHero legalHero">
        <Link href="/" className="innerBack">← Startseite</Link>
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>
      <div className="legalBody">{children}</div>
    </main>
  );
}
