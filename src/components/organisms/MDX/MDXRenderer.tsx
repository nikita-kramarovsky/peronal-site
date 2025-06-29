import React from 'react';
import { Heading } from '../../atoms/Heading';
import { Text } from '../../atoms/Text';
import './MDXRenderer.css';

// Import MDXComponent type from posts
import { postMap } from '../../../pages/PostPage/posts';
type MDXComponent = typeof postMap[keyof typeof postMap];

interface MDXRendererProps {
  Component: MDXComponent;
}

const MDXRenderer: React.FC<MDXRendererProps> = ({ Component }) => {
  const { frontmatter } = Component || {};
  
  // Format the date if available
  const formattedDate = frontmatter?.date 
    ? new Date(frontmatter.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }) 
    : null;

  return (
    <div className="mdx-renderer">
      {/* Header with title and date from frontmatter */}
      {frontmatter?.title && (
        <header className="mdx-header">
          <Heading level="h1" className="mdx-title">{frontmatter.title}</Heading>
          {formattedDate && (
            <Text size="small" className="mdx-date">
              {formattedDate}
            </Text>
          )}
        </header>
      )}
      
      {/* The MDX content */}
      <div className="mdx-body">
        <Component />
      </div>
    </div>
  );
};

export default MDXRenderer;