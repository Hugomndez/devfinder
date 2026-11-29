import type { Metadata, Viewport } from 'next';
import ThemeScript from '@/components/theme-script';
import { SpaceMono } from '@/fonts';
import { APP_NAME } from '@/lib/constants';

import './globals.css';

const RootLayout = ({ children }: { children: React.ReactNode }) => (
  <html lang="en" dir="ltr" data-scroll-behavior="smooth" suppressHydrationWarning>
    <body className={SpaceMono.className}>
      <ThemeScript id="theme-script" data-cfasync="false" />
      {children}
    </body>
  </html>
);

export const metadata: Metadata = {
  title: APP_NAME,
  description: 'Challenge by Frontend Mentor. Coded by @hugomndez.',
};

export const viewport: Viewport = {
  colorScheme: 'light dark',
};

export default RootLayout;
