import React from 'react';
import { Link } from 'react-router-dom';
import { PostMetadata } from '../../../postUtils';
import { Heading } from '../../atoms/Heading';
import { Text } from '../../atoms/Text';
import './PostNavigation.css';

interface PostNavigationProps {
  previous: PostMetadata | null;
  next: PostMetadata | null;
}

export const PostNavigation: React.FC<PostNavigationProps> = ({ previous, next }) => {
  if (!previous && !next) {
    return null;
  }

  return (
    <nav className="post-navigation">
      <div className="post-navigation__container">
        {previous && (
          <Link to={`/posts/${previous.slug}`} className="post-navigation__link post-navigation__link--previous">
            <div className="post-navigation__direction">
              <span className="post-navigation__arrow">←</span>
              <Text size="small" className="post-navigation__label">Previous</Text>
            </div>
            <Heading level="h4" className="post-navigation__title">
              {previous.title}
            </Heading>
          </Link>
        )}
        
        {next && (
          <Link to={`/posts/${next.slug}`} className="post-navigation__link post-navigation__link--next">
            <div className="post-navigation__direction">
              <Text size="small" className="post-navigation__label">Next</Text>
              <span className="post-navigation__arrow">→</span>
            </div>
            <Heading level="h4" className="post-navigation__title">
              {next.title}
            </Heading>
          </Link>
        )}
      </div>
    </nav>
  );
};