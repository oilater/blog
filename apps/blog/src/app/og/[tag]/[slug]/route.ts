import { getPostParams, type PostPageProps } from '#/app/posts/PostPage';
import { renderPostOgImage } from '#/lib/post-og-image';

export const dynamic = 'force-static';
export const dynamicParams = false;

export const generateStaticParams = () => getPostParams('ko');
export const GET = (_request: Request, { params }: PostPageProps) => renderPostOgImage('ko', params);
