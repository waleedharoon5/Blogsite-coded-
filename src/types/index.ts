// Blog Post Types
export interface Author {
  name: string;
  avatar?: string;
  bio?: string;
}

export interface AffiliateProduct {
  id: string;
  name: string;
  image: string;
  price: string;
  originalPrice?: string;
  rating: number;
  reviewCount: number;
  affiliateUrl: string;
  store: 'amazon' | 'other';
  badge?: string; // "Best Seller", "Top Pick", etc.
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  category: Category;
  author: Author;
  publishedAt: string;
  updatedAt?: string;
  readTime: number; // in minutes
  tags: string[];
  featured?: boolean;
  products?: AffiliateProduct[];
  content?: string; // Markdown content
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  color: string; // Tailwind color class
  gradient: string;
}

// Site Configuration
export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  author: Author;
  social: {
    twitter?: string;
    instagram?: string;
    youtube?: string;
  };
}
