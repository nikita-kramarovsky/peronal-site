import { useParams } from 'react-router-dom'
import HelloWorld from '../posts/hello-world.mdx'

const postMap: Record<string, React.FC> = {
  'hello-world': HelloWorld,
}

export default function PostPage() {
  const { slug } = useParams()
  const Post = slug ? postMap[slug] : null

  return Post ? <Post /> : <p>Post not found.</p>
}
