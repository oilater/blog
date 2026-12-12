import type { Metadata } from 'next';
import { PostsList } from '#/app/posts/components/PostsList';
import { getAllPosts } from '#/lib/posts';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function HomePage() {
  const allPosts = getAllPosts();

  return <PostsList posts={allPosts.filter((post) => post.tag !== 'LeetCode')} />;
}
