import { useParams, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { Head } from 'vite-react-ssg'
import MDXRenderer from '../../components/organisms/MDX/MDXRenderer'
import { Breadcrumbs } from '../../components/molecules/Breadcrumbs'
import { PostIndex } from '../../components/molecules/PostIndex'
import { PostNavigation } from '../../components/molecules/PostNavigation'
import { getLatestPostSlug, getPostBySlug, getAdjacentPosts } from '../../postUtils'
import {
  SITE_NAME,
  DEFAULT_DESCRIPTION,
  absoluteUrl,
  AUTHOR_NAME,
  AUTHOR_URL,
  SITE_LOCALE,
} from '../../siteConfig'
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
  // Post banners follow an 800×800 convention (see public/posts/*/banner.png).
  const publishedISO = currentPost.date ? new Date(currentPost.date).toISOString() : undefined

  // Structured data (schema.org) — consumed by search engines for rich results
  // and by LLM agents as the cleanest machine-readable summary of the page.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${canonical}#article`,
        url: canonical,
        headline: currentPost.title,
        description,
        ...(ogImage ? { image: ogImage } : {}),
        ...(publishedISO ? { datePublished: publishedISO, dateModified: publishedISO } : {}),
        author: { '@type': 'Person', name: AUTHOR_NAME, url: AUTHOR_URL },
        publisher: { '@type': 'Person', name: AUTHOR_NAME, url: AUTHOR_URL },
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
        ...(currentPost.tags?.length ? { keywords: currentPost.tags.join(', ') } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Posts', item: absoluteUrl('/posts') },
          { '@type': 'ListItem', position: 2, name: currentPost.title, item: canonical },
        ],
      },
    ],
  }

  return (
    <div className="post-page">
      <Head>
        <title>{`${currentPost.title} — ${SITE_NAME}`}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:locale" content={SITE_LOCALE} />
        <meta property="og:title" content={currentPost.title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        {publishedISO && <meta property="article:published_time" content={publishedISO} />}
        {publishedISO && <meta property="article:modified_time" content={publishedISO} />}
        <meta property="article:author" content={AUTHOR_NAME} />
        {currentPost.tags?.map((tag) => (
          <meta key={tag} property="article:tag" content={tag} />
        ))}
        {ogImage && <meta property="og:image" content={ogImage} />}
        {ogImage && <meta property="og:image:alt" content={currentPost.title} />}
        {ogImage && <meta property="og:image:width" content="800" />}
        {ogImage && <meta property="og:image:height" content="800" />}
        <meta name="twitter:card" content={ogImage ? 'summary_large_image' : 'summary'} />
        <meta name="twitter:title" content={currentPost.title} />
        <meta name="twitter:description" content={description} />
        {ogImage && <meta name="twitter:image" content={ogImage} />}
        {ogImage && <meta name="twitter:image:alt" content={currentPost.title} />}
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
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
