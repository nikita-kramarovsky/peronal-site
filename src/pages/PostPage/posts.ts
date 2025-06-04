import HelloWorld from '../../posts/hello-world.mdx';
import React from 'react';

// Type for MDX components with frontmatter
interface MDXComponent extends React.FC {
  frontmatter?: {
    title: string;
    date: string;
    [key: string]: any;
  }
}

// Post metadata with dates to determine the latest
export const posts = [
  {
    slug: 'hello-world',
    title: 'Web Development in 2025: My Journey and Future Predictions',
    date: '2025-04-04',
    component: HelloWorld as MDXComponent,
  },
  // Add more posts here as they are created
];

// Create a map for easier lookup
export const postMap: Record<string, MDXComponent> = {
  'hello-world': HelloWorld as MDXComponent,
};

// Sort posts by date (newest first)
export const sortedPosts = [...posts].sort((a, b) => 
  new Date(b.date).getTime() - new Date(a.date).getTime()
);

// Get the latest post slug
export const getLatestPostSlug = () => sortedPosts[0]?.slug || null;