import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [], // Each item: { id, title, price, image, quantity }
  totalQuantity: 0,
  totalAmount: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const quantityToAdd = item.quantity || 1;
      const existing = state.items.find(i => i.id === item.id);

      // If item already in cart, increase quantity
      if (existing) {
        existing.quantity += quantityToAdd;
      } else {
        state.items.push({ ...item, quantity: quantityToAdd });
      }

      // Update totals
      state.totalQuantity += quantityToAdd;
      state.totalAmount += item.price * quantityToAdd;
    },

    removeFromCart: (state, action) => {
      const id = action.payload;
      const existing = state.items.find(i => i.id === id);

      if (!existing) return;

      // Update totals
      state.totalQuantity -= 1;
      state.totalAmount -= existing.price;

      // If quantity is 1, remove item entirely
      if (existing.quantity === 1) {
        state.items = state.items.filter(i => i.id !== id);
      } else {
        existing.quantity -= 1;
      }
    },

    removeItem: (state, action) => {
      // 👈 This new reducer removes an entire item from cart (for the sidebar's ❌ button)
      const id = action.payload;
      const existing = state.items.find(i => i.id === id);

      if (!existing) return;

      state.totalQuantity -= existing.quantity;
      state.totalAmount -= existing.price * existing.quantity;

      state.items = state.items.filter(i => i.id !== id);
    },

    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
      state.totalAmount = 0;
    },
  },
});

export const { addToCart, removeFromCart, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
