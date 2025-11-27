import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Capvero - Unternehmensbewertung & Nachfolge',
  description: 'Professionelle SaaS-Plattform für Unternehmensbewertungen und Unternehmensnachfolgen',
  keywords: ['Unternehmensbewertung', 'Nachfolge', 'EBITDA', 'DCF', 'Ertragswert'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
