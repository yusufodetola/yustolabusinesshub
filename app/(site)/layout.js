import './site.css';
import WhatsAppButton from '@/lib/WhatsAppButton';
import site from '@/lib/site';

export const viewport = { width: 'device-width', initialScale: 1 };

export default function SiteLayout({ children }) {
  return (
    <html lang={site.language}>
      <body>
        {/* A full page load keeps the homepage styles and scripts separate. */}
        <header><a href="/">{site.name}</a><a href="/#enquiry">Contact</a></header>
        <main>{children}</main>
        <WhatsAppButton />
      </body>
    </html>
  );
}
