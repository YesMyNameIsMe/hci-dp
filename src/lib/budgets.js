import { useSyncExternalStore } from 'react'
import { Car, Repeat, ShoppingBag, ShoppingCart, Utensils } from 'lucide-react'

export const CATEGORIES = [
  { id: 'food-drink', label: 'Food & drink', icon: Utensils },
  { id: 'groceries', label: 'Groceries', icon: ShoppingCart },
  { id: 'shopping', label: 'Shopping', icon: ShoppingBag },
  { id: 'transport', label: 'Transport', icon: Car },
  { id: 'subscriptions', label: 'Subscriptions', icon: Repeat },
]

export const THRESHOLDS = [50, 75, 100]

// One budget per category, using the same categories as Purchases.
let state = {
  'food-drink': { amount: 250, thresholds: [75, 100] },
  groceries: { amount: 400, thresholds: [75, 100] },
  shopping: { amount: 150, thresholds: [75, 100] },
  transport: { amount: 120, thresholds: [75, 100] },
  subscriptions: { amount: 40, thresholds: [75, 100] },
}
const listeners = new Set()

const subscribe = (l) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

export const useBudgets = () => useSyncExternalStore(subscribe, () => state)

export const saveBudget = (id, budget) => {
  state = { ...state, [id]: budget }
  listeners.forEach((l) => l())
}

// This month's spending per budget category (budget labels match purchase categories)
export const spentByCategory = (purchases) =>
  Object.fromEntries(
    CATEGORIES.map((c) => [c.id, purchases.filter((p) => p.category === c.label).reduce((t, p) => t + p.amount, 0)]),
  )

export const formatBudget = (n) =>
  Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`
