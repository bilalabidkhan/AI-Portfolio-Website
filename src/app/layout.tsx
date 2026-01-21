import './globals.css'
import type { Metadata } from 'next'
import { ThemeProvider } from '@/context/theme-context'

export const metadata: Metadata = {
  title: 'AI Developer Portfolio',
  description: 'Professional portfolio of an AI-focused full-stack developer',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}