// Single source of truth for absolute URLs used in SEO/social meta.
export const SITE_URL = 'https://itscompilicated.dev';
export const SITE_NAME = 'Nikita Kramarovsky';
export const DEFAULT_DESCRIPTION =
  'Nikita Kramarovsky has spent thirteen years building things, from games to mobile to full-stack and AI. War stories behind the decisions, the methods he teaches juniors, and the tools he built along the way.';

// Author identity for structured data and article meta.
export const AUTHOR_NAME = SITE_NAME;
export const AUTHOR_URL = SITE_URL;
export const SITE_LOCALE = 'en_CA';

// Build an absolute URL from a site-relative path (e.g. '/posts/foo' or '/img.png').
export const absoluteUrl = (path: string): string =>
  `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
