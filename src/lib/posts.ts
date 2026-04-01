import { BlogPost, AffiliateProduct } from '@/types';
import { categories, getCategoryBySlug } from '@/config/site';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const postsDirectory = path.join(process.cwd(), 'src/content/posts');

// Get all post slugs (file names without .md)
export function getPostSlugs(): string[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }
  const files = fs.readdirSync(postsDirectory);
  return files
    .filter((file) => file.endsWith('.md'))
    .map((file) => file.replace(/\.md$/, ''));
}

// Get a single post by slug
export function getPostBySlug(slug: string): BlogPost | undefined {
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  
  if (!fs.existsSync(fullPath)) {
    return undefined;
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  const category = getCategoryBySlug(data.category) || categories[0];

  const products: AffiliateProduct[] = (data.products || []).map((p: any, index: number) => ({
    id: `product-${index}`,
    name: p.name,
    image: p.image,
    price: p.price,
    originalPrice: p.originalPrice,
    rating: p.rating,
    reviewCount: p.reviewCount,
    affiliateUrl: p.affiliateUrl,
    store: 'amazon' as const,
    badge: p.badge,
  }));

  return {
    slug,
    title: data.title,
    excerpt: data.excerpt,
    coverImage: data.coverImage,
    category,
    author: {
      name: data.author,
      avatar: data.authorImage,
    },
    publishedAt: data.date,
    readTime: data.readTime || 5,
    tags: data.tags || [],
    featured: data.featured || false,
    products,
    content, // Raw markdown content
  };
}

// Get all posts
export function getAllPosts(): BlogPost[] {
  const slugs = getPostSlugs();
  const posts = slugs
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is BlogPost => post !== undefined)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  
  return posts;
}

// Get featured posts
export function getFeaturedPosts(): BlogPost[] {
  return getAllPosts().filter((post) => post.featured);
}

// Get posts by category
export function getPostsByCategory(categorySlug: string): BlogPost[] {
  return getAllPosts().filter((post) => post.category.slug === categorySlug);
}

// Get related posts
export function getRelatedPosts(currentSlug: string, limit: number = 3): BlogPost[] {
  const currentPost = getPostBySlug(currentSlug);
  if (!currentPost) return [];
  
  return getAllPosts()
    .filter((post) => post.slug !== currentSlug && post.category.id === currentPost.category.id)
    .slice(0, limit);
}
