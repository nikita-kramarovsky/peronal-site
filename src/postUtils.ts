import React from 'react';

// Type for MDX components with frontmatter
export interface MDXComponent extends React.FC {
  frontmatter?: {
    title: string;
    date: string;
    description?: string;
    tags?: string[];
    [key: string]: any;
  }
}

export interface PostMetadata {
  slug: string;
  title: string;
  date: string;
  description?: string;
  tags?: string[];
  component: MDXComponent;
}

// Automatically import all MDX files from the posts directory
const postModules = import.meta.glob('./posts/*.mdx', { eager: true });

// Debug: Log what we found
console.log('Post modules found:', Object.keys(postModules));

// Extract post metadata from imported modules
export const posts: PostMetadata[] = Object.entries(postModules).map(([path, module]) => {
  // Extract slug from file path (e.g., './posts/hello-world.mdx' -> 'hello-world')
  const slug = path.replace('./posts/', '').replace('.mdx', '');
  
  const mdxComponent = module as { default: MDXComponent };
  const component = mdxComponent.default;
  
  // Extract frontmatter or use defaults
  const frontmatter = component.frontmatter;
  
  return {
    slug,
    title: frontmatter?.title || slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
    date: frontmatter?.date || new Date().toISOString().split('T')[0],
    description: frontmatter?.description,
    tags: frontmatter?.tags || [],
    component,
  };
});

// Create a map for easier lookup
export const postMap: Record<string, MDXComponent> = posts.reduce((acc, post) => {
  acc[post.slug] = post.component;
  return acc;
}, {} as Record<string, MDXComponent>);

// Sort posts by date (newest first)
export const sortedPosts = [...posts].sort((a, b) => 
  new Date(b.date).getTime() - new Date(a.date).getTime()
);

// Get the latest post slug
export const getLatestPostSlug = () => sortedPosts[0]?.slug || null;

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