import { Text } from '../../atoms/Text';
import { HeadingWithUnderline } from '../../molecules/HeadingWithUnderline';
import { SkillCard } from '../../molecules/SkillCard';
import { skillGroupsWithIcons } from '../../../constants/skills';
import { technicalSkillsIntro } from './constants';
import './TechnicalSkillsBlock.css';

export const TechnicalSkillsBlock = () => {
  return (
    <section id="skills" className="technical-skills">
      <div className="technical-skills-content">
        <HeadingWithUnderline level="h2">
          Technical Skills
        </HeadingWithUnderline>
        
        <Text className="technical-skills-intro">
          {technicalSkillsIntro}
        </Text>
        
        <div className="skills-grid">
          {skillGroupsWithIcons.map((group, index) => (
            <SkillCard
              key={index}
              title={group.title}
              icon={group.icon}
              skills={group.skills}
            />
          ))}
        </div>
      </div>
    </section>
  );
};