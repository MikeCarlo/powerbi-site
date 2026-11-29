export type AgenticEpisode = {
  url: string;
  episodeNumber: number;
  title: string;
  meta: string; // e.g. "46:51 · power bi, microsoft fabric, data platform"
};

export const AGENTIC_SITE = 'https://agenticthinking.show';
export const AGENTIC_RSS_URL = `${AGENTIC_SITE}/rss.xml`;
export const AGENTIC_EPISODES_URL = `${AGENTIC_SITE}/episodes/`;

function decodeEntities(s: string) {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&apos;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&amp;', '&');
}

function tag(block: string, name: string): string | undefined {
  const m = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`));
  return m ? decodeEntities(m[1]!).trim() : undefined;
}

/**
 * Parses the agenticthinking.show RSS feed. Pure string parsing so the same
 * code runs at build time (Node) and in the browser.
 */
export function parseAgenticRss(xml: string): AgenticEpisode[] {
  const episodes: AgenticEpisode[] = [];
  for (const m of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const item = m[1]!;
    const url = tag(item, 'link');
    const rawTitle = tag(item, 'itunes:title') ?? tag(item, 'title') ?? '';
    const numFromTag = Number.parseInt(tag(item, 'itunes:episode') ?? '', 10);
    const numFromTitle = Number.parseInt(rawTitle.match(/Ep\.?\s*(\d+)/i)?.[1] ?? '', 10);
    const episodeNumber = Number.isFinite(numFromTag) ? numFromTag : numFromTitle;
    if (!url || !Number.isFinite(episodeNumber)) continue;

    const title = rawTitle.replace(/^Ep\.?\s*\d+\s*[:·-]\s*/i, '').trim();
    const duration = tag(item, 'itunes:duration');
    const tags = [...item.matchAll(/<category>([\s\S]*?)<\/category>/g)]
      .map((c) => decodeEntities(c[1]!).trim())
      .slice(0, 3);
    const meta = [duration, tags.join(', ')].filter(Boolean).join(' · ');

    episodes.push({ url, episodeNumber, title, meta });
  }
  episodes.sort((a, b) => b.episodeNumber - a.episodeNumber);
  return episodes;
}

/** Fallback: scrape the /episodes/ HTML list (used if the RSS feed is unavailable). */
export function parseAgenticEpisodesHtml(html: string): AgenticEpisode[] {
  const start = html.indexOf('<div class="ep-list">');
  if (start < 0) return [];

  const end = html.indexOf('</div></div></div>', start);
  const section = html.slice(start, end > start ? end : start + 200_000);

  const re =
    /<a href="([^"]+)" class="ep-row">\s*<span class="ep-row__n">(\d+)<\/span>\s*<span><div class="ep-row__title">([^<]+)<\/div><div class="ep-row__meta">([\s\S]*?)<\/div><\/span>/g;

  const episodes: AgenticEpisode[] = [];
  for (const m of section.matchAll(re)) {
    episodes.push({
      url: `${AGENTIC_SITE}${m[1]}`,
      episodeNumber: Number.parseInt(m[2]!, 10),
      title: decodeEntities(m[3]!).trim(),
      meta: decodeEntities(m[4]!.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim(),
    });
  }
  episodes.sort((a, b) => b.episodeNumber - a.episodeNumber);
  return episodes;
}

const headers = { 'user-agent': 'powerbi.tips build (agentic-thinking episodes fetch)' };

/**
 * Build-time fetch: RSS feed first, then the /episodes/ HTML as a fallback.
 * Returns [] (never throws) so the page always renders.
 */
export async function fetchAgenticThinkingEpisodes(): Promise<AgenticEpisode[]> {
  try {
    const res = await fetch(AGENTIC_RSS_URL, { headers });
    if (res.ok) {
      const episodes = parseAgenticRss(await res.text());
      if (episodes.length) return episodes;
    } else {
      console.warn(`[agentic-thinking] RSS fetch ${AGENTIC_RSS_URL} returned ${res.status}; falling back to HTML`);
    }
  } catch (err) {
    console.warn(`[agentic-thinking] RSS fetch failed; falling back to HTML`, err);
  }

  try {
    const res = await fetch(AGENTIC_EPISODES_URL, { headers });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return parseAgenticEpisodesHtml(await res.text());
  } catch (err) {
    console.warn(`[agentic-thinking] episodes fetch failed`, err);
    return [];
  }
}
