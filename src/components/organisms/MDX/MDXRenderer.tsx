import React from 'react';
import { MDXProvider } from '@mdx-js/react';
import { Heading } from '../../atoms/Heading';
import { Text } from '../../atoms/Text';
import MDXComponents from './MDXComponents';
import './MDXRenderer.css';
import './MDXComponents.css';

// Import MDXComponent type from postUtils
import { PostMetadata } from '../../../postUtils';
import { PostIndex } from '../../molecules/PostIndex';

interface MDXRendererProps {
  post: PostMetadata;
}

const MDXRenderer: React.FC<MDXRendererProps> = ({ post }) => {
  const { 
    component: Component,
    date,
    title
  } = post

  // Debug: Check if components are being provided
  console.log('MDXRenderer - Component:', Component);
  console.log('MDXRenderer - MDXComponents:', Object.keys(MDXComponents));
  
  // Format the date if available. Pin to UTC so the build-time (Node) render
  // and the client render agree regardless of machine timezone — otherwise a
  // date-only string can shift a day and trigger a hydration mismatch.
  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC'
  });

  return (
    <div className="mdx-renderer">
      {/* Header with title, date and read time */}
      <header className="mdx-header">
        <Heading level="h1" className="mdx-title">
          {title}
        </Heading>
        <div className="mdx-meta">
          <Text size="small" className="mdx-date">
            {formattedDate}
          </Text>
          <Text size="small" className="mdx-read-time">
            {5} min read
          </Text>
        </div>
      </header>
      

      <PostIndex className="post-index--mobile" />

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