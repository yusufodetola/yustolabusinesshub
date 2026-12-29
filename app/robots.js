import site, { siteUrl } from '@/lib/site';

export default function robots() {
  return site.launched
    ? { rules: { userAgent: '*', allow: '/' }, sitemap: new URL('/sitemap.xml', siteUrl).href }
    : { rules: { userAgent: '*', disallow: '/' } };
}
