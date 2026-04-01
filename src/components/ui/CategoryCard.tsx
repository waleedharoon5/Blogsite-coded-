import Link from 'next/link';
import { Category } from '@/types';

interface CategoryCardProps {
  category: Category;
  postCount?: number;
}

export function CategoryCard({ category, postCount }: CategoryCardProps) {
  return (
    <Link href={`/category/${category.slug}`} className="group block">
      <div className="relative overflow-hidden rounded-2xl p-6 bg-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 dark:bg-gray-800">
        {/* Gradient Background Decoration */}
        <div
          className={`absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br ${category.gradient} opacity-20 group-hover:opacity-30 transition-opacity`}
        />
        
        {/* Icon */}
        <div className="relative">
          <span className="text-5xl">{category.icon}</span>
        </div>
        
        {/* Content */}
        <div className="relative mt-4">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-violet-600 transition-colors">
            {category.name}
          </h3>
          
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
            {category.description}
          </p>
          
          {postCount !== undefined && (
            <p className="mt-3 text-sm font-semibold text-violet-600 dark:text-violet-400">
              {postCount} {postCount === 1 ? 'article' : 'articles'} →
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
