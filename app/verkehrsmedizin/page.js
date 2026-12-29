import { SERVICE_TEXTS } from '@/data/serviceTexts';
import { pageMeta } from '@/data/pageMeta';
import ServicePage from '@/components/ServicePage';

const { longTitle, metaDesc } = SERVICE_TEXTS.verkehrsmedizin;

export const metadata = pageMeta({ longTitle, description: metaDesc, path: '/verkehrsmedizin', type: 'article' });

export default function VerkehrsmedizinPage() {
  return <ServicePage slug="verkehrsmedizin" />;
}
