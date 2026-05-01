import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Meiro – Create interactive content in minutes',
  description:
    'Transform your brand\'s growth with AI-powered quizzes and tests – drive leads, engage audiences, and boost your brand recognition',
  metadataBase: new URL('https://meiro.cc'),
  openGraph: {
    title: 'Meiro – Create interactive content in minutes',
    description:
      'Transform your brand\'s growth with AI-powered quizzes and tests – drive leads, engage audiences, and boost your brand recognition',
    url: 'https://meiro.cc',
    siteName: 'Meiro',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Meiro – Create interactive content in minutes',
    description:
      'Transform your brand\'s growth with AI-powered quizzes and tests – drive leads, engage audiences, and boost your brand recognition',
  },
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
