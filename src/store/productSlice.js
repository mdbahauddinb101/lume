import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  slug: null,
  colorId: null,
  sizeId: null,
  quantity: 1,
  activeImage: 0,
  wishlisted: false,
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    // Runs once per product page with the product from the URL
    initProduct(state, { payload: product }) {
      if (state.slug === product.slug) return;
      state.slug = product.slug;
      state.colorId = product.colors[0].id;
      state.sizeId =
        product.sizes.find((s) => s.id === product.defaultSizeId && s.available)?.id ??
        product.sizes.find((s) => s.available)?.id ??
        product.sizes[0].id;
      state.quantity = 1;
      state.activeImage = 0;
      state.wishlisted = false;
    },
    selectColor(state, { payload }) {
      state.colorId = payload;
      state.activeImage = 0;
      state.quantity = 1; // stock differs per color
    },
    selectSize(state, { payload }) {
      state.sizeId = payload;
    },
    setActiveImage(state, { payload }) {
      state.activeImage = payload;
    },
    setQuantity(state, { payload }) {
      state.quantity = Math.max(1, payload);
    },
    // Optional payload = max stock: dispatch(incrementQuantity(color.stock))
    incrementQuantity(state, { payload: max = Infinity }) {
      if (state.quantity < max) state.quantity += 1;
    },
    decrementQuantity(state) {
      if (state.quantity > 1) state.quantity -= 1;
    },
    toggleWishlist(state) {
      state.wishlisted = !state.wishlisted;
    },
  },
});

export const {
  initProduct,
  selectColor,
  selectSize,
  setActiveImage,
  setQuantity,
  incrementQuantity,
  decrementQuantity,
  toggleWishlist,
} = productSlice.actions;

export default productSlice.reducer;