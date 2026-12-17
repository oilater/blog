import type { Metadata } from 'next';
import Link from 'next/link';
import { RootDocument } from '#components/RootDocument';
import { notFoundLinks, notFoundPage } from './layout.css';

export const metadata: Metadata = { title: '404', robots: { index: false } };

/** 루트 레이아웃이 언어별로 나뉘어 있어 404는 문서 전체를 직접 그린다. 주소만으로 언어를 알 수 없어 둘 다 적는다. */
export default function GlobalNotFound() {
  return (
    <RootDocument locale="ko">
      <main className={notFoundPage}>
        <h1>404</h1>
        <p>페이지를 찾을 수 없어요.</p>
        <p lang="en">This page could not be found.</p>
        <p className={notFoundLinks}>
          <Link href="/">홈으로</Link>
          <Link href="/en" lang="en">
            Go home
          </Link>
        </p>
      </main>
    </RootDocument>
  );
}
