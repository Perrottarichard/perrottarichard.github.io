import '@mantine/core/styles.css';
import '@mantine/carousel/styles.css';
import './globals.css';

import React from 'react';
import type { Metadata, Viewport } from 'next';
import { ColorSchemeScript, mantineHtmlProps } from '@mantine/core';
import NavHeader from '@/components/Header/NavHeader';
import { Providers } from '@/components/Providers/Providers';

import '@fontsource/homemade-apple';

const siteUrl = 'https://perrottarichard.github.io';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Richard Perrotta — Full-Stack Engineer',
  description: 'Richard Perrotta — Full-Stack Engineer',
  keywords: [
    'Richard Perrotta',
    'Full-Stack Engineer',
    'Software Engineer',
    'React',
    'NestJS',
    'TypeScript',
    'ad-tech',
    'AI',
    'RAG',
  ],
  authors: [{ name: 'Richard Perrotta' }],
  icons: {
    icon: '/assets/mango-38.png',
    shortcut: '/assets/mango-38.png',
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: 'Richard Perrotta — Full-Stack Engineer',
    description:
      'From database to interface, I build applications and solve hard problems with code—and coffee.',
    siteName: 'Richard Perrotta',
    images: [{ url: '/assets/mecoffee.jpeg', width: 1200, height: 630, alt: 'Richard Perrotta' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Richard Perrotta — Full-Stack Engineer',
    description:
      'From database to interface, I build applications and solve hard problems with code—and coffee.',
    images: ['/assets/mecoffee.jpeg'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#141414',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript defaultColorScheme="dark" />
      </head>
      <body>
        <Providers>
          <div className="pageBackdrop" aria-hidden />
          <NavHeader />
          <main>{children}</main>
        </Providers>
      </body>
    </html>
  );
}
