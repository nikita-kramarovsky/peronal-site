import React, { useEffect } from 'react';
import Prism from 'prismjs';

// Import Okaidia theme
import 'prismjs/themes/prism-okaidia.css';

// Import languages in dependency order
import 'prismjs/components/prism-clike';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-tsx';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-java';
import 'prismjs/components/prism-go';
import 'prismjs/components/prism-rust';
import 'prismjs/components/prism-sql';
import 'prismjs/components/prism-yaml';
import 'prismjs/components/prism-markdown';

interface CodeBlockProps {
  children: string;
  className?: string;
  language?: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ children, className, language }) => {
  const codeRef = React.useRef<HTMLElement>(null);
  
  // Extract language from className (e.g., "language-typescript" -> "typescript")
  const extractedLanguage = className?.match(/language-(\w+)/)?.[1] || language || 'text';
  
  useEffect(() => {
    if (codeRef.current) {
      Prism.highlightElement(codeRef.current);
    }
  }, [children, extractedLanguage]);

  return (
    <code
      ref={codeRef}
      className={`language-${extractedLanguage} ${className || ''}`}
    >
      {children}
    </code>
  );
};

export default CodeBlock;