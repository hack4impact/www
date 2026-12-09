import type { Metadata } from 'next'
import localFont from 'next/font/local'

import './coming-soon.css'

const inclusiveSans = localFont({
  src: [
    {
      path: '../../fonts/InclusiveSans.ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../fonts/InclusiveSans-Italic.ttf',
      weight: '400',
      style: 'italic',
    },
  ],
  display: 'swap',
  variable: '--font-inclusive-sans',
})

export const metadata: Metadata = {
  title: 'Hack4Impact',
  description: 'Code for the common good.',
}

export default function ComingSoonLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en' className={inclusiveSans.variable}>
      <body>{children}</body>
    </html>
  )
}
