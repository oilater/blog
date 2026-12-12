import type { Metadata } from 'next';
import { getAllPosts, getAllTags } from '#/lib/posts';
import { PostIndex } from './posts/components/PostIndex';
import * as styles from './posts/posts.css';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function HomePage() {
  const allTags = getAllTags();
  const allPosts = getAllPosts();

  return (
    <div className={styles.container}>
      <PostIndex tags={allTags} posts={allPosts.filter((p) => p.tag !== 'LeetCode')} />
    </div>
  );
}
