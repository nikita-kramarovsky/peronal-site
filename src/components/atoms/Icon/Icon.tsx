import './Icon.css';
import { useEffect, useState } from 'react';

type IconProps = {
  name: string;
  className?: string;
};

export const Icon = ({ name, className = '' }: IconProps) => {
  const [svgContent, setSvgContent] = useState<string>('');

  useEffect(() => {
    const fetchSvg = async () => {
      try {
        const response = await fetch(`/icons/${name}.svg`);
        if (response.ok) {
          const svg = await response.text();
          setSvgContent(svg);
        }
      } catch (error) {
        console.error(`Failed to load icon: ${name}`, error);
      }
    };

    fetchSvg();
  }, [name]);

  return (
    <span 
      className={`icon ${className}`}
      dangerouslySetInnerHTML={{ __html: svgContent }}
      role="img"
      aria-label={`${name} icon`}
    />
  );
};
