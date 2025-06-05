import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
import PostPage from './pages/PostPage'
import PostsLandingPage from './pages/PostsLandingPage'
import DesignSystemPage from './pages/DesignSystemPage'

export default function App() {
  return (
    <BrowserRouter>
        <Routes>
          <Route element={<MainLayout><Outlet/></MainLayout>}>
            <Route path="/" element={<HomePage />} />
            <Route path="/posts" element={<PostsLandingPage />} />
            <Route path="/posts/:slug" element={<PostPage />} />
            <Route path="/design-system" element={<DesignSystemPage />} />
          </Route>
        </Routes>
    </BrowserRouter>
  )
}
