import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  lastAdded: null, // the item shown in the toast
  toastVisible: false,
  buyNowItem: null, // read this on your checkout page
  giftWrap: false,
  promoApplied: true,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, { payload }) {
      const key = `${payload.productId}:${payload.colorId}:${payload.sizeId}`;
      const existing = state.items.find((i) => i.key === key);
      if (existing) existing.quantity += payload.quantity;
      else state.items.push({ ...payload, key });

      state.lastAdded = payload;
      state.toastVisible = true;
    },
    buyNow(state, { payload }) {
      state.buyNowItem = payload;
    },
    removeFromCart(state, { payload: key }) {
      state.items = state.items.filter((i) => i.key !== key);
    },
    changeCartQuantity(state, { payload: { key, delta } }) {
      const item = state.items.find((i) => i.key === key);
      if (item) item.quantity = Math.max(1, item.quantity + delta);
    },
    setGiftWrap(state, { payload }) {
      state.giftWrap = payload;
    },
    setPromoApplied(state, { payload }) {
      state.promoApplied = payload;
    },
    clearCart(state) {
      state.items = [];
      state.lastAdded = null;
      state.toastVisible = false;
      state.buyNowItem = null;
      state.giftWrap = false;
      state.promoApplied = true;
    },
    dismissToast(state) {
      state.toastVisible = false;
    },
  },
});

export const {
  addToCart,
  buyNow,
  removeFromCart,
  changeCartQuantity,
  setGiftWrap,
  setPromoApplied,
  clearCart,
  dismissToast,
} = cartSlice.actions;

// Selectors
export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.quantity, 0);

export const selectCartTotal = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

export default cartSlice.reducer;