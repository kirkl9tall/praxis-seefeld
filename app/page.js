import HomeClient from './HomeClient';

export const metadata = {
  alternates: {
    canonical: 'https://www.praxis-seefeld.ch',
  },
};

export default function Page() {
  return <HomeClient />;
}
