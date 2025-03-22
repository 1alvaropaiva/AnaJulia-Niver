/**
 * Layout principal da aplicação
 * Este arquivo define a estrutura base e metadados do site
 */

import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

// Configuração dos metadados do site
export const metadata: Metadata = {
  title: 'Ana Júlia - 1 Aninho',
  description: 'Venha celebrar o primeiro aninho da Ana Júlia!',
  generator: 'Next.js',
  icons: {
    icon: '/cake.png', // Ícone que aparece na aba do navegador
  },
}

/**
 * Componente de layout raiz
 * Envolve todas as páginas da aplicação
 * @param children - Componentes filhos que serão renderizados dentro do layout
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
