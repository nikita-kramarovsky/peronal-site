import React from 'react';

interface Frontmatter {
  title: string;
  date: string;
  description?: string;
  tags?: string[];
  banner?: string;
  [key: string]: any;
}

// Type for MDX components with frontmatter
export interface MDXComponent extends React.FC {
  frontmatter?: Frontmatter;
}

export interface PostMetadata {
  slug: string;
  title: string;
  date: string;
  description?: string;
  tags?: string[];
  banner?: string;
  readTime: number;
  component: MDXComponent;
}

// Automatically import all MDX files from the posts directory
const postModules = import.meta.glob('./posts/*.mdx', { eager: true });

// The same files again as raw text, used only to derive an honest reading time.
// The compiled module exposes a component, not the prose, so we count words here.
const postSources = import.meta.glob('./posts/*.mdx', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

const WORDS_PER_MINUTE = 230;

// Prose minutes, rounded. Frontmatter and fenced code are excluded: neither is
// read at prose speed, and a long JSON sample would otherwise inflate the estimate.
const readingTimeFor = (path: string): number => {
  const raw = postSources[path];
  if (!raw) return 1;
  const prose = raw
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '')
    .replace(/```[\s\S]*?```/g, '');
  const words = prose.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
};

// Debug: Log what we found
console.log('Post modules found:', Object.keys(postModules));

// Extract post metadata from imported modules
export const posts: PostMetadata[] = Object.entries(postModules).map(([path, module]) => {
  // Extract slug from file path (e.g., './posts/hello-world.mdx' -> 'hello-world')
  const slug = path.replace('./posts/', '').replace('.mdx', '');
  
  const mdxComponent = module as { default: MDXComponent, frontmatter: Frontmatter };
  const component = mdxComponent.default;
  
  // Extract frontmatter or use defaults
  const frontmatter = mdxComponent.frontmatter;
  
  return {
    slug,
    title: frontmatter?.title || slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
    date: frontmatter?.date || new Date().toISOString().split('T')[0],
    description: frontmatter?.description,
    tags: frontmatter?.tags || [],
    banner: frontmatter?.banner,
    readTime: readingTimeFor(path),
    component,
  };
});

// Sort posts by date (newest first)
export const sortedPosts = [...posts].sort((a, b) => 
  new Date(b.date).getTime() - new Date(a.date).getTime()
);

// Get the latest post slug
export const getLatestPostSlug = () => sortedPosts[0]?.slug || null;

// Get previous and next posts based on date sort order
export const getAdjacentPosts = (currentSlug: string): { previous: PostMetadata | null, next: PostMetadata | null } => {
  const currentIndex = sortedPosts.findIndex(post => post.slug === currentSlug);
  
  if (currentIndex === -1) {
    return { previous: null, next: null };
  }
  
  return {
    previous: currentIndex > 0 ? sortedPosts[currentIndex - 1] : null, // Newer post
    next: currentIndex < sortedPosts.length - 1 ? sortedPosts[currentIndex + 1] : null // Older post
  };
};

// Get post by slug
export const getPostBySlug = (slug: string): PostMetadata | undefined => {
  return posts.find(post => post.slug === slug);
};

// Get posts by tag
export const getPostsByTag = (tag: string): PostMetadata[] => {
  return posts.filter(post => post.tags?.includes(tag));
};

// Get all unique tags
export const getAllTags = (): string[] => {
  const tagSet = new Set<string>();
  posts.forEach(post => {
    post.tags?.forEach(tag => tagSet.add(tag));
  });
  return Array.from(tagSet).sort();
};