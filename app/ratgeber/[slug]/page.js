import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SITE } from '@/data/siteData';
import { ARTICLES, TOPICS, getArticle } from '@/data/articles';
import { CLINIC, breadcrumb } from '@/data/clinicSchema';
import { pageMeta } from '@/data/pageMeta';
import JsonLd from '@/components/JsonLd';
import ArticleTile, { articleImage } from '@/components/ArticleTile';
import BookingBox from '@/components/BookingBox';

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return pageMeta({ title: article.metaTitle, description: article.metaDesc, path: `/ratgeber/${slug}`, type: 'article' });
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const service = articleImage(article);
  const url = `${SITE.url}/ratgeber/${slug}`;
  const i = ARTICLES.indexOf(article);
  const more = [1, 2, 3].map((n) => ARTICLES[(i + n) % ARTICLES.length]);
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: article.title,
    description: article.metaDesc,
    url,
    mainEntityOfPage: url,
    image: `${SITE.url}${service.img}`,
    inLanguage: 'de-CH',
    ...(article.date && { datePublished: article.date }),
    author: CLINIC,
    publisher: CLINIC,
  };

  return (
    <main id="main" tabIndex={-1} className="blog">
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumb(['Ratgeber', '/ratgeber'], [article.title, `/ratgeber/${slug}`])} />
      <div className="readingBar" aria-hidden="true" />

      <article>
        <header className="articleHead">
          <div className="blogInner">
            <div className="articleHeadText">
              <Link href="/ratgeber" className="innerBack">← Ratgeber</Link>
              <h1>{article.title}</h1>
              <p>{article.intro}</p>
              <p className="articleMeta">{TOPICS[article.topic]}</p>
            </div>
            <Image src={service.img} alt={service.imgAlt} width={1200} height={800} priority sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
        </header>

        <div className="blogInner articleGrid">
          <nav className="toc" aria-labelledby="toc-title">
            <h2 id="toc-title">In diesem Beitrag</h2>
            <ul role="list">
              {article.sections.map((s, n) => <li key={s.heading}><a href={`#frage-${n + 1}`}>{s.heading}</a></li>)}
            </ul>
          </nav>
          <div className="articleBody">
            {article.sections.map((s, n) => (
              <section key={s.heading} id={`frage-${n + 1}`} className={s.urgent ? 'articleUrgent' : undefined}>
                <h2>{s.heading}</h2>
                <p>{s.text}</p>
              </section>
            ))}
            <p className="articleSource">
              Dieser Beitrag ersetzt keine ärztliche Untersuchung.{' '}
              <Link href={service.href || `/leistungen#${service.slug}`} className="textLink">Zur Leistung: {service.title}</Link>
            </p>
            <BookingBox />
          </div>
        </div>
      </article>

      <section className="blogInner articleMore" aria-labelledby="weiterlesen">
        <h2 id="weiterlesen">Weiterlesen</h2>
        <div className="tileRow">
          {more.map((a) => <ArticleTile key={a.slug} article={a} Heading="h3" />)}
        </div>
      </section>
    </main>
  );
}
