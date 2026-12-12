import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  DEFAULT_OG_IMAGE_ALT,
  DEFAULT_OG_IMAGE_HEIGHT,
  DEFAULT_OG_IMAGE_PATH,
  DEFAULT_OG_IMAGE_WIDTH,
  absoluteContentUrl,
  resolveSocialImage,
} from './social-image.ts';

test('absoluteContentUrl prefixes the site and does not double the base path', () => {
  assert.equal(
    absoluteContentUrl('/_astro/featured.abc.png'),
    'https://powerbi.tips/_astro/featured.abc.png',
  );
  assert.equal(
    absoluteContentUrl('/_astro/featured.abc.png', 'https://powerbi.tips', '/powerbi-site/'),
    'https://powerbi.tips/powerbi-site/_astro/featured.abc.png',
  );
  assert.equal(
    absoluteContentUrl('/powerbi-site/_astro/featured.abc.png', 'https://powerbi.tips', '/powerbi-site'),
    'https://powerbi.tips/powerbi-site/_astro/featured.abc.png',
  );
  assert.equal(
    absoluteContentUrl('https://cdn.example/card.png'),
    'https://cdn.example/card.png',
  );
});

test('resolveSocialImage falls back to the 1200x630 brand card', () => {
  const resolved = resolveSocialImage(undefined);
  assert.equal(resolved.url, `https://powerbi.tips${DEFAULT_OG_IMAGE_PATH}`);
  assert.equal(resolved.width, DEFAULT_OG_IMAGE_WIDTH);
  assert.equal(resolved.height, DEFAULT_OG_IMAGE_HEIGHT);
  assert.equal(resolved.alt, DEFAULT_OG_IMAGE_ALT);
  assert.deepEqual(resolveSocialImage(null).url, resolved.url);
  assert.deepEqual(resolveSocialImage('  ').url, resolved.url);
});

test('resolveSocialImage uses a content-collection image src, width, and height', () => {
  const resolved = resolveSocialImage(
    { src: '/_astro/featured.abc123.png', width: 800, height: 500 },
    { alt: 'When Leadership Builds, Part 2 - Ep.584' },
  );
  assert.equal(resolved.url, 'https://powerbi.tips/_astro/featured.abc123.png');
  assert.equal(resolved.width, 800);
  assert.equal(resolved.height, 500);
  assert.equal(resolved.alt, 'When Leadership Builds, Part 2 - Ep.584');
});

test('resolveSocialImage accepts a root-relative string and keeps an absolute one', () => {
  assert.equal(
    resolveSocialImage('/images/podcast/podcast-hero.jpg').url,
    'https://powerbi.tips/images/podcast/podcast-hero.jpg',
  );
  assert.equal(
    resolveSocialImage('https://powerbi.tips/images/brand/og-default.png').url,
    'https://powerbi.tips/images/brand/og-default.png',
  );
});
