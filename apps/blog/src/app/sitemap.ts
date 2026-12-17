import type { MetadataRoute } from 'next';
import { BlogConfig } from '#/constants/config';
import { getAllPosts, getAllTags, getPost } from '#/lib/posts';

const toUrl = (path: string) => `${BlogConfig.url}${path === '/' ? '' : encodeURI(path)}`;

/** 언어별 주소를 각각 싣고 서로를 hreflang으로 가리키게 한다. */
function localized(paths: { ko: string; en?: string }, lastModified?: Date): MetadataRoute.Sitemap {
  const ko = toUrl(paths.ko);
  if (!paths.en) return [{ url: ko, lastModified }];

  const en = toUrl(paths.en);
  const alternates = { languages: { ko, en, 'x-default': en } };
  return [ko, en].map((url) => ({ url, lastModified, alternates }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts().filter((post) => post.tag);
  const latest = posts[0] ? new Date(posts[0].date) : new Date();
  const enTags = getAllTags('en');

  return [
    ...localized({ ko: '/', en: '/en' }, latest),
    ...localized({ ko: '/about', en: '/en/about' }),
    ...localized({ ko: '/contents/fiva' }),
    ...getAllTags().flatMap(({ tag, href }) =>
      localized({ ko: href, en: enTags.find((enTag) => enTag.tag === tag)?.href }),
    ),
    ...posts.flatMap((post) => {
      const [tag = '', slug = ''] = post.slug.split('/').map(encodeURIComponent);
      const hrefs = getPost('ko', tag, slug)?.hrefs ?? { ko: post.href };
      return localized(hrefs, new Date(post.date));
    }),
  ];
}
