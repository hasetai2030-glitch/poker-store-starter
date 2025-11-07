'use client'
import { auth, provider } from '@/lib/firebase'
import { signInWithPopup, signOut, onAuthStateChanged, User } from 'firebase/auth'
import { useEffect, useState } from 'react'

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u)
      setLoading(false)
    })
    return () => unsub()
  }, [])
  return { user, loading }
}

export async function loginWithGoogle() {
  await signInWithPopup(auth, provider)
}

export async function logout() {
  await signOut(auth)
}
