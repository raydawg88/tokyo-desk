"use client";

import { useParams, notFound } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { getProductBySlug, mockProducts } from "@/lib/data/mock-products";
import { ArrowLeft, ExternalLink, Check, AlertCircle, Package } from "lucide-react";
import { useState } from "react";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const product = getProductBySlug(slug);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    notFound();
  }

  const {
    title,
    japaneseTitle,
    brand,
    manufacturer,
    description,
    price,
    priceUSD,
    category,
    images,
    specifications,
    purchaseLinks,
    tags,
    japanExclusive,
    availabilityStatus,
  } = product;

  const formatPrice = (yen: number, usd?: number) => {
    const yenFormatted = `¥${yen.toLocaleString()}`;
    if (usd) {
      return { yen: yenFormatted, usd: `~$${usd.toLocaleString()} USD` };
    }
    return { yen: yenFormatted, usd: null };
  };

  const priceDisplay = formatPrice(price, priceUSD);

  const getAvailabilityInfo = () => {
    switch (availabilityStatus) {
      case "in_stock":
        return { icon: Check, text: "In Stock", color: "text-green-400" };
      case "limited":
        return { icon: AlertCircle, text: "Limited Availability", color: "text-neon-yellow" };
      case "preorder":
        return { icon: Package, text: "Pre-order", color: "text-neon-cyan" };
      case "out_of_stock":
        return { icon: AlertCircle, text: "Out of Stock", color: "text-red-400" };
      default:
        return { icon: Check, text: "Available", color: "text-white/60" };
    }
  };

  const availability = getAvailabilityInfo();
  const AvailabilityIcon = availability.icon;

  // Get related products
  const relatedProducts = mockProducts
    .filter((p) => p._id !== product._id && p.category._id === category._id)
    .slice(0, 4);

  return (
    <main className="min-h-screen bg-dark-950 pt-24">
      {/* Back Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-white/60 hover:text-neon-cyan transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Products
        </Link>
      </div>

      {/* Product Hero */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Main Image */}
              <div className="relative aspect-square bg-dark-800 rounded-lg overflow-hidden mb-4">
                {images?.[selectedImage] && (
                  <Image
                    src={images[selectedImage].url}
                    alt={images[selectedImage].alt || title}
                    fill
                    className="object-cover"
                    priority
                  />
                )}

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  {japanExclusive && (
                    <span className="badge bg-neon-magenta text-white">Japan Exclusive</span>
                  )}
                  {category && (
                    <span
                      className="badge"
                      style={{ backgroundColor: category.color, color: "#fff" }}
                    >
                      {category.name}
                    </span>
                  )}
                </div>
              </div>

              {/* Thumbnail Gallery */}
              {images && images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`relative w-20 h-20 flex-shrink-0 rounded-md overflow-hidden border-2 transition-all ${
                        selectedImage === idx
                          ? "border-neon-cyan"
                          : "border-transparent hover:border-dark-600"
                      }`}
                    >
                      <Image
                        src={img.url}
                        alt={img.alt || `${title} ${idx + 1}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {/* Brand & Title */}
              <p className="font-mono text-sm text-white/50 uppercase tracking-wider mb-2">
                {brand}
              </p>
              <h1 className="font-display text-3xl md:text-4xl font-bold text-white mb-2">
                {title}
              </h1>
              {japaneseTitle && (
                <p className="font-japanese text-white/40 text-lg mb-4">{japaneseTitle}</p>
              )}
              {manufacturer && manufacturer !== brand && (
                <p className="text-sm text-white/40 mb-4">by {manufacturer}</p>
              )}

              {/* Price */}
              <div className="mb-6">
                <p className="font-mono text-3xl text-neon-cyan font-bold">{priceDisplay.yen}</p>
                {priceDisplay.usd && (
                  <p className="font-mono text-lg text-white/50">{priceDisplay.usd}</p>
                )}
              </div>

              {/* Availability */}
              <div className={`flex items-center gap-2 mb-6 ${availability.color}`}>
                <AvailabilityIcon className="w-5 h-5" />
                <span className="font-medium">{availability.text}</span>
              </div>

              {/* Description */}
              <p className="text-white/70 leading-relaxed mb-8">{description}</p>

              {/* Tags */}
              {tags && tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-8">
                  {tags.map((tag) => (
                    <span key={tag} className="badge bg-dark-800 text-white/60">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Purchase Links */}
              {purchaseLinks && purchaseLinks.length > 0 && (
                <div className="space-y-3 mb-8">
                  <h3 className="font-display font-bold text-white mb-3">Where to Buy</h3>
                  {purchaseLinks.map((link, idx) => (
                    <a
                      key={idx}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-4 bg-dark-800 border border-dark-700 rounded-lg hover:border-neon-cyan transition-colors group"
                    >
                      <div>
                        <p className="font-medium text-white group-hover:text-neon-cyan transition-colors">
                          {link.retailer}
                        </p>
                        <p className="text-sm text-white/40">
                          {link.shipsInternationally
                            ? "Ships Internationally"
                            : "Japan Only (Proxy Required)"}
                        </p>
                      </div>
                      <ExternalLink className="w-5 h-5 text-white/40 group-hover:text-neon-cyan transition-colors" />
                    </a>
                  ))}
                </div>
              )}

              {/* Proxy Service Note */}
              {purchaseLinks && !purchaseLinks.some((l) => l.shipsInternationally) && (
                <div className="p-4 bg-dark-800 border border-dark-700 rounded-lg">
                  <p className="text-sm text-white/60">
                    <span className="text-neon-yellow font-medium">Tip:</span> This product
                    doesn&apos;t ship internationally. Use a proxy service like{" "}
                    <a
                      href="https://zenmarket.jp"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neon-cyan hover:underline"
                    >
                      ZenMarket
                    </a>{" "}
                    or{" "}
                    <a
                      href="https://buyee.jp"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neon-cyan hover:underline"
                    >
                      Buyee
                    </a>{" "}
                    to purchase from Japan.
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Specifications */}
      {specifications && specifications.length > 0 && (
        <section className="py-12 border-t border-dark-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-white mb-8">
              <span className="text-neon-cyan">Specifications</span>
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {specifications.map((spec, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-dark-900 border border-dark-800 rounded-lg"
                >
                  <p className="text-sm text-white/40 mb-1">{spec.label}</p>
                  <p className="font-mono text-white">{spec.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-12 border-t border-dark-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-white mb-8">
              More from <span className="text-neon-magenta">{category.name}</span>
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <Link
                  key={relatedProduct._id}
                  href={`/products/${relatedProduct.slug}`}
                  className="group bg-dark-900 border border-dark-800 rounded-lg overflow-hidden hover:border-neon-cyan transition-all hover:-translate-y-1"
                >
                  <div className="relative aspect-square bg-dark-800">
                    {relatedProduct.images?.[0] && (
                      <Image
                        src={relatedProduct.images[0].url}
                        alt={relatedProduct.images[0].alt || relatedProduct.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    )}
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-white/40 uppercase tracking-wider mb-1">
                      {relatedProduct.brand}
                    </p>
                    <h3 className="font-display font-bold text-white group-hover:text-neon-cyan transition-colors line-clamp-2">
                      {relatedProduct.title}
                    </h3>
                    <p className="font-mono text-neon-cyan mt-2">
                      ¥{relatedProduct.price.toLocaleString()}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
