export const dynamicParams = false;

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllTags, getPostsByTag } from '#/lib/posts';
import { PostIndex } from '../components/PostIndex';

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
  const allTags = getAllTags();

  if (!allTags.includes(tagName)) {
    return notFound();
  }

  const filtered = getPostsByTag(tagName);

  return <PostIndex tags={allTags} selectedTag={tagName} posts={filtered} />;
}

export async function generateStaticParams() {
  const tags = getAllTags();

  return tags.map((tag) => ({ tag }));
}
