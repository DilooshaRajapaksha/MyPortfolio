import './globals.css';
import { DM_Sans, Fraunces, JetBrains_Mono } from 'next/font/google';

const body = DM_Sans({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const display = Fraunces({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

export const metadata = {
  title: 'Diloosha Rajapaksha | Computer Science Undergraduate',
  description:
    'Portfolio of Diloosha Rajapaksha, a Computer Science undergraduate at SLIIT building full-stack, IoT and AI projects.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
