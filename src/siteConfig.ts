// Single source of truth for absolute URLs used in SEO/social meta.
export const SITE_URL = 'https://itscompilicated.dev';
export const SITE_NAME = 'Nikita Kramarovsky';
// Year professional work started. Every "years building" count on the site derives
// from this, so the copy never needs hand-editing. The site is prerendered, so the
// number is fixed at build time and refreshes on each deploy.
export const CAREER_START_YEAR = 2013;

const NUMBER_WORDS: Record<number, string> = {
  10: 'ten', 11: 'eleven', 12: 'twelve', 13: 'thirteen', 14: 'fourteen',
  15: 'fifteen', 16: 'sixteen', 17: 'seventeen', 18: 'eighteen', 19: 'nineteen',
  20: 'twenty', 21: 'twenty-one', 22: 'twenty-two', 23: 'twenty-three',
  24: 'twenty-four', 25: 'twenty-five', 26: 'twenty-six', 27: 'twenty-seven',
  28: 'twenty-eight', 29: 'twenty-nine', 30: 'thirty',
};

export const careerYears = (): number => new Date().getFullYear() - CAREER_START_YEAR;

// Career length spelled out for prose, e.g. 'thirteen'. Falls back to digits
// outside the word map so the copy degrades to something readable, never to undefined.
export const careerYearsWord = (capitalized = false): string => {
  const word = NUMBER_WORDS[careerYears()] ?? String(careerYears());
  return capitalized ? `${word.charAt(0).toUpperCase()}${word.slice(1)}` : word;
};

export const DEFAULT_DESCRIPTION =
  `Nikita Kramarovsky has spent ${careerYearsWord()} years building things, from games to mobile to full-stack and AI. War stories behind the decisions, the methods he teaches juniors, and the tools he built along the way.`;

// Author identity for structured data and article meta.
export const AUTHOR_NAME = SITE_NAME;
export const AUTHOR_URL = SITE_URL;
export const SITE_LOCALE = 'en_CA';

// Build an absolute URL from a site-relative path (e.g. '/posts/foo' or '/img.png').
export const absoluteUrl = (path: string): string =>
  `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
