import { Text } from "../../atoms/Text";
import { HeadingWithUnderline } from "../../molecules/HeadingWithUnderline";
import { ProjectCard } from "../../molecules/ProjectCard";
import { projects } from "./constants";
import { useTranslation } from 'react-i18next';
import "./ProjectsBlock.css";

export const ProjectsBlock = () => {
  const { t } = useTranslation();
  
  return (
    <section id='projects' className="projects">
      <div className="projects-content">
        <HeadingWithUnderline level="h2">
          {t('projects.title')}
        </HeadingWithUnderline>
        
        <Text className="projects-intro">
          {t('projects.description')}
        </Text>
        
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={t(`projects.${project.id}.title`)}
              description={t(`projects.${project.id}.description`)}
              image={project.image}
              technologies={project.technologies}
              link={project.link}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
