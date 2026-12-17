import { getPostMetadata, getPostParams, PostPage, type PostPageProps } from '#/app/posts/PostPage';

export const dynamicParams = false;

export const generateStaticParams = () => getPostParams('en');
export const generateMetadata = ({ params }: PostPageProps) => getPostMetadata('en', params);

export default function Page({ params }: PostPageProps) {
  return <PostPage locale="en" params={params} />;
}
