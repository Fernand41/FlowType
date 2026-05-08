import type { Metadata } from 'next'
import { Syne, DM_Sans } from 'next/font/google'
import './globals.css'
import { GameProvider } from '@/lib/store'

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-syne',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm-sans',
})

export const metadata: Metadata = {
  title: 'FlowType — Dominez le rythme',
  description: '30 secondes pour prouver votre vitesse de frappe.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={`${syne.variable} ${dmSans.variable} font-sans antialiased`}>
        <GameProvider>
          {children}
        </GameProvider>
      </body>
    </html>
  )
}