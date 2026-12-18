import { notFound } from "next/navigation";
import { getProduct } from "@/lib/getProduct";
import ProductInit from "@/components/product-page/ProductInit";
import Breadcrumb from "@/components/product-page/Breadcrumb";
import CartToast from "@/components/product-page/CartToast";
import Gallary from "@/components/product-page/Gallary";
import ProductInfo from "@/components/product-page/ProductInfo";
import Anywhere from "@/components/product-page/Anywhere";
import Customers from "@/components/product-page/Customers";
import Mylikes from "@/components/product-page/Mylikes";

export default async function Page({ params }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  return (
    <>
      <ProductInit product={product} />

      <Breadcrumb items={product.breadcrumb} />

      <main className="mx-auto max-w-[1440px] px-4 py-6 sm:px-8 sm:py-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="lg:sticky lg:top-6 lg:self-start">
            <Gallary product={product} />
          </div>
          <ProductInfo product={product} />
        </div>
      </main>
      <Anywhere/>
      <Customers />
      <Mylikes />


  

      <CartToast />
    </>
  );
}