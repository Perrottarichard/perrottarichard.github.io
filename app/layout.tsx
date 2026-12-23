import '@mantine/core/styles.css';
import './globals.css';

import type { Metadata, Viewport } from 'next';
import { ColorSchemeScript, mantineHtmlProps } from '@mantine/core';
import { Providers } from '@/components/Providers/Providers';
import { profile } from './portfolio';
import { startReveal } from './reveal';

const title = `${profile.name} — ${profile.headline}`;
const portrait = { url: '/assets/mecoffee.jpeg', width: 220, height: 220, alt: profile.name };

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title,
  description: profile.description,
  authors: [{ name: profile.name }],
  alternates: { canonical: profile.siteUrl },
  openGraph: {
    type: 'website',
    url: profile.siteUrl,
    title,
    description: profile.description,
    siteName: profile.name,
    images: [portrait],
  },
  twitter: {
    card: 'summary',
    title,
    description: profile.description,
    images: [portrait],
  },
};

export const viewport: Viewport = {
  themeColor: '#101211',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript forceColorScheme="dark" />
        <script dangerouslySetInnerHTML={{ __html: startReveal }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
