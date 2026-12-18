"use client";
import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import { makeStore } from "@/store/index";
import { hydrateWishlist } from "@/store/wishlistSlice";

const WISHLIST_STORAGE_KEY = "lume:saved-products:v1";

export default function StoreProvider({ children }) {
  const [store] = useState(makeStore);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (saved) {
        const items = JSON.parse(saved);
        if (!Array.isArray(items)) throw new Error("Saved wishlist data must be an array.");
        store.dispatch(
          hydrateWishlist(
            items.filter(
              (item) =>
                item &&
                typeof item.id === "string" &&
                (item.slug === null || typeof item.slug === "string") &&
                typeof item.name === "string"
            ).map((item) => ({ ...item, id: item.slug || item.id }))
          )
        );
      }
    } catch (error) {
      console.error("Could not load the saved wishlist.", error);
    }

    let unsubscribe;
    unsubscribe = store.subscribe(() => {
      try {
        window.localStorage.setItem(
          WISHLIST_STORAGE_KEY,
          JSON.stringify(store.getState().wishlist.items)
        );
      } catch (error) {
        console.error("Could not save the wishlist.", error);
        unsubscribe();
      }
    });

    return unsubscribe;
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}