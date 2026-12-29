import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Sora } from 'next/font/google';
import './globals.css';
import { Toaster } from 'sonner';
import { TooltipProvider } from '@/components/ui/tooltip';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const sora = Sora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sora',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Dasari Sriharikrishna | Frontend Engineer | React.js & Next.js',
  description:
    'Frontend Engineer with 2+ years of experience building modern web applications, enterprise dashboards, and scalable SaaS interfaces using React, Next.js, and TypeScript.',
  keywords: [
    'Frontend Engineer',
    'Product Engineer',
    'React.js Developer',
    'Next.js Developer',
    'TypeScript',
    'Tailwind CSS',
    'Enterprise SaaS',
    'Admin Dashboards',
    'Dasari Sriharikrishna',
  ],
  authors: [{ name: 'Dasari Sriharikrishna' }],
  creator: 'Dasari Sriharikrishna',
  metadataBase: new URL('https://dskh-portfolio.netlify.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://dskh-portfolio.netlify.app',
    title: 'Dasari Sriharikrishna | Frontend Engineer | React.js & Next.js',
    description:
      'Frontend Engineer with 2+ years of experience building modern web applications, enterprise dashboards, and scalable SaaS interfaces using React, Next.js, and TypeScript.',
    siteName: 'Dasari Sriharikrishna',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dasari Sriharikrishna | Frontend Engineer | React.js & Next.js',
    description:
      'Frontend Engineer with 2+ years of experience building modern web applications, enterprise dashboards, and scalable SaaS interfaces using React, Next.js, and TypeScript.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
};

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { AmbientEffects } from '@/components/shared/AmbientEffects';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${jetbrainsMono.variable} ${sora.variable}`}
    >
      <body className="font-sans antialiased relative">
        <TooltipProvider>
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                color: 'hsl(var(--foreground))',
              },
            }}
          />
          <div className="min-h-screen bg-background/50 flex flex-col relative z-0">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <AmbientEffects />
        </TooltipProvider>
      </body>
    </html>
  );
}
