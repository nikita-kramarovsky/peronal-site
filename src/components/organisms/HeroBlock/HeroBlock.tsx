import { Heading } from "../../atoms/Heading";
import MouseScrollAnimation from "../../atoms/MouseScrollAnimation";
import { Text } from "../../atoms/Text";
import avatarUrl from '../../../assets/Avatar.svg';
import "./HeroBlock.css";

export const HeroBlock = () => {
  return (
    <section id='hero' className="hero">
      <div className="hero-content">
        <img className="hero-avatar" src={avatarUrl} alt="" />
        <div className="hero-title-container">
          <Heading level="h1" className="hero-title">
            Hey, I'm Nikita Kramarovsky
          </Heading>
          <Text size="large" className="hero-subtitle">
            description goes here
          </Text>
        </div>
      </div>
      <MouseScrollAnimation />
    </section>
  );
};
