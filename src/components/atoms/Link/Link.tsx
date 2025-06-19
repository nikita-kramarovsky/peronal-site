import { Link as RouterLink } from 'react-router-dom';
import './Link.css';

type LinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  target?: '_self' | '_blank' | '_parent' | '_top';
  rel?: string;
  onClick?: () => void;
};

export const Link = (props: LinkProps) => {
  const {
    href,
    children,
    className = '',
    target = '_self',
    rel,
    onClick,
  } = props;

  const isExternal = href.startsWith('http') || href.startsWith('mailto:') || target === '_blank';

  const handleClick = (e: React.MouseEvent) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    onClick?.();
  };

  if (isExternal) {
    return (
      <a
        href={href}
        className={`link ${className}`}
        target={target}
        rel={target === '_blank' ? rel ?? 'noopener noreferrer' : rel}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <RouterLink
      to={href}
      className={`link ${className}`}
      onClick={onClick}
    >
      {children}
    </RouterLink>
  );
};