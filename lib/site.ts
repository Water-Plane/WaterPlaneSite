/**
 * The site's public address, used for canonical links, the sitemap and structured data.
 * On a new domain, set SITE_URL in the hosting settings (or change it here).
 */
export const SITE_URL = (process.env.SITE_URL || 'https://water-plane-site.vercel.app').replace(/\/+$/, '');
