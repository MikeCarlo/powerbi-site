import assert from 'node:assert/strict';
import test from 'node:test';
import { createProcessor } from '@mdx-js/mdx';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import rehypeYoutubeEmbeds from './rehype-youtube-embeds.mjs';

const POLICY = 'referrerpolicy="strict-origin-when-cross-origin"';

function iframeTags(html) {
  return html.match(/<iframe\b[^>]*>/gi) ?? [];
}

test('markdown youtube iframes get a referrer policy and keep their embed URL', async () => {
  const processor = await createMarkdownProcessor({
    syntaxHighlight: false,
    gfm: false,
    smartypants: false,
    rehypePlugins: [rehypeYoutubeEmbeds],
  });
  const { code } = await processor.render(`
<iframe
  width="100%"
  height="415"
  src="https://www.youtube.com/embed/wfcUOq_WL3c"
  title="When Leadership Builds Part 2"
  allowfullscreen
></iframe>

<iframe src="https://www.youtube-nocookie.com/embed/abcdefghijk" title="nocookie"></iframe>

<iframe src="https://www.youtube.com/embed/alreadySet" referrerpolicy="no-referrer" title="wrong policy"></iframe>

<iframe src='https://www.youtube.com/embed/singleQuoted' title="single"></iframe>

<iframe src="https://open.spotify.com/embed/show/abc" height="232" title="spotify"></iframe>
`);

  const tags = iframeTags(code);
  assert.equal(tags.length, 5);

  const episode = tags.find((tag) => tag.includes('wfcUOq_WL3c'));
  assert.ok(episode, 'episode iframe missing');
  assert.match(episode, /src="https:\/\/www\.youtube\.com\/embed\/wfcUOq_WL3c"/);
  assert.match(episode, new RegExp(POLICY));
  assert.equal(episode.match(/referrerpolicy=/gi)?.length, 1);

  const nocookie = tags.find((tag) => tag.includes('youtube-nocookie.com'));
  assert.match(nocookie, /src="https:\/\/www\.youtube-nocookie\.com\/embed\/abcdefghijk"/);
  assert.match(nocookie, new RegExp(POLICY));

  const replaced = tags.find((tag) => tag.includes('alreadySet'));
  assert.match(replaced, new RegExp(POLICY));
  assert.doesNotMatch(replaced, /no-referrer/);

  const quoted = tags.find((tag) => tag.includes('singleQuoted'));
  assert.match(quoted, /src="https:\/\/www\.youtube\.com\/embed\/singleQuoted"/);
  assert.match(quoted, new RegExp(POLICY));

  const spotify = tags.find((tag) => tag.includes('spotify.com'));
  assert.ok(spotify);
  assert.doesNotMatch(spotify, /referrerpolicy/i);
});

test('mdx youtube iframes get a referrer policy and other iframes do not', async () => {
  const processor = createProcessor({
    rehypePlugins: [rehypeYoutubeEmbeds],
    jsxImportSource: 'astro',
    format: 'mdx',
    elementAttributeNameCase: 'html',
  });
  const file = await processor.process(`
<iframe width="100%" src="https://www.youtube.com/embed/vBHYAUN4hxo" title="Episode" allowfullscreen></iframe>

<iframe src="https://www.youtube.com/embed/alreadySet" referrerpolicy="no-referrer" title="wrong"></iframe>

<iframe src="https://open.spotify.com/embed/show/abc" title="spotify"></iframe>
`);
  const code = String(file.value);

  assert.match(code, /src: "https:\/\/www\.youtube\.com\/embed\/vBHYAUN4hxo"/);
  assert.match(code, /referrerpolicy: "strict-origin-when-cross-origin"/);
  assert.doesNotMatch(code, /no-referrer/);
  assert.doesNotMatch(code, /spotify\.com\/embed\/show\/abc"[\s\S]*referrerpolicy/);

  const youtubeBlocks = code.split('_jsx("iframe"').slice(1);
  assert.equal(youtubeBlocks.length, 3);
  assert.match(youtubeBlocks[0], /referrerpolicy: "strict-origin-when-cross-origin"/);
  assert.match(youtubeBlocks[1], /referrerpolicy: "strict-origin-when-cross-origin"/);
  assert.doesNotMatch(youtubeBlocks[2], /referrerpolicy/);
});

test('hast iframe elements get referrerPolicy and spotify embeds are left alone', () => {
  const tree = {
    type: 'root',
    children: [
      {
        type: 'element',
        tagName: 'iframe',
        properties: { src: 'https://www.youtube.com/embed/wfcUOq_WL3c' },
        children: [],
      },
      {
        type: 'element',
        tagName: 'iframe',
        properties: { src: 'https://open.spotify.com/embed/show/abc' },
        children: [],
      },
    ],
  };
  rehypeYoutubeEmbeds()(tree);
  assert.equal(tree.children[0].properties.referrerPolicy, 'strict-origin-when-cross-origin');
  assert.equal(tree.children[0].properties.src, 'https://www.youtube.com/embed/wfcUOq_WL3c');
  assert.equal(tree.children[1].properties.referrerPolicy, undefined);
});
