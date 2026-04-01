import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import { BlogCard } from '@/components/blog/BlogCard';
import { ProductCard } from '@/components/blog/ProductCard';
import { getAllPosts, getPostBySlug, getRelatedPosts } from '@/lib/posts';
import { formatDate } from '@/lib/utils';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  
  if (!post) {
    return { title: 'Post Not Found' };
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author.name],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  
  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(slug, 3);

  return (
    <article className="min-h-screen bg-[#FAF8F5]">
      {/* Hero Section */}
      <header className="relative">
        {/* Cover Image */}
        <div className="relative h-[50vh] md:h-[60vh]">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        </div>

        {/* Content Overlay */}
        <div className="absolute bottom-0 left-0 right-0">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-16">
            {/* Category */}
            <Link href={`/category/${post.category.slug}`}>
              <span className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r ${post.category.gradient} shadow-lg hover:scale-105 transition-transform`}>
                <span>{post.category.icon}</span>
                {post.category.name}
              </span>
            </Link>

            {/* Title */}
            <h1 className="mt-6 text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
              {post.title}
            </h1>

            {/* Meta */}
            <div className="mt-6 flex flex-wrap items-center gap-4 text-white/80">
              {/* Author */}
              <div className="flex items-center gap-3">
                {post.author.avatar && (
                  <Image
                    src={post.author.avatar}
                    alt={post.author.name}
                    width={40}
                    height={40}
                    className="rounded-full ring-2 ring-white/30"
                  />
                )}
                <span className="font-medium">{post.author.name}</span>
              </div>

              <span className="text-white/50">•</span>
              <span>{formatDate(post.publishedAt)}</span>
              <span className="text-white/50">•</span>
              <span>{post.readTime} min read</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Excerpt / Intro */}
        <div className="mb-12 p-6 bg-white rounded-2xl border-l-4 border-[#C4826E] shadow-sm">
          <p className="text-xl text-stone-700 leading-relaxed font-medium">
            {post.excerpt}
          </p>
        </div>

        {/* Markdown Content */}
        {post.content && (
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm blog-content" style={{ color: '#44403c' }}>
            <ReactMarkdown 
              components={{
                h1: ({node, ...props}) => <h1 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#1c1917', marginTop: '3rem', marginBottom: '1.5rem', borderBottom: '3px solid #C4826E', paddingBottom: '1rem' }} {...props} />,
                h2: ({node, ...props}) => <h2 style={{ fontSize: '2rem', fontWeight: '800', color: '#1c1917', marginTop: '3rem', marginBottom: '1.25rem', borderBottom: '2px solid #C4826E', paddingBottom: '0.75rem' }} {...props} />,
                h3: ({node, ...props}) => <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#C4826E', marginTop: '2.5rem', marginBottom: '1rem' }} {...props} />,
                h4: ({node, ...props}) => <h4 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#44403c', marginTop: '2rem', marginBottom: '0.875rem' }} {...props} />,
                p: ({node, ...props}) => <p style={{ color: '#44403c', marginBottom: '1.5rem', lineHeight: '1.875', fontSize: '1.125rem' }} {...props} />,
                strong: ({node, ...props}) => <strong style={{ color: '#1c1917', fontWeight: '700' }} {...props} />,
                em: ({node, ...props}) => <em style={{ color: '#57534e' }} {...props} />,
                a: ({node, ...props}) => <a style={{ color: '#C4826E', fontWeight: '600', textDecoration: 'none' }} {...props} />,
                ul: ({node, ...props}) => <ul style={{ margin: '2rem 0', paddingLeft: '1.5rem' }} {...props} />,
                ol: ({node, ...props}) => <ol style={{ margin: '2rem 0', paddingLeft: '1.5rem' }} {...props} />,
                li: ({node, ...props}) => <li style={{ color: '#44403c', marginBottom: '0.75rem', lineHeight: '1.75', paddingLeft: '0.5rem' }} {...props} />,
                blockquote: ({node, ...props}) => <blockquote style={{ borderLeft: '4px solid #C4826E', background: '#f5f5f4', padding: '1.5rem', margin: '2rem 0', borderRadius: '0 0.5rem 0.5rem 0', color: '#44403c', fontStyle: 'italic' }} {...props} />,
                code: ({node, ...props}) => <code style={{ background: '#f5f5f4', color: '#C4826E', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', fontSize: '0.9em' }} {...props} />,
                hr: ({node, ...props}) => <hr style={{ border: 'none', borderTop: '2px solid #e7e5e4', margin: '3rem 0' }} {...props} />,
              }}
            >
              {post.content}
            </ReactMarkdown>
          </div>
        )}

        {/* Products Section */}
        {post.products && post.products.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl md:text-3xl font-bold text-stone-800 mb-8">
              🏆 Our Top Picks
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {post.products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Affiliate Disclaimer */}
            <div className="mt-8 p-4 bg-stone-100 rounded-xl">
              <p className="text-sm text-stone-600">
                <strong>Affiliate Disclosure:</strong> As an Amazon Associate, we earn from qualifying purchases. 
                This means we may receive a small commission at no extra cost to you when you buy through our links. 
                This helps support our site and allows us to continue providing free content.
              </p>
            </div>
          </section>
        )}

        {/* Tags */}
        <div className="mt-12 pt-8 border-t border-stone-200">
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 rounded-full bg-stone-100 text-stone-700 text-sm font-medium hover:bg-[#C4826E]/10 hover:text-[#C4826E] transition-colors cursor-pointer"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Share Section */}
        <div className="mt-8 p-6 bg-gradient-to-r from-stone-100 to-stone-50 rounded-2xl">
          <p className="text-center text-stone-700 font-medium">
            Found this helpful? Share it with others! 🙌
          </p>
          <div className="mt-4 flex justify-center gap-4">
            <button className="p-3 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow">
              <svg className="w-5 h-5 text-stone-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </button>
            <button className="p-3 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow">
              <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </button>
            <button className="p-3 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow">
              <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="bg-stone-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-stone-800 mb-8">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <BlogCard key={relatedPost.slug} post={relatedPost} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
