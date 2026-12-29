import './approved.css';
import site, { metadata as build } from '@/lib/site';

export const metadata = build();
export const viewport = { width: 'device-width', initialScale: 1 };

export default function HomeLayout({ children }) {
  return (
    <html lang={site.language}>
      <body className="header-review homepage" suppressHydrationWarning>{children}</body>
    </html>
  );
}
