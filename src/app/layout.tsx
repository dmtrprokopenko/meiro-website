import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Meiro – Create interactive content in minutes',
  description:
    'Transform your brand\'s growth with AI-powered quizzes and tests – drive leads, engage audiences, and boost your brand recognition',
  metadataBase: new URL('https://meiro.cc'),

  icons: {
    // SVG — основной современный формат, поддерживает prefers-color-scheme
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
    ],
    // Apple Touch Icon — 180×180, без скруглений (iOS добавляет сама)
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    // Shortcut для старых браузеров
    shortcut: '/favicon.ico',
  },

  manifest: '/site.webmanifest',

  // Цвет строки браузера на мобильных (Chrome Android, Safari iOS)
  other: {
    'msapplication-TileColor': '#D5FE52',
    'msapplication-config': 'none',
  },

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
      <head>
        {/* theme-color: зелёный лайм в светлой теме, тёмный в тёмной */}
        <meta name="theme-color" content="#D5FE52" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#0E0F0F" media="(prefers-color-scheme: dark)" />
      </head>
      <body>{children}</body>
    </html>
  )
}
