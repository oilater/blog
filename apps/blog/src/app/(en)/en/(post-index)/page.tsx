import { PostsList } from '#/app/posts/components/PostsList';
import { getAlternates } from '#/lib/metadata';
import { getAllPosts } from '#/lib/posts';

export const metadata = { alternates: getAlternates('en', { ko: '/', en: '/en' }) };

export default function HomePage() {
  return <PostsList posts={getAllPosts('en').filter((post) => post.tag !== 'LeetCode')} />;
}
