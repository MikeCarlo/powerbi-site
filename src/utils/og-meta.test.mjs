import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const dist = join(root, 'dist');
const DEFAULT_OG = 'https://powerbi.tips/images/brand/og-default.png';
const LOGO = 'powerbitips-logo.png';

function walkHtml(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(path, out);
    else if (entry.name.endsWith('.html')) out.push(path);
  }
  return out;
}

function readHtml(rel) {
  const path = join(dist, rel);
  assert.ok(existsSync(path), `missing built page ${rel}`);
  return readFileSync(path, 'utf8');
}

function headCount(html) {
  return (html.match(/<head[\s>]/gi) || []).length;
}

function metaContents(html, key) {
  const tags = html.match(/<meta\b[^>]*>/gi) || [];
  const contents = [];
  for (const tag of tags) {
    const property = tag.match(/\b(?:property|name)=["']([^"']+)["']/i);
    if (!property || property[1].toLowerCase() !== key.toLowerCase()) continue;
    const content = tag.match(/\bcontent=["']([^"']*)["']/i);
    contents.push(content ? content[1].replaceAll('&amp;', '&') : '');
  }
  return contents;
}

function requireMeta(html, key) {
  const values = metaContents(html, key);
  assert.equal(values.length, 1, `expected one ${key}, found ${values.length}: ${values.join(' | ')}`);
  return values[0];
}

function distFileForUrl(url) {
  const parsed = new URL(url);
  assert.equal(parsed.origin, 'https://powerbi.tips', url);
  const rel = decodeURIComponent(parsed.pathname).replace(/^\/+/, '');
  return join(dist, rel);
}

function pngSize(filePath) {
  const buf = readFileSync(filePath);
  assert.equal(buf.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', filePath);
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20), bytes: buf.length };
}

test('built HTML has a single head and does not share the raw transparent logo', () => {
  assert.ok(existsSync(dist), 'dist/ is missing. Run `npx astro build` before npm test.');
  const files = walkHtml(dist);
  assert.ok(files.length > 10, 'expected the production build to emit HTML pages');

  for (const file of files) {
    const html = readFileSync(file, 'utf8');
    const heads = headCount(html);
    const rel = relative(dist, file);
    assert.ok(heads <= 1, `${rel} has ${heads} <head> elements`);
    if (!html.includes('og:image')) continue;

    assert.equal(heads, 1, `${rel} should have exactly one <head>`);
    assert.equal((html.match(/<\/head>/gi) || []).length, 1, rel);
    assert.equal(html.includes('Page-level overrides for social cards'), false, rel);

    const og = requireMeta(html, 'og:image');
    const twitter = requireMeta(html, 'twitter:image');
    assert.equal(og, twitter, rel);
    assert.equal(og.includes(LOGO), false, `${rel} still points at ${LOGO}`);
    assert.equal(twitter.includes(LOGO), false, rel);
    const filePath = distFileForUrl(og);
    assert.ok(existsSync(filePath), `${rel} og:image file missing: ${og}`);
    assert.ok(statSync(filePath).size > 0, filePath);
  }
});

test('homepage social image is the 1200x630 default card', () => {
  const html = readHtml('index.html');
  assert.equal(headCount(html), 1);
  assert.equal(requireMeta(html, 'og:image'), DEFAULT_OG);
  assert.equal(requireMeta(html, 'twitter:image'), DEFAULT_OG);
  assert.equal(requireMeta(html, 'og:image:width'), '1200');
  assert.equal(requireMeta(html, 'og:image:height'), '630');
  assert.equal(requireMeta(html, 'og:image:alt'), 'PowerBI.tips');
  assert.equal(requireMeta(html, 'twitter:image:alt'), 'PowerBI.tips');

  const file = distFileForUrl(DEFAULT_OG);
  const size = pngSize(file);
  assert.deepEqual({ width: size.width, height: size.height }, { width: 1200, height: 630 });
  assert.ok(size.bytes > 1000);
});

test('leadership post uses its featured image, and a post without one uses the default', () => {
  const post = readHtml('2026/11/26/when-leadership-builds-part-2-ep-584/index.html');
  assert.equal(headCount(post), 1);
  const og = requireMeta(post, 'og:image');
  const twitter = requireMeta(post, 'twitter:image');
  assert.equal(og, twitter);
  assert.notEqual(og, DEFAULT_OG);
  assert.equal(og.includes(LOGO), false);
  assert.match(og, /^https:\/\/powerbi\.tips\/_astro\/.+\.(png|jpe?g|webp)$/);
  assert.equal(requireMeta(post, 'og:type'), 'article');
  assert.equal(requireMeta(post, 'og:image:width'), '800');
  assert.equal(requireMeta(post, 'og:image:height'), '500');
  assert.match(requireMeta(post, 'og:image:alt'), /When Leadership Builds, Part 2/);

  const image = distFileForUrl(og);
  assert.ok(existsSync(image), og);
  assert.ok(statSync(image).size > 1000, og);
  if (image.endsWith('.png')) {
    const size = pngSize(image);
    assert.equal(size.width, 800);
    assert.equal(size.height, 500);
  }

  const welcome = readHtml('2016/03/26/welcome/index.html');
  assert.equal(headCount(welcome), 1);
  assert.equal(requireMeta(welcome, 'og:image'), DEFAULT_OG);
  assert.equal(requireMeta(welcome, 'twitter:image'), DEFAULT_OG);

  for (const page of ['podcast/index.html', 'power-designer/index.html', 'power-bi-theme-generator/index.html']) {
    const html = readHtml(page);
    assert.equal(requireMeta(html, 'og:image'), DEFAULT_OG, page);
    assert.equal(requireMeta(html, 'twitter:image'), DEFAULT_OG, page);
  }
});
