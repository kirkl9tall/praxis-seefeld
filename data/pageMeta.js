/* Title, description, canonical and share data of a page, from one call */
import { SITE } from './siteData';

const SHARE_IMAGE = { url: '/og-image.jpg', width: 1200, height: 630, alt: `Empfang – ${SITE.name}` };

/* longTitle: a title that is too long to also carry the name of the practice */
export function pageMeta({ title, longTitle, description, path, type = 'website' }) {
  const fullTitle = longTitle || `${title} | ${SITE.name}`;
  const url = `${SITE.url}${path}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: { title: fullTitle, description, url, type, siteName: SITE.name, locale: 'de_CH', images: [SHARE_IMAGE] },
  };
}
