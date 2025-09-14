import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'HGO Services - Especialistas en Reformas Integrales en Málaga',
  description: 'Transformamos espacios con profesionalismo, rapidez y calidad. Especialistas en reformas integrales, construcción y mantenimiento en Málaga.',
  keywords: 'reformas málaga, construcción málaga, reformas integrales, obra nueva, mantenimiento',
  authors: [{ name: 'HGO Services' }],
  openGraph: {
    title: 'HGO Services - Reformas Integrales en Málaga',
    description: 'Tu empresa de confianza en reformas, obra nueva y servicios integrales en Málaga',
    type: 'website',
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  )
}