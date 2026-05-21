import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Karat — Studio-Quality Jewelry Photos in 60 Seconds',
  description:
    'Stop spending lakhs on shoots. Send your jewelry on WhatsApp and get studio-quality catalog images in 60 seconds. No studio. No editor. No learning.',
  keywords: 'jewelry photography, AI jewelry catalog, jewelry studio, jewelry images India',
  openGraph: {
    title: 'Karat — Studio-Quality Jewelry Photos in 60 Seconds',
    description:
      'Send your jewelry on WhatsApp. Get studio-quality images in 60 seconds. No studio. No editor. No learning.',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Karat — AI Jewelry Studio',
    description: 'One photo. One minute. One catalog.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
