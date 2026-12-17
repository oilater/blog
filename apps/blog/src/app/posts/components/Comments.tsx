'use client';

import Giscus from '@giscus/react';
import { useTheme } from 'next-themes';
import { useI18n } from '#/components/I18nProvider';

export function Comments({ term }: { term: string }) {
  const { resolvedTheme } = useTheme();
  const { locale } = useI18n();

  return (
    <Giscus
      repo="oilater/blog"
      repoId="R_kgDOPe3C2w"
      category="Comments"
      categoryId="DIC_kwDOPe3C284C1XJc"
      mapping="specific"
      term={term}
      strict="1"
      reactionsEnabled="1"
      emitMetadata="0"
      inputPosition="bottom"
      theme={resolvedTheme === 'dark' ? 'dark' : 'light'}
      lang={locale}
    />
  );
}
