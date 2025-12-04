"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Mail, Twitter } from "lucide-react";

export default function AboutPage() {
  const steps = [
    {
      number: "01",
      title: "Discover",
      description:
        "Browse our curated collection of Japan-exclusive products. We research and verify each item to ensure it meets our quality standards.",
    },
    {
      number: "02",
      title: "Research",
      description:
        "Read our in-depth guides and reviews. We provide detailed specifications, real-world usage tips, and honest assessments.",
    },
    {
      number: "03",
      title: "Purchase",
      description:
        "Follow our links to official retailers, proxy services, or international shipping options. We show you every way to get the products.",
    },
    {
      number: "04",
      title: "Enjoy",
      description:
        "Experience the quality and innovation of Japanese products. Join a community of enthusiasts who appreciate exceptional design.",
    },
  ];

  const faqs = [
    {
      question: "What is a proxy service?",
      answer:
        "A proxy service purchases items on your behalf from Japanese retailers that don't ship internationally. Services like ZenMarket, Buyee, and FromJapan handle purchasing, inspection, and international shipping.",
    },
    {
      question: "Will Japanese electronics work in my country?",
      answer:
        "Japanese electronics use 100V/50-60Hz power. Most modern devices with USB or switching power supplies work globally. For high-wattage items like kitchen appliances, you'll need a step-down transformer.",
    },
    {
      question: "How long does shipping from Japan take?",
      answer:
        "Standard shipping takes 2-4 weeks. Express options like DHL or FedEx can arrive in 3-7 days. Factor in processing time at proxy services if applicable.",
    },
    {
      question: "Are there import duties?",
      answer:
        "Import duties vary by country and product category. Most countries have duty-free thresholds. Research your local customs regulations or use the proxy service's duty estimation tools.",
    },
    {
      question: "Do you sell products directly?",
      answer:
        "No, Tokyo Desk is a curation and information platform. We provide links to official retailers and proxy services where you can purchase products.",
    },
    {
      question: "How do you choose products to feature?",
      answer:
        "We look for products that represent the best of Japanese design and innovation—items that are exclusive to Japan, exceptionally well-made, or offer capabilities not found elsewhere.",
    },
  ];

  return (
    <main className="min-h-screen bg-dark-950 pt-24">
      {/* Hero */}
      <section className="py-20 relative overflow-hidden">
        {/* Background decoration */}
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(0, 240, 255, 0.1) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <p className="font-japanese text-white/30 text-sm mb-2">私たちについて</p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              About <span className="text-neon-cyan text-glow-cyan">Tokyo Desk</span>
            </h1>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Your guide to the best Japan-exclusive products. We curate exceptional tech, gadgets,
              and design objects that showcase Japanese innovation at its finest.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <p className="font-japanese text-white/30 text-sm mb-2">私たちの使命</p>
              <h2 className="font-display text-3xl font-bold text-white mb-6">
                Bridging the Gap Between{" "}
                <span className="text-neon-magenta">Japan</span> and the{" "}
                <span className="text-neon-cyan">World</span>
              </h2>
              <div className="space-y-4 text-white/70">
                <p>
                  Japan produces some of the world&apos;s most innovative and beautifully designed
                  products. From precision-engineered audio equipment to thoughtfully crafted
                  stationery, Japanese manufacturers consistently create items that stand apart.
                </p>
                <p>
                  Yet many of these products never leave Japan. Language barriers, limited
                  international shipping, and niche market positioning keep them hidden from
                  global audiences.
                </p>
                <p>
                  Tokyo Desk exists to change that. We discover, research, and showcase the best
                  Japan-exclusive products, giving you everything you need to find and acquire
                  these exceptional items.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1480796927426-f609979314bd?w=800&h=600&fit=crop"
                  alt="Tokyo cityscape at night"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950/60 to-transparent" />
              </div>
              {/* Decorative frame */}
              <div className="absolute -inset-4 border border-neon-cyan/20 rounded-lg -z-10 translate-x-4 translate-y-4" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="font-japanese text-white/30 text-sm mb-2">使い方</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              How It <span className="text-neon-yellow text-glow-yellow">Works</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-1/2 w-full h-px bg-gradient-to-r from-neon-cyan/50 to-transparent" />
                )}

                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-dark-800 border border-dark-700 mb-4">
                    <span className="font-mono text-2xl text-neon-cyan font-bold">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-white/60 text-sm">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="font-japanese text-white/30 text-sm mb-2">よくある質問</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              Frequently Asked <span className="text-neon-magenta">Questions</span>
            </h2>
          </motion.div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-dark-800 border border-dark-700 rounded-lg p-6"
              >
                <h3 className="font-display font-bold text-white mb-2">{faq.question}</h3>
                <p className="text-white/60 text-sm">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Proxy Services */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="font-japanese text-white/30 text-sm mb-2">プロキシサービス</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              Recommended <span className="text-neon-cyan">Proxy Services</span>
            </h2>
            <p className="text-white/60 mt-4">
              These trusted services can help you purchase from Japanese retailers that don&apos;t
              ship internationally.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: "ZenMarket",
                url: "https://zenmarket.jp",
                description: "Popular choice with competitive fees and English support",
              },
              {
                name: "Buyee",
                url: "https://buyee.jp",
                description: "Backed by Beenos, handles Yahoo Auctions and more",
              },
              {
                name: "FromJapan",
                url: "https://www.fromjapan.co.jp",
                description: "Long-established service with package consolidation",
              },
            ].map((service, index) => (
              <motion.a
                key={service.name}
                href={service.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group block bg-dark-900 border border-dark-800 rounded-lg p-6 hover:border-neon-cyan transition-all"
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-display font-bold text-white group-hover:text-neon-cyan transition-colors">
                    {service.name}
                  </h3>
                  <ExternalLink className="w-4 h-4 text-white/40 group-hover:text-neon-cyan transition-colors" />
                </div>
                <p className="text-sm text-white/60">{service.description}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 bg-dark-900 border-t border-dark-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="font-japanese text-white/30 text-sm mb-2">お問い合わせ</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              Get in <span className="text-neon-magenta">Touch</span>
            </h2>
            <p className="text-white/60 mb-8">
              Have a product suggestion? Want to collaborate? We&apos;d love to hear from you.
            </p>

            <div className="flex justify-center gap-4">
              <a
                href="mailto:hello@tokyodesk.com"
                className="inline-flex items-center gap-2 btn-primary"
              >
                <Mail className="w-5 h-5" />
                Email Us
              </a>
              <a
                href="https://twitter.com/tokyodesk"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 btn-secondary"
              >
                <Twitter className="w-5 h-5" />
                Follow Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-japanese text-white/30 text-sm mb-2">ニュースレター</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Stay <span className="text-neon-cyan text-glow-cyan">Updated</span>
          </h2>
          <p className="text-white/60 mb-8">
            Get weekly updates on new products, buying guides, and insider tips.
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
