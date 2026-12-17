'use client';

import { createContext, type ReactNode, useContext } from 'react';
import type { Locale, Messages } from '#/lib/messages';

const I18nContext = createContext<{ locale: Locale; t: Messages } | null>(null);

/** 서버에서 현재 언어의 문구만 넘겨받아, 다른 언어 문구는 브라우저로 내려가지 않는다. */
export function I18nProvider({ locale, t, children }: { locale: Locale; t: Messages; children: ReactNode }) {
  return <I18nContext.Provider value={{ locale, t }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const value = useContext(I18nContext);
  if (!value) throw new Error('useI18n은 I18nProvider 안에서만 쓸 수 있습니다.');
  return value;
}
