'use client'
import { useAuth, loginWithGoogle, logout } from '@/lib/authClient'

export default function Home() {
  const { user, loading } = useAuth()
  return (
    <div>
      <h1>店舗運営ダッシュボード</h1>
      {loading && <p>読み込み中...</p>}
      {!loading && !user && <button onClick={loginWithGoogle}>Googleでログイン</button>}
      {!loading && user && (
        <div>
          <p>ログイン中：{user.email}</p>
          <div style={{display:'flex',gap:8}}>
            <a href="/admin">管理画面へ</a>
            <a href="/player">プレイヤー画面へ</a>
            <button onClick={logout}>ログアウト</button>
          </div>
        </div>
      )}
    </div>
  )
}
