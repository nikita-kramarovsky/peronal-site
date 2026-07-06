import { Head } from "vite-react-ssg";
import { HeroBlock } from "../../components/organisms/HeroBlock";
import { AboutBlock } from "../../components/organisms/AboutBlock";
import { TechnicalSkillsBlock } from "../../components/organisms/TechnicalSkillsBlock";
import { ProjectsBlock } from "../../components/organisms/ProjectsBlock";
import { ContactBlock } from "../../components/organisms/ContactBlock";
import { SITE_NAME, SITE_URL, DEFAULT_DESCRIPTION } from "../../siteConfig";

export default function Home() {
  return (
    <div className="blog-list">
      <Head>
        <title>{`${SITE_NAME} — Web Development & Tech Insights`}</title>
        <meta name="description" content={DEFAULT_DESCRIPTION} />
        <link rel="canonical" href={SITE_URL} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={`${SITE_NAME} — Web Development & Tech Insights`} />
        <meta property="og:description" content={DEFAULT_DESCRIPTION} />
        <meta property="og:url" content={SITE_URL} />
      </Head>
      <HeroBlock />
      <AboutBlock />
      <TechnicalSkillsBlock />
      <ProjectsBlock />
      <ContactBlock />
    </div>
  )
}
