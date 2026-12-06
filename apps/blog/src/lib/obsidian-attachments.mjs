import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

export const ATTACHMENT_DIR = 'attachments';
export const ATTACHMENT_PREFIX = 'posts-source/attachments/';
export const OBSIDIAN_IMAGE_PATTERN = /(?<![\\!])!\[\[([^\]\r\n]+)\]\]/g;
export const LCP_ATTACHMENT_LABEL = 'lcp';
const passthroughExtensions = new Set(['avif', 'webp', 'gif']);

/** @param {string} relativePath */
export function attachmentOutputs(relativePath) {
  const normalized = relativePath.normalize('NFC');
  const extension = normalized.split('.').at(-1)?.toLowerCase();
  if (!extension || !/\.(?:avif|webp|gif|jpe?g|png)$/i.test(normalized)) return [];

  const name = createHash('sha256').update(normalized).digest('hex').slice(0, 24);
  const formats = passthroughExtensions.has(extension) ? [extension] : ['webp', 'avif'];
  return formats.map((format) => ({
    rel: `${ATTACHMENT_DIR}/${name}.${format}`,
    format,
    passthrough: passthroughExtensions.has(extension),
  }));
}

/** @param {string} target */
export function resolveAttachment(target) {
  const vaultPath = target.trim().replace(/^\//, '');
  const attachment = vaultPath.startsWith(ATTACHMENT_PREFIX) ? vaultPath.slice(ATTACHMENT_PREFIX.length) : vaultPath;
  if (attachment.split('/').some((segment) => !segment || segment === '.' || segment === '..')) {
    return null;
  }
  const [output] = attachmentOutputs(attachment);
  if (!output || !fs.existsSync(path.join(process.cwd(), 'public', 'posts', output.rel))) {
    return null;
  }
  const filename = path.posix.basename(attachment);
  return { src: `/posts/${output.rel}`, alt: filename.slice(0, filename.lastIndexOf('.')) };
}
