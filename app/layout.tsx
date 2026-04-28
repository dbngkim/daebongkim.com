import type { Metadata } from 'next'
import { Cormorant_Garant, Noto_Sans_KR } from 'next/font/google'
import './globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

const cormorant = Cormorant_Garant({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-display',
})

const notoSansKR = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-body',
})

export const metadata: Metadata = {
  title: 'Daebong Kim — Editorial Photographer',
  description: 'Editorial and commercial photography by Daebong Kim. Fine art prints available.',
  openGraph: {
    title: 'Daebong Kim — Editorial Photographer',
    description: 'Editorial and commercial photography. Fine art prints available.',
    url: 'https://www.daebongkim.com',
    siteName: 'Daebong Kim',
    locale: 'ko_KR',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={`${cormorant.variable} ${notoSansKR.variable}`}>
      <body className="font-body">
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
