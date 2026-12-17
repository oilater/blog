'use client';

import Link, { useLinkStatus } from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useI18n } from '#/components/I18nProvider';
import * as styles from '../posts.css';

function CategoryLabel({ label }: { label: string }) {
  const { pending } = useLinkStatus();
  return <span data-category-pending={pending ? '' : undefined}>{label}</span>;
}

interface PostsCategoryTabsProps {
  tabs: { href: string; label: string }[];
  /** 전체 목록을 보여주는 홈 경로와 `/posts` 경로 */
  home: string;
  all: string;
}

export function PostsCategoryTabs({ tabs, home, all }: PostsCategoryTabsProps) {
  const { t } = useI18n();
  const pathname = decodeURI(usePathname());
  const current = pathname === home ? all : pathname;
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

  if (!tabs.length) return null;

  return (
    <nav ref={viewportRef} aria-label={t.list.categories} className={styles.tagFilter}>
      <div ref={trackRef} className={styles.tagTrack}>
        <span ref={indicatorRef} className={styles.tagIndicator} aria-hidden="true" />
        {[{ href: all, label: t.list.all }, ...tabs].map(({ href, label }) => (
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
