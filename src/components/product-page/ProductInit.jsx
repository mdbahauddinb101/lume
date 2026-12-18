"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { initProduct } from "@/store/productSlice";

export default function ProductInit({ product }) {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(initProduct(product));
  }, [dispatch, product]);

  return null; // renders nothing, only fills the store
}