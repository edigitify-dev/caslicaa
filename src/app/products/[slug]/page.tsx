import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductDetailView } from "@/components/products/product-detail-view";
import { getPublicProducts } from "@/lib/products";
import { createPageMetadata } from "@/lib/seo";
import { productSchema } from "@/lib/seo-schemas";
import { JsonLd } from "@/components/seo/json-ld";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = (await getPublicProducts()).find(
    (product) => product.slug === slug,
  );
  if (!product) return {};
  return createPageMetadata({
    path: `/products/${slug}`,
    title: product.title,
    description: product.description,
    image: product.mainImage,
  });
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const products = await getPublicProducts();
  const product = products.find((product) => product.slug === slug);
  if (!product) notFound();

  return (
    <>
      <JsonLd data={productSchema(product)} />
      <ProductDetailView
        key={product.slug}
        product={product}
        relatedProducts={products
          .filter((item) => item.slug !== product.slug)
          .slice(0, 3)}
      />
    </>
  );
}
