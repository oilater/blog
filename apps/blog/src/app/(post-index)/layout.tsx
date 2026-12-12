import { PostsView } from '#/app/posts/components/PostsList';
import { PostsCategoryTabs } from '#/app/posts/components/TagFilter';
import * as styles from '#/app/posts/posts.css';
import { Announcement } from '#/components/Announcement';
import { getAllPosts, getAllTags } from '#/lib/posts';

export default function PostIndexLayout({ children }: { children: React.ReactNode }) {
  const posts = getAllPosts();
  const tags = getAllTags();
  const counts = tags.map((tag) => ({ tag, count: posts.filter((post) => post.tag === tag).length }));
  const total = posts.filter((post) => post.tag !== 'LeetCode').length;

  return (
    <div className={styles.container}>
      <Announcement />
      <PostsCategoryTabs tags={tags} />
      <PostsView counts={counts} total={total}>
        {children}
      </PostsView>
    </div>
  );
}
