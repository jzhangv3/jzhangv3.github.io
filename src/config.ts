import type { MetadataType, SiteType } from './types';

export const SITE: SiteType = {
  name: 'Jimmy Zhang',
  site: 'https://jzhangv3.github.io',
  base: '/',
  trailingSlash: 'ignore',
  googleSiteVerificationId: 'nhFnsxuJEp2EbNpu9vOhwXSPMiDB6UAM0qiaVXuU3ow',
  googleAnalytics: null,
  date: new Date().toISOString().slice(0, 10),
};

export const METADATA: MetadataType = {
  title: SITE.name,
  author: 'Jimmy Zhang',
  useTitleTemplate: true,
  description: 'Personal Website of Jimmy Zhang | Frontend Software Engineer based in Maryland, USA',
  keywords: ['Jimmy Zhang', 'Software Engineer', 'Frontend Development', 'Web Development', 'Astro', 'Svelte'],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    site_name: SITE.name,
    locale: 'en_US',
    images: [
      {
        url: `${SITE.site}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'Jimmy Zhang, Frontend Software Engineer',
      },
    ],
    type: 'website',
  },
};
