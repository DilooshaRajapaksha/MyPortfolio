import './globals.css';
import { DM_Sans, Fraunces, JetBrains_Mono } from 'next/font/google';
import { siteUrl } from '../data/site';

const body = DM_Sans({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const display = Fraunces({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

const title = 'Diloosha Rajapaksha | Computer Science Undergraduate, SLIIT';
const description =
  'Portfolio of Diloosha Rajapaksha, a Computer Science undergraduate at SLIIT, Sri Lanka. Full-stack, IoT and AI projects, skills and CV.';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    'Diloosha Rajapaksha',
    'Diloosha',
    'Diloosha Rajapaksha portfolio',
    'Computer Science undergraduate',
    'SLIIT',
    'full-stack developer',
    'Sri Lanka',
  ],
  authors: [{ name: 'Diloosha Rajapaksha', url: siteUrl }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Diloosha Rajapaksha',
    title,
    description,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  robots: { index: true, follow: true },
  verification: { google: 'zLtjS2jEuPDumoTv67k3Z95J0lOorVG6o2iGEOQtCYo' },
};

// tells Google who this page is about
const personData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Diloosha Rajapaksha',
  url: siteUrl,
  image: siteUrl + '/DCR.jpg',
  jobTitle: 'Computer Science Undergraduate',
  description,
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Sri Lanka Institute of Information Technology',
  },
  address: { '@type': 'PostalAddress', addressCountry: 'LK' },
  knowsLanguage: ['English', 'Sinhala'],
  knowsAbout: ['Full-stack development', 'Embedded systems', 'IoT', 'Artificial intelligence'],
  sameAs: [
    'https://github.com/DilooshaRajapaksha',
    'https://www.linkedin.com/in/diloosha-rajapaksha',
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable} ${mono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personData) }}
        />
        {children}
      </body>
    </html>
  );
}
