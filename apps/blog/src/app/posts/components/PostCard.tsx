import Link from 'next/link';
import { formatDotDate } from '#/lib/date';
import type { PostMetadata } from '#/lib/posts';
import * as styles from '../posts.css';
import { PostThumbnail } from './PostThumbnail';

export function PostCard({ post, isGrid }: { post: PostMetadata; isGrid: boolean }) {
  return (
    <article>
      <Link href={`/posts/${post.slug}`} className={isGrid ? styles.gridPostLink : styles.postLink} prefetch={false}>
        <div className={isGrid ? styles.gridPostBody : styles.postBody}>
          <span className={styles.postMeta}>
            {post.tag && <span className={styles.postTagBadge}>{post.tag}</span>}
            <time className={styles.postDate}>{formatDotDate(post.date)}</time>
          </span>
          <h2 className={styles.postTitle}>{post.title}</h2>
          {post.description && <p className={styles.postExcerpt}>{post.description}</p>}
        </div>
        <PostThumbnail src={post.thumbnail} icon={post.icon} isGrid={isGrid} />
      </Link>
    </article>
  );
}
