import { SITE } from '~config';

const BASE_PATHNAME = SITE.base || '/';

/**
 * Trims whitespace or a specified character from the beginning and end of a string.
 * @internal Used internally by `trimSlash`.
 */
export const trim = (str = '', ch?: string) => {
  let start = 0,
    end = str.length || 0;
  while (start < end && (ch ? str[start] === ch : str[start] === ' ')) start++;
  while (end > start && (ch ? str[end - 1] === ch : str[end - 1] === ' ')) end--;
  return start > 0 || end < str.length ? str.substring(start, end) : str;
};

/**
 * Strips leading and trailing slashes from a path segment.
 * @example trimSlash('/blog/post/') // 'blog/post'
 */
export const trimSlash = (s: string) => trim(trim(s, '/'));

/**
 * Joins path segments cleanly and enforces `SITE.trailingSlash`.
 * @internal Used internally by `getPermalink`.
 */
const createPath = (...params: string[]) => {
  const paths = params
    .map((el) => trimSlash(el))
    .filter((el) => !!el)
    .join('/');
  return '/' + paths + (SITE.trailingSlash === 'always' && paths ? '/' : '');
};

/**
 * Converts raw titles or text into URL-safe slugs (lowercase, ASCII, hyphenated).
 * @usage Use in `getStaticPaths` or when normalizing CMS/user-generated strings into clean URL segments.
 * @example cleanSlug('Hello World! 2026') // 'hello-world-2026'
 */
export const cleanSlug = (text = '') =>
  trimSlash(text)
    .split('/')
    .map((slug) =>
      slug
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9 -]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
    )
    .join('/');

/**
 * Generates a full absolute URL (`https://...` in prod, `http://localhost:4321` in dev).
 * @usage Use in `<head>` for `<link rel="canonical">`, `og:url`, `og:image`, RSS feeds, sitemaps, and share buttons. Do NOT use for internal `<a>` tags.
 * @example getCanonical('/about') // 'https://yourdomain.com'
 */
export const getCanonical = (path = ''): string => {
  const base = import.meta.env.DEV ? 'http://localhost:4321' : SITE.site;
  const url = new URL(path, base);

  if (path && url.pathname !== '/') {
    if (SITE.trailingSlash === 'never' && url.pathname.endsWith('/')) {
      url.pathname = url.pathname.slice(0, -1);
    } else if (SITE.trailingSlash === 'always' && !url.pathname.endsWith('/')) {
      url.pathname += '/';
    }
  }

  return String(url);
};

/**
 * Generates a relative internal path with `SITE.base` and `SITE.trailingSlash` applied.
 * `ignore` leaves non-home paths without a forced trailing slash.
 * Automatically ignores external URLs, `#anchors`, `mailto:`, and `tel:` links.
 * @usage Use for internal `<a>` tags, nav menus, breadcrumbs, and buttons. Do NOT use for `<link rel="canonical">` or Vite-imported `src/assets/`.
 * @example getPermalink('blog/my-post') // '/blog/my-post' when trailingSlash is 'ignore'
 */
export const getPermalink = (slug = '', type: 'page' | 'home' = 'page'): string => {
  if (/^(https?:\/\/|:\/\/|\/\/|#|mailto:|tel:|javascript:)/.test(slug)) {
    return slug;
  }

  const suffixIndex = slug.search(/[?#]/);
  const path = suffixIndex < 0 ? slug : slug.slice(0, suffixIndex);
  const suffix = suffixIndex < 0 ? '' : slug.slice(suffixIndex);
  const permalink = type === 'home' ? '/' : createPath(path);
  const resolvedPath = createPath(BASE_PATHNAME, permalink);
  const isHome = type === 'home' || path === '' || path === '/';
  return (isHome && !resolvedPath.endsWith('/') ? `${resolvedPath}/` : resolvedPath) + suffix;
};

/**
 * Shorthand for getting the site's root home URL with `SITE.base` applied.
 * @usage Use for navbar brand/logo links and "Back to Home" buttons.
 * @example getHomePermalink() // '/' (or '/subpath/' if SITE.base is set)
 */
export const getHomePermalink = (): string => getPermalink('/');

/**
 * Generates a root-relative URL for an unprocessed static file in `public/`, including `SITE.base`.
 * @usage Use ONLY for files inside `public/` (e.g., `'/sitemap-index.xml'`). Do NOT use for `src/assets/` (import those directly instead).
 * @example getPublic('sitemap-index.xml') // '/sitemap-index.xml' (or '/subpath/sitemap-index.xml' if SITE.base is set)
 */
export const getPublic = (path: string): string =>
  '/' +
  [BASE_PATHNAME, path]
    .map((el) => trimSlash(el))
    .filter((el) => !!el)
    .join('/');
