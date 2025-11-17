// WordPress API configuration
export const WORDPRESS_API_URL = process.env.NEXT_PUBLIC_WORDPRESS_API_URL || 'YOUR_WORDPRESS_SITE_URL/wp-json';

/**
 * Fetch blog posts from WordPress
 * @param {number} perPage - Number of posts per page
 * @param {number} page - Page number
 * @returns {Promise<Array>} - Array of blog posts
 */
export async function getBlogPosts(perPage = 10, page = 1) {
  try {
    const response = await fetch(
      `${WORDPRESS_API_URL}/wp/v2/posts?_embed&per_page=${perPage}&page=${page}`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch blog posts');
    }
    
    const totalPages = response.headers.get('X-WP-TotalPages');
    const posts = await response.json();
    
    return {
      posts,
      totalPages: parseInt(totalPages, 10) || 1,
      currentPage: page
    };
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return { posts: [], totalPages: 1, currentPage: 1 };
  }
}

/**
 * Fetch a single blog post by slug
 * @param {string} slug - Post slug
 * @returns {Promise<Object>} - Single blog post
 */
export async function getBlogPost(slug) {
  try {
    const response = await fetch(
      `${WORDPRESS_API_URL}/wp/v2/posts?slug=${slug}&_embed`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch blog post');
    }
    
    const posts = await response.json();
    return posts[0] || null;
  } catch (error) {
    console.error(`Error fetching blog post ${slug}:`, error);
    return null;
  }
}
