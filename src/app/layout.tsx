import type { Metadata } from 'next';
import { Cairo } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { AppProvider } from '@/lib/store';
import { I18nProvider } from '@/lib/i18n';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-cairo',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Africano Shop — trust-first electronics marketplace',
  description:
    'A marketplace for new and used electronics in Egypt: a verified device passport on every listing, 48-hour escrow, and a fair price meter.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className="flex min-h-screen flex-col bg-canvas font-cairo text-ink antialiased">
        <I18nProvider>
          <AppProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </AppProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
