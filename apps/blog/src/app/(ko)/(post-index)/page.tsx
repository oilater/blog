import { PostsList } from '#/app/posts/components/PostsList';
import { getAlternates } from '#/lib/metadata';
import { getAllPosts } from '#/lib/posts';

export const metadata = { alternates: getAlternates('ko', { ko: '/', en: '/en' }) };

export default function HomePage() {
  return <PostsList posts={getAllPosts('ko').filter((post) => post.tag !== 'LeetCode')} />;
}
