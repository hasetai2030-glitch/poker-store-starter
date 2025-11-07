export type Player = {
  id?: string
  pokerName: string
  totalPoints: number
  rank: 'Bronze' | 'Silver' | 'Gold' | 'VIP'
  createdAt: number
  updatedAt: number
}

export type Transaction = {
  id?: string
  playerId: string
  type: 'ring' | 'tournament' | 'adjustment'
  deltaPoints: number
  cashDelta?: number
  note?: string
  createdAt: number
}

export type Sale = {
  id?: string
  item: string
  unitPrice: number
  qty: number
  total: number
  method: 'cash' | 'cashless'
  createdAt: number
}
