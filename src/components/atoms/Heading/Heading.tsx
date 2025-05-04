import './Heading.css';

type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

type HeadingProps = {
  level?: HeadingLevel;
  children: React.ReactNode;
  className?: string;
};

export const Heading = (props: HeadingProps) => {
  const { 
    level = 'h1', 
    children, 
    className = '',
  } = props;
  const Tag = level;

  return (
    <Tag className={`heading ${level} ${className}`}>
      {children}
    </Tag>
  );
};
