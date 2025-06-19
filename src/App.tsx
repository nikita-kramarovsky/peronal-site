import { BrowserRouter, Routes, Route, Outlet, useLocation } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
import PostPage from './pages/PostPage'
import PostsLandingPage from './pages/PostsLandingPage'
import DesignSystemPage from './pages/DesignSystemPage'

function ScrollHandler() {
  const location = useLocation();
  const prevPathname = useRef(location);

  useEffect(() => {
    const container = document.querySelector("main");

    const pathNameChanged = location.pathname !== prevPathname.current.pathname;
    if (container && (pathNameChanged)) {
      // Only scroll to top if actual page path changed
      container.scrollTo({ top: 0, left: 0, behavior: "instant" });
      prevPathname.current = location;
    }

    // Then scroll to hash if present
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollHandler />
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
