'use client';

import Image from 'next/image';
import { ANNOUNCEMENT_STORAGE_KEY } from '#/lib/announcement';
import * as styles from './styles/Announcement.css';

function ChevronRight() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export function Announcement() {
  const dismiss = () => {
    document.documentElement.dataset.hideAnnouncement = '';
    try {
      localStorage.setItem(ANNOUNCEMENT_STORAGE_KEY, '1');
    } catch {}
  };

  return (
    <aside className={styles.card} aria-label="새 소식">
      <a href="https://english.oilater.com" target="_blank" rel="noopener" className={styles.link}>
        {/* 이미 160px WebP(7KB, 배경 투명)로 줄여둔 파일이라 최적화를 건너뛴다. */}
        <Image src="/images/jubjub-english.webp" alt="" width={72} height={72} className={styles.icon} unoptimized />
        <span className={styles.body}>
          <span className={styles.title}>줍줍영어가 출시됐어요{' '}🎉</span>
          <span className={styles.description}>출근길에 영어 공부하고 싶은 분들은 놀러오세요!</span>
        </span>
        <span className={styles.cta}>
          구경하러 가기
          <ChevronRight />
        </span>
      </a>
      <button type="button" className={styles.close} onClick={dismiss} aria-label="소식 닫기">
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>
    </aside>
  );
}
