import './globals.css';
import { AppProvider } from '@/context/AppContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { LanguageProvider } from '@/context/LanguageContext';
import { ToastProvider } from '@/components/ui/Toast';

export const metadata = {
  title: 'LexFix — Handyman Services & Emergency 24/7 Repairs',
  description: 'Book vetted artisans for Plumbing, Electrical, AC, Carpentry, Generator, Borehole, Solar, & Emergency 24/7 Repairs. Fast response & guaranteed quality.',
  keywords: 'handyman, plumbing, electrical repairs, emergency handyman, LexFix, artisan services',
  openGraph: {
    title: 'LexFix — Certified Artisans & Emergency Repairs',
    description: 'Vetted, trade-tested professionals for all home and office repairs. Emergency dispatch in 20 mins.',
    url: 'https://lexfix.app',
    siteName: 'LexFix',
    images: [
      {
        url: '/images/og-card.png',
        width: 1200,
        height: 630,
        alt: 'LexFix Handyman Services',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  manifest: '/manifest.json',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        <meta name="theme-color" content="#F5A623" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        <ThemeProvider>
          <LanguageProvider>
            <ToastProvider>
              <AppProvider>
                <div className="mobile-shell">
                  {children}
                </div>
              </AppProvider>
            </ToastProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
