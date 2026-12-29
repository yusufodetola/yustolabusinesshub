import fs from 'node:fs';
import path from 'node:path';
import Script from 'next/script';
import Window3D from '@/components/Window3D';

// The approved homepage, ported unchanged. Edit copy and links in content/homepage.html.
export default function Home() {
  const html = fs.readFileSync(path.join(process.cwd(), 'content/homepage.html'), 'utf8');
  return (
    <>
      <main dangerouslySetInnerHTML={{ __html: html }} />
      <Script src="/site.js" strategy="afterInteractive" />
      <Window3D />
    </>
  );
}
