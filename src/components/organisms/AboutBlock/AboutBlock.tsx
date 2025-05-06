import { Heading } from "../../atoms/Heading";
import { Text } from "../../atoms/Text";
import { HeadingWithUnderline } from "../../molecules/HeadingWithUnderline";
import { LogoGrid } from "../../molecules/LogoGrid";
import { clientLogos, aboutMeText } from './constants';
import "./AboutBlock.css";

export const AboutBlock = () => {
  return (
    <section id='about' className="about">
      <div className="about-content">
        <HeadingWithUnderline level="h2">
          About Me
        </HeadingWithUnderline>
        
        <Text className="about-text">
          {aboutMeText}
        </Text>
        
        <div className="clients-section">
          <Heading level="h3" className="clients-heading">
            Companies I've Worked With
          </Heading>
          <LogoGrid logos={clientLogos} />
        </div>
      </div>
    </section>
  );
};