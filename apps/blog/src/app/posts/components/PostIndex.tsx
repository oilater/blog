import { Announcement } from '#/components/Announcement';
import type { PostMetadata } from '#/lib/posts';
import { PostsList } from './PostsList';
import { TagFilter } from './TagFilter';

export function PostIndex({
  posts,
  tags,
  selectedTag,
}: {
  posts: PostMetadata[];
  tags: string[];
  selectedTag?: string;
}) {
  return (
    <>
      <Announcement />
      <TagFilter tags={tags} selectedTag={selectedTag} />
      <PostsList posts={posts} />
    </>
  );
}
