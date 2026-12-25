import type { MetadataRoute } from 'next';
import { CASE_STUDIES } from '@/lib/data';
import { LANDING } from '@/lib/landing';
import { SITE_URL } from '@/lib/site';

/** Addresses only: search engines ignore priority, and a build-time date would be a false lastmod. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '',
    '/services',
    ...LANDING.map((l) => `/services/${l.slug}`),
    '/work',
    ...CASE_STUDIES.map((c) => `/work/${c.slug}`),
    '/contact',
  ].map((path) => ({ url: SITE_URL + path }));
}
