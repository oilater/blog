'use client';

import Link, { useLinkStatus } from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import * as styles from '../posts.css';

function CategoryLabel({ label }: { label: string }) {
  const { pending } = useLinkStatus();
  return <span data-category-pending={pending ? '' : undefined}>{label}</span>;
}

export function PostsCategoryTabs({ tags }: { tags: string[] }) {
  const pathname = decodeURI(usePathname());
  const current = pathname === '/' ? '/posts' : pathname;
  const [pending, setPending] = useState<{ from: string; href: string }>();
  const selected = pending?.from === pathname ? pending.href : current;
  const viewportRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    setPending((selection) => (selection?.from === pathname ? selection : undefined));
  }, [pathname]);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const indicator = indicatorRef.current;
    const active = Array.from(track?.querySelectorAll('a') ?? []).find((link) => decodeURI(link.pathname) === selected);
    if (!viewport || !track || !indicator || !active) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      const { offsetLeft: left, offsetWidth: width } = active;
      indicator.style.width = `${width}px`;
      indicator.style.transform = `translateX(${left}px)`;
      const ready = 'ready' in track.dataset;
      if (!ready) {
        // Commit the starting position before enabling the spring.
        indicator.getBoundingClientRect();
        track.dataset.ready = '';
      }
      if (left < viewport.scrollLeft || left + width > viewport.scrollLeft + viewport.clientWidth) {
        viewport.scrollTo({
          left: left - (viewport.clientWidth - width) / 2,
          behavior: ready && !reduceMotion.matches ? 'smooth' : 'instant',
        });
      }
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(viewport);
    observer.observe(track);
    observer.observe(active);
    return () => observer.disconnect();
  }, [selected]);

  if (!tags.length) return null;

  const tabs = [{ href: '/posts', label: '전체' }, ...tags.map((tag) => ({ href: `/posts/${tag}`, label: tag }))];

  return (
    <nav ref={viewportRef} aria-label="게시글 카테고리" className={styles.tagFilter}>
      <div ref={trackRef} className={styles.tagTrack}>
        <span ref={indicatorRef} className={styles.tagIndicator} aria-hidden="true" />
        {tabs.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            aria-current={current === href ? 'page' : undefined}
            data-selected={selected === href}
            className={styles.tagButton}
            onNavigate={() => setPending({ from: pathname, href })}
          >
            <CategoryLabel label={label} />
          </Link>
        ))}
      </div>
    </nav>
  );
}
