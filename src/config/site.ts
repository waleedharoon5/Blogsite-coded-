import { SiteConfig, Category } from '@/types';

export const siteConfig: SiteConfig = {
  name: 'The Nexora',
  description: 'Your trusted guide to the best products for home, self-care, and fitness. Expert reviews, honest recommendations.',
  url: 'https://thenexora.com',
  author: {
    name: 'The Nexora Team',
    bio: 'Passionate about finding the best products to improve your daily life.',
  },
  social: {
    twitter: 'https://twitter.com/thenexora',
    instagram: 'https://instagram.com/thenexora',
    youtube: 'https://youtube.com/@thenexora',
  },
};

export const categories: Category[] = [
  {
    id: 'home-essentials',
    name: 'Home Essentials',
    slug: 'home-essentials',
    description: 'Discover the best appliances, kitchen gadgets, and home products that make everyday life easier and more enjoyable.',
    icon: '🏠',
    color: 'terracotta',
    gradient: 'from-[#C4826E] to-[#D4A574]',
  },
  {
    id: 'personal-care',
    name: 'Personal Care',
    slug: 'personal-care',
    description: 'Explore top-rated skincare, grooming essentials, and wellness products for your self-care routine.',
    icon: '💆',
    color: 'sage',
    gradient: 'from-[#8B9D83] to-[#A8B89F]',
  },
  {
    id: 'fitness-gym',
    name: 'Fitness & Gym',
    slug: 'fitness-gym',
    description: 'Level up your workouts with the best gym equipment, supplements, and fitness gear reviewed by experts.',
    icon: '💪',
    color: 'brown',
    gradient: 'from-[#8B7355] to-[#A68B6A]',
  },
];

export const getCategoryBySlug = (slug: string): Category | undefined => {
  return categories.find((cat) => cat.slug === slug);
};
