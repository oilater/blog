import { getPostMetadata, getPostParams, PostPage, type PostPageProps } from '#/app/posts/PostPage';

export const dynamicParams = false;

export const generateStaticParams = () => getPostParams('ko');
export const generateMetadata = ({ params }: PostPageProps) => getPostMetadata('ko', params);

export default function Page({ params }: PostPageProps) {
  return <PostPage locale="ko" params={params} />;
}
