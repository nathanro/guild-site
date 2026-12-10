import './globals.css';
import { Inter, Instrument_Serif, JetBrains_Mono } from 'next/font/google';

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
  title: 'PubliExpert AI Biz — Tools, Training & Community',
  description:
    'Your AI Biz — All-in-One: professional AI tools, training, and private community for entrepreneurs.',
  keywords:
    'AI, automation, GHL, Followr, Answerly, community, entrepreneurship, AI Biz',
  openGraph: {
    title: 'PubliExpert AI Biz',
    description:
      'Your AI Biz — All-in-One: tools, training, and community for entrepreneurs building with AI.',
    url: 'https://guild.publiexpert.com',
    siteName: 'PubliExpert AI Biz',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PubliExpert AI Biz',
    description:
      'Your AI Biz — All-in-One: tools, training, and community.',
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