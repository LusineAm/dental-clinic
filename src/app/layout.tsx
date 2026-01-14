import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Your Dental Care – Family Dentist in San Francisco',
  description:
    'Top-rated family dentistry in San Francisco. General, cosmetic, and emergency dental care. Call (408) 555-0191 to book your appointment today.',
  metadataBase: new URL('https://www.dentalcare-demo.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Your Dental Care – Gentle Family Dentistry',
    description:
      'Accepting new patients in San Francisco. Modern care, warm environment.',
    images: ['/og-image.jpg'], // TODO: Add real OG image to public folder
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
