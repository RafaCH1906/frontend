import transpileModules from 'next-transpile-modules';

/** @type {import('next').NextConfig} */
const withTM = transpileModules(['mobile']);

const nextConfig = withTM({
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  turbopack: {},
  webpack(config) {
    config.resolve = config.resolve || {};
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      'react-native$': 'react-native-web',
    };
    config.resolve.extensions = [
      '.web.ts',
      '.web.tsx',
      '.web.js',
      ...(config.resolve.extensions || []),
    ];
    return config;
  },
});

export default nextConfig;
