import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  totalAmount: 0,
  totalQuantity: 0,
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.items.find(item => item.id === action.payload.id)
      
      if (existingItem) {
        existingItem.quantity += 1
      } else {
        state.items.push({ ...action.payload, quantity: 1 })
      }
      
      state.totalQuantity += 1
      state.totalAmount += action.payload.price
    },
    removeFromCart: (state, action) => {
      const existingItem = state.items.find(item => item.id === action.payload.id)
      
      if (existingItem) {
        if (existingItem.quantity === 1) {
          state.items = state.items.filter(item => item.id !== action.payload.id)
        } else {
          existingItem.quantity -= 1
        }
        
        state.totalQuantity -= 1
        state.totalAmount -= action.payload.price
      }
    },
    clearCart: (state) => {
      state.items = []
      state.totalAmount = 0
      state.totalQuantity = 0
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload
      const existingItem = state.items.find(item => item.id === id)
      
      if (existingItem) {
        const oldQuantity = existingItem.quantity
        const pricePerItem = existingItem.price
        
        existingItem.quantity = quantity
        
        // Update totals
        state.totalQuantity = state.totalQuantity - oldQuantity + quantity
        state.totalAmount = state.totalAmount - (oldQuantity * pricePerItem) + (quantity * pricePerItem)
        
        // Remove item if quantity is 0
        if (quantity === 0) {
          state.items = state.items.filter(item => item.id !== id)
        }
      }
    },
  },
})

export const { addToCart, removeFromCart, clearCart, updateQuantity } = cartSlice.actions
export default cartSlice.reducer
