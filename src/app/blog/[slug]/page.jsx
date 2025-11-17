import { notFound } from 'next/navigation';
import { getBlogPost } from '@/lib/wordpress';

export async function generateMetadata({ params }) {
  const post = await getBlogPost((await params).slug);
  
  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: post.title.rendered,
    description: post.excerpt.rendered.replace(/<[^>]*>?/gm, '').substring(0, 160),
    openGraph: {
      title: post.title.rendered,
      description: post.excerpt.rendered.replace(/<[^>]*>?/gm, '').substring(0, 160),
      images: [
        {
          url: post._embedded?.['wp:featuredmedia']?.[0]?.source_url || '/default-og-image.jpg',
          width: 1200,
          height: 630,
          alt: post.title.rendered,
        },
      ],
    },
  };
}

export default async function BlogPostPage({ params }) {
  const post = await getBlogPost((await params).slug);

  if (!post) {
    notFound();
  }

  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <article className="container mx-auto px-4 py-12 max-w-4xl">
      <header className="mb-8">
        <h1 className="text-4xl font-bold mb-4">{post.title.rendered}</h1>
        <div className="flex items-center text-gray-600">
          <time dateTime={post.date} className="mr-4">
            {formattedDate}
          </time>
          {post._embedded?.author?.[0]?.name && (
            <span>By {post._embedded.author[0].name}</span>
          )}
        </div>
      </header>

      {post._embedded?.['wp:featuredmedia']?.[0]?.source_url && (
        <div className="mb-8 rounded-lg overflow-hidden">
          <img
            src={post._embedded['wp:featuredmedia'][0].source_url}
            alt={post.title.rendered}
            className="w-full h-auto max-h-96 object-cover"
          />
        </div>
      )}

      <div 
        className="prose lg:prose-xl max-w-none"
        dangerouslySetInnerHTML={{ __html: post.content.rendered }} 
      />
    </article>
  );
}
