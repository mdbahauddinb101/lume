import { slugifyProductName } from "@/lib/wishlist";

export function createCartPayload(product, options = {}) {
  const name = [product.name, product.accent].filter(Boolean).join(" ");
  const color = options.color ?? product.colors?.[0];
  const size =
    options.size ??
    product.sizes?.find((item) => typeof item === "object" && item.available) ??
    product.sizes?.[0];
  const sizeName =
    typeof size === "string" ? size : size?.name ?? "One size";

  return {
    productId: product.slug || slugifyProductName(name),
    colorId: color?.id ?? "default",
    colorName: color?.name ?? null,
    sizeId:
      typeof size === "string"
        ? slugifyProductName(size)
        : size?.id ?? slugifyProductName(sizeName),
    sizeName,
    quantity: options.quantity ?? 1,
    price: product.price ?? product.now ?? 0,
    compareAtPrice: product.compareAtPrice ?? product.was ?? product.price ?? product.now ?? 0,
    name,
    image: color?.image ?? product.image ?? null,
    bg: product.bg ?? product.color ?? "#e8dccb",
  };
}
