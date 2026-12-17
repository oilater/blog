import { AboutPage } from '#/app/about/AboutPage';
import { getAlternates } from '#/lib/metadata';

export const metadata = {
  title: 'About',
  alternates: getAlternates('ko', { ko: '/about', en: '/en/about' }),
};

export default function Page() {
  return <AboutPage locale="ko" />;
}
