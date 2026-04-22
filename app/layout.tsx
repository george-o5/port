import type { Metadata } from 'next';
import { Inter as Geist_Sans, Playfair_Display, Space_Mono } from 'next/font/google';
import './globals.css';
import PageLoader from '@/components/molecules/PageLoader';
import Navbar from '@/components/layout/Navbar';

const geistSans = Geist_Sans({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
});

const geistMono = Space_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
  weight: ['400', '700'],
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '600', '700'],
});

export const metadata: Metadata = {
  title: {
    default: 'Kavin George - Software Engineer Portfolio',
    template: '%s | Kavin George',
  },
  description:
    'Portfolio of Kavin George, an aspiring software engineer and IT undergraduate specializing in full-stack development, blockchain applications, and data analysis.',
  keywords: [
    'Kavin George',
    'Software Engineer',
    'Full Stack Developer',
    'React',
    'Next.js',
    'Blockchain',
    'Portfolio',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable}`}>
      <body className="antialiased">
        <PageLoader />
        
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        
        <Navbar />
        
        <main id="main-content">
          {children}
        </main>
      </body>
    </html>
  );
}
