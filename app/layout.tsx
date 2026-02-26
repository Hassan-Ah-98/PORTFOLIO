import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Md Aunullah Hassan | Data Engineer & Full-Stack Developer',
  description: 'Portfolio of Md Aunullah Hassan - Data Engineer specializing in data architecture, analytics, and full-stack development with expertise in Hadoop, Spark, Python, Next.js, and NVIDIA Omniverse.',
  keywords: ['Data Engineer', 'Full-Stack Developer', 'Portfolio', 'Md Aunullah Hassan', 'Hadoop', 'Spark', 'Next.js', 'AWS', 'NVIDIA Omniverse'],
  authors: [{ name: 'Md Aunullah Hassan' }],
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#06b6d4',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
