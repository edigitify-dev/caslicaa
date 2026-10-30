"use client";

import { createContext, useContext, type ReactNode } from "react";
import { siteConfig } from "@/config/site";
import type { CatalogProduct } from "@/lib/products-shared";

const CatalogContext = createContext<CatalogProduct[]>([]);
type NavigationItem = {
  label: string;
  href: string;
  image?: string;
  description?: string;
  children?: readonly NavigationItem[];
};

export function ProductCatalogProvider({
  products,
  children,
}: {
  products: CatalogProduct[];
  children: ReactNode;
}) {
  return (
    <CatalogContext.Provider value={products}>
      {children}
    </CatalogContext.Provider>
  );
}

export function useProductCatalog() {
  const products = useContext(CatalogContext);
  const categories = [
    "Show All",
    ...new Set(products.map((product) => product.category)),
  ];
  const navigation: NavigationItem[] = siteConfig.nav.map((item) =>
    item.href === "/products"
      ? {
          ...item,
          children: products.map((product) => ({
            label: product.title,
            href: `/products/${product.slug}`,
            image: product.image,
            description: product.description,
          })),
        }
      : item,
  );
  return { products, categories, navigation };
}
