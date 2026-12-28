import type { NextConfig } from 'next';

/**
 * Next.js runs on the Node.js runtime (not static export) so Route Handlers,
 * Server Actions and Prisma can run inside Docker.
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  agentRules: false,
  serverExternalPackages: ['@prisma/client', 'bullmq', 'ioredis'],
  typescript: {
    // Type errors must fail the production build.
    ignoreBuildErrors: false,
  },
};

export default nextConfig;
