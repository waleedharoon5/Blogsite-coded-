import Link from 'next/link';
import { BlogCard } from '@/components/blog/BlogCard';
import { CategoryCard } from '@/components/ui/CategoryCard';
import { Button } from '@/components/ui/Button';
import { categories } from '@/config/site';
import { getAllPosts, getFeaturedPosts, getPostsByCategory } from '@/lib/posts';

export default function HomePage() {
  const featuredPosts = getFeaturedPosts();
  const allPosts = getAllPosts();

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#C4826E] via-[#D4A574] to-[#E8C9A0]">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#8B9D83]/20 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/30 backdrop-blur-sm text-white text-sm font-medium mb-6">
              <span>✨</span>
              Your Trusted Product Guide
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight">
              Discover the{' '}
              <span className="text-stone-900">
                Best Products
              </span>
              <br />
              for Your Life
            </h1>

            {/* Subheadline */}
            <p className="mt-6 text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
              Expert reviews and honest recommendations for home essentials, personal care, and fitness gear. 
              Find exactly what you need.
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button href="#featured" size="lg" className="bg-stone-900 text-white hover:bg-stone-800">
                Explore Reviews ✨
              </Button>
              <Button href="/about" size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-stone-800">
                Learn More
              </Button>
            </div>

            {/* Stats */}
            <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-white">100+</p>
                <p className="text-sm text-white/70">Reviews</p>
              </div>
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-white">50K+</p>
                <p className="text-sm text-white/70">Readers</p>
              </div>
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-white">3</p>
                <p className="text-sm text-white/70">Categories</p>
              </div>
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="#FAF8F5"
            />
          </svg>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 md:py-24 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-800">
              Browse by Category
            </h2>
            <p className="mt-4 text-lg text-stone-600">
              Find the perfect products for every aspect of your life
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                postCount={getPostsByCategory(category.slug).length}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Posts Section */}
      <section id="featured" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-stone-800">
                Featured Articles
              </h2>
              <p className="mt-2 text-stone-600">
                Our most popular and helpful reviews
              </p>
            </div>
            <Link
              href="/blog"
              className="hidden md:inline-flex items-center gap-2 text-[#C4826E] font-semibold hover:text-[#A66B59] transition-colors"
            >
              View All
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          <div className="space-y-8">
            {featuredPosts.map((post, index) => (
              <BlogCard key={post.slug} post={post} featured={index === 0} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Button href="/blog" variant="outline">
              View All Articles
            </Button>
          </div>
        </div>
      </section>

      {/* Latest Posts Section */}
      <section className="py-16 md:py-24 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-800">
              Latest Reviews
            </h2>
            <p className="mt-4 text-stone-600">
              Fresh content to help you make informed decisions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allPosts.slice(0, 6).map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 md:py-24 bg-[#8B9D83]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Never Miss a Review
          </h2>
          <p className="mt-4 text-lg text-white/90">
            Subscribe to get the latest product reviews and buying guides delivered straight to your inbox.
          </p>

          <form className="mt-8 flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <button
              type="submit"
              className="px-8 py-4 rounded-xl bg-white text-[#8B9D83] font-semibold hover:bg-stone-100 transition-colors shadow-lg"
            >
              Subscribe
            </button>
          </form>

          <p className="mt-4 text-sm text-white/70">
            No spam, unsubscribe anytime. We respect your privacy.
          </p>
        </div>
      </section>
    </>
  );
}
