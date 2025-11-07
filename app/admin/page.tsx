'use client'
import { useAuth } from '@/lib/authClient'
import { addPlayer, addSale } from '@/lib/firestore'
import { useState } from 'react'

export default function AdminPage() {
  const { user, loading } = useAuth()
  const [playerName, setPlayerName] = useState('')
  const [item, setItem] = useState('Entry Fee')
  const [price, setPrice] = useState(5000)
  const [qty, setQty] = useState(1)

  if (loading) return <p>読み込み中...</p>
  if (!user) return <p>ログインが必要です。</p>

  return (
    <div>
      <h1>管理画面</h1>
      <section>
        <h2>新規プレイヤー登録</h2>
        <input placeholder="Poker Name" value={playerName} onChange={e=>setPlayerName(e.target.value)} />
        <button onClick={async()=>{
          await addPlayer({ pokerName: playerName, totalPoints: 0, rank: 'Bronze', createdAt: Date.now(), updatedAt: Date.now() } as any)
          alert('登録しました')
          setPlayerName('')
        }}>登録</button>
      </section>
      <section>
        <h2>売上登録</h2>
        <input placeholder="商品名" value={item} onChange={e=>setItem(e.target.value)} />
        <input type="number" placeholder="単価" value={price} onChange={e=>setPrice(Number(e.target.value))} />
        <input type="number" placeholder="数量" value={qty} onChange={e=>setQty(Number(e.target.value))} />
        <button onClick={async()=>{
          await addSale({ item, unitPrice: price, qty, method: 'cash' })
          alert('売上を登録しました')
        }}>登録</button>
      </section>
    </div>
  )
}
