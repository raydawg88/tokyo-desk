"use client";

import { ProductCard } from "./product-card";
import type { Product } from "@/types/product";
import { cn } from "@/lib/utils/cn";

interface ProductGridProps {
  products: Product[];
  columns?: 2 | 3 | 4;
  showFeatured?: boolean;
}

export function ProductGrid({ products, columns = 4, showFeatured = false }: ProductGridProps) {
  const gridCols = {
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
  };

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-dark-800 flex items-center justify-center mb-4">
          <span className="text-3xl">🔍</span>
        </div>
        <h3 className="font-display text-xl font-bold text-white mb-2">No products found</h3>
        <p className="text-white/60 max-w-md">
          Try adjusting your filters or browse our categories to discover amazing Japan-exclusive products.
        </p>
      </div>
    );
  }

  return (
    <div className={cn("grid gap-6", gridCols[columns])}>
      {products.map((product, index) => (
        <ProductCard
          key={product._id}
          product={product}
          variant={showFeatured && index === 0 ? "featured" : "default"}
          index={index}
        />
      ))}
    </div>
  );
}
