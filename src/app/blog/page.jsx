import Link from 'next/link';
import { getBlogPosts } from '@/lib/wordpress';

export const metadata = {
  title: 'Blog',
  description: 'Latest blog posts',
};

export default async function BlogPage({ searchParams }) {
  const page = parseInt(searchParams.page) || 1;
  const { posts, totalPages, currentPage } = await getBlogPosts(10, page);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Blog</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <article key={post.id} className="border rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
            {post._embedded?.['wp:featuredmedia']?.[0]?.source_url && (
              <div className="h-48 overflow-hidden">
                <img
                  src={post._embedded['wp:featuredmedia'][0].source_url}
                  alt={post.title.rendered}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-2">
                <Link href={`/blog/${post.slug}`} className="hover:text-blue-600">
                  {post.title.rendered}
                </Link>
              </h2>
              <div 
                className="text-gray-600 mb-4 line-clamp-3" 
                dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }} 
              />
              <Link 
                href={`/blog/${post.slug}`} 
                className="text-blue-600 hover:underline"
              >
                Read More →
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-8 space-x-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
            <Link
              key={pageNum}
              href={`/blog?page=${pageNum}`}
              className={`px-4 py-2 rounded ${
                pageNum === currentPage
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 hover:bg-gray-300'
              }`}
            >
              {pageNum}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
