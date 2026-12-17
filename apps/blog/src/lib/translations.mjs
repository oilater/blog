import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { LOCALE_COOKIE, localePath, localizeTag } from './i18n.mjs';

const POSTS_DIR = path.join(process.cwd(), 'posts');
const EN_POSTS_DIR = path.join(process.cwd(), 'posts-en');

/**
 * `posts/<태그>/<이름>.md`의 번역은 `posts-en/<태그>/<이름>.md`에 같은 이름으로 둔다.
 * 주소에 쓸 영어 `slug`와 `title`은 번역 파일의 frontmatter에 적는다.
 * @param {string} tag
 * @param {string} name
 * @returns {{ content: string; data: Record<string, any>; slug: string } | null}
 */
export function readTranslation(tag, name) {
  const filePath = path.join(EN_POSTS_DIR, tag, `${name}.md`);
  if (!fs.existsSync(filePath)) return null;

  const { content, data } = matter(fs.readFileSync(filePath, 'utf8'));
  if (!data.slug || !data.title) throw new Error(`번역 글에 slug와 title이 필요합니다: ${filePath}`);
  return { content, data, slug: data.slug };
}

function listDirectories(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.'))
    .map((entry) => entry.name);
}

/** 영어판이 있는 한국어 경로와 그 영어 경로. 번역이 없는 글은 빠진다. */
function getTranslatedPaths() {
  const paths = ['/', '/posts', '/about'].map((ko) => [ko, localePath('en', ko)]);

  for (const tag of listDirectories(POSTS_DIR)) {
    const files = fs.readdirSync(path.join(POSTS_DIR, tag)).filter((file) => file.endsWith('.md'));
    const published = files.filter((file) => {
      const { data } = matter(fs.readFileSync(path.join(POSTS_DIR, tag, file), 'utf8'));
      return data.draft !== true && data.date;
    });
    if (!published.length) continue;

    const enTag = localizeTag('en', tag).slug;
    paths.push([`/posts/${tag}`, `/en/posts/${enTag}`]);
    for (const file of published) {
      const name = file.replace(/\.md$/, '');
      const translation = readTranslation(tag, name);
      if (translation) paths.push([`/posts/${tag}/${name}`, `/en/posts/${enTag}/${translation.slug}`]);
    }
  }
  return paths;
}

/**
 * 한국어 주소로 온 방문자를 영어판으로 보내는 규칙.
 * 1. 직접 영어를 골랐으면 보낸다.
 * 2. 고른 적이 없으면 브라우저의 첫 번째 언어가 한국어가 아닐 때만 보낸다.
 * Accept-Language가 없거나 `*`인 검색·미리보기 봇은 한국어 주소에 그대로 남는다.
 * 선택이 바뀔 수 있으므로 브라우저가 기억하지 않는 307을 쓴다.
 */
export function getLocaleRedirects() {
  return getTranslatedPaths().flatMap(([ko, en]) => {
    const rule = { source: encodeURI(ko), destination: encodeURI(en), permanent: false };
    return [
      { ...rule, has: [{ type: 'cookie', key: LOCALE_COOKIE, value: 'en' }] },
      {
        ...rule,
        has: [{ type: 'header', key: 'accept-language' }],
        missing: [
          { type: 'cookie', key: LOCALE_COOKIE },
          { type: 'header', key: 'accept-language', value: '([kK][oO]|\\*).*' },
        ],
      },
    ];
  });
}
