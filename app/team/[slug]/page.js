import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { SITE } from '@/data/siteData';
import { TEAM, DOCTOR_FAQ } from '@/data/team';
import { getServices } from '@/data/services';
import { CLINIC, breadcrumb, doctorId } from '@/data/clinicSchema';
import { pageMeta } from '@/data/pageMeta';
import JsonLd from '@/components/JsonLd';
import BookingBox from '@/components/BookingBox';

export const dynamicParams = false;

export function generateStaticParams() {
  return TEAM.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const doctor = TEAM.find((d) => d.slug === slug);
  if (!doctor) return {};
  return pageMeta({ title: doctor.title, description: doctor.metaDesc, path: `/team/${slug}`, type: 'profile' });
}

export default async function DoctorPage({ params }) {
  const { slug } = await params;
  const doctor = TEAM.find((d) => d.slug === slug);
  if (!doctor) notFound();

  const url = `${SITE.url}/team/${slug}`;
  const services = getServices(doctor.serviceSlugs).map((s) => ({ title: s.title, text: s.text, href: s.href }));
  if (doctor.showLongevityLink) services.push({ title: 'Regenerative Medizin & Longevity', href: '/#naturmedizin' });

  const doctorSchema = {
    '@context': 'https://schema.org',
    '@type': ['Person', 'Physician'],
    '@id': doctorId(slug),
    name: doctor.name,
    jobTitle: doctor.role,
    description: doctor.bio,
    image: `${SITE.url}${doctor.photo}`,
    url,
    worksFor: CLINIC,
    address: CLINIC.address,
    telephone: CLINIC.telephone,
    knowsLanguage: doctor.languages.split(', '),
  };

  return (
    <main id="main" tabIndex={-1} className="innerPage">
      <JsonLd data={doctorSchema} />
      <JsonLd data={breadcrumb(['Team', '/team'], [doctor.name, `/team/${slug}`])} />

      <div className="innerHero">
        <Link href="/team" className="innerBack">← Alle Ärzte</Link>
        <h1>{doctor.name}</h1>
        <p>{doctor.role}</p>
      </div>

      <div className="innerCard">
        <div className="doctorIntro">
          <Image src={doctor.photo} alt={doctor.name} width={440} height={440} sizes="220px" priority />
          <div>
            <h2>Über {doctor.name}</h2>
            <p>{doctor.bio}</p>
          </div>
        </div>

        <section className="innerRelated">
          <h2>Leistungen</h2>
          <div className="innerLinks">
            {services.map((s) => (
              <Link key={s.href} href={s.href} className="innerLink">
                <strong>{s.title}</strong>
                {s.text && <span>{s.text}</span>}
              </Link>
            ))}
          </div>
        </section>

        <section className="innerFaq">
          <h2>Häufige Fragen</h2>
          {DOCTOR_FAQ.map((f) => (
            <div key={f.q} className="innerFaqItem"><h3>{f.q}</h3><p>{f.a}</p></div>
          ))}
        </section>

        <BookingBox title={`Termin bei ${doctor.name}`} />

        <section className="innerRelated">
          <h2>Weitere Ärzte der Praxis</h2>
          <div className="innerLinks">
            {TEAM.filter((d) => d.slug !== slug).map((d) => (
              <Link key={d.slug} href={`/team/${d.slug}`} className="innerLink innerDoctor">
                <Image src={d.photo} alt="" width={64} height={64} loading="lazy" />
                <span><strong>{d.name}</strong>{d.role}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
