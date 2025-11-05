import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'キッチンAI ククル',
  description: '日々の献立決めに伴うストレスを解消し、料理前のレシピ検索にかかる時間を短縮する料理特化型AIアシスタント',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}
