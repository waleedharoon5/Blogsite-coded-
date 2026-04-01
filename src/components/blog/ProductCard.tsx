import Image from 'next/image';
import { AffiliateProduct } from '@/types';
import { getStarArray } from '@/lib/utils';

interface ProductCardProps {
  product: AffiliateProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const stars = getStarArray(product.rating);

  return (
    <div className="relative overflow-hidden rounded-2xl bg-white border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 dark:bg-gray-800 dark:border-gray-700">
      {/* Badge */}
      {product.badge && (
        <div className="absolute top-4 left-4 z-10">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r from-amber-500 to-orange-500 shadow-lg">
            🏆 {product.badge}
          </span>
        </div>
      )}

      {/* Image */}
      <div className="relative h-48 bg-gray-50 dark:bg-gray-900">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain p-4"
        />
      </div>

      {/* Content */}
      <div className="p-5">
        <h4 className="font-bold text-gray-900 dark:text-white line-clamp-2 text-lg">
          {product.name}
        </h4>

        {/* Rating */}
        <div className="mt-2 flex items-center gap-2">
          <div className="flex items-center">
            {stars.map((star, i) => (
              <svg
                key={i}
                className={`w-4 h-4 ${
                  star === 'full'
                    ? 'text-amber-400'
                    : star === 'half'
                    ? 'text-amber-400'
                    : 'text-gray-300'
                }`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {product.rating} ({product.reviewCount.toLocaleString()} reviews)
          </span>
        </div>

        {/* Price */}
        <div className="mt-3 flex items-center gap-2">
          <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            {product.price}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-gray-500 line-through">
              {product.originalPrice}
            </span>
          )}
        </div>

        {/* CTA Button */}
        <a
          href={product.affiliateUrl}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="mt-4 w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M15.53 3.47a.75.75 0 0 0-1.06 0l-4.72 4.72H4.5a.75.75 0 0 0-.75.75v6.12c0 .414.336.75.75.75h5.25l4.72 4.72a.75.75 0 0 0 1.06 0l.22-.22a.75.75 0 0 0 0-1.06L12.56 16h6.69a.75.75 0 0 0 .75-.75V8.75a.75.75 0 0 0-.75-.75h-6.69l3.19-3.19a.75.75 0 0 0 0-1.06l-.22-.28Z" />
          </svg>
          View on Amazon
        </a>

        {/* Prime badge */}
        {product.store === 'amazon' && (
          <p className="mt-2 text-xs text-center text-gray-500 dark:text-gray-400">
            ✓ Free shipping for Prime members
          </p>
        )}
      </div>
    </div>
  );
}
