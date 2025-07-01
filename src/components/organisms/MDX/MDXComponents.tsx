import React from 'react';
import { Heading } from '../../atoms/Heading';
import { Text } from '../../atoms/Text';
import { Link } from '../../atoms/Link';
import { Image } from '../../atoms/Image';
import { CodeBlock } from '../../atoms/CodeBlock';

// MDX Components mapping
const MDXComponents = {
  // Headings
  h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <Heading level="h1" className="mdx-heading">
      {props.children}
    </Heading>
  ),
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <Heading level="h2" className="mdx-heading">
      {props.children}
    </Heading>
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <Heading level="h3" className="mdx-heading">
      {props.children}
    </Heading>
  ),
  h4: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <Heading level="h4" className="mdx-heading">
      {props.children}
    </Heading>
  ),
  h5: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <Heading level="h5" className="mdx-heading">
      {props.children}
    </Heading>
  ),
  h6: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <Heading level="h6" className="mdx-heading">
      {props.children}
    </Heading>
  ),

  // Text elements
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <Text className="mdx-paragraph">
      {props.children}
    </Text>
  ),
  
  // Lists
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="mdx-list mdx-ul" {...props} />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="mdx-list mdx-ol" {...props} />
  ),
  li: (props: React.HTMLAttributes<HTMLLIElement>) => (
    <li className="mdx-list-item" {...props} />
  ),
  
  // Links
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
    return (
      <Link 
        href={props.href || '#'} 
        className="mdx-link"
      >
        {props.children}
      </Link>
    );
  },
  
  // Inline elements
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong className="mdx-strong" {...props} />
  ),
  em: (props: React.HTMLAttributes<HTMLElement>) => (
    <em className="mdx-emphasis" {...props} />
  ),
  code: (props: React.HTMLAttributes<HTMLElement> & { className?: string }) => {
    // Check if this is an inline code or block code
    const isInline = !props.className?.includes('language-');
    
    if (isInline) {
      return <code className="mdx-code" {...props} />;
    }
    
    return (
      <CodeBlock 
        className={props.className} 
        language={props.className?.replace('language-', '')}
      >
        {props.children as string}
      </CodeBlock>
    );
  },
  
  // Other elements
  blockquote: (props: React.BlockquoteHTMLAttributes<HTMLQuoteElement>) => (
    <blockquote className="mdx-blockquote" {...props} />
  ),
  img: (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
    <Image 
      src={props.src || ''} 
      alt={props.alt || ''} 
      className="mdx-image" 
    />
  ),
  hr: (props: React.HTMLAttributes<HTMLHRElement>) => (
    <hr className="mdx-hr" {...props} />
  ),
  
  // Tables
  table: (props: React.TableHTMLAttributes<HTMLTableElement>) => (
    <div className="mdx-table-container">
      <table className="mdx-table" {...props} />
    </div>
  ),
  thead: (props: React.HTMLAttributes<HTMLTableSectionElement>) => (
    <thead className="mdx-thead" {...props} />
  ),
  tbody: (props: React.HTMLAttributes<HTMLTableSectionElement>) => (
    <tbody className="mdx-tbody" {...props} />
  ),
  th: (props: React.ThHTMLAttributes<HTMLTableCellElement>) => (
    <th className="mdx-th" {...props} />
  ),
  td: (props: React.TdHTMLAttributes<HTMLTableCellElement>) => (
    <td className="mdx-td" {...props} />
  ),
  tr: (props: React.HTMLAttributes<HTMLTableRowElement>) => (
    <tr className="mdx-tr" {...props} />
  ),
  
  // Pre for code blocks
  pre: (props: React.HTMLAttributes<HTMLPreElement>) => (
    <pre className="mdx-pre" {...props} />
  ),
};

export default MDXComponents;