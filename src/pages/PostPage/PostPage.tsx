import { useParams, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import MDXRenderer from '../../components/organisms/MDX/MDXRenderer'
import { Breadcrumbs } from '../../components/molecules/Breadcrumbs'
import { PostIndex } from '../../components/molecules/PostIndex'
import { PostNavigation } from '../../components/molecules/PostNavigation'
import { getLatestPostSlug, getPostBySlug, getAdjacentPosts } from '../../postUtils'
import './PostPage.css'

export default function PostPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  
  
  // If no slug is provided, redirect to the latest post
  useEffect(() => {
    if (!slug) {
      const latestSlug = getLatestPostSlug()
      if (latestSlug) {
        navigate(`/posts/${latestSlug}`, { replace: true })
      }
    }
  }, [slug, navigate])
  
  const currentPost = slug ? getPostBySlug(slug) : null
  const { previous, next } = slug ? getAdjacentPosts(slug) : { previous: null, next: null }

  if (!currentPost) return <div className="post-not-found">Post not found.</div>

  const breadcrumbItems = [
    { label: 'Posts', path: '/posts' },
    { label: currentPost?.title || 'Post' }
  ]

  return (
    <div className="post-page">
      <div className="post-content">
        <div className="post-content__body">
          <Breadcrumbs items={breadcrumbItems} />
          <MDXRenderer post={currentPost} />
          <PostNavigation previous={previous} next={next} />
        </div>
        <div className="post-content__sidebar">
          <PostIndex className="post-index--desktop" />
        </div>
      </div>
    </div>
  )
}
