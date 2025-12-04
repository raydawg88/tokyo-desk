"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-dark-950 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        {/* 404 Number */}
        <div className="relative mb-8">
          <span className="font-display text-[150px] md:text-[200px] font-bold text-dark-800 leading-none">
            404
          </span>
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{
              textShadow: "0 0 40px rgba(0, 240, 255, 0.5)",
            }}
          >
            <span className="font-display text-[150px] md:text-[200px] font-bold text-neon-cyan/20 leading-none">
              404
            </span>
          </div>
        </div>

        {/* Message */}
        <p className="font-japanese text-white/30 text-sm mb-2">ページが見つかりません</p>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-white mb-4">
          Page Not Found
        </h1>
        <p className="text-white/60 max-w-md mx-auto mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back
          on track.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="btn-primary">
            Go Home
          </Link>
          <Link href="/products" className="btn-secondary">
            Browse Products
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
