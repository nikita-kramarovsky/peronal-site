import { Link } from 'react-router-dom'
import { Text } from '../../atoms/Text'
import './Breadcrumbs.css'

interface BreadcrumbItem {
  label: string
  path?: string
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[]
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav className="breadcrumbs">
      {items.map((item, index) => (
        <div key={index} className="breadcrumbs__item">
          {item.path ? (
            <Link to={item.path} className="breadcrumbs__link">
              <Text size="small">{item.label}</Text>
            </Link>
          ) : (
            <Text size="small" className="breadcrumbs__current">
              {item.label}
            </Text>
          )}
          {index < items.length - 1 && (
            <Text size="small" className="breadcrumbs__separator">
              /
            </Text>
          )}
        </div>
      ))}
    </nav>
  )
}