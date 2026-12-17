import type { ReactNode } from 'react';
import { Announcement } from '#/components/Announcement';
import { localePath } from '#/lib/i18n.mjs';
import type { Locale } from '#/lib/messages';
import { getAllPosts, getAllTags } from '#/lib/posts';
import { PostsView } from './components/PostsList';
import { PostsCategoryTabs } from './components/TagFilter';
import * as styles from './posts.css';

export function PostIndex({ locale, children }: { locale: Locale; children: ReactNode }) {
  const posts = getAllPosts(locale);
  const tabs = getAllTags(locale).map(({ tag, href, label }) => ({
    href,
    label,
    count: posts.filter((post) => post.tag === tag).length,
  }));
  const total = posts.filter((post) => post.tag !== 'LeetCode').length;

  return (
    <div className={styles.container}>
      {/* 줍줍영어는 한국어 사용자를 위한 영어 학습 서비스라 영어판에는 띄우지 않는다. */}
      {locale === 'ko' && <Announcement />}
      <PostsCategoryTabs tabs={tabs} home={localePath(locale, '/')} all={localePath(locale, '/posts')} />
      <PostsView counts={tabs} total={total}>
        {children}
      </PostsView>
    </div>
  );
}
