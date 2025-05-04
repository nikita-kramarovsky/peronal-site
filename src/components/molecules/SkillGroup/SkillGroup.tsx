import { Heading } from '../../atoms/Heading';
import './SkillGroup.css';

type SkillGroupProps = {
  title: string;
  icons: string[];
};

export const SkillGroup = ({ title, icons }: SkillGroupProps) => {
  return (
    <div className="skill-group">
      <Heading level='h4' className='skill-group-title'>
        {title}
      </Heading>
      <div className="skill-group-icons">
        {icons.map((icon, idx) => (
          <img
            key={idx}
            className="skill-group-icon"
            src={`/${icon}.svg `}
            alt=''
          />
        ))}
      </div>
    </div>
  );
};
