import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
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
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans bg-bg-primary text-text-primary antialiased">
        {/* Skip to content for accessibility */}
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-40 bg-bg-primary/95 backdrop-blur-xl border-b border-border-primary">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              {/* Brand */}
              <a href="/" className="text-xl font-bold tracking-tight hover:text-accent-primary">
                Kavin George
              </a>
              
              {/* Nav Links */}
              <ul className="flex items-center gap-8">
                <li>
                  <a href="/" className="text-sm font-medium text-text-muted hover:text-text-primary">
                    Home
                  </a>
                </li>
                <li>
                  <a href="/about" className="text-sm font-medium text-text-muted hover:text-text-primary">
                    About
                  </a>
                </li>
                <li>
                  <a href="/projects" className="text-sm font-medium text-text-muted hover:text-text-primary">
                    Projects
                  </a>
                </li>
                <li>
                  <a href="/experience" className="text-sm font-medium text-text-muted hover:text-text-primary">
                    Experience
                  </a>
                </li>
                <li>
                  <a href="/contact" className="text-sm font-medium text-text-muted hover:text-text-primary">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </nav>
        
        {/* Main Content */}
        <main id="main-content" className="pt-20">
          {children}
        </main>
      </body>
    </html>
  );
}
