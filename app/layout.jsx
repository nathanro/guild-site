import './globals.css';
import { Inter, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import { SITE_URL } from '../lib/offer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'PubliExpert AI Biz — Tools, Training & Community',
  description:
    'Your AI Biz — All-in-One: GoHighLevel, AI Employee Unlimited, training, and the AI Biz community.',
  keywords:
    'AI Biz, GoHighLevel, AI Employee, automation, community, entrepreneurship, PubliExpert',
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: 'PubliExpert AI Biz',
    description:
      'Your AI Biz — All-in-One: GoHighLevel, AI Employee Unlimited, training, and community.',
    url: SITE_URL,
    siteName: 'PubliExpert AI Biz',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'PubliExpert AI Biz — Your AI Biz All-in-One',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PubliExpert AI Biz',
    description:
      'Your AI Biz — All-in-One: GoHighLevel, AI Employee Unlimited, training, and community.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.png',
    apple: '/apple-icon.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${instrument.variable} ${jetbrains.variable} font-sans bg-ink text-cream`}
      >
        {children}
      </body>
    </html>
  );
}