"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { mockArticles, mockCategories } from "@/lib/data/mock-products";
import { useState } from "react";

export default function ArticlesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredArticles = selectedCategory
    ? mockArticles.filter((a) => a.categories?.some((c) => c.slug === selectedCategory))
    : mockArticles;

  return (
    <main className="min-h-screen bg-dark-950 pt-24">
      {/* Header */}
      <section className="py-12 border-b border-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-japanese text-white/30 text-sm mb-2">読み物</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white">
              Stories & <span className="text-neon-magenta text-glow-magenta">Guides</span>
            </h1>
            <p className="text-white/60 mt-4 max-w-2xl">
              Deep dives into Japanese product culture, buying guides, and the stories behind the
              brands that make Japan&apos;s tech scene unique.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-6 border-b border-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                !selectedCategory
                  ? "bg-neon-magenta text-white"
                  : "bg-dark-800 text-white/60 hover:text-white"
              }`}
            >
              All Articles
            </button>
            {mockCategories.map((cat) => (
              <button
                key={cat._id}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                  selectedCategory === cat.slug
                    ? "text-dark-950"
                    : "bg-dark-800 text-white/60 hover:text-white"
                }`}
                style={{
                  backgroundColor: selectedCategory === cat.slug ? cat.color : undefined,
                }}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredArticles.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-white/60">No articles found in this category.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article, index) => (
                <motion.article
                  key={article._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <Link
                    href={`/articles/${article.slug}`}
                    className="group block bg-dark-900 border border-dark-800 rounded-lg overflow-hidden transition-all duration-300 hover:border-neon-magenta hover:shadow-glow-magenta hover:-translate-y-1"
                  >
                    <div className="relative aspect-[16/10]">
                      <Image
                        src={article.coverImage.url}
                        alt={article.coverImage.alt}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/30 to-transparent" />

                      {/* Reading time */}
                      <div className="absolute top-4 right-4">
                        <span className="badge bg-dark-800/80 text-white/80 backdrop-blur-sm">
                          {article.readingTime} min
                        </span>
                      </div>

                      {/* Featured badge */}
                      {article.featured && (
                        <div className="absolute top-4 left-4">
                          <span className="badge badge-featured">Featured</span>
                        </div>
                      )}
                    </div>

                    <div className="p-6">
                      {/* Categories */}
                      <div className="flex items-center gap-2 mb-3">
                        {article.categories?.slice(0, 2).map((cat) => (
                          <span
                            key={cat._id}
                            className="badge text-xs"
                            style={{ backgroundColor: cat.color, color: "#fff" }}
                          >
                            {cat.name}
                          </span>
                        ))}
                      </div>

                      <h2 className="font-display text-xl font-bold text-white group-hover:text-neon-magenta transition-colors mb-2 line-clamp-2">
                        {article.title}
                      </h2>

                      {article.subtitle && (
                        <p className="text-sm text-white/50 mb-3 line-clamp-1">
                          {article.subtitle}
                        </p>
                      )}

                      <p className="text-white/60 text-sm line-clamp-2 mb-4">{article.excerpt}</p>

                      {/* Author */}
                      <div className="flex items-center gap-3 pt-4 border-t border-dark-700">
                        {article.author.avatar && (
                          <Image
                            src={article.author.avatar}
                            alt={article.author.name}
                            width={32}
                            height={32}
                            className="rounded-full"
                          />
                        )}
                        <div>
                          <p className="text-sm text-white">{article.author.name}</p>
                          <p className="text-xs text-white/40">
                            {new Date(article.publishedAt).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-dark-900 border-t border-dark-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-japanese text-white/30 text-sm mb-2">購読する</p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-4">
            Want more stories?
          </h2>
          <p className="text-white/60 mb-6">
            Subscribe to get notified when we publish new articles about Japanese products and
            culture.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="input-field flex-1"
              required
            />
            <button type="submit" className="btn-primary whitespace-nowrap">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
