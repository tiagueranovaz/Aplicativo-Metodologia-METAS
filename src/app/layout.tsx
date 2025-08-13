import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import Script from 'next/script';
import { AuthProvider } from '@/contexts/auth-context';
import { ThemeProvider } from '@/components/theme-provider';
import ServiceWorkerRegistrar from '@/components/service-worker-registrar';

export const metadata: Metadata = {
  title: 'Metodologia M.E.T.A.S',
  description: 'Alcance seus objetivos com micro metas e motivação diária.',
  manifest: '/manifest.json',
  icons: {
    icon: 'https://placehold.co/192x192.png',
    apple: 'https://placehold.co/192x192.png',
  },
  openGraph: {
    title: 'Metodologia M.E.T.A.S',
    description: 'Alcance seus objetivos com micro metas e motivação diária.',
    type: 'website',
    images: [
      {
        url: 'https://placehold.co/1200x630.png',
        width: 1200,
        height: 630,
        alt: 'Metodologia M.E.T.A.S - Alcance seus objetivos',
      },
    ],
    siteName: 'Metodologia M.E.T.A.S',
  },
};

export const viewport: Viewport = {
  themeColor: '#1A2E66',
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const publisherId = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID;

  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AuthProvider>
            <ServiceWorkerRegistrar />
            {children}
            <Toaster />
          </AuthProvider>
        </ThemeProvider>
        {publisherId && publisherId !== 'CHANGE_ME' && (
          <Script
            id="adsense-script"
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisherId}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
