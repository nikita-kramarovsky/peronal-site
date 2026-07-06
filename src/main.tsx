import { ViteReactSSG } from 'vite-react-ssg'
import { routes } from './App'
import './index.css'

// vite-react-ssg drives both the SSG prerender (Node) and the client hydration
// from this single exported entry. Providers live inside the route tree
// (see RootLayout in App.tsx) so they render on the server too.
export const createRoot = ViteReactSSG({ routes })
