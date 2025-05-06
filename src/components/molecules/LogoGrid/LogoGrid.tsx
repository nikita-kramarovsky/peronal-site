import { Image } from '../../atoms/Image';
import './LogoGrid.css';

type LogoGridProps = {
  logos: string[];
  className?: string;
};

export const LogoGrid = ({ logos, className = '' }: LogoGridProps) => {
  return (
    <div className={`logo-grid ${className}`}>
      {logos.map((logo, index) => (
        <div key={index} className="logo-grid-item">
          <Image 
            src={`/${logo}.svg`} 
            alt={`${logo} logo`} 
            className="logo-image"
          />
        </div>
      ))}
    </div>
  );
};