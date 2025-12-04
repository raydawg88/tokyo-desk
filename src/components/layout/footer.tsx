import Link from "next/link";
import { Twitter, Instagram, Youtube } from "lucide-react";
import { NewsletterForm } from "@/components/shared/newsletter-form";

const footerLinks = {
  products: [
    { href: "/products", label: "All Products" },
    { href: "/categories/tech", label: "Desk Tech" },
    { href: "/categories/stationery", label: "Stationery" },
    { href: "/categories/lifestyle", label: "Home & Lifestyle" },
    { href: "/categories/audio", label: "Audio" },
  ],
  editorial: [
    { href: "/editorial", label: "All Articles" },
    { href: "/editorial/guides", label: "Buying Guides" },
    { href: "/editorial/culture", label: "Japan Culture" },
    { href: "/editorial/featured", label: "Featured" },
  ],
  company: [
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
    { href: "/affiliate-disclosure", label: "Affiliate Disclosure" },
  ],
};

const socialLinks = [
  { href: "https://twitter.com/tokyodesk", icon: Twitter, label: "Twitter" },
  { href: "https://instagram.com/tokyodesk", icon: Instagram, label: "Instagram" },
  { href: "https://youtube.com/@tokyodesk", icon: Youtube, label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="bg-dark-950 border-t border-dark-800">
      {/* Newsletter Section */}
      <div className="border-b border-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div>
              <h2 className="font-display text-2xl lg:text-3xl font-bold text-white mb-3">
                Get Tokyo in Your Inbox
              </h2>
              <p className="text-white/60 max-w-md">
                Weekly curated picks of Japan-exclusive products, cultural stories,
                and design inspiration. No spam, unsubscribe anytime.
              </p>
            </div>
            <NewsletterForm variant="footer" />
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <span className="font-display text-xl font-bold tracking-wider">
                <span className="text-white">TOKYO</span>
                <span className="text-neon-cyan">DESK</span>
              </span>
            </Link>
            <p className="text-white/50 text-sm mb-4 font-japanese">
              東京デスク
            </p>
            <p className="text-white/60 text-sm leading-relaxed">
              Curating the finest Japan-exclusive products for design enthusiasts worldwide.
            </p>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-white/50 hover:text-neon-cyan hover:shadow-glow-cyan-sm transition-all duration-300 rounded"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Products Column */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Products
            </h3>
            <ul className="space-y-2">
              {footerLinks.products.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-neon-cyan transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Editorial Column */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Editorial
            </h3>
            <ul className="space-y-2">
              {footerLinks.editorial.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-neon-cyan transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-neon-cyan transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-dark-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} Tokyo Desk. All rights reserved.
          </p>
          <p className="text-xs text-white/30">
            Affiliate links help support our editorial mission.{" "}
            <Link href="/affiliate-disclosure" className="underline hover:text-white/50">
              Learn more
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
