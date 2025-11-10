import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'
import { SessionProvider } from '@/components/SessionProvider'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})

export const metadata: Metadata = {
  title: 'SoulSync - Your mood, your soundtrack',
  description: 'Describe your mood and get a personalized Spotify playlist curated just for you',
  keywords: ['music', 'playlist', 'spotify', 'mood', 'emotions', 'music curation'],
  openGraph: {
    title: 'SoulSync - Your mood, your soundtrack',
    description: 'Describe your mood and get a personalized Spotify playlist curated just for you',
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
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans`}>
        <SessionProvider>
          {children}
        </SessionProvider>
      </body>
    </html>
  )
}
