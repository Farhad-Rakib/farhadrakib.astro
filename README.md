# Static Personal Blog

A fast, modern personal blog built with Astro, Tailwind CSS, and Markdown. This blog is 100% static, SEO-friendly, and designed for easy content management through JSON configuration and Markdown files.

## Features

- **100% Static Site Generation**: No backend required, lightning-fast performance
- **JSON-Driven Configuration**: Single source of truth for all site settings
- **Markdown Content**: Write posts in Markdown with front-matter
- **Dark Mode**: Beautiful light and dark themes with persistent user preference
- **Responsive Design**: Mobile-first design that looks great on all devices
- **Syntax Highlighting**: Code blocks with beautiful syntax highlighting
- **Categories & Tags**: Organize content with categories and tags
- **SEO Optimized**: Clean URLs, meta tags, and semantic HTML
- **Sidebar**: Bio card, most read posts, and popular tags
- **Fast Build Times**: Optimized for quick builds and deployments

## Tech Stack

- **Framework**: Astro
- **Styling**: Tailwind CSS
- **Content**: Markdown with Astro Content Collections
- **Deployment**: Static export (works with GitHub Pages, Vercel, Netlify, etc.)

## Project Structure

```
/
├── config/
│   └── site.json              # Site configuration (navbar, author, categories, etc.)
├── src/
│   ├── components/            # Reusable UI components
│   │   ├── Badge.astro
│   │   ├── BlogCard.astro
│   │   ├── Button.astro
│   │   ├── Card.astro
│   │   ├── Navbar.astro
│   │   ├── Sidebar.astro
│   │   └── ThemeToggle.astro
│   ├── content/
│   │   ├── config.ts          # Content collection schema
│   │   └── posts/             # Markdown blog posts
│   ├── layouts/
│   │   └── Layout.astro       # Main layout with navbar
│   ├── pages/                 # Page routes
│   │   ├── index.astro        # Homepage
│   │   ├── about.astro        # About page
│   │   ├── blog/
│   │   │   ├── index.astro    # Blog listing
│   │   │   └── [slug].astro   # Individual blog posts
│   │   ├── categories/        # Category pages
│   │   └── tags/              # Tag pages
│   └── utils/                 # Helper functions
│       ├── config.ts          # Config utilities
│       └── posts.ts           # Post utilities
└── public/                    # Static assets
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit `http://localhost:4321` to see your blog in action.

### Build for Production

```bash
npm run build
```

The static site will be generated in the `./dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Adding New Blog Posts

1. Create a new Markdown file in `src/content/posts/`:

```markdown
---
title: "Your Post Title"
slug: "your-post-slug"
description: "A brief description of your post"
date: "2024-03-15"
categories: ["Technology", "Programming"]
tags: ["Astro", "JavaScript", "Web Development"]
readingTime: "5 min read"
featured: true
---

# Your Post Title

Your content here...
```

2. The post will automatically appear on your blog listing page.

## Configuration

### Site Settings

Edit `config/site.json` to customize:

- Site title and description
- Navbar menu items
- Author information and social links
- Categories
- Sidebar settings
- Theme colors

Example:

```json
{
  "site": {
    "title": "My Personal Blog",
    "description": "Your blog description"
  },
  "navbar": {
    "menu": [
      { "label": "Home", "href": "/" },
      { "label": "Blog", "href": "/blog" }
    ]
  },
  "author": {
    "name": "Your Name",
    "bio": "Your bio",
    "social": {
      "github": "https://github.com/yourusername",
      "linkedin": "https://linkedin.com/in/yourusername"
    }
  }
}
```

### Customizing Design

The blog uses Tailwind CSS. To customize colors, spacing, or other design elements:

1. Edit `tailwind.config.js` for theme customization
2. Modify component files in `src/components/`
3. Update the color scheme in `config/site.json`

## Deployment

This blog can be deployed to any static hosting service:

### Vercel

```bash
vercel
```

### Netlify

```bash
netlify deploy --prod
```

### GitHub Pages

1. Build the site: `npm run build`
2. Push the `dist/` directory to your GitHub Pages repository

### Other Platforms

Any platform that supports static sites will work (Cloudflare Pages, AWS S3, etc.)

## Content Best Practices

### Front Matter Fields

- **title**: Post title (required)
- **slug**: URL-friendly slug (optional, auto-generated from filename)
- **description**: Short description for SEO and cards (required)
- **date**: Publication date in YYYY-MM-DD format (required)
- **categories**: Array of categories (required)
- **tags**: Array of tags (required)
- **readingTime**: Estimated reading time (required)
- **featured**: Boolean to mark as featured post (default: false)

### Writing Tips

- Use descriptive titles and descriptions for better SEO
- Add appropriate categories and tags for better organization
- Use code blocks with language specifications for syntax highlighting
- Keep posts focused and well-structured with headings

## Commands Reference

| Command | Action |
| :------ | :----- |
| `npm install` | Install dependencies |
| `npm run dev` | Start dev server at `localhost:4321` |
| `npm run build` | Build production site to `./dist/` |
| `npm run preview` | Preview production build locally |

## License

This project is open source and available for personal and commercial use.
