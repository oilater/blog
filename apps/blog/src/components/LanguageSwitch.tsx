'use client';

import { useEffect, useRef, useState } from 'react';
import { languageItem, languageMenu, languageSwitch, themeButton } from '#/app/layout.css';
import { useI18n } from '#/components/I18nProvider';
import { LOCALE_COOKIE, localePath } from '#/lib/i18n.mjs';
import type { Locale } from '#/lib/messages';

const LANGUAGES: { locale: Locale; label: string }[] = [
  { locale: 'ko', label: '한국어' },
  { locale: 'en', label: 'English' },
];

/** 페이지의 hreflang 링크에서 같은 글의 다른 언어 주소를 찾는다. 번역이 없으면 그 언어의 홈으로 간다. */
function getAlternatePath(locale: Locale) {
  const link = document.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${locale}"]`);
  return link ? new URL(link.href).pathname : localePath(locale, '/');
}

export function LanguageSwitch() {
  const { locale: current, t } = useI18n();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const select = (locale: Locale) => {
    setOpen(false);
    // biome-ignore lint/suspicious/noDocumentCookie: Cookie Store API를 지원하지 않는 브라우저가 있다.
    document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
    if (locale !== current) window.location.assign(getAlternatePath(locale));
  };

  return (
    <div ref={rootRef} className={languageSwitch}>
      <button
        ref={buttonRef}
        type="button"
        className={themeButton}
        aria-label={t.nav.language}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
        </svg>
      </button>
      {open && (
        <div className={languageMenu}>
          {LANGUAGES.map(({ locale, label }) => (
            <button
              key={locale}
              type="button"
              lang={locale}
              className={languageItem}
              aria-current={locale === current ? 'true' : undefined}
              onClick={() => select(locale)}
            >
              {label}
              {locale === current && <span aria-hidden="true">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
