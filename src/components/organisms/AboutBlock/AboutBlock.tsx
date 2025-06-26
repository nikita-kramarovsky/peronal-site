import { Heading } from "../../atoms/Heading";
import { Text } from "../../atoms/Text";
import { HeadingWithUnderline } from "../../molecules/HeadingWithUnderline";
import { LogoGrid } from "../../molecules/LogoGrid";
import { clientLogos } from './constants';
import { useTranslation } from 'react-i18next';
import "./AboutBlock.css";

export const AboutBlock = () => {
  const { t } = useTranslation();
  
  return (
    <section id='about' className="about">
      <div className="about-content">
        <HeadingWithUnderline level="h2">
          {t('about.title')}
        </HeadingWithUnderline>
        
        <Text className="about-text">
          {t('about.description')}
        </Text>

        <div className="clients-section">
          <Heading level="h3" className="clients-heading">
            {t('about.companiesTitle')}
          </Heading>
          <LogoGrid logos={clientLogos} />
        </div>
      </div>
    </section>
  );
};