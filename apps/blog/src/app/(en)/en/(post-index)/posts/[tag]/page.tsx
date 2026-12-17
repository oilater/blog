import { getTagMetadata, getTagParams, TagPage, type TagPageProps } from '#/app/posts/TagPage';

export const dynamicParams = false;

export const generateStaticParams = () => getTagParams('en');
export const generateMetadata = ({ params }: TagPageProps) => getTagMetadata('en', params);

export default function Page({ params }: TagPageProps) {
  return <TagPage locale="en" params={params} />;
}
