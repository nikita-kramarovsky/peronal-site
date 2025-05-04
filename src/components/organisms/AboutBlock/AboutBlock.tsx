import { Heading } from "../../atoms/Heading";
import { SkillGroup } from "../../molecules/SkillGroup";
import { skills } from './constants';
import "./AboutBlock.css";

export const AboutBlock = () => {
  const skillGroups = Object.entries(skills).map(([key, value]) => (
    <SkillGroup
      title={key}
      icons={value}
    />
  ))
  return (
    <section id='about' className="about">
      <div className="about-content">
        <Heading level="h2">
          About Me
        </Heading>
        <div className="about-sections-container">
          <div className="about-section">
            <Heading level="h3">
              Who am I
            </Heading>
          </div>
          <div className="about-skills-section">
            <Heading level="h3">
              Skills
            </Heading>
            <div className="about-skill-groups-container">
              {skillGroups}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
