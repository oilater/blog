import { LCP_ATTACHMENT_LABEL, OBSIDIAN_IMAGE_PATTERN, resolveAttachment } from './obsidian-attachments.mjs';

const LCP_IMAGE_PATTERN = /!\[([^\]]*\[lcp\][^\]]*)\]\(([^)\s]+)\)/;

export function findLcpImageSrc(markdownContent: string): string | null {
  const match = markdownContent.match(LCP_IMAGE_PATTERN);
  for (const embed of markdownContent.matchAll(OBSIDIAN_IMAGE_PATTERN)) {
    if (embed.index >= (match?.index ?? Infinity)) break;
    const [target, label] = (embed[1] ?? '').split('|');
    if (!target || label?.trim() !== LCP_ATTACHMENT_LABEL) continue;
    const image = resolveAttachment(target);
    if (image) return image.src;
  }
  return match?.[2] ?? null;
}
