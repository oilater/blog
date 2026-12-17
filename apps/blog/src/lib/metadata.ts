import type { Metadata } from 'next';
import { BlogConfig } from '#/constants/config';
import type { Locale } from './messages';

export const OG_LOCALE: Record<Locale, string> = { ko: 'ko_KR', en: 'en_US' };

/** 언어별 주소를 서로 가리키게 한다. 한쪽만 있으면 canonical만 남긴다. */
export function getAlternates(locale: Locale, paths: { ko: string; en?: string }): Metadata['alternates'] {
  const canonical = encodeURI((locale === 'en' && paths.en) || paths.ko);
  if (!paths.en) return { canonical };
  const en = encodeURI(paths.en);
  return { canonical, languages: { ko: encodeURI(paths.ko), en, 'x-default': en } };
}

export function getRootMetadata(locale: Locale): Metadata {
  const description = BlogConfig.description[locale];

  return {
    title: { default: BlogConfig.title, template: `%s | ${BlogConfig.title}` },
    description,
    openGraph: {
      type: 'website',
      siteName: BlogConfig.title,
      title: BlogConfig.title,
      description,
      locale: OG_LOCALE[locale],
    },
    twitter: { card: 'summary_large_image' },
    keywords: BlogConfig.keywords[locale],
    authors: [{ name: BlogConfig.author.name }],
    creator: BlogConfig.author.name,
    publisher: BlogConfig.author.name,
    metadataBase: new URL(BlogConfig.url),
    formatDetection: { email: false, address: false, telephone: false },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
    icons: {
      icon: '/favicon/favicon.ico',
      shortcut: '/favicon/apple-touch-icon.png',
      apple: '/favicon/apple-touch-icon.png',
      other: { url: '/favicon/favicon.ico' },
    },
  };
}
