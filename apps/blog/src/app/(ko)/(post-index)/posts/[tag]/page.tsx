import { getTagMetadata, getTagParams, TagPage, type TagPageProps } from '#/app/posts/TagPage';

export const dynamicParams = false;

export const generateStaticParams = () => getTagParams('ko');
export const generateMetadata = ({ params }: TagPageProps) => getTagMetadata('ko', params);

export default function Page({ params }: TagPageProps) {
  return <TagPage locale="ko" params={params} />;
}
