import { Button } from "../../atoms/Button";
import { Heading } from "../../atoms/Heading";
import { Link } from "../../atoms/Link";
import MouseScrollAnimation from "../../atoms/MouseScrollAnimation";
import { Text } from "../../atoms/Text";
import avatarUrl from '../../../assets/Avatar.svg';
import { useTranslation } from 'react-i18next';
import "./HeroBlock.css";

export const HeroBlock = () => {
  const { t } = useTranslation();
  
  return (
    <section id='hero' className="hero">
      <div className="hero-content">
        <img className="hero-avatar" src={avatarUrl} alt="" />
        <div className="hero-title-container">
          <Heading level="h1" className="hero-title">
            {t('hero.title')}
          </Heading>
          <Text size="large" className="hero-subtitle">
            {t('hero.subtitle')}
          </Text>
          <div className="hero-buttons">
            <Link href="/resume.pdf" target="_blank" className="hero-button-link">
              <Button 
                variant="primary" 
                size="medium"
              >
                {t('hero.downloadResume')}
              </Button>
            </Link>
            <Link href="#projects" className="hero-button-link">
              <Button 
                variant="secondary" 
                size="medium"
              >
                {t('hero.viewProjects')}
              </Button>
            </Link>
          </div>
        </div>
      </div>
      <MouseScrollAnimation />
    </section>
  );
};
