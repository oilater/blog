'use client';

import { useEffect, useState } from 'react';
import type { PostMetadata } from '#/lib/posts';
import * as styles from '../posts.css';
import { PostCard } from './PostCard';

const viewOptions = [
  { value: 'list', label: '목록형', icon: 'M9 5h11M9 12h11M9 19h11M4 5h1M4 12h1M4 19h1' },
  { value: 'cards', label: '카드형', icon: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z' },
] as const;
const VIEW_KEY = 'blog:posts-view';
type View = (typeof viewOptions)[number]['value'];

export function PostsList({ posts }: { posts: PostMetadata[] }) {
  const [view, setView] = useState<View>('list');
  const [interacted, setInteracted] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(VIEW_KEY) === 'cards') setView('cards');
    } catch {
      // The view buttons still work when browser storage is unavailable.
    }
  }, []);

  if (!posts.length) return <div className={styles.noPosts}>아직 작성된 포스트가 없어요 🥲</div>;

  return (
    <>
      <div className={styles.viewToolbar}>
        <div
          role="group"
          aria-label="게시글 보기 방식"
          className={styles.viewOptions}
          data-view={view}
          data-interacted={interacted ? '' : undefined}
        >
          <span className={styles.viewIndicator} aria-hidden="true" />
          {viewOptions.map(({ value, label, icon }) => (
            <button
              key={value}
              type="button"
              aria-label={label}
              aria-pressed={view === value}
              className={styles.viewButton}
              title={label}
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
      <div className={view === 'cards' ? styles.postsGrid : styles.postsList}>
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} isGrid={view === 'cards'} />
        ))}
      </div>
    </>
  );
}
