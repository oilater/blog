import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { formatDate } from './date';
import { findLcpImageSrc } from './lcp-image';
import type { Locale } from './messages';
import { OG_SIZE, renderOgImage } from './og';
import { getPost } from './posts';

/** 대표 이미지(poster → [lcp])를 공유 미리보기 규격의 JPEG로 바꾼다. WebP/AVIF는 일부 메신저에서 안 보인다. */
async function renderCoverImage(src: string) {
  if (!src.startsWith('/')) return null;

  try {
    const file = await fs.readFile(path.join(process.cwd(), 'public', decodeURI(src)));
    const jpeg = await sharp(file)
      .resize(OG_SIZE.width, OG_SIZE.height, { fit: 'cover', position: 'centre' })
      .jpeg({ quality: 82, mozjpeg: true })
      .toBuffer();

    return new Response(new Uint8Array(jpeg), { headers: { 'Content-Type': 'image/jpeg' } });
  } catch {
    return null;
  }
}

export async function renderPostOgImage(locale: Locale, params: Promise<{ tag: string; slug: string }>) {
  const { tag, slug } = await params;
  const found = getPost(locale, tag, slug);

  const coverSrc = found ? found.data.poster || findLcpImageSrc(found.content) : null;
  const cover = coverSrc ? await renderCoverImage(coverSrc) : null;
  if (cover) return cover;

  return renderOgImage({
    title: found?.post.title || decodeURIComponent(slug),
    eyebrow: `#${found?.post.tagLabel ?? decodeURIComponent(tag)}`,
    footer: found ? formatDate(found.post.date, locale) : undefined,
  });
}
