# WordPress Headless CMS Integration

This guide explains how to set up and use WordPress as a headless CMS for the blog section of this Next.js application.

## Prerequisites

1. A WordPress installation (self-hosted or WordPress.com)
2. WordPress REST API enabled (enabled by default in WordPress 4.7+)

## Setup Instructions

### 1. WordPress Setup

1. Install and set up a WordPress site if you haven't already
2. Ensure the REST API is enabled (should be by default)
3. Install and activate the following recommended plugins:
   - Advanced Custom Fields (ACF) - for custom fields if needed
   - JWT Authentication for WP REST API - for authentication if needed
   - Custom Post Type UI - if you need custom post types

### 2. Environment Configuration

Create a `.env.local` file in the root of your Next.js project with the following variables:

```env
# WordPress
NEXT_PUBLIC_WORDPRESS_API_URL=https://your-wordpress-site.com/wp-json

# If using JWT Authentication
WORDPRESS_JWT_SECRET=your_jwt_secret
WORDPRESS_JWT_USERNAME=your_wordpress_username
WORDPRESS_JWT_PASSWORD=your_wordpress_application_password
```

### 3. API Endpoints

The following API endpoints are available:

- Blog posts listing: `/blog`
- Single blog post: `/blog/[slug]`

### 4. Customization

#### Styling

The blog components use Tailwind CSS for styling. You can customize the styles by modifying the classes in:
- `src/app/blog/page.jsx` - Blog listing page
- `src/app/blog/[slug]/page.jsx` - Single blog post page

#### Data Fetching

The WordPress API utilities are located in:
- `src/lib/wordpress.js` - Contains all WordPress API calls

### 5. Features

- Responsive blog listing with pagination
- Single post view with featured images
- SEO optimized with proper meta tags
- Loading states for better UX
- Image optimization

### 6. Development

To start the development server:

```bash
npm run dev
# or
yarn dev
```

Visit `http://localhost:3000/blog` to see the blog section.

## Troubleshooting

### Images not loading
Ensure that your WordPress site allows cross-origin requests. You may need to add the following to your WordPress theme's `functions.php`:

```php
function add_cors_http_header() {
    header("Access-Control-Allow-Origin: *");
}
add_action('init', 'add_cors_http_header');
```

### API not responding
- Verify that your WordPress site is accessible
- Check that the REST API is enabled by visiting `your-wordpress-site.com/wp-json`
- Ensure there are no security plugins blocking the API requests

## Deployment

When deploying to production, make sure to:
1. Update the environment variables in your hosting provider
2. Configure proper CORS headers on your WordPress site
3. Set up caching for better performance
