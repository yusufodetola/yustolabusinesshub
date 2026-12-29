import site from '@/content/site.json';

export const siteUrl = process.env.SITE_URL || site.url;

export function metadata(title = site.title, description = site.description, path = '/') {
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, type: 'website' },
    robots: site.launched ? { index: true, follow: true } : { index: false, follow: false },
  };
}
export default site;
