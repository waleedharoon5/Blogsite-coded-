'use client';

import { useState } from 'react';
import Link from 'next/link';
import { siteConfig, categories } from '@/config/site';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FAF8F5]/90 backdrop-blur-lg border-b border-stone-200 dark:bg-[#1A1917]/90 dark:border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-[#C4826E] flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
              <span className="text-white font-bold text-xl">N</span>
            </div>
            <span className="font-bold text-xl text-stone-800 dark:text-stone-100">
              {siteConfig.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            <Link
              href="/"
              className="px-4 py-2 rounded-lg text-stone-700 hover:text-[#C4826E] hover:bg-stone-100 transition-colors font-medium dark:text-stone-300 dark:hover:bg-stone-800"
            >
              Home
            </Link>
            
            {/* Categories Dropdown */}
            <div className="relative group">
              <button className="px-4 py-2 rounded-lg text-stone-700 hover:text-[#C4826E] hover:bg-stone-100 transition-colors font-medium flex items-center gap-1 dark:text-stone-300 dark:hover:bg-stone-800">
                Categories
                <svg
                  className="w-4 h-4 transition-transform group-hover:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {/* Dropdown Menu */}
              <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-stone-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 dark:bg-stone-800 dark:border-stone-700">
                <div className="p-2">
                  {categories.map((category) => (
                    <Link
                      key={category.id}
                      href={`/category/${category.slug}`}
                      className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-stone-50 transition-colors dark:hover:bg-stone-700"
                    >
                      <span className="text-2xl">{category.icon}</span>
                      <div>
                        <p className="font-semibold text-stone-900 dark:text-white">{category.name}</p>
                        <p className="text-xs text-stone-500 dark:text-stone-400">Browse articles</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/about"
              className="px-4 py-2 rounded-lg text-stone-700 hover:text-[#C4826E] hover:bg-stone-100 transition-colors font-medium dark:text-stone-300 dark:hover:bg-stone-800"
            >
              About
            </Link>
          </nav>

          {/* Search Button & Mobile Menu */}
          <div className="flex items-center gap-2">
            {/* Search Button */}
            <button className="p-2 rounded-lg text-stone-600 hover:text-[#C4826E] hover:bg-stone-100 transition-colors dark:text-stone-400 dark:hover:bg-stone-800">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-stone-600 hover:text-[#C4826E] hover:bg-stone-100 transition-colors dark:text-stone-400 dark:hover:bg-stone-800"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-stone-100 dark:border-stone-800">
            <nav className="flex flex-col gap-1">
              <Link
                href="/"
                className="px-4 py-3 rounded-lg text-stone-700 hover:text-[#C4826E] hover:bg-stone-100 transition-colors font-medium dark:text-stone-300 dark:hover:bg-stone-800"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>
              
              <div className="px-4 py-2 text-sm font-semibold text-stone-500 dark:text-stone-400">
                Categories
              </div>
              
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/category/${category.slug}`}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-stone-100 transition-colors dark:hover:bg-stone-800"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span className="text-xl">{category.icon}</span>
                  <span className="font-medium text-stone-700 dark:text-stone-300">{category.name}</span>
                </Link>
              ))}
              
              <Link
                href="/about"
                className="px-4 py-3 rounded-lg text-stone-700 hover:text-[#C4826E] hover:bg-stone-100 transition-colors font-medium dark:text-stone-300 dark:hover:bg-stone-800"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
