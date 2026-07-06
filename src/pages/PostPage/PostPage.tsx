import { useParams, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { Head } from 'vite-react-ssg'
import MDXRenderer from '../../components/organisms/MDX/MDXRenderer'
import { Breadcrumbs } from '../../components/molecules/Breadcrumbs'
import { PostIndex } from '../../components/molecules/PostIndex'
import { PostNavigation } from '../../components/molecules/PostNavigation'
import { getLatestPostSlug, getPostBySlug, getAdjacentPosts } from '../../postUtils'
import { SITE_NAME, DEFAULT_DESCRIPTION, absoluteUrl } from '../../siteConfig'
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

  const description = currentPost.description || DEFAULT_DESCRIPTION
  const canonical = absoluteUrl(`/posts/${currentPost.slug}`)
  const ogImage = currentPost.banner ? absoluteUrl(currentPost.banner) : undefined

  return (
    <div className="post-page">
      <Head>
        <title>{`${currentPost.title} — ${SITE_NAME}`}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={currentPost.title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        {currentPost.date && <meta property="article:published_time" content={currentPost.date} />}
        {ogImage && <meta property="og:image" content={ogImage} />}
        <meta name="twitter:card" content={ogImage ? 'summary_large_image' : 'summary'} />
        <meta name="twitter:title" content={currentPost.title} />
        <meta name="twitter:description" content={description} />
        {ogImage && <meta name="twitter:image" content={ogImage} />}
      </Head>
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
