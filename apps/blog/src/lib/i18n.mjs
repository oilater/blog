/** 로케일 규칙. next.config.js에서도 읽으므로 mjs로 둔다. */

export const LOCALES = /** @type {const} */ (['ko', 'en']);
export const DEFAULT_LOCALE = 'ko';

/** 헤더에서 직접 고른 언어를 담는 쿠키. 브라우저 언어보다 우선한다. */
export const LOCALE_COOKIE = 'locale';

/** 폴더 이름(한국어 태그)별 영어 주소와 이름. 새 카테고리를 만들면 여기에 추가한다. */
const EN_TAGS = {
  개발: { slug: 'dev', label: 'Dev' },
  CS: { slug: 'cs', label: 'CS' },
  궁금증: { slug: 'curiosity', label: 'Curiosity' },
  끄적끄적: { slug: 'notes', label: 'Notes' },
  '웹 소설': { slug: 'web-novel', label: 'Web Novel' },
  재즈: { slug: 'jazz', label: 'Jazz' },
  LeetCode: { slug: 'leetcode', label: 'LeetCode' },
};

/**
 * @param {'ko' | 'en'} locale
 * @param {string} tag 폴더 이름
 * @returns {{ slug: string; label: string }}
 */
export function localizeTag(locale, tag) {
  return (locale === 'en' && EN_TAGS[tag]) || { slug: tag, label: tag };
}

/**
 * 로케일 접두사를 붙인다. 한국어는 접두사가 없다.
 * @param {'ko' | 'en'} locale
 * @param {string} path `/`로 시작하는 경로
 */
export function localePath(locale, path) {
  if (locale === DEFAULT_LOCALE) return path;
  return path === '/' ? `/${locale}` : `/${locale}${path}`;
}
