import { Image } from '../../atoms/Image';
import './LogoGrid.css';

type LogoGridProps = {
  logos: Record<string, string>;
  className?: string;
};

export const LogoGrid = ({ logos, className = '' }: LogoGridProps) => {
  return (
    <div className={`logo-grid ${className}`}>
      {Object.entries(logos).map(([key, logo], index) => (
        <div key={index} className="logo-grid-item">
          <Image 
            src={logo} 
            alt={`${key} logo`} 
            className="logo-image"
          />
        </div>
      ))}
    </div>
  );
};