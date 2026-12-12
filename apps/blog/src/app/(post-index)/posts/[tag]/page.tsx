export const dynamicParams = false;

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PostsList } from '#/app/posts/components/PostsList';
import { getAllTags, getPostsByTag } from '#/lib/posts';

interface Props {
  params: Promise<{ tag: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tagName = decodeURIComponent((await params).tag);
  return {
    title: `#${tagName}`,
    alternates: { canonical: `/posts/${encodeURIComponent(tagName)}` },
  };
}

export default async function TagPostsPage({ params }: Props) {
  const { tag } = await params;
  const tagName = decodeURIComponent(tag);
  const filtered = getPostsByTag(tagName);
  if (!filtered.length) return notFound();
  return <PostsList posts={filtered} />;
}

export async function generateStaticParams() {
  const tags = getAllTags();

  return tags.map((tag) => ({ tag }));
}
