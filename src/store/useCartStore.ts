import type { Shoe } from '@/types/shoes'
import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import { persist } from 'zustand/middleware'

type CartItem = Shoe & { count: number }

type CartState = {
  cartData: CartItem[]
  addItem: (item: Shoe) => void
  plusCount: (id: number) => void
  minusCount: (id: number) => void
  removeItem: (id: number) => void
  clearAll: () => void
}

const useCartStore = create<CartState>()(
  persist(
    immer((set) => ({
      cartData: [],

      addItem: (item) =>
        set((state) => {
          const found = state.cartData.find((x) => x.id === item.id)
          if (found) {
            found.count += 1
          } else {
            state.cartData.push({ ...item, count: 1 })
          }
        }),

      plusCount: (id) =>
        set((state) => {
          const it = state.cartData.find((x) => x.id === id)
          if (it) it.count += 1
        }),

      minusCount: (id) =>
        set((state) => {
          const it = state.cartData.find((x) => x.id === id)
          if (it && it.count > 1) it.count -= 1 // 1개 아래로는 내려가지 않게
        }),

      removeItem: (id) =>
        set((state) => {
          const idx = state.cartData.findIndex((x) => x.id === id)
          if (idx !== -1) state.cartData.splice(idx, 1)
        }),

      clearAll: () =>
        set((state) => {
          state.cartData = []
        }),
    })),
    { name: 'cart-storage' },
  ),
)

export default useCartStore
