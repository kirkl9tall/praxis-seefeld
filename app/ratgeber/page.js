import Link from 'next/link';
import { SITE } from '@/data/siteData';
import { HOME_FAQ } from '@/data/homeFaq';
import { ARTICLES, TOPICS } from '@/data/articles';
import { CLINIC_ID, breadcrumb } from '@/data/clinicSchema';
import { pageMeta } from '@/data/pageMeta';
import JsonLd from '@/components/JsonLd';
import ArticleTile from '@/components/ArticleTile';
import BookingBox from '@/components/BookingBox';

const INTRO = 'Kurze Antworten auf Fragen, die vor einem Termin oft auftauchen: was bei einer Untersuchung passiert, wie Sie sich vorbereiten und wer bezahlt.';

export const metadata = pageMeta({
  title: 'Ratgeber Gesundheit',
  description: 'Ratgeber der Hausarztpraxis in Zürich-Seefeld: Blutentnahme, EKG, Lungenfunktion, Impfausweis, Ohrenschmalz und was tun, wenn Sie plötzlich krank sind.',
  path: '/ratgeber',
});

const blogSchema = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  '@id': `${SITE.url}/ratgeber#blog`,
  url: `${SITE.url}/ratgeber`,
  name: 'Ratgeber',
  description: INTRO,
  inLanguage: 'de-CH',
  publisher: { '@id': CLINIC_ID },
  blogPost: ARTICLES.map((a) => ({
    '@type': 'BlogPosting',
    '@id': `${SITE.url}/ratgeber/${a.slug}#article`,
    headline: a.title,
    url: `${SITE.url}/ratgeber/${a.slug}`,
    ...(a.date && { datePublished: a.date }),
  })),
};

const answer = (q) => HOME_FAQ.find((f) => f.q === q).a;
const NEWS = [
  { title: 'Neue Patientinnen und Patienten', text: answer('Nehmen Sie neue Patientinnen und Patienten auf?').replace(/^Ja\. /, ''), href: '/#contact', link: 'Kontakt' },
  { title: 'Termin buchen', text: answer('Brauche ich für jeden Besuch einen Termin?').replace(/^Ja, wir/, 'Wir'), href: SITE.bookingUrl, link: 'Online Termin buchen' },
];

export default function RatgeberPage() {
  return (
    <main id="main" tabIndex={-1} className="blog">
      <JsonLd data={blogSchema} />
      <JsonLd data={breadcrumb(['Ratgeber', '/ratgeber'])} />

      <div className="blogHero">
        <div className="blogInner">
          <Link href="/" className="innerBack">← Startseite</Link>
          <h1>Ratgeber</h1>
          <p>{INTRO}</p>
          {/* Works without JavaScript: the CSS reads which button is chosen */}
          <fieldset className="topics">
            <legend className="srOnly">Beiträge nach Thema filtern</legend>
            {[['alle', 'Alle Beiträge'], ...Object.entries(TOPICS)].map(([key, label]) => (
              <label key={key}>
                <input type="radio" name="thema" value={key} defaultChecked={key === 'alle'} />
                <span>{label}</span>
              </label>
            ))}
          </fieldset>
        </div>
      </div>

      <div className="blogInner mosaic">
        {ARTICLES.map((a, i) => <ArticleTile key={a.slug} article={a} lead={i === 0} />)}
      </div>

      <section className="blogNews" aria-labelledby="aktuelles">
        <div className="blogInner">
          <h2 id="aktuelles">Aktuelles aus der Praxis</h2>
          <ul role="list">
            {NEWS.map((n) => (
              <li key={n.title}>
                <h3>{n.title}</h3>
                <p>{n.text}</p>
                {n.href.startsWith('http')
                  ? <a href={n.href} target="_blank" rel="noopener noreferrer" className="textLink">{n.link}</a>
                  : <Link href={n.href} className="textLink">{n.link}</Link>}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div className="blogInner blogBooking"><BookingBox /></div>
    </main>
  );
}
