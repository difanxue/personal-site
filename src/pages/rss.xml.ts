import { sitePath } from '../lib/paths';
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { published, profile, href } from '../lib/content';

export async function GET({ site }: APIContext) {
  const entries = [...await published('posts'), ...await published('notes')];
  return rss({
    site: new URL(sitePath('/'), site),
    title: profile.name + ' · Writing and Notes',
    description: profile.description,
    items: entries.sort((a, b) => +b.data.date - +a.data.date).map(entry => ({
      title: entry.data.title || entry.body?.trim().slice(0, 32) || 'Note',
      description: (entry.collection === 'posts' && entry.data.summary) || entry.body?.trim().slice(0, 180),
      link: href(entry),
      pubDate: entry.data.date,
    })),
  });
}
