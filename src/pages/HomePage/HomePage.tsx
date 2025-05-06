import { HeroBlock } from "../../components/organisms/HeroBlock";
import { AboutBlock } from "../../components/organisms/AboutBlock";
import { TechnicalSkillsBlock } from "../../components/organisms/TechnicalSkillsBlock";
import { ProjectsBlock } from "../../components/organisms/ProjectsBlock";
import { ContactBlock } from "../../components/organisms/ContactBlock";

export default function Home() {
  return (
    <div className="blog-list">
      <HeroBlock />
      <AboutBlock />
      <TechnicalSkillsBlock />
      <ProjectsBlock />
      <ContactBlock />
    </div>
  )
}
