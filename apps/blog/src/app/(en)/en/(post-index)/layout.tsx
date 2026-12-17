import { PostIndex } from '#/app/posts/PostIndex';

export default function PostIndexLayout({ children }: { children: React.ReactNode }) {
  return <PostIndex locale="en">{children}</PostIndex>;
}
