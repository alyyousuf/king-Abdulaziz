import type { Metadata } from 'next';
import type { CSSProperties, ReactNode } from 'react';
import PortalProvider from '@/components/provider';
import { Header, Footer } from '@/components/chrome';
import Panels from '@/components/panels';
import { asset } from '@/lib/assets';
import './globals.css';
import './responsive.css';
import './collections.css';
import './interactive.css';
import './project.css';

export const metadata: Metadata = {
  title: {
    default: 'بوابة الملك المؤسس | سيرة الملك عبدالعزيز',
    template: '%s | بوابة الملك المؤسس',
  },
  description:
    'منصة وطنية رقمية لحفظ وتوثيق وإحياء سيرة الملك عبدالعزيز وتاريخ تأسيس المملكة العربية السعودية للأجيال. رحلة عبر الخرائط والوثائق والمسارات التفاعلية.',
  applicationName: 'بوابة الملك المؤسس',
};

// Runs before paint so a returning English reader gets the right direction
// immediately, without making the exported page depend on server cookies.
const bootLanguage = `(function(){try{var k='founder-lang';var saved=window.localStorage.getItem(k);var lang=saved==='en'||saved==='ar'?saved:(new RegExp('(?:^|; )'+k+'=([^;]+)').exec(document.cookie)||[])[1];lang=lang==='en'?'en':'ar';document.documentElement.lang=lang;document.documentElement.dir=lang==='en'?'ltr':'rtl';}catch(e){}})();`;

// The decorative pattern is the only CSS image. Pass its base-path-aware URL
// to CSS rather than hard-coding a root-relative public path in the stylesheet.
const rootStyle = { '--motif-url': `url("${asset('/assets/images/motif.svg')}")` } as CSSProperties;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" data-scroll-behavior="smooth" style={rootStyle} suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href={asset('/assets/fonts/fonts.css')} />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href={asset('/assets/fonts/IBMPlexSansArabic400.woff2')}
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href={asset('/assets/fonts/Amiri700.woff2')}
          crossOrigin="anonymous"
        />
        <script dangerouslySetInnerHTML={{ __html: bootLanguage }} />
      </head>
      <body>
        <PortalProvider initial="ar">
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <Panels />
        </PortalProvider>
      </body>
    </html>
  );
}
