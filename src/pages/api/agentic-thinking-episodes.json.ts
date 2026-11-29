export const prerender = true;

/**
 * Agentic Thinking episode list as static JSON, built from the
 * agenticthinking.show RSS feed (falls back to the /episodes/ HTML).
 */

import { AGENTIC_RSS_URL, fetchAgenticThinkingEpisodes } from '../../lib/agenticThinkingEpisodes';

export async function GET() {
  const episodes = await fetchAgenticThinkingEpisodes();

  return new Response(JSON.stringify({
    source: AGENTIC_RSS_URL,
    fetchedAt: new Date().toISOString(),
    count: episodes.length,
    episodes,
  }), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=3600',
    },
  });
}
