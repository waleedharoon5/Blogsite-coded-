import Link from 'next/link';
import Image from 'next/image';
import { BlogPost } from '@/types';
import { formatDate } from '@/lib/utils';

interface BlogCardProps {
  post: BlogPost;
  featured?: boolean;
}

export function BlogCard({ post, featured = false }: BlogCardProps) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <article
        className={`relative overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 dark:bg-gray-800 ${
          featured ? 'md:flex' : ''
        }`}
      >
        {/* Image Container */}
        <div
          className={`relative overflow-hidden ${
            featured ? 'md:w-1/2 h-64 md:h-auto' : 'h-48'
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Category Badge */}
          <div className="absolute top-4 left-4 z-20">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r ${post.category.gradient} shadow-lg`}
            >
              <span>{post.category.icon}</span>
              {post.category.name}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className={`p-6 ${featured ? 'md:w-1/2 md:flex md:flex-col md:justify-center' : ''}`}>
          <h3
            className={`font-bold text-gray-900 dark:text-white group-hover:text-violet-600 transition-colors line-clamp-2 ${
              featured ? 'text-2xl md:text-3xl' : 'text-lg'
            }`}
          >
            {post.title}
          </h3>
          
          <p className={`mt-3 text-gray-600 dark:text-gray-300 line-clamp-2 ${featured ? 'text-base' : 'text-sm'}`}>
            {post.excerpt}
          </p>
          
          {/* Meta Info */}
          <div className="mt-4 flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
            {/* Author */}
            <div className="flex items-center gap-2">
              {post.author.avatar && (
                <Image
                  src={post.author.avatar}
                  alt={post.author.name}
                  width={24}
                  height={24}
                  className="rounded-full"
                />
              )}
              <span className="font-medium">{post.author.name}</span>
            </div>
            
            <span className="text-gray-300 dark:text-gray-600">•</span>
            
            {/* Date */}
            <span>{formatDate(post.publishedAt)}</span>
            
            <span className="text-gray-300 dark:text-gray-600">•</span>
            
            {/* Read Time */}
            <span>{post.readTime} min read</span>
          </div>
          
          {/* Tags (only on featured) */}
          {featured && post.tags && (
            <div className="mt-4 flex flex-wrap gap-2">
              {post.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}
