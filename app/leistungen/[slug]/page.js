import { notFound } from 'next/navigation';
import { SERVICE_PAGES } from '@/data/services';
import { SERVICE_TEXTS } from '@/data/serviceTexts';
import { pageMeta } from '@/data/pageMeta';
import ServicePage from '@/components/ServicePage';

/* /verkehrsmedizin has its own address */
const PAGES = SERVICE_PAGES.filter((s) => s.href.startsWith('/leistungen/'));

export const dynamicParams = false;

export function generateStaticParams() {
  return PAGES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = PAGES.find((s) => s.slug === slug);
  if (!service) return {};
  const { title, metaDesc } = SERVICE_TEXTS[slug];
  return pageMeta({ title, description: metaDesc, path: service.href, type: 'article' });
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (!PAGES.some((s) => s.slug === slug)) notFound();
  return <ServicePage slug={slug} />;
}
