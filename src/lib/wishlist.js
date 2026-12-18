export function slugifyProductName(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function createWishlistItem(product) {
  const name = [product.name, product.accent].filter(Boolean).join(" ");
  const category =
    product.category ??
    product.breadcrumb?.[1]?.label ??
    product.meta?.split("·")[0].trim() ??
    "Product";

  return {
    id: product.slug || slugifyProductName(name),
    slug: product.slug ?? null,
    name,
    price: product.price ?? product.now ?? 0,
    category,
    image: product.image ?? product.colors?.[0]?.image ?? null,
    bg: product.bg ?? product.color ?? "#e8dccb",
  };
}
