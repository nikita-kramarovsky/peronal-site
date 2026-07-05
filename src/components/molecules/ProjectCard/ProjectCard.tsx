import { Heading } from '../../atoms/Heading';
import { SkillChip } from '../../atoms/SkillChip';
import { Text } from '../../atoms/Text';
import './ProjectCard.css';

type ProjectCardProps = {
  title: string;
  description: string;
  image?: string;
  technologies: string[];
  link?: string;
  className?: string;
};

export const ProjectCard = ({
  title,
  description,
  image= '/projects/placeholder.svg',
  technologies,
  link,
  className = ''
}: ProjectCardProps) => {
  const content = (
    <>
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
    </>
  );

  // Only cards with a real destination become clickable, so link-less
  // projects (e.g. Spindl) don't render as dead clicks.
  if (link) {
    return (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className={`project-card project-card--link ${className}`}
      >
        {content}
      </a>
    );
  }

  return <div className={`project-card ${className}`}>{content}</div>;
};