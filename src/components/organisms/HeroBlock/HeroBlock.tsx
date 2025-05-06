import { Button } from "../../atoms/Button";
import { Heading } from "../../atoms/Heading";
import { Link } from "../../atoms/Link";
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
            An Engineering Leader building high-impact Web and Mobile products
          </Text>
          <div className="hero-buttons">
            <Link href="/resume.pdf" target="_blank" className="hero-button-link">
              <Button 
                variant="primary" 
                size="medium"
              >
                Download Resume
              </Button>
            </Link>
            <Link href="#projects" className="hero-button-link">
              <Button 
                variant="secondary" 
                size="medium"
              >
                View Projects
              </Button>
            </Link>
          </div>
        </div>
      </div>
      <MouseScrollAnimation />
    </section>
  );
};
