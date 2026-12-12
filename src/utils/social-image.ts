/**
 * Absolute Open Graph / Twitter image URLs.
 *
 * Content-collection images are ImageMetadata (`src` like `/_astro/featured.hash.png`).
 * Older or hand-written posts may store a root-relative string. Pages with neither
 * use the default 1200×630 brand card.
 */

export const DEFAULT_OG_IMAGE_PATH = '/images/brand/og-default.png';
export const DEFAULT_OG_IMAGE_WIDTH = 1200;
export const DEFAULT_OG_IMAGE_HEIGHT = 630;
export const DEFAULT_OG_IMAGE_ALT = 'PowerBI.tips';

const DEFAULT_SITE = 'https://powerbi.tips';

export interface SocialImageSource {
  src: string;
  width?: number;
  height?: number;
}

export interface ResolvedSocialImage {
  url: string;
  width?: number;
  height?: number;
  alt: string;
}

export interface ResolveSocialImageOptions {
  site?: string;
  /** Astro `base`, with or without a trailing slash. */
  base?: string;
  alt?: string;
  width?: number;
  height?: number;
}

function isAbsoluteHttp(value: string): boolean {
  return /^https?:\/\//i.test(value);
}

function positive(value: number | undefined): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : undefined;
}

/** Join a site origin, optional base path, and a root-relative asset path. */
export function absoluteContentUrl(path: string, site = DEFAULT_SITE, base = ''): string {
  if (isAbsoluteHttp(path)) return path;

  const origin = site.replace(/\/$/, '');
  const basePath = base.replace(/\/$/, '');
  const normalized = path.startsWith('/') ? path : `/${path}`;

  if (basePath && (normalized === basePath || normalized.startsWith(`${basePath}/`))) {
    return `${origin}${normalized}`;
  }

  return `${origin}${basePath}${normalized}`;
}

export function resolveSocialImage(
  image?: string | SocialImageSource | null,
  options: ResolveSocialImageOptions = {},
): ResolvedSocialImage {
  const site = options.site ?? DEFAULT_SITE;
  const base = options.base ?? '';
  const alt = options.alt?.trim() ? options.alt.trim() : DEFAULT_OG_IMAGE_ALT;
  const missing = image == null || (typeof image === 'string' && image.trim() === '');

  if (missing) {
    return {
      url: absoluteContentUrl(DEFAULT_OG_IMAGE_PATH, site, base),
      width: positive(options.width) ?? DEFAULT_OG_IMAGE_WIDTH,
      height: positive(options.height) ?? DEFAULT_OG_IMAGE_HEIGHT,
      alt,
    };
  }

  if (typeof image === 'string') {
    return {
      url: absoluteContentUrl(image.trim(), site, base),
      width: positive(options.width),
      height: positive(options.height),
      alt,
    };
  }

  return {
    url: absoluteContentUrl(image.src, site, base),
    width: positive(options.width) ?? positive(image.width),
    height: positive(options.height) ?? positive(image.height),
    alt,
  };
}
