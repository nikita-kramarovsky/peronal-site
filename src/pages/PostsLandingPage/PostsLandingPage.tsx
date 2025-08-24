import { HeadingWithUnderline } from '../../components/molecules/HeadingWithUnderline'
import { PostCard } from '../../components/molecules/PostCard'
import { sortedPosts } from '../../postUtils'
import './PostsLandingPage.css'


export default function PostsLandingPage() {
  return (
    <div className="posts-landing-wrapper">
      <div className="posts-landing">
        <div className="posts-landing__header">
          <HeadingWithUnderline level="h3">
            My {sortedPosts.length} Blog Post{sortedPosts.length !== 1 ? 's' : ''}
          </HeadingWithUnderline>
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
              readTime={8}
              banner={post.banner || "/projects/placeholder.svg"}
            />
          ))}
        </div>
      </div>
    </div>
  )
}