"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { cn } from "@/lib/utils/cn";

interface ProductCardProps {
  product: Product;
  variant?: "default" | "featured" | "compact";
  index?: number;
}

export function ProductCard({ product, variant = "default", index = 0 }: ProductCardProps) {
  const { title, slug, brand, price, priceUSD, images, category, featured, availabilityStatus } = product;

  const formatPrice = (yen: number, usd?: number) => {
    const yenFormatted = `¥${yen.toLocaleString()}`;
    if (usd) {
      return `${yenFormatted} (~$${usd.toLocaleString()})`;
    }
    return yenFormatted;
  };

  const getStatusBadge = () => {
    switch (availabilityStatus) {
      case "limited":
        return <span className="badge badge-limited">Limited</span>;
      case "preorder":
        return <span className="badge bg-warning text-dark-950">Pre-order</span>;
      case "out_of_stock":
        return <span className="badge bg-dark-600 text-white/60">Out of Stock</span>;
      default:
        return null;
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative bg-dark-900 border border-dark-700 rounded-lg overflow-hidden",
        "transition-all duration-300 ease-out-expo",
        "hover:border-neon-cyan hover:shadow-glow-cyan hover:-translate-y-1",
        variant === "featured" && "md:col-span-2 md:row-span-2",
        variant === "compact" && "flex flex-row"
      )}
    >
      <Link href={`/products/${slug}`} className="block">
        {/* Image Container */}
        <div
          className={cn(
            "relative overflow-hidden bg-dark-800",
            variant === "compact" ? "w-24 h-24 flex-shrink-0" : "aspect-product"
          )}
        >
          {images?.[0] && (
            <Image
              src={images[0].url}
              alt={images[0].alt || title}
              fill
              className="object-cover transition-transform duration-500 ease-out-expo group-hover:scale-105"
              sizes={variant === "featured" ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
            />
          )}

          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-2">
            {featured && <span className="badge badge-featured">Featured</span>}
            {category && (
              <span
                className="badge"
                style={{ backgroundColor: category.color || "#2A2A38", color: "#fff" }}
              >
                {category.name}
              </span>
            )}
          </div>

          {/* Status Badge */}
          <div className="absolute top-3 right-3">{getStatusBadge()}</div>

          {/* View Product overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="px-4 py-2 bg-neon-cyan text-dark-950 font-display text-sm font-medium uppercase tracking-wider">
              View Product
            </span>
          </div>
        </div>

        {/* Content */}
        <div className={cn("p-4", variant === "compact" && "flex-1 flex flex-col justify-center")}>
          {/* Brand */}
          <p className="text-xs font-mono text-white/50 uppercase tracking-wider mb-1">{brand}</p>

          {/* Title */}
          <h3
            className={cn(
              "font-display font-bold text-white group-hover:text-neon-cyan transition-colors line-clamp-2",
              variant === "featured" ? "text-xl lg:text-2xl" : "text-base lg:text-lg",
              variant === "compact" && "text-sm"
            )}
          >
            {title}
          </h3>

          {/* Price */}
          <p
            className={cn(
              "font-mono text-neon-cyan mt-2",
              variant === "featured" ? "text-xl" : "text-base",
              variant === "compact" && "text-sm"
            )}
          >
            {formatPrice(price, priceUSD)}
          </p>
        </div>
      </Link>
    </motion.article>
  );
}
