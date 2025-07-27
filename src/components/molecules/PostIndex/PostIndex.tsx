import React, { useEffect, useState } from 'react';
import './PostIndex.css';

interface HeadingItem {
  id: string;
  text: string;
  level: number;
}

interface PostIndexProps {
  className?: string;
}

export const PostIndex: React.FC<PostIndexProps> = ({ className }) => {
  const [headings, setHeadings] = useState<HeadingItem[]>([]);
  const [activeHeading, setActiveHeading] = useState<string>('');

  useEffect(() => {
    const headingElements = document.querySelectorAll('.mdx-header h1, .mdx-body h2');
    
    const headingList: HeadingItem[] = Array.from(headingElements).map((heading, index) => {
      const level = parseInt(heading.tagName.charAt(1));
      const text = heading.textContent || '';
      let id = heading.id;
      
      if (!id) {
        id = text.toLowerCase()
          .replace(/[^\w\s-]/g, '')
          .replace(/\s+/g, '-')
          .replace(/-+/g, '-')
          .trim();
        
        if (!id) {
          id = `heading-${index}`;
        }
        
        heading.id = id;
      }
      
      return { id, text, level };
    });

    setHeadings(headingList);

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      
      for (let i = headingList.length - 1; i >= 0; i--) {
        const element = document.getElementById(headingList[i].id);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveHeading(headingList[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleClick = (id: string) => {
    console.log('Clicking on heading with ID:', id);
    const element = document.getElementById(id);
    console.log('Found element:', element);
    
    if (element) {
      console.log('Scrolling to element at position:', element.getBoundingClientRect().top);
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    } else {
      console.error('Element not found for ID:', id);
    }
  };

  if (headings.length === 0) {
    return null;
  }

  return (
    <nav className={`post-index ${className || ''}`}>
      <ul className="post-index__list">
        {headings.map((heading) => (
          <li 
            key={heading.id} 
            className={`post-index__item post-index__item--level-${heading.level} ${
              activeHeading === heading.id ? 'post-index__item--active' : ''
            }`}
          >
            <button
              onClick={() => handleClick(heading.id)}
              className="post-index__link"
              type="button"
            >
              <span className="post-index__link-text">{heading.text}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};