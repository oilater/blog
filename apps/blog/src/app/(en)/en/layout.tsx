import { getRootMetadata } from '#/lib/metadata';
import { RootDocument } from '#components/RootDocument';

export const metadata = getRootMetadata('en');

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
