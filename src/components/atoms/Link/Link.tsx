import './Link.css';

type LinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  target?: '_self' | '_blank' | '_parent' | '_top';
  rel?: string;
};

export const Link = (props: LinkProps) => {
  const {
    href,
    children,
    className = '',
    target = '_self',
    rel,
  } = props;

  const isExternal = target === '_blank';

  return (
    <a
      href={href}
      className={`link ${className}`}
      target={target}
      rel={isExternal ? rel ?? 'noopener noreferrer' : rel}
    >
      {children}
    </a>
  );
};
