/**
 * YouTube's embedded player returns Error 153 ("Video player configuration
 * error") when the embed request has no Referer. `referrerpolicy` on the
 * iframe sends the origin even if the document policy would strip it.
 *
 * Astro runs markdown rehype plugins before rehype-raw, so a `.md` iframe
 * is still a raw HTML string here. MDX has already turned it into an
 * `mdxJsxFlowElement`. Handle both, and hast `element` nodes too.
 */

const YT_EMBED = /youtube(?:-nocookie)?\.com\/embed\//i;
const REFERRER_POLICY = 'strict-origin-when-cross-origin';
const IFRAME_TAG = /<iframe\b[^>]*>/gi;

export default function rehypeYoutubeEmbeds() {
  return (tree) => {
    walk(tree);
  };
}

function walk(node) {
  if (!node || typeof node !== 'object') return;

  if (node.type === 'raw' && typeof node.value === 'string' && /<iframe\b/i.test(node.value)) {
    node.value = rewriteRawIframes(node.value);
  } else if (node.type === 'element' && node.tagName === 'iframe') {
    applyToElement(node);
  } else if (node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement') {
    applyToMdxJsx(node);
  }

  for (const child of node.children ?? []) walk(child);
}

function applyToElement(node) {
  if (!YT_EMBED.test(srcOf(node.properties?.src))) return;
  node.properties ??= {};
  node.properties.referrerPolicy = REFERRER_POLICY;
}

function applyToMdxJsx(node) {
  if (node.name !== 'iframe' || !Array.isArray(node.attributes)) return;
  const srcAttr = node.attributes.find((attr) => attr?.type === 'mdxJsxAttribute' && attr.name === 'src');
  const src = typeof srcAttr?.value === 'string' ? srcAttr.value : '';
  if (!YT_EMBED.test(src)) return;

  const existing = node.attributes.find(
    (attr) => attr?.type === 'mdxJsxAttribute' && /^referrerpolicy$/i.test(attr.name)
  );
  if (existing) {
    existing.name = 'referrerpolicy';
    existing.value = REFERRER_POLICY;
    return;
  }
  node.attributes.push({
    type: 'mdxJsxAttribute',
    name: 'referrerpolicy',
    value: REFERRER_POLICY,
  });
}

function srcOf(src) {
  if (typeof src === 'string') return src;
  if (Array.isArray(src)) return src.join('');
  return '';
}

function rewriteRawIframes(html) {
  IFRAME_TAG.lastIndex = 0;
  return html.replace(IFRAME_TAG, (tag) => {
    if (!YT_EMBED.test(tag)) return tag;
    if (/\breferrerpolicy\s*=/i.test(tag)) {
      return tag.replace(
        /\breferrerpolicy\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/i,
        `referrerpolicy="${REFERRER_POLICY}"`
      );
    }
    return tag.replace(/<iframe\b/i, `<iframe referrerpolicy="${REFERRER_POLICY}"`);
  });
}
