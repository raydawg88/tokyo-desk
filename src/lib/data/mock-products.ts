import type { Product, Category, Article, Author } from "@/types/product";

export const mockCategories: Category[] = [
  {
    _id: "cat-1",
    name: "Desk Tech",
    slug: "desk-tech",
    description: "Cutting-edge technology for your workspace",
    color: "#00F0FF",
    productCount: 24,
  },
  {
    _id: "cat-2",
    name: "Stationery",
    slug: "stationery",
    description: "Premium Japanese stationery and writing instruments",
    color: "#FF00FF",
    productCount: 18,
  },
  {
    _id: "cat-3",
    name: "Audio",
    slug: "audio",
    description: "High-fidelity audio equipment from Japan",
    color: "#F0FF00",
    productCount: 12,
  },
  {
    _id: "cat-4",
    name: "Home & Lifestyle",
    slug: "home-lifestyle",
    description: "Japanese design for everyday living",
    color: "#00FF88",
    productCount: 15,
  },
  {
    _id: "cat-5",
    name: "Tools & EDC",
    slug: "tools-edc",
    description: "Precision tools and everyday carry essentials",
    color: "#FFAA00",
    productCount: 8,
  },
];

export const mockProducts: Product[] = [
  {
    _id: "prod-1",
    title: "Balmuda The Toaster",
    slug: "balmuda-the-toaster",
    japaneseTitle: "バルミューダ ザ・トースター",
    description:
      "Revolutionary steam technology toaster that makes bread taste bakery-fresh. Uses a unique steam system to create the perfect crispy exterior and soft interior.",
    brand: "BALMUDA",
    manufacturer: "Balmuda Inc.",
    price: 30000,
    priceUSD: 195,
    category: mockCategories[3],
    images: [
      {
        url: "https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=800&h=600&fit=crop",
        alt: "Balmuda The Toaster - Black",
      },
    ],
    specifications: [
      { label: "Dimensions", value: "357 × 321 × 209 mm" },
      { label: "Weight", value: "4.4 kg" },
      { label: "Power", value: "1300W" },
      { label: "Voltage", value: "100V (Japan)" },
    ],
    purchaseLinks: [
      { retailer: "Amazon Japan", url: "https://amazon.co.jp", shipsInternationally: false },
      { retailer: "ZenMarket", url: "https://zenmarket.jp", shipsInternationally: true },
    ],
    tags: ["kitchen", "toaster", "design", "premium"],
    featured: true,
    japanExclusive: true,
    availabilityStatus: "in_stock",
    publishedAt: "2024-01-15T00:00:00Z",
  },
  {
    _id: "prod-2",
    title: "Sony Walkman NW-WM1ZM2",
    slug: "sony-walkman-nw-wm1zm2",
    japaneseTitle: "ソニー ウォークマン NW-WM1ZM2",
    description:
      "Signature Series gold-plated digital audio player with oxygen-free copper chassis. The pinnacle of portable high-resolution audio.",
    brand: "Sony",
    manufacturer: "Sony Corporation",
    price: 400000,
    priceUSD: 2600,
    category: mockCategories[2],
    images: [
      {
        url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
        alt: "Sony Walkman NW-WM1ZM2",
      },
    ],
    specifications: [
      { label: "Storage", value: "256GB" },
      { label: "Battery Life", value: "40 hours" },
      { label: "Weight", value: "490g" },
      { label: "DAC", value: "DSD 11.2MHz" },
    ],
    purchaseLinks: [
      { retailer: "Sony Japan", url: "https://sony.jp", shipsInternationally: false },
    ],
    tags: ["audio", "walkman", "hi-fi", "premium", "gold"],
    featured: true,
    japanExclusive: true,
    availabilityStatus: "limited",
    publishedAt: "2024-01-10T00:00:00Z",
  },
  {
    _id: "prod-3",
    title: "HHKB Professional Hybrid Type-S",
    slug: "hhkb-professional-hybrid-type-s",
    japaneseTitle: "HHKB プロフェッショナル ハイブリッド Type-S",
    description:
      "The legendary Happy Hacking Keyboard with Topre switches, Bluetooth connectivity, and silent operation. The ultimate keyboard for programmers.",
    brand: "PFU",
    manufacturer: "PFU Limited",
    price: 36850,
    priceUSD: 240,
    category: mockCategories[0],
    images: [
      {
        url: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&h=600&fit=crop",
        alt: "HHKB Professional Hybrid Type-S",
      },
    ],
    specifications: [
      { label: "Switch Type", value: "Topre (45g)" },
      { label: "Layout", value: "60% Compact" },
      { label: "Connectivity", value: "USB-C / Bluetooth" },
      { label: "Battery", value: "3 months" },
    ],
    purchaseLinks: [
      { retailer: "PFU Direct", url: "https://www.pfu.fujitsu.com/hhkeyboard/", shipsInternationally: false },
      { retailer: "Amazon Japan", url: "https://amazon.co.jp", shipsInternationally: false },
    ],
    tags: ["keyboard", "mechanical", "programming", "topre"],
    featured: true,
    japanExclusive: false,
    availabilityStatus: "in_stock",
    publishedAt: "2024-01-05T00:00:00Z",
  },
  {
    _id: "prod-4",
    title: "Midori MD Notebook A5",
    slug: "midori-md-notebook-a5",
    japaneseTitle: "ミドリ MDノート A5",
    description:
      "Premium fountain pen-friendly paper notebook. MD Paper is designed for smooth writing and minimal show-through.",
    brand: "Midori",
    manufacturer: "Designphil",
    price: 880,
    priceUSD: 6,
    category: mockCategories[1],
    images: [
      {
        url: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&h=600&fit=crop",
        alt: "Midori MD Notebook",
      },
    ],
    specifications: [
      { label: "Size", value: "A5 (148 × 210mm)" },
      { label: "Pages", value: "176 pages" },
      { label: "Paper", value: "MD Paper (cream)" },
      { label: "Binding", value: "Thread-bound" },
    ],
    purchaseLinks: [
      { retailer: "JetPens", url: "https://jetpens.com", shipsInternationally: true },
    ],
    tags: ["notebook", "stationery", "fountain-pen", "paper"],
    featured: false,
    japanExclusive: false,
    availabilityStatus: "in_stock",
    publishedAt: "2024-01-01T00:00:00Z",
  },
  {
    _id: "prod-5",
    title: "Sharp Plasmacluster Air Purifier",
    slug: "sharp-plasmacluster-air-purifier",
    japaneseTitle: "シャープ プラズマクラスター空気清浄機",
    description:
      "Japan-exclusive air purifier with proprietary Plasmacluster ion technology. Removes 99.97% of airborne particles and neutralizes odors.",
    brand: "Sharp",
    manufacturer: "Sharp Corporation",
    price: 45000,
    priceUSD: 290,
    category: mockCategories[3],
    images: [
      {
        url: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&h=600&fit=crop",
        alt: "Sharp Plasmacluster Air Purifier",
      },
    ],
    specifications: [
      { label: "Room Size", value: "Up to 23 tatami" },
      { label: "CADR", value: "360 m³/h" },
      { label: "Noise Level", value: "18-53 dB" },
      { label: "Features", value: "Humidifier, HEPA" },
    ],
    purchaseLinks: [
      { retailer: "Amazon Japan", url: "https://amazon.co.jp", shipsInternationally: false },
    ],
    tags: ["air-purifier", "plasmacluster", "home", "health"],
    featured: false,
    japanExclusive: true,
    availabilityStatus: "in_stock",
    publishedAt: "2023-12-20T00:00:00Z",
  },
  {
    _id: "prod-6",
    title: "Casio G-Shock MRG-B2000",
    slug: "casio-g-shock-mrg-b2000",
    japaneseTitle: "カシオ G-SHOCK MRG-B2000",
    description:
      "Premium titanium G-Shock with traditional Japanese craftsmanship. Hand-finished by master artisans in Yamagata.",
    brand: "Casio",
    manufacturer: "Casio Computer Co.",
    price: 350000,
    priceUSD: 2275,
    category: mockCategories[4],
    images: [
      {
        url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=600&fit=crop",
        alt: "Casio G-Shock MRG-B2000",
      },
    ],
    specifications: [
      { label: "Material", value: "Titanium (Cobarion)" },
      { label: "Movement", value: "Tough Solar" },
      { label: "Water Resistance", value: "200m" },
      { label: "Bluetooth", value: "Yes" },
    ],
    purchaseLinks: [
      { retailer: "G-Shock Japan", url: "https://gshock.casio.com/jp/", shipsInternationally: false },
    ],
    tags: ["watch", "g-shock", "titanium", "premium", "limited"],
    featured: true,
    japanExclusive: true,
    availabilityStatus: "limited",
    publishedAt: "2023-12-15T00:00:00Z",
  },
  {
    _id: "prod-7",
    title: "Panasonic Lamdash Pro ES-LV9U",
    slug: "panasonic-lamdash-pro-es-lv9u",
    japaneseTitle: "パナソニック ラムダッシュ プロ ES-LV9U",
    description:
      "Japan's most advanced electric shaver with 6-blade system and AI sensor technology. Achieves closer shave than manual razors.",
    brand: "Panasonic",
    manufacturer: "Panasonic Corporation",
    price: 65000,
    priceUSD: 420,
    category: mockCategories[3],
    images: [
      {
        url: "https://images.unsplash.com/photo-1621607505637-421c5c13f01d?w=800&h=600&fit=crop",
        alt: "Panasonic Lamdash Pro",
      },
    ],
    specifications: [
      { label: "Blades", value: "6-blade system" },
      { label: "Motor", value: "Linear Motor (14,000 CPM)" },
      { label: "Battery", value: "50 min runtime" },
      { label: "Cleaning", value: "Auto cleaning dock" },
    ],
    purchaseLinks: [
      { retailer: "Panasonic Japan", url: "https://panasonic.jp", shipsInternationally: false },
    ],
    tags: ["grooming", "shaver", "premium", "electronics"],
    featured: false,
    japanExclusive: true,
    availabilityStatus: "in_stock",
    publishedAt: "2023-12-10T00:00:00Z",
  },
  {
    _id: "prod-8",
    title: "Sony Reon Pocket 4",
    slug: "sony-reon-pocket-4",
    japaneseTitle: "ソニー レオンポケット 4",
    description:
      "Wearable personal air conditioner that attaches to the back of your neck. Provides instant cooling or warming on demand.",
    brand: "Sony",
    manufacturer: "Sony Corporation",
    price: 16000,
    priceUSD: 104,
    category: mockCategories[0],
    images: [
      {
        url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop",
        alt: "Sony Reon Pocket 4",
      },
    ],
    specifications: [
      { label: "Cooling", value: "-13°C from body temp" },
      { label: "Heating", value: "+8.5°C from ambient" },
      { label: "Battery", value: "5-9 hours" },
      { label: "Weight", value: "63g" },
    ],
    purchaseLinks: [
      { retailer: "Sony Japan", url: "https://sony.jp", shipsInternationally: false },
    ],
    tags: ["wearable", "cooling", "gadget", "tech"],
    featured: false,
    japanExclusive: true,
    availabilityStatus: "in_stock",
    publishedAt: "2023-12-05T00:00:00Z",
  },
];

export const mockAuthors: Author[] = [
  {
    _id: "author-1",
    name: "Kenji Tanaka",
    slug: "kenji-tanaka",
    bio: "Tokyo-based tech journalist covering Japanese innovation and design for over 10 years.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
    twitter: "@kenjitanaka",
  },
];

export const mockArticles: Article[] = [
  {
    _id: "article-1",
    title: "Why Japanese Kitchen Appliances Are Built Different",
    slug: "why-japanese-kitchen-appliances-are-built-different",
    subtitle: "The engineering philosophy behind Japan's obsession with perfect toast",
    excerpt:
      "From the Balmuda toaster to the Zojirushi rice cooker, Japanese kitchen appliances represent a unique approach to design that prioritizes perfection over features.",
    coverImage: {
      url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=800&fit=crop",
      alt: "Japanese kitchen with modern appliances",
    },
    author: mockAuthors[0],
    publishedAt: "2024-01-20T00:00:00Z",
    body: [],
    relatedProducts: [mockProducts[0]],
    categories: [mockCategories[3]],
    tags: ["kitchen", "design", "culture"],
    featured: true,
    readingTime: 8,
  },
  {
    _id: "article-2",
    title: "The Complete Guide to Japanese Mechanical Keyboards",
    slug: "complete-guide-japanese-mechanical-keyboards",
    subtitle: "From HHKB to Realforce: Understanding Japan's keyboard culture",
    excerpt:
      "Japan has developed a unique keyboard culture that values feel and sound over flashy RGB. Here's everything you need to know about Topre switches and beyond.",
    coverImage: {
      url: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=1200&h=800&fit=crop",
      alt: "Japanese mechanical keyboard setup",
    },
    author: mockAuthors[0],
    publishedAt: "2024-01-15T00:00:00Z",
    body: [],
    relatedProducts: [mockProducts[2]],
    categories: [mockCategories[0]],
    tags: ["keyboards", "tech", "guide"],
    featured: false,
    readingTime: 12,
  },
];

// Helper functions
export function getFeaturedProducts(): Product[] {
  return mockProducts.filter((p) => p.featured);
}

export function getProductBySlug(slug: string): Product | undefined {
  return mockProducts.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return mockProducts.filter((p) => p.category.slug === categorySlug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return mockCategories.find((c) => c.slug === slug);
}

export function getFeaturedArticles(): Article[] {
  return mockArticles.filter((a) => a.featured);
}

export function getArticleBySlug(slug: string): Article | undefined {
  return mockArticles.find((a) => a.slug === slug);
}
