import Link from 'next/link';
import { useI18n } from '#/components/I18nProvider';
import { formatDotDate } from '#/lib/date';
import type { PostMetadata } from '#/lib/posts';
import * as styles from '../posts.css';
import { PostThumbnail } from './PostThumbnail';

export function PostCard({ post, isGrid }: { post: PostMetadata; isGrid: boolean }) {
  const { t } = useI18n();

  return (
    <article>
      <Link href={post.href} className={isGrid ? styles.gridPostLink : styles.postLink} prefetch={false}>
        <div className={isGrid ? styles.gridPostBody : styles.postBody}>
          <span className={styles.postMeta}>
            {post.tag && <span className={styles.postTagBadge}>{post.tagLabel}</span>}
            <time className={styles.postDate}>{formatDotDate(post.date)}</time>
            {post.untranslated && <span className={styles.postDate}>· {t.list.untranslated}</span>}
          </span>
          <h2 className={styles.postTitle}>{post.title}</h2>
          {post.description && <p className={styles.postExcerpt}>{post.description}</p>}
        </div>
        <PostThumbnail src={post.thumbnail} icon={post.icon} isGrid={isGrid} />
      </Link>
    </article>
  );
}
