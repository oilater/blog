import Image from 'next/image';
import * as styles from '../thumbnail.css';
import { hasPostIcon, PostIcon } from './PostIcon';

export function PostThumbnail({ src, icon, showCover }: { src?: string; icon?: string; showCover: boolean }) {
  if (src) {
    return (
      <span className={showCover ? styles.gridThumbnail : styles.listImageThumbnail}>
        <Image
          src={src}
          alt=""
          fill
          sizes={
            showCover ? '(max-width: 560px) 100vw, (max-width: 860px) 50vw, 402px' : '(max-width: 640px) 76px, 124px'
          }
          className={styles.image}
        />
      </span>
    );
  }

  if (hasPostIcon(icon)) {
    return (
      <span className={`${styles.thumbnail} ${styles.iconBox}`}>
        <PostIcon name={icon} />
      </span>
    );
  }

  return null;
}
