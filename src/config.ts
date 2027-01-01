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
  useTitleTemplate: true,
  description:
    '🚀 Suitable for Startups, Small Business, Sass Websites, Professional Portfolios, Marketing Websites, Landing Pages & Blogs.',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    site_name: SITE.name,
    images: [
      {
        url: '~/assets/images/default.png',
        width: 1200,
        height: 628,
      },
    ],
    type: 'website',
  },
};
