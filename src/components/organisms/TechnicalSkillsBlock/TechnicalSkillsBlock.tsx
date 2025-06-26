import { Text } from '../../atoms/Text';
import { HeadingWithUnderline } from '../../molecules/HeadingWithUnderline';
import { SkillCard } from '../../molecules/SkillCard';
import { skillGroupsWithIcons } from '../../../constants/skills';
import { useTranslation } from 'react-i18next';
import './TechnicalSkillsBlock.css';

export const TechnicalSkillsBlock = () => {
  const { t } = useTranslation();
  
  return (
    <section id="skills" className="technical-skills">
      <div className="technical-skills-content">
        <HeadingWithUnderline level="h2">
          {t('skills.title')}
        </HeadingWithUnderline>
        
        <Text className="technical-skills-intro">
          {t('skills.description')}
        </Text>
        
        <div className="skills-grid">
          {skillGroupsWithIcons.map((group, index) => (
            <SkillCard
              key={index}
              title={t(`skills.categories.${group.title.toLowerCase().replace(' & ', '_').replace(' ', '_')}`)}
              icon={group.icon}
              skills={group.skills}
            />
          ))}
        </div>
      </div>
    </section>
  );
};