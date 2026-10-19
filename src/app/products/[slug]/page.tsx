import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductDetailView } from "@/components/products/product-detail-view";
import {
  getDetailedProductBySlug,
  getRelatedProducts,
} from "@/config/products";
import { siteConfig } from "@/config/site";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getDetailedProductBySlug(slug);
  if (!product) return {};
  return {
    title: `${product.title} | ${siteConfig.name}`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getDetailedProductBySlug(slug);
  if (!product) notFound();

  return (
    <ProductDetailView
      key={product.slug}
      product={product}
      relatedProducts={getRelatedProducts(product.slug, 3)}
    />
  );
}
