import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "cart";

function loadCart() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

const initialState = {
  items: loadCart(), // array of product objects with count
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload; // full product object
      const existing = state.items.find((p) => p.id === product.id);

      if (existing) {
        existing.count += 1;
      } else {
        state.items.push({ ...product, count: 1 });
      }

      saveCart(state.items);
    },

    removeFromCart: (state, action) => {
      const id = action.payload;
      state.items = state.items.filter((p) => p.id !== id);
      saveCart(state.items);
    },

    clearCart: (state) => {
      state.items = [];
      saveCart(state.items);
    },

    // ✅ NEW: increase quantity
    increaseCount: (state, action) => {
      const id = action.payload;
      const item = state.items.find((p) => p.id === id);

      if (item) {
        item.count += 1;
      }

      saveCart(state.items);
    },

    // ✅ NEW: decrease quantity (remove if hits 0)
    decreaseCount: (state, action) => {
      const id = action.payload;
      const item = state.items.find((p) => p.id === id);

      if (!item) return;

      item.count -= 1;

      if (item.count <= 0) {
        state.items = state.items.filter((p) => p.id !== id);
      }

      saveCart(state.items);
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  clearCart,
  increaseCount,
  decreaseCount,
} = cartSlice.actions;

export default cartSlice.reducer;