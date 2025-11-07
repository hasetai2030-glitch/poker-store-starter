'use client'
import { useAuth } from '@/lib/authClient'
import { addTransaction } from '@/lib/firestore'
import { useState } from 'react'

export default function CheckinPage() {
  const { user, loading } = useAuth()
  const [playerId, setPlayerId] = useState('')
  const [note, setNote] = useState('参加登録')

  if (loading) return <p>読み込み中...</p>
  if (!user) return <p>スタッフログインが必要です。</p>

  return (
    <div>
      <h1>QR受付（簡易）</h1>
      <p>* 実運用ではQRを読み取り playerId を自動入力する構成に置き換えてください。</p>
      <input placeholder="playerId（例：メールアドレスなど）" value={playerId} onChange={e=>setPlayerId(e.target.value)} />
      <input placeholder="メモ" value={note} onChange={e=>setNote(e.target.value)} />
      <button onClick={async()=>{
        await addTransaction({ playerId, type:'tournament', deltaPoints:0, note })
        alert('受付登録しました')
        setPlayerId('')
      }}>受付登録</button>
    </div>
  )
}
