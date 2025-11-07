import './globals.css'
import Link from 'next/link'

export const metadata = {
  title: 'Poker Store Manager',
  description: 'Players, Points, Tournaments, Sales',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <nav style={{position:'sticky',top:0,background:'#111',padding:'12px'}}>
          <Link href="/" style={{marginRight:16}}>🃏 Poker Store</Link>
          <Link href="/admin" style={{marginRight:12}}>管理</Link>
          <Link href="/player" style={{marginRight:12}}>プレイヤー</Link>
          <Link href="/checkin">QR受付</Link>
        </nav>
        <main style={{maxWidth:960,margin:'0 auto',padding:'24px'}}>{children}</main>
      </body>
    </html>
  )
}
