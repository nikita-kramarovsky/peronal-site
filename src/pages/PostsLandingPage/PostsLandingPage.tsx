import { HeadingWithUnderline } from '../../components/molecules/HeadingWithUnderline'
import { PostCard } from '../../components/molecules/PostCard'
import { posts } from '../PostPage/posts'
import './PostsLandingPage.css'

// Enhanced post data with additional metadata
const enhancedPosts = [
  {
    ...posts[0],
    summary: "Exploring the latest trends in web development, my personal journey as a developer, and predictions for what's coming next in the tech world.",
    tags: ["Web Development", "React", "Future Tech"],
    readTime: 8,
    banner: "/projects/placeholder.svg"
  },
  {
    ...posts[0],
    summary: "Exploring the latest trends in web development, my personal journey as a developer, and predictions for what's coming next in the tech world.",
    tags: ["Web Development", "React", "Future Tech"],
    readTime: 8,
    banner: "/projects/placeholder.svg"
  },
  {
    ...posts[0],
    summary: "Exploring the latest trends in web development, my personal journey as a developer, and predictions for what's coming next in the tech world.",
    tags: ["Web Development", "React", "Future Tech"],
    readTime: 8,
    banner: "/projects/placeholder.svg"
  }
]

export default function PostsLandingPage() {
  return (
    <div className="posts-landing-wrapper">
      <div className="posts-landing">
        <div className="posts-landing__header">
          <HeadingWithUnderline level="h3">
            My {enhancedPosts.length} Blog Posts
          </HeadingWithUnderline>
        </div>

        <div className="posts-landing__grid">
          {enhancedPosts.map((post) => (
            <PostCard
              key={post.slug}
              slug={post.slug}
              title={post.title}
              date={post.date}
              summary={post.summary}
              tags={post.tags}
              readTime={post.readTime}
              banner={post.banner}
            />
          ))}
        </div>
      </div>
    </div>
  )
}