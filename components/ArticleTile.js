import Image from 'next/image';
import Link from 'next/link';
import { TOPICS } from '@/data/articles';
import { getServices } from '@/data/services';

export const articleImage = (article) => getServices([article.serviceSlug])[0];

export default function ArticleTile({ article, lead = false, Heading = 'h2', className = '' }) {
  const { img, imgAlt } = articleImage(article);
  return (
    <article className={`tile ${lead ? 'tileLead' : ''} ${className}`} data-topic={article.topic}>
      <div className="tilePhoto">
        <Image src={img} alt={imgAlt} width={1200} height={800} priority={lead} loading={lead ? undefined : 'lazy'} sizes={lead ? '(max-width: 700px) 100vw, 50vw' : '(max-width: 700px) 100vw, 40vw'} />
      </div>
      <div className="tileText">
        <Heading><Link href={`/ratgeber/${article.slug}`}>{article.title}</Link></Heading>
        <p>{article.intro}</p>
        <p className="tileMeta">{TOPICS[article.topic]}</p>
      </div>
    </article>
  );
}
