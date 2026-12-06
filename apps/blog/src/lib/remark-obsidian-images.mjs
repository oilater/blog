import { visit } from 'unist-util-visit';
import { LCP_ATTACHMENT_LABEL, OBSIDIAN_IMAGE_PATTERN, resolveAttachment } from './obsidian-attachments.mjs';

export function remarkObsidianImages() {
  return (tree, file) => {
    visit(tree, 'text', (node, index, parent) => {
      if (!parent || index === undefined || !node.value.includes('![[')) return;

      const start = node.position?.start.offset;
      const end = node.position?.end.offset;
      const raw = start === undefined || end === undefined ? '' : String(file.value).slice(start, end);
      const literalEmbeds = [...raw.matchAll(OBSIDIAN_IMAGE_PATTERN)];
      if (!literalEmbeds.length) return;

      const children = [];
      let cursor = 0;
      for (const match of node.value.matchAll(OBSIDIAN_IMAGE_PATTERN)) {
        if (!literalEmbeds.some((literal) => literal[0] === match[0])) continue;
        const [target, label] = match[1].split('|');
        const image = resolveAttachment(target);
        if (!image) continue;
        const caption = label?.trim();
        let alt = image.alt;
        if (caption === LCP_ATTACHMENT_LABEL) alt += ' [lcp]';
        else if (caption && !/^\d+(?:x\d+)?$/.test(caption)) alt = caption;
        if (match.index > cursor) {
          children.push({ type: 'text', value: node.value.slice(cursor, match.index) });
        }
        children.push({ type: 'image', url: image.src, alt });
        cursor = match.index + match[0].length;
      }
      if (!children.length) return;
      if (cursor < node.value.length) children.push({ type: 'text', value: node.value.slice(cursor) });
      parent.children.splice(index, 1, ...children);
      return index + children.length;
    });
  };
}
