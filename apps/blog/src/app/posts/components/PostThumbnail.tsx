import Image from 'next/image';
import * as styles from '../thumbnail.css';
import { hasPostIcon, PostIcon } from './PostIcon';

export function PostThumbnail({ src, icon, isGrid }: { src?: string; icon?: string; isGrid: boolean }) {
  if (src) {
    return (
      <span className={isGrid ? styles.gridThumbnail : styles.listImageThumbnail}>
        <Image
          src={src}
          alt=""
          fill
          sizes={isGrid ? '(max-width: 560px) 100vw, (max-width: 860px) 50vw, 402px' : '(max-width: 640px) 76px, 124px'}
          className={styles.image}
        />
      </span>
    );
  }

  if (hasPostIcon(icon)) {
    return (
      <span className={`${isGrid ? styles.gridThumbnail : styles.thumbnail} ${styles.iconBox}`}>
        <PostIcon name={icon} />
      </span>
    );
  }

  return null;
}
