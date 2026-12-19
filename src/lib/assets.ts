// Build-time base path, e.g. "/founding-king-portal" on a GitHub Pages project site.
// NEXT_PUBLIC_BASE_PATH is inlined by Next.js in both server and browser bundles.
export function normalizeBasePath(value: string | undefined): string {
  const trimmed = (value ?? '').trim();
  if (!trimmed || trimmed === '/') return '';
  return '/' + trimmed.replace(/^\/+|\/+$/g, '');
}

export const BASE_PATH = normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH);
export const IS_STATIC_EXPORT = process.env.NEXT_PUBLIC_STATIC_EXPORT === 'true';
export const PARTNERSHIP_ENDPOINT = (process.env.NEXT_PUBLIC_PARTNERSHIP_ENDPOINT ?? '').trim();
export const PARTNERSHIP_EMAIL = (process.env.NEXT_PUBLIC_PARTNERSHIP_EMAIL ?? '').trim();

/** Prefix a public file or API path with the site base path. External URLs pass through. */
export function asset(path: string): string {
  if (!path) return path;
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(path)) return path;
  return `${BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;
}

/** A same-site HTML route, with the trailing slash used by the static export. */
export function pagePath(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (clean === '/') return asset('/');
  const withoutSlash = clean.replace(/\/+$/, '');
  // GitHub Pages emits directory index files; the server build uses Next's routes.
  return asset(IS_STATIC_EXPORT ? `${withoutSlash}/` : withoutSlash);
}

/** Normalise pathname coming from next/navigation, which may include the base path. */
export function withoutBasePath(pathname: string): string {
  if (!BASE_PATH) return pathname;
  if (pathname === BASE_PATH) return '/';
  if (pathname.startsWith(`${BASE_PATH}/`)) return pathname.slice(BASE_PATH.length);
  return pathname;
}
