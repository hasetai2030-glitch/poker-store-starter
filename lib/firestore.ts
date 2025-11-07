import { db } from './firebase'
import {
  collection, addDoc
} from 'firebase/firestore'
import type { Player, Transaction, Sale } from './types'

export const col = {
  players: () => collection(db, 'players'),
  transactions: () => collection(db, 'transactions'),
  sales: () => collection(db, 'sales'),
}

export async function addPlayer(p: Omit<Player, 'id' | 'createdAt' | 'updatedAt'>) {
  return await addDoc(col.players(), { ...p, createdAt: Date.now(), updatedAt: Date.now() })
}

export async function addTransaction(t: Omit<Transaction, 'id' | 'createdAt'>) {
  return await addDoc(col.transactions(), { ...t, createdAt: Date.now() })
}

export async function addSale(s: Omit<Sale, 'id' | 'total' | 'createdAt'>) {
  const total = s.unitPrice * s.qty
  return await addDoc(col.sales(), { ...s, total, createdAt: Date.now() })
}
