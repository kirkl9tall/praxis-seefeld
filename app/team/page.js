import { TEAM, SITE } from '@/siteData';
import Link from 'next/link';

export const metadata = {
  title: `Ärzte & Praxisteam Zürich Seefeld | ${SITE.name}`,
  description: `Lernen Sie unser erfahrenes Ärzteteam in Zürich Seefeld (Kreis 8) kennen: Dipl. Arzt Awad Abuawad, Dr.med. Christos Bachtsetzis & Dr.med. Amin Zahran. Mehrsprachig & kompetent.`,
  alternates: {
    canonical: 'https://www.praxis-seefeld.ch/team',
  },
  openGraph: {
    title: `Ärzte & Praxisteam Zürich Seefeld | ${SITE.name}`,
    description: `Lernen Sie unser erfahrenes Ärzteteam in Zürich Seefeld (Kreis 8) kennen: Dipl. Arzt Awad Abuawad, Dr.med. Christos Bachtsetzis & Dr.med. Amin Zahran.`,
    url: 'https://www.praxis-seefeld.ch/team',
    type: 'website',
    locale: 'de_CH',
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.praxis-seefeld.ch/team#breadcrumb",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Startseite",
      "item": "https://www.praxis-seefeld.ch"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Team",
      "item": "https://www.praxis-seefeld.ch/team"
    }
  ]
};

export default function TeamIndexPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-playfair">Unser Praxisteam</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Wir sind ein erfahrenes Team aus Ärzten und medizinischem Fachpersonal. 
            Ihre Gesundheit und Ihr Wohlbefinden stehen bei uns an erster Stelle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {TEAM.map((member) => (
            <Link key={member.slug} href={`/team/${member.slug}`}>
              <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all p-6 sm:p-8 flex flex-col sm:flex-row gap-6 h-full border border-gray-100 group cursor-pointer">
                {member.photo ? (
                  <div className="w-32 h-32 rounded-full overflow-hidden flex-shrink-0 shadow-sm mx-auto sm:mx-0">
                    <img src={member.photo} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                ) : (
                  <div className="w-32 h-32 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-4xl font-bold flex-shrink-0 shadow-sm mx-auto sm:mx-0">
                    {member.initials}
                  </div>
                )}
                
                <div className="flex-1 text-center sm:text-left flex flex-col justify-center">
                  <h2 className="text-2xl font-bold text-gray-900 mb-1 font-playfair group-hover:text-blue-600 transition-colors">{member.name}</h2>
                  <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                  
                  {member.languages && (
                    <div className="text-sm text-gray-500 mb-4">
                      <strong>Sprachen:</strong> {member.languages}
                    </div>
                  )}

                  <div className="mt-auto">
                    <span className="text-blue-600 font-medium text-sm flex items-center justify-center sm:justify-start">
                      Profil ansehen
                      <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
