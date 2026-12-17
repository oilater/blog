import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { localePath, localizeTag } from './i18n.mjs';
import type { Locale } from './messages';
import { OBSIDIAN_IMAGE_PATTERN, resolveAttachment } from './obsidian-attachments.mjs';
import { readTranslation } from './translations.mjs';

export interface PostMetadata {
  title: string;
  date: string | Date;
  slug: string;
  /** 확장자를 뺀 원문 파일 이름 */
  name: string;
  href: string;
  /** 폴더 이름. 언어와 상관없이 같은 값이다. */
  tag?: string;
  tagLabel?: string;
  description: string;
  thumbnail?: string;
  icon?: string;
  /** 요청한 언어의 번역이 없어 한국어 원문으로 연결되는 글 */
  untranslated?: boolean;
}

const postsDirectory = path.join(process.cwd(), 'posts');
const LAST_TAGS = ['LeetCode'];
const fencedCode = /^(?: {0,3})(```+|~~~+)[^\n]*\n[\s\S]*?^ {0,3}\1[\t ]*(?:\n|$)/gm;
const markdownImage =
  /(?<![\\!])!\[(?:\\.|\[lcp\]|[^\]\\])*\]\((?:<([^>\n]+)>|([^\s)]+))(?:[\t ]+["'][^\n]*?["'])?[\t ]*\)/g;

// 로컬 개발 중에는 작성 중인 글도 미리볼 수 있게 노출한다.
const SHOW_DRAFTS = process.env.NODE_ENV === 'development';

/** `draft: true`이거나 `date`가 없는 글은 아직 배포하지 않는다. */
function isPublished(data: Record<string, unknown>) {
  return data.draft !== true && Boolean(data.date);
}

function getTagDirectories(): string[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }
  return fs
    .readdirSync(postsDirectory, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.'))
    .map((entry) => entry.name)
    .sort()
    .sort((a, b) => {
      const aLast = LAST_TAGS.includes(a) ? 1 : 0;
      const bLast = LAST_TAGS.includes(b) ? 1 : 0;
      return aLast - bLast;
    });
}

function readPost(filePath: string, fileName: string, tag?: string): PostMetadata | null {
  const { data, content } = matter(fs.readFileSync(filePath, 'utf8'));
  if (!SHOW_DRAFTS && !isPublished(data)) return null;

  const name = fileName.replace(/\.md$/, '');
  const slug = tag ? `${tag}/${name}` : name;
  return {
    title: data.title || name,
    date: data.date || fs.statSync(filePath).birthtime,
    slug,
    name,
    href: `/posts/${slug}`,
    tag,
    tagLabel: tag,
    description: data.description || getExcerpt(content),
    thumbnail: data.thumbnail || data.poster || findPostThumbnail(content),
    icon: data.icon,
  };
}

function findPostThumbnail(markdown: string) {
  const content = markdown.replace(fencedCode, '');
  const embeds = [...content.matchAll(OBSIDIAN_IMAGE_PATTERN), ...content.matchAll(markdownImage)].sort(
    (a, b) => a.index - b.index,
  );

  for (const match of embeds) {
    if (match[0].startsWith('![[') && match.length === 2) {
      const target = match[1]?.split('|')[0];
      const image = target && resolveAttachment(target);
      if (image) return image.src;
      continue;
    }

    const src = match[1] ?? match[2];
    if (!src?.startsWith('/posts/')) continue;
    const relative = src.slice(1);
    if (relative.split('/').some((part) => !part || part === '..' || part === '.')) continue;
    if (fs.existsSync(path.join(process.cwd(), 'public', relative))) return src;
  }
}

/** 한국어 글 정보에 영어 번역을 덮어쓴다. 날짜, 아이콘, 썸네일은 원문 것을 그대로 쓴다. */
function toEnglish(post: PostMetadata): PostMetadata {
  if (!post.tag) return { ...post, untranslated: true };

  const tag = localizeTag('en', post.tag);
  const translation = readTranslation(post.tag, post.name);
  if (!translation) return { ...post, tagLabel: tag.label, untranslated: true };

  const slug = `${tag.slug}/${translation.slug}`;
  return {
    ...post,
    title: translation.data.title,
    slug,
    href: localePath('en', `/posts/${slug}`),
    tagLabel: tag.label,
    description: translation.data.description || getExcerpt(translation.content),
  };
}

/** 영어 목록에서는 번역된 글을 먼저, 아직 한국어뿐인 글을 뒤에 둔다. */
export function getAllPosts(locale: Locale = 'ko'): PostMetadata[] {
  const posts = getKoreanPosts();
  if (locale === 'ko') return posts;

  return posts.map(toEnglish).sort((a, b) => Number(a.untranslated ?? false) - Number(b.untranslated ?? false));
}

function getKoreanPosts(): PostMetadata[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  const posts: PostMetadata[] = [];
  const push = (post: PostMetadata | null) => {
    if (post) posts.push(post);
  };

  for (const file of fs.readdirSync(postsDirectory, { withFileTypes: true })) {
    if (file.isFile() && file.name.endsWith('.md')) {
      push(readPost(path.join(postsDirectory, file.name), file.name));
    }
  }

  for (const tag of getTagDirectories()) {
    const tagDir = path.join(postsDirectory, tag);
    for (const file of fs.readdirSync(tagDir)) {
      if (file.endsWith('.md')) {
        push(readPost(path.join(tagDir, file), file, tag));
      }
    }
  }

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

/** 공개된 글이 하나 이상 있는 태그만 반환한다. */
export function getAllTags(locale: Locale = 'ko') {
  const tagsWithPosts = new Set(getKoreanPosts().map((post) => post.tag));
  return getTagDirectories()
    .filter((tag) => tagsWithPosts.has(tag))
    .map((tag) => {
      const { slug, label } = localizeTag(locale, tag);
      return { tag, slug, label, href: localePath(locale, `/posts/${slug}`) };
    });
}

/** URL 파라미터(인코딩된 상태)로 글을 찾는다. 본문과 제목은 언어에 맞추고, 나머지 frontmatter는 원문을 따른다. */
export function getPost(locale: Locale, tagParam: string, slugParam: string) {
  const slug = `${decodeURIComponent(tagParam)}/${decodeURIComponent(slugParam)}`;
  const post = getAllPosts(locale).find((item) => item.slug === slug && !item.untranslated);
  if (!post?.tag) return null;

  const { content, data } = matter(fs.readFileSync(path.join(postsDirectory, post.tag, `${post.name}.md`), 'utf8'));
  const translation = readTranslation(post.tag, post.name);
  const enTag = localizeTag('en', post.tag).slug;

  return {
    post,
    content: locale === 'en' && translation ? translation.content : content,
    data,
    hrefs: {
      ko: `/posts/${post.tag}/${post.name}`,
      en: translation ? localePath('en', `/posts/${enTag}/${translation.slug}`) : undefined,
    },
  };
}

/** 마크다운 본문에서 첫 문단을 평문으로 뽑아 설명문으로 쓴다. */
export function getExcerpt(markdown: string, maxLength = 150): string {
  const text = markdown
    .replace(fencedCode, '')
    .replace(OBSIDIAN_IMAGE_PATTERN, '')
    .replace(markdownImage, '')
    .split(/\n\s*\n/)
    .filter((block) => !/^\s*(#|\||---|<|>\s*\[!)/.test(block))
    .map((block) =>
      block
        .replace(/<[^>]+>/g, '')
        .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/^\s{0,3}>\s*/gm, '')
        .replace(/^\s{0,3}([-*+]|\d+\.)\s+/gm, '')
        .replace(/[*_`~]/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    .find((block) => block.length >= 20);

  if (!text) return '';
  return text.length > maxLength ? `${text.slice(0, maxLength).replace(/\s+\S*$/, '')}…` : text;
}

/** 같은 태그 안에서 바로 이전(더 오래된) 글과 다음(더 최신) 글을 찾는다. */
export function getAdjacentPosts(locale: Locale, current: PostMetadata) {
  const posts = getAllPosts(locale).filter((post) => post.tag === current.tag && !post.untranslated);
  const index = posts.findIndex((post) => post.slug === current.slug);
  if (index === -1) return { prev: null, next: null };

  return {
    prev: posts[index + 1] ?? null,
    next: posts[index - 1] ?? null,
  };
}

export function getPostsByTag(locale: Locale, tag: string): PostMetadata[] {
  return getAllPosts(locale).filter((post) => post.tag === tag);
}
