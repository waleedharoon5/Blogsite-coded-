import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { siteConfig, categories } from '@/config/site';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn more about The Nexora and our mission to help you find the best products.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-violet-600 via-indigo-600 to-purple-700 py-20 md:py-32">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white">
            About {siteConfig.name}
          </h1>
          <p className="mt-6 text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            Your trusted companion in discovering the best products for a better life.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <span className="text-4xl">📖</span> Our Story
            </h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              {siteConfig.name} was born from a simple frustration: finding reliable, honest product reviews 
              online was nearly impossible. Too many sites prioritize commissions over genuine recommendations, 
              leaving consumers confused and often disappointed with their purchases.
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              We decided to create something different. A platform where every review is based on thorough 
              research, real testing, and genuine user feedback. Our goal is simple: help you make smarter 
              purchasing decisions without the guesswork.
            </p>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 md:py-24 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              What We Stand For
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-gray-50 dark:bg-gray-800">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-2xl mb-6">
                🎯
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                Honest Reviews
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                We never let affiliate commissions influence our recommendations. If a product isn&apos;t 
                good, we won&apos;t recommend it – period.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-gray-50 dark:bg-gray-800">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center text-2xl mb-6">
                🔬
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                Thorough Research
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Every product we review goes through extensive research. We analyze specs, read hundreds 
                of user reviews, and test when possible.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-gray-50 dark:bg-gray-800">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-2xl mb-6">
                💚
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                Reader First
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Our readers are our priority. We&apos;re here to help you save time, money, and frustration 
                by pointing you to products that actually deliver.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Cover */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              What We Cover
            </h2>
            <p className="mt-4 text-gray-600 dark:text-gray-400">
              We focus on three key areas of everyday life
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/category/${category.slug}`}
                className="group p-8 rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <span className="text-5xl">{category.icon}</span>
                <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-white group-hover:text-violet-600 transition-colors">
                  {category.name}
                </h3>
                <p className="mt-2 text-gray-600 dark:text-gray-400">
                  {category.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Affiliate Disclosure */}
      <section className="py-16 md:py-24 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 rounded-2xl bg-white dark:bg-gray-800 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <span className="text-3xl">📋</span> Affiliate Disclosure
            </h2>
            <div className="mt-6 space-y-4 text-gray-600 dark:text-gray-400">
              <p>
                <strong>Transparency matters to us.</strong> {siteConfig.name} is a participant in the 
                Amazon Services LLC Associates Program, an affiliate advertising program designed to 
                provide a means for sites to earn advertising fees by advertising and linking to Amazon.com.
              </p>
              <p>
                When you click on product links and make a purchase, we may earn a small commission at 
                no additional cost to you. This helps us keep the site running and continue providing 
                free, high-quality content.
              </p>
              <p>
                <strong>Important:</strong> Our affiliate relationships never influence our reviews or 
                recommendations. We recommend products based on merit alone. If we wouldn&apos;t buy it 
                ourselves, we won&apos;t recommend it to you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-violet-600 to-indigo-600">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Ready to Find Your Next Great Product?
          </h2>
          <p className="mt-4 text-lg text-white/80">
            Browse our latest reviews and buying guides to make informed decisions.
          </p>
          <div className="mt-8">
            <Button href="/" size="lg" className="bg-white text-violet-600 hover:bg-gray-100">
              Explore Reviews
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
