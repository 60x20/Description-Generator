import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ hostname: 'gravatar.com' }],
  },
};

export default nextConfig;
