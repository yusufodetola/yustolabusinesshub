import pages from '@/content/pages.json';
import { siteUrl } from '@/lib/site';

export default function sitemap() {
  return ['/', ...pages.map((p) => `/${p.slug}`)].map((path) => ({ url: new URL(path, siteUrl).href }));
}
