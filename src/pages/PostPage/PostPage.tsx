import { useParams, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import MDXRenderer from '../../components/organisms/MDX/MDXRenderer'
import { Breadcrumbs } from '../../components/molecules/Breadcrumbs'
import { PostIndex } from '../../components/molecules/PostIndex'
import { postMap, getLatestPostSlug, getPostBySlug } from '../../postUtils'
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
  
  const Post = slug && postMap[slug] ? postMap[slug] : null
  const currentPost = slug ? getPostBySlug(slug) : null

  if (!Post) return <div className="post-not-found">Post not found.</div>

  const breadcrumbItems = [
    { label: 'Posts', path: '/posts' },
    { label: currentPost?.title || 'Post' }
  ]

  return (
    <div className="post-page">
      <div className="post-content">
        <div className="post-content__body">
          <Breadcrumbs items={breadcrumbItems} />
          <MDXRenderer Component={Post} />
        </div>
        <div className="post-content__sidebar">
          <PostIndex />
        </div>
      </div>
    </div>
  )
}
