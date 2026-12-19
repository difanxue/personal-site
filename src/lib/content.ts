import { sitePath } from './paths';
import { toolIds } from './lab';
import { getCollection, type CollectionEntry } from 'astro:content';

export const profile = {
  name: 'Difan',
  fullName: 'Difan Xue',
  nameZh: '薛迪凡',
  description: 'I build little things, write about what I learn, and collect thoughts along the way.',
  github: '',
  email: 'difanxue.work@gmail.com',
  timeZone: 'America/Los_Angeles',
};
export const sections = { projects: 'Projects', posts: 'Writing', notes: 'Notes' };
export type Kind = keyof typeof sections;
export type Entry = CollectionEntry<Kind>;

export async function published<K extends Kind>(kind: K) {
  const entries = await getCollection(kind);
  return entries.filter(item => !item.data.draft)
    .sort((a, b) => {
      const diff = b.data.date.getTime() - a.data.date.getTime();
      if (diff || a.collection !== 'projects' || b.collection !== 'projects') return diff;
      const rank = (lab?: typeof toolIds[number]) => lab ? toolIds.indexOf(lab) : toolIds.length;
      return rank(a.data.lab) - rank(b.data.lab);
    });
}

export const href = (entry: Entry) => sitePath('/' + entry.collection + '/' + entry.id + '/');

export function dateLabel(date: Date, withTime = false) {
  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: withTime ? 'short' : undefined,
    timeZone: withTime ? profile.timeZone : 'UTC',
  }).format(date);
}

export function plain(markdown = '') {
  return markdown
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/^(```|~~~).*$/gm, '')
    .replace(/!?\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/^#{1,6}\s+|[`*]/gm, '')
    .replace(/\s+/g, ' ').trim();
}
