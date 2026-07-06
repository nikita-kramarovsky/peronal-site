import { Link } from 'react-router-dom'
import { Text } from '../../atoms/Text'
import { Heading } from '../../atoms/Heading'
import { Tag } from '../../atoms/Tag'
import './PostCard.css'

interface PostCardProps {
  slug: string
  title: string
  date: string
  summary: string
  tags?: string[]
  readTime?: number
  banner?: string
}

export function PostCard({ 
  slug, 
  title, 
  date, 
  summary, 
  tags = [], 
  readTime = 5,
  banner = '/projects/placeholder.svg'
}: PostCardProps) {
  const formatDate = (dateString: string) => {
    // Pin to UTC so build-time (Node) and client renders agree (avoids a
    // timezone-driven off-by-one day and hydration mismatch).
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC'
    })
  }

  return (
    <Link to={`/posts/${slug}`} className="post-card">
      <div className="post-card__banner">
        <img src={banner} alt={title} />
      </div>
      
      <div className="post-card__content">
        {tags.length > 0 && (
          <div className="post-card__tags">
            {tags.map((tag, index) => (
              <Tag key={index}>
                {tag}
              </Tag>
            ))}
          </div>
        )}
        
        <Heading level='h3' className="post-card__title">
          {title}
        </Heading>
        
        <div className="post-card__meta">
          <Text size="small" className="post-card__date">
            {formatDate(date)}
          </Text>
          <Text size="small" className="post-card__read-time">
            {readTime} min read
          </Text>
        </div>
        
        <Text className="post-card__summary">
          {summary}
        </Text>
      </div>
    </Link>
  )
}