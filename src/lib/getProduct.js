import { products } from "@/data/products";

const list = Array.isArray(products)
  ? products
  : products.slug
    ? [products]                 // single product object
    : Object.values(products);   // object keyed by slug

export async function getProduct(slug) {
  return list.find((p) => p.slug === slug) ?? null;
}

export async function getAllSlugs() {
  return list.map((p) => p.slug);
}