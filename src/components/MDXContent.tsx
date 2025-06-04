import React from 'react';
import { MDXProvider } from '@mdx-js/react';
import MDXComponents from './MDXComponents';
import './MDXComponents.css';

interface MDXContentProps {
  children: React.ReactNode;
}

const MDXContent: React.FC<MDXContentProps> = ({ children }) => {
  return (
    <MDXProvider components={MDXComponents}>
      <div className="mdx-content">
        {children}
      </div>
    </MDXProvider>
  );
};

export default MDXContent;