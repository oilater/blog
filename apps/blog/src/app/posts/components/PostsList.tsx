'use client';

import NumberFlow from '@yceffort/number-flow-react';
import { usePathname } from 'next/navigation';
import { createContext, type ReactNode, useContext, useEffect, useState } from 'react';
import { useI18n } from '#/components/I18nProvider';
import type { PostMetadata } from '#/lib/posts';
import * as styles from '../posts.css';
import { PostCard } from './PostCard';

const viewOptions = [
  { value: 'list', label: 'viewList', icon: 'M9 5h11M9 12h11M9 19h11M4 5h1M4 12h1M4 19h1' },
  { value: 'cards', label: 'viewCards', icon: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z' },
] as const;
const VIEW_KEY = 'blog:posts-view';
type View = (typeof viewOptions)[number]['value'];
const ViewContext = createContext<View>('list');

export function PostsView({
  counts,
  total,
  children,
}: {
  counts: { href: string; count: number }[];
  total: number;
  children: ReactNode;
}) {
  const { locale, t } = useI18n();
  const pathname = decodeURI(usePathname());
  const count = counts.find(({ href }) => pathname === href)?.count ?? total;
  const [view, setView] = useState<View>('list');
  const [interacted, setInteracted] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(VIEW_KEY) === 'cards') setView('cards');
    } catch {
      // The view buttons still work when browser storage is unavailable.
    }
  }, []);

  return (
    <ViewContext.Provider value={view}>
      <div className={styles.viewToolbar}>
        <span className={styles.postCount} role="status">
          <NumberFlow value={count} locales={locale === 'en' ? 'en-US' : 'ko-KR'} />
          {count === 1 ? t.list.countOne : t.list.countOther}
        </span>
        <div
          role="group"
          aria-label={t.list.view}
          className={styles.viewOptions}
          data-view={view}
          data-interacted={interacted ? '' : undefined}
        >
          <span className={styles.viewIndicator} aria-hidden="true" />
          {viewOptions.map(({ value, label, icon }) => (
            <button
              key={value}
              type="button"
              aria-label={t.list[label]}
              aria-pressed={view === value}
              className={styles.viewButton}
              title={t.list[label]}
              onClick={() => {
                setInteracted(true);
                setView(value);
                try {
                  localStorage.setItem(VIEW_KEY, value);
                } catch {
                  // Switching views does not require persistent storage.
                }
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={icon} />
              </svg>
            </button>
          ))}
        </div>
      </div>
      <div className={styles.postsContent}>{children}</div>
    </ViewContext.Provider>
  );
}

export function PostsList({ posts }: { posts: PostMetadata[] }) {
  const { t } = useI18n();
  const isGrid = useContext(ViewContext) === 'cards';
  if (!posts.length) return <div className={styles.noPosts}>{t.list.empty}</div>;

  return (
    <div className={isGrid ? styles.postsGrid : styles.postsList}>
      {posts.map((post) => (
        <PostCard key={post.slug} post={post} isGrid={isGrid} />
      ))}
    </div>
  );
}
