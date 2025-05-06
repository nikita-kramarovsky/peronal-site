import { Heading } from '../../atoms/Heading';
import { Icon } from '../../atoms/Icon';
import { SkillChip } from '../../atoms/SkillChip';
import './SkillCard.css';

type SkillCardProps = {
  title: string;
  icon: string;
  skills: string[];
  className?: string;
};

export const SkillCard = ({ title, icon, skills, className = '' }: SkillCardProps) => {
  return (
    <div className={`skill-card ${className}`}>
      <div className="skill-card-header">
        <Icon name={icon} className="skill-card-icon" />
        <Heading level="h4" className="skill-card-title">
          {title}
        </Heading>
      </div>
      <div className="skill-card-skills">
        {skills.map((skill, index) => (
          <SkillChip key={index} label={skill} />
        ))}
      </div>
    </div>
  );
};