import { Heading } from '../../atoms/Heading';
import { SkillChip } from '../../atoms/SkillChip';
import { Text } from '../../atoms/Text';
import './ProjectCard.css';

type ProjectCardProps = {
  title: string;
  description: string;
  image?: string;
  technologies: string[];
  className?: string;
};

export const ProjectCard = ({ 
  title, 
  description, 
  image= '/projects/placeholder.svg', 
  technologies, 
  className = '' 
}: ProjectCardProps) => {
  return (
    <div className={`project-card ${className}`}>
      <div className="project-card-image-container">
        <img src={image} alt={title} className="project-card-image" />
        <div className="project-card-image-overlay">
          <Heading level="h3" className="project-card-title">
            {title}
          </Heading>
        </div>
      </div>
      <div className="project-card-content">
        <Text className="project-card-description">
          {description}
        </Text>
        
        <div className="project-card-technologies">
          {technologies.map((tech, index) => (
            <SkillChip key={index} label={tech} />
          ))}
        </div>
      </div>
    </div>
  );
};