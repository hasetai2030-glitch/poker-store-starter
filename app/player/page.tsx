'use client'
import { useAuth } from '@/lib/authClient'
import { db } from '@/lib/firebase'
import { collection, query, where, getDocs, orderBy, limit } from 'firebase/firestore'
import { useEffect, useState } from 'react'

type Tx = { type:string; deltaPoints:number; cashDelta?:number; note?:string; createdAt:number }

export default function PlayerPage() {
  const { user, loading } = useAuth()
  const [txs, setTxs] = useState<Tx[]>([])

  useEffect(()=>{
    (async()=>{
      if(!user) return
      const q = query(collection(db, 'transactions'), where('playerId','==', user.email), orderBy('createdAt','desc'), limit(20))
      const snap = await getDocs(q)
      setTxs(snap.docs.map(d=>d.data() as Tx))
    })()
  },[user])

  if (loading) return <p>読み込み中...</p>
  if (!user) return <p>ログインが必要です。</p>

  const totalPoints = txs.reduce((a,b)=>a+(b.deltaPoints||0),0)
  const wins = txs.filter(t=>t.deltaPoints>0).length
  const losses = txs.filter(t=>t.deltaPoints<0).length
  const games = wins + losses
  const winrate = games ? Math.round((wins/games)*100) : 0

  return (
    <div>
      <h1>プレイヤー情報</h1>
      <div>累計ポイント: <b>{totalPoints}</b></div>
      <div>勝率: <b>{winrate}%</b>（{wins}勝 / {losses}敗）</div>
      <h2>最近の取引</h2>
      <table>
        <thead><tr><th>日時</th><th>種別</th><th>ポイント</th><th>メモ</th></tr></thead>
        <tbody>
          {txs.map((t,i)=> (
            <tr key={i}>
              <td>{new Date(t.createdAt).toLocaleString()}</td>
              <td>{t.type}</td>
              <td>{t.deltaPoints}</td>
              <td>{t.note||''}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
