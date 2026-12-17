import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { Locale } from '#/lib/messages';
import { getAlternates } from '#/lib/metadata';
import { getAllTags, getPostsByTag } from '#/lib/posts';
import { PostsList } from './components/PostsList';

export interface TagPageProps {
  params: Promise<{ tag: string }>;
}

async function findTag(locale: Locale, params: TagPageProps['params']) {
  const slug = decodeURIComponent((await params).tag);
  return getAllTags(locale).find((tag) => tag.slug === slug);
}

export function getTagParams(locale: Locale) {
  return getAllTags(locale).map(({ slug }) => ({ tag: slug }));
}

export async function getTagMetadata(locale: Locale, params: TagPageProps['params']): Promise<Metadata> {
  const found = await findTag(locale, params);
  if (!found) return {};

  const hrefOf = (target: Locale) => getAllTags(target).find(({ tag }) => tag === found.tag)?.href;
  return {
    title: `#${found.label}`,
    alternates: getAlternates(locale, { ko: hrefOf('ko') ?? found.href, en: hrefOf('en') }),
  };
}

export async function TagPage({ locale, params }: TagPageProps & { locale: Locale }) {
  const found = await findTag(locale, params);
  if (!found) return notFound();
  return <PostsList posts={getPostsByTag(locale, found.tag)} />;
}
