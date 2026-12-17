import Link from 'next/link';
import { type Locale, messages } from '#/lib/messages';
import type { PostMetadata } from '#/lib/posts';
import * as styles from '../post-nav.css';

interface NavCardProps {
  post: PostMetadata;
  direction: 'prev' | 'next';
  locale: Locale;
}

function NavCard({ post, direction, locale }: NavCardProps) {
  const isNext = direction === 'next';

  return (
    <Link href={post.href} className={`${styles.card} ${isNext ? styles.cardNext : ''}`} prefetch={false}>
      <span className={styles.label}>{messages[locale].post[direction]}</span>
      <span className={styles.title}>{post.title}</span>
    </Link>
  );
}

interface PostNavigationProps {
  prev: PostMetadata | null;
  next: PostMetadata | null;
  locale: Locale;
}

export function PostNavigation({ prev, next, locale }: PostNavigationProps) {
  if (!prev && !next) return null;

  return (
    <nav aria-label={messages[locale].post.adjacent} className={styles.nav}>
      {prev ? <NavCard post={prev} direction="prev" locale={locale} /> : <span />}
      {next ? <NavCard post={next} direction="next" locale={locale} /> : <span />}
    </nav>
  );
}
