import { Inter, Newsreader } from 'next/font/google';
const inter = Inter({
  subsets: ['latin'],
  variable: '--sans',
  weight: ['500', '600'],
});
const news = Newsreader({
  subsets: ['latin'],
  variable: '--serif',
  axes: ['opsz'],
});
import type { Metadata } from 'next';
import './globals.css';

import { preview } from './preview';
export const dynamic = 'force-dynamic';

export function generateMetadata(): Metadata {
  const { description } = preview();
  const title = 'Malice at the Palace';
  const image = {
    url: '/share?v=2&game=' + encodeURIComponent(description),
    width: 1200,
    height: 630,
    alt: title + ' — ' + description,
  };
  return {
    metadataBase: new URL('https://malice-at-the-palace.vercel.app'),
    title: title + ' | Basketball Schedule',
    description,
    openGraph: { title, description, type: 'website', images: [image] },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased ${inter.variable} ${news.variable}`}>
        {children}
      </body>
    </html>
  );
}
