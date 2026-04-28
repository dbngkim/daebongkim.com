import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Daebong Kim — Editorial Photographer',
  description: 'Editorial and commercial photography by Daebong Kim. Fine art prints available.',
  openGraph: {
    title: 'Daebong Kim — Editorial Photographer',
    description: 'Editorial and commercial photography. Fine art prints available.',
    url: 'https://www.daebongkim.com',
    siteName: 'Daebong Kim',
    locale: 'en_US',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Nav />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
