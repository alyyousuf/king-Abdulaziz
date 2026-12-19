import type { NextConfig } from 'next';

function normalizeBasePath(value: string | undefined): string {
  const trimmed = (value ?? '').trim();
  if (!trimmed || trimmed === '/') return '';
  return '/' + trimmed.replace(/^\/+|\/+$/g, '');
}

// GitHub Actions sets these flags for Pages. The default `npm run build`
// remains the server build used by the live preview and API routes.
const isStaticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === 'true' || process.env.GITHUB_PAGES === 'true';

const nextConfig: NextConfig = {
  basePath: normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH),
  // Static hosts need directory-style pages; server mode keeps API paths untouched.
  trailingSlash: isStaticExport,
  images: { unoptimized: true },
  ...(isStaticExport
    ? {
        output: 'export',
        // Pages only renders the React pages. Server API handlers stay in the
        // project for the server build but are not part of the static export.
        pageExtensions: ['tsx'],
      }
    : {}),
};

export default nextConfig;
