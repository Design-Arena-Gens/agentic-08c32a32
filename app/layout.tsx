import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Watchlist Organizer',
  description: 'Modern movie and TV show watchlist organizer',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
