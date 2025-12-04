"use client";

import { useParams, notFound } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { getArticleBySlug, mockArticles } from "@/lib/data/mock-products";
import { ArrowLeft, Clock, Share2, Twitter } from "lucide-react";

export default function ArticleDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const {
    title,
    subtitle,
    coverImage,
    author,
    publishedAt,
    readingTime,
    categories,
    relatedProducts,
    excerpt,
  } = article;

  // Get other articles for "more articles" section
  const moreArticles = mockArticles.filter((a) => a._id !== article._id).slice(0, 3);

  const shareOnTwitter = () => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(title);
    window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, "_blank");
  };

  return (
    <main className="min-h-screen bg-dark-950 pt-24">
      {/* Back Navigation */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <Link
          href="/articles"
          className="inline-flex items-center gap-2 text-white/60 hover:text-neon-magenta transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Articles
        </Link>
      </div>

      {/* Article Header */}
      <article>
        <header className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Categories */}
            <div className="flex items-center gap-2 mb-4">
              {categories?.map((cat) => (
                <Link
                  key={cat._id}
                  href={`/articles?category=${cat.slug}`}
                  className="badge hover:opacity-80 transition-opacity"
                  style={{ backgroundColor: cat.color, color: "#fff" }}
                >
                  {cat.name}
                </Link>
              ))}
            </div>

            {/* Title */}
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
              {title}
            </h1>

            {/* Subtitle */}
            {subtitle && (
              <p className="text-xl text-white/60 mb-6">{subtitle}</p>
            )}

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-white/50">
              {/* Author */}
              <div className="flex items-center gap-3">
                {author.avatar && (
                  <Image
                    src={author.avatar}
                    alt={author.name}
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                )}
                <div>
                  <p className="text-white font-medium">{author.name}</p>
                  {author.twitter && (
                    <a
                      href={`https://twitter.com/${author.twitter.replace("@", "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neon-cyan hover:underline"
                    >
                      {author.twitter}
                    </a>
                  )}
                </div>
              </div>

              {/* Date */}
              <span>
                {new Date(publishedAt).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>

              {/* Reading time */}
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {readingTime} min read
              </span>
            </div>
          </motion.div>
        </header>

        {/* Cover Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-12"
        >
          <div className="relative aspect-[16/9] rounded-lg overflow-hidden">
            <Image
              src={coverImage.url}
              alt={coverImage.alt}
              fill
              className="object-cover"
              priority
            />
          </div>
          {coverImage.caption && (
            <p className="text-sm text-white/40 mt-2 text-center">{coverImage.caption}</p>
          )}
        </motion.div>

        {/* Article Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          {/* Placeholder article content since we don't have full body content */}
          <div className="prose prose-invert prose-lg max-w-none">
            <p className="lead text-xl text-white/80">{excerpt}</p>

            <p className="text-white/70">
              Japan has long been a leader in technology and design, creating products that
              blend innovation with meticulous attention to detail. From kitchen appliances
              to audio equipment, Japanese manufacturers consistently push the boundaries
              of what&apos;s possible while maintaining a focus on user experience.
            </p>

            <h2 className="font-display text-2xl font-bold text-white mt-8 mb-4">
              The Philosophy Behind Japanese Design
            </h2>

            <p className="text-white/70">
              Japanese product design is rooted in concepts like &quot;monozukuri&quot; (the art of
              making things) and &quot;kaizen&quot; (continuous improvement). These principles drive
              manufacturers to refine their products over generations, often resulting in
              items that seem simple on the surface but reveal incredible depth upon use.
            </p>

            <blockquote className="border-l-4 border-neon-cyan pl-6 my-8 text-white/60 italic">
              &quot;The details are not the details. They make the design.&quot;
              <cite className="block text-sm text-white/40 mt-2 not-italic">— Charles Eames</cite>
            </blockquote>

            <p className="text-white/70">
              This attention to detail is evident in products like the Balmuda toaster,
              which uses a unique steam system to achieve results that seem almost magical.
              Or the HHKB keyboard, whose compact layout and Topre switches have earned it
              a cult following among programmers worldwide.
            </p>

            <h2 className="font-display text-2xl font-bold text-white mt-8 mb-4">
              Why These Products Stay in Japan
            </h2>

            <p className="text-white/70">
              Many of the best Japanese products never make it to international markets.
              There are several reasons for this: voltage differences, localized features,
              and the relatively small size of the export market compared to domestic demand.
            </p>

            <p className="text-white/70">
              For enthusiasts willing to navigate proxy services and voltage converters,
              these Japan-exclusive products represent some of the most thoughtfully designed
              items you can own. They&apos;re not just products—they&apos;re artifacts of a design
              culture that prioritizes perfection over mass-market appeal.
            </p>
          </div>

          {/* Share */}
          <div className="flex items-center gap-4 mt-12 pt-8 border-t border-dark-800">
            <span className="text-white/60 text-sm">Share this article:</span>
            <button
              onClick={shareOnTwitter}
              className="p-2 bg-dark-800 rounded-lg hover:bg-dark-700 transition-colors text-white/60 hover:text-white"
            >
              <Twitter className="w-5 h-5" />
            </button>
            <button
              onClick={() => navigator.clipboard.writeText(window.location.href)}
              className="p-2 bg-dark-800 rounded-lg hover:bg-dark-700 transition-colors text-white/60 hover:text-white"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        {/* Related Products */}
        {relatedProducts && relatedProducts.length > 0 && (
          <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h2 className="font-display text-2xl font-bold text-white mb-8">
              Products in This Article
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((product) => (
                <Link
                  key={product._id}
                  href={`/products/${product.slug}`}
                  className="group bg-dark-900 border border-dark-800 rounded-lg overflow-hidden hover:border-neon-cyan transition-all hover:-translate-y-1"
                >
                  <div className="relative aspect-square bg-dark-800">
                    {product.images?.[0] && (
                      <Image
                        src={product.images[0].url}
                        alt={product.images[0].alt || product.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    )}
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-white/40 uppercase tracking-wider mb-1">
                      {product.brand}
                    </p>
                    <h3 className="font-display font-bold text-white group-hover:text-neon-cyan transition-colors line-clamp-2">
                      {product.title}
                    </h3>
                    <p className="font-mono text-neon-cyan mt-2">
                      ¥{product.price.toLocaleString()}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* More Articles */}
        {moreArticles.length > 0 && (
          <section className="bg-dark-900 border-t border-dark-800 py-16">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="font-display text-2xl font-bold text-white mb-8">
                More <span className="text-neon-magenta">Stories</span>
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {moreArticles.map((a) => (
                  <Link
                    key={a._id}
                    href={`/articles/${a.slug}`}
                    className="group bg-dark-800 border border-dark-700 rounded-lg overflow-hidden hover:border-neon-magenta transition-all hover:-translate-y-1"
                  >
                    <div className="relative aspect-[16/10]">
                      <Image
                        src={a.coverImage.url}
                        alt={a.coverImage.alt}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-display font-bold text-white group-hover:text-neon-magenta transition-colors line-clamp-2">
                        {a.title}
                      </h3>
                      <p className="text-sm text-white/40 mt-2">{a.readingTime} min read</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </article>
    </main>
  );
}
