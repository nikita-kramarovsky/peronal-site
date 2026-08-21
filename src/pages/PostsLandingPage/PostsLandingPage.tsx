import { Head } from 'vite-react-ssg'
import { HeadingWithUnderline } from '../../components/molecules/HeadingWithUnderline'
import { PostCard } from '../../components/molecules/PostCard'
import { sortedPosts } from '../../postUtils'
import { SITE_NAME, absoluteUrl, careerYearsWord } from '../../siteConfig'
import './PostsLandingPage.css'


export default function PostsLandingPage() {
  const description = `${careerYearsWord(true)} years building things, from games to AI. War stories behind the decisions, the methods I'd teach a junior, and the tools I built along the way.`
  const canonical = absoluteUrl('/posts')

  return (
    <div className="posts-landing-wrapper">
      <Head>
        <title>{`Blog — ${SITE_NAME}`}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={`Blog — ${SITE_NAME}`} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
      </Head>
      <div className="posts-landing">
        <div className="posts-landing__header">
          <HeadingWithUnderline level="h3">
            Latest Writing
          </HeadingWithUnderline>
          <p className="posts-landing__intro">
            {`${careerYearsWord(true)} years building things, from games to AI. The war stories behind the decisions, the methods I'd teach a junior, and the tools I built along the way.`}
          </p>
        </div>

        <div className="posts-landing__grid">
          {sortedPosts.map((post) => (
            <PostCard
              key={post.slug}
              slug={post.slug}
              title={post.title}
              date={post.date}
              summary={post.description || "Exploring the latest trends in web development, my personal journey as a developer, and predictions for what's coming next in the tech world."}
              tags={post.tags}
              readTime={post.readTime}
              banner={post.banner || "/projects/placeholder.svg"}
            />
          ))}
        </div>
      </div>
    </div>
  )
}