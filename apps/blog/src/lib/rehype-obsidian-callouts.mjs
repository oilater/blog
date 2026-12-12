import { visit } from 'unist-util-visit';

const marker = /^\[!([a-z][\w-]*)\]([+-]?)(?=[ \t\n\u00a0]|$)[ \t]*/i;
const calloutTypes = {
  abstract: { color: 'summary', icon: '≡' },
  example: { color: 'example', icon: '◇' },
  info: { color: 'info', icon: 'ⓘ' },
  note: { color: 'note', icon: '✎' },
  success: { color: 'success', icon: '✓' },
  summary: { color: 'summary', icon: '≡' },
  tip: { color: 'success', icon: '✦' },
  warning: { color: 'warning', icon: '⚠' },
};

export function rehypeObsidianCallouts() {
  return (tree, file) => {
    const source = String(file.value);

    visit(tree, { type: 'element', tagName: 'blockquote' }, (node) => {
      const firstBlock = node.children.find((child) => child.type !== 'text' || child.value.trim());
      const firstText = firstBlock?.children?.[0];
      if (firstBlock?.tagName !== 'p' || firstText?.type !== 'text') return;

      const match = marker.exec(firstText.value);
      const start = firstText.position?.start.offset;
      if (!match || (start !== undefined && !marker.test(source.slice(start)))) return;

      const type = match[1].toLowerCase();
      const { color, icon } = Object.hasOwn(calloutTypes, type) ? calloutTypes[type] : calloutTypes.note;
      const fold = match[2];
      const label = type[0].toUpperCase() + type.slice(1);
      const title = [];
      const paragraph = [
        { ...firstText, value: firstText.value.slice(match[0].length) },
        ...firstBlock.children.slice(1),
      ];
      const body = [];
      let inTitle = true;

      for (const child of paragraph) {
        if (!inTitle) {
          body.push(child);
        } else if (child.tagName === 'br') {
          inTitle = false;
        } else if (child.type === 'text' && child.value.includes('\n')) {
          const newline = child.value.indexOf('\n');
          title.push({ ...child, value: child.value.slice(0, newline) });
          body.push({ ...child, value: child.value.slice(newline + 1) });
          inTitle = false;
        } else {
          title.push(child);
        }
      }

      const hasTitle = title.some((child) => child.type !== 'text' || child.value.trim());
      const isExplicitlyBlank = !hasTitle && title.some((child) => child.value?.includes('\u00a0'));
      const heading = hasTitle ? title : isExplicitlyBlank ? [] : [{ type: 'text', value: label }];
      const content = node.children.filter((child) => child !== firstBlock);
      if (body.some((child) => child.type !== 'text' || child.value.trim())) {
        content.unshift({ ...firstBlock, children: body });
      }

      node.tagName = fold ? 'details' : 'aside';
      node.properties = {
        ...node.properties,
        className: ['markdown-callout', `markdown-callout--${color}`],
        ...(fold === '+' ? { open: true } : {}),
      };
      node.children = [
        {
          type: 'element',
          tagName: fold ? 'summary' : 'div',
          properties: { className: ['markdown-callout-title'], ...(isExplicitlyBlank ? { ariaLabel: label } : {}) },
          children: [
            {
              type: 'element',
              tagName: 'span',
              properties: { className: ['markdown-callout-icon'], ariaHidden: 'true' },
              children: [{ type: 'text', value: icon }],
            },
            ...(heading.length ? [{ type: 'element', tagName: 'span', properties: {}, children: heading }] : []),
          ],
        },
        { type: 'element', tagName: 'div', properties: { className: ['markdown-callout-body'] }, children: content },
      ];
    });
  };
}
