export interface SiteType {
  name: string;
  site: string;
  base: string;
  trailingSlash: 'ignore' | 'always' | 'never';
  googleSiteVerificationId: string;
  googleAnalytics: string | null;
  date: string;
}

export interface MetadataType {
  title: string;
  useTitleTemplate: boolean;
  canonical?: string;
  description: string;
  robots: {
    index: boolean;
    follow: boolean;
  };
  openGraph: {
    site_name: string;
    images: {
      url: string;
      width: number;
      height: number;
    }[];
    type: string;
  };
}

export type Month = '01' | '02' | '03' | '04' | '05' | '06' | '07' | '08' | '09' | '10' | '11' | '12';
export type YearMonth = `${number}-${Month}`;
