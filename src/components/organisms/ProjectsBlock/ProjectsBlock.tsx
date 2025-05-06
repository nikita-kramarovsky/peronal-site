import { Heading } from "../../atoms/Heading";
import { Text } from "../../atoms/Text";
import { HeadingWithUnderline } from "../../molecules/HeadingWithUnderline";
import { ProjectCard } from "../../molecules/ProjectCard";
import { projects, projectsIntro } from "./constants";
import "./ProjectsBlock.css";

export const ProjectsBlock = () => {
  return (
    <section id='projects' className="projects">
      <div className="projects-content">
        <HeadingWithUnderline level="h2">
          Projects
        </HeadingWithUnderline>
        
        <Text className="projects-intro">
          {projectsIntro}
        </Text>
        
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              image={project.image}
              technologies={project.technologies}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
