import '#/app/global.css';
import { Analytics } from '@vercel/analytics/react';
import type { ReactNode } from 'react';
import { GoogleAnalyticsLoader } from '#/components/GoogleAnalyticsLoader';
import { HIDE_ANNOUNCEMENT_SCRIPT } from '#/lib/announcement';
import { type Locale, messages } from '#/lib/messages';
import { Footer } from '#components/Footer';
import { Header } from '#components/Header';
import { I18nProvider } from '#components/I18nProvider';
import { SectionContainer } from '#components/SectionContainer';
import { ThemeProvider } from '#components/ThemeProvider';

/** 언어마다 `<html lang>`이 달라서 루트 레이아웃을 둘로 나누고, 내용은 여기서 공유한다. */
export function RootDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} suppressHydrationWarning>
      {/* biome-ignore lint/style/noHeadElement: 루트 레이아웃에서만 쓰는 App Router 문서 골격이다. */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: HIDE_ANNOUNCEMENT_SCRIPT }} />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>
        <I18nProvider locale={locale} t={messages[locale]}>
          <ThemeProvider>
            <Header locale={locale} />
            <SectionContainer>
              {children}
              <Footer />
            </SectionContainer>
          </ThemeProvider>
        </I18nProvider>
        <Analytics />
        <GoogleAnalyticsLoader />
      </body>
    </html>
  );
}
