import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Kiara — WhatsApp AI for Indian Jewelers',
  description:
    'Stop spending lakhs on shoots. Send your jewelry on WhatsApp. Get studio-quality images in 60 seconds. Built for Polki, Kundan, Meenakari, Jadau & Temple jewelry.',
  keywords: 'jewelry photography AI, Indian jewelry catalog, WhatsApp jewelry studio, Polki Kundan AI images',
  openGraph: {
    title: 'Kiara — WhatsApp AI for Indian Jewelers',
    description:
      'One photo. One minute. One catalog. Studio-quality jewelry images in 60 seconds on WhatsApp.',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kiara — WhatsApp AI Jewelry Studio',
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
