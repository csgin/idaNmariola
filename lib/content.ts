import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const contentDirectory = path.join(process.cwd(), 'content');

export interface ContentItem {
  slug: string;
  title: string;
  description: string;
  category: string;
  icon?: string;
  image?: string;
  content: string;
  [key: string]: any;
}

/**
 * Get all items from a specific category
 */
export function getItemsByCategory(category: string): ContentItem[] {
  const categoryPath = path.join(contentDirectory, category);
  
  // Check if category directory exists
  if (!fs.existsSync(categoryPath)) {
    return [];
  }

  const fileNames = fs.readdirSync(categoryPath);
  const items = fileNames
    .filter(fileName => fileName.endsWith('.mdx'))
    .map(fileName => {
      const slug = fileName.replace(/\.mdx$/, '');
      return getItemBySlug(category, slug);
    })
    .filter((item): item is ContentItem => item !== null);

  return items;
}

/**
 * Get a single item by category and slug
 */
export function getItemBySlug(category: string, slug: string): ContentItem | null {
  try {
    const fullPath = path.join(contentDirectory, category, `${slug}.mdx`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
      slug,
      category,
      content,
      ...data,
    } as ContentItem;
  } catch (error) {
    console.error(`Error reading file: ${category}/${slug}.mdx`, error);
    return null;
  }
}

/**
 * Get all slugs for a category (for static generation)
 */
export function getAllSlugs(category: string): string[] {
  const categoryPath = path.join(contentDirectory, category);
  
  if (!fs.existsSync(categoryPath)) {
    return [];
  }

  const fileNames = fs.readdirSync(categoryPath);
  return fileNames
    .filter(fileName => fileName.endsWith('.mdx'))
    .map(fileName => fileName.replace(/\.mdx$/, ''));
}

/**
 * Get all items from all categories
 */
export function getAllItems(): ContentItem[] {
  if (!fs.existsSync(contentDirectory)) {
    return [];
  }

  const categories = fs.readdirSync(contentDirectory);
  const allItems: ContentItem[] = [];

  categories.forEach(category => {
    const items = getItemsByCategory(category);
    allItems.push(...items);
  });

  return allItems;
}
