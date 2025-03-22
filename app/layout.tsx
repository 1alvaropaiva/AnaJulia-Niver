import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ana Júlia',
  description: 'Meu primeiro aniversário',
  generator: 'v0.dev',
  icons: {
    icon: '/cake.png', 
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-br">
      <body>{children}</body>
    </html>
  )
}
