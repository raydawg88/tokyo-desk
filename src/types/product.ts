export interface Product {
  _id: string;
  title: string;
  slug: string;
  japaneseTitle?: string;
  description: string;
  longDescription?: string;
  brand: string;
  manufacturer?: string;
  price: number;
  priceUSD?: number;
  category: Category;
  subcategory?: string;
  images: ProductImage[];
  modelUrl?: string;
  specifications?: Specification[];
  purchaseLinks?: PurchaseLink[];
  tags?: string[];
  featured: boolean;
  japanExclusive: boolean;
  availabilityStatus: "in_stock" | "limited" | "preorder" | "out_of_stock";
  releaseDate?: string;
  publishedAt: string;
  seo?: SEO;
}

export interface ProductImage {
  url: string;
  alt: string;
  caption?: string;
  lqip?: string;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  icon?: string;
  color?: string;
  productCount?: number;
}

export interface Specification {
  label: string;
  value: string;
}

export interface PurchaseLink {
  retailer: string;
  url: string;
  shipsInternationally: boolean;
  price?: number;
}

export interface SEO {
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
}

export interface Article {
  _id: string;
  title: string;
  slug: string;
  subtitle?: string;
  excerpt: string;
  coverImage: ProductImage;
  author: Author;
  publishedAt: string;
  body: unknown[];
  relatedProducts?: Product[];
  categories?: Category[];
  tags?: string[];
  featured: boolean;
  readingTime?: number;
  seo?: SEO;
}

export interface Author {
  _id: string;
  name: string;
  slug: string;
  bio?: string;
  avatar?: string;
  twitter?: string;
  website?: string;
}
