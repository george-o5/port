import About from '@/components/organisms/About';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
  description: 'Software Engineer with a core focus on clean architecture and RESTful API design. Proven track record of building scalable full-stack projects using Java, TypeScript, and React.',
  openGraph: {
    title: 'About - Kavin George',
    description: 'Software Engineer focused on clean architecture and RESTful API design',
    url: 'https://kavingeorge.dev/about'
  }
};

export default function AboutPage() {
  return <About />;
}
