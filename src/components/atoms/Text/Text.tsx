import React from 'react';
import './Text.css';

type TextSize = 'small' | 'medium' | 'large';

type TextProps = {
  size?: TextSize;
  children: React.ReactNode;
  className?: string;
};

export const Text = (props: TextProps) => {
  const { 
    size = 'medium', 
    children, 
    className = '',
  } = props;

  return (
    <p className={`text ${size} ${className}`}>
      {children}
    </p>
  );
};
