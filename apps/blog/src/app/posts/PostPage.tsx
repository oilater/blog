import './markdown.css';
import './prism-theme.css';
import 'katex/dist/katex.min.css';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import ReactDOM from 'react-dom';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeKatex from 'rehype-katex';
import rehypePrism from 'rehype-prism-plus';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import { BlogConfig } from '#/constants/config';
import { formatDate } from '#/lib/date';
import { localePath, localizeTag } from '#/lib/i18n.mjs';
import { findLcpImageSrc } from '#/lib/lcp-image';
import type { Locale } from '#/lib/messages';
import { getAlternates, OG_LOCALE } from '#/lib/metadata';
import { getAdjacentPosts, getAllPosts, getPost, type PostMetadata } from '#/lib/posts';
import { rehypeImageSize, resolveAvifSrc } from '#/lib/rehype-image-size';
import { rehypeObsidianCallouts } from '#/lib/rehype-obsidian-callouts.mjs';
import { remarkObsidianImages } from '#/lib/remark-obsidian-images.mjs';
import { Comments } from './components/Comments';
import { PostNavigation } from './components/PostNavigation';
import { ReadingProgress } from './components/ReadingProgress';
import { Toc } from './components/Toc';
import { components } from './mdx-components';
import * as styles from './post-tag.css';

function hasHeadings(markdown: string) {
  const withoutCode = markdown.replace(/^(```|~~~)[\s\S]*?^\1/gm, '');
  return /^#{1,4} \S/m.test(withoutCode);
}

export interface PostPageProps {
  params: Promise<{ tag: string; slug: string }>;
}

export async function getPostMetadata(locale: Locale, params: PostPageProps['params']): Promise<Metadata> {
  const { tag, slug } = await params;
  const found = getPost(locale, tag, slug);
  if (!found) return {};

  const { post, data, hrefs } = found;
  const { title } = post;
  const description = post.description || BlogConfig.description[locale];
  const ogPath = post.slug.split('/').map(encodeURIComponent).join('/');
  const images = [{ url: `/og/${locale === 'en' ? 'en/' : ''}${ogPath}`, width: 1200, height: 630, alt: title }];

  return {
    title,
    description,
    alternates: getAlternates(locale, hrefs),
    openGraph: {
      type: 'article',
      url: encodeURI(post.href),
      title,
      description,
      siteName: BlogConfig.title,
      locale: OG_LOCALE[locale],
      publishedTime: data.date ? new Date(data.date).toISOString() : undefined,
      authors: [BlogConfig.author.name],
      tags: post.tagLabel ? [post.tagLabel] : undefined,
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}

function PostHeader({ post, locale }: { post: PostMetadata; locale: Locale }) {
  if (!post.tag) return null;

  return (
    <header className="markdown-header">
      <h1 className="markdown-title">{post.title}</h1>
      <div className={styles.metaRow}>
        <time className="markdown-date">{formatDate(post.date, locale)}</time>
        <Link href={localePath(locale, `/posts/${localizeTag(locale, post.tag).slug}`)} className={styles.tagLink}>
          {post.tagLabel}
        </Link>
      </div>
    </header>
  );
}

export async function PostPage({ locale, params }: PostPageProps & { locale: Locale }) {
  const { tag, slug } = await params;
  const found = getPost(locale, tag, slug);
  if (!found) return notFound();

  const { post, content, data: frontmatter, hrefs } = found;

  if (frontmatter.poster) {
    ReactDOM.preload(frontmatter.poster, { as: 'image', fetchPriority: 'high' });
  } else {
    const lcpSrc = findLcpImageSrc(content);
    if (lcpSrc) {
      const avifSrc = await resolveAvifSrc(lcpSrc);
      ReactDOM.preload(avifSrc ?? lcpSrc, {
        as: 'image',
        fetchPriority: 'high',
        type: avifSrc ? 'image/avif' : undefined,
      });
    }
  }

  return (
    <div className="markdown-container">
      <PostHeader post={post} locale={locale} />
      <Toc enabled={hasHeadings(content)} />
      <ReadingProgress targetId="post-body" />
      <article id="post-body" className="markdown-body">
        <MDXRemote
          source={content}
          components={components}
          options={{
            mdxOptions: {
              remarkPlugins: [remarkGfm, remarkMath, remarkObsidianImages],
              rehypePlugins: [
                rehypeObsidianCallouts,
                rehypeSlug,
                [rehypeAutolinkHeadings, { behavior: 'append' }],
                rehypeKatex,
                [rehypePrism, { showLineNumbers: true, ignoreMissing: true }],
                rehypeImageSize,
              ],
            },
          }}
        />
      </article>
      <PostNavigation {...getAdjacentPosts(locale, post)} locale={locale} />
      <div className={styles.commentsContainer}>
        {/* 두 언어가 같은 댓글을 공유하도록 한국어 경로를 기준으로 삼는다. */}
        <Comments term={hrefs.ko} />
      </div>
    </div>
  );
}

export function getPostParams(locale: Locale) {
  return getAllPosts(locale)
    .filter((post) => post.tag && !post.untranslated)
    .map((post) => {
      const [tag, slug] = post.slug.split('/');
      return { tag, slug };
    });
}
