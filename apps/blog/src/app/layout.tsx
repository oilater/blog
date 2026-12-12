import './global.css';
import { Analytics } from '@vercel/analytics/react';
import type { Metadata } from 'next';
import { GoogleAnalyticsLoader } from '#/components/GoogleAnalyticsLoader';
import { HIDE_ANNOUNCEMENT_SCRIPT } from '#/lib/announcement';
import { Footer } from '#components/Footer';
import { Header } from '#components/Header';
import { SectionContainer } from '#components/SectionContainer';
import { ThemeProvider } from '#components/ThemeProvider';
import { BlogConfig } from '#constants/config';

export const metadata: Metadata = {
  title: {
    default: BlogConfig.title,
    template: `%s | ${BlogConfig.title}`,
  },
  description: BlogConfig.description,
  openGraph: {
    type: 'website',
    siteName: BlogConfig.title,
    title: BlogConfig.title,
    description: BlogConfig.description,
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
  },
  keywords: BlogConfig.keywords,
  authors: [{ name: BlogConfig.author.name }],
  creator: BlogConfig.author.name,
  publisher: BlogConfig.author.name,
  metadataBase: new URL(BlogConfig.url),
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  icons: {
    icon: '/favicon/favicon.ico',
    shortcut: '/favicon/apple-touch-icon.png',
    apple: '/favicon/apple-touch-icon.png',
    other: {
      url: '/favicon/favicon.ico',
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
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
        <ThemeProvider>
          <Header />
          <SectionContainer>
            {children}
            <Footer />
          </SectionContainer>
        </ThemeProvider>
        <Analytics />
        <GoogleAnalyticsLoader />
      </body>
    </html>
  );
}
