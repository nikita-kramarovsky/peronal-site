import React from 'react';
import { MDXProvider } from '@mdx-js/react';
import { Heading } from '../../atoms/Heading';
import { Text } from '../../atoms/Text';
import MDXComponents from './MDXComponents';
import './MDXRenderer.css';
import './MDXComponents.css';

// Import MDXComponent type from postUtils
import { MDXComponent } from '../../../postUtils';

interface MDXRendererProps {
  Component: MDXComponent;
}

const MDXRenderer: React.FC<MDXRendererProps> = ({ Component }) => {
  const { frontmatter } = Component || {};
  
  // Debug: Check if components are being provided
  console.log('MDXRenderer - Component:', Component);
  console.log('MDXRenderer - MDXComponents:', Object.keys(MDXComponents));
  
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
        <MDXProvider components={MDXComponents}>
          <Component />
        </MDXProvider>
      </div>
    </div>
  );
};

export default MDXRenderer;