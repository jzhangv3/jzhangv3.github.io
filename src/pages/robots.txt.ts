import type { APIRoute } from 'astro';

import { getCanonical, getPublic } from '~/utils/permalinks';

export const GET: APIRoute = () => {
  const sitemapUrl = getCanonical(getPublic('/sitemap-index.xml'));
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
