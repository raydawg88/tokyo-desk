import { HeroSection } from "@/components/layout/hero-section";
import { ProductGrid } from "@/components/products/product-grid";
import { getFeaturedProducts, mockCategories, getFeaturedArticles } from "@/lib/data/mock-products";
import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();
  const featuredArticles = getFeaturedArticles();

  return (
    <main>
      {/* Hero Section */}
      <HeroSection />

      {/* Featured Products Section */}
      <section className="py-20 bg-dark-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="font-japanese text-white/30 text-sm mb-2">注目の製品</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
                Featured <span className="text-neon-cyan text-glow-cyan">Products</span>
              </h2>
              <p className="text-white/60 mt-3 max-w-xl">
                Hand-picked tech and gadgets exclusive to Japan. Each product represents the pinnacle of Japanese engineering and design.
              </p>
            </div>
            <Link
              href="/products"
              className="hidden sm:flex items-center gap-2 text-white/60 hover:text-neon-cyan transition-colors group"
            >
              View All
              <svg
                className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <ProductGrid products={featuredProducts} columns={4} showFeatured />

          <div className="mt-8 sm:hidden text-center">
            <Link href="/products" className="btn-secondary">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-dark-900 relative overflow-hidden">
        {/* Background decoration */}
        <div
          className="absolute top-1/2 left-0 w-[400px] h-[400px] -translate-y-1/2 -translate-x-1/2 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(255, 0, 255, 0.08) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-12">
            <p className="font-japanese text-white/30 text-sm mb-2">カテゴリー</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              Browse by <span className="text-neon-magenta text-glow-magenta">Category</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {mockCategories.map((category) => (
              <Link
                key={category._id}
                href={`/products?category=${category.slug}`}
                className="group relative bg-dark-800 border border-dark-700 rounded-lg p-6 text-center transition-all duration-300 hover:border-opacity-50 hover:-translate-y-1"
                style={{
                  ["--category-color" as string]: category.color,
                }}
              >
                {/* Glow effect on hover */}
                <div
                  className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    boxShadow: `0 0 30px ${category.color}20, inset 0 0 30px ${category.color}10`,
                  }}
                />

                <div
                  className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center"
                  style={{ backgroundColor: `${category.color}20` }}
                >
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                </div>

                <h3 className="font-display font-bold text-white group-hover:text-[var(--category-color)] transition-colors">
                  {category.name}
                </h3>
                <p className="text-sm text-white/40 mt-1">{category.productCount} products</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Japan Section */}
      <section className="py-20 bg-dark-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="font-japanese text-white/30 text-sm mb-2">なぜ日本？</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-6">
                Why <span className="text-neon-yellow text-glow-yellow">Japan</span>?
              </h2>
              <div className="space-y-6 text-white/70">
                <p>
                  Japan has always been at the forefront of innovation, creating products that combine
                  cutting-edge technology with meticulous craftsmanship. Many of the best products never
                  leave Japan&apos;s shores.
                </p>
                <p>
                  From the legendary HHKB keyboards beloved by programmers to audio equipment that
                  audiophiles dream about, Japanese manufacturers create products for people who
                  appreciate quality over convenience.
                </p>
                <p>
                  We curate the best Japan-exclusive products and show you exactly how to get them,
                  whether through proxy services, international shipping, or authorized retailers.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-6">
                {[
                  { value: "100+", label: "Products" },
                  { value: "50+", label: "Brands" },
                  { value: "5", label: "Categories" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-2xl font-bold text-neon-cyan">{stat.value}</p>
                    <p className="text-sm text-white/50">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              {/* Decorative frame */}
              <div className="absolute -inset-4 border border-dark-700 rounded-lg" />
              <div className="absolute -inset-4 border border-neon-cyan/20 rounded-lg translate-x-2 translate-y-2" />

              <div className="relative aspect-[4/3] bg-dark-800 rounded-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&h=600&fit=crop"
                  alt="Japanese technology and craftsmanship"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-transparent to-transparent" />

                {/* Japanese text overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="font-japanese text-white/60 text-sm">日本のテクノロジー</p>
                  <p className="font-display text-white text-lg font-bold">Japanese Innovation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Article Section */}
      {featuredArticles.length > 0 && (
        <section className="py-20 bg-dark-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="font-japanese text-white/30 text-sm mb-2">読み物</p>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
                  Latest <span className="text-neon-magenta text-glow-magenta">Stories</span>
                </h2>
              </div>
              <Link
                href="/articles"
                className="hidden sm:flex items-center gap-2 text-white/60 hover:text-neon-magenta transition-colors group"
              >
                All Articles
                <svg
                  className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {featuredArticles.map((article) => (
                <Link
                  key={article._id}
                  href={`/articles/${article.slug}`}
                  className="group block bg-dark-800 border border-dark-700 rounded-lg overflow-hidden transition-all duration-300 hover:border-neon-magenta hover:shadow-glow-magenta hover:-translate-y-1"
                >
                  <div className="relative aspect-[16/9]">
                    <Image
                      src={article.coverImage.url}
                      alt={article.coverImage.alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/50 to-transparent" />

                    {/* Reading time badge */}
                    <div className="absolute top-4 right-4">
                      <span className="badge bg-dark-800/80 text-white/80 backdrop-blur-sm">
                        {article.readingTime} min read
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      {article.categories?.map((cat) => (
                        <span
                          key={cat._id}
                          className="badge"
                          style={{ backgroundColor: cat.color, color: "#fff" }}
                        >
                          {cat.name}
                        </span>
                      ))}
                    </div>

                    <h3 className="font-display text-xl font-bold text-white group-hover:text-neon-magenta transition-colors mb-2">
                      {article.title}
                    </h3>
                    <p className="text-white/60 line-clamp-2">{article.excerpt}</p>

                    <div className="flex items-center gap-3 mt-4 pt-4 border-t border-dark-700">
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
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter Section */}
      <section className="py-20 bg-dark-950 relative overflow-hidden">
        {/* Background decorations */}
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(0, 240, 255, 0.1) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(255, 0, 255, 0.08) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <p className="font-japanese text-white/30 text-sm mb-2">ニュースレター</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Stay <span className="text-neon-cyan text-glow-cyan">Connected</span>
          </h2>
          <p className="text-white/60 mb-8 max-w-xl mx-auto">
            Get weekly updates on the latest Japan-exclusive products, buying guides, and insider tips
            on importing from Japan.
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

          <p className="text-xs text-white/40 mt-4">
            No spam. Unsubscribe anytime. We respect your privacy.
          </p>
        </div>
      </section>
    </main>
  );
}
