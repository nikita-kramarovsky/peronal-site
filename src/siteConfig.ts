// Single source of truth for absolute URLs used in SEO/social meta.
export const SITE_URL = 'https://itscompilicated.dev';
export const SITE_NAME = 'Nikita Kramarovsky';
export const DEFAULT_DESCRIPTION =
  'Personal blog and portfolio showcasing web development projects, thoughts on modern tech, and programming insights.';

// Build an absolute URL from a site-relative path (e.g. '/posts/foo' or '/img.png').
export const absoluteUrl = (path: string): string =>
  `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
