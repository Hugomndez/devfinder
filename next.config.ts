import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  typedRoutes: true,
  reactCompiler: true,
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'avatars.githubusercontent.com' }],
  },
  logging: { fetches: { fullUrl: true, hmrRefreshes: true }, browserToTerminal: true },
  experimental: {
    inlineCss: true,
    mcpServer: true,
    turbopackRustReactCompiler: true,
    turbopackGc: true,
    turbopackLazyDynamicImports: true,
    turbopackPluginRuntimeStrategy: 'forceWorkerThreads',
    useTypeScriptCli: true,
  },
};

export default nextConfig;
