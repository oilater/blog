import withBundleAnalyzerPkg from '@next/bundle-analyzer';
import { createVanillaExtractPlugin } from '@vanilla-extract/next-plugin';
import { getLocaleRedirects } from './src/lib/translations.mjs';

const withBundleAnalyzer = withBundleAnalyzerPkg({
  enabled: process.env.ANALYZE === 'true',
});

const withVanillaExtract = createVanillaExtractPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  turbopack: {},
  experimental: { globalNotFound: true },
  async redirects() {
    return [
      {
        source: encodeURI('/posts/개발/요청이의-대모험'),
        destination: encodeURI('/posts/웹 소설/요청이의-대모험'),
        permanent: true,
      },
      ...getLocaleRedirects(),
    ];
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [680, 750, 1080],
    imageSizes: [72, 144],
    qualities: [75, 80],
  },
};

export default withBundleAnalyzer(withVanillaExtract(nextConfig));
