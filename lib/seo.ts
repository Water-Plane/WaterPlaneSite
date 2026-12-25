import type { Metadata } from 'next';
import { CONTACT_EMAIL } from './content';
import { SITE_URL } from './site';

const OG_IMAGE = { url: '/og-image.png', width: 1200, height: 630, alt: 'WaterPlane' };

/** Complete metadata for one page. Next replaces openGraph as a whole, so each page needs all of it. */
export function pageMeta({ title, description, path, image }: { title: string; description: string; path: string; image?: string }): Metadata {
  const full = path === '/' ? title : `${title} | WaterPlane`;
  const images = [image ? { url: image, alt: title } : OG_IMAGE];
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, siteName: 'WaterPlane', locale: 'en_US', type: 'website', images },
    twitter: { card: 'summary_large_image', title: full, description, images },
  };
}

const ORG = `${SITE_URL}/#organization`;

export const siteGraph = (description: string) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': ORG,
      name: 'WaterPlane',
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      description,
      email: CONTACT_EMAIL,
      address: { '@type': 'PostalAddress', addressLocality: 'Lucknow', addressRegion: 'Uttar Pradesh', addressCountry: 'IN' },
      areaServed: 'Worldwide',
      contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: CONTACT_EMAIL, url: `${SITE_URL}/contact` },
      sameAs: ['https://www.linkedin.com/company/waterplane', 'https://www.instagram.com/waterplane.in', 'https://x.com/waterplanein'],
    },
    { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: 'WaterPlane', url: SITE_URL, publisher: { '@id': ORG } },
  ],
});

export const serviceGraph = (s: { name: string; description: string; path: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: s.name,
  serviceType: s.name,
  description: s.description,
  url: SITE_URL + s.path,
  areaServed: 'Worldwide',
  provider: { '@type': 'Organization', '@id': ORG, name: 'WaterPlane', url: SITE_URL },
});

export type Crumb = { name: string; href: string };

export const crumbGraph = (crumbs: Crumb[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: SITE_URL + c.href })),
});
