import { Outlet, useLocation } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import { I18nextProvider } from 'react-i18next'
import type { RouteRecord } from 'vite-react-ssg'
import i18n from './i18n'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
import PostPage from './pages/PostPage'
import PostsLandingPage from './pages/PostsLandingPage'
import { sortedPosts } from './postUtils'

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

// Root layout: wraps every route with app-wide providers and chrome.
// Provider lives here (not in the entry) so it is present during SSG render.
function RootLayout() {
  return (
    <I18nextProvider i18n={i18n}>
      <ScrollHandler />
      <MainLayout>
        <Outlet />
      </MainLayout>
    </I18nextProvider>
  )
}

export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'posts', element: <PostsLandingPage /> },
      {
        path: 'posts/:slug',
        element: <PostPage />,
        // Enumerate every post so each gets its own prerendered HTML file.
        getStaticPaths: () => sortedPosts.map((post) => `/posts/${post.slug}`),
      },
    ],
  },
]
