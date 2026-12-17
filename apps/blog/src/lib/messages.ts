export type Locale = 'ko' | 'en';

const ko = {
  nav: { posts: '글', about: '소개', language: '언어 선택' },
  theme: '테마 바꾸기',
  list: {
    all: '전체',
    categories: '게시글 카테고리',
    countOne: '개의 글',
    countOther: '개의 글',
    view: '게시글 보기 방식',
    viewList: '목록형',
    viewCards: '카드형',
    empty: '아직 작성된 포스트가 없어요 🥲',
    untranslated: '',
  },
  post: { prev: '← 이전 글', next: '다음 글 →', adjacent: '이전 글과 다음 글', toc: '목차' },
  code: { label: '코드 복사', idle: '복사', copied: '복사됨', failed: '실패', done: '코드를 복사했어요' },
  collapsible: { open: '자세히 보기', close: '접기' },
};

export type Messages = typeof ko;

const en: Messages = {
  nav: { posts: 'Posts', about: 'About', language: 'Choose language' },
  theme: 'Toggle theme',
  list: {
    all: 'All',
    categories: 'Post categories',
    countOne: ' post',
    countOther: ' posts',
    view: 'Post layout',
    viewList: 'List view',
    viewCards: 'Card view',
    empty: 'No posts yet 🥲',
    untranslated: 'In Korean',
  },
  post: { prev: '← Previous', next: 'Next →', adjacent: 'Previous and next posts', toc: 'Contents' },
  code: { label: 'Copy code', idle: 'Copy', copied: 'Copied', failed: 'Failed', done: 'Code copied' },
  collapsible: { open: 'Show more', close: 'Show less' },
};

export const messages: Record<Locale, Messages> = { ko, en };
