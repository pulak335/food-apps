import { configureStore } from '@reduxjs/toolkit'
import menuSlice from './slices/menu-slice'
import cartSlice from './slices/cart-slice'

export const store = configureStore({
  reducer: {
    menu: menuSlice,
    cart: cartSlice,
  },
})
