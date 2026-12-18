import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: { items: [] },
  reducers: {
    hydrateWishlist(state, { payload }) {
      state.items = payload;
    },
    toggleWishlistItem(state, { payload: product }) {
      const existingIndex = state.items.findIndex((item) => item.id === product.id);
      if (existingIndex >= 0) state.items.splice(existingIndex, 1);
      else state.items.push(product);
    },
    removeWishlistItem(state, { payload: productId }) {
      state.items = state.items.filter((item) => item.id !== productId);
    },
  },
});

export const { hydrateWishlist, toggleWishlistItem, removeWishlistItem } = wishlistSlice.actions;
export default wishlistSlice.reducer;
