import { getCollection } from 'astro:content';

export interface PostFrontmatter {
  title: string;
  slug: string;
  description: string;
  date: string;
  categories: string[];
  tags: string[];
  readingTime: string;
  featured: boolean;
  author?: string;
}

export async function getAllPosts() {
  const posts = await getCollection('posts');
  return posts
    .sort((a, b) => new Date(b.data.date).getTime() - new Date(a.data.date).getTime());
}

export async function getPostsByCategory(category: string) {
  const posts = await getAllPosts();
  return posts.filter(post =>
    post.data.categories.some((cat: string) =>
      cat.toLowerCase() === category.toLowerCase()
    )
  );
}

export async function getPostsByTag(tag: string) {
  const posts = await getAllPosts();
  return posts.filter(post =>
    post.data.tags.some((t: string) =>
      t.toLowerCase() === tag.toLowerCase()
    )
  );
}

export async function getMostReadPosts(limit: number = 5) {
  const posts = await getAllPosts();
  return posts
    .filter(post => post.data.featured)
    .slice(0, limit);
}

export async function getAllCategories() {
  const posts = await getAllPosts();
  const categoriesSet = new Set<string>();

  posts.forEach(post => {
    post.data.categories.forEach((cat: string) => categoriesSet.add(cat));
  });

  return Array.from(categoriesSet).sort();
}

export async function getAllTags() {
  const posts = await getAllPosts();
  const tagsMap = new Map<string, number>();

  posts.forEach(post => {
    post.data.tags.forEach((tag: string) => {
      tagsMap.set(tag, (tagsMap.get(tag) || 0) + 1);
    });
  });

  return Array.from(tagsMap.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([tag, count]) => ({ tag, count }));
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}
