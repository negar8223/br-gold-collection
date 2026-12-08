import type { Metadata } from 'next';
import localFont from 'next/font/local';

import './globals.css';

import { ThemeProvider } from '@/theme/theme-provider';

const iranSans = localFont({
  src: [
    { path: '../../public/fonts/IRANSansXV.woff2', weight: '100 900', style: 'normal' },
    { path: '../../public/fonts/IRANSansXV.woff', weight: '100 900', style: 'normal' },
  ],
  variable: '--font-iransans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Br gold collection',
  description: 'پنل مدیریت',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={iranSans.variable}>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
