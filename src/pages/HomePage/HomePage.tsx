import { Head } from "vite-react-ssg";
import { HeroBlock } from "../../components/organisms/HeroBlock";
import { AboutBlock } from "../../components/organisms/AboutBlock";
import { TechnicalSkillsBlock } from "../../components/organisms/TechnicalSkillsBlock";
import { ProjectsBlock } from "../../components/organisms/ProjectsBlock";
import { ContactBlock } from "../../components/organisms/ContactBlock";
import { SITE_NAME, SITE_URL, DEFAULT_DESCRIPTION, SITE_LOCALE } from "../../siteConfig";

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: SITE_NAME,
      url: SITE_URL,
      description: DEFAULT_DESCRIPTION,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: DEFAULT_DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function Home() {
  return (
    <div className="blog-list">
      <Head>
        <title>{`${SITE_NAME} — Web Development & Tech Insights`}</title>
        <meta name="description" content={DEFAULT_DESCRIPTION} />
        <link rel="canonical" href={SITE_URL} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:locale" content={SITE_LOCALE} />
        <meta property="og:title" content={`${SITE_NAME} — Web Development & Tech Insights`} />
        <meta property="og:description" content={DEFAULT_DESCRIPTION} />
        <meta property="og:url" content={SITE_URL} />
        <script type="application/ld+json">{JSON.stringify(homeJsonLd)}</script>
      </Head>
      <HeroBlock />
      <AboutBlock />
      <TechnicalSkillsBlock />
      <ProjectsBlock />
      <ContactBlock />
    </div>
  )
}
