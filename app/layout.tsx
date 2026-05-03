import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Mediauditspheres SAS | Ingeniería y Administración de Salud',
  description: 'Firma de ingeniería de software líder en Colombia, especializada en la administración de instituciones de salud. Desarrolladores de la infraestructura Spheres (Silverhand, Silex y Lionheart). NIT 901.894.381-5. Desde 2024 transformando el sistema de salud.',
  generator: 'v0.app',
  keywords: ['ingeniería de salud', 'software médico', 'administración de salud', 'Colombia', 'Silverhand', 'Silex', 'Lionheart', 'IPS', 'EPS', 'RIPS'],
  authors: [{ name: 'Mediauditspheres SAS' }],
  openGraph: {
    title: 'Mediauditspheres SAS | Ingeniería y Administración de Salud',
    description: 'Firma de ingeniería de software líder en Colombia, especializada en la administración de instituciones de salud. Desarrolladores de la infraestructura Spheres.',
    type: 'website',
    locale: 'es_CO',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mediauditspheres SAS | Ingeniería y Administración de Salud',
    description: 'Firma de ingeniería de software líder en Colombia, especializada en la administración de instituciones de salud.',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="bg-background">
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
