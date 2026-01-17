import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import Header from '@/components/header';
import { Toaster } from '@/components/ui/toaster';
import Footer from '@/components/footer';

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Nebula',
  description: 'Duplicate Version AWS',
  icons: {
    icon: [
      {
        url: './logo_sm.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: './logo_sm.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: './logo_sm.png',
        type: 'image/svg+xml',
      },
    ],
    apple: './logo_sm.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <Header />
        <main className="container py-8 px-4 md:px-8 max-w-7xl mx-auto space-y-8">
          {children}
          <Footer />
        </main>
        <Analytics />
        <Toaster />
      </body>
    </html>
  )
}
