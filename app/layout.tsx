import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Android Vulnerability Scanner - Final Year Project',
  description: 'Automated Android Application Vulnerability Scanner using AI',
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
