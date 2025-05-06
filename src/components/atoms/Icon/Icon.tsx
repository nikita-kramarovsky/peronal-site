import './Icon.css';

type IconProps = {
  name: string;
  className?: string;
};

export const Icon = ({ name, className = '' }: IconProps) => {
  return (
    <span className={`icon ${className}`}>
      <img 
        src={`/icons/${name}.svg`} 
        alt={`${name} icon`} 
        className="icon-image"
      />
    </span>
  );
};
