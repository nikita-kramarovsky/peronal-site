import './Tag.css'

interface TagProps {
  children: React.ReactNode
  className?: string
}

export function Tag({ children, className = '' }: TagProps) {
  return (
    <span className={`my-tag ${className}`}>
      {children}
    </span>
  )
}