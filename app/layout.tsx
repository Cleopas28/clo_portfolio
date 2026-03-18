import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Cleopas Wangayi | Senior Frontend Engineer',
  description: 'Senior Frontend Engineer specializing in React, TypeScript, and building scalable, high-performance web applications. Expert in complex data visualization and SaaS products.',
  keywords: ['Frontend Engineer', 'React Developer', 'TypeScript', 'Data Visualization', 'SaaS', 'Web Development'],
  authors: [{ name: 'Cleopas Tawanda Wangayi' }],
  creator: 'Cleopas Tawanda Wangayi',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Cleopas Wangayi | Senior Frontend Engineer',
    description: 'Senior Frontend Engineer specializing in React, TypeScript, and building scalable, high-performance web applications.',
    siteName: 'Cleopas Wangayi Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cleopas Wangayi | Senior Frontend Engineer',
    description: 'Senior Frontend Engineer specializing in React, TypeScript, and building scalable, high-performance web applications.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#1a1f2e',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
