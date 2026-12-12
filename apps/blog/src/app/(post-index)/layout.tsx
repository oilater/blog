import { PostsCategoryTabs } from '#/app/posts/components/TagFilter';
import * as styles from '#/app/posts/posts.css';
import { Announcement } from '#/components/Announcement';
import { getAllTags } from '#/lib/posts';

export default function PostIndexLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.container}>
      <Announcement />
      <PostsCategoryTabs tags={getAllTags()} />
      {children}
    </div>
  );
}
