import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
import PostPage from './pages/PostPage'

export default function App() {
  return (
    <BrowserRouter>
        <Routes>
          <Route element={<MainLayout><Outlet/></MainLayout>}>
            <Route path="/" element={<HomePage />} />
            <Route path="/post/:slug" element={<PostPage />} />
          </Route>
        </Routes>
    </BrowserRouter>
  )
}
